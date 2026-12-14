// ============================================================================
// Section 11: Game Rules (G101 – G428) — BIOBUZZ™ Presented by RTX (TU13)
// Trích xuất chính xác từ Trang 99–118 của Competition Manual TU13
// ============================================================================

window.FTC_RULES_GAME = [
  // --- 11.1 Personal Safety ---
  {
    id: "G101",
    group: "game",
    subsection: "11.1 An toàn cá nhân (Personal Safety)",
    titleVi: "Con người không được vào sân trong lúc trận đấu đang diễn ra",
    titleEn: "*Humans, stay off the FIELD during the MATCH.",
    evergreen: true,
    page: 99,
    severity: "warn",
    importance: "high",
    roles: ["drive"],
    violation: "VERBAL WARNING.",
    summary: "Thành viên đội KHÔNG được bước vào mặt sân FIELD trong khi MATCH đang diễn ra.",
    details: [
      "Mục đích: thành viên đứng ngoài thành sân và không tác động vào trận đấu trừ trường hợp được phép ở Mục 11.4.6 (Human).",
      "Bước chân vào sân hoặc nhoài phần lớn cơ thể qua thành sân là vi phạm.",
      "Chỉ tay, vẫy tay hoặc hơi nghiêng người qua thành sân nhưng KHÔNG ảnh hưởng trận đấu thì KHÔNG bị tính là vi phạm."
    ],
    orangeBox: "Team members should stay outside of the FIELD perimeter during a MATCH and not impact a MATCH except as allowed in Section 11.4.6 Human. Pointing, waving, or leaning over the wall without impacting the MATCH are not violations.",
    verbatimEn: "A team member may not enter the FIELD during a MATCH.",
    refs: ["G422", "G425", "G427"]
  },
  {
    id: "G102",
    group: "game",
    subsection: "11.1 An toàn cá nhân (Personal Safety)",
    titleVi: "Cẩn thận khi tương tác với các bộ phận ARENA",
    titleEn: "*Be careful when interacting with ARENA elements.",
    evergreen: true,
    page: 99,
    severity: "warn",
    importance: "medium",
    roles: ["drive"],
    violation: "VERBAL WARNING.",
    summary: "Thành viên đội bị cấm leo trèo, đu bám, bẻ/làm biến dạng không tự phục hồi hoặc làm hư hại các bộ phận ARENA.",
    details: [
      "Cấm: (A) leo lên (climbing on), (B) đu/treo người vào (hanging from), (C) tác động khiến bộ phận không trở lại hình dạng cũ nếu không có người chỉnh, (D) làm hư hại.",
      "ĐƯỢC PHÉP chống/giữ thành sân (brace the FIELD perimeter) trong trận, nhưng làm xê dịch thành sân khỏi vị trí là vi phạm G102.C."
    ],
    orangeBox: "DRIVE TEAM members may brace the FIELD perimeter at any point during the MATCH. Moving the FIELD perimeter out of position is considered a violation of G102.C.",
    verbatimEn: "A team member is prohibited from the following actions with regards to interaction with ARENA elements: A. climbing on, B. hanging from, C. manipulating such that it does not return to its original shape without human intervention, and D. damaging.",
    refs: ["G406", "G425"]
  },

  // --- 11.2 Conduct ---
  {
    id: "G201",
    group: "game",
    subsection: "11.2 Hành vi & Tinh thần thi đấu (Conduct)",
    titleVi: "Cư xử văn minh, tôn trọng mọi người và trang thiết bị",
    titleEn: "*Be a good person.",
    evergreen: true,
    page: 99,
    severity: "yellow",
    importance: "high",
    roles: ["drive", "event"],
    violation: "VERBAL WARNING. YELLOW CARD nếu tái phạm trong giải.",
    summary: "Mọi đội phải cư xử văn minh với tất cả mọi người và tôn trọng thiết bị của đội khác cũng như ban tổ chức theo FIRST Code of Conduct & Core Values.",
    details: [
      "Hành vi đặc biệt tồi tệ (đánh nhau, đe dọa, quấy rối, chửi bới, la hét giận dữ vào người khác) có thể dẫn đến đuổi khỏi ARENA, truất quyền thi đấu của cả đội và báo cáo FIRST HQ."
    ],
    orangeBox: "Particularly contemptible behavior may result in ARENA ejection for individuals, disqualification for teams, and may be subject to further escalation as described in the Escalation Guidelines.",
    verbatimEn: "All teams must be civil toward everyone and respectful of team and event equipment while at a FIRST Tech Challenge event.",
    refs: ["E102", "G202", "G205"]
  },
  {
    id: "G202",
    group: "game",
    subsection: "11.2 Hành vi & Tinh thần thi đấu (Conduct)",
    titleVi: "Tuân thủ Hợp đồng Liêm chính Thi đấu (CIC)",
    titleEn: "*Follow the Competition Integrity Contract (CIC).",
    evergreen: true,
    page: 100,
    severity: "red",
    importance: "critical",
    roles: ["drive", "event"],
    violation: "VERBAL WARNING. YELLOW hoặc RED CARD nếu tái phạm trong giải.",
    summary: "Đội phải tuân thủ luật và tinh thần CIC (Mục 1.5) trong mọi trận đấu — tuyệt đối cấm bán độ, cố tình bỏ RP để thao túng bảng xếp hạng hoặc khiêu khích đối thủ.",
    details: [
      "Các hành vi vi phạm gồm: (A) cố tình lách tinh thần luật, (B) cố tình thua trận / cố tình bỏ RP / đánh dưới sức để thao túng xếp hạng, (C) rủ đội khác đánh dưới sức hoặc bỏ RP, (D) rủ đội khác bỏ trận, (E) làm xao nhãng / khiêu khích đối thủ, (F) cản trở vận hành ARENA.",
      "Lưu ý: Vẫn ĐƯỢC PHÉP bàn chiến thuật hợp lệ trong liên minh (phân vai đặc thù để tối ưu thắng lợi cho liên minh)."
    ],
    orangeBox: "These rules are not intended to prevent an ALLIANCE, who intends to play the game and follow the rules, from planning and/or executing strategies in specific MATCHES in which teams play specific and potentially unconventional roles that contribute to their ALLIANCE.",
    verbatimEn: "When playing BIOBUZZ, teams must follow the rules and follow the Competition Integrity Contract (CIC) described in Section 1.5 during every MATCH.",
    refs: ["CIC", "G205", "G427"]
  },
  {
    id: "G203",
    group: "game",
    subsection: "11.2 Hành vi & Tinh thần thi đấu (Conduct)",
    titleVi: "Phải có mặt ở tất cả các trận Vòng loại của đội",
    titleEn: "*Show up to your MATCHES.",
    evergreen: true,
    page: 100,
    severity: "red",
    importance: "critical",
    roles: ["drive"],
    violation: "DISQUALIFIED (0 điểm & 0 RP) cho trận hiện tại.",
    summary: "Nếu Robot đã vượt qua kiểm tra ban đầu (inspection), ít nhất 1 thành viên DRIVE TEAM PHẢI có mặt tại ARENA tham gia mỗi trận Vòng loại được phân công.",
    details: [
      "Nếu Robot bị hỏng không thể ra sân: vẫn cử ít nhất 1 STUDENT DRIVE TEAM đứng ở ALLIANCE AREA và báo cho Lead Queuer — khi đó đội VẪN đủ điều kiện nhận điểm trận & RP của liên minh (Sec 10.3.4, tr. 85)!",
      "Nếu bỏ trống không có ai ra sân → bị DISQUALIFIED trận đó."
    ],
    orangeBox: "The team should inform the Lead Queuer if the team’s ROBOT is not able to participate. If there are extenuating circumstances, discuss with FIELD STAFF.",
    verbatimEn: "If a ROBOT has passed initial, complete inspection, at least 1 member of its DRIVE TEAM must report to the ARENA and participate in each of their assigned Qualification MATCHES.",
    refs: ["G301", "T601"]
  },
  {
    id: "G204",
    group: "game",
    subsection: "11.2 Hành vi & Tinh thần thi đấu (Conduct)",
    titleVi: "Cấm gài bẫy ép đối thủ phạm lỗi (Do not expect to gain by doing others harm)",
    titleEn: "*Do not expect to gain by doing others harm.",
    evergreen: true,
    page: 100,
    severity: "major",
    importance: "critical",
    roles: ["drive"],
    violation: "MAJOR FOUL (+20đ) mỗi lần. MAJOR FOUL + YELLOW CARD nếu REPEATED. Liên minh bị ép KHÔNG bị phạt.",
    summary: "Cấm các hành động cố ý nhằm ép liên minh đối thủ vi phạm luật. Nếu bị ép theo cách này, đối thủ KHÔNG bị phạt lỗi đó.",
    details: [
      "Ví dụ trực tiếp trong sách luật (Trang 101):",
      "• (A) Robot Đỏ cố tình húc vào Robot Xanh đang căn chỉnh chuẩn bị thả NECTAR vào FLOWER ở mốc còn 65 giây, làm NECTAR rơi vào FLOWER sớm (vi phạm G410).",
      "• (B) Robot Đỏ cố tình chạy xuyên qua LOADING ZONE của Xanh đúng lúc Drive Team Xanh đang thả NECTAR, làm bóng chạm Robot trước khi chạm TILE (vi phạm G427)."
    ],
    orangeBox: "This rule requires a deliberate act with limited or no opportunity for the team being acted on to avoid the penalty (e.g., ramming a robot at 65s left to trigger G410, or running through opponent LOADING ZONE to deflect incoming NECTAR triggering G427).",
    verbatimEn: "Actions clearly aimed at forcing the opponent ALLIANCE to violate a rule are not in the spirit of FIRST Tech Challenge and not allowed. Violations forced in this manner will not result in an assignment of a penalty or penalties, to the targeted ALLIANCE.",
    refs: ["G410", "G427"]
  },
  {
    id: "G205",
    group: "game",
    subsection: "11.2 Hành vi & Tinh thần thi đấu (Conduct)",
    titleVi: "Vi phạm đặc biệt nghiêm trọng hoặc cố tình 'đổi lỗi lấy điểm'",
    titleEn: "*Egregious or exceptional violations.",
    evergreen: true,
    page: 101,
    severity: "red",
    importance: "critical",
    roles: ["drive", "event"],
    violation: "YELLOW hoặc RED CARD (có thể báo FIRST HQ loại khỏi giải thưởng hoặc loại khỏi giải).",
    summary: "Head REFEREE có toàn quyền phạt Thẻ Vàng hoặc Thẻ Đỏ bất kỳ lúc nào cho hành vi nghiêm trọng, tái phạm nhiều lần, hoặc cố tình phạm lỗi vì thấy lợi ích lớn hơn tiền phạt.",
    details: [
      "CẢNH BÁO CỰC KỲ QUAN TRỌNG: Cố tình phạm luật vì thấy lợi điểm lớn hơn điểm phạt là hành vi nghiêm trọng (egregious).",
      "Cố tình chịu 1 Thẻ Vàng ở trận cuối trước khi xóa thẻ (như trận Vòng loại cuối hoặc trận nhánh thua Playoff) sẽ bị soi rất gắt và rất dễ bị nâng thẳng lên THẺ ĐỎ (RED CARD)!"
    ],
    orangeBox: "Head REFEREE may assign a YELLOW or RED CARD for a single instance or multiple instances of any rule violation. Any rule in this manual could escalate to a YELLOW or RED CARD.",
    verbatimEn: "Egregious behavior beyond what is listed in the rules or subsequent violations of any rule or procedure during the event is prohibited. Deliberately violating a rule because the benefit of the violation outweighs the penalty is not in the spirit of FIRST.",
    refs: ["G202", "T401"]
  },

  // --- 11.3 Pre-MATCH ---
  {
    id: "G301",
    group: "game",
    subsection: "11.3 Chuẩn bị trước trận (Pre-MATCH)",
    titleVi: "Không làm chậm giờ bắt đầu trận đấu",
    titleEn: "*Don’t delay MATCHES.",
    evergreen: true,
    page: 102,
    severity: "major",
    importance: "high",
    roles: ["drive", "code"],
    violation: "VERBAL WARNING. MAJOR FOUL cho trận sắp tới nếu tái phạm trong cùng giai đoạn giải (Playoff tính cho cả Liên minh). Nếu quá 2 phút không nỗ lực chuẩn bị → DISABLED.",
    summary: "DRIVE TEAM không được gây trì hoãn đáng kể việc bắt đầu trận khi đã quá giờ dự kiến VÀ đã có quyền vào ARENA, mà không ở trạng thái sẵn sàng hay nỗ lực nhanh chóng để sẵn sàng.",
    details: [
      "Giờ bắt đầu dự kiến: Vòng loại = giờ lịch hoặc ~3 phút sau trận trước trên cùng sân (tùy mốc nào muộn hơn). Playoff = giờ lịch hoặc 8 phút sau trận trước của một trong hai liên minh (tr. 102).",
      "Nếu có trận nối tiếp (back-to-back), đội được nghỉ tối thiểu theo T406 (5 phút Vòng loại / 8 phút Playoff).",
      "Những việc ĐƯỢC COI là nỗ lực thiện chí (không vi phạm): mang Robot tới sân, dán băng dính/dây rút sửa nhanh cho vừa 18 in., chờ DS khởi động, làm việc cùng FTA, thực hiện 'wiggle test' MOMENTARY để kiểm tra kết nối (không được lái đi hay đụng bóng ngoài 4 pre-load)."
    ],
    orangeBox: "Once a VERBAL WARNING/MAJOR FOUL is issued, the Head REFEREE starts a 2-minute timer. Performing a MOMENTARY 'wiggle test' without driving or interacting with non-preload SCORING ELEMENTS is a good faith effort.",
    verbatimEn: "DRIVE TEAM members may not cause significant delays to the start of their MATCH. Both conditions must be met: A. expected MATCH start time has passed, and B. DRIVE TEAM has access to the ARENA.",
    refs: ["G303", "T406", "C301"]
  },
  {
    id: "G302",
    group: "game",
    subsection: "11.3 Chuẩn bị trước trận (Pre-MATCH)",
    titleVi: "Giới hạn vật dụng mang ra sân đấu",
    titleEn: "*Limit what you bring to the FIELD.",
    evergreen: true,
    page: 103,
    severity: "yellow",
    importance: "medium",
    roles: ["drive"],
    violation: "Trận không bắt đầu đến khi khắc phục. VERBAL WARNING nếu phát hiện trong trận. YELLOW CARD nếu tái phạm trong giải.",
    summary: "Vật dụng mang ra sân ngoài ROBOT & OPERATOR CONSOLE phải gọn trong ALLIANCE AREA (hoặc đeo/cầm tay, hoặc hỗ trợ đặc biệt như ghế bước 1 bậc ≤ 12 in. / 30.5 cm có khóa cố định).",
    details: [
      "Dù gọn vẫn CẤM: (A) gây nguy hiểm / cản trở vận hành, (B) cao quá 6 ft. 6 in. (~198 cm) so với sàn TILE (trừ giơ thoáng qua hoặc mũ/đồ bảo hộ), (C) giao tiếp với bên ngoài ARENA (trừ thiết bị y tế), (D) che tầm nhìn trọng tài/khán giả, (E) gây nhiễu cảm biến đội khác (như bắt chước AprilTag hay chiếu đèn sáng / tia laser vào sân!).",
      "ĐƯỢC PHÉP mang thước/dụng cụ căn chỉnh Robot (alignment device) trước trận miễn không làm chậm giờ (G301) và phải lấy ra khỏi sân trước khi bắt đầu (G303.C)."
    ],
    orangeBox: "It is not a violation to bring an alignment device for pre-MATCH set-up. Examples of jamming include mimicking FIELD AprilTags and shining bright lighting or laser pointers onto the FIELD.",
    verbatimEn: "Items brought to the FIELD to be used for a MATCH, in addition to the ROBOT and OPERATOR CONSOLE, must fit in the team’s designated ALLIANCE AREA, be worn or held, or be an accommodation.",
    refs: ["G301", "G303", "R903"]
  },
  {
    id: "G303",
    group: "game",
    subsection: "11.3 Chuẩn bị trước trận (Pre-MATCH)",
    titleVi: "Robot trên sân phải ở trạng thái sẵn sàng & đã qua Inspection",
    titleEn: "*ROBOTS on the FIELD must come ready to play a MATCH.",
    evergreen: true,
    page: 104,
    severity: "red",
    importance: "critical",
    roles: ["drive", "build"],
    violation: "Chưa cho bắt đầu trận (hoặc DISABLED / yêu cầu re-inspect). RED CARD ngay lập tức nếu Robot chưa đạt G303.B (chưa pass inspection/re-inspection) mà vẫn thi đấu!",
    summary: "Trước khi bắt đầu trận, Robot phải thỏa 4 điều kiện: an toàn, đã qua Inspection/Re-inspection, là vật duy nhất của đội để lại trong sân, và gắn đúng màu bảng số đội (ROBOT SIGN).",
    details: [
      "(A) Không gây nguy hiểm cho người, sân hoặc Robot khác.",
      "(B) Đáp ứng đầy đủ Mục 3.3 MATCH Eligibility Rules (đã pass inspection/re-inspection).",
      "(C) Là vật dụng duy nhất của đội để lại trên sân (nhớ rút thước căn chỉnh, cờ-lê, giấy nhớ ra khỏi sân!).",
      "(D) Gắn ROBOT SIGNS đúng màu Liên minh (Đỏ hoặc Xanh) theo R402."
    ],
    orangeBox: "For assessment of many of the items listed above, the Head REFEREE is likely to consult with the LRI.",
    verbatimEn: "A ROBOT must meet all following MATCH-start requirements: A. does not pose a hazard, B. meets Section 3.3 inspection/re-inspection requirements, C. is the only team-provided item left in the FIELD, and D. has ROBOT SIGNS that indicate the correct ALLIANCE color (R402).",
    refs: ["I301", "I303", "R402"]
  },
  {
    id: "G304",
    group: "game",
    subsection: "11.3 Chuẩn bị trước trận (Pre-MATCH)",
    titleVi: "8 điều kiện BẮT BUỘC khi đặt vị trí Robot xuất phát (Setup Checklist)",
    titleEn: "*ROBOTS must be set up correctly on the FIELD.",
    evergreen: true,
    page: 104,
    severity: "major",
    importance: "critical",
    roles: ["drive", "code", "build"],
    violation: "Trận không bắt đầu đến khi đặt đúng; nếu không sửa nhanh được → DISABLED hoặc đưa Robot khỏi sân.",
    summary: "Robot khi đặt lên sân trước trận PHẢI thỏa đồng thời cả 8 điều kiện (A–H) về vùng sân, tiếp xúc thành, tránh FLOWER & LOADING ZONE, kích thước 18 in. và 4 POLLEN pre-load.",
    details: [
      "(A) Nằm HOÀN TOÀN bên phần sân của Liên minh mình: Cột A, B, C cho ĐỎ; Cột D, E, F cho XANH (không nhô quá thành sân!).",
      "(B) Không gắn, không móc/vướng hay treo vào bất kỳ bộ phận nào của sân.",
      "(C) PHẢI CHẠM vào thành sân (FIELD perimeter wall).",
      "(D) KHÔNG được chạm vào hoặc nằm trong vùng ghi điểm của FLOWER.",
      "(E) KHÔNG được nằm trong LOADING ZONE.",
      "(F) Nằm gọn trong STARTING CONFIGURATION (khối 18 × 18 × 18 in. theo R102 & R103).",
      "(G) PHẢI tiếp xúc với ĐÚNG 4 quả POLLEN pre-load (đặt trong/trên Robot hoặc nằm trên mặt TILE chạm vào Robot, và 4 quả này phải nằm hoàn toàn bên phần sân của Liên minh mình).",
      "(H) Đứng yên hoàn toàn (fully motionless) sau khi bấm INIT OpMode xong."
    ],
    orangeBox: "Each ROBOT must start contacting 4 pre-load POLLEN either located in or on the ROBOT, or on the TILES contacting the ROBOT. Pre-loaded SCORING ELEMENTS may extend outside the 18-inch cube (R102). No-show ROBOTS have their 4 POLLEN placed against the perimeter wall at center of LOADING ZONE.",
    verbatimEn: "A ROBOT must be positioned on the FIELD such that it meets all: A. fully contained on own ALLIANCE side (cols A,B,C red; D,E,F blue), B. not attached/entangled/suspended, C. touching FIELD perimeter wall, D. not contacting or in scoring volume of a FLOWER, E. not in LOADING ZONE, F. confined to STARTING CONFIGURATION (R102, R103), G. in contact with exactly 4 POLLEN pre-loads on own side, H. fully motionless after OpMode INIT.",
    refs: ["R102", "R103", "G305"]
  },
  {
    id: "G305",
    group: "game",
    subsection: "11.3 Chuẩn bị trước trận (Pre-MATCH)",
    titleVi: "Phải chọn OpMode, bật hẹn giờ 30s AUTO và bấm INIT",
    titleEn: "*Teams must select an OpMode.",
    evergreen: true,
    page: 105,
    severity: "major",
    importance: "high",
    roles: ["drive", "code"],
    violation: "Trận không bắt đầu đến khi khắc phục; DISABLED nếu Robot không thể INIT OpMode nhanh chóng.",
    summary: "Mọi đội PHẢI chọn 1 OpMode trên app DRIVER STATION và bấm nút INIT trước trận. Nếu là OpMode AUTO thì BẮT BUỘC bật bộ đếm 30 giây AUTO.",
    details: [
      "Kể cả khi đội KHÔNG định chạy AUTO, đội vẫn PHẢI chọn và bấm INIT một OpMode (có thể là TeleOp hoặc BasicOpMode mặc định) để FIELD STAFF nhận biết đội đã sẵn sàng.",
      "Mẹo trong hộp cam: dùng tính năng auto-loading để tự động chuyển sẵn sang OpMode TELEOP sau AUTO."
    ],
    orangeBox: "This rule requires all teams to select and INIT an OpMode, regardless of whether or not an AUTO OpMode is planned. FIELD STAFF use this as an indication that a team is ready.",
    verbatimEn: "An OpMode must be selected on the DRIVER STATION app and initialized by pressing the INIT button. If this OpMode is an AUTO OpMode, the 30 second AUTO timer must be enabled.",
    refs: ["G304", "G401", "G403"]
  },

  // --- 11.4.1 AUTO ---
  {
    id: "G401",
    group: "game",
    subsection: "11.4.1 Giai đoạn Tự hành (AUTO — 30 giây)",
    titleVi: "Không chạm Robot hoặc bảng điều khiển trong suốt 30s AUTO",
    titleEn: "*Don’t interact with a ROBOT during AUTO.",
    evergreen: true,
    page: 106,
    severity: "yellow",
    importance: "critical",
    roles: ["drive", "code"],
    violation: "VERBAL WARNING. MAJOR FOUL (+20đ) và YELLOW CARD mỗi trận nếu STRATEGIC.",
    summary: "Từ lúc bắt đầu đếm ngược vào trận cho đến hết 30s AUTO, DRIVE TEAM không được tương tác trực tiếp hay gián tiếp với ROBOT hoặc OPERATOR CONSOLE, trừ 3 ngoại lệ.",
    details: [
      "Chỉ được phép 3 ngoại lệ duy nhất:",
      "• (A) Bấm nút Start (▶) trong biên độ MOMENTARY (<3 giây) lúc bắt đầu trận.",
      "• (B) Bấm nút Stop (■) bất kỳ lúc nào theo quyết định của đội (vd: Robot chạy lỗi sắp đâm).",
      "• (C) Vì an toàn cá nhân hoặc an toàn cho OPERATOR CONSOLE."
    ],
    orangeBox: "Teams do not have to start an OpMode if they choose not to run an AUTO OpMode. The intent of G401.A is for teams to start AUTO on time, accounting for human variability.",
    verbatimEn: "As soon as the countdown to start the MATCH begins and until the end of AUTO, DRIVE TEAM members may not directly or indirectly interact with a ROBOT or an OPERATOR CONSOLE, except: A. press (▶) start within MOMENTARY margin of MATCH start, B. press (■) stop at team's discretion, or C. for safety.",
    refs: ["G305", "G403"]
  },
  {
    id: "G402",
    group: "game",
    subsection: "11.4.1 Giai đoạn Tự hành (AUTO — 30 giây)",
    titleVi: "[BIOBUZZ] Cấm cản trở phần Tự hành (AUTO) của đối thủ",
    titleEn: "No AUTO opponent interference.",
    evergreen: false,
    page: 106,
    severity: "major",
    importance: "critical",
    roles: ["drive", "code"],
    violation: "MAJOR FOUL (+20đ) mỗi trận. MAJOR FOUL (+20đ) và YELLOW CARD mỗi trận nếu STRATEGIC.",
    summary: "Trong 30 giây AUTO, đội KHÔNG được làm gián đoạn/cản trở AUTO của liên minh đối thủ. Mỗi liên minh có quyền ưu tiên trên nửa sân của mình.",
    details: [
      "Phân chia sân AUTO: Cột A, B, C là bên ĐỎ; Cột D, E, F là bên XANH.",
      "Ví dụ bị phạt: (A) CONTROL bóng nằm ở nửa sân đối thủ; (B) đâm chạm vào Robot đối thủ trên nửa sân của họ.",
      "Chạy sang nửa sân đối thủ trong AUTO là chiến thuật rất rủi ro và dễ bị coi là STRATEGIC!",
      "Ngoại lệ: bóng nảy sang nửa sân đối thủ sau khi va vào chi tiết sân hoặc Robot khác thường không bị phạt."
    ],
    orangeBox: "During AUTO, FIELD columns A, B, C constitute the red side, and columns D, E, F constitute the blue side. Navigating into the opposing ALLIANCE'S side during AUTO is a risky strategy that may be seen as STRATEGIC.",
    verbatimEn: "During AUTO, a team may not disrupt AUTO for the opposing ALLIANCE.",
    refs: ["G304"]
  },

  // --- 11.4.2 TELEOP ---
  {
    id: "G403",
    group: "game",
    subsection: "11.4.2 Chuyển tiếp & Kết thúc TELEOP",
    titleVi: "Robot PHẢI đứng yên không cấp nguồn trong 8 giây chuyển tiếp AUTO → TELEOP",
    titleEn: "*ROBOTS are motionless between AUTO and TELEOP.",
    evergreen: true,
    page: 107,
    severity: "yellow",
    importance: "critical",
    roles: ["drive", "code"],
    violation: "VERBAL WARNING. MAJOR FOUL (+20đ) và YELLOW CARD mỗi trận nếu STRATEGIC.",
    summary: "Trong suốt 8 giây chuyển tiếp giữa AUTO và TELEOP, KHÔNG cho phép bất kỳ chuyển động có cấp nguồn nào của Robot hoặc các cơ cấu (motor, servo).",
    details: [
      "Chuyển động do quán tính, trọng lực hoặc thả nguồn actuator KHÔNG bị tính là chuyển động có cấp nguồn.",
      "LƯU Ý LẬP TRÌNH CỰC QUAN TRỌNG: Đội ĐƯỢC bấm Stop AUTO / INIT / Start TELEOP trong 8 giây chuyển tiếp, NHƯNG nếu đoạn code INIT của bạn làm servo hay motor giật/nhúc nhích (twitch) → VI PHẠM G403! Nếu INIT có làm cơ cấu di chuyển, PHẢI đợi TELEOP bắt đầu ('3 Bells') mới bấm INIT!"
    ],
    orangeBox: "Teams may press buttons on their DRIVER STATION app to stop AUTO, initialize or start TELEOP during transition. If the INIT portion causes actuators to move or twitch in any way, wait until TELEOP begins before pressing INIT.",
    verbatimEn: "Any powered movement of the ROBOT or any of its MECHANISMS is not allowed during the transition period between AUTO and TELEOP.",
    refs: ["G305", "G401", "G404"]
  },
  {
    id: "G404",
    group: "game",
    subsection: "11.4.2 Chuyển tiếp & Kết thúc TELEOP",
    titleVi: "Robot PHẢI dừng mọi chuyển động có cấp nguồn khi hết trận (0:00)",
    titleEn: "*ROBOTS are motionless at the end of TELEOP.",
    evergreen: true,
    page: 107,
    severity: "yellow",
    importance: "high",
    roles: ["drive", "code"],
    violation: "VERBAL WARNING. MAJOR FOUL (+20đ) và YELLOW CARD mỗi trận nếu STRATEGIC.",
    summary: "Ngay khi hết TELEOP (0:00), Robot không được có bất kỳ chuyển động có cấp nguồn nào nữa cho đến khi Head REFEREE ra hiệu được thu Robot.",
    details: [
      "Thói quen tốt cho Driver: bấm nút Stop (■) trên DRIVER STATION và đặt tay cầm xuống rõ ràng ngay khi hết giờ.",
      "Quán tính / trọng lực / ngắt nguồn rơi xuống không bị tính lỗi."
    ],
    orangeBox: "DRIVE TEAMS should make it obvious that ROBOTS are no longer being controlled by pressing (■) stop or discontinuing operation and setting down their controllers.",
    verbatimEn: "ROBOTS must no longer have powered movement after the end of TELEOP until the Head REFEREE or their designee signals that teams may retrieve their ROBOTS.",
    refs: ["G403", "G413"]
  },

  // --- 11.4.3 SCORING ELEMENT ---
  {
    id: "G405",
    group: "game",
    subsection: "11.4.3 Luật Vật phẩm ghi điểm (SCORING ELEMENT)",
    titleVi: "Cấm cố tình đẩy/bắn vật phẩm ra ngoài sân",
    titleEn: "*Keep SCORING ELEMENTS In bounds.",
    evergreen: true,
    page: 107,
    severity: "major",
    importance: "high",
    roles: ["drive"],
    violation: "MAJOR FOUL (+20đ) cho MỖI SCORING ELEMENT.",
    summary: "Robot không được cố tình bắn hoặc đẩy văng SCORING ELEMENT ra ngoài sân (trực tiếp hoặc dội vào thành/chi tiết sân/Robot khác).",
    details: [
      "KHÔNG vi phạm nếu bóng bay ra ngoài sân trong lúc đang cố ghi điểm (ví dụ bắn trượt HIVE), do Robot khác chắn cú bắn, hoặc do va chạm Robot-với-Robot.",
      "Bóng bay ra ngoài sân: POLLEN sẽ được FIELD STAFF thả lại vào sân; NECTAR sẽ được trả về cho DRIVE TEAM của màu đó (Sec 10.8.2, tr. 97)."
    ],
    orangeBox: "SCORING ELEMENTS that leave the FIELD during scoring attempts, as the result of blocking a scoring attempt, or ROBOT-to-ROBOT interactions are not deliberate ejections.",
    verbatimEn: "A ROBOT may not deliberately eject a SCORING ELEMENT from the FIELD (either directly or by bouncing it off a FIELD element or another ROBOT).",
    refs: ["G427"]
  },
  {
    id: "G406",
    group: "game",
    subsection: "11.4.3 Luật Vật phẩm ghi điểm (SCORING ELEMENT)",
    titleVi: "Không làm hư hại hoặc bày bừa trên ARENA",
    titleEn: "*Do not damage or make a mess in the ARENA.",
    evergreen: true,
    page: 107,
    severity: "yellow",
    importance: "high",
    roles: ["drive", "build"],
    violation: "VERBAL WARNING. MAJOR FOUL (+20đ) & YELLOW CARD nếu STRATEGIC. DISABLED nếu trọng tài thấy nguy cơ tiếp tục gây hư hại.",
    summary: "Cả Robot và Drive Team không được làm hư hại hoặc làm bẩn/vương vãi rác trên ARENA, bao gồm mặt sân TILE, HIVE, FLOWER và các quả bóng.",
    details: [
      "Bóng bị trầy xước nhẹ do mài mòn thông thường là chấp nhận được, nhưng việc liên tục khoét rách, cắn vỡ mảnh nhựa hoặc vấy bẩn/đánh dấu bóng là VI PHẠM G406 và R201.",
      "Trọng tài có thể yêu cầu sửa lỗi (bo tròn cạnh sắc, tháo cơ cấu gây hỏng, re-inspect) trước khi thi đấu trận tiếp theo."
    ],
    orangeBox: "SCORING ELEMENTS are expected to undergo reasonable wear and tear. Routinely gouging, tearing off pieces, or marking SCORING ELEMENTS are violations of this rule and R201.",
    verbatimEn: "Neither a ROBOT nor a DRIVE TEAM member may make a mess or damage any part of the ARENA.",
    refs: ["R201", "G102"]
  },
  {
    id: "G407",
    group: "game",
    subsection: "11.4.3 Luật Vật phẩm ghi điểm (SCORING ELEMENT)",
    titleVi: "[BIOBUZZ] Giới hạn kiểm soát tối đa 4 vật phẩm cùng lúc (Possession Limit = 4)",
    titleEn: "No more than 4 at a time.",
    evergreen: false,
    page: 108,
    severity: "yellow",
    importance: "critical",
    roles: ["drive", "build", "code"],
    violation: "VERBAL WARNING. MAJOR FOUL (+20đ) và YELLOW CARD mỗi trận nếu STRATEGIC.",
    summary: "Robot KHÔNG được kiểm soát (CONTROL) đồng thời nhiều hơn 4 SCORING ELEMENTS (tính gộp cả POLLEN và NECTAR).",
    details: [
      "Nếu nhỡ hút vào quả thứ 5 trong tích tắc (MOMENTARY <3s) và nhả ngược ra ngay về vị trí cũ thì thường không bị xem là STRATEGIC.",
      "BẪY RẤT DỄ DÍNH LỖI: Lặp lại nhiều lần (REPEATED) việc giữ ≥ 5 bóng sẽ bị xem là STRATEGIC — KỂ CẢ KHI Robot có cơ cấu tự lọc 'giữ 4 quả nhả quả thừa'!",
      "Bị coi là STRATEGIC nếu: hút và chở ≥ 6 bóng chạy đi ghi điểm, hoặc nhiều lần giữ ≥ 5 bóng lâu hơn MOMENTARY.",
      "KHÔNG tính là CONTROL: vô tình ủi bóng trên đường chạy ('bulldozing'), bị bóng bay nảy vào người ('deflecting'), hoặc bóng đã bắn rời khỏi Robot ('LAUNCHED').",
      "Khuyên thiết kế: làm tấm chắn trên nóc Robot để bóng từ HIVE rơi không bị kẹt trên đầu Robot gây quá 4 bóng!"
    ],
    orangeBox: "REPEATED instances of a ROBOT CONTROLLING 5 or more SCORING ELEMENTS are likely to be perceived as STRATEGIC, even if the ROBOT has a 'keep 4 and discard the rest' sorting mechanism. Bulldozing, deflecting, or already LAUNCHED elements are NOT CONTROL.",
    verbatimEn: "A ROBOT may not simultaneously CONTROL more than 4 SCORING ELEMENTS.",
    refs: ["G408", "G409", "G411"]
  },
  {
    id: "G408",
    group: "game",
    subsection: "11.4.3 Luật Vật phẩm ghi điểm (SCORING ELEMENT)",
    titleVi: "[BIOBUZZ] Cấm kiểm soát (CONTROL) NECTAR của đối thủ",
    titleEn: "Don’t CONTROL opponent NECTAR.",
    evergreen: false,
    page: 109,
    severity: "yellow",
    importance: "critical",
    roles: ["drive", "build", "code"],
    violation: "VERBAL WARNING. YELLOW CARD mỗi trận nếu STRATEGIC.",
    summary: "Robot KHÔNG được kiểm soát (CONTROL) quả NECTAR mang màu của Liên minh đối thủ.",
    details: [
      "Chú ý: Lặp lại (REPEATED) việc hút/kiểm soát NECTAR đối thủ vẫn bị xem là STRATEGIC KỂ CẢ KHI Robot có cơ cấu phân loại màu tự động nhả bóng đối thủ ra!",
      "Đội lập trình & cơ khí nên thiết kế intake phân biệt kích thước/màu hoặc Driver phải tránh hút NECTAR khác màu.",
      "Lưu ý: Bóng đối thủ chỉ vô tình bị ủi nhẹ khi di chuyển (bulldozing) hoặc nảy vào người thì không phải CONTROL."
    ],
    orangeBox: "REPEATED instances of a ROBOT CONTROLLING an opponent’s NECTAR are likely to be perceived as STRATEGIC, even if the ROBOT has a sorting mechanism that automatically discards opponent NECTAR.",
    verbatimEn: "A ROBOT may not CONTROL the opponent’s NECTAR.",
    refs: ["G407", "G411"]
  },
  {
    id: "G409",
    group: "game",
    subsection: "11.4.3 Luật Vật phẩm ghi điểm (SCORING ELEMENT)",
    titleVi: "[BIOBUZZ] Cấm hứng trực tiếp bóng rơi ra từ HIVE bị lật",
    titleEn: "Don’t catch SCORING ELEMENTS.",
    evergreen: false,
    page: 109,
    severity: "yellow",
    importance: "critical",
    roles: ["drive", "build"],
    violation: "VERBAL WARNING. YELLOW CARD mỗi trận nếu STRATEGIC.",
    summary: "Robot KHÔNG được hứng (catch) hoặc làm chệch hướng (deflect) vật phẩm rơi ra từ một HIVE vừa bị TIP cho đến khi vật phẩm đó chạm vào thứ gì khác ngoài Robot đó (tức là phải chạm sàn TILE trước!).",
    details: [
      "Mục đích: POLLEN và NECTAR đổ ra từ HIVE lật phải rơi chạm sàn TILE trước khi bất kỳ Robot nào thu gom.",
      "Bị coi là STRATEGIC: (A) liên tục đậu chờ dưới gầm HIVE đợi lật để hứng bóng, (B) mở phễu rộng trên nóc Robot hứng bóng đang rơi, (C) liên tục đứng chắn làm bóng rơi nảy theo hướng có lợi trước khi chạm sàn.",
      "KHÔNG bị coi là STRATEGIC: tình cờ chạy ngang dưới HIVE bị 1–2 bóng rơi lên mặt phẳng Robot, hoặc Robot hỏng chết máy nằm yên dưới HIVE bị bóng rơi lên.",
      "Mẹo thiết kế: làm mái nghiêng/tấm chắn phía trên Robot để bóng không thể đọng lại trên nóc!"
    ],
    orangeBox: "The intent of this rule is for the POLLEN and NECTAR that spills out of a TIPPED HIVE to hit the TILE floor before it is collected by any ROBOT. Teams are encouraged to add guards so elements cannot get stuck on top of the ROBOT.",
    verbatimEn: "A ROBOT may not catch or deflect a SCORING ELEMENT released by a TIPPED HIVE unless and until that SCORING ELEMENT contacts anything else besides that ROBOT.",
    refs: ["G407", "G417"]
  },
  {
    id: "G410",
    group: "game",
    subsection: "11.4.3 Luật Vật phẩm ghi điểm (SCORING ELEMENT)",
    titleVi: "[BIOBUZZ] CHỈ được bỏ NECTAR vào FLOWER trong 60 giây cuối!",
    titleEn: "NECTAR only goes into FLOWERS with one minute left.",
    evergreen: false,
    page: 110,
    severity: "major",
    importance: "critical",
    roles: ["drive", "code"],
    violation: "MAJOR FOUL (+20đ) cho MỖI QUẢ NECTAR vi phạm! (Bóng vẫn tính điểm nhưng bị phạt +20đ cho đối thủ).",
    summary: "Robot KHÔNG được đưa NECTAR vào vùng ghi điểm của FLOWER trước khi đồng hồ trận đấu còn 60 giây cuối (mốc 1:00 — âm thanh 'Chime').",
    details: [
      "Căn cứ chính thức là ĐỒNG HỒ SÂN CHÍNH (primary FIELD timer display = 1:00), KHÔNG dựa hoàn toàn vào âm thanh (Sec 9.11, tr. 79).",
      "Nếu thả NECTAR vào FLOWER sớm hơn 1:00: quả NECTAR đó vẫn được chấm điểm (Sec 10.5.2, tr. 88), NHƯNG bị phạt ngay MAJOR FOUL (+20 điểm cho đối thủ) trên MỖI QUẢ!",
      "Lưu ý cẩn trọng giữa luật G410 và hộp cam trang 88: Câu chữ luật G410 quy định cụ thể cấm đưa NECTAR vào FLOWER trước mốc 1:00 (và Table 9-1 gọi mốc 1:00 là 'FLOWER Ownership Unlocked'); hộp cam trang 88 ghi tổng quát 'FLOWER scoring cannot begin until 1 minute remaining per G410'. Theo Mục 1.7.1 (tr. 18), lời luật có hiệu lực cao hơn hộp cam, nhưng đội nên rõ ràng, tránh tranh cãi khi đưa bóng vào FLOWER sát mốc 1:00."
    ],
    orangeBox: "The primary FIELD timer display is the cue to indicate when there is 60 seconds left in the MATCH. Teams are encouraged to make it obvious and unambiguous to REFEREES that they are not placing NECTAR into a FLOWER too early.",
    verbatimEn: "ROBOTS may not enter NECTAR into the FLOWER scoring volume until the last 60 seconds of the MATCH.",
    refs: ["G204", "G418", "G426"]
  },
  {
    id: "G411",
    group: "game",
    subsection: "11.4.3 Luật Vật phẩm ghi điểm (SCORING ELEMENT)",
    titleVi: "Cấm tích trữ / chặn đối thủ tiếp cận quá 8 vật phẩm",
    titleEn: "*Do not hoard SCORING ELEMENTS.",
    evergreen: true,
    page: 110,
    severity: "yellow",
    importance: "medium",
    roles: ["drive"],
    violation: "VERBAL WARNING. MAJOR FOUL (+20đ) và YELLOW CARD mỗi trận nếu STRATEGIC.",
    summary: "Một Liên minh KHÔNG được ngăn cản Liên minh đối thủ tiếp cận nhiều hơn 8 SCORING ELEMENTS.",
    details: [
      "Hoạt động tấn công bình thường (bóng đã ghi điểm trong FLOWER/HIVE hoặc bóng đang CONTROL hợp lệ trên Robot) KHÔNG phải là tích trữ.",
      "Gom quá 8 bóng vào một góc sân hoặc vào GARDEN rồi đứng chắn không cho đối thủ vào lấy sẽ bị phạt STRATEGIC!"
    ],
    orangeBox: "Corralling more than 8 relevant SCORING ELEMENTS into a limited portion of the FIELD including the GARDEN and preventing opposing ALLIANCE access is likely a STRATEGIC violation.",
    verbatimEn: "An ALLIANCE may not prevent the opposing ALLIANCE from accessing more than 8 SCORING ELEMENTS.",
    refs: ["G407", "G408"]
  },

  // --- 11.4.4 ROBOT ---
  {
    id: "G412",
    group: "game",
    subsection: "11.4.4 Kiểm soát Robot & Tương tác Sân (ROBOT)",
    titleVi: "Robot phải luôn trong tầm kiểm soát & an toàn",
    titleEn: "*ROBOTS must be under control.",
    evergreen: true,
    page: 110,
    severity: "red",
    importance: "high",
    roles: ["drive", "build", "code"],
    violation: "DISABLED + VERBAL WARNING. DISABLED + YELLOW CARD mỗi trận nếu tái phạm trong giải.",
    summary: "Robot không được gây nguy hiểm quá mức cho con người hoặc ARENA trong trận: không vung vẩy nguy hiểm, không làm đổ/hỏng thiết bị ngoài sân hay chạm người ngoài sân.",
    details: [
      "Vi phạm gồm: (A) Robot hoặc bóng đang CONTROL làm xáo trộn đồ ngoài sân hoặc chạm vào người ngoài sân (trọng tài, Drive Team), (B) vận hành nguy hiểm (tay đòn vung mạnh ra ngoài thành sân, đánh đổ bàn Driver Station, va màn hình đếm giờ).",
      "Lưu ý trang 111: Chạm nhẹ không gây rối/nguy hiểm vào bàn DS, sàn ngoài sân hay mặt ngoài thành sân KHÔNG bị phạt."
    ],
    orangeBox: "Examples of violations: wildly flailing outside the FIELD, knocking over a DRIVER STATION stand, moving/damaging the FIELD timer display, or contacting FIELD STAFF or DRIVE TEAM outside the FIELD.",
    verbatimEn: "A ROBOT must not pose an undue hazard to a human or an ARENA element during a MATCH: A. ROBOT or anything it CONTROLS disrupts anything outside the FIELD or contacts a human outside the FIELD, or B. ROBOT operation is dangerous.",
    refs: ["G413", "G425", "R202"]
  },
  {
    id: "G413",
    group: "game",
    subsection: "11.4.4 Kiểm soát Robot & Tương tác Sân (ROBOT)",
    titleVi: "Phải dừng Robot ngay lập tức khi trọng tài ra lệnh DISABLE",
    titleEn: "*ROBOTS must stop when instructed.",
    evergreen: true,
    page: 111,
    severity: "red",
    importance: "critical",
    roles: ["drive"],
    violation: "VERBAL WARNING. RED CARD nếu STRATEGIC.",
    summary: "Nếu trọng tài yêu cầu DISABLE Robot theo T402, thành viên DRIVE TEAM PHẢI bấm nút Stop (■) trên DRIVER STATION và đặt tay cầm xuống ngay.",
    details: [
      "Nếu trọng tài yêu cầu lái Robot ra vị trí trung lập trước khi tắt (T402), hãy chấp hành đúng rồi tắt ngay.",
      "Cố tình tiếp tục điều khiển sau khi có lệnh DISABLE → RED CARD (Truất quyền thi đấu)!"
    ],
    orangeBox: "Khi trọng tài tuyên bố DISABLE, tuyệt đối chấp hành ngay lập tức để đảm bảo an toàn và tránh RED CARD.",
    verbatimEn: "If a team is instructed to DISABLE their ROBOT by a REFEREE per T402, a DRIVE TEAM member must press the (■) stop button on the DRIVER STATION app and set down their controllers.",
    refs: ["T402", "G404"]
  },
  {
    id: "G414",
    group: "game",
    subsection: "11.4.4 Kiểm soát Robot & Tương tác Sân (ROBOT)",
    titleVi: "Robot phải luôn nhận diện được số đội và màu Liên minh",
    titleEn: "*ROBOTS must be identifiable.",
    evergreen: true,
    page: 111,
    severity: "yellow",
    importance: "medium",
    roles: ["build", "drive"],
    violation: "VERBAL WARNING. YELLOW CARD nếu STRATEGIC.",
    summary: "Số đội và màu Liên minh của Robot không được rơi mất hoặc bị che khuất khiến Head REFEREE không thể xác định được trong trận.",
    details: [
      "Cần gắn chắc chắn tối thiểu 2 bảng ROBOT SIGNS (R401–R403) ở vị trí dễ nhìn, không dễ bung khi va chạm.",
      "Nếu bị rơi bảng số, trọng tài có thể yêu cầu gia cố lại trước trận tiếp theo."
    ],
    orangeBox: "Teams are encouraged to robustly affix their ROBOT SIGNS in highly visible locations so they do not easily fall off or become obscured during normal gameplay.",
    verbatimEn: "A ROBOT’S team number and ALLIANCE color must not become indeterminate, as perceived by the Head REFEREE.",
    refs: ["R401", "R402", "R403"]
  },
  {
    id: "G415",
    group: "game",
    subsection: "11.4.4 Kiểm soát Robot & Tương tác Sân (ROBOT)",
    titleVi: "Cấm kẹp, bám, móc vướng hoặc treo người vào chi tiết sân",
    titleEn: "*Watch your ARENA interaction.",
    evergreen: true,
    page: 111,
    severity: "yellow",
    importance: "high",
    roles: ["drive", "build"],
    violation: "VERBAL WARNING. YELLOW CARD mỗi trận nếu STRATEGIC. DISABLED nếu trọng tài thấy nguy cơ hư sân.",
    summary: "Robot bị cấm thực hiện các hành vi sau với mọi phần tử ARENA (ngoại trừ SCORING ELEMENTS): (A) chụp lấy, (B) kẹp giữ, (C) gắn vào, (D) mắc kẹt/quấn vào, (E) treo người lên.",
    details: [
      "MẸO THIẾT KẾ HAY TỪ HỘP CAM: Robot có cản trước hình lõm (concave shape) ôm nhẹ một phần bên ngoài thân FLOWER để hỗ trợ căn chỉnh (alignment) thì KHÔNG vi phạm G415!"
    ],
    orangeBox: "ROBOTS with a concave shape that wraps partially around a FLOWER for purposes such as to aid in alignment would not be in violation of this rule.",
    verbatimEn: "A ROBOT is prohibited from the following interactions with an ARENA element, except for SCORING ELEMENTS: A. grabbing, B. grasping, C. attaching to, D. becoming entangled with, or E. suspending from.",
    refs: ["G417", "G418", "R204"]
  },
  {
    id: "G416",
    group: "game",
    subsection: "11.4.4 Kiểm soát Robot & Tương tác Sân (ROBOT)",
    titleVi: "[BIOBUZZ] Tuân thủ giới hạn mở rộng (18×24×29 in.) & không tách rời linh kiện trong trận",
    titleEn: "ROBOTS have construction limits.",
    evergreen: false,
    page: 111,
    severity: "major",
    importance: "critical",
    roles: ["build", "drive", "code"],
    violation: "VERBAL WARNING. MAJOR FOUL (+20đ) mỗi lần nếu STRATEGIC.",
    summary: "Trong trận đấu, Robot KHÔNG được vi phạm giới hạn chế tạo tại R105: (A) mở rộng vượt quá khối 18 in. × 24 in. × 29 in. cao, hoặc (B) cố tình tách rời linh kiện.",
    details: [
      "Sau khi trận bắt đầu, cơ cấu được phép vươn ra ngoài khối 18×18×18 in. ban đầu nhưng LUÔN phải nằm trong hộp 18 in. (45.70 cm) × 24 in. (61.0 cm) × 29 in. (73.65 cm) chiều cao tính từ mặt sàn TILE (R105.A).",
      "Giới hạn phải được chặn cứng bằng cơ khí (R105.B), không chỉ chặn bằng code!"
    ],
    orangeBox: "A ROBOT is allowed to have parts that move after the start of a MATCH that extend outside its STARTING CONFIGURATION, but these extensions must stay within the expansion limit and not deliberately detach COMPONENTS as described in R105.",
    verbatimEn: "ROBOTS may not violate the limits outlined in R105 during the MATCH: A. expand exceeding R105.A or R105.B, or B. deliberately detach parts per R105.C.",
    refs: ["R105", "R102"]
  },
  {
    id: "G417",
    group: "game",
    subsection: "11.4.4 Kiểm soát Robot & Tương tác Sân (ROBOT)",
    titleVi: "[BIOBUZZ] Cấm can thiệp vào chuyển động của cụm HIVE (chỉ được LAUNCH vào CELL hướng lên)",
    titleEn: "ROBOTS may not meddle with the HIVE Structure.",
    evergreen: false,
    page: 112,
    severity: "yellow",
    importance: "critical",
    roles: ["drive", "build"],
    violation: "VERBAL WARNING. MAJOR FOUL (+20đ) và YELLOW CARD mỗi trận nếu STRATEGIC.",
    summary: "Robot KHÔNG được tác động làm di chuyển hoặc cản trở chuyển động của HIVE theo bất kỳ cách nào KHÁC ngoài việc LAUNCH vật phẩm ghi điểm vào CELL đang hướng lên.",
    details: [
      "Hành vi bị coi là STRATEGIC:",
      "• (A/B) Húc tốc độ cao hoặc húc nhiều lần vào khung HIVE.",
      "• (C) Cố tình bắn bóng vào mặt đáy, mặt bên hoặc mặt trên ngoài của CELL.",
      "• (D) Cố tình bắn bóng cản HIVE đối thủ không cho lật (TIP).",
      "• (E) Chạm vào HIVE trực tiếp bằng Robot hoặc gián tiếp qua bóng đang giữ (CONTROL).",
      "• (F) Tái phạm sau khi đã bị nhắc nhở.",
      "KHÔNG bị coi là STRATEGIC: (G) vô tình va nhẹ khung HIVE lúc nhặt bóng; (H) đang cố bắn vào CELL hướng lên nhưng bị trượt trúng mặt bên/đáy/trên CELL."
    ],
    orangeBox: "HIVES are designed and intended to only have a TIP induced by LAUNCHING POLLEN and NECTAR into an upward-facing CELL. Any other interaction that causes, could cause, or impedes a TIP violates this rule.",
    verbatimEn: "ROBOTS may not manipulate the motion of the HIVE in any way other than by LAUNCHING SCORING ELEMENTS into an upward-facing CELL.",
    refs: ["G409", "G415"]
  },
  {
    id: "G418",
    group: "game",
    subsection: "11.4.4 Kiểm soát Robot & Tương tác Sân (ROBOT)",
    titleVi: "[BIOBUZZ] Luật tương tác FLOWER: chỉ thả từ ĐỈNH & chỉ rút POLLEN từ ĐÁY",
    titleEn: "ROBOTS may not meddle with FLOWERS.",
    evergreen: false,
    page: 112,
    severity: "yellow",
    importance: "critical",
    roles: ["drive", "build"],
    violation: "VERBAL WARNING. MAJOR FOUL (+20đ) và YELLOW CARD mỗi trận nếu STRATEGIC.",
    summary: "Robot CHỈ được (A) đưa POLLEN và NECTAR vào từ ĐỈNH (top) của FLOWER, và (B) rút POLLEN (TUYỆT ĐỐI KHÔNG rút NECTAR) từ ĐÁY (bottom) của FLOWER.",
    details: [
      "KHÔNG vi phạm: chạm vào FLOWER khi đang thả/lấy bóng hợp lệ; chạm vào bóng bên trong khi đang thả bóng mới; lỡ va vào FLOWER làm rơi bóng khi đang nhặt bóng trên sàn hoặc đang ghi bóng khác.",
      "Bị coi là STRATEGIC (dính MAJOR FOUL + YELLOW CARD):",
      "• (D) Kéo POLLEN chui qua khe hông giữa các ống FLOWER.",
      "• (E) Nắm FLOWER rồi lắc cho bóng rơi ra.",
      "• (F) Dùng cơ cấu ép/rút NECTAR chui qua vòng giữa ở đáy FLOWER.",
      "• (G) Cố tình đâm mạnh vào thành sân để rung rơi bóng khỏi FLOWER.",
      "• (H) Cố tình ép giữ quả NECTAR sát bên hông ống FLOWER để ăn gian tiêu chí 'một phần trong vùng ghi điểm'."
    ],
    orangeBox: "FLOWERS are designed to only allow POLLEN and NECTAR to enter through the top ring and only allow POLLEN (not NECTAR) to be removed from the bottom of the middle ring.",
    verbatimEn: "ROBOTS may not enter SCORING ELEMENTS into or remove SCORING ELEMENTS from a FLOWER except: A. only enter POLLEN and NECTAR into the top of a FLOWER, and B. only remove POLLEN from the bottom of a FLOWER.",
    refs: ["G410", "G415"]
  },

  // --- 11.4.5 Opponent Interaction ---
  {
    id: "G419",
    group: "game",
    subsection: "11.4.5 Va chạm đối thủ (Opponent Interaction)",
    titleVi: "Cấm làm hư hại hoặc vô hiệu hóa chức năng Robot đối thủ",
    titleEn: "*Do not damage an opponent ROBOT.",
    evergreen: true,
    page: 113,
    severity: "red",
    importance: "critical",
    roles: ["drive", "build"],
    violation: "VERBAL WARNING. MAJOR FOUL (+20đ) + YELLOW CARD mỗi lần nếu STRATEGIC. MAJOR FOUL + RED CARD nếu STRATEGIC và đối thủ KHÔNG THỂ LÁI ĐƯỢC (unable to drive).",
    summary: "Robot không được làm hư hại hoặc làm mất chức năng của Robot đối thủ. (Lưu ý: G419 và G420 loại trừ lẫn nhau — 1 pha va chạm chỉ nhận 1 mức phạt nặng nhất).",
    details: [
      "BIOBUZZ là game có tính tương tác và phòng thủ va chạm cao — đội PHẢI tự chế tạo Robot chắc chắn!",
      "Hư hỏng do chính đội kia để hở/không bảo vệ (công tắc nguồn hở, dây điện lộ thiên, cơ cấu intake quá mỏng manh) trong va chạm bình thường thường KHÔNG bị phạt đối thủ.",
      "Ví dụ bị phạt làm mất chức năng: đâm húc tốc độ cao liên tiếp (D), làm tuột dây bên trong khung đối thủ (E), làm tuột pin đối thủ (F), hoặc tắt công tắc nguồn đã được che chắn hợp lý của đối thủ (G).",
      "'Unable to drive': Driver không thể lái tới vị trí mong muốn trong thời gian hợp lý (vd: chỉ quay vòng tròn hoặc bò cực chậm)."
    ],
    orangeBox: "At the conclusion of the MATCH, the Head REFEREE may elect to visually inspect a ROBOT to confirm violations of this rule and remove the violation if damage cannot be verified.",
    verbatimEn: "A ROBOT may not damage or functionally impair an opponent ROBOT.",
    refs: ["G420", "G421", "R603"]
  },
  {
    id: "G420",
    group: "game",
    subsection: "11.4.5 Va chạm đối thủ (Opponent Interaction)",
    titleVi: "Cấm móc dính, lật ngửa hoặc cuốn vướng Robot đối thủ",
    titleEn: "*Do not tip or entangle.",
    evergreen: true,
    page: 114,
    severity: "red",
    importance: "critical",
    roles: ["drive", "build"],
    violation: "VERBAL WARNING. MAJOR FOUL + YELLOW CARD mỗi lần nếu STRATEGIC. MAJOR FOUL + RED CARD nếu STRATEGIC và kéo dài CONTINUOUS (>10s) HOẶC đối thủ không thể lái.",
    summary: "Robot không được gắn/móc vào, lật đổ (tip over) hoặc cuốn vướng (entangle) Robot đối thủ. (Loại trừ lẫn nhau với G419).",
    details: [
      "Bị coi là STRATEGIC: (C) dùng cơ cấu dạng nêm (wedge) để hất lật đối thủ, (D) đâm vào khung Robot đối thủ đang cố tự lật lại làm họ ngã tiếp, (E) đâm thêm vào Robot đối thủ đã bắt đầu nghiêng đổ dù có thể tránh.",
      "KHÔNG phải STRATEGIC: va chạm khung-với-khung đơn lẻ ngoài ý muốn làm đối thủ lật (do trọng tâm họ cao), hoặc vướng vào dây/intake hở không bảo vệ của đối thủ."
    ],
    orangeBox: "Tipping as an unintended consequence of normal ROBOT-to-ROBOT interaction, including single frame-to-frame hits, is not a STRATEGIC violation.",
    verbatimEn: "A ROBOT may not attach to, tip over, or entangle an opponent ROBOT.",
    refs: ["G419", "G421", "R202"]
  },
  {
    id: "G421",
    group: "game",
    subsection: "11.4.5 Va chạm đối thủ (Opponent Interaction)",
    titleVi: "Quy tắc đếm 3 giây khi ép góc (PINNING) — phạt dồn mỗi 3 giây!",
    titleEn: "*There is a 3-count on PINS.",
    evergreen: true,
    page: 115,
    severity: "major",
    importance: "critical",
    roles: ["drive"],
    violation: "MAJOR FOUL (+20đ) khi quá 3 giây, và CỘNG THÊM 1 MAJOR FOUL (+20đ) cho MỖI 3 giây tiếp theo chưa nhả ra! (Vd: ép 15 giây = 6 MAJOR FOULS = +120 điểm! — Table 10-6 tr. 95).",
    summary: "Robot không được ép (PIN — ngăn đối thủ di chuyển bằng tiếp xúc trực tiếp hoặc ép vào thành sân/vật thể sân) quá 3 giây.",
    details: [
      "Bộ đếm PIN chỉ KẾT THÚC (reset) khi đạt 1 trong 3 điều kiện:",
      "• (A) Hai Robot tách cách nhau ít nhất 2 ft. (~61 cm) trong hơn 3 giây, HOẶC",
      "• (B) Một trong hai Robot di chuyển cách vị trí bắt đầu PIN ít nhất 2 ft. trong hơn 3 giây, HOẶC",
      "• (C) Robot đang đi ép lại bị chính đối thủ ép ngược (gets PINNED).",
      "BẪY NHẢ GIẢ: Nếu bạn lùi ra 2 ft. nhưng quay lại ép ngay trước khi đủ 3 giây → bộ đếm chỉ TẠM DỪNG (pause) rồi ĐẾM TIẾP chứ KHÔNG reset! Driver phải lùi hẳn > 2 ft. (> 61 cm, khoảng hơn 1 ô TILE) và giữ đủ > 3 giây!"
    ],
    orangeBox: "Ví dụ Table 10-6 (Trang 95): Một Robot PIN liên tục 15 giây sẽ bị 1 MAJOR FOUL ban đầu + 5 MAJOR FOULS cộng thêm = 6 MAJOR FOULS (+120 điểm cho đối thủ)!",
    verbatimEn: "A ROBOT may not PIN an opponent’s ROBOT for more than 3 seconds. A PIN count ends once: A. ROBOTS separated by ≥2 ft. (~61 cm) for >3s, B. either ROBOT moved 2 ft. from PIN origin for >3s, or C. PINNING ROBOT gets PINNED.",
    refs: ["G419", "G420"]
  },

  // --- 11.4.6 Human ---
  {
    id: "G422",
    group: "game",
    subsection: "11.4.6 Luật con người & Drive Team (Human)",
    titleVi: "DRIVE TEAM phải đứng trong ALLIANCE AREA suốt trận",
    titleEn: "*DRIVE TEAM stays in the ALLIANCE AREA.",
    evergreen: true,
    page: 115,
    severity: "minor",
    importance: "high",
    roles: ["drive"],
    violation: "VERBAL WARNING. MINOR FOUL (+5đ) mỗi lần nếu STRATEGIC.",
    summary: "Khi trận đấu đã bắt đầu, các thành viên DRIVE TEAM không được rời khỏi ALLIANCE AREA được chỉ định của mình.",
    details: [
      "Được đứng ở bất kỳ đâu bên trong ALLIANCE AREA và được với lấy NECTAR của liên minh mình bay ra ngoài sân nếu vẫn đứng trong khu vực này.",
      "Hơi thò tay/người qua mặt phẳng vạch biên trong lúc thi đấu bình thường KHÔNG bị phạt; bước ra chỗ khác để nhìn góc tốt hơn sẽ bị phạt.",
      "Có ngoại lệ vì lý do an toàn."
    ],
    orangeBox: "DRIVE TEAMS may retrieve their own ALLIANCE'S NECTAR that has left the FIELD that they can reach while remaining in the ALLIANCE AREA. Exceptions granted for safety.",
    verbatimEn: "Once a MATCH starts, DRIVE TEAM members may not leave their designated ALLIANCE AREA.",
    refs: ["G101", "G425", "G427"]
  },
  {
    id: "G423",
    group: "game",
    subsection: "11.4.6 Luật con người & Drive Team (Human)",
    titleVi: "DRIVE COACH & đội khác TUYỆT ĐỐI không cầm tay cầm (gamepad)",
    titleEn: "*DRIVE COACHES and other teams: hands off the controls.",
    evergreen: true,
    page: 115,
    severity: "yellow",
    importance: "critical",
    roles: ["drive"],
    violation: "VERBAL WARNING. MAJOR FOUL (+20đ) và YELLOW CARD mỗi trận nếu STRATEGIC (phạt đội của thành viên vi phạm).",
    summary: "Khi trận đã bắt đầu, DRIVE COACH (có thể là mentor/người lớn) hoặc thành viên đội khác TUYỆT ĐỐI KHÔNG được cầm/sử dụng tay cầm (gamepads) của OPERATOR CONSOLE.",
    details: [
      "ĐIỀU RẤT HAY NHẦM — DRIVE COACH **ĐƯỢC PHÉP** hỗ trợ DRIVER 6 việc sau trên Driver Station (Hộp cam trang 116):",
      "• (A) Cầm giữ máy DRIVER STATION.",
      "• (B) Xử lý sự cố máy DRIVER STATION.",
      "• (C) Chọn OpMode trên app DRIVER STATION.",
      "• (D) Bấm nút INIT trên app DRIVER STATION.",
      "• (E) Bấm nút Start (▶) trên app DRIVER STATION.",
      "• (F) Bấm nút Stop (■) trên app DRIVER STATION."
    ],
    orangeBox: "DRIVE COACHES, if desired, MAY help DRIVERS by: holding or troubleshooting the DRIVER STATION device, selecting OpModes, and pressing INIT, (▶) start, or (■) stop on the DRIVER STATION app.",
    verbatimEn: "Once the MATCH starts, DRIVE COACHES or members of another team may not handle the gamepads of the OPERATOR CONSOLE.",
    refs: ["G424", "R901"]
  },
  {
    id: "G424",
    group: "game",
    subsection: "11.4.6 Luật con người & Drive Team (Human)",
    titleVi: "DRIVE COACH không được chạm vào SCORING ELEMENTS",
    titleEn: "*DRIVE COACHES, SCORING ELEMENTS are off limits.",
    evergreen: true,
    page: 116,
    severity: "minor",
    importance: "high",
    roles: ["drive"],
    violation: "VERBAL WARNING. MINOR FOUL (+5đ) mỗi lần nếu STRATEGIC.",
    summary: "DRIVE COACH không được phép chạm vào POLLEN hay NECTAR trong trận đấu (trừ lý do an toàn).",
    details: [
      "Việc thả NECTAR vào LOADING ZONE hoặc nhặt NECTAR rơi ra ngoài sân PHẢI do STUDENT (HUMAN PLAYER hoặc DRIVER đeo thẻ DRIVE TEAM) thực hiện, KHÔNG phải DRIVE COACH!"
    ],
    orangeBox: "Nhớ phân công rõ: chỉ học sinh đeo thẻ DRIVE TEAM mới được chạm NECTAR và thả bóng vào sân.",
    verbatimEn: "DRIVE COACHES may not contact SCORING ELEMENTS, except for safety purposes.",
    refs: ["G423", "G426", "G427"]
  },
  {
    id: "G425",
    group: "game",
    subsection: "11.4.6 Luật con người & Drive Team (Human)",
    titleVi: "DRIVE TEAM cẩn thận tầm tay — không chạm Robot, bóng đang trên sàn hay thành sân cản ghi điểm",
    titleEn: "*DRIVE TEAMS, watch your reach.",
    evergreen: true,
    page: 117,
    severity: "yellow",
    importance: "critical",
    roles: ["drive"],
    violation: "VERBAL WARNING. MAJOR FOUL (+20đ) và YELLOW CARD mỗi trận nếu STRATEGIC.",
    summary: "Khi trận đã bắt đầu, thành viên DRIVE TEAM không được trực tiếp HOẶC gián tiếp (qua tay cầm, dây cáp thõng xuống, quần áo!) chạm Robot, chạm bóng đang chạm Robot/TILE, cản ghi điểm hoặc chạm chi tiết sân.",
    details: [
      "Cấm 4 điều: (A) chạm Robot, (B) chạm SCORING ELEMENT đang chạm Robot hoặc mặt TILE, (C) phá rối việc ghi điểm (vd: cản Robot thả vào FLOWER, cố tình đập/rung thành sân làm rơi bóng khỏi FLOWER), (D) chạm phần tử FIELD.",
      "CỰC KỲ LƯU Ý: Với lỗi (A) và (B), hình phạt áp cho đội của thành viên DRIVE TEAM đó BẤT KỂ thành viên đó hay Robot là bên chủ động va chạm! Hãy quấn gọn dây tay cầm, không để dây thõng vào sân!",
      "Khi Human Player thả NECTAR (G427), tay KHÔNG được chạm vào quả bóng đang nằm trên mặt TILE!"
    ],
    orangeBox: "Hand-held controllers, hanging wires, clothing, and other objects can cause indirect contact violations. For G425.A & B, penalty applies to the DRIVE TEAM member's team regardless of whether human or ROBOT initiates contact.",
    verbatimEn: "Once a MATCH starts, a DRIVE TEAM member may not directly or indirectly: A. contact a ROBOT, B. contact a SCORING ELEMENT in contact with a ROBOT or TILE, C. disrupt SCORING ELEMENT scoring, or D. contact a FIELD element.",
    refs: ["G101", "G427", "G428"]
  },
  {
    id: "G426",
    group: "game",
    subsection: "11.4.6 Luật con người & Drive Team (Human)",
    titleVi: "[BIOBUZZ] Điều kiện mở khóa để Human Player đưa 5 NECTAR vào sân",
    titleEn: "Humans may not enter NECTAR onto the FIELD early.",
    evergreen: false,
    page: 117,
    severity: "minor",
    importance: "critical",
    roles: ["drive"],
    violation: "MINOR FOUL (+5đ) cho MỖI QUẢ NECTAR đưa vào sớm.",
    summary: "DRIVE TEAM chỉ được đưa 5 quả NECTAR xếp sẵn ở ALLIANCE AREA vào sân theo 2 mốc: (A) mỗi lần HIVE màu mình bị TIP được đưa thêm 1 NECTAR, HOẶC (B) khi còn ≤ 60 giây cuối được đưa toàn bộ NECTAR còn lại.",
    details: [
      "Đồng hồ sân chính (primary FIELD timer = 1:00) là căn cứ cho mốc 60 giây cuối.",
      "Không bắt buộc phải thả ngay lập tức khi HIVE vừa TIP — có thể giữ lại thả sau.",
      "NECTAR đã vào sân rồi nhưng bay văng ra ngoài sân thì ĐƯỢC PHÉP đưa lại vào sân BẤT CỨ LÚC NÀO theo G427 (không phải đợi TIP hay 1:00).",
      "Khuyên Human Player: để các quả NECTAR còn lại ở vị trí dễ nhìn để trọng tài dễ kiểm đếm, tránh hiểu nhầm thả sớm!"
    ],
    orangeBox: "NECTAR that leaves the FIELD may be re-entered at any time as described in G427. NECTAR does not have to be entered immediately when a HIVE TIP occurs.",
    verbatimEn: "DRIVE TEAM members may not enter NECTAR onto the FIELD except: A. for each time the HIVE of their corresponding ALLIANCE color is TIPPED, one additional NECTAR may be entered, or B. when 60 seconds or less remain, all remaining NECTAR can be entered — whichever comes first.",
    refs: ["G410", "G427", "G424"]
  },
  {
    id: "G427",
    group: "game",
    subsection: "11.4.6 Luật con người & Drive Team (Human)",
    titleVi: "[BIOBUZZ] Human Player CHỈ đưa NECTAR qua LOADING ZONE — phải chạm TILE trước!",
    titleEn: "Humans, only enter NECTAR via the LOADING ZONE.",
    evergreen: false,
    page: 118,
    severity: "minor",
    importance: "critical",
    roles: ["drive"],
    violation: "MINOR FOUL (+5đ) cho MỖI QUẢ NECTAR vi phạm.",
    summary: "NECTAR chỉ được đưa vào sân khi thỏa ĐỦ 3 điều kiện: (A) không dùng dụng cụ, (B) do DRIVE TEAM cùng màu thả (trừ Drive Coach theo G424), và (C) NECTAR phải chạm mặt TILE trong LOADING ZONE TRƯỚC KHI chạm Robot hoặc chi tiết sân.",
    details: [
      "TUYỆT ĐỐI CẤM thả bóng trực tiếp vào khay/phễu Robot đang chờ trong LOADING ZONE — bóng BẮT BUỘC phải chạm sàn TILE trong LOADING ZONE trước!",
      "TUYỆT ĐỐI CẤM người ném bóng thẳng vào HIVE hoặc FLOWER → vi phạm nghiêm trọng G202 (CIC)!",
      "Nếu nhặt được POLLEN hoặc NECTAR của ĐỐI THỦ văng ra ngoài sân: PHẢI đưa cho FIELD STAFF gần nhất thả lại, KHÔNG tự ý thả vào sân (Sec 10.8.2).",
      "Cẩn thận không chạm tay vào quả bóng đang chạm mặt TILE kẻo dính lỗi nặng hơn là G425!"
    ],
    orangeBox: "Humans scoring into a HIVE or FLOWER is never allowed and subject to G202 violations. Pass any exited POLLEN or opposing NECTAR to nearest FIELD STAFF. Avoid contacting a SCORING ELEMENT in contact with a TILE (G425).",
    verbatimEn: "NECTAR may not be introduced to the FIELD, except: A. without the use of a tool, B. by a DRIVE TEAM member of the corresponding color, and C. such that NECTAR contacts the TILE within the LOADING ZONE before contacting a ROBOT or a FIELD element.",
    refs: ["G202", "G204", "G424", "G425", "G426"]
  },
  {
    id: "G428",
    group: "game",
    subsection: "11.4.6 Luật con người & Drive Team (Human)",
    titleVi: "[BIOBUZZ] Con người không được lấy vật phẩm ra khỏi mặt sân",
    titleEn: "Humans, don’t remove SCORING ELEMENTS from the FIELD.",
    evergreen: false,
    page: 118,
    severity: "minor",
    importance: "medium",
    roles: ["drive"],
    violation: "MINOR FOUL (+5đ) cho MỖI SCORING ELEMENT.",
    summary: "Thành viên DRIVE TEAM không được phép thò tay lấy POLLEN hay NECTAR ra khỏi sân trong lúc trận đang diễn ra.",
    details: [
      "Một vật phẩm được tính là 'đang trên sân (on the FIELD)' nếu nó đang chạm mặt TILE, hoặc nằm trong/trên Robot, chi tiết sân hoặc vật phẩm ghi điểm khác."
    ],
    orangeBox: "A SCORING ELEMENT is considered on the FIELD if it is contacting a TILE, or in and/or on a ROBOT, FIELD element, or SCORING ELEMENT.",
    verbatimEn: "DRIVE TEAM members may not remove SCORING ELEMENTS from the FIELD.",
    refs: ["G425", "G427"]
  }
];
