# Requirements Document

## Introduction

Dự án này nhằm xây dựng một báo cáo đồ án tốt nghiệp hoàn chỉnh cho hệ thống tuyển dụng IT tích hợp NER (Named Entity Recognition). Báo cáo sẽ được viết bằng tiếng Việt, tuân theo cấu trúc chuẩn của báo cáo đồ án tốt nghiệp tại các trường đại học Việt Nam, và phản ánh chính xác việc triển khai thực tế của hệ thống dựa trên codebase hiện có.

Hệ thống được xây dựng bao gồm 3 thành phần chính:
- **Backend**: NestJS + TypeORM + PostgreSQL
- **Frontend**: Next.js 14 + shadcn/ui + TailwindCSS  
- **NER Service**: FastAPI + Python + XLM-RoBERTa model

Hệ thống phục vụ 3 vai trò người dùng: Admin (quản trị viên), Employer (nhà tuyển dụng), và Candidate (ứng viên), với các chức năng chính bao gồm đăng tin tuyển dụng, upload CV với AI parsing tự động, tính toán điểm match giữa CV và job, và quản lý ứng viên.

## Glossary

- **System**: Hệ thống tuyển dúng IT tích hợp NER
- **Report_Generator**: Module sinh nội dung báo cáo
- **Content_Analyzer**: Module phân tích codebase và tài liệu
- **Section_Writer**: Module viết từng phần của báo cáo
- **Technical_Documenter**: Module tạo tài liệu kỹ thuật
- **Diagram_Placeholder**: Vị trí đánh dấu cho sơ đồ sẽ được tạo sau
- **Codebase**: Mã nguồn thực tế của dự án (backend/, frontend/, NER/)
- **Specification**: Tài liệu đặc tả dự án (PROJECT_SPECIFICATION.md)
- **API_Documentation**: Tài liệu API (API_DOCUMENTATION.md)
- **Report_Template**: File BAO_CAO_DO_AN_TOT_NGHIEP.md
- **Academic_Style**: Phong cách viết học thuật, trang trọng, phù hợp báo cáo tốt nghiệp

## Requirements

### Requirement 1: Phần Giới thiệu (Introduction)

**User Story:** Là người đọc báo cáo, tôi muốn hiểu rõ bối cảnh, mục tiêu và phạm vi của dự án, để nắm được tổng quan về hệ thống được xây dựng.

#### Acceptance Criteria

1. WHEN viết phần giới thiệu, THE Section_Writer SHALL bao gồm bối cảnh và lý do chọn đề tài
2. WHEN viết phần giới thiệu, THE Section_Writer SHALL mô tả mục tiêu cụ thể của dự án
3. WHEN viết phần giới thiệu, THE Section_Writer SHALL xác định rõ phạm vi và giới hạn của hệ thống
4. WHEN viết phần giới thiệu, THE Section_Writer SHALL liệt kê các đối tượng người dùng (Admin, Employer, Candidate)
5. WHEN viết phần giới thiệu, THE Section_Writer SHALL sử dụng Academic_Style với ngôn ngữ tiếng Việt

### Requirement 2: Phần Cơ sở lý thuyết (Theoretical Background)

**User Story:** Là người đọc báo cáo, tôi muốn hiểu các công nghệ và lý thuyết được sử dụng, để đánh giá tính phù hợp và hiện đại của giải pháp.

#### Acceptance Criteria

1. WHEN viết phần cơ sở lý thuyết, THE Section_Writer SHALL giải thích các công nghệ backend (NestJS, TypeORM, PostgreSQL, JWT)
2. WHEN viết phần cơ sở lý thuyết, THE Section_Writer SHALL giải thích các công nghệ frontend (Next.js 14, React, shadcn/ui, TailwindCSS)
3. WHEN viết phần cơ sở lý thuyết, THE Section_Writer SHALL giải thích công nghệ NER (Named Entity Recognition, XLM-RoBERTa model)
4. WHEN viết phần cơ sở lý thuyết, THE Section_Writer SHALL giải thích quy trình fine-tuning model AI với placeholder cho số liệu
5. WHEN viết phần cơ sở lý thuyết, THE Section_Writer SHALL mô tả kiến trúc microservices và REST API
6. WHEN viết phần cơ sở lý thuyết, THE Section_Writer SHALL tham khảo các nghiên cứu liên quan về hệ thống tuyển dụng và AI parsing
7. WHEN viết phần cơ sở lý thuyết, THE Section_Writer SHALL đánh dấu Diagram_Placeholder cho sơ đồ minh họa công nghệ

### Requirement 3: Phần Phân tích và thiết kế hệ thống (System Analysis & Design)

**User Story:** Là người đọc báo cáo, tôi muốn hiểu cách hệ thống được phân tích và thiết kế, để đánh giá tính logic và khả thi của giải pháp.

#### Acceptance Criteria

