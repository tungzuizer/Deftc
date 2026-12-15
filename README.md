# FTC BIOBUZZ™ 2026–2027 (TU13) — Cổng Học, Ôn Toàn Bộ Đề & Lưu Tiến Độ Đội

Trang web tĩnh (chạy không cần cài thư viện, hoạt động cả khi **offline** tại nhà thi đấu) giúp học sinh tự học, ôn toàn bộ sách luật **2026–2027 FIRST® Tech Challenge — BIOBUZZ™ Presented by RTX (Version: TU13, 175 trang)**, xem trực tiếp file PDF đề gốc không chuyển tab và lưu tiến độ từng thành viên.

## Tính năng chính
- **6 Bài học tập trung phủ trọn 94 mục (Mục 1 → Mục 16):**
  - **Bài 1:** Chi tiết Đề thi BIOBUZZ™, Kích thước sân 144", Cụm HIVE/FLOWER/AprilTags, Xếp 56 quả bóng, Bảng điểm, Quyền sở hữu FLOWER, 6 RP và Hệ thống Thẻ phạt *(Mục 8–10 · tr. 62–97)*.
  - **Bài 2–6:** Đầy đủ toàn bộ 88 cụm điều luật thi đấu (`G101–G428`), Chế tạo Robot (`R101–R904`), Inspection (`I101–I304`), Sự kiện (`CIC, E101–E703`), Giải thưởng & Portfolio (`ADV, A201–A215`) và Giải đấu (`T201–T803, League, C301`).
- **Xem trực tiếp File đề PDF 175 trang trong trang — KHÔNG chuyển tab:** Đã tích hợp sẵn [docs/BIOBUZZ_TU13.pdf](docs/BIOBUZZ_TU13.pdf) kèm thanh nhảy nhanh tới từng chương, đánh dấu trang cần nhớ và cửa sổ trượt xem song song ngay khi đang học/làm bài.
- **Lưu dữ liệu từng học sinh & Theo dõi cả đội:** Tạo/chuyển đổi nhiều hồ sơ học sinh trên cùng máy (tự lưu tiến độ học, lịch sử điểm thi, câu làm sai, flashcard, checklist, dấu trang PDF), hỗ trợ **Tải / Nhập file dữ liệu (`.json`)** và **Xuất bảng theo dõi đội ra Excel (`.csv`)**.
- **Ngân hàng 70 câu hỏi kiểm tra chuẩn TU13 kèm Gợi ý Trích dẫn & Hình ảnh gốc:** Mỗi câu hỏi đều có nút **Gợi ý (Trích dẫn nguyên văn tiếng Anh + 34 hình/bảng biểu chính thức trích từ PDF TU13 + phóng to toàn màn hình)**, chế độ **Ôn lại câu từng sai**, **24 Flashcard**, **Bản đồ sân SVG tương tác + Máy tính điểm/RP**, **Bảng tiêu chí 9 Giải thưởng BGK** và **Giáo trình dạy đội 5 buổi**.

## Cách chạy trên máy
1. Nhấp đúp trực tiếp file `index.html`, **hoặc**
2. Chạy máy chủ cục bộ:
   ```powershell
   python -m http.server 8765
   ```
   và mở `http://localhost:8765`.
