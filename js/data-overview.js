// ============================================================================
// 2026-2027 FIRST Tech Challenge — BIOBUZZ™ Presented by RTX (Version: TU13)
// Dữ liệu tổng quan, sân đấu, tính điểm, âm thanh, lỗi phạt & đường dẫn gốc
// MỌI THÔNG TIN ĐƯỢC TRÍCH XUẤT 100% TỪ COMPETITION MANUAL TU13 (175 TRANG)
// ============================================================================

window.FTC_OVERVIEW = {
  manual: {
    season: "2026–2027",
    theme: "FIRST® CANOPY™",
    game: "BIOBUZZ™ Presented by RTX",
    version: "TU13",
    totalPages: 175,
    englishAuthorityNote:
      "Theo Mục 1.7.1 & 1.7.2 (Trang 17–18): Competition Manual bản PDF tiếng Anh mới nhất là nguồn thẩm quyền cao nhất (source of truth). Các đơn vị hệ Anh (inch, ft, lb) có giá trị ưu tiên hơn hệ mét (cm, m, kg) trong ngoặc. Hộp màu cam cung cấp giải thích/lưu ý nhưng KHÔNG thay thế điều luật nếu xảy ra mâu thuẫn.",
    teamUpdatesNote:
      "Theo Mục 1.7.3 (Trang 19): Team Updates phát hành thứ Năm hàng tuần từ ngày Kickoff đến trước FIRST Championship 2 tuần. Bản cập nhật công bố SAU buổi họp Driver's Meeting của một giải sẽ KHÔNG áp dụng cho giải đó.",
    qaNote:
      "Theo Mục 1.7.4 (Trang 19): Hệ thống Q&A mở từ 28/09/2026 (12:00 p.m. ET) qua tài khoản Lead Coach 1 hoặc Lead Coach 2. Q&A hỗ trợ trao đổi nhưng không thay thế sách luật; REFEREE và INSPECTOR là người có thẩm quyền cuối cùng tại giải."
  },

  // Chỉ giữ các đường dẫn chính thức xuất hiện trực tiếp trong sách luật TU13
  officialLinks: [
    {
      title: "FIRST® Tech Challenge (Trang chính thức)",
      url: "https://www.firstinspires.org/robotics/ftc",
      source: "Header mọi trang · Trang 1–175",
      desc: "Trang chủ chính thức của FIRST Tech Challenge (tài liệu mùa giải, Game & Season Materials, Playing Field Resources, Q&A)."
    },
    {
      title: "FIRST® CANOPY™ 2026–2027 Season Overview",
      url: "https://www.firstinspires.org/first-canopy",
      source: "Section 2 · Trang 21",
      desc: "Trang tổng quan chủ đề mùa giải 2026–2027 FIRST CANOPY (BIOGLOW, BIOBUZZ, BIOCORE)."
    },
    {
      title: "FTC-Events (Tra cứu HOME REGION, lịch thi đấu, suất Advancement)",
      url: "https://ftc-events.firstinspires.org/",
      source: "Section 4 & 13.6 · Trang 27, 31, 149, 153",
      desc: "Tra cứu vùng HOME REGION của đội, số suất thăng hạng (Advancement) và kết quả trận đấu."
    },
    {
      title: "Email hỗ trợ chính thức FIRST Tech Challenge",
      url: "mailto:customerservice@firstinspires.org",
      source: "Section 1.5.3, 1.7.1, 12, R708 · Trang 16, 18, 27, 121, 143",
      desc: "Liên hệ customerservice@firstinspires.org để xin phán quyết chính thức về tính hợp lệ linh kiện, phản hồi lỗi luật hoặc hỗ trợ sự kiện."
    }
  ],

  // Giải thích quy ước ký hiệu luật (Section 1.7.1 · Trang 17–18)
  rulePrefixes: [
    { code: "I", name: "Competition Eligibility & Inspection", vi: "Tư cách thi đấu & Kiểm tra Robot", section: "Section 3", pages: "Trang 22–25" },
    { code: "E", name: "Event Rules", vi: "Luật Sự kiện, An toàn, Pit & Khai/Bế mạc", section: "Section 5", pages: "Trang 33–41" },
    { code: "A", name: "Awards", vi: "Giải thưởng, Portfolio & Phỏng vấn", section: "Section 6", pages: "Trang 43–59" },
    { code: "G", name: "Game Rules", vi: "Luật Thi đấu trên sân (An toàn, Pre-MATCH, AUTO, TELEOP)", section: "Section 11", pages: "Trang 99–118" },
    { code: "R", name: "ROBOT Construction Rules", vi: "Luật Thiết kế & Chế tạo Robot, Điện, Điều khiển", section: "Section 12", pages: "Trang 119–145" },
    { code: "T", name: "Tournament", vi: "Luật Giải đấu, Replay, Question Box, Vòng loại & Playoff", section: "Section 13", pages: "Trang 147–166" },
    { code: "L", name: "League Play Tournaments", vi: "Thể thức thi đấu League", section: "Section 14", pages: "Trang 167" },
    { code: "C", name: "FIRST Championship", vi: "Luật riêng Vòng Chung kết Thế giới (Liên minh 3 Robot)", section: "Section 15", pages: "Trang 169–170" }
  ],

  // Các mốc thời gian & âm thanh trận đấu (Section 9.11, Table 9-1 · Trang 79 & Section 10.4 · Trang 85)
  matchTimeline: [
    {
      phase: "Bắt đầu trận đấu (AUTO)",
      timer: "2:30",
      audio: "“This MATCH begins in 3, 2, 1, GO” (tùy chọn) + “Cavalry Charge”",
      detail: "Bắt đầu 30 giây Tự hành (AUTO). Driver chỉ được bấm Start (▶) trong biên độ MOMENTARY (<3s) khi trận bắt đầu (G401).",
      ref: "Table 9-1 (tr. 79), G401 (tr. 106)"
    },
    {
      phase: "Kết thúc AUTO",
      timer: "2:00",
      audio: "“Buzzer x 3”",
      detail: "Chấm điểm LEAVE và AUTO PARK. Chuyển vào giai đoạn chuyển tiếp 8 giây.",
      ref: "Table 9-1 (tr. 79), Sec 10.5.F (tr. 86)"
    },
    {
      phase: "Chuyển tiếp AUTO → TELEOP (8 giây)",
      timer: "0:08 → 0:01",
      audio: "“Drivers, pick up your controllers, 3-2-1”",
      detail: "Robot KHÔNG được có bất kỳ chuyển động có cấp nguồn nào (G403)! HIVE TIP hoàn tất trước khi TELEOP bắt đầu vẫn tính vào điểm AUTO (Sec 10.5.B).",
      ref: "Table 9-1 (tr. 79), Sec 10.5.B (tr. 86), G403 (tr. 107)"
    },
    {
      phase: "Bắt đầu TELEOP (2 phút)",
      timer: "2:00",
      audio: "“3 Bells”",
      detail: "Driver bắt đầu điều khiển Robot bằng tay cầm trong 2 phút.",
      ref: "Table 9-1 (tr. 79), Sec 10.4 (tr. 85)"
    },
    {
      phase: "Mở khóa Quyền sở hữu FLOWER & toàn bộ NECTAR",
      timer: "1:00",
      audio: "“Chime”",
      detail: "MỐC CỰC KỲ QUAN TRỌNG! Từ 60 giây cuối: (1) Robot MỚI ĐƯỢC đưa NECTAR vào vùng ghi điểm FLOWER (G410); (2) Drive Team được đưa toàn bộ NECTAR còn lại ở Alliance Area vào sân (G426).",
      ref: "Table 9-1 (tr. 79), G410 (tr. 110), G426 (tr. 117)",
      critical: true
    },
    {
      phase: "20 giây cuối (Endgame warning)",
      timer: "0:20",
      audio: "“Train Whistle”",
      detail: "Cảnh báo còn 20 giây để chốt quyền sở hữu FLOWER và đưa Robot về LOADING ZONE lấy điểm PARK (5 điểm).",
      ref: "Table 9-1 (tr. 79), Sec 10.5.4 (tr. 90)"
    },
    {
      phase: "Kết thúc trận đấu",
      timer: "0:00",
      audio: "“3-second Buzzer”",
      detail: "Dừng mọi chuyển động có cấp nguồn ngay lập tức (G404), bấm Stop (■) và đặt tay cầm xuống. Chỉ thu Robot khi Head REFEREE ra hiệu (Sec 10.8.4).",
      ref: "Table 9-1 (tr. 79), G404 (tr. 107)"
    },
    {
      phase: "Dừng trận khẩn cấp",
      timer: "N/A",
      audio: "“Foghorn”",
      detail: "Trận đấu bị dừng khẩn cấp bởi FIELD STAFF (nguy cơ hư sân hoặc chấn thương).",
      ref: "Table 9-1 (tr. 79), T201 (tr. 147)"
    }
  ],

  // Bảng điểm BIOBUZZ (Section 10.5.5, Table 10-2 & Table 10-3 · Trang 91)
  scoringTable: [
    { category: "ROBOT", item: "LEAVE (Rời hoàn toàn thành sân khi hết AUTO)", auto: "3", teleop: "—", rp: "Gộp tính SWARM RP", ref: "Sec 10.5.4 & Table 10-2 (tr. 90–91)" },
    { category: "ROBOT", item: "PARK (Ít nhất 1 phần Robot trong LOADING ZONE)", auto: "5", teleop: "5", rp: "Gộp tính SWARM RP", ref: "Sec 10.5.4 & Table 10-2 (tr. 90–91)" },
    { category: "HIVE", item: "HIVE TIP (Lật tổ ong sang trạng thái ổn định kia & chạm damper)", auto: "20", teleop: "20", rp: "Tính POLLINATOR 1 & 2 RP", ref: "Sec 10.5.1 & Table 10-2 (tr. 87, 91)" },
    { category: "HIVE", item: "POLLEN / NECTAR còn nằm trong CELL hướng lên lúc hết trận", auto: "—", teleop: "2 / vật", rp: "—", ref: "Sec 10.5.1 & Table 10-2 (tr. 87, 91)" },
    { category: "FLOWER", item: "Bottom NECTAR Bonus (NECTAR nằm dưới cùng trong vùng ghi điểm FLOWER)", auto: "—", teleop: "5 / FLOWER", rp: "—", ref: "Sec 10.5.2 & Table 10-2 (tr. 88, 91)" },
    { category: "FLOWER", item: "POLLEN / NECTAR nằm trong FLOWER mà Liên minh SỞ HỮU (NECTAR màu mình ở trên cùng)", auto: "—", teleop: "2 / vật", rp: "—", ref: "Sec 10.5.2 & Table 10-2 (tr. 88–89, 91)" },
    { category: "GARDEN", item: "POLLEN / NECTAR (bất kể màu) ít nhất 1 phần trong GARDEN của Liên minh lúc hết trận", auto: "—", teleop: "1 / vật", rp: "—", ref: "Sec 10.5.3 & Table 10-2 (tr. 89–91)" }
  ],

  rpThresholds: [
    { name: "WIN (Thắng trận)", rp: "+3 RP", regional: "Nhiều điểm MATCH hơn đối thủ", other: "Nhiều điểm MATCH hơn đối thủ", champ: "Nhiều điểm MATCH hơn đối thủ", ref: "Table 10-2 (tr. 91)" },
    { name: "TIE (Hòa trận)", rp: "+1 RP", regional: "Bằng điểm MATCH với đối thủ", other: "Bằng điểm MATCH với đối thủ", champ: "Bằng điểm MATCH với đối thủ", ref: "Table 10-2 (tr. 91)" },
    { name: "SWARM RP", rp: "+1 RP", regional: "≥ 16 điểm (Tổng LEAVE + PARK)", other: "≥ 16 điểm (Tổng LEAVE + PARK)", champ: "TBA (công bố qua Team Updates)", ref: "Table 10-2 & 10-3 (tr. 91)" },
    { name: "POLLINATOR 1 RP", rp: "+1 RP", regional: "≥ 4 HIVE TIPS", other: "≥ 4 HIVE TIPS", champ: "TBA (công bố qua Team Updates)", ref: "Table 10-2 & 10-3 (tr. 91)" },
    { name: "POLLINATOR 2 RP", rp: "+1 RP", regional: "≥ 7 HIVE TIPS", other: "≥ 7 HIVE TIPS", champ: "TBA (công bố qua Team Updates)", ref: "Table 10-2 & 10-3 (tr. 91)" }
  ],

  // Hệ thống lỗi phạt & Định nghĩa thời lượng (Section 10.6, Table 10-4 · Trang 92–96)
  penalties: [
    { type: "VERBAL WARNING", badge: "warn", effect: "Cảnh cáo bằng lời từ nhân sự giải hoặc Head REFEREE.", note: "Nhiều cảnh cáo cùng lỗi trong 1 trận hoặc nhiều trận khiến trọng tài xem xét lỗi STRATEGIC. G301 warning xóa sau mỗi giai đoạn; các warning khác của Head Ref giữ từ Vòng loại sang Playoff (tr. 94).", ref: "Table 10-4 (tr. 92), Sec 10.6.1 (tr. 94)" },
    { type: "MINOR FOUL", badge: "minor", effect: "Cộng +5 điểm vào tổng điểm MATCH của liên minh đối thủ.", note: "Áp dụng cho từng lần vi phạm hoặc từng SCORING ELEMENT vi phạm (vd: G426, G427, G428).", ref: "Table 10-4 (tr. 92), Table 10-6 (tr. 95)" },
    { type: "MAJOR FOUL", badge: "major", effect: "Cộng +20 điểm vào tổng điểm MATCH của liên minh đối thủ.", note: "Lỗi nặng (vd: G405, G410, G421 mỗi 3 giây PIN quá hạn cộng thêm 1 MAJOR FOUL!).", ref: "Table 10-4 (tr. 92), Table 10-6 (tr. 95)" },
    { type: "YELLOW CARD", badge: "yellow", effect: "Thẻ Vàng cảnh cáo lỗi nghiêm trọng / STRATEGIC. Thẻ Vàng thứ 2 trong cùng giai đoạn giải tự động thành THẺ ĐỎ!", note: "Ở Vòng Playoff, Thẻ Vàng áp dụng cho CẢ LIÊN MINH (Sec 10.6.3, tr. 95). Xóa sạch sau Practice, Qualification, Division Playoff và mỗi League Meet.", ref: "Table 10-4 (tr. 92), Sec 10.6.1–10.6.3 (tr. 93–95)" },
    { type: "RED CARD", badge: "red", effect: "Thẻ Đỏ → Truất quyền thi đấu (DISQUALIFIED) trận đó, đồng thời đội mang theo 1 Thẻ Vàng sang các trận tiếp theo.", note: "Nếu nguyên nhân do ARENA FAULT dẫn tới replay thì Thẻ sẽ được hủy (Sec 10.6.1, tr. 93).", ref: "Table 10-4 (tr. 93), Sec 10.6.1 (tr. 93)" },
    { type: "DISABLED", badge: "disabled", effect: "Trọng tài yêu cầu dừng Robot (bấm ■ Stop trên DS), vô hiệu hóa toàn bộ đầu ra trong phần còn lại của trận.", note: "Chỉ REFEREE mới có quyền tuyên bố DISABLED (T402). Cố tình không dừng → RED CARD (G413).", ref: "Table 10-4 (tr. 93), T402 (tr. 150), G413 (tr. 111)" },
    { type: "DISQUALIFIED", badge: "red", effect: "Vòng loại: đội bị DQ nhận 0 điểm MATCH & 0 RP (đồng minh KHÔNG bị ảnh hưởng theo T601). Playoff: CẢ LIÊN MINH nhận 0 điểm MATCH và thua trận.", note: "Trong Qualification Ranking (Table 13-1), trận DQ đóng góp 0 cho mọi tiêu chí xếp hạng.", ref: "Table 10-4 (tr. 93), T601 (tr. 155), Sec 13.7 (tr. 156)" }
  ],

  durationTerms: [
    { term: "MOMENTARY", meaning: "Thời lượng ít hơn xấp xỉ 3 giây (< ~3s).", ref: "Sec 10.6 (tr. 92) & Glossary (tr. 173)" },
    { term: "CONTINUOUS", meaning: "Thời lượng nhiều hơn xấp xỉ 10 giây (> ~10s).", ref: "Sec 10.6 (tr. 92) & Glossary (tr. 171)" },
    { term: "REPEATED", meaning: "Hành động xảy ra hơn 1 lần trong cùng 1 MATCH.", ref: "Sec 10.6 (tr. 92) & Glossary (tr. 174)" },
    { term: "STRATEGIC", meaning: "Hành động thực hiện nhằm mục đích giành lợi thế thi đấu (cố ý hoặc liều lĩnh với hậu quả thấy trước; sự cố tình cờ không phải STRATEGIC trừ khi cố tình lợi dụng hoặc lặp lại sau cảnh cáo).", ref: "Sec 10.6 (tr. 92) & Glossary (tr. 174)" }
  ],

  // Vật phẩm sân đấu & Vùng sân (cho bản đồ tương tác SVG — Section 9 & 10.3.1)
  fieldElements: [
    {
      id: "field-base",
      name: "Mặt sân FIELD (36 TILES)",
      page: 64,
      section: "Section 9.2 & 9.4",
      specs: [
        "Kích thước lòng sân: ~144 in. × 144 in. (365.75 cm × 365.75 cm), sai số chung ±1 in. (±2.5 cm).",
        "Gồm 36 tấm xốp mềm (6×6): mỗi tấm ~24 in. × 24 in. × 0.59 in. (60.95 × 60.95 × 1.50 cm).",
        "Hệ tọa độ: Cột A, B, C là bên Liên minh ĐỎ (trái từ hướng khán giả); Cột D, E, F là bên Liên minh XANH (phải)."
      ],
      rules: ["G304", "G402", "R201", "R204", "T404"],
      teachingTip: "Nhớ kỹ ranh giới cột C/D giữa sân: khi đặt Robot Pre-MATCH (G304.A) và trong suốt 30s AUTO (G402), Liên minh Đỏ ưu tiên cột A-B-C, Liên minh Xanh ưu tiên cột D-E-F!"
    },
    {
      id: "hive",
      name: "Cụm HIVE Structure (Red HIVE & Blue HIVE)",
      page: 69,
      section: "Section 9.6, 9.9, 10.5.1",
      specs: [
        "Đặt giữa sân (ô C3, C4, D3, D4). Khung đáy rộng 49.46 in. (125.65 cm) × sâu 38.95 in. (98.95 cm).",
        "Trục xoay (Pivot) cao 43.95 in. (111.65 cm) so với mặt TILE. Hai HIVE cách nhau tâm-tâm 25.5 in. (64.75 cm).",
        "Mỗi HIVE có cơ chế bập bênh 2 trạng thái ổn định (bi-stable, nghiêng 30°), gồm 2 CELL cách nhau 18.84 in. (47.85 cm).",
        "Miệng CELL: rộng ~20 in. (50.8 cm) × cao 14 in. (35.6 cm) × sâu 12 in. (30.5 cm). Đáy miệng CELL cao 53.5 in. (135.90 cm), đỉnh cao 65.6 in. (166.60 cm), đáy HIVE cao 30.6 in. (77.70 cm).",
        "Xếp bóng ban đầu: 3 NECTAR trong mỗi CELL hướng lên (CELL hướng về phía FLOWER sẽ chúc xuống!).",
        "AprilTags (36h11, 3.25 in. vuông) dán mặt dưới mỗi CELL: Đỏ xa khán giả = 30–33; Đỏ phía khán giả = 34–37; Xanh phía khán giả = 38–41; Xanh xa khán giả = 42–45.",
        "Điểm: 20 điểm / HIVE TIP (AUTO & TELEOP) + 2 điểm / bóng còn lại trong CELL hướng lên lúc hết trận. Mốc RP: ≥4 TIPS (Pollinator 1 RP), ≥7 TIPS (Pollinator 2 RP)."
      ],
      rules: ["G409", "G417", "G426"],
      teachingTip: "CHỈ được làm lật HIVE bằng cách LAUNCH bóng vào CELL hướng lên (G417)! Không được húc khung, không được bắn cản HIVE đối thủ, và KHÔNG được đứng dưới HIVE hứng trực tiếp bóng rơi ra khi HIVE lật trước khi bóng chạm sàn (G409)!"
    },
    {
      id: "flowers",
      name: "4 Bông hoa (FLOWERS)",
      page: 72,
      section: "Section 9.7 & 10.5.2",
      specs: [
        "4 FLOWER gắn dọc thành sân (ô B6/C6 trên, A2/A3 trái, F4/F5 phải, D1/E1 dưới).",
        "Miệng trên: đường kính ~4 in. (10.15 cm), cao ~21.5 in. (54.6 cm) so với mặt TILE, có tấm chắn lưng (backstop) cao 1.25 in. (3.15 cm).",
        "Cửa lấy bóng đáy (Retrieval Opening): cao 3.55 in. (9.0 cm) × sâu 3.57 in. (9.1 cm) — chỉ POLLEN (2.8 in.) lọt ra được, còn NECTAR (3.6 in.) bị giữ trên vòng giữa.",
        "Xếp ban đầu: 4 POLLEN trong mỗi FLOWER (tổng 16 POLLEN).",
        "Vùng ghi điểm: giữa vòng trên và vòng giữa (ít nhất 1 phần bóng nằm trong vùng này).",
        "Điểm: Bottom NECTAR Bonus = 5 điểm (màu NECTAR dưới cùng). FLOWER Owner (màu NECTAR trên cùng) nhận 2 điểm cho MỌI POLLEN & NECTAR trong FLOWER đó!"
      ],
      rules: ["G304", "G410", "G415", "G418"],
      teachingTip: "NHỚ 3 ĐIỀU SỐNG CÒN VỀ FLOWER: (1) Robot KHÔNG được chạm hoặc nằm trong vùng ghi điểm FLOWER khi xuất phát (G304.D); (2) KHÔNG được bỏ NECTAR vào FLOWER trước mốc 60 giây cuối — phạm lỗi bị MAJOR FOUL (+20đ) MỖI QUẢ NECTAR (G410); (3) CHỈ thả vào từ ĐỈNH và CHỈ rút POLLEN từ ĐÁY (G418)!"
    },
    {
      id: "loading-zone",
      name: "LOADING ZONE (Đỏ: ô A5 · Xanh: ô F2)",
      page: 65,
      section: "Section 9.3, 10.5.4, G427",
      specs: [
        "Vùng thuộc riêng từng Liên minh nằm sát ALLIANCE AREA tương ứng: rộng ~23 in. (58.40 cm) × sâu 11 in. (27.95 cm), cao vô hạn, BAO GỒM vạch băng dính.",
        "Nơi Human Player đưa NECTAR của Liên minh vào sân (KHÔNG dùng dụng cụ, bóng phải chạm TILE trong LOADING ZONE trước khi chạm Robot hay chi tiết sân — G427).",
        "Nơi Robot đỗ (PARK) để lấy 5 điểm (cuối AUTO) và 5 điểm (cuối TELEOP) — chỉ cần ít nhất 1 phần Robot nằm trong LOADING ZONE."
      ],
      rules: ["G304", "G426", "G427", "G204"],
      teachingTip: "Robot KHÔNG được xuất phát trong LOADING ZONE (G304.E)! Khi Human Player thả NECTAR, phải để bóng chạm mặt sàn LOADING ZONE trước — nếu thả thẳng vào phễu Robot đang chờ sẽ bị MINOR FOUL (G427)!"
    },
    {
      id: "garden",
      name: "GARDEN (Đỏ: ô A1 · Xanh: ô F6)",
      page: 66,
      section: "Section 9.3 & 10.5.3",
      specs: [
        "Vùng góc đối diện của mỗi Liên minh: ~23 in. (58.40 cm) × 2 in. (5.10 cm), cao vô hạn, tính từ mép ngoài băng dính.",
        "Xếp ban đầu: 4 POLLEN xếp thành hàng trong mỗi GARDEN (tổng 8 POLLEN).",
        "Điểm cuối TELEOP: 1 điểm cho mỗi POLLEN hoặc NECTAR (của BẤT KỲ liên minh nào) nằm ít nhất 1 phần trong GARDEN.",
        "KHÔNG PHẢI VÙNG BẢO VỆ: Cả hai Liên minh đều được phép lấy bóng ra khỏi bất kỳ GARDEN nào trong trận!"
      ],
      rules: ["G411"],
      teachingTip: "Đừng nhầm GARDEN là vùng cấm! Đối thủ hoàn toàn có thể chạy vào lấy bóng trong GARDEN của bạn, nhưng KHÔNG được gom/chắn > 8 quả bóng để tích trữ (G411)."
    },
    {
      id: "alliance-area",
      name: "ALLIANCE AREA (Đỏ bên trái · Xanh bên phải)",
      page: 65,
      section: "Section 9.3, 9.5, 10.2",
      specs: [
        "Khu vực ngoài sân dành cho DRIVE TEAM đứng: ~97 in. (246.40 cm) rộng × 54 in. (137.15 cm) sâu, cao vô hạn, BAO GỒM vạch băng dính.",
        "Mỗi Liên minh có 5 NECTAR xếp sẵn trong ALLIANCE AREA trước trận (tổng 10 NECTAR). Cứ mỗi 1 HIVE TIP được mở khóa 1 NECTAR; đến mốc 1:00 cuối mở khóa toàn bộ NECTAR còn lại (G426).",
        "Mỗi đội tối đa 4 người trong DRIVE TEAM: 1 DRIVE COACH (có thể là người lớn) + tối đa 3 STUDENT (DRIVER & HUMAN PLAYER)."
      ],
      rules: ["G302", "G422", "G423", "G424", "G425", "G426", "G428"],
      teachingTip: "DRIVE COACH tuyệt đối KHÔNG chạm tay cầm (G423) và KHÔNG chạm bóng (G424)! Cả Drive Team không được bước ra khỏi Alliance Area (G422) và không chạm Robot/vật phẩm đang trên sàn (G425)."
    },
    {
      id: "scoring-elements",
      name: "Vật phẩm ghi điểm: POLLEN & NECTAR",
      page: 74,
      section: "Section 9.8 & 10.3.1",
      specs: [
        "Tổng số trong 1 trận: 40 POLLEN vàng + 8 NECTAR đỏ + 8 NECTAR xanh (tổng 56 quả).",
        "POLLEN: bóng nhựa polyethylene Gopher ResisDent™ màu vàng, đường kính ~2.8 in. (7.1 cm) (am-5851_yellow).",
        "NECTAR: bóng nhựa polyethylene Gopher ResisDent™ màu đỏ / xanh dương, đường kính ~3.6 in. (9.1 cm) (am-5852_red / am-5852_blue).",
        "Phân bổ 40 POLLEN ban đầu: 16 trong 4 FLOWER (4/hoa) + 4 Red GARDEN + 4 Blue GARDEN + 16 Pre-load cho 4 Robot (4/Robot).",
        "Phân bổ 16 NECTAR ban đầu: 3 Red trong Red CELL hướng lên + 3 Blue trong Blue CELL hướng lên + 5 Red ở Red ALLIANCE AREA + 5 Blue ở Blue ALLIANCE AREA.",
        "Lưu ý kỹ thuật: Bóng không hoàn toàn tròn đều và có thể dao động kích thước — cơ cấu intake/shooter phải tính dung sai!"
      ],
      rules: ["G304", "G405", "G407", "G408", "G409", "G410", "G411", "R305"],
      teachingTip: "Bóng POLLEN (2.8 in.) và NECTAR (3.6 in.) chênh nhau tới 0.8 inch (~2 cm)! Nhớ giới hạn giữ tối đa 4 quả cùng lúc (G407) và CẤM giữ NECTAR của đối thủ (G408)."
    }
  ],

  // Thuật ngữ chính thức Section 16 Glossary (Trang 171–175)
  glossary: [
    { term: "ALLIANCE", def: "Liên minh hợp tác gồm 2 đội FIRST Tech Challenge (3 đội tại FIRST Championship theo Sec 15.3).", page: 171 },
    { term: "CONTROL", def: "Hành động Robot nâng đỡ hoàn toàn, kẹt bóng trong/trên/dưới Robot, hoặc cố ý đẩy bóng (herding) về hướng mong muốn bằng bề mặt phẳng/lõm. Đẩy vô tình khi di chuyển (bulldozing) hoặc nảy bóng (deflecting) KHÔNG phải CONTROL.", page: 171 },
    { term: "COTS", def: "Commercial-Off-The-Shelf: linh kiện tiêu chuẩn bán rộng rãi từ một VENDOR hợp lệ cho mọi đội FTC, ở trạng thái nguyên bản chưa chỉnh sửa (trừ cài/sửa phần mềm).", page: 171 },
    { term: "CUSTOM CIRCUIT", def: "Bất kỳ linh kiện điện chủ động nào không phải actuator (R501) và không phải thiết bị điều áp/nguồn (R505). Không được cấp điện áp ổn áp > 5V trừ khi chỉ cấp cho LED (R607).", page: 172 },
    { term: "FABRICATED ITEM", def: "Bất kỳ COMPONENT hoặc MECHANISM nào đã được gia công, cắt, khoan, in 3D, sơn, nhiệt luyện, chỉnh sửa một phần hoặc hoàn chỉnh thành dạng dùng trên Robot.", page: 172 },
    { term: "LAUNCH / LAUNCHING", def: "Hành động Robot bắn vật phẩm lên không trung, đẩy mạnh trượt trên sàn tới vị trí mong muốn hoặc ném có lực.", page: 173 },
    { term: "MAJOR MECHANISM", def: "Tập hợp các linh kiện/cơ cấu lắp ghép giải quyết ít nhất 1 thử thách của game (di chuyển Robot, thao tác vật phẩm, thao tác sân, ghi điểm) mà không cần Robot khác hỗ trợ.", page: 173 },
    { term: "PIN / PINNING", def: "Hành động Robot ngăn cản chuyển động của Robot đối thủ bằng tiếp xúc trực tiếp hoặc gián tiếp (như ép vào thành sân/vật thể sân). Giới hạn 3 giây (G421).", page: 173 },
    { term: "STARTING CONFIGURATION", def: "Trạng thái vật lý của Robot khi bắt đầu trận đấu — phải nằm gọn trong khối lập phương 18 × 18 × 18 inch và đứng yên hoàn toàn (R102, R103).", page: 174 },
    { term: "STUDENT", def: "Người chưa tốt nghiệp trung học phổ thông (hoặc bậc tương đương tại HOME REGION) tính đến ngày 1 tháng 9 của mùa giải hiện tại.", page: 174 },
    { term: "SURROGATE", def: "Đội được phần mềm quản lý giải chọn ngẫu nhiên đấu thêm 1 trận Vòng loại (luôn là trận Vòng loại thứ 3, có dấu *). Kết quả không tính vào xếp hạng nhưng Thẻ Vàng/Đỏ vẫn có hiệu lực.", page: 174 },
    { term: "TIP / TIPPED", def: "Tiêu chí ghi điểm HIVE: HIVE xoay từ trạng thái ổn định này sang trạng thái kia (CELL chúc xuống thành CELL hướng lên) VÀ bộ giảm chấn (damper) phía kia bắt đầu chạm khung.", page: 175 }
  ]
};