1. WHEN viết phần phân tích, THE Section_Writer SHALL mô tả yêu cầu chức năng cho từng vai trò người dùng
2. WHEN viết phần phân tích, THE Section_Writer SHALL mô tả yêu cầu phi chức năng (hiệu năng, bảo mật, khả năng mở rộng)
3. WHEN viết phần thiết kế, THE Content_Analyzer SHALL trích xuất thông tin kiến trúc từ Codebase
4. WHEN viết phần thiết kế, THE Section_Writer SHALL mô tả kiến trúc tổng thể (3-tier: Frontend, Backend, NER Service)
5. WHEN viết phần thiết kế, THE Content_Analyzer SHALL phân tích database schema từ file database.sql
6. WHEN viết phần thiết kế, THE Section_Writer SHALL mô tả các bảng chính và mối quan hệ (users, companies, jobs, cvs, applications, skills)
7. WHEN viết phần thiết kế, THE Section_Writer SHALL mô tả luồng xử lý chính (upload CV, apply job, xem ứng viên)
8. WHEN viết phần thiết kế, THE Section_Writer SHALL đánh dấu Diagram_Placeholder cho ERD, kiến trúc hệ thống, và sequence diagrams

### Requirement 4: Phần Triển khai hệ thống (Implementation)

**User Story:** Là người đọc báo cáo, tôi muốn hiểu cách hệ thống được triển khai thực tế, để đánh giá kỹ năng lập trình và chất lượng code.

#### Acceptance Criteria

1. WHEN viết phần triển khai, THE Content_Analyzer SHALL phân tích cấu trúc thư mục của backend/src
2. WHEN viết phần triển khai, THE Section_Writer SHALL mô tả các module chính trong backend (auth, jobs, cv, applications, companies, skills, admin)
3. WHEN viết phần triển khai, THE Content_Analyzer SHALL trích xuất code mẫu từ các file entity và service quan trọng
4. WHEN viết phần triển khai, THE Section_Writer SHALL giải thích thuật toán tính match score giữa CV và Job
5. WHEN viết phần triển khai, THE Content_Analyzer SHALL phân tích cấu trúc frontend/src
6. WHEN viết phần triển khai, THE Section_Writer SHALL mô tả cấu trúc Next.js App Router với các route groups
7. WHEN viết phần triển khai, THE Content_Analyzer SHALL trích xuất code mẫu từ các component quan trọng
8. WHEN viết phần triển khai, THE Content_Analyzer SHALL phân tích NER service implementation
9. WHEN viết phần triển khai, THE Section_Writer SHALL mô tả quy trình parse CV (extract text, NER model, entity extraction)
10. WHEN viết phần triển khai, THE Section_Writer SHALL mô tả quy trình fine-tuning XLM-RoBERTa model với placeholder cho dataset và metrics
11. WHEN viết phần triển khai, THE Section_Writer SHALL giải thích cách tích hợp giữa Backend và NER Service
12. WHEN viết phần triển khai, THE Section_Writer SHALL bao gồm code snippets minh họa với syntax highlighting

### Requirement 5: Phần Kết quả và đánh giá (Results & Evaluation)

**User Story:** Là người đọc báo cáo, tôi muốn thấy kết quả thực tế của hệ thống, để đánh giá mức độ hoàn thành và chất lượng sản phẩm.

#### Acceptance Criteria

1. WHEN viết phần kết quả, THE Section_Writer SHALL mô tả môi trường triển khai (development và production)
2. WHEN viết phần kết quả, THE Section_Writer SHALL liệt kê các chức năng đã hoàn thành cho từng vai trò
3. WHEN viết phần kết quả, THE Section_Writer SHALL đánh dấu Diagram_Placeholder cho screenshots giao diện
4. WHEN viết phần đánh giá, THE Section_Writer SHALL phân tích ưu điểm của hệ thống
5. WHEN viết phần đánh giá, THE Section_Writer SHALL phân tích hạn chế và khó khăn gặp phải
6. WHEN viết phần đánh giá, THE Section_Writer SHALL đề xuất hướng phát triển trong tương lai
7. WHEN viết phần đánh giá, THE Section_Writer SHALL bao gồm đánh giá về độ chính xác của NER model

### Requirement 6: Phần Kết luận (Conclusion)

**User Story:** Là người đọc báo cáo, tôi muốn có một tóm tắt ngắn gọn về toàn bộ dự án, để nắm được những điểm chính và ý nghĩa của công việc.

#### Acceptance Criteria

1. WHEN viết phần kết luận, THE Section_Writer SHALL tóm tắt những gì đã đạt được
2. WHEN viết phần kết luận, THE Section_Writer SHALL nhấn mạnh đóng góp chính của dự án
3. WHEN viết phần kết luận, THE Section_Writer SHALL nêu ý nghĩa thực tiễn của hệ thống
4. WHEN viết phần kết luận, THE Section_Writer SHALL kết thúc với triển vọng phát triển

