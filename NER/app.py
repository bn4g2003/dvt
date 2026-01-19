"""
FastAPI NER Service for CV Parsing
Input: PDF/DOCX/Image/Text
Output: Structured JSON
"""

import io
import re
from typing import Optional
from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import AutoTokenizer, AutoModelForTokenClassification, pipeline
import fitz  # PyMuPDF
import ftfy  # Text encoding fixer
from docx import Document
from PIL import Image
# import pytesseract  # Option 1: Tesseract
import easyocr  # Option 2: EasyOCR (chính xác hơn, không cần cài riêng)

# Khởi tạo EasyOCR reader (load 1 lần)
ocr_reader = easyocr.Reader(['vi', 'en'], gpu=False)

app = FastAPI(
    title="CV NER API",
    description="API trích xuất thông tin từ CV (PDF/DOCX/Image/Text) với bộ xử lý mạnh mẽ",
    version="1.1.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model
MODEL_PATH = "./cv_ner_model_final"
tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH, fix_mistral_regex=True)
model = AutoModelForTokenClassification.from_pretrained(MODEL_PATH)
ner_pipeline = pipeline(
    "ner",
    model=model,
    tokenizer=tokenizer,
    aggregation_strategy="simple"
)


# Response models
class CVEntity(BaseModel):
    name: Optional[list[str]] = []
    email: Optional[list[str]] = []
    phone: Optional[list[str]] = []
    position: Optional[list[str]] = []
    organization: Optional[list[str]] = []
    skills: Optional[list[str]] = []
    education: Optional[dict] = {}
    experience: Optional[list[dict]] = []
    location: Optional[list[str]] = []


class CVResponse(BaseModel):
    success: bool
    data: Optional[CVEntity] = None
    raw_entities: Optional[dict] = None
    raw_text: Optional[str] = None
    error: Optional[str] = None


# ==================== TEXT EXTRACTION (ROBUST) ====================

def extract_text_from_pdf(file_bytes: bytes) -> str:
    """Trích xuất text từ PDF sử dụng PyMuPDF (Mạnh mẽ hơn cho bố cục phức tạp)"""
    try:
        # PyMuPDF expects a file-like object or filename, strictly dealing with bytes requires specific handling
        # fitz.open(stream=..., filetype="pdf")
        doc = fitz.open(stream=file_bytes, filetype="pdf")
        text_content = []
        
        for page in doc:
            # Extract text blocks to preserve structure better than raw text
            # sort=True helps with reading order in columns
            text_content.append(page.get_text("text", sort=True))
            
        return "\n".join(text_content).strip()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Lỗi đọc PDF (PyMuPDF): {str(e)}")


def extract_text_from_docx(file_bytes: bytes) -> str:
    """Trích xuất text từ DOCX"""
    try:
        doc = Document(io.BytesIO(file_bytes))
        paragraphs = [para.text for para in doc.paragraphs if para.text.strip()]
        
        # Lấy text từ tables
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    if cell.text.strip():
                        paragraphs.append(cell.text.strip())
        
        return "\n".join(paragraphs)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Lỗi đọc DOCX: {str(e)}")


def extract_text_from_image(file_bytes: bytes) -> str:
    """Trích xuất text từ ảnh bằng EasyOCR"""
    try:
        image = Image.open(io.BytesIO(file_bytes))
        
        # Convert to RGB if needed
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # OCR với EasyOCR
        results = ocr_reader.readtext(io.BytesIO(file_bytes))
        # result format: ([[x,y], [x,y]...], text, confidence)
        text = "\n".join([result[1] for result in results])
        return text.strip()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Lỗi OCR ảnh: {str(e)}")


# ==================== TEXT PREPROCESSING (ADVANCED) ====================

