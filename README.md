# FTC BIOBUZZ™ 2026–2027 (TU13) — Cổng Học, Ôn Toàn Bộ Đề & Lưu Tiến Độ Đội

Trang web tĩnh (chạy không cần cài thư viện, hoạt động cả khi **offline** tại nhà thi đấu) giúp học sinh tự học, ôn toàn bộ sách luật **2026–2027 FIRST® Tech Challenge — BIOBUZZ™ Presented by RTX (Version: TU13, 175 trang)**, xem trực tiếp file PDF đề gốc không chuyển tab và lưu tiến độ từng thành viên.

## Tính năng chính
- **Sa bàn 3D / 2D Toàn cảnh Ngày thi FTC (cho học sinh mới bắt đầu):** Mô hình nhà thi đấu FTC tương tác xoay 360° (hoạt động 100% offline, chuyển mượt **Chế độ 3D ↔ 2D**) minh họa trực quan **7 khu vực thi đấu** gồm **Sân Robot BIOBUZZ™, Gian hàng đội (Team Pit 3×3×3m), Phòng Thuyết trình BGK (≥10 phút), Hồ sơ Engineering Portfolio (1 bìa + 15 trang), Trạm Kiểm định 18×18×18", Khu Xếp hàng & Question Box, và Sân khấu Trao giải (Inspire 60đ > Vô địch Playoff 40đ)**, kèm 4 trụ cột thi đấu, lộ trình 1 ngày thi và chọn vai trò hợp thế mạnh.
- **6 Bài học tập trung phủ trọn 94 mục (Mục 1 → Mục 16):**
  - **Bài 1:** Chi tiết Đề thi BIOBUZZ™, Kích thước sân 144", Cụm HIVE/FLOWER/AprilTags, Xếp 56 quả bóng, Bảng điểm, Quyền sở hữu FLOWER, 6 RP và Hệ thống Thẻ phạt *(Mục 8–10 · tr. 62–97)*.
  - **Bài 2–6:** Đầy đủ toàn bộ 88 cụm điều luật thi đấu (`G101–G428`), Chế tạo Robot (`R101–R904`), Inspection (`I101–I304`), Sự kiện (`CIC, E101–E703`), Giải thưởng & Portfolio (`ADV, A201–A215`) và Giải đấu (`T201–T803, League, C301`).
- **Kho Tài Liệu Liên Quan Chi Tiết cho TẤT CẢ các mục (7 khu vực Sa bàn + 94/94 mục Học luật):** Tích hợp **36 đường dẫn tài liệu & công cụ chính thức của FIRST®** trích trực tiếp từ hyperlink trong PDF TU13 (*3D Field CAD, FLOWER Scoring Volume, Inspection Checklist 2027, Robot Sign A4, Servo Power Calculator, ROBOT Wiring Guide, Judge Interview Question Bank, Interview Feedback Form, Outreach Terms PDF, FTC-Events, Official Q&A...*), cùng cẩm nang thực hành chi tiết (dàn ý Portfolio 15 trang, kịch bản thuyết trình 5 phút, checklist Gian hàng Pit 3×3×3m, quy trình 2 cổng Kiểm định & Question Box) và bộ lọc kho tài liệu theo 7 nhóm trong tab `File đề`.
- **Xem trực tiếp File đề PDF 175 trang trong trang — KHÔNG chuyển tab:** Đã tích hợp sẵn [docs/BIOBUZZ_TU13.pdf](docs/BIOBUZZ_TU13.pdf) kèm thanh nhảy nhanh tới từng chương, đánh dấu trang cần nhớ và cửa sổ trượt xem song song ngay khi đang học/làm bài.
- **Hệ thống nhập tên học sinh, tự lưu & theo dõi tiến trình cả đội:**
  - Màn hình **Chào mừng nhập tên & vai trò** ngay khi mở web — gõ tên đã có sẵn sẽ tự khôi phục đúng tiến trình cũ, gõ tên mới sẽ tạo hồ sơ riêng và hiển thị trạng thái **`Đã lưu ✓`** theo thời gian thực trên thanh điều hướng.
  - Tự động lưu mục đã thuộc (`/94`), vị trí đọc gần nhất, điểm thi, câu làm sai, flashcard, checklist và dấu trang PDF riêng theo từng học sinh; hỗ trợ **Đổi người học 1 chạm**, **Tải / Nhập file sao lưu (`.json`)** và **Xuất bảng theo dõi đội ra Excel (`.csv`)**.
- **Ngân hàng 70 câu hỏi kiểm tra chuẩn TU13 kèm Gợi ý Trích dẫn & Hình ảnh gốc:** Mỗi câu hỏi đều có nút **Gợi ý (Trích dẫn nguyên văn tiếng Anh + 34 hình/bảng biểu chính thức trích từ PDF TU13 + phóng to toàn màn hình)**, chế độ **Ôn lại câu từng sai**, **24 Flashcard**, **Bản đồ sân SVG tương tác + Máy tính điểm/RP**, **Bảng tiêu chí 9 Giải thưởng BGK** và **Giáo trình dạy đội 5 buổi**.

## Cách chạy trên máy
1. Nhấp đúp trực tiếp file `index.html`, **hoặc**
2. Chạy máy chủ cục bộ:
   ```powershell
   python -m http.server 8765
   ```
   và mở `http://localhost:8765`.
