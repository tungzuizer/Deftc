// ============================================================================
// CHI TIẾT ĐỀ THI BIOBUZZ™ 2026–2027 (TU13) — Mục 8, Mục 9 & Mục 10 (Trang 62–97)
// 100% trích xuất chính xác từ BIOBUZZ_Competition_Manual_TU13.pdf — không bịa luật
// ============================================================================

window.FTC_RULES_GUIDE = [
  {
    id: "SEC8",
    group: "guide",
    subsection: "Mục 8 · Tổng quan Đề thi BIOBUZZ™ 2026–2027 (Trang 62)",
    titleVi: "Toàn cảnh đề thi BIOBUZZ™: Mục tiêu trận đấu, 2 loại bóng & 3 giai đoạn",
    titleEn: "Section 8: Game Overview — BIOBUZZ™ Presented by RTX",
    evergreen: false,
    page: 62,
    severity: "info",
    importance: "critical",
    roles: ["drive", "build", "code", "event"],
    violation: "Nắm chắc dòng chảy 1 trận đấu là nền tảng để thiết kế Robot, lập trình AUTO và xây chiến thuật săn 6 RP.",
    summary: "Trong BIOBUZZ™ (mùa giải FIRST® CANOPY™), 2 Liên minh (Đỏ vs. Xanh, mỗi Liên minh 2 Robot) thu gom bóng POLLEN (vàng) và NECTAR (Đỏ/Xanh) để bắn (LAUNCH) làm lật HIVE (mở khóa thêm NECTAR và ghi 20đ/lần), đồng thời đặt bóng vào 4 bông hoa FLOWER và khu vườn GARDEN.",
    details: [
      "Mỗi trận đấu chính thức kéo dài 2 phút 30 giây thi đấu + 8 giây chuyển tiếp: (1) Pre-MATCH đặt Robot & 4 bóng Pre-load → (2) 30 giây AUTO (Robot tự hành hoàn toàn, không cầm tay cầm) → (3) 8 giây Transition (trọng tài nhắc nhặt tay cầm, Robot bất động) → (4) 2 phút 00 giây TELEOP (Driver lái tay).",
      "Trong 30 giây AUTO: Robot có thể rời thành sân (LEAVE +3đ), thu POLLEN từ các FLOWER/sân, dùng cảm biến/AprilTags ngắm bắn vào CELL hướng lên của HIVE mình để gây HIVE TIP (+20đ/TIP), và đỗ vào LOADING ZONE (AUTO PARK +5đ).",
      "Cơ chế MỞ KHÓA NECTAR sống còn (Mục 10.1, tr. 81): Ban đầu 5 quả NECTAR của mỗi Liên minh nằm chờ ở ALLIANCE AREA. Cứ mỗi lần HIVE mình bị lật (1 HIVE TIP), Human Player được thả 1 quả NECTAR vào sân qua LOADING ZONE (G427). Đến mốc còn 60 giây cuối (1:00 — âm thanh Chime), Liên minh được thả toàn bộ NECTAR còn lại!",
      "Chiến thuật 60 giây cuối (Endgame / FLOWER Ownership): Chỉ từ mốc 1:00 trở đi Robot mới được thả NECTAR vào 4 FLOWER (G410) để giành thưởng Bottom NECTAR Bonus (+5đ) và tranh quyền sở hữu FLOWER (+2đ/mọi bóng trong hoa), sau đó quay về LOADING ZONE (TELEOP PARK +5đ) trước khi hết giờ."
    ],
    table: {
      headers: ["Giai đoạn", "Đồng hồ", "Âm thanh (Table 9-1)", "Nhiệm vụ trọng tâm của Liên minh"],
      rows: [
        ["AUTO (Tự hành)", "2:30 → 2:00 (30s)", "Cavalry Charge → Buzzer x3", "LEAVE (+3đ), nhặt POLLEN, bắn lật HIVE (+20đ), AUTO PARK (+5đ)"],
        ["Transition", "0:08 → 0:01 (8s)", "Pick up controllers, 3-2-1", "Driver nhặt tay cầm; Robot KHÔNG được di chuyển (G403)"],
        ["TELEOP (Nửa đầu)", "2:00 → 1:00 (60s)", "3 Bells", "Chạy chu kỳ bắn lật HIVE (+20đ & mở khóa NECTAR); CHƯA bỏ NECTAR vào FLOWER!"],
        ["TELEOP (60s cuối)", "1:00 → 0:00 (60s)", "Chime (1:00) · Train Whistle (0:20)", "Thả nốt NECTAR, tranh quyền sở hữu 4 FLOWER, dồn bóng GARDEN & PARK (+5đ)"]
      ]
    },
    orangeBox: "Mục 9.11 (Trang 79): Mọi âm thanh (Chime, Train Whistle, Buzzer) chỉ mang tính hỗ trợ; nếu âm thanh lệch đồng hồ, ĐỒNG HỒ HIỂN THỊ TRÊN SÂN (visual FIELD timers) luôn là căn cứ pháp lý duy nhất!",
    verbatimEn: "In BIOBUZZ™ presented by RTX, 2 competing ALLIANCES of 2 teams each collect POLLEN and NECTAR, LAUNCHING them into their HIVE and placing them into FLOWERS. Each time a HIVE is TIPPED, points are earned, and additional NECTAR is unlocked.",
    refs: ["SEC9-FIELD", "SEC10-SCORE", "G403", "G410"]
  },
  {
    id: "SEC9-FIELD",
    group: "guide",
    subsection: "Mục 9.1–9.5 · Sân đấu FIELD, Tọa độ & Vùng (Trang 63–68)",
    titleVi: "Cấu tạo sân 144\" × 144\", Dung sai ±1 inch & Kích thước các Vùng (Zones/Areas)",
    titleEn: "Section 9.1–9.5: FIELD Dimensions, Tolerances, Zones & ALLIANCE AREA",
    evergreen: false,
    page: 64,
    severity: "info",
    importance: "high",
    roles: ["drive", "build", "code"],
    violation: "Thiết kế Robot & lập trình AUTO PHẢI chịu được dung sai ±1 inch (±2.5 cm) giữa các sân đấu thực tế (Mục 9.1, tr. 63–64)!",
    summary: "Mặt sân BIOBUZZ rộng ~144 × 144 in. (365.75 × 365.75 cm) gồm 36 tấm xốp mềm 24 × 24 × 0.59 in. xếp theo lưới tọa độ cột A–F (trái→phải), hàng 1–6 (dưới→trên). Sách luật phân biệt rõ: 'Zone' = vùng BÊN TRONG sân; 'Area' = khu vực BÊN NGOÀI sân.",
    details: [
      "Định hướng chuẩn (Mục 9.5, tr. 68): Nhìn từ phía khán giả (Audience), ALLIANCE AREA ĐỎ luôn nằm bên TRÁI (nửa sân cột A–C), ALLIANCE AREA XANH nằm bên PHẢI (nửa sân cột D–F).",
      "Băng keo đánh dấu (Mục 9.3, tr. 65): Dùng băng keo gaffer rộng 1 in. (2.5 cm) hoặc 2 in. (5.1 cm) màu đỏ & xanh electric blue; mùa BIOBUZZ không có vạch keo nào vắt ngang khe nối giữa các tấm TILE.",
      "ALLIANCE AREA (ngoài sân): Rộng ~97 in. (246.40 cm) × sâu 54 in. (137.15 cm), cao vô hạn, BAO GỒM cả vạch băng keo. Nếu BTC bố trí bàn/ghế nhỏ để đặt Operator Console thì đội KHÔNG được tự tháo bỏ hay di chuyển khi chưa được Head Ref / FTA / Field Supervisor cho phép (tr. 68).",
      "LOADING ZONE (trong sân — Ô A5 của Đỏ, Ô F2 của Xanh): Rộng ~23 in. (58.40 cm) × sâu 11 in. (27.95 cm), cao vô hạn, BAO GỒM vạch băng keo. Là nơi Robot PARK (+5đ), nơi Human Player thả NECTAR (G427) và là vùng được BẢO VỆ khỏi đối thủ (G422).",
      "GARDEN (trong sân — Góc A1 của Đỏ, Góc F6 của Xanh): Dài ~23 in. (58.40 cm) × rộng 2 in. (5.10 cm), cao vô hạn. LƯU Ý: GARDEN KHÔNG phải vùng bảo vệ — cả 2 Liên minh đều có thể lấy bóng ra khỏi GARDEN bất kỳ (Mục 10.5.3, tr. 89)!"
    ],
    table: {
      headers: ["Khu vực / Thành phần", "Vị trí", "Kích thước chuẩn TU13 (Hệ Anh ưu tiên)", "Tính chất đặc biệt"],
      rows: [
        ["FIELD (Mặt sân)", "36 TILE (A1–F6)", "144 × 144 in. (365.75 × 365.75 cm)", "Dung sai chung ±1 in. (±2.5 cm)"],
        ["1 tấm TILE xốp", "Lưới 6 × 6", "24 × 24 × 0.59 in. (60.95 × 60.95 × 1.5 cm)", "Xốp mềm AndyMark lồng khớp"],
        ["ALLIANCE AREA", "Ngoài sân (Trái Đỏ / Phải Xanh)", "97 × 54 in. (246.4 × 137.15 cm), cao ∞", "Tính cả băng keo; chứa 5 NECTAR chờ"],
        ["LOADING ZONE", "Trong sân (Đỏ: A5 · Xanh: F2)", "23 × 11 in. (58.4 × 27.95 cm), cao ∞", "Tính cả băng keo; ĐƯỢC BẢO VỆ (G422)"],
        ["GARDEN", "Trong sân (Đỏ: A1 · Xanh: F6)", "23 × 2 in. (58.4 × 5.1 cm), cao ∞", "KHÔNG bảo vệ; 1đ/bóng cuối trận"]
      ]
    },
    orangeBox: "Mục 9.1 (Trang 64): Các sân thi đấu bị tháo lắp, vận chuyển nhiều lần trong mùa giải nên luôn có sai số nhẹ. Những đội mạnh sẽ thiết kế cơ cấu và thuật toán cảm biến (AprilTag/odometry) ít bị ảnh hưởng bởi sai số ±1 inch này.",
    verbatimEn: "Each FIELD for BIOBUZZ is an approximately 144 in. by 144 in. area made of 36 interlocking soft foam TILES. The term 'zone' identifies spaces within the FIELD; 'area' describes spaces outside of the FIELD. General tolerance is +/- 1 in. (+/- 2.5 cm).",
    refs: ["SEC9-HIVE", "G304", "G422"]
  },
  {
    id: "SEC9-HIVE",
    group: "guide",
    subsection: "Mục 9.6–9.9 · Cụm HIVE, 4 FLOWER, Bóng & AprilTags (Trang 69–77)",
    titleVi: "Thông số kỹ thuật HIVE, 4 FLOWER, 56 quả bóng POLLEN/NECTAR & Bản đồ AprilTags",
    titleEn: "Section 9.6–9.9: HIVE Structure, FLOWER, SCORING ELEMENTS & AprilTags",
    evergreen: false,
    page: 69,
    severity: "info",
    importance: "critical",
    roles: ["build", "code", "drive"],
    violation: "Cơ khí & Lập trình PHẢI bám đúng kích thước miệng CELL (cao 53.5\"–65.6\"), cửa FLOWER (rộng 4\", cao 21.5\") và ID AprilTag 36h11 để chế tạo shooter/tay thả chuẩn xác!",
    summary: "Giữa sân đặt 1 cụm HIVE Structure (gồm 1 HIVE Đỏ + 1 HIVE Xanh bập bênh 2 trạng thái ổn định), dọc thành sân gắn 4 FLOWER, trên sân có 40 POLLEN (2.8\") + 16 NECTAR (3.6\"), và mặt dưới 4 CELL dán 16 mã AprilTags họ 36h11.",
    details: [
      "Cụm HIVE Structure (Mục 9.6, tr. 69–72): Khung đáy rộng 49.46 in. (125.65 cm) × sâu 38.95 in. (98.95 cm), trục xoay cao 43.95 in. (111.65 cm). Mỗi HIVE bập bênh 2 trạng thái ổn định (nghiêng 30°) gồm 2 CELL cách nhau 18.8 in. (47.8 cm).",
      "Miệng CELL để ngắm bắn (LAUNCH): Rộng ~20 in. (50.8 cm) × cao 14 in. (35.6 cm) × sâu 12 in. (30.5 cm). Đáy miệng CELL cao 53.5 in. (135.9 cm), đỉnh miệng cao 65.6 in. (166.6 cm), đáy HIVE cao 30.6 in. (77.7 cm).",
      "4 Bông hoa FLOWER gắn thành sân (Mục 9.7, tr. 72–73): Miệng thả phía trên đường kính ~4 in. (10.15 cm) ở độ cao 21.5 in. (54.6 cm) có tấm chắn lưng (backstop) cao 1.25 in. (3.15 cm). Cửa lấy bóng phía dưới (Retrieval Opening) cao 3.55 in. (9.0 cm) × sâu 3.57 in. (9.1 cm); vòng đáy cao 0.4 in. có lỗ giữ POLLEN đường kính trong 2.79 in. (7.1 cm).",
      "Vật phẩm ghi điểm — 56 quả bóng (Mục 9.8, tr. 74): 40 POLLEN màu vàng đường kính ~2.8 in. (7.1 cm, am-5851_yellow) và 8 NECTAR Đỏ + 8 NECTAR Xanh đường kính ~3.6 in. (9.1 cm, am-5852_red / blue). CẢ HAI loại bóng nhựa ResisDent™ KHÔNG tròn hoàn hảo và có sai lệch kích thước — phải chừa khe hở khi làm intake/ống dẫn!",
      "Hệ thống AprilTags 36h11 (Mục 9.9, tr. 74–77): Hình vuông 3.25 in. (8.25 cm), dán thành cụm 4 tag/sticker mặt dưới mỗi CELL (căn bằng Reference Holes): CELL Đỏ xa khán giả = ID 30–33 · CELL Đỏ gần khán giả = ID 34–37 · CELL Xanh gần khán giả = ID 38–41 · CELL Xanh xa khán giả = ID 42–45."
    ],
    table: {
      headers: ["Chi tiết kỹ thuật", "Thông số chuẩn (TU13)", "Lưu ý thiết kế cơ khí & lập trình"],
      rows: [
        ["Miệng CELL (HIVE)", "20 × 14 × 12 in. · Cao 53.5\" → 65.6\"", "Chỉ được ghi điểm bằng cách LAUNCH vào CELL hướng lên (G417)"],
        ["Miệng trên FLOWER", "Đường kính ~4 in. · Cao 21.5\" (+1.25\" chắn)", "Chỉ được đặt bóng qua miệng trên (Mục 10.5.2 & G418)"],
        ["Cửa lấy bóng đáy FLOWER", "Cao 3.55\" × Sâu 3.57\" · Lỗ đáy 2.79\"", "Dùng lấy POLLEN (2.8\") ra nhanh đầu trận; NECTAR 3.6\" không lọt qua"],
        ["Bóng POLLEN (40 quả)", "Vàng · ~2.8 in. (7.1 cm) ResisDent™", "Không tròn tuyệt đối; dễ bẹp nhẹ khi nén"],
        ["Bóng NECTAR (8 Đỏ, 8 Xanh)", "Đỏ / Xanh · ~3.6 in. (9.1 cm)", "To hơn POLLEN 0.8 in. → cần shooter/intake tương thích cả 2 cỡ!"],
        ["AprilTags (16 mã 36h11)", "3.25 in. vuông dưới 4 CELL", "Đỏ: 30–33 (xa), 34–37 (gần) · Xanh: 38–41 (gần), 42–45 (xa)"]
      ]
    },
    orangeBox: "Mục 9.8 (Trang 74): POLLEN and NECTAR are not perfectly spherical and may vary in size. Teams should plan for this variation when designing their ROBOTS (chừa dung sai nén cho bánh xe intake và đường ray bắn!).",
    verbatimEn: "HIVE pivot axis is 43.95 in. above TILES; CELL opening is ~20 x 14 x 12 in. FLOWER top opening is ~4 in. diameter at 21.5 in. height; Retrieval Opening is ~3.55 x 3.57 in. 40 POLLEN (~2.8 in.), 8 red & 8 blue NECTAR (~3.6 in.). AprilTags are 3.25 in. 36h11 clusters (IDs 30–45).",
    refs: ["G417", "G418", "R105", "R702"]
  },
  {
    id: "SEC10-SETUP",
    group: "guide",
    subsection: "Mục 10.2–10.3 · DRIVE TEAM, Xếp bóng (Staging) & Đặt Robot (Trang 81–85)",
    titleVi: "Thành phần DRIVE TEAM, Bản đồ xếp 56 quả bóng trước trận & Đặt Robot luân phiên",
    titleEn: "Section 10.2–10.3: DRIVE TEAM Roles, Staging Positions & Alternating Robot Placement",
    evergreen: false,
    page: 82,
    severity: "warn",
    importance: "critical",
    roles: ["drive", "event"],
    violation: "Đặt sai vị trí Pre-load/Robot làm chậm trận → có thể bị VERBAL WARNING (G301) hoặc mất quyền đặt lại. Tự ý 'mượn' Driver đội khác ở Playoff là vi phạm tinh thần luật (tr. 82)!",
    summary: "Hiểu đúng nhân sự được phép đứng ở ALLIANCE AREA, vị trí chính xác của 40 POLLEN + 16 NECTAR trước giờ G, và quyền yêu cầu đặt Robot luân phiên khi chiến thuật AUTO phụ thuộc vị trí đối thủ.",
    details: [
      "Thành phần DRIVE TEAM (Table 10-1, tr. 82): Tối đa 4 người cùng một đội thi, trong đó TỐI ĐA 1 NGƯỜI LỚN (DRIVE COACH — đeo thẻ 'DRIVE COACH', chỉ hướng dẫn, không cầm tay cầm hay chạm bóng). Tổng số DRIVER + HUMAN PLAYER tối đa 3 người và 100% PHẢI LÀ STUDENT (chưa tốt nghiệp THPT tính tới 01/09/2026 — đeo thẻ 'DRIVE TEAM').",
      "Xếp 40 quả POLLEN trước trận (Mục 10.3.1.A, tr. 83–84): 16 quả trong 4 FLOWER (4 quả/hoa) + 4 quả xếp thành hàng trong Red GARDEN + 4 quả xếp thành hàng trong Blue GARDEN + 16 quả Pre-load (4 quả/Robot, đặt trong/trên Robot hoặc trên mặt TILE phía sân mình chạm vào Robot).",
      "Xếp 16 quả NECTAR trước trận (Mục 10.3.1.B, tr. 84): 3 quả đặt trong mỗi CELL hướng lên cùng màu (tổng 6 quả — xếp sát thành sau về phía ALLIANCE AREA) + 5 quả đặt sẵn trong mỗi ALLIANCE AREA cùng màu (tổng 10 quả). Mẹo nhớ hướng HIVE: CELL nào chĩa thẳng về phía 1 FLOWER thì CELL đó CHÚC XUỐNG!",
      "Khi Robot vắng mặt hoặc bị DISABLE trước trận (Mục 10.3.1 & 10.3.4, tr. 83–85): 4 quả Pre-load của Robot vắng mặt được đặt giữa LOADING ZONE sát thành sân. Đội vẫn ĐƯỢC NHẬN điểm trận của Liên minh miễn là Robot đã qua Inspection và có ít nhất 1 STUDENT DRIVE TEAM đứng trong ALLIANCE AREA!",
      "Thứ tự đặt Robot luân phiên (Mục 10.3.4, tr. 85): Nếu thấy vị trí đối thủ ảnh hưởng chiến thuật AUTO, báo Head REFEREE TRƯỚC KHI SETUP để đặt luân phiên theo thứ tự cứng: (1) Robot Đỏ 1 → (2) Robot Xanh 1 → (3) Robot Đỏ 2 → (4) Robot Xanh 2. (Vòng loại: Red 1/Blue 1 đặt trước; Playoff: Đội trưởng Liên minh chọn)."
    ],
    table: {
      headers: ["Vật phẩm / Vai trò", "Số lượng", "Vị trí / Quy định chính xác (TU13)"],
      rows: [
        ["DRIVE COACH", "Tối đa 1", "Có thể là người lớn; đeo thẻ 'DRIVE COACH'; cấm cầm tay cầm (G426)"],
        ["DRIVER + HUMAN PLAYER", "Gộp tối đa 3", "BẮT BUỘC là STUDENT (chưa xong THPT ngày 01/09/2026); thẻ 'DRIVE TEAM'"],
        ["40 POLLEN (ban đầu)", "16 + 8 + 16", "4/FLOWER (16) · 4/GARDEN (8) · 4 Pre-load/Robot (16)"],
        ["16 NECTAR (ban đầu)", "6 + 10", "3/CELL hướng lên cùng màu (6) · 5/ALLIANCE AREA cùng màu (10)"]
      ]
    },
    orangeBox: "Mục 10.2 (Trang 82): CẤM các đội 'nhận nuôi/mượn' Driver giỏi của đội đồng minh để trục lợi ở Playoff! Trường hợp ngoại lệ nhân văn (vd: xe buýt đội bị kẹt đường chưa tới kịp) mới được đội hàng xóm cho mượn Driver tạm theo tinh thần Gracious Professionalism.",
    verbatimEn: "A DRIVE TEAM is up to 4 people from the same team (max 1 non-STUDENT). Staging: 40 POLLEN (4/FLOWER, 4/GARDEN, 4 pre-load/ROBOT); 16 NECTAR (3/upward CELL, 5/ALLIANCE AREA). Alternating placement: 1st Red -> 1st Blue -> 2nd Red -> 2nd Blue.",
    refs: ["G304", "G425", "G426", "G427"]
  },
  {
    id: "SEC10-SCORE",
    group: "guide",
    subsection: "Mục 10.5 · Tiêu chí Chấm điểm & Chiến lược săn 6 RP (Trang 86–91)",
    titleVi: "Bảng điểm chi tiết (Table 10-2), Quy tắc Sở hữu FLOWER & Công thức săn tối đa 6 RP",
    titleEn: "Section 10.5: Scoring Criteria, FLOWER Ownership & Ranking Points (Tables 10-2 & 10-3)",
    evergreen: false,
    page: 91,
    severity: "info",
    importance: "critical",
    roles: ["drive", "code", "build"],
    violation: "Đọc sai quy tắc FLOWER Owner hoặc bấm bắn liên tục làm hỏng cú HIVE TIP sẽ mất ngay hàng chục điểm và mất RP quyết định thứ hạng!",
    summary: "Điểm trận (MATCH points) quyết định thắng/thua (+3 RP thắng, +1 RP hòa), còn 3 mốc thành tích thưởng (SWARM, POLLINATOR 1 & 2) mang lại thêm tối đa +3 RP nữa — tổng tối đa 6 RP/trận Vòng loại!",
    details: [
      "HIVE TIP (20đ AUTO / 20đ TELEOP — Mục 10.5.1, tr. 87): Tính khi HIVE lật từ trạng thái ổn định này sang trạng thái kia VÀ bộ giảm chấn (damper) chạm vào khung. Cú TIP hoàn tất TRƯỚC khi bắt đầu TELEOP (kể cả trong 8s chuyển tiếp nếu bóng đã bắn trong AUTO!) được chấm là AUTO TIP! Lưu ý: Bắn vào CELL đang chúc xuống trong lúc HIVE đang lật có thể làm khựng lại và mất TIP.",
      "Bóng còn trong CELL hướng lên cuối trận (2đ/quả): Tính cho cả POLLEN và NECTAR sau khi mọi vật ngừng chuyển động cuối trận.",
      "FLOWER Scoring (Mục 10.5.2, tr. 88–89): Bóng được chấm khi ít nhất 1 phần nằm trong vùng giữa vòng trên và vòng giữa của FLOWER (CAD Ref 10-4). CHỈ được thả từ miệng trên (G418) và CHỈ thả NECTAR từ mốc 1:00 trở đi (G410).",
      "Bottom NECTAR Bonus (+5đ/FLOWER): Liên minh có quả NECTAR nằm THẤP NHẤT trong FLOWER.",
      "FLOWER Owner (+2đ/MỌI quả trong hoa): Liên minh có quả NECTAR nằm CAO NHẤT trong FLOWER sở hữu hoa đó và ăn 2đ cho TẤT CẢ POLLEN & NECTAR chấm điểm trong hoa (bất kể Liên minh nào bỏ vào!). Ví dụ: Trong 1 FLOWER từ dưới lên có [NECTAR Đỏ → 3 POLLEN → NECTAR Xanh]: Đỏ ăn +5đ Bottom Bonus, nhưng Xanh là Owner nên Xanh ăn 5 quả × 2đ = +10đ!",
      "GARDEN (1đ/quả cuối trận — Mục 10.5.3, tr. 89): Chỉ cần chạm 1 phần vào GARDEN; tính điểm cho màu GARDEN đó bất kể bóng màu nào hay ai bỏ vào.",
      "LEAVE (3đ AUTO) & PARK (5đ AUTO / 5đ TELEOP — Mục 10.5.4, tr. 90): LEAVE = hết AUTO không còn chạm thành sân; PARK = ít nhất 1 phần Robot ở trong LOADING ZONE.",
      "Mẹo săn SWARM RP (+1 RP cần ≥ 16đ LEAVE+PARK): 2 Robot đều LEAVE (6đ) + cả 2 PARK cuối TELEOP (10đ) = ĐÚNG 16đ! Hoặc 2 LEAVE (6đ) + 1 Robot AUTO PARK (5đ) + 1 Robot TELEOP PARK (5đ) = 16đ!"
    ],
    table: {
      headers: ["Hạng mục (Table 10-2 & 10-3)", "AUTO", "TELEOP", "Mốc thưởng RP (Khu vực & Vòng loại)"],
      rows: [
        ["LEAVE (rời thành sân hết AUTO)", "3đ", "—", "Cộng dồn vào SWARM RP"],
        ["PARK (≥1 phần trong LOADING ZONE)", "5đ", "5đ", "SWARM RP: Tổng LEAVE + PARK ≥ 16đ (+1 RP)"],
        ["HIVE TIP (lật HIVE + damper chạm khung)", "20đ", "20đ", "POLLINATOR 1: ≥ 4 TIPS (+1 RP) · POLLINATOR 2: ≥ 7 TIPS (+1 RP)"],
        ["Bóng còn trong CELL hướng lên (cuối trận)", "—", "2đ / quả", "Cả POLLEN và NECTAR"],
        ["FLOWER — Bottom NECTAR Bonus", "—", "5đ / hoa", "Quả NECTAR thấp nhất trong vùng chấm của hoa"],
        ["FLOWER — Owner (NECTAR cao nhất)", "—", "2đ / quả", "Ăn 2đ cho MỌI quả POLLEN & NECTAR trong hoa đó"],
        ["GARDEN (bất kể màu bóng)", "—", "1đ / quả", "Chạm ≥1 phần vào GARDEN màu mình"],
        ["Kết quả trận Vòng loại", "—", "—", "THẮNG = +3 RP · HÒA = +1 RP (Tối đa 6 RP/trận)"]
      ]
    },
    orangeBox: "Mục 10.5 (Trang 86): Bảng điểm trực tiếp do tình nguyện viên nhập tay nên chậm trễ hoặc sai sót tạm thời trên màn hình live score KHÔNG PHẢI là ARENA FAULT. Đội nên thao tác rõ ràng, dứt khoát để trọng tài dễ chấm chính xác!",
    verbatimEn: "HIVE TIP = 20 pts; Remaining in CELL = 2 pts; FLOWER Bottom NECTAR Bonus = 5 pts; Owned FLOWER = 2 pts per element; GARDEN = 1 pt; LEAVE = 3 pts; PARK = 5 pts. RP: SWARM >=16 pts, POLLINATOR 1 >=4 TIPS, POLLINATOR 2 >=7 TIPS, WIN = 3 RP, TIE = 1 RP.",
    refs: ["G410", "G417", "G418", "G427"]
  },
  {
    id: "SEC10-PENALTY",
    group: "guide",
    subsection: "Mục 10.6–10.8 · Hệ thống Phạt, Thẻ Vàng/Đỏ & Hậu cần Bóng (Trang 92–97)",
    titleVi: "Cách trọng tài tính lỗi, Thẻ Vàng/Đỏ (Vòng loại vs Playoff) & Xử lý bóng ra khỏi sân",
    titleEn: "Section 10.6–10.8: Duration Terms, Cards (Table 10-5), Head REFEREE & Ball Logistics",
    evergreen: true,
    page: 92,
    severity: "red",
    importance: "critical",
    roles: ["drive", "event"],
    violation: "2 Thẻ Vàng tự động đổi thành 1 THẺ ĐỎ (DISQUALIFIED = 0 điểm & 0 RP)! Ở Playoff, Thẻ áp lên TOÀN BỘ LIÊN MINH (Mục 10.6.3, tr. 95)!",
    summary: "Hiểu rõ ngôn ngữ xử phạt của sách luật giúp đội tránh bẫy STRATEGIC (bị Thẻ Vàng/Đỏ), hiểu cách thẻ mang sang trận sau và biết xử lý đúng khi bóng văng ra khỏi sân hoặc đặt lệch trước trận.",
    details: [
      "4 Khái niệm Thời lượng & Ý định (Mục 10.6, tr. 92): MOMENTARY = dưới ~3 giây; CONTINUOUS = trên ~10 giây; REPEATED = lặp lại > 1 lần trong cùng 1 trận; STRATEGIC = cố tình hoặc liều lĩnh có thể lường trước để trục lợi (tai nạn bất ngờ KHÔNG bị tính là STRATEGIC, nhưng nếu bị nhắc cảnh cáo nhiều lần cho cùng 1 lỗi thì sẽ bị xét STRATEGIC!).",
      "Giá trị lỗi phạt (Table 10-4, tr. 92–93): MINOR FOUL = cộng +5đ cho đối thủ; MAJOR FOUL = cộng +20đ cho đối thủ; DISABLED = trọng tài tắt toàn bộ động cơ Robot tới hết trận; DISQUALIFIED = 0 điểm trận & 0 RP (Vòng loại: chỉ đội vi phạm bị 0đ, đồng minh không bị ảnh hưởng per T601; Playoff: CẢ LIÊN MINH 0đ!).",
      "Cơ chế Thẻ Vàng & Thẻ Đỏ (Mục 10.6.1–10.6.3, tr. 93–95): Nhận Thẻ Vàng hoặc Thẻ Đỏ xong đội vẫn mang theo 1 Thẻ Vàng sang các trận tiếp theo trong cùng giai đoạn! Nhận Thẻ Vàng thứ 2 → tự động chuyển thành THẺ ĐỎ (DQ). Mọi Thẻ Vàng & cảnh cáo G301 được XÓA SẠCH khi kết thúc Practice, kết thúc Vòng loại và kết thúc Playoff bảng; các cảnh cáo khác của Head Ref mang từ Vòng loại sang Playoff!",
      "Trận SURROGATE (*) dính thẻ thì sao? (Table 10-5, tr. 94): Thẻ Vàng/Đỏ dính trong trận SURROGATE không bỏ qua mà được ÁP LÙI về trận Vòng loại liền trước đó của đội!",
      "Thẩm quyền Head REFEREE (Mục 10.7, tr. 97): Phán quyết là cuối cùng; KHÔNG nhân sự giải nào được xem video, ảnh hay bản vẽ lại từ bất kỳ nguồn nào dưới mọi hình thức.",
      "Hậu cần bóng văng ra ngoài sân & Bóng đặt lệch (Mục 10.8.2, tr. 97): POLLEN văng ra ngoài → FIELD STAFF thả lại sân ở chỗ gần nhất thuận tiện; NECTAR văng ra ngoài → trả về DRIVE TEAM màu đó để Human Player thả lại theo G427. ĐẶC BIỆT: Bắt đầu trận mà bóng bị thiếu, hỏng hoặc đặt sai vị trí KHÔNG PHẢI ARENA FAULT — đội PHẢI kiểm tra và báo FIELD STAFF ngay TRƯỚC khi trận bắt đầu!"
    ],
    table: {
      headers: ["Thời điểm bị rút Thẻ (Table 10-5)", "Trận đấu bị áp dụng Thẻ"],
      rows: [
        ["Trước Vòng loại (Practice / Pit)", "Head Ref có thể giữ Cảnh cáo / Thẻ Vàng sang trận Vòng loại 1 nếu nghiêm trọng"],
        ["Trong trận Vòng loại thường", "Áp dụng vào trận Vòng loại hiện tại (hoặc vừa kết thúc) của riêng đội đó"],
        ["Trong trận SURROGATE (*)", "Áp dụng LÙI về trận Vòng loại chính thức liền trước của đội đó!"],
        ["Giữa Vòng loại và Playoff", "Áp dụng vào trận Playoff ĐẦU TIÊN của CẢ LIÊN MINH"],
        ["Trong vòng Playoff", "Áp dụng vào trận Playoff hiện tại của CẢ LIÊN MINH (10.6.3)"]
      ]
    },
    orangeBox: "Mục 10.8.2 (Trang 97): Bóng bị hỏng trong trận sẽ KHÔNG được thay mới cho tới khi reset trận kế tiếp. Trước mỗi trận đấu, Drive Team phải liếc nhanh kiểm tra đủ 4 POLLEN/FLOWER, 4/GARDEN và 3 NECTAR/CELL hướng lên để báo trọng tài ngay nếu thiếu!",
    verbatimEn: "MOMENTARY (<~3s), CONTINUOUS (>~10s), REPEATED (>1x/MATCH), STRATEGIC (aimed at gaining competitive advantage). 2nd YELLOW CARD converts to RED CARD. Playoff cards apply to entire ALLIANCE. Exited POLLEN reintroduced by FIELD STAFF; exited NECTAR returned to DRIVE TEAM.",
    refs: ["T201", "T301", "T401", "T601", "G405"]
  }
];