def preprocess_text(text: str) -> str:
    """
    Tiền xử lý text CV với quy trình công nghiệp:
    1. Fix encoding (mojibake)
    2. Normalize Unicode (NFKC)
    3. Remove noise chars
    4. Normalize whitespace
    """
    
    # 1. Fix text encoding issues (ftfy)
    text = ftfy.fix_text(text)
    
    # 2. Loại bỏ ký tự đặc biệt thừa nhưng giữ lại dấu cấu trúc quan trọng
    # Loại bỏ các bullet chars lạ, thay bằng dấu ngắt dòng hoặc space tùy ngữ cảnh
    # Giữ lại ., @, -, /
    text = re.sub(r'[•●○◦▪▸►→♦❖➢➣➤]', '\n', text)
    
    # 3. Chuẩn hóa khoảng trắng
    # Thay thế các loại khoảng trắng khác nhau (non-breaking space, etc) thành space thường
    text = re.sub(r'\s+', ' ', text) # Gộp space
    
    # Khôi phục newline có ý nghĩa (VD: Sau dấu chấm câu hoặc cấu trúc liệt kê)
    # Tuy nhiên NER models thường hoạt động tốt trên đoạn văn liền mạch hoặc câu.
    # Chiến lược: Mỗi dòng text từ PDF nên được nối hợp lý.
    
    # 4. Chuẩn hóa patterns cụ thể (Phone, Email) để model dễ nhận
    
    # Phone: Thêm space cho số dính liền
    text = re.sub(r'(\d{4})[\s.-]?(\d{3})[\s.-]?(\d{3})', r'\1 \2 \3', text)
    text = re.sub(r'(\+84|84)[\s.-]?(\d)', r'+84 \2', text)
    
    # Email: Lowercase
    emails = re.findall(r'[\w\.-]+@[\w\.-]+\.\w+', text)
    for email in emails:
        text = text.replace(email, email.lower())
    
    # 5. Loại bỏ URL rác (tracking links, etc)
    text = re.sub(r'http[s]?://(?!linkedin|github)[\w./\-?=&]+', '[URL]', text)
    
    return text.strip()


def clean_entity(text: str) -> str:
    """Làm sạch entity text sau khi extract"""
    text = text.replace("▁", " ").strip()
    # Loại bỏ dấu câu ở đầu/cuối nếu extract bị thừa
    text = text.strip('.,;:-')
    text = re.sub(r'\s+', ' ', text)
    return text.title() if text.isupper() else text # Basic casing fix


# ==================== NER EXTRACTION ====================

def extract_entities(text: str) -> dict:
    """Trích xuất entities từ text"""
    # Tiền xử lý
    text = preprocess_text(text)
    
    # Chunking text nếu quá dài (BERT limit 512 tokens)
    # Pipeline 'ner' của transformers thường tự handle chunking với aggregation_strategy='simple'
    # nhưng để an toàn và chính xác, ta có thể cắt thủ công nếu cần.
    # Ở đây tin tưởng vào 'simple' strategy của pipeline.
    
    try:
        results = ner_pipeline(text)
    except Exception as e:
        print(f"Model prediction error: {e}")
        results = []
    
    entities = {
        "NAME": [], "EMAIL": [], "PHONE": [], "POSITION": [],
        "ORG": [], "SKILL": [], "YEAR": [], "DEGREE": [],
        "SCHOOL": [], "LOC": [], "PRODUCT": []
    }
    
    for ent in results:
        label = ent["entity_group"]
        word = clean_entity(ent["word"])
        score = ent["score"]
        
        # Ngưỡng tin cậy, tăng lên để giảm noise
        if label in entities and word and len(word) > 1 and score > 0.45:
            # Loại bỏ duplicate ngay lập tức
            if word not in entities[label]:
                entities[label].append(word)
    
    # Post-processing logic
    entities = postprocess_entities(entities, text)
    
    return entities


def postprocess_entities(entities: dict, original_text: str) -> dict:
    """Hậu xử lý entities để bổ sung dữ liệu bị sót"""
    
    # 1. Regex Fallback cho EMAIL (Rất quan trọng)
    if not entities["EMAIL"]:
        emails = re.findall(r'[\w\.-]+@[\w\.-]+\.\w+', original_text)
        entities["EMAIL"] = list(set([e.lower() for e in emails]))
    
    # 2. Regex Fallback cho PHONE
    if not entities["PHONE"]:
        phones = re.findall(r'(?:\+84|84|0)\s?\d{2,3}[\s.-]?\d{3}[\s.-]?\d{3,4}', original_text)
        # Lọc số rác (VD: năm sinh 1999)
        valid_phones = [p for p in phones if len(re.sub(r'\D', '', p)) >= 10]
        entities["PHONE"] = list(set(valid_phones))
    
    # 3. Chuẩn hóa SKILLS
    seen_skills = set()
    unique_skills = []
    for skill in entities["SKILL"]:
        s_lower = skill.lower()
        if s_lower not in seen_skills:
            seen_skills.add(s_lower)
            unique_skills.append(skill) # Giữ case gốc hoặc title case
    entities["SKILL"] = unique_skills
    
    return entities


