# Implementation Plan: Graduation Thesis Report

## Overview

Kế hoạch triển khai này mô tả các bước để tạo báo cáo đồ án tốt nghiệp hoàn chỉnh cho hệ thống tuyển dụng IT tích hợp NER. Báo cáo sẽ tuân theo cấu trúc chuẩn của trường Đại học Giao thông Vận tải (tham khảo từ BC_DATN.docx.md) với các chương:

- **CHƯƠNG 1**: MỞ ĐẦU
- **CHƯƠNG 2**: CƠ SỞ LÝ THUYẾT  
- **CHƯƠNG 3**: PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG
- **CHƯƠNG 4**: CÀI ĐẶT VÀ TRIỂN KHAI
- **KẾT LUẬN**

Báo cáo sẽ được viết trực tiếp vào file `BAO_CAO_DO_AN_TOT_NGHIỆP.md` bằng tiếng Việt, theo phong cách học thuật.

**Lưu ý quan trọng**: Phần fine-tuning model AI sẽ có placeholder cho số liệu (dataset size, training metrics, accuracy) để user tự bổ sung sau.

## Tasks

- [x] 1. Phân tích và chuẩn bị dữ liệu nguồn
  - Đọc và phân tích PROJECT_SPECIFICATION.md
  - Đọc và phân tích API_DOCUMENTATION.md
  - Đọc và phân tích database.sql
  - Phân tích cấu trúc backend/src
  - Phân tích cấu trúc frontend/src
  - Đọc NER/app.py
  - Đọc BC_DATN.docx.md để hiểu cấu trúc báo cáo mẫu
  - _Requirements: 10.1-10.8_

- [x] 2. Tạo cấu trúc báo cáo và phần đầu
  - Tạo trang bìa với thông tin đề tài
  - Tạo mục lục (Table of Contents)
  - Tạo danh mục chữ viết tắt
  - Tạo danh mục hình vẽ và bảng biểu (với placeholders)
  - _Requirements: 7.3_


- [x] 3. Viết CHƯƠNG 1: MỞ ĐẦU
  - [x] 3.1 Viết 1.1 Tổng quan về đề tài
    - Mô tả bối cảnh thị trường tuyển dụng IT
    - Giới thiệu vấn đề và giải pháp
    - _Requirements: 1.1_
  
  - [x] 3.2 Viết 1.2 Lý do chọn đề tài
    - Giải thích tại sao chọn đề tài này
    - Nêu ý nghĩa thực tiễn và học thuật
    - _Requirements: 1.1_
  
  - [x] 3.3 Viết 1.3 Mục tiêu, phạm vi và đối tượng nghiên cứu
    - Liệt kê mục tiêu cụ thể
    - Xác định phạm vi (3 vai trò, các chức năng chính)
    - Mô tả đối tượng người dùng (Admin, Employer, Candidate)
    - _Requirements: 1.2, 1.3, 1.4_
  
  - [x] 3.4 Viết 1.4 Nội dung nghiên cứu
    - Tóm tắt nội dung các chương
    - Mô tả phương pháp nghiên cứu
    - _Requirements: 1.1_

- [x] 4. Viết CHƯƠNG 2: CƠ SỞ LÝ THUYẾT
  - [x] 4.1 Viết 2.1 Công nghệ Backend
    - Giải thích NestJS framework
    - Giải thích TypeORM và PostgreSQL
    - Giải thích JWT authentication
    - _Requirements: 2.1_
  
  - [x] 4.2 Viết 2.2 Công nghệ Frontend
    - Giải thích Next.js 14 và App Router
    - Giải thích React và component architecture
    - Giải thích shadcn/ui và TailwindCSS
    - _Requirements: 2.2_
  
  - [x] 4.3 Viết 2.3 Công nghệ NER và AI
    - Giải thích Named Entity Recognition (NER)
    - Giải thích XLM-RoBERTa model
    - Giải thích FastAPI framework
    - _Requirements: 2.3_
  
  - [x] 4.4 Viết 2.4 Quy trình Fine-tuning Model AI
    - Mô tả quy trình fine-tuning XLM-RoBERTa
    - Giải thích các bước: data preparation, training, evaluation
    - **Thêm placeholders cho**: dataset size, số epochs, learning rate, accuracy metrics
    - **Lưu ý**: User sẽ tự bổ sung số liệu thực tế sau
    - _Requirements: 2.4_
  
  - [x] 4.5 Viết 2.5 Kiến trúc Microservices và REST API
    - Giải thích kiến trúc microservices
    - Giải thích REST API principles
    - Mô tả cách các services giao tiếp
    - _Requirements: 2.5_
  
  - [x] 4.6 Viết 2.6 Nghiên cứu liên quan
    - Tham khảo nghiên cứu về hệ thống tuyển dụng
    - Tham khảo nghiên cứu về AI trong HR
    - Tham khảo nghiên cứu về NER applications
    - _Requirements: 2.6_
  
  - [x] 4.7 Thêm placeholders cho diagrams
    - Placeholder cho sơ đồ công nghệ stack
    - Placeholder cho sơ đồ NER pipeline
    - Placeholder cho sơ đồ fine-tuning process
    - _Requirements: 2.7_

