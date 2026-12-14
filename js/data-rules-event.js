// ============================================================================
// Section 1 (CIC & Spirit), Section 4 (Advancement), Section 5 (Event E),
// Section 6 (Awards A), Section 13–15 (Tournament T, League L, Championship C)
// Trích xuất 100% chính xác từ BIOBUZZ™ Competition Manual TU13
// ============================================================================

window.FTC_RULES_EVENT = [
  // --- Section 1: Spirit & CIC ---
  {
    id: "CIC",
    group: "event",
    subsection: "1.3–1.5 Tinh thần FIRST & Hợp đồng Liêm chính (CIC)",
    titleVi: "Hợp đồng Liêm chính Thi đấu (CIC) & Triết lý 'Spirit of the Rule' mùa 2026–2027",
    titleEn: "Section 1.4 The Spirit of the Competition & Section 1.5 Competition Integrity Contract (CIC)",
    evergreen: true,
    page: 14,
    severity: "red",
    importance: "critical",
    roles: ["drive", "build", "code", "event"],
    violation: "Có thể xử phạt bởi LRI / Head REFEREE / FTA, báo cáo Event Director hoặc FIRST HQ (cảnh cáo, truất quyền hoặc đình chỉ tham gia FTC).",
    summary: "Từ mùa BIOBUZZ 2026–2027 (tr. 11), sách luật nhấn mạnh 'Tinh thần điều luật' (spirit of the rule) và trao quyền phán đoán thiện chí cho tình nguyện viên. Mọi đội phải tuân thủ 4 cam kết đạo đức thể thao (Sporting Ethics Code):",
    details: [
      "1. We Don't Cheat (Không gian lận): không cố tình vi phạm tinh thần luật hay lách hệ thống.",
      "2. We Always Behave with Integrity (Luôn chính trực): tuân thủ MỌI điều luật kể cả những mục không bị kiểm tra ('khi không ai nhìn').",
      "3. We Play the Game as Intended (Chơi đúng tinh thần): cuộc thi là 'Liên minh Đỏ vs. Liên minh Xanh', KHÔNG PHẢI 'Đội thi vs. Trọng tài/Tình nguyện viên'; không tìm kẽ hở (loopholes).",
      "4. We Know Our Team Doesn't Enforce the Rules (Không tự ý phán xét đội khác): nếu thấy hành vi không phù hợp, báo lịch sự cho ban tổ chức; TUYỆT ĐỐI không tự điều tra, buộc tội, công kích công khai hay gán nhãn ai đó là 'not GP' (xem E102 & trang 7)!"
    ],
    orangeBox: "Gracious Professionalism (Dr. Woodie Flowers) là lý tưởng hướng tới, KHÔNG phải thước đo để gán nhãn 'ai đó là not GP' (Trang 7). Cáo buộc đội khác 'not GP' bị coi là 'vũ khí hóa GP' và vi phạm E102 (Trang 34)!",
    verbatimEn: "The Sporting Ethics Code certifies: We Don't Cheat, We Always Behave with Integrity, We Play the Game as Intended, and We Know Our Team Doesn't Enforce the Rules.",
    refs: ["G202", "E102", "G205"]
  },

  // --- Section 5: Event Rules (E) ---
  {
    id: "E101",
    group: "event",
    subsection: "5.1 An toàn & Quy tắc chung tại sự kiện (Event Rules)",
    titleVi: "An toàn cá nhân: Kính bảo hộ có chắn bên, giày kín mũi/gót, buộc tóc & đi bộ",
    titleEn: "*Personal safety comes first.",
    evergreen: true,
    page: 33,
    severity: "warn",
    importance: "critical",
    roles: ["drive", "build", "event"],
    violation: "VERBAL WARNING. Tái phạm hoặc nghiêm trọng → báo cáo FIRST HQ và/hoặc truất quyền thi đấu & giải thưởng.",
    summary: "Mọi thành viên PHẢI mang kính bảo hộ đạt chuẩn có tấm chắn bên (ANSI, UL, CE EN166, AS/NZS hoặc CSA) tại khu vực quy định (Pit, sân đấu...), mang giày kín mũi/kín gót, buộc gọn tóc dài & tháo dây đeo/nhẫn khi làm việc gần Robot/dụng cụ, và CHỈ đi bộ (không chạy) trong nhà thi đấu.",
    details: [
      "Có thời gian ân hạn 10 phút khi nhà thi đấu mở cửa mỗi ngày để các đội phân phát kính bảo hộ.",
      "Ưu tiên kính trong suốt hoặc râm nhẹ (kính râm đậm được dùng cho người có nhu cầu mà không cần xin giấy đặc cách).",
      "Đội tự chuẩn bị thiết bị bảo hộ cá nhân (PPE) cho thành viên.",
      "E103 (tr. 34): Trẻ em dưới 12 tuổi vào khu vực Pit luôn phải có người lớn đi kèm.",
      "E104 (tr. 34): Không làm hỏng cơ sở vật chất, không xả rác (kẹo, tờ rơi, sticker) hoặc ném đồ từ khán đài."
    ],
    orangeBox: "Teams are responsible for bringing their own personal protective equipment (safety glasses with side shields, closed-toed/heeled shoes).",
    verbatimEn: "All team members must: A. wear safety glasses with side shields in specified areas (10-minute grace period at venue open), B. wear closed toed/heeled shoes, C. tie back long hair & remove dangling items around ROBOTS/tools, D. appropriate clothing, E. walk in venue.",
    refs: ["E102", "E504", "E511"]
  },
  {
    id: "E102",
    group: "event",
    subsection: "5.1 An toàn & Quy tắc chung tại sự kiện (Event Rules)",
    titleVi: "Tôn trọng mọi người — CẤM 'vũ khí hóa GP', quấy rối, ghi hình không xin phép (E116)",
    titleEn: "*Be Respectful & *Do not record without consent (E116).",
    evergreen: true,
    page: 34,
    severity: "red",
    importance: "high",
    roles: ["drive", "event"],
    violation: "VERBAL WARNING; hành vi tồi tệ có thể bị đuổi khỏi sự kiện / truất quyền thi đấu.",
    summary: "Mọi người tham gia phải tuân thủ tinh thần FIRST. Cấm chửi thề vào người khác, la hét giận dữ, quấy rối hỏi đi hỏi lại khi đã có phán quyết, bắt nạt, xúc phạm, hay tố đội khác 'not GP'.",
    details: [
      "E102 (tr. 34): Ví dụ bị đuổi khỏi giải gồm hành hung (ném đồ trúng người khác kể cả vô ý), đe dọa ('không đổi quyết định thì coi chừng'), quấy rối (cố ép trọng tài sau khi đã trả lời), la hét giận dữ.",
      "E106 (tr. 34): Chỉ chạy tập Robot trong ô Pit của mình, sân tập quy định hoặc Practice MATCH (biểu diễn Robot cho khách hoặc JUDGES không tính là chạy tập).",
      "E108 (tr. 35): Cấm mang ván trượt, hoverboard, drone, bình khí nén/heli, còi/kèn hơi gây ồn, đèn nháy sáng > ~5 lần/giây.",
      "E114 (tr. 36): Cấm tuyệt đối vũ khí thật và đạo cụ giống vũ khí.",
      "E116 (tr. 36): CẤM quay phim/ghi âm cuộc trao đổi với bất kỳ ai (đặc biệt là trọng tài/ban tổ chức) khi CHƯA có sự đồng ý của họ!",
      "E117 (tr. 36): Mỗi đội chỉ được kiểm tra và thi đấu đúng 1 ROBOT trong 1 giải (không được chuẩn bị 2 Robot thay nhau ra sân; được mang Robot cũ để trưng bày/thuyết trình giải thưởng)."
    ],
    orangeBox: "Introducing the idea of recording a conversation with an implied reason of proving someone’s error can escalate a discussion. Volunteers are empowered to excuse themselves if recorded without consent (E116).",
    verbatimEn: "Uncivil behavior toward any participants is not tolerated (E102). Do not record interactions with anyone at an event without consent (E116). Enter only 1 ROBOT to inspect and play MATCHES per event (E117).",
    refs: ["CIC", "G201", "A210", "T301"]
  },
  {
    id: "E301",
    group: "event",
    subsection: "5.3 Quy tắc Mạng không dây (Wireless Rules)",
    titleVi: "CẤM phát Wi-Fi / Hotspot / Bluetooth 2.4GHz & 5GHz trong nhà thi đấu!",
    titleEn: "*No wireless communication & *Don’t interfere (E302).",
    evergreen: true,
    page: 37,
    severity: "red",
    importance: "critical",
    roles: ["drive", "code", "event"],
    violation: "VERBAL WARNING; tái phạm hoặc gây nhiễu nghiêm trọng → báo FIRST HQ / DQ.",
    summary: "Các đội TUYỆT ĐỐI KHÔNG tự thiết lập Wi-Fi (802.11a/b/g/n/ac/ax/be), phát Hotspot từ điện thoại, dùng Bluetooth, drone hay TV thông minh còn bật Access Point trong nhà thi đấu.",
    details: [
      "Mọi phát sóng 2.4GHz / 5GHz cá nhân đều có thể làm mất kết nối sân đấu & Robot của các đội khác!",
      "Chú ý: Tắt Wi-Fi Hotspot điện thoại, tắt Bluetooth trên đồng hồ/loa/tay cầm, tắt Wi-Fi Direct trên Smart TV mang ra Pit.",
      "E302 (tr. 37): Cấm can thiệp, phá sóng hoặc tự ý kết nối vào mạng Wi-Fi của đội khác hoặc hệ thống FIRST."
    ],
    orangeBox: "A wireless hot spot created by a cellular device, camera, smart TV, etc. is considered an access point. Bluetooth uses 2.4GHz which can interfere with venue and ROBOT systems.",
    verbatimEn: "Teams may not set up their own Wi-Fi (802.11a/b/g/n/ac/ax/be), Bluetooth, or any other communications systems using 2.4GHz or 5GHz wireless in the venue.",
    refs: ["R704", "R711", "R904"]
  },
  {
    id: "E504",
    group: "event",
    subsection: "5.5–5.7 Khu vực Pit, Sạc pin, Xe đẩy & Lễ Khai/Bế mạc",
    titleVi: "Quy tắc Pit: Sạc pin ≤ 3A (E511), cấm làm nóng/lạnh linh kiện (E510), giữ yên lặng Lễ (E701–E702)",
    titleEn: "*Pit safety, Battery charging (E511), Ambient temperature (E510), Ceremonies (E701–E703).",
    evergreen: true,
    page: 38,
    severity: "major",
    importance: "high",
    roles: ["build", "event"],
    violation: "VERBAL WARNING; phải tháo bỏ thiết bị không an toàn; tái phạm có thể bị DQ.",
    summary: "Tổng hợp các quy tắc sống còn tại khu vực Pit (thường 10×10×10 ft), sạc pin và dự lễ:",
    details: [
      "E502–E503 (tr. 38): Dọn gọn trong ô Pit được phân, không tự đổi ô Pit, không chắn lối đi & lối thoát hiểm.",
      "E504–E507 (tr. 38–39): Cấm hàn điện/hàn gió đá (welding/brazing), cấm máy công cụ đặt sàn cỡ lớn (chỉ dùng máy để bàn nhỏ 1 người bê được như máy in 3D, máy khoan mini); chỉ hàn thiếc bằng mỏ hàn điện (E507); hạn chế tối đa tia lửa/lửa trần (máy mài góc bị cấm!).",
      "E510 (tr. 39): CẤM làm nóng hoặc làm lạnh linh kiện Robot lệch nhiệt độ phòng để trục lợi (vd: làm lạnh cầu chì cho lâu ngắt, làm nóng pin tăng dòng xả, cấp đông tản nhiệt!). Dùng máy sấy co ống gen nhiệt hoặc pin ấm tự nhiên sau khi sạc bình thường thì KHÔNG sao.",
      "E511 (tr. 40): Sạc pin an toàn — KHÔNG sạc trên bộ sạc vượt quá dòng trung bình 3 Ampe/kênh (3-amp average channel current), PHẢI dùng đầu cắm phân cực an toàn, TUYỆT ĐỐI CẤM kẹp cá sấu (alligator clips)!",
      "E601 (tr. 40): Xe đẩy Robot phải qua lọt cửa rộng 30 in. (762 mm), cất trong Pit khi không dùng, không gắn loa nhạc, không gắn động cơ tự chạy.",
      "E701–E702 (tr. 41): Trong Lễ Khai mạc / Bế mạc (ngoài Playoff): CẤM dùng máy công cụ/búa/cưa hoặc la hét ồn ào trong Pit; TỐI ĐA 5 người của đội được ở lại Pit và PHẢI có ít nhất 1 đại diện ngồi dự lễ để nghe thông báo quan trọng!"
    ],
    orangeBox: "E511: Never charge batteries on a charger exceeding 3-amp average channel current, and NEVER charge using alligator clips. E702: Max 5 team members in pits during ceremonies, and at least 1 rep observing ceremonies.",
    verbatimEn: "No brazing/welding (E506); electric soldering iron only (E507); no heating/cooling components for advantage (E510); charge batteries ≤3A avg with polarized connectors (E511); max 5 in pits during ceremonies (E702).",
    refs: ["E101", "R601"]
  },

  // --- Section 6: Awards (A) & Section 4: Advancement ---
  {
    id: "A201",
    group: "awards",
    subsection: "6.2 Luật Portfolio & Giải thưởng (Team Judged Awards)",
    titleVi: "Giới hạn PORTFOLIO: 1 trang bìa + tối đa 15 trang nội dung, < 15MB, từ 01/01/2026",
    titleEn: "*Team PORTFOLIOS have limits.",
    evergreen: true,
    page: 48,
    severity: "red",
    importance: "critical",
    roles: ["event"],
    violation: "Nội dung vượt quá 15 trang SẼ KHÔNG ĐƯỢC CHẤM! Thiếu trang bìa ghi số đội có thể bị loại khỏi chấm giải!",
    summary: "PORTFOLIO là tài liệu BẮT BUỘC cho giải Inspire, Think và Control (không bắt buộc cho Connect, Reach, Sustain, Innovate, Design). Phải thỏa đúng 5 tiêu chuẩn cứng:",
    details: [
      "(A) Đúng 1 trang bìa (cover page) ghi số đội (nội dung trang bìa KHÔNG được BGK dùng để chấm tiêu chí giải thưởng!).",
      "(B) KHÔNG QUÁ 15 trang nội dung (tổng tối đa 16 trang tính cả bìa).",
      "(C) Chỉ dùng khổ giấy US Letter (8.5\" × 11\") hoặc A4 (210 × 297 mm).",
      "(D) Nếu nộp bản số (digital): dung lượng PHẢI nhỏ hơn 15 MB.",
      "(E) CHỈ ghi nhận tiến trình, thử thách và thành tựu diễn ra từ ngày 01/01/2026 trở về sau!",
      "LƯU Ý HỘP CAM CỰC QUAN TRỌNG (tr. 48):",
      "• Bảo mật thông tin học sinh (PII): chỉ ghi tên + chữ cái đầu của họ (first names & last initials), KHÔNG công khai họ tên đầy đủ của học sinh!",
      "• Tránh cỡ chữ dưới 10 pt và chữ khó đọc trên nền ảnh.",
      "• BGK KHÔNG bấm vào đường link, QR code, website hay video trong Portfolio, cũng KHÔNG mang thêm giấy tờ rời khác về phòng họp!",
      "• ĐƯỢC DÙNG AI hỗ trợ viết Portfolio, NHƯNG PHẢI ghi rõ nguồn credit ở chú thích cuối trang/cuối tài liệu (vd: 'Portfolio created by Team XXXXX and ChatGPT').",
      "A202 (tr. 49): Nộp đúng hạn theo hướng dẫn Event Director (mặc định: nộp 1 bản in tại buổi Initial Interview)."
    ],
    orangeBox: "JUDGES will NOT click on links, websites, or videos in a PORTFOLIO. Minimize PII: use only first names and last initials (no full student names). AI use must be credited in a footnote or endnote.",
    verbatimEn: "PORTFOLIOS must: A. 1 cover page with team number, B. ≤15 pages of content, C. US Letter or A4, D. <15MB if digital, E. only progress/challenges/accomplishments since January 1, 2026.",
    refs: ["A203", "A213", "ADV"]
  },
  {
    id: "A203",
    group: "awards",
    subsection: "6.2 Phỏng vấn Ban giám khảo (Initial Interview — A203 đến A215)",
    titleVi: "Phỏng vấn ≥ 10 phút (5 phút trình bày không ngắt lời), 1 người lớn im lặng, CẤM ghi hình!",
    titleEn: "*Initial Interview Rules (A203–A210) & Award Eligibility (A213–A215).",
    evergreen: true,
    page: 49,
    severity: "major",
    importance: "critical",
    roles: ["event"],
    violation: "Không tham gia Initial Interview → KHÔNG đủ điều kiện nhận bất kỳ giải thưởng chấm điểm nào (A203).",
    summary: "Đội không nhất thiết phải có Robot vẫn được tham gia chấm giải (tr. 44). Khi đi phỏng vấn BGK, nắm vững các quy tắc cứng sau:",
    details: [
      "A204 (tr. 49): Mang ít nhất 2 đại diện STUDENT (với đội ≥ 2 học sinh), 1 bản PORTFOLIO đối chiếu, tùy chọn mang Robot/vật mẫu minh họa.",
      "A205–A207 (tr. 49–50): Thời lượng bằng nhau tối thiểu 10 phút; 5 phút đầu trình bày chuẩn bị sẵn KHÔNG bị BGK ngắt lời (đội có thể kết thúc sớm hơn để tăng giờ Hỏi–Đáp); phần còn lại BGK hỏi mở (bắt đầu bằng 2 câu cố định từ Judge Interview Question Bank: 1 câu nhóm MCI + 1 câu nhóm TA — tr. 47).",
      "A208 (tr. 50): Tối đa 1 người lớn quan sát viên IM LẶNG (silent observer) được vào phòng — TUYỆT ĐỐI không nói chuyện hay nhắc bài trong bất kỳ tương tác nào giữa BGK và học sinh!",
      "A209 (tr. 50): Đội khác ngôn ngữ với BGK được phép có phiên dịch viên (có thể là người lớn, TÍNH NGOÀI 1 quan sát viên im lặng) và xin trước Event Director thêm 2–5 phút phỏng vấn.",
      "A210 (tr. 50): TUYỆT ĐỐI CẤM chụp ảnh, quay phim hoặc ghi âm trong buổi Initial Interview!",
      "A212 (tr. 52): Mọi đội đều nhận được phiếu nhận xét (Judging feedback form) sau phỏng vấn.",
      "A213–A215 (tr. 52): Chỉ được tranh Inspire Award trong HOME REGION (trừ FIRST Championship & Premier Events); chỉ được thắng Giải Nhất Inspire 1 lần/mùa ở cấp Qualifying/League Tournament; mỗi đội chỉ được thắng TỐI ĐA 1 giải Team Judged Award tại cùng 1 sự kiện!",
      "Lưu ý BGK KHÔNG ĐƯỢC XÉT (Sec 6.1.1, tr. 45): thành tích mùa cũ, website/MXH ngoài, điểm số/lỗi phạt trên sân, thứ hạng thi đấu."
    ],
    orangeBox: "Đội hoàn toàn đủ điều kiện nhận giải chấm điểm ngay cả khi chưa pass Inspection hoặc đến giải mà chưa có Robot (Trang 44 & 49)! Điểm phạt/thứ hạng sân KHÔNG được BGK dùng để trừ điểm chấm giải (Trang 45).",
    verbatimEn: "Teams must participate in Initial Interview (A203), ≥2 STUDENTS (A204), ≥10 min total (A205), first 5 min uninterrupted (A207), 1 silent adult observer (A208), translator accommodation +2–5 min (A209), NO photos/video/audio recording (A210), max 1 team judged award per event (A215).",
    refs: ["A201", "E116", "ADV"]
  },
  {
    id: "ADV",
    group: "awards",
    subsection: "4.1 Hệ thống Điểm Thăng hạng (Advancement Points — Table 4-1 & 4-2)",
    titleVi: "Cách tính Điểm Thăng hạng (Advancement Points): Inspire #1 = 60đ, Vô địch Playoff = 40đ",
    titleEn: "Section 4.1 Advancement Points Calculation (Table 4-1 & Table 4-2)",
    evergreen: false,
    page: 28,
    severity: "info",
    importance: "high",
    roles: ["event", "drive"],
    violation: "Đội chỉ được thăng hạng từ các giải trong HOME REGION và trong tối đa 3 giải đầu tiên cấp cơ sở (QT/LT) theo thứ tự thời gian (Sec 4, tr. 27).",
    summary: "Tại mỗi giải có suất thăng hạng, các đội được xếp hạng bằng TỔNG ĐIỂM THĂNG HẠNG từ 4 mảng (Table 4-1, tr. 28):",
    details: [
      "1. Vòng loại (Qualification Phase Performance): Phân bố chuẩn từ 16 điểm (hạng #1) xuống 2 điểm (hạng cuối) theo công thức InvERF (α = 1.07, Sec 4.1.1 tr. 29).",
      "2. Chọn Liên minh (ALLIANCE Selection): Đội trưởng Liên minh (ALLIANCE Lead) nhận `21 − số thứ tự Liên minh` (vd: Liên minh #1 = 20đ, #3 = 18đ). Đội được chọn (Draft Order Acceptance) nhận `21 − thứ tự lượt chấp nhận` (đồng giá với Đội trưởng cùng lượt!).",
      "3. Thành tích Playoff: Vô địch (1st) = 40đ · Á quân (2nd) = 20đ · Hạng 3 = 10đ · Hạng 4 = 5đ. (Dual Division Table 13-7 tr. 164: 1st = 40, 2nd = 20, Division Finalists = 10, Division 3rd = 5).",
      "4. Giải thưởng BGK (Team Judged Awards): Inspire 1st = 60đ · Inspire 2nd = 30đ · Inspire 3rd = 15đ · Các giải khác (Think, Connect, Reach, Sustain, Design, Innovate, Control): 1st = 12đ · 2nd = 6đ · 3rd = 3đ. (Giải cá nhân như Compass/Leadership và Judges' Choice KHÔNG có điểm thăng hạng!).",
      "Ưu tiên phân định bằng điểm (Tiebreakers Table 4-2, tr. 29): (1) Tổng điểm → (2) Điểm giải thưởng BGK → (3) Điểm Playoff → (4) Điểm Alliance Selection → (5) Điểm Vòng loại → (6) Điểm trung bình Vòng loại không tính lỗi → (7) Trung bình điểm AUTO..."
    ],
    orangeBox: "Lưu ý chiến lược cực quan trọng: Giải Nhất Inspire (60 điểm) lớn hơn cả Vô địch Playoff (40 điểm), và khi bằng tổng điểm Advancement, tiêu chí phụ ưu tiên #2 là Điểm Giải thưởng BGK trước cả Điểm Playoff!",
    verbatimEn: "Advancement points (Table 4-1): Quals 16–2 pts; Alliance Lead / Draft Acceptance = 21 - number; Playoff 40/20/10/5 pts; Inspire 60/30/15 pts; Other judged awards 12/6/3 pts.",
    refs: ["A201", "A203", "T701"]
  },

  // --- Section 13–15: Tournament, League & Championship ---
  {
    id: "T201",
    group: "tournament",
    subsection: "13.2 Đấu lại trận (MATCH Replays — T201 & T202)",
    titleVi: "Đấu lại trận (Replay) rất hiếm: CHỈ khi có ARENA FAULT làm đổi kết quả trận!",
    titleEn: "*Replays are allowed, but rare & *Replays replicate original conditions (T202).",
    evergreen: true,
    page: 147,
    severity: "info",
    importance: "high",
    roles: ["drive"],
    violation: "Lỗi từ Robot của đội (hết pin, lỗi code, tuột dây, hỏng cơ khí) TUYỆT ĐỐI KHÔNG được xin đấu lại!",
    summary: "Trận đấu chỉ được đấu lại nếu Head REFEREE xác nhận xảy ra ARENA FAULT (lỗi hệ thống sân) làm thay đổi đội thắng hoặc RP và một đội thuộc liên minh bị ảnh hưởng muốn đấu lại, HOẶC trận bị dừng khẩn cấp vì nguy cơ hư sân/chấn thương.",
    details: [
      "Được coi là ARENA FAULT: (A) chi tiết sân gãy trong thi đấu bình thường, (B) chi tiết sân gãy do đối thủ phá làm ảnh hưởng kết quả phe mình (nếu phe mình tự phá sân hại chính mình thì KHÔNG phải Arena Fault!), (C) sân lệch dung sai không do Robot, (D) nhiễu sóng diện rộng ảnh hưởng nhiều Robot ở cả 2 liên minh cùng lúc, (E) hỏng đồng hồ hiển thị, (F) lỗi của FIELD STAFF.",
      "KHÔNG phải ARENA FAULT (Sec 10.8.2 tr. 97 & p. 148): bắt đầu trận lỡ có bóng hỏng/thiếu/đặt lệch (đội phải báo TRƯỚC trận!), chậm trễ hợp lý khi trả bóng ra ngoài sân, trễ âm thanh sân, trễ cập nhật bảng điểm trực tiếp.",
      "T202 (tr. 148): Khi đấu lại, Robot nào vắng mặt/bị DISABLE từ đầu trận gốc thì vẫn bị DISABLE; vị trí xuất phát & cách đặt bóng pre-load không bắt buộc giống y hệt trận gốc."
    ],
    orangeBox: "Unexpected ROBOT behaviors which are the fault of the team (low battery, programming bugs, mechanical issues) are NEVER grounds for a replay.",
    verbatimEn: "MATCH replays are only allowed in extreme circumstances due to an ARENA FAULT affecting MATCH outcome (winner and/or RP) if an affected team desires a replay, or stopped for anticipated damage/injury.",
    refs: ["T301", "T401", "C301"]
  },
  {
    id: "T301",
    group: "tournament",
    subsection: "13.3 Khiếu nại & Hỏi đáp trọng tài (Question Box — T301 đến T303)",
    titleVi: "Quy tắc Question Box: tối đa 2 người (ít nhất 1 STUDENT), hỏi đúng hạn & KHÔNG xem video!",
    titleEn: "*Head REFEREE interactions (T301), *Timely questions (T302), *Factual & constructive (T303).",
    evergreen: true,
    page: 149,
    severity: "warn",
    importance: "critical",
    roles: ["drive"],
    violation: "Head REFEREE sẽ KHÔNG tiếp nếu sai thành phần (vd: chỉ có Mentor người lớn ra hỏi mà không có học sinh!).",
    summary: "Khi cần làm rõ điểm số hoặc phán quyết trận đấu, đội cử đại diện đeo thẻ DRIVE TEAM tới Question Box sau khi bảng điểm hiện lên — tuân thủ nghiêm ngặt 3 quy tắc:",
    details: [
      "T301 (tr. 149): Tối đa 2 người gặp Head REFEREE, trong đó ÍT NHẤT 1 NGƯỜI PHẢI LÀ STUDENT (học sinh nên là người chủ động trao đổi!).",
      "T302 (tr. 149): Thời hạn hỏi — Trận Vòng loại: trước khi bắt đầu Alliance Selection (hoặc trong 5 phút sau trận Vòng loại cuối nếu giải không có Playoff; tốt nhất hỏi trong vòng 3 trận!). Trận Playoff: TRƯỚC khi bắt đầu lượt Playoff kế tiếp (với trận chung kết cuối: hỏi ngay lập tức sau trận, quá 5 phút có thể không được giải quyết).",
      "T303 (tr. 149): Chuẩn bị trước, giữ thái độ bình tĩnh, dựa trên mã điều luật / Q&A cụ thể.",
      "Lưu ý trang 148–149: Trọng tài KHÔNG tự ghi chép chi tiết từng lỗi MINOR/MAJOR FOUL cụ thể lúc nào ai phạm, nhưng sẽ giải thích thiện chí về cách bắt luật."
    ],
    orangeBox: "NEVER bring a phone video to the Question Box! Per T401 (Page 150) & Sec 10.7 (Page 97), NO event staff including Head REFEREE will review video, photos, or renderings under any circumstances.",
    verbatimEn: "A team may only address the Head REFEREE with a maximum of 2 people, 1 of which must be a STUDENT (T301). Questions must be timely (T302) and factual/constructive (T303).",
    refs: ["T401", "E116", "E102"]
  },
  {
    id: "T401",
    group: "tournament",
    subsection: "13.4 Luật Giải đấu chung (T401 – T407)",
    titleVi: "Head REFEREE quyết định cuối cùng, CẤM xem video, Luật giờ đo sân (T405) & Nghỉ giữa trận (T406)",
    titleEn: "*Head REFEREE final authority (T401), *Calibration time (T405), *No timeouts / Breaks (T406).",
    evergreen: true,
    page: 150,
    severity: "yellow",
    importance: "critical",
    roles: ["drive", "code"],
    violation: "Vi phạm T405 (chạy lái Robot/bắn bóng trong giờ đo sân): VERBAL WARNING; tái phạm → YELLOW CARD!",
    summary: "Tổng hợp thẩm quyền điều hành và 2 luật kỹ thuật rất hay gặp trong ngày thi đấu:",
    details: [
      "T401 (tr. 150): Phán quyết của Head REFEREE về thi đấu là CUỐI CÙNG (Event Director và PDP không được phép bác bỏ!). TUYỆT ĐỐI KHÔNG xem video/ảnh từ bất kỳ nguồn nào. Khi rút Thẻ Vàng/Đỏ, Head Ref phải ghi lại điều luật vi phạm.",
      "T402 (tr. 150): CHỈ REFEREE mới có quyền tuyên bố Robot bị DISABLED.",
      "T403 (tr. 150): Event Director có thẩm quyền cuối cùng cho mọi quyết định ngoài sân đấu (an toàn, Pit, lịch, đăng ký).",
      "T405 (tr. 151) — GIỜ ĐO SÂN & CĂN CHỈNH CẢM BIẾN (Calibration Time): ĐƯỢC bật Robot, INIT OpMode, duỗi cơ cấu, cầm bóng, kết nối laptop, bưng Robot đặt bằng tay quanh sân, đo sân. CẤM: (I) tự lái khung gầm CHASSIS chạy trên sân, (J) bắn (LAUNCH) bóng, (K) luyện tập lặp đi lặp lại!",
      "T406 (tr. 151–152): FTC KHÔNG có quyền xin hội ý (No team timeouts)! Nhưng đội đá 2 trận nối tiếp (back-to-back) được bảo đảm nghỉ tối thiểu 5 phút ở Vòng loại và 8 phút ở Playoff (tính từ lúc kết quả trận trước hiển thị)."
    ],
    orangeBox: "During FIELD measurement/calibration time (T405): Robot may power on, extend mechanisms, and be carried manually — but CHASSIS may NOT drive under its own power and Robot may NOT LAUNCH elements!",
    verbatimEn: "Head REFEREE rulings are final; no video/photo review under any circumstances (T401). During calibration time, ROBOTS may not drive chassis or LAUNCH elements (T405). Back-to-back breaks: ≥5 min Quals, ≥8 min Playoffs (T406).",
    refs: ["T301", "G301", "G413"]
  },
  {
    id: "T601",
    group: "tournament",
    subsection: "13.6–13.7 Vòng loại (Quals), Chọn Liên minh & Playoff (T601, T701–T705)",
    titleVi: "Xếp hạng Vòng loại, Trận SURROGATE (*), Chọn Liên minh & Nhánh Playoff Double Elimination",
    titleEn: "*Qualification DQ (T601), *Alliance Selection & Playoff Rules (T701–T705).",
    evergreen: true,
    page: 155,
    severity: "major",
    importance: "high",
    roles: ["drive", "event"],
    violation: "Không cử đại diện học sinh dự Alliance Selection → mất quyền đấu Playoff (T701). Bị DQ ở Playoff → CẢ LIÊN MINH 0 điểm & thua trận!",
    summary: "Cách xếp hạng Vòng loại (Table 13-1), quy tắc SURROGATE và luật đấu loại trực tiếp 2 lần thua (Double Elimination):",
    details: [
      "Vòng loại (Sec 13.6, tr. 153–155): Thường 5–6 trận/đội. Thứ tự xếp hạng (Table 13-1): (1) RANKING SCORE (trung bình RP) → (2) Điểm trung bình Liên minh trừ FOULS → (3) Trung bình số HIVE TIPS → (4) Trung bình điểm AUTO → (5) Ngẫu nhiên.",
      "Trận SURROGATE (dấu `*`, tr. 154): Luôn là trận Vòng loại thứ 3 của đội; kết quả KHÔNG tính vào xếp hạng nhưng Thẻ Vàng/Đỏ trong trận đó sẽ áp ngược về trận Vòng loại trước của đội (Table 10-5, tr. 94)!",
      "T601 (tr. 155): Ở Vòng loại, 1 đội bị DISQUALIFIED KHÔNG làm ảnh hưởng tới đồng minh của họ. Ngược lại ở Playoff (tr. 156): DQ áp lên CẢ LIÊN MINH!",
      "T701 (tr. 156): Phải cử 1 hoặc 2 đại diện STUDENT ra dự Alliance Selection (vắng mặt → loại khỏi Playoff!).",
      "T702 (tr. 156): Đội nào đã TỪ CHỐI lời mời của 1 Liên minh thì KHÔNG ĐƯỢC Liên minh khác mời nữa (nếu là Đội trưởng từ chối thì vẫn được tự chọn đồng minh cho mình).",
      "T703 (tr. 156): KHÔNG có đội dự bị (backup team) trong Playoff! (Tại FIRST Championship có 3 Robot/Liên minh — xem C301).",
      "T704 (tr. 156): Ở Playoff, tùy quyết định Event Director, mỗi đội có thể được thêm tối đa 3 thành viên pit crew vào sửa Robot (không tham gia thi đấu trận).",
      "Quy mô nhánh Playoff Double Elimination (Table 13-2, tr. 157): 4–10 đội → 2 Liên minh (đánh chạm 2 trận thắng); 11–20 đội → 4 Liên minh; 21–40 đội → 6 Liên minh; 41–64 đội → 8 Liên minh. Hòa trận Playoff phải đánh lại đến khi có đội thắng!",
      "T705 (tr. 156–157): Nếu cả 2 Liên minh bị DQ trong 1 trận Playoff: liên minh bị DQ trước theo thời gian sẽ thua; nếu cùng lúc thì hòa."
    ],
    orangeBox: "Lưu ý League Play (Section 14, tr. 167): Tối thiểu 10 trận League Meet; xếp hạng tại League Tournament lấy Top 10 trận League Meet + các trận tại League Tournament. Thẻ/cảnh cáo xóa sạch sau mỗi League Meet.",
    verbatimEn: "Qualification DQ applies only to disqualified team (T601). Send 1–2 STUDENT reps to Alliance Selection (T701); declining teams cannot be picked (T702); no backup teams in Playoffs (T703).",
    refs: ["ADV", "T201", "C301"]
  },
  {
    id: "C301",
    group: "tournament",
    subsection: "15. FIRST Championship (Liên minh 3 Robot & Sân nâng 24 inch)",
    titleVi: "Khác biệt tại FIRST Championship: Sân nâng cao 24 in. & Liên minh 3 Robot (C301)",
    titleEn: "Section 15.2 Game Modification & Section 15.3 3-ROBOT ALLIANCES (C301).",
    evergreen: true,
    page: 169,
    severity: "info",
    importance: "low",
    roles: ["drive", "event"],
    violation: "Đấu lại Playoff do Arena Fault phải dùng đúng 2 Robot như trận gốc (trừ khi Arena Fault làm hỏng 1 Robot đó).",
    summary: "Tại FIRST Championship 2026–2027 (6 bảng / divisions), có 3 điểm khác biệt chính cần biết:",
    details: [
      "1. Sân nâng cao (Sec 15.2, tr. 169): Toàn bộ sân thi đấu bảng đặt trên bục nâng cao ~24 in. (60.95 cm) so với sàn, trong khi Drive Team & Field Staff vẫn đứng ở mặt sàn; thành sân bắt neo cố định không dùng dây đai AndyMark.",
      "2. Liên minh 3 Robot (Sec 15.3, tr. 170): Chọn 2 vòng (vòng 2 đảo ngược: Liên minh 8 chọn trước → Liên minh 1 chọn cuối). Mỗi trận Playoff được tự chọn 2 trong 3 Robot ra sân (không cần báo trước nhưng không được làm trễ trận G301).",
      "3. Luật C301 (tr. 170): Nếu trận Playoff phải đấu lại (Replay do Arena Fault), BẮT BUỘC dùng đúng 2 Robot như trận gốc (trừ khi Head Ref xác nhận Arena Fault làm 1 Robot không vận hành được nữa). Nếu đánh thêm trận do HÒA (tie) thì được chọn bất kỳ 2 trong 3 Robot!"
    ],
    orangeBox: "Các ngưỡng RP và thay đổi số lượng bóng tại FIRST Championship (nếu có) sẽ được công bố chậm nhất vào bản Team Update định kỳ cuối cùng (Sec 15.2).",
    verbatimEn: "If a Playoff MATCH must be replayed, the 2 ROBOTS used must be the same as in the original MATCH (unless ARENA FAULT rendered one inoperable). For a tie additional MATCH, any 2 of the 3 ROBOTS may play.",
    refs: ["T201", "G301", "T601"]
  }
];