def structure_cv_data(entities: dict) -> CVEntity:
    """Chuẩn hóa dữ liệu CV thành JSON"""
    # Education mapping
    education = {}
    if entities.get("DEGREE"):
        education["degrees"] = entities["DEGREE"]
    if entities.get("SCHOOL"):
        education["schools"] = entities["SCHOOL"]
    
    # Experience mapping attempt
    # Ghép POSITION và ORG gần nhau là rất khó nếu không có relation extraction model
    # Phương pháp đơn giản: Liệt kê danh sách
    experience = []
    positions = entities.get("POSITION", [])
    orgs = entities.get("ORG", [])
    years = entities.get("YEAR", [])
    
    # Tạo danh sách flat cho frontend dễ hiển thị
    # Ưu tiên hiển thị Position
    for i, pos in enumerate(positions):
        exp = {"title": pos}
        # Thử map với Org tương ứng theo index (khá naive)
        if i < len(orgs):
            exp["company"] = orgs[i]
        else:
            exp["company"] = None
            
        if i < len(years):
            exp["date"] = years[i]
        else:
             exp["date"] = None
             
        experience.append(exp)
        
    # Nếu có Org thừa ko map được
    if len(orgs) > len(positions):
        for i in range(len(positions), len(orgs)):
            experience.append({"title": "N/A", "company": orgs[i]})
    
    return CVEntity(
        name=entities.get("NAME", []),
        email=entities.get("EMAIL", []),
        phone=entities.get("PHONE", []),
        position=entities.get("POSITION", []),
        organization=entities.get("ORG", []),
        skills=entities.get("SKILL", []),
        education=education if education else None,
        experience=experience if experience else None,
        location=entities.get("LOC", []),
    )


# ==================== API ENDPOINTS ====================

@app.get("/")
async def root():
    return {
        "message": "CV NER API v1.1",
        "endpoints": {
            "/extract": "Upload file CV (PDF/DOCX/Image/TXT)",
            "/extract-text": "Gửi text CV trực tiếp",
            "/health": "Health check"
        }
    }


@app.post("/extract", response_model=CVResponse)
async def extract_cv(file: UploadFile = File(...)):
    """
    Trích xuất thông tin từ CV
    """
    try:
        content = await file.read()
        filename = file.filename.lower()
        
        # Extract text based on file type
        if filename.endswith(".pdf"):
            text = extract_text_from_pdf(content)
        elif filename.endswith(".docx"):
            text = extract_text_from_docx(content)
        elif filename.endswith(".txt"):
            text = content.decode("utf-8")
        elif filename.endswith((".png", ".jpg", ".jpeg", ".bmp", ".tiff")):
            text = extract_text_from_image(content)
        else:
            raise HTTPException(
                status_code=400,
                detail="Chỉ hỗ trợ: PDF, DOCX, TXT, PNG, JPG, JPEG"
            )
        
        if not text:
            raise HTTPException(status_code=400, detail="Không thể đọc nội dung file")
        
        # Extract entities
        raw_entities = extract_entities(text)
        structured_data = structure_cv_data(raw_entities)
        
        return CVResponse(
            success=True,
            data=structured_data,
            raw_entities=raw_entities,
            raw_text=text[:3000]  # Trả về text đã preprocessed để debug
        )
        
    except HTTPException:
        raise
    except Exception as e:
        import traceback
        traceback.print_exc()
        return CVResponse(success=False, error=str(e))


@app.post("/extract-text", response_model=CVResponse)
async def extract_cv_text(text: str = Form(...)):
    """
    Trích xuất thông tin từ text CV
    """
    try:
        if not text.strip():
            raise HTTPException(status_code=400, detail="Text không được rỗng")
        
        raw_entities = extract_entities(text)
        structured_data = structure_cv_data(raw_entities)
        
        return CVResponse(
            success=True,
            data=structured_data,
            raw_entities=raw_entities
        )
        
    except HTTPException:
        raise
    except Exception as e:
        return CVResponse(success=False, error=str(e))


@app.get("/health")
async def health_check():
    return {"status": "healthy", "model": MODEL_PATH, "lib": "PyMuPDF + ftfy"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