- [x] 5. Checkpoint - Review CHƯƠNG 1 và 2
  - Kiểm tra ngôn ngữ tiếng Việt và phong cách học thuật
  - Kiểm tra tính logic và mạch lạc
  - Hỏi user nếu có thắc mắc

- [ ] 6. Viết CHƯƠNG 3: PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG
  - [ ] 6.1 Viết 3.1 Phân tích yêu cầu hệ thống
    - [ ] 6.1.1 Yêu cầu chức năng
      - Liệt kê yêu cầu cho Admin
      - Liệt kê yêu cầu cho Employer
      - Liệt kê yêu cầu cho Candidate
      - Liệt kê yêu cầu cho Public users
      - _Requirements: 3.1_
    
    - [x] 6.1.2 Yêu cầu phi chức năng
      - Mô tả yêu cầu về hiệu năng
      - Mô tả yêu cầu về bảo mật
      - Mô tả yêu cầu về khả năng mở rộng
      - _Requirements: 3.2_
  
  - [-] 6.2 Viết 3.2 Kiến trúc hệ thống
    - Mô tả kiến trúc 3-tier (Frontend, Backend, NER Service)
    - Giải thích cách các tiers giao tiếp
    - Mô tả flow xử lý chính (upload CV, apply job, view applicants)
    - Thêm placeholder cho sơ đồ kiến trúc tổng thể
    - _Requirements: 3.4, 3.7, 3.8_
  
  - [ ] 6.3 Viết 3.3 Thiết kế cơ sở dữ liệu
    - Trích xuất table definitions từ database.sql
    - Mô tả các bảng chính (users, companies, jobs, cvs, applications, skills)
    - Mô tả relationships (foreign keys, one-to-many, many-to-many)
    - Giải thích lý do thiết kế schema
    - Thêm placeholder cho ERD (Entity Relationship Diagram)
    - _Requirements: 3.5, 3.6, 3.8_
  
  - [ ] 6.4 Viết 3.4 Thiết kế giao diện người dùng (UI/UX)
    - Mô tả nguyên tắc thiết kế UI/UX
    - Mô tả cấu trúc navigation cho từng vai trò
    - Thêm placeholders cho wireframes/mockups
    - _Requirements: 3.7_

- [ ] 7. Checkpoint - Review CHƯƠNG 3
  - Kiểm tra tính chính xác của database schema
  - Kiểm tra tính logic của kiến trúc
  - Hỏi user nếu có thắc mắc