### Requirement 7: Định dạng và cấu trúc báo cáo

**User Story:** Là người đọc báo cáo, tôi muốn báo cáo có cấu trúc rõ ràng và định dạng chuẩn, để dễ đọc và tra cứu thông tin.

#### Acceptance Criteria

1. THE Report_Generator SHALL tạo báo cáo trong file BAO_CAO_DO_AN_TOT_NGHIEP.md
2. THE Report_Generator SHALL sử dụng định dạng Markdown với heading levels phù hợp
3. THE Report_Generator SHALL bao gồm mục lục (Table of Contents) ở đầu báo cáo
4. THE Report_Generator SHALL đánh số các chương, mục, và mục con theo chuẩn học thuật
5. THE Report_Generator SHALL sử dụng code blocks với language tags cho code snippets
6. THE Report_Generator SHALL sử dụng tables cho dữ liệu có cấu trúc
7. THE Report_Generator SHALL đánh dấu rõ ràng các Diagram_Placeholder với format `[DIAGRAM: Tên sơ đồ - Mô tả]`

### Requirement 8: Tính chính xác và trung thực

**User Story:** Là người đọc báo cáo, tôi muốn nội dung phản ánh đúng thực tế triển khai, để đánh giá chính xác năng lực và công việc đã thực hiện.

#### Acceptance Criteria

1. WHEN tạo nội dung, THE Content_Analyzer SHALL đọc và phân tích Codebase thực tế
2. WHEN tạo nội dung, THE Content_Analyzer SHALL đọc và tham chiếu Specification và API_Documentation
3. WHEN mô tả chức năng, THE Section_Writer SHALL chỉ mô tả các chức năng đã được implement trong Codebase
4. WHEN trích dẫn code, THE Content_Analyzer SHALL trích xuất code thực tế từ Codebase
5. WHEN mô tả kiến trúc, THE Section_Writer SHALL phản ánh đúng cấu trúc thư mục và module trong Codebase
6. IF một chức năng trong Specification chưa được implement, THEN THE Section_Writer SHALL không đưa vào phần kết quả đã hoàn thành

### Requirement 9: Ngôn ngữ và phong cách viết

**User Story:** Là người đọc báo cáo, tôi muốn báo cáo được viết bằng tiếng Việt chuẩn với phong cách học thuật tự nhiên, để phù hợp với yêu cầu của báo cáo tốt nghiệp.

#### Acceptance Criteria

1. THE Section_Writer SHALL viết toàn bộ báo cáo bằng tiếng Việt
2. THE Section_Writer SHALL sử dụng Academic_Style với ngôn ngữ trang trọng nhưng tự nhiên
3. THE Section_Writer SHALL tránh các câu văn biểu cảm, trừu tượng hoặc có tính chất "AI-generated"
4. THE Section_Writer SHALL tránh các cụm từ sáo rỗng như "trong bối cảnh...", "không chỉ... mà còn...", "hứa hẹn mang lại..."
5. THE Section_Writer SHALL sử dụng câu văn ngắn gọn, súc tích, đi thẳng vào vấn đề
6. THE Section_Writer SHALL sử dụng thuật ngữ tiếng Anh kèm giải thích tiếng Việt khi cần thiết
7. THE Section_Writer SHALL duy trì tính nhất quán trong cách dùng từ và thuật ngữ
8. THE Section_Writer SHALL ưu tiên mô tả kỹ thuật cụ thể hơn là lý thuyết chung chung

### Requirement 10: Tích hợp với tài liệu hiện có

**User Story:** Là người phát triển, tôi muốn báo cáo được tạo dựa trên các tài liệu và code hiện có, để đảm bảo tính nhất quán và tiết kiệm thời gian.

#### Acceptance Criteria

1. WHEN bắt đầu tạo báo cáo, THE Content_Analyzer SHALL đọc PROJECT_SPECIFICATION.md
2. WHEN bắt đầu tạo báo cáo, THE Content_Analyzer SHALL đọc API_DOCUMENTATION.md
3. WHEN bắt đầu tạo báo cáo, THE Content_Analyzer SHALL đọc database.sql
4. WHEN phân tích backend, THE Content_Analyzer SHALL đọc các file trong backend/src/entities
5. WHEN phân tích backend, THE Content_Analyzer SHALL đọc các file trong backend/src/modules
6. WHEN phân tích frontend, THE Content_Analyzer SHALL đọc các file trong frontend/src/app
7. WHEN phân tích frontend, THE Content_Analyzer SHALL đọc các file trong frontend/src/components
8. WHEN phân tích NER, THE Content_Analyzer SHALL đọc NER/app.py
9. THE Report_Generator SHALL ghi nội dung vào Report_Template (BAO_CAO_DO_AN_TOT_NGHIEP.md)
