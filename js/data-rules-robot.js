// ============================================================================
// Section 3: Eligibility & Inspection (I101–I304) — Trang 22–25
// Section 12: ROBOT Construction Rules (R101–R904) — Trang 119–145
// Trích xuất 100% chính xác từ BIOBUZZ™ Competition Manual TU13
// ============================================================================

window.FTC_RULES_ROBOT = [
  // --- Section 3: Inspection & Eligibility ---
  {
    id: "I101",
    group: "inspection",
    subsection: "3.1 Tư cách đội thi (Team Eligibility)",
    titleVi: "Đội phải hoàn tất đăng ký FIRST ('competition ready')",
    titleEn: "*Teams must be registered with FIRST.",
    evergreen: true,
    page: 22,
    severity: "red",
    importance: "high",
    roles: ["event"],
    violation: "Không được tính thành tích chính thức và không được thăng hạng (Advancement).",
    summary: "Ngoài khu vực Bắc Mỹ (như Việt Nam): phải hoàn tất đăng ký năm trên FIRST dashboard và mọi yêu cầu về phí, đăng ký, bảo vệ thanh thiếu niên của đối tác PDP địa phương.",
    details: [
      "Bắc Mỹ yêu cầu: đăng ký dashboard, đóng phí, 2 người lớn làm Lead Coach 1 & 2 đã qua sàng lọc YPP, đăng ký toàn bộ học sinh trên dashboard.",
      "Ngoài Bắc Mỹ: hoàn tất đăng ký dashboard + yêu cầu của PDP địa phương."
    ],
    orangeBox: "Teams who have not paid annual registration fees will not earn any official season record and will not be allowed to advance.",
    verbatimEn: "Teams must be 'competition ready' in order to compete in FIRST Tech Challenge official events and earn MATCH points or be eligible for judged awards.",
    refs: ["I102", "I103"]
  },
  {
    id: "I102",
    group: "inspection",
    subsection: "3.1 Tư cách đội thi (Team Eligibility)",
    titleVi: "Check-in tại giải chậm nhất 45 phút trước giờ Vòng loại",
    titleEn: "*Check-in at the event on time.",
    evergreen: true,
    page: 22,
    severity: "red",
    importance: "high",
    roles: ["event", "drive"],
    violation: "Không được đưa vào lịch thi đấu Vòng loại (Sec 13.6.1, tr. 153).",
    summary: "Một người lớn của đội phải check-in tại Pit Admin chậm nhất 45 phút trước giờ dự kiến bắt đầu Qualification MATCHES, và PHẢI có ít nhất 1 STUDENT của đội có mặt tại địa điểm thi đấu.",
    details: [
      "Cần chuẩn bị theo yêu cầu khu vực: danh sách đội (roster) từ FIRST dashboard, giấy đồng thuận PDP, Robot (nếu đấu trận), và bản in PORTFOLIO (tùy chọn).",
      "Lưu ý lịch kiểm tra Robot (Inspection) và Phỏng vấn (Judging) có thể diễn ra TRƯỚC hạn chót check-in!"
    ],
    orangeBox: "Check-in must be completed by a team adult and at least one STUDENT must be present at the venue before check-in can be completed.",
    verbatimEn: "An adult team member must check-in at the Pit Administration station no later than 45 minutes before Qualification MATCHES are scheduled to start, unless otherwise approved by the Event Director.",
    refs: ["I101", "I103", "A202"]
  },
  {
    id: "I103",
    group: "inspection",
    subsection: "3.1 Tư cách đội thi (Team Eligibility)",
    titleVi: "Luôn phải có người lớn phụ trách suốt toàn bộ sự kiện",
    titleEn: "*A responsible adult must be present for the whole event.",
    evergreen: true,
    page: 23,
    severity: "warn",
    importance: "high",
    roles: ["event"],
    violation: "Yêu cầu bắt buộc về an toàn & tư cách tham gia.",
    summary: "Ít nhất 1 (tốt nhất là 2) người lớn chịu trách nhiệm cho các thành viên STUDENT phải có mặt xuyên suốt thời gian diễn ra sự kiện.",
    details: ["Khuyến nghị ghi tên người lớn phụ trách trong team roster."],
    orangeBox: "At least 1, preferably 2, adult(s) responsible for STUDENT team members must be present at all times during the event.",
    verbatimEn: "At least 1, preferably 2, adult(s) responsible for the STUDENT team members must be present at all times during the event.",
    refs: ["I102", "E103"]
  },
  {
    id: "I301",
    group: "inspection",
    subsection: "3.3 Kiểm tra Robot (Inspection & Re-Inspection)",
    titleVi: "Mang đầy đủ Robot, Operator Console & mọi cấu hình đi Inspection",
    titleEn: "*Bring the complete ROBOT and supporting equipment to inspection.",
    evergreen: true,
    page: 24,
    severity: "red",
    importance: "critical",
    roles: ["build", "drive"],
    violation: "Không đạt điều kiện thi đấu (thi đấu chưa qua Inspection bị RED CARD theo G303.B).",
    summary: "Khi đi kiểm tra, học sinh phải mang đầy đủ ROBOT, OPERATOR CONSOLE và TẤT CẢ linh kiện/cơ cấu (kể cả đồ trang trí) sẽ dùng trong giải, đồng thời trình diễn mọi cấu hình lắp đổi.",
    details: [
      "Không bắt buộc dùng hết linh kiện đã kiểm tra trong mọi trận, nhưng TUYỆT ĐỐI không được lắp thêm linh kiện chưa kiểm tra mà không đi Re-inspection.",
      "Học sinh được bật nguồn Robot khi kiểm tra (phải báo trước cho INSPECTOR nếu Robot đang có nguồn hoặc có năng lượng tích trữ như lò xo đang căng — Sec 3.3.1, tr. 23).",
      "Trận Practice: ĐƯỢC tham gia Practice MATCH có xếp lịch trước khi pass inspection (miễn an toàn), nhưng CẤM vào hàng chờ Filler Line trước khi pass inspection (tr. 23 & Sec 13.5.1).",
      "Lead ROBOT INSPECTOR (LRI) có thẩm quyền cuối cùng về tính hợp lệ chế tạo Robot."
    ],
    orangeBox: "Inspection is not comprehensive. Teams are expected to adhere to the spirit of Section 12 even if INSPECTORS do not check every part. STRATEGIC circumvention violates CIC.",
    verbatimEn: "Teams should present the ROBOT and OPERATOR CONSOLE with all COMPONENTS, including decorative parts, that will be used during MATCHES, and demonstrate all ways the ROBOT will be configured.",
    refs: ["I302", "I303", "G303"]
  },
  {
    id: "I302",
    group: "inspection",
    subsection: "3.3 Kiểm tra Robot (Inspection & Re-Inspection)",
    titleVi: "Giới hạn linh kiện điện áp dụng TỔNG CỘNG cho mọi cấu hình",
    titleEn: "*Certain limits apply to all configurations.",
    evergreen: true,
    page: 24,
    severity: "red",
    importance: "critical",
    roles: ["build"],
    violation: "Không vượt qua Inspection.",
    summary: "Tổng số linh kiện điện (motor, servo, thiết bị Android...) dùng để chế tạo TẤT CẢ các cơ cấu tháo lắp và thân Robot — dù KHÔNG gắn cùng lúc — vẫn KHÔNG được vượt quá giới hạn Mục 12 (vd: tối đa 8 motor và 8 servo tổng cộng!).",
    details: [
      "Ví dụ: Nếu bạn có 2 module tay kẹp tháo lắp thay đổi giữa các trận, tổng số servo trên cả 2 module + thân Robot vẫn phải ≤ 8 servo (R503)!"
    ],
    orangeBox: "Tổng motor và servo của MỌI cấu hình sử dụng tại cùng 1 giải phải ≤ 8 motor và ≤ 8 servo.",
    verbatimEn: "The total number of electronics (motors, servos, Android Devices, etc.) used to build all MECHANISMS and base ROBOT, whether used at the same time or not, may not exceed Section 12 constraints.",
    refs: ["I301", "R503", "E117"]
  },
  {
    id: "I303",
    group: "inspection",
    subsection: "3.3 Kiểm tra Robot (Inspection & Re-Inspection)",
    titleVi: "7 trường hợp KHÔNG cần Re-Inspection (và khi nào PHẢI kiểm tra lại)",
    titleEn: "*Request re-inspection for most changes to the ROBOT.",
    evergreen: true,
    page: 25,
    severity: "red",
    importance: "critical",
    roles: ["build", "code"],
    violation: "Thi đấu với thay đổi chưa được kiểm tra lại có thể bị DISABLED hoặc RED CARD (G303.B).",
    summary: "Mọi chỉnh sửa Robot sau Inspection làm ảnh hưởng kích thước, an toàn hoặc tính hợp lệ đều PHẢI xin Re-Inspection (hoặc khi Head REFEREE / FTA yêu cầu). 7 ngoại lệ thường KHÔNG cần Re-inspection (nếu không đổi kích thước/hợp lệ/an toàn):",
    details: [
      "(A) Thêm/di chuyển/bỏ chốt buộc (dây rút, băng dính, đinh tán).",
      "(B) Thêm/di chuyển/bỏ nhãn dán đánh dấu.",
      "(C) Thêm/di chuyển/thay bảng số đội ROBOT SIGN.",
      "(D) Sửa code lập trình Robot.",
      "(E) Thay 1 COMPONENT hỏng bằng 1 COMPONENT giống hệt (identical).",
      "(F) Thay 1 MECHANISM hỏng bằng 1 MECHANISM giống hệt (kích thước, khối lượng, vật liệu).",
      "(G) Thêm/bớt/lắp lại tập con các MECHANISM đã qua kiểm tra ban đầu.",
      "Quy tắc I304 (tr. 25): Cấm lợi dụng quy trình Re-inspection để lách các luật khác!"
    ],
    orangeBox: "If a team is unclear if reinspection is required, confirm with the LRI or FIELD STAFF (e.g., if unsure whether reassembling a part changed ROBOT size).",
    verbatimEn: "A team should request re-inspection when it makes changes to a ROBOT that may cause it to not comply with safety and competition guidelines or when requested by the Head REFEREE or FTA.",
    refs: ["I301", "G303"]
  },

  // --- Section 12.1 General ROBOT Design ---
  {
    id: "R101",
    group: "robot",
    subsection: "12.1 Thiết kế chung & Kích thước (General Design)",
    titleVi: "Robot và các cơ cấu chính phải do chính đội của bạn chế tạo",
    titleEn: "*It is your team’s ROBOT.",
    evergreen: true,
    page: 121,
    severity: "red",
    importance: "high",
    roles: ["build"],
    violation: "Không đạt Inspection / vi phạm tính hợp lệ giải thưởng.",
    summary: "ROBOT và các MAJOR MECHANISMS phải do chính đội FTC đã đăng ký chế tạo (không cấm nhờ đội khác hỗ trợ gia công, góp ý code, chiến thuật, chia sẻ linh kiện nhỏ nhưng không được mua/nhận giải pháp hoàn chỉnh trọn gói từ tổ chức bên ngoài).",
    details: [
      "Các phần KHÔNG bị coi là MAJOR MECHANISM: bộ hộp số (gearbox), linh kiện lẻ thuộc cơ cấu, hoặc đồ COTS hợp lệ."
    ],
    orangeBox: "The intent is that a team's ROBOT represents current team members' experience and discourages complete solutions provided wholly by outside organizations.",
    verbatimEn: "The ROBOT and its MAJOR MECHANISMS must be built by the FIRST Tech Challenge team that has registered for the event.",
    refs: ["R301", "R303"]
  },
  {
    id: "R102",
    group: "robot",
    subsection: "12.1 Thiết kế chung & Kích thước (General Design)",
    titleVi: "Kích thước xuất phát (STARTING CONFIGURATION): Khối lập phương 18 × 18 × 18 inch",
    titleEn: "*STARTING CONFIGURATION is limited to an 18-inch Cube.",
    evergreen: true,
    page: 122,
    severity: "red",
    importance: "critical",
    roles: ["build"],
    violation: "Không vượt qua Inspection; không được bắt đầu trận (G304.F).",
    summary: "Ở trạng thái xuất phát, mọi bộ phận của Robot phải đứng yên hoàn toàn và nằm gọn trong khối hộp 18 in. × 18 in. × 18 in. (45.70 × 45.70 × 45.70 cm).",
    details: [
      "Nếu Robot có nhiều cấu hình tháo lắp, PHẢI vừa hộp 18 in. ở TẤT CẢ các cấu hình.",
      "ĐIỂM LƯU Ý HAY: 4 quả POLLEN pre-load ĐƯỢC PHÉP nhô ra ngoài giới hạn khối 18 in. (Hộp cam trang 122)!"
    ],
    orangeBox: "Any pre-loaded SCORING ELEMENTS may extend outside the starting size constraint.",
    verbatimEn: "In the STARTING CONFIGURATION, all parts of the ROBOT must be fully stationary, and the ROBOT must be fully self-contained within an 18 in. (45.70 cm) wide, by 18 in. (45.70 cm) long, by 18 in. (45.70 cm) high volume.",
    refs: ["R103", "R105", "G304"]
  },
  {
    id: "R103",
    group: "robot",
    subsection: "12.1 Thiết kế chung & Kích thước (General Design)",
    titleVi: "Robot phải tự giữ dáng 18 in. (được phép dùng INIT giữ motor/servo)",
    titleEn: "*ROBOTS may assist in holding the STARTING CONFIGURATION.",
    evergreen: true,
    page: 122,
    severity: "major",
    importance: "high",
    roles: ["build", "code"],
    violation: "Không đạt Inspection / G304.F.",
    summary: "Robot phải tự giữ được kích thước 18 in. mà KHÔNG tựa/đẩy lực vào thành hoặc nắp hộp đo (sizing tool). Có thể giữ bằng cơ khí lúc tắt nguồn VÀ/HOẶC bấm INIT để motor/servo giữ vị trí cố định.",
    details: [
      "Cảnh báo nhiệt: Robot có thể phải giữ trạng thái INIT vài phút trước khi bắt đầu trận — tránh để motor ghì cứng vào chốt chặn (stalled) gây quá nhiệt/cháy motor!",
      "Phải báo trước cho INSPECTOR khi Robot đang cấp nguồn chạy sống."
    ],
    orangeBox: "ROBOTS holding STARTING CONFIGURATION while waiting for a MATCH may have to do so for several minutes and should limit thermal failure (e.g., not stalling motors against hard stops).",
    verbatimEn: "In the STARTING CONFIGURATION, ROBOTS must be fully self-supported (does not exert force on sides or top of sizing tool), via mechanical means while powered-off and/or initializing an OpMode.",
    refs: ["R102", "G304", "G305"]
  },
  {
    id: "R104",
    group: "robot",
    subsection: "12.1 Thiết kế chung & Kích thước (General Design)",
    titleVi: "KHÔNG giới hạn khối lượng (Weight Limit) của Robot",
    titleEn: "*There is no ROBOT weight limit.",
    evergreen: true,
    page: 122,
    severity: "info",
    importance: "medium",
    roles: ["build"],
    violation: "Không có giới hạn cứng, nhưng vẫn bị kiểm tra an toàn & nguy cơ hư mặt sân TILE (R201).",
    summary: "Trong BIOBUZZ 2026–2027, không có giới hạn khối lượng cụ thể cho Robot FTC.",
    details: [
      "Dù không giới hạn cân nặng, đội cần cân nhắc: nguy cơ làm rách/hỏng sàn TILE, tốc độ hao pin 12V, sức bê khi di chuyển và độ linh hoạt thi đấu."
    ],
    orangeBox: "Teams should still consider the impact of ROBOT weight on FIELD TILE damage, battery consumption, transportation, and overall performance.",
    verbatimEn: "There is no explicit weight limit for FIRST Tech Challenge ROBOTS playing BIOBUZZ.",
    refs: ["R201", "E601"]
  },
  {
    id: "R105",
    group: "robot",
    subsection: "12.1 Thiết kế chung & Kích thước (General Design)",
    titleVi: "[BIOBUZZ] Giới hạn mở rộng: 18 × 24 × 29 in. cao — PHẢI chặn bằng CƠ KHÍ!",
    titleEn: "A ROBOT must stay as one assembly, and there are limits to how much it can expand.",
    evergreen: false,
    page: 123,
    severity: "red",
    importance: "critical",
    roles: ["build", "code"],
    violation: "Không pass Inspection! Vi phạm trong trận bị VERBAL WARNING hoặc MAJOR FOUL mỗi lần nếu STRATEGIC (G416).",
    summary: "Sau khi bắt đầu trận, Robot được mở rộng nhưng MỌI LÚC phải nằm trong khối 18 in. × 24 in. × 29 in. cao (45.70 × 61.0 × 73.65 cm), phải chặn cứng bằng CƠ KHÍ không dựa vào code, và cấm cố tình tách rời linh kiện.",
    details: [
      "(A) Kích thước mở rộng tối đa: 18 in. × 24 in. (mặt ngang) × 29 in. (73.65 cm) CHIỀU CAO (chiều 29 in. LUÔN là chiều thẳng đứng tính từ mặt sân TILE!).",
      "(B) CỰC KỲ QUAN TRỌNG: Robot PHẢI bị giới hạn vật lý/cơ khí nằm trong kích thước này KHÔNG DÙNG PHẦN MỀM! Nếu cơ khí duỗi tối đa vượt quá 24 in. hay 29 in. thì DÙ CODE CÓ CHẶN VẪN BỊ ĐÁNH RỚT INSPECTION (Hình 12-3, tr. 124)!",
      "Hai cơ cấu KHÔNG liên kết cơ khí cùng duỗi ra 2 phía đối diện: khi kéo cả 2 ra hết cỡ cùng lúc vẫn PHẢI ≤ 24 in. (Hình 12-5, tr. 125)!",
      "Cơ cấu xoay trên trục ngang (turret/arm): tại MỌI góc quay trong hành trình đều phải nằm gọn trong khung 18 × 24 in. (Hình 12-6, tr. 125).",
      "(C) Cấm thiết kế để cố tình tách rời bộ phận (detach COMPONENTS) trên sân."
    ],
    orangeBox: "A ROBOT that can mechanically exceed the sizing limit would be in violation even if the ROBOT has software limiting the position of the extension during the MATCH (Figure 12-3). Two unlinked mechanisms extending opposite sides simultaneously must BOTH fit inside the limit (Figure 12-5).",
    verbatimEn: "A. ROBOTS must remain within an 18 in. (45.70 cm) by 24 in. (61.0 cm) by 29 in. (73.65 cm) tall sizing volume when fully expanded (G416), B. must be physically constrained without software, and C. may not be designed to deliberately detach COMPONENTS.",
    refs: ["R102", "G416"]
  },

  // --- 12.2 Fair Play & Damage Prevention ---
  {
    id: "R201",
    group: "robot",
    subsection: "12.2 An toàn & Chống hư hại sân (Fair Play & Damage)",
    titleVi: "Thiết kế Robot không làm hỏng sân, không rách bóng, không gây bẩn",
    titleEn: "*ROBOTS should be designed so they don’t damage anything or make a mess in the ARENA.",
    evergreen: true,
    page: 125,
    severity: "red",
    importance: "high",
    roles: ["build"],
    violation: "Không pass Inspection; trong trận áp dụng G406.",
    summary: "Robot không được có cạnh sắc, bề mặt mài mòn, bánh xe rách sàn TILE, dầu mỡ văng nhỏ giọt, chất lỏng/gel, bột than chì hoặc vật nặng lỏng lẻo dễ rơi vãi (cát, bi sắt, kim tuyến...).",
    details: [
      "Kiểm tra kỹ tất cả góc cắt kim loại/nhựa (phải dũa/bo tròn hoặc bọc cao su), vít lồi và chất bôi trơn.",
      "Cấm: chất lỏng/gel, keo vá lốp (tire sealant), bột bôi trơn graphite, đối trọng lỏng (cát, hạt cà phê, cát vệ sinh mèo, bi rời)."
    ],
    orangeBox: "Gouging, tearing off pieces, or routinely marking SCORING ELEMENTS are violations of R201 and G406.",
    verbatimEn: "The ROBOT must not pose a risk of making a mess or pose a hazard to anything in the ARENA.",
    refs: ["G406", "R202"]
  },
  {
    id: "R202",
    group: "robot",
    subsection: "12.2 An toàn & Chống hư hại sân (Fair Play & Damage)",
    titleVi: "Vật liệu an toàn & Fair Play (cấm giả AprilTag 36h11, cấm cơ cấu lật đối thủ)",
    titleEn: "*Design ROBOTS and OPERATOR CONSOLES for safety and fair play.",
    evergreen: true,
    page: 126,
    severity: "red",
    importance: "high",
    roles: ["build", "code"],
    violation: "Không pass Inspection / phải tháo bỏ hoặc tắt đèn.",
    summary: "Robot và Operator Console không dùng vật liệu độc hại, không gây nguy hiểm, không gây nhiễu cảm biến đối thủ hay phát âm thanh nhái hiệu lệnh trận đấu.",
    details: [
      "Ví dụ BỊ CẤM: (A) màn chắn che tầm nhìn Drive Team, (B) loa phát tiếng ồn gây xao nhãng hoặc nhái còi trận, (C) hình ảnh trên Robot giống hoặc dùng AprilTag họ 36h11 gây nhiễu camera đội khác, (D) khí cháy/pháo sáng, (E) thủy ngân/chì, (G) vật liệu nguồn gốc động vật, (H) thiết bị chủ đích làm hỏng hoặc lật Robot đối thủ, (I) nguy cơ cuốn vướng không cần thiết.",
      "Đèn sáng mạnh (high intensity targeting lights) chỉ được bật thoáng qua lúc ngắm; đèn nháy > 5Hz có thể bị Head Ref/LRI yêu cầu tắt."
    ],
    orangeBox: "This includes imagery on your ROBOT that utilizes or closely mimics 36h11 AprilTags. Lighting flashing > 5Hz invites scrutiny and may have to be disabled.",
    verbatimEn: "ROBOT and OPERATOR CONSOLE parts shall not be made from hazardous materials, be unsafe, cause an unsafe condition, or interfere with operations of other ROBOTS or FIELD STAFF.",
    refs: ["R201", "G302", "G420", "R710"]
  },
  {
    id: "R203",
    group: "robot",
    subsection: "12.2 An toàn & Chống hư hại sân (Fair Play & Damage)",
    titleVi: "Phải lấy bóng & nhấc Robot khỏi sân nhanh chóng khi ĐÃ TẮT NGUỒN",
    titleEn: "*ROBOTS must be designed to be quickly removed from the FIELD without requiring power.",
    evergreen: true,
    page: 127,
    severity: "major",
    importance: "medium",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "Robot phải cho phép lấy POLLEN/NECTAR ra khỏi Robot và tách Robot khỏi chi tiết sân mà KHÔNG cần bật nguồn điện.",
    details: ["Giúp công tác dọn sân (FIELD reset) diễn ra nhanh và an toàn khi Robot hết pin hoặc bị DISABLE."],
    orangeBox: "Some events may allow using power during reset, but ROBOTS must be designed such that power is not required.",
    verbatimEn: "ROBOTS must allow removal of SCORING ELEMENTS from the ROBOT and the ROBOT from FIELD elements while powered off.",
    refs: ["G415"]
  },
  {
    id: "R204",
    group: "robot",
    subsection: "12.2 An toàn & Chống hư hại sân (Fair Play & Damage)",
    titleVi: "Cấm bám sàn hoặc dùng lực hút không khí tăng độ bám",
    titleEn: "*No grabbing the floor.",
    evergreen: true,
    page: 127,
    severity: "red",
    importance: "medium",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "Robot không được dùng cơ cấu bám/găm vào mặt sàn FIELD hay tạo luồng khí hút (downward suction) để tăng lực ép xuống sàn.",
    details: ["Đi kèm lệnh cấm bơm/chân không/quạt thổi tốc độ cao ở R801."],
    orangeBox: "Không dùng giác hút hay quạt hút gầm để bám chặt mặt xốp TILE.",
    verbatimEn: "ROBOTS may not use any MECHANISM which is designed to increase downforce by either grabbing FIELD surfaces or by using generated airflow to provide downward suction.",
    refs: ["R201", "R801"]
  },

  // --- 12.3 Fabrication ---
  {
    id: "R301",
    group: "robot",
    subsection: "12.3 Gia công & Linh kiện thương mại (Fabrication & COTS)",
    titleVi: "Giới hạn cụm cơ cấu COTS (chỉ miễn trừ Khung gầm COTS & StarterBot chính thức)",
    titleEn: "*COTS MECHANISMS are legal but have limits.",
    evergreen: true,
    page: 127,
    severity: "red",
    importance: "high",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "CẤM mua cụm MAJOR MECHANISM thương mại (COTS) làm sẵn chuyên biệt để giải quyết nhiệm vụ mùa giải — chỉ có 2 ngoại lệ: (A) Khung gầm COTS drive CHASSIS hợp lệ, (B) cụm cơ cấu từ FIRST Tech Challenge StarterBots chính thức.",
    details: [
      "Luật R302 (tr. 127): ĐƯỢC khoan, cắt, sơn, chỉnh sửa vật liệu thô (nhôm tấm, thanh đùn, nhựa, gỗ, nam châm) và linh kiện COTS hợp lệ.",
      "Luật R304 (tr. 128): ĐƯỢC tái sử dụng phần mềm, bản vẽ CAD và linh kiện tự chế từ các mùa trước (tạo trước ngày Kickoff).",
      "Luật R305 (tr. 128): CẤM dùng vật phẩm ghi điểm mùa này (POLLEN, NECTAR) hoặc bản sao của chúng để làm bộ phận chế tạo Robot!"
    ],
    orangeBox: "A vendor selling 'build to print' manufacturing of publicly available, purpose-built solutions is against the spirit of this rule.",
    verbatimEn: "COTS MAJOR MECHANISMS purposefully designed to complete a game task are prohibited. Exceptions: A. COTS drive CHASSIS, B. official FIRST Tech Challenge StarterBots.",
    refs: ["R101", "R303"]
  },
  {
    id: "R303",
    group: "robot",
    subsection: "12.3 Gia công & Linh kiện thương mại (Fabrication & COTS)",
    titleVi: "Linh kiện & cơ cấu COTS chỉ được tối đa 1 bậc tự do (1 DoF)",
    titleEn: "*COTS must be single DoF.",
    evergreen: true,
    page: 127,
    severity: "red",
    importance: "high",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "Linh kiện/cơ cấu mua sẵn COTS không được vượt quá 1 bậc tự do cơ học (single DoF), như thanh trượt tuyến tính, hộp số 1 cấp, ròng rọc, bàn xoay, vít me, ngàm kẹp 1 bậc tự do.",
    details: [
      "5 ngoại lệ ĐƯỢC PHÉP dù nhiều hơn 1 DoF: (H) cơ cấu cóc/vòng bi một chiều, (I) bánh xe đa hướng (omni / mecanum), (J) bộ bánh đo quãng đường dead-wheel odometry (có lò xo nhún), (K) khớp các-đăng/khớp nối trục mềm, (L) khớp cầu / rod-end.",
      "Ví dụ bị CẤM: tay kẹp mua sẵn có thêm cổ tay xoay/gập tích hợp nhiều actuator (multi-DoF COTS gripper)."
    ],
    orangeBox: "General test for single DoF: whether orientation and position of every COMPONENT can be predicted from a single input COMPONENT. Dead-wheel odometry kits and mecanum/omni wheels are explicit exceptions.",
    verbatimEn: "COTS COMPONENTS and MECHANISMS must not exceed a single degree of mechanical freedom (DoF), with listed exceptions (ratchets, omni/mecanum wheels, dead-wheel odometry kits, U-joints, ball joints/rod ends).",
    refs: ["R301"]
  },

  // --- 12.4 ROBOT SIGN Rules ---
  {
    id: "R401",
    group: "robot",
    subsection: "12.4 Bảng số đội & màu Liên minh (ROBOT SIGN Rules)",
    titleVi: "Tối thiểu 2 bảng ROBOT SIGN đặt cách nhau ≥ 90° (tối thiểu 6.5 × 2.5 inch)",
    titleEn: "*Minimum of two ROBOT SIGNS per ROBOT.",
    evergreen: true,
    page: 129,
    severity: "major",
    importance: "critical",
    roles: ["build"],
    violation: "Không pass Inspection / không được vào trận (G303.D).",
    summary: "Mỗi Robot PHẢI gắn tối thiểu 2 bảng ROBOT SIGN ở 2 vị trí riêng biệt trên 2 mặt đối diện hoặc liền kề cách nhau ≥ 90° (được gắn mặt trên nếu trọng tài thấy rõ).",
    details: [
      "(A) Làm từ vật liệu bền chắc chịu được va chạm trận đấu.",
      "(B) Rộng tối thiểu 6.5 in. (16.5 cm).",
      "(C) Cao tối thiểu 2.5 in. (6.4 cm).",
      "(D) Được đỡ chắc chắn bởi khung/kết cấu Robot.",
      "Mục đích: FIELD STAFF nhìn rõ ngay lập tức từ khoảng cách tối thiểu 12 ft. (3.65 m)!"
    ],
    orangeBox: "The intent is for FIELD STAFF to easily view ROBOT SIGNS from at least 12 feet (3.65 meters) away before, during, and after the MATCH.",
    verbatimEn: "ROBOT SIGNS must be placed in at least 2 separate locations on opposite or adjacent surfaces ≥90 degrees apart, robust material, ≥6.5 in. wide × ≥2.5 in. tall, supported by frame.",
    refs: ["R402", "R403", "G303", "G414"]
  },
  {
    id: "R402",
    group: "robot",
    subsection: "12.4 Bảng số đội & màu Liên minh (ROBOT SIGN Rules)",
    titleVi: "Nền màu Đỏ / Xanh đặc liền khối ≥ 6.5 × 2.5 in., KHÔNG dùng điện chiếu sáng",
    titleEn: "*ROBOT SIGNS indicate your ALLIANCE.",
    evergreen: true,
    page: 130,
    severity: "major",
    importance: "critical",
    roles: ["build"],
    violation: "Không pass Inspection / G303.D.",
    summary: "Mỗi bảng phải chứa hình chữ nhật nền ĐỎ hoặc XANH DƯƠNG đặc, mờ đục (opaque) tối thiểu 6.5 in. × 2.5 in. (16.50 × 6.35 cm) theo màu Liên minh của trận đó.",
    details: [
      "Nếu làm bảng lật 2 mặt (reversible): TUYỆT ĐỐI không để lộ màu Liên minh đối diện cho trọng tài thấy (trừ viền mép gấp/cắt rất mảnh).",
      "CẤM cắt vát bo tròn quá sâu làm mất 4 góc của hình chữ nhật tối thiểu 6.5 × 2.5 in. (Hình 12-8, tr. 130)!",
      "CẤM dùng điện hoặc đèn để hiện/chiếu sáng màu Liên minh (E)."
    ],
    orangeBox: "ROBOT SIGNS that are reversible or configurable must not allow the opposite ALLIANCE color to be visible to FIELD STAFF.",
    verbatimEn: "Each ROBOT SIGN must contain a rectangle with a solid red or blue opaque background at least 6.5 in. by 2.5 in. (16.50 cm by 6.35 cm) and cannot be powered to illuminate/reveal ALLIANCE color.",
    refs: ["R401", "R403", "G303"]
  },
  {
    id: "R403",
    group: "robot",
    subsection: "12.4 Bảng số đội & màu Liên minh (ROBOT SIGN Rules)",
    titleVi: "Chữ số trắng cao ~2.25 in., viền ≥ 0.25 in., CẤM xếp dọc chữ số!",
    titleEn: "*Team number on ROBOT SIGNS.",
    evergreen: true,
    page: 130,
    severity: "major",
    importance: "critical",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "Số đội phải là chữ số Ả Rập màu TRẮNG đặc (opaque white) cao xấp xỉ 2.25 in. (5.70 cm), có lề nền bao quanh ≥ 0.25 in. (0.60 cm), không xếp chồng dọc, không dùng màn hình LED / mica chiếu cạnh.",
    details: [
      "CỰC DỄ SAI (Xem Hình 12-10, tr. 131):",
      "• Viết ngang bình thường (1355): HỢP LỆ.",
      "• Xoay cả biển 90° (chữ số xoay theo cùng chiều dọc biển): VẪN HỢP LỆ ('Still OK').",
      "• Xếp chồng chữ số đứng từ trên xuống (1 trên 3 trên 5 trên 5) hoặc lộn ngược/xoay ngang kỳ dị: BỊ CẤM ('NOT OK')!",
      "Cấm số đội chỉ nhìn thấy khi bật LED hoặc mica khắc chiếu sáng cạnh."
    ],
    orangeBox: "Examples of prohibited team numbers on ROBOT SIGNS include team numbers only visible by edge lit engraved plastic and LED Display numbers.",
    verbatimEn: "Team numbers must be solid opaque white Arabic numbers ~2.25 in. (5.70 cm) tall, ≥0.25 in. (0.60 cm) surrounding background, not vertically stacked, robust, and cannot rely on power.",
    refs: ["R401", "R402", "G414"]
  },

  // --- 12.5 Motors & Actuators ---
  {
    id: "R501",
    group: "robot",
    subsection: "12.5 Động cơ & Cơ cấu chấp hành (Motors & Actuators)",
    titleVi: "CHỈ được dùng 13 dòng Motor 12V DC trong danh sách Table 12-1",
    titleEn: "*Only specific motors are allowed.",
    evergreen: true,
    page: 132,
    severity: "red",
    importance: "critical",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "Chỉ các motor 12V DC được liệt kê trong Table 12-1 mới hợp lệ (AndyMark NeveRest/Hex, goBILDA Yellow Jacket 5201–5204 & 5000 Series, REV HD Hex & Core Hex, TETRIX MAX/TorqueNADO, Studica Maverick, SWYFT Spike, NFR Yuksel, WATTOS Stingray, Modern Robotics/MATRIX).",
    details: [
      "ĐƯỢC phép tháo/lắp motor với hộp số (gearbox) nguyên bản hoặc hộp số tương thích khác.",
      "Motor rung/lấy nét tích hợp trong điện thoại COTS hoặc motor quay tích hợp trong cảm biến COTS (như LIDAR) ĐƯỢC dùng nguyên trạng và KHÔNG tính vào giới hạn 8 motor (R503)."
    ],
    orangeBox: "Many legal gearmotors are sold with labeling based on the entire assembly. These motors may be used with or without the provided gearbox, and/or with any other compatible gearbox.",
    verbatimEn: "The only allowed motor actuators are those listed in Table 12-1 (AndyMark NeveRest/Hex, goBILDA Yellow Jacket 520x & 5000 Series, Modern Robotics/MATRIX, NFR Yuksel, REV HD Hex & Core Hex, Studica Maverick, SWYFT Spike, TETRIX MAX & TorqueNADO, WATTOS Stingray).",
    refs: ["R502", "R503", "R504"]
  },
  {
    id: "R502",
    group: "robot",
    subsection: "12.5 Động cơ & Cơ cấu chấp hành (Motors & Actuators)",
    titleVi: "Giới hạn Servo: Công suất cơ ≤ 8W @6V VÀ Dòng khóa ≤ 4A @6V (Linear ≤ 1A)",
    titleEn: "*Servo usage is restricted.",
    evergreen: true,
    page: 133,
    severity: "red",
    importance: "critical",
    roles: ["build"],
    violation: "Không pass Inspection nếu thiếu tài liệu chứng minh thông số đạt chuẩn.",
    summary: "Servo thường PHẢI đạt ĐỒNG THỜI 2 chỉ số ở 6V: Công suất cơ đầu ra ≤ 8W VÀ Dòng khóa trục (Stall Current) ≤ 4A. Servo tuyến tính (Linear Servo): Stall Current ≤ 1A @6V.",
    details: [
      "Công thức kiểm tra: Công suất cơ (W) = 0.25 × Stall Torque (N·m) × No Load Speed (rad/s) (lấy thông số ở 6V; nếu hãng không có 6V thì dùng thông số mức áp cao hơn 6V).",
      "Lưu ý: Stall current là dòng khóa CỰC ĐẠI của phần cứng, KHÔNG tính giới hạn mềm (software current limit) cài bên trong servo!",
      "Một số servo ví dụ hợp lệ trong bảng: Axon MAX+, goBILDA Dual Mode (2000-0025-0003), REV Smart Servo (REV-41-1097), AndyMark am-4954, DS3235MG, FT5335M-FB, Studica 75002.",
      "Chú ý điện áp cấp: REV Control/Expansion Hub chỉ cấp 5V; muốn cấp 6V cần REV Servo Power Module / REV Servo Hub / goBILDA 6V Servo Power Injector / Studica Servo Power Block!"
    ],
    orangeBox: "Servos must meet BOTH requirements (≤8W & ≤4A @6V). Teams must provide documentation verifying specs if not on the Inspection Quick Reference pre-approved list.",
    verbatimEn: "Servo actuators must meet Table 12-2: Servo ≤ 8 watts @6V and ≤ 4 amps stall current @6V; Linear Servo ≤ 1 amp @6V. Mechanical Output Power = 0.25 × Stall Torque (N-m) × No Load Speed (rad/s).",
    refs: ["R503", "R505"]
  },
  {
    id: "R503",
    group: "robot",
    subsection: "12.5 Động cơ & Cơ cấu chấp hành (Motors & Actuators)",
    titleVi: "Tối đa 8 Motor và 8 Servo trên toàn bộ Robot & mọi cấu hình",
    titleEn: "*ROBOTS are limited to a total of 8 motors and 8 servos.",
    evergreen: true,
    page: 134,
    severity: "red",
    importance: "critical",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "Tổng số động cơ trên Robot KHÔNG vượt quá 8 motor (R501) và 8 servo (R502) tính gộp cho TẤT CẢ các cơ cấu và cấu hình mang đi thi đấu tại giải.",
    details: [
      "Áp dụng kết hợp với I302: nếu thay đổi module cơ cấu giữa các trận, cộng dồn tất cả motor/servo của mọi module vẫn phải ≤ 8 motor và ≤ 8 servo.",
      "Luật R504 (tr. 134): CẤM độ chế phần điện/cơ bên trong motor & servo (chỉ được chỉnh gá lắp/trục ra/bánh răng pinion, cắt/nối dây theo R609, chỉnh mode servo theo hướng dẫn hãng như continuous rotation/soft limits, dán nhãn, bọc cách điện, sửa chữa giữ nguyên thông số).",
      "Luật R506 (tr. 135): TUYỆT ĐỐI CẤM dùng Rơ-le (relays), Nam châm điện (electromagnets) và Solenoid điện!"
    ],
    orangeBox: "If a ROBOT has multiple configurations used at a single event which use different MECHANISMS, the sum total of all motors and servos must be ≤ 8 motors and ≤ 8 servos.",
    verbatimEn: "A ROBOT may not have more than 8 motors and 8 servos from the allowable actuator lists per R501 and R502 for all MECHANISMS used in all configurations.",
    refs: ["I302", "R501", "R502", "R505"]
  },
  {
    id: "R505",
    group: "robot",
    subsection: "12.5 Động cơ & Cơ cấu chấp hành (Motors & Actuators)",
    titleVi: "Thiết bị điều khiển/cấp nguồn actuator hợp lệ & giới hạn tải mỗi cổng",
    titleEn: "*All actuators must be controlled and powered through approved devices.",
    evergreen: true,
    page: 134,
    severity: "red",
    importance: "high",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "Mọi tín hiệu điều khiển và nguồn cho motor/servo phải xuất phát từ các thiết bị điều khiển được phê duyệt trong Table 12-3 (tối đa 2 motor/cổng hoặc 2 servo/cổng).",
    details: [
      "Danh sách hợp lệ (Table 12-3 & R608 Table 12-7):",
      "• REV Control Hub (REV-31-1595) / REV Expansion Hub (REV-31-1153): tối đa 2 motor/cổng motor, 2 servo/cổng servo (cấp nguồn qua XT30 từ pin chính).",
      "• REV SPARKmini (REV-31-1230): tối đa 2 motor/thiết bị.",
      "• REV Servo Power Module (REV-11-1144), REV Servo Hub (REV-11-1855), goBILDA 6V Servo Power Injector (3125-0001-0001), Studica Servo Power Block (75005): tối đa 2 servo/cổng."
    ],
    orangeBox: "Cấm các bộ điều chỉnh tín hiệu servo ngoài danh sách, ví dụ goBILDA Servo Travel Tuner bị CẤM (xem R612 trang 139)!",
    verbatimEn: "All actuator control signals must originate from an approved power regulating device in Table 12-3 (max 2 motors per motor port/SPARKmini, max 2 servos per servo port).",
    refs: ["R502", "R608", "R612", "R613"]
  },

  // --- 12.6 Power Distribution ---
  {
    id: "R601",
    group: "robot",
    subsection: "12.6 Nguồn điện, Pin & Đấu dây (Power Distribution)",
    titleVi: "CHỈ được lắp đúng 1 Pin chính 12V NiMH trong danh sách Table 12-4",
    titleEn: "*ROBOTS can contain only 1 main battery.",
    evergreen: true,
    page: 135,
    severity: "red",
    importance: "critical",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "Robot chỉ được chứa ĐÚNG 1 viên pin chính 12V NiMH hợp lệ (REV Slim REV-31-1302, goBILDA 3100-0012-0020, AndyMark am-5290, TETRIX W39057, Matrix 14-0014, Studica 70025, WATTOS WT-NMH1230).",
    details: [
      "CẤM dùng pin LiPo/Li-ion làm pin chính Robot! Dù có nhiều pin NiMH giống hình dạng trên thị trường nhưng CHỈ đúng mã hãng trong Table 12-4 mới hợp lệ.",
      "Chỉ được sửa 2 điểm trên pin: (A) thay cầu chì tương đương dạng in-line 20A ATM mini blade fuse (R604: cấm thay cầu chì dòng cao hơn hoặc cầu chì tự phục hồi!), (B) đổi jack cắm (Anderson Powerpole, XT30 hoặc tương đương).",
      "Luật R602 (tr. 135–136): Pin dự phòng USB COTS ≤ 100Wh (≤ 27,000mAh @3.7V; max 5V/5A hoặc 12V/5A USB-PD) hoặc pin gắn sẵn trong GoPro CHỈ dùng cho thiết bị ngoại vi độc lập/LED — CẤM cấp cho actuator hay thiết bị nhận tín hiệu từ REV Hub (trừ Powered USB Hub & điện thoại RC)."
    ],
    orangeBox: "Any device receiving signals from a REV Control or Expansion Hub must be powered by the main ROBOT battery.",
    verbatimEn: "ROBOTS must contain 1 and only 1 approved 12V NiMH main battery from Table 12-4. Only the in-line 20A ATM mini blade fuse and connectors may be replaced.",
    refs: ["R603", "R604", "E511"]
  },
  {
    id: "R603",
    group: "robot",
    subsection: "12.6 Nguồn điện, Pin & Đấu dây (Power Distribution)",
    titleVi: "Bắt buộc có ĐÚNG 1 Công tắc nguồn chính (Main Power Switch) hợp lệ",
    titleEn: "*Connect the ROBOT battery though the Main Power Switch.",
    evergreen: true,
    page: 136,
    severity: "red",
    importance: "critical",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "Phải có ĐÚNG 1 công tắc nguồn chính thuộc Table 12-5 ngắt toàn bộ nguồn từ pin chính đến mọi thiết bị điều khiển nguồn (REV-31-1387, goBILDA Floodgate 3103-0005-0001, AndyMark am-4969, TETRIX W39129, Studica 70182, WATTOS WTS-SW1220).",
    details: [
      "Lắp nơi đội dễ thao tác, tránh xa bộ phận chuyển động nhanh & điểm kẹp tay (pinch hazards).",
      "ĐƯỢC gắn sau tấm chắn tháo rời, và NÊN che chắn chống va chạm Robot-với-Robot để đối thủ không vô tình gạt tắt Robot mình (xem G419!).",
      "Được lắp thêm công tắc phụ phía sau (downstream) công tắc chính."
    ],
    orangeBox: "The main power switch should be mounted on the ROBOT such that it is protected from ROBOT-to-ROBOT contact to avoid inadvertent actuation or damage.",
    verbatimEn: "Exactly one approved main power switch (Table 12-5) must control all power provided by the ROBOT battery pack to all power regulating devices.",
    refs: ["R601", "R606", "G419"]
  },
  {
    id: "R605",
    group: "robot",
    subsection: "12.6 Nguồn điện, Pin & Đấu dây (Power Distribution)",
    titleVi: "Khung Robot không được dẫn điện — nối đất chống tĩnh điện chỉ dùng dây điện trở hợp lệ",
    titleEn: "*The ROBOT frame cannot be used as a current path.",
    evergreen: true,
    page: 136,
    severity: "red",
    importance: "high",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "Mọi dây điện và thiết bị phải cách điện với khung Robot. Chỉ được nối đất chống tĩnh điện (ESD) bằng 1 trong 3 dây nối đất có điện trở trong Table 12-6 (REV-31-1269, AndyMark am-4648a, Swyft SR-Ground-01) gắn từ cổng XT30 COTS vào khung.",
    details: [
      "TUYỆT ĐỐI không nối đất khung Robot xuống mặt sân FIELD.",
      "Luật R606 (tr. 137): Toàn bộ thiết bị điều khiển nguồn, dây nguồn, cầu chì và đèn LED chẩn đoán của Control Hub phải có thể kiểm tra được lúc Inspection (khuyến khích để đèn LED nhìn thấy luôn trong trận để FTA dễ hỗ trợ)."
    ],
    orangeBox: "Grounding strap must connect directly to a fully COTS component with an XT30 connector and directly to the ROBOT frame via the resistive terminal.",
    verbatimEn: "All wiring and electrical devices shall be electrically isolated from the ROBOT frame. Grounding to frame is only permitted via approved resistive straps in Table 12-6.",
    refs: ["R603", "R609"]
  },
  {
    id: "R609",
    group: "robot",
    subsection: "12.6 Nguồn điện, Pin & Đấu dây (Power Distribution)",
    titleVi: "Tiết diện dây điện tối thiểu (AWG) & Quy tắc màu dây nguồn (R610)",
    titleEn: "*Use appropriately sized wire & *Use specified wire colors (R610).",
    evergreen: true,
    page: 138,
    severity: "red",
    importance: "critical",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "Mạch điện phải dùng dây bọc cách điện đúng tiết diện tối thiểu (Table 12-8) và đúng màu cho đường nguồn chính 12V & +5V Aux (R610).",
    details: [
      "Tiết diện tối thiểu (Table 12-8, tr. 138):",
      "• 18 AWG (≥ 1 mm²): Nguồn chính 12V, dây nguồn Motor (trừ loại ghi riêng), mạch bảo vệ cầu chì 11–20A.",
      "• 22 AWG (≥ 0.5 mm²): Motor TETRIX MAX & REV Core Hex, dây PWM/Servo, đèn LED (5V/12V), mạch cầu chì ≤ 10A.",
      "• 28 AWG (≥ 0.08 mm²): Mạch tín hiệu ≤ 1A (I2C, DIO, Analog, Encoder, RS485).",
      "CẤM chập nhiều dây nhỏ song song để thay cho 1 dây lớn! (Dây gắn sẵn nguyên bản từ hãng COTS được miễn trừ).",
      "Màu dây bus 12V chính & +5V Aux suốt chiều dài (R610, tr. 139): Dương (+) = Đỏ, Vàng, Trắng, Nâu, hoặc Đen có sọc; Âm (GND) = Đen hoặc Xanh dương.",
      "Cấm sửa mạch nguồn trọng yếu (R612, tr. 139): Cấm lắp mạch boost/buck đổi điện áp pin, cấm slip-ring tự chế (phải dùng COTS nguyên bản), cấm đấu chéo nguồn giữa các cổng/Hub (R613, tr. 139–140), Custom Circuit không cấp ổn áp > 5V trừ khi chỉ cấp LED (R607, tr. 137)."
    ],
    orangeBox: "Combining multiple smaller wires in parallel cannot be used to create an equivalent larger wire. R610 color rule applies to 12V main power bus and +5V Aux bus (exempts motor, signal, servo, and manufacturer-attached wires).",
    verbatimEn: "All circuits shall be wired with appropriately sized insulated wire per Table 12-8 (18 AWG main/motor, 22 AWG servo/LED, 28 AWG signal). 12V main and +5V aux buses must be color coded per R610.",
    refs: ["R601", "R605", "R505"]
  },

  // --- 12.7 Control, Command & Signals System ---
  {
    id: "R701",
    group: "robot",
    subsection: "12.7 Điều khiển, Vision & Mạng Wi-Fi (Control System)",
    titleVi: "1 ROBOT CONTROLLER duy nhất + tối đa 1 REV Expansion Hub phụ",
    titleEn: "*Control the ROBOT with a single ROBOT CONTROLLER.",
    evergreen: true,
    page: 140,
    severity: "red",
    importance: "critical",
    roles: ["code", "build"],
    violation: "Không pass Inspection.",
    summary: "Robot chỉ được điều khiển bởi 1 ROBOT CONTROLLER duy nhất: (A) 1 REV Control Hub (REV-31-1595) HOẶC (B) 1 điện thoại Android nối USB với 1 REV Expansion Hub (REV-31-1153) — cộng thêm tối đa 1 REV Expansion Hub phụ.",
    details: [
      "REV Control Hub là thiết bị duy nhất được FIRST hỗ trợ chính thức.",
      "Luật R706 (tr. 142): Cấm khoan, cắt, tháo vỏ, độ lại Control Hub, Driver Station, pin, cầu chì, công tắc nguồn."
    ],
    orangeBox: "Keep all control system firmware up to date. REV Control Hub is the only officially supported ROBOT CONTROLLER device.",
    verbatimEn: "ROBOTS must be controlled via 1 programmable ROBOT CONTROLLER (REV Control Hub OR Android smartphone + REV Expansion Hub), plus at most 1 additional REV Expansion Hub.",
    refs: ["R702", "R704", "R705", "R711"]
  },
  {
    id: "R702",
    group: "robot",
    subsection: "12.7 Điều khiển, Vision & Mạng Wi-Fi (Control System)",
    titleVi: "Bộ xử lý Vision & Coprocessor: CHỈ Limelight 3A được lập trình lại!",
    titleEn: "*Teams may not alter coprocessor software.",
    evergreen: true,
    page: 140,
    severity: "red",
    importance: "critical",
    roles: ["code", "build"],
    violation: "Không pass Inspection.",
    summary: "Đội KHÔNG được sửa phần mềm chạy trên vi xử lý phụ (coprocessor) của cảm biến (chỉ được nạp bản cập nhật firmware nhị phân từ hãng). Ngoại lệ DUY NHẤT cho bộ xử lý hình ảnh lập trình được là Limelight Vision Limelight 3A (LL_3A)!",
    details: [
      "ĐƯỢC PHÉP (không sửa phần mềm bên trong): Adafruit BNO055 IMU, SparkFun Optical Tracking Odometry Sensor (OTOS — dù có mã nguồn mở nhưng CẤM sửa code!), OctoQuad FTC Edition (dùng Pico nhưng CẤM sửa code!), Optical Flow sensors, DFRobot HuskyLens, Charmed Labs Pixy2.",
      "BỊ CẤM (Ví dụ 6, tr. 141): OpenMV Cam, Luxonis OAK-1, và Limelight Vision Limelight 3G!",
      "Luật R707 & R708 (tr. 143): Cổng USB trên Control Hub CHỈ cắm: (A) webcam UVC 1 cảm biến (vd: Logitech C270 — CẤM camera stereo 2 mắt!) & vision coprocessor hợp lệ theo R702, (B) USB Hub/Switch, (C) REV Expansion Hub."
    ],
    orangeBox: "Example 6 (Page 141): OpenMV Cam, Luxonis OAK-1, and Limelight Vision Limelight 3G are prohibited. Only Limelight 3A (LL_3A) is listed in Table 12-9 as an approved programmable vision coprocessor.",
    verbatimEn: "Modifying software on coprocessors is not allowed (binary manufacturer firmware updates allowed). Exception: natively supported programmable vision coprocessors in Table 12-9 (Limelight Vision Limelight 3A — LL_3A).",
    refs: ["R701", "R709", "R710"]
  },
  {
    id: "R704",
    group: "robot",
    subsection: "12.7 Điều khiển, Vision & Mạng Wi-Fi (Control System)",
    titleVi: "Quy định Wi-Fi & Băng thông: NGẮT laptop & CẤM FTC Dashboard trong trận!",
    titleEn: "*Use networks and bandwidth as directed.",
    evergreen: true,
    page: 141,
    severity: "red",
    importance: "critical",
    roles: ["code", "drive"],
    violation: "Vi phạm nặng về mạng không dây tại giải / không pass Inspection.",
    summary: "Chỉ dùng Wi-Fi chính thức giữa RC và DS; ngắt toàn bộ laptop lập trình khỏi Wi-Fi Robot khi thi đấu; CẤM stream video liên tục hay chạy công cụ thứ 3 như FTC Dashboard, FTControl Panels qua Wi-Fi trong trận!",
    details: [
      "(A) Không dùng chuẩn không dây nào khác (Bluetooth, RF, LoRa...) để giao tiếp với/trong Robot.",
      "(C) PHẢI ngắt kết nối mọi laptop lập trình và thiết bị khác khỏi Wi-Fi Control Hub trong lúc thi đấu.",
      "(D) Chỉ truyền dữ liệu điều khiển & telemetry qua FTC Driver Station App. CẤM FTC Dashboard, FTControl Panels hoặc stream video liên tục qua Wi-Fi!",
      "(E) Nếu ban tổ chức chỉ định băng tần/kênh Wi-Fi thì PHẢI chuyển đúng kênh đó."
    ],
    orangeBox: "Rất nhiều đội quên tắt FTC Dashboard trong code trước khi đi thi — cần tắt hoàn toàn telemetry streaming bên thứ ba khi vào trận đấu chính thức!",
    verbatimEn: "Ensure all programming laptops are disconnected during MATCH play. Additional logging/streaming services such as FTC Dashboard, FTControl Panels, and continuous video streams are prohibited.",
    refs: ["R705", "R711", "E301", "R904"]
  },
  {
    id: "R705",
    group: "robot",
    subsection: "12.7 Điều khiển, Vision & Mạng Wi-Fi (Control System)",
    titleVi: "Đặt tên thiết bị đúng số đội (<số đội>-RC / -DS) & Cấu hình Android (R711)",
    titleEn: "*Configure devices for your team number & *Configure Android devices (R711).",
    evergreen: true,
    page: 142,
    severity: "major",
    importance: "critical",
    roles: ["code", "drive"],
    violation: "Không pass Field Inspection.",
    summary: "Đặt tên thiết bị chuẩn `<số đội>-RC` (vd: `12345-RC`) và `<số đội>-DS` (`12345-DS`), thiết bị dự phòng thêm chữ cái (`12345-A-DS`), đồng thời cấu hình bảo mật & Wi-Fi theo R711.",
    details: [
      "Checklist cấu hình R711 (Trang 143) — BẮT BUỘC kiểm tra trước khi đi Inspection:",
      "• (A) REV Control Hub PHẢI đổi mật khẩu Wi-Fi khỏi mật khẩu mặc định ('password').",
      "• (B) Nếu dùng điện thoại Android: BẬT Chế độ Máy bay (Airplane Mode).",
      "• (C) Trên cả RC và DS: Wi-Fi BẬT, Bluetooth PHẢI TẮT.",
      "• (D) Trên Driver Station: XÓA (forget) toàn bộ Wi-Fi Direct Groups và mạng Wi-Fi đã nhớ khác, CHỈ giữ duy nhất mạng của ROBOT CONTROLLER đội mình!"
    ],
    orangeBox: "Lỗi hay bị bắt sửa lại nhất khi Field Inspection là quên đổi mật khẩu mặc định Control Hub, quên tắt Bluetooth hoặc còn lưu Wi-Fi khách sạn/trường học trong Driver Hub!",
    verbatimEn: "ROBOT CONTROLLER named <team>-RC, DRIVER STATION named <team>-DS. Per R711: change Control Hub default Wi-Fi password, Airplane Mode on phones, Wi-Fi ON & Bluetooth OFF, remove all other remembered Wi-Fi networks on DS.",
    refs: ["R704", "R901"]
  },
  {
    id: "R709",
    group: "robot",
    subsection: "12.7 Điều khiển, Vision & Mạng Wi-Fi (Control System)",
    titleVi: "Camera quay phim (GoPro) & Cảm biến Laser (R710)",
    titleEn: "*Recording devices are okay & *Lasers rules (R710).",
    evergreen: true,
    page: 143,
    severity: "major",
    importance: "medium",
    roles: ["build", "code"],
    violation: "Không pass Inspection / vi phạm E301.",
    summary: "Được gắn camera độc lập (GoPro) để xem lại sau trận miễn TẮT hoàn toàn Wi-Fi/Bluetooth. Laser chỉ hợp lệ nếu thuộc cảm biến, đạt chuẩn Class I / Exempt và là tia KHÔNG nhìn thấy (non-visible).",
    details: [
      "R709: Camera quay phim tự cấp nguồn không được tham gia điều khiển Robot và PHẢI tắt toàn bộ kết nối không dây.",
      "R710: Laser PHẢI thỏa cả 3 điều kiện: (A) là 1 phần của cảm biến (vd: cảm biến khoảng cách ToF 2m REV), (B) xếp loại IEC/EN 60825-1 'Class I' hoặc IEC/EN 62471 'Exempt', (C) thuộc phổ KHÔNG NHÌN THẤY (như hồng ngoại — cấm tia laser đỏ/xanh nhìn thấy được!)."
    ],
    orangeBox: "Tia laser ngắm bằng mắt thường (visible laser) bị CẤM tuyệt đối trên Robot và trong Alliance Area (R710 & G302)!",
    verbatimEn: "Self-contained video recording devices allowed for non-functional post-MATCH viewing with wireless OFF. Lasers allowed only if part of a sensor, Class I / Exempt, and non-visible spectrum.",
    refs: ["E301", "R202", "G302"]
  },

  // --- 12.8 Pneumatics & 12.9 Operator Console ---
  {
    id: "R801",
    group: "robot",
    subsection: "12.8 Khí nén & Luồng khí (Pneumatics & Airflow)",
    titleVi: "Cấm xi-lanh khí nén, bơm hút chân không & quạt thổi tốc độ cao",
    titleEn: "*No Pneumatic Actuators, High-Speed Blowers, or Vacuums.",
    evergreen: true,
    page: 144,
    severity: "red",
    importance: "high",
    roles: ["build"],
    violation: "Không pass Inspection.",
    summary: "Robot FTC KHÔNG được dùng hệ thống khí nén có van/solenoid, không tạo áp suất hay chân không, không dùng quạt thổi để di chuyển bóng. Chỉ được dùng ty đẩy kín bơm sẵn từ nhà sản xuất (gas shocks/dampers), bánh xe hơi COTS và quạt tản nhiệt gắn sẵn trong thiết bị tính toán COTS.",
    details: [
      "Lưu ý hộp cam: Bánh đà bắn bóng (flywheels) hoặc con lăn quay tốc độ cao (rollers) dùng để bắn/hút bóng KHÔNG bị coi là thiết bị tạo luồng khí tốc độ cao — hoàn toàn HỢP LỆ!"
    ],
    orangeBox: "High-speed flywheels or rollers used for manipulating SCORING ELEMENTS would not on their own be considered a high-speed airflow device.",
    verbatimEn: "ROBOTS may not use pneumatic actuators, generate pressure or vacuum, or create high-speed airflow (except sealed manufacturer pre-charged closed-air shocks, air-filled COTS wheels, and integral COTS computing cooling fans).",
    refs: ["R204", "R506"]
  },
  {
    id: "R901",
    group: "robot",
    subsection: "12.9 Bảng điều khiển (OPERATOR CONSOLE — R901 đến R904)",
    titleVi: "Quy định Driver Station, kích thước Console & CẤM tay cầm không dây",
    titleEn: "*OPERATOR CONSOLE requirements (R901, R902, R903, R904).",
    evergreen: true,
    page: 144,
    severity: "red",
    importance: "critical",
    roles: ["drive", "code", "build"],
    violation: "Không pass Inspection.",
    summary: "Chỉ bật & kết nối 1 máy DRIVER STATION (REV Driver Hub REV-31-1596 hoặc Android + USB); màn hình cảm ứng phải nhìn rõ & thao tác trực tiếp; kích thước hộp Console ≤ 3ft × 1.5ft × 2ft; CẤM tay cầm không dây / Bluetooth!",
    details: [
      "R901 (tr. 144): Chỉ 1 máy DS kết nối và bật nguồn cùng lúc (được mang máy dự phòng trong hộp nhưng phải tắt/ngắt kết nối).",
      "R902 (tr. 145): Màn hình cảm ứng DS phải dễ thấy và bấm trực tiếp không cần chuột rời.",
      "R903 (tr. 145): Kích thước tối đa cả cụm OPERATOR CONSOLE (gồm sạc dự phòng, trừ đồ cầm/đeo trên người) = 3 ft rộng × 1 ft 6 in. sâu × 2 ft cao (91.4 × 45.7 × 61.0 cm). Nặng quá 20 lbs (~9 kg) sẽ bị soi kỹ. Không dùng như xe đẩy Robot.",
      "R904 (tr. 145): TUYỆT ĐỐI CẤM tay cầm không dây (wireless gamepad) hoặc Bluetooth — chỉ dùng kết nối dây USB và Wi-Fi giữa RC–DS!"
    ],
    orangeBox: "Examples of prohibited wireless systems in OPERATOR CONSOLE: active wireless network cards, wireless gamepad communication, and Bluetooth devices.",
    verbatimEn: "Only 1 approved Android DRIVER STATION powered on (R901); touch screen accessible & visible (R902); max 3ft × 1ft 6in × 2ft (R903); no wireless communications other than RC–DS app link (R904).",
    refs: ["R704", "R705", "G302", "G423"]
  }
];