- [ ] 8. Viết CHƯƠNG 4: CÀI ĐẶT VÀ TRIỂN KHAI
  - [ ] 8.1 Viết 4.1 Môi trường phát triển
    - Liệt kê công cụ và phần mềm sử dụng
    - Mô tả cấu hình môi trường development
    - _Requirements: 5.1_
  
  - [ ] 8.2 Viết 4.2 Cài đặt Backend
    - [ ] 8.2.1 Mô tả cấu trúc Backend
      - Phân tích cấu trúc thư mục backend/src
      - Liệt kê các modules (auth, jobs, cv, applications, etc.)
      - _Requirements: 4.1, 4.2_
    
    - [ ] 8.2.2 Trích xuất và giải thích Entity code
      - Đọc và trích xuất code từ user.entity.ts
      - Đọc và trích xuất code từ job.entity.ts
      - Đọc và trích xuất code từ cv.entity.ts
      - Giải thích TypeORM decorators
      - _Requirements: 4.3_
    
    - [ ] 8.2.3 Trích xuất và giải thích Service code
      - Đọc và trích xuất code từ cv.service.ts
      - Đọc và trích xuất code từ applications.service.ts
      - Giải thích logic upload CV và parse với NER
      - Giải thích thuật toán tính match score
      - _Requirements: 4.3, 4.4_
  
  - [ ] 8.3 Viết 4.3 Cài đặt Frontend
    - [ ] 8.3.1 Mô tả cấu trúc Frontend
      - Phân tích cấu trúc Next.js App Router
      - Giải thích route groups: (public), (candidate), (employer), (admin)
      - _Requirements: 4.5, 4.6_
    
    - [ ] 8.3.2 Trích xuất và giải thích Component code
      - Đọc và trích xuất code từ JobCard.tsx
      - Đọc và trích xuất code từ một page component
      - Giải thích cách sử dụng shadcn/ui và TailwindCSS
      - _Requirements: 4.7_
    
    - [ ] 8.3.3 Giải thích State Management và API Integration
      - Mô tả Zustand store (authStore.ts)
      - Giải thích cách gọi API (lib/api.ts)
      - Mô tả authentication flow với JWT
      - _Requirements: 4.6_
  
  - [ ] 8.4 Viết 4.4 Cài đặt NER Service
    - [ ] 8.4.1 Phân tích NER Service code
      - Đọc và phân tích NER/app.py
      - Mô tả cấu trúc FastAPI application
      - Liệt kê endpoints (/extract, /extract-text, /health)
      - _Requirements: 4.8_
    
    - [ ] 8.4.2 Giải thích quy trình parse CV
      - Mô tả extract text từ PDF/DOCX/Image
      - Giải thích cách chạy NER model
      - Mô tả extract entities (NAME, EMAIL, PHONE, SKILL, etc.)
      - _Requirements: 4.9_
    
    - [ ] 8.4.3 Mô tả quy trình Fine-tuning Model
      - Giải thích cách chuẩn bị dataset cho fine-tuning
      - Mô tả training process với XLM-RoBERTa
      - **Thêm placeholders cho**: số lượng samples, training time, loss curves
      - Giải thích evaluation metrics
      - **Lưu ý**: User sẽ tự bổ sung số liệu thực tế
      - _Requirements: 4.10_
    
    - [ ] 8.4.4 Giải thích tích hợp Backend-NER
      - Mô tả cách Backend gọi NER Service API
      - Giải thích xử lý response từ NER
      - Mô tả lưu parsed data vào database
      - _Requirements: 4.11_
  
  - [ ] 8.5 Viết 4.5 Triển khai hệ thống
    - Mô tả quy trình deployment
    - Giải thích cấu hình Docker (nếu có)
    - Mô tả môi trường production
    - _Requirements: 5.1_
  
  - [ ] 8.6 Viết 4.6 Một số giao diện minh họa
    - Thêm placeholders cho screenshots các trang chính
    - Mô tả chức năng của từng giao diện
    - _Requirements: 5.3_
  
  - [ ] 8.7 Đảm bảo code snippets có syntax highlighting
    - Kiểm tra tất cả code blocks có language tags
    - TypeScript: ```typescript
    - Python: ```python
    - SQL: ```sql
    - _Requirements: 4.12_

- [ ] 9. Checkpoint - Review CHƯƠNG 4
  - Kiểm tra code snippets được trích xuất chính xác
  - Kiểm tra syntax highlighting
  - Kiểm tra placeholders cho fine-tuning metrics
  - Hỏi user nếu có thắc mắc

- [ ] 10. Viết KẾT LUẬN
  - [ ] 10.1 Viết phần Các kết quả đã đạt được
    - Mô tả môi trường triển khai
    - Liệt kê chức năng đã hoàn thành cho từng vai trò
    - CHỈ bao gồm chức năng đã implement trong codebase
    - _Requirements: 5.1, 5.2, 8.3, 8.6_
  
  - [ ] 10.2 Viết phần Đánh giá hệ thống
    - Phân tích ưu điểm (AI parsing, match score, UX)
    - Đánh giá độ chính xác NER model (với placeholder cho metrics)
    - _Requirements: 5.4, 5.7_
  
  - [ ] 10.3 Viết phần Hạn chế còn tồn tại
    - Liệt kê hạn chế kỹ thuật
    - Mô tả khó khăn gặp phải
    - _Requirements: 5.5_
  
  - [ ] 10.4 Viết phần Hướng phát triển trong tương lai
    - Đề xuất tính năng mới
    - Đề xuất cải thiện NER model
    - Đề xuất cải thiện performance
    - _Requirements: 5.6_
  
  - [ ] 10.5 Viết phần Kết thúc
    - Tóm tắt đóng góp chính
    - Nêu ý nghĩa thực tiễn
    - Kết thúc với triển vọng
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ] 11. Hoàn thiện format và cấu trúc
  - [ ] 11.1 Cập nhật mục lục
    - Generate table of contents từ tất cả headings
    - Đảm bảo links hoạt động
    - _Requirements: 7.3_
  
  - [ ] 11.2 Cập nhật danh mục hình vẽ và bảng biểu
    - Liệt kê tất cả diagram placeholders
    - Đánh số theo thứ tự
    - _Requirements: 7.7_
  
  - [ ] 11.3 Kiểm tra format
    - Kiểm tra headings có level phù hợp
    - Kiểm tra sections được đánh số đúng
    - Kiểm tra code blocks có language tags
    - Kiểm tra tables được format đúng
    - Kiểm tra diagram placeholders theo format `[DIAGRAM: name - description]`
    - _Requirements: 7.2, 7.4, 7.5, 7.6, 7.7_
  
  - [ ] 11.4 Kiểm tra ngôn ngữ
    - Đảm bảo toàn bộ báo cáo bằng tiếng Việt
    - Kiểm tra terminology consistency
    - Kiểm tra English terms có Vietnamese explanation
    - _Requirements: 9.1, 9.4, 9.5_

- [ ] 12. Thêm phần Tài liệu tham khảo
  - Liệt kê tất cả tài liệu, nghiên cứu đã tham khảo
  - Format theo chuẩn APA hoặc IEEE
  - _Requirements: 2.6_

- [ ] 13. Final checkpoint - Review toàn bộ báo cáo
  - Đọc lại toàn bộ từ đầu đến cuối
  - Đảm bảo không có [ERROR:] hoặc [MISSING:] placeholders
  - Đảm bảo tất cả sections đã hoàn chỉnh
  - Đảm bảo nội dung phản ánh đúng codebase thực tế
  - Đảm bảo placeholders cho fine-tuning metrics rõ ràng
  - Hỏi user xem có cần chỉnh sửa gì không

## Notes

- Báo cáo tuân theo cấu trúc của BC_DATN.docx.md (trường Đại học Giao thông Vận tải)
- Tất cả nội dung phải dựa trên phân tích codebase thực tế
- Sử dụng tiếng Việt với phong cách học thuật, trang trọng
- Code snippets phải được trích xuất từ code thực tế
- **Phần fine-tuning model AI sẽ có placeholders rõ ràng cho user tự bổ sung số liệu**
- Diagram placeholders sẽ được user tạo diagrams sau
- Checkpoints giúp đảm bảo chất lượng và cho phép user review từng phần


## Hướng dẫn viết để tránh phát hiện AI

**QUAN TRỌNG**: Khi viết báo cáo, cần tuân thủ các nguyên tắc sau để văn phong tự nhiên, học thuật:

### Tránh các cụm từ "AI-typical":
- ❌ "Trong bối cảnh...", "Trong thời đại..."
- ❌ "Không chỉ... mà còn..."
- ❌ "Hứa hẹn mang lại...", "Đóng góp to lớn..."
- ❌ "Một cách hiệu quả và bền vững"
- ❌ "Tạo nên một bước đột phá"
- ❌ Các câu mở đầu quá dài và trừu tượng

### Nên viết:
- ✅ Đi thẳng vào vấn đề: "Hệ thống sử dụng NestJS để..."
- ✅ Câu văn ngắn gọn, súc tích
- ✅ Mô tả kỹ thuật cụ thể: "Backend triển khai 8 modules chính..."
- ✅ Dùng số liệu thực tế: "Database có 9 bảng chính..."
- ✅ Tập trung vào "what" và "how" hơn là "why" triết lý

### Ví dụ:

**❌ Không tốt (AI-typical)**:
> "Trong bối cảnh công nghệ phát triển mạnh mẽ, việc ứng dụng AI vào tuyển dụng không chỉ mang lại hiệu quả cao mà còn hứa hẹn tạo nên một bước đột phá trong ngành nhân sự, góp phần nâng cao chất lượng tuyển dụng một cách toàn diện và bền vững."

**✅ Tốt (Tự nhiên, học thuật)**:
> "Hệ thống sử dụng model XLM-RoBERTa để trích xuất thông tin từ CV. Model được fine-tune trên dataset gồm [X] CV tiếng Việt và tiếng Anh, đạt độ chính xác [Y]% trên tập test."

**❌ Không tốt**:
> "Đề tài này không chỉ có ý nghĩa về mặt công nghệ mà còn giải quyết bài toán thực tiễn, mang lại giá trị to lớn cho cộng đồng."

**✅ Tốt**:
> "Hệ thống giúp giảm thời gian xử lý CV từ 10 phút xuống 30 giây, tăng hiệu quả tuyển dụng cho doanh nghiệp."
