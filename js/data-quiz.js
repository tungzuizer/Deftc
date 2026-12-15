// ============================================================================
// NGÂN HÀNG CÂU HỎI KIỂM TRA (70 CÂU), FLASHCARD, GIÁO TRÌNH & CHECKLIST
// 100% ĐỐI CHIẾU TRỰC TIẾP VỚI BIOBUZZ™ COMPETITION MANUAL TU13 — KHÔNG BỊA LUẬT
// ============================================================================

window.FTC_QUIZ_BANK = [
  // ======================== SCORING & GAMEPLAY (BIOBUZZ) ========================
  {
    id: "Q01",
    topic: "scoring",
    difficulty: "Cơ bản",
    question: "Trong một trận đấu BIOBUZZ 2026–2027, cấu trúc thời gian chính xác của trận đấu là gì?",
    options: [
      "30 giây AUTO → 8 giây chuyển tiếp → 2 phút TELEOP",
      "30 giây AUTO → 5 giây chuyển tiếp → 2 phút TELEOP",
      "20 giây AUTO → 10 giây chuyển tiếp → 2 phút 30 giây TELEOP",
      "30 giây AUTO → chuyển ngay sang 2 phút TELEOP không có thời gian nghỉ"
    ],
    answer: 0,
    ruleId: "G403",
    refLabel: "Section 10.4 (tr. 85) & Table 9-1 (tr. 79)",
    explanation: "Mỗi trận đấu BIOBUZZ gồm 30 giây AUTO (2:30 → 2:00), 8 giây chuyển tiếp AUTO-to-TELEOP (0:08 → 0:01) và 2 phút TELEOP (2:00 → 0:00)."
  },
  {
    id: "Q02",
    topic: "scoring",
    difficulty: "Cơ bản",
    question: "Tổng số vật phẩm ghi điểm (SCORING ELEMENTS) được sử dụng trong một trận BIOBUZZ tiêu chuẩn là bao nhiêu?",
    options: [
      "40 POLLEN vàng, 8 NECTAR đỏ và 8 NECTAR xanh (tổng 56 quả)",
      "32 POLLEN vàng, 10 NECTAR đỏ và 10 NECTAR xanh (tổng 52 quả)",
      "48 POLLEN vàng, 6 NECTAR đỏ và 6 NECTAR xanh (tổng 60 quả)",
      "40 POLLEN vàng, 5 NECTAR đỏ và 5 NECTAR xanh (tổng 50 quả)"
    ],
    answer: 0,
    ruleId: "G407",
    refLabel: "Section 9.8 (tr. 74) & Section 10.3.1 (tr. 83–84)",
    explanation: "Theo Mục 9.8 (tr. 74): Có 40 POLLEN vàng (~2.8 in.), 8 NECTAR đỏ và 8 NECTAR xanh (~3.6 in.). Trong đó 8 NECTAR mỗi màu chia thành 3 quả trên CELL hướng lên + 5 quả ở ALLIANCE AREA."
  },
  {
    id: "Q03",
    topic: "scoring",
    difficulty: "Cơ bản",
    question: "Mỗi lần làm lật HIVE (HIVE TIP) hợp lệ mang lại bao nhiêu điểm MATCH trong AUTO và TELEOP?",
    options: [
      "20 điểm trong AUTO và 20 điểm trong TELEOP",
      "30 điểm trong AUTO và 20 điểm trong TELEOP",
      "15 điểm trong AUTO và 15 điểm trong TELEOP",
      "20 điểm trong AUTO và 10 điểm trong TELEOP"
    ],
    answer: 0,
    ruleId: "G417",
    refLabel: "Section 10.5.5 Table 10-2 (tr. 91)",
    explanation: "Theo Table 10-2 (tr. 91), mỗi HIVE TIP mang lại 20 điểm ở cả AUTO và TELEOP. Lưu ý: HIVE TIP hoàn tất trước khi TELEOP bắt đầu (kể cả trong 8 giây chuyển tiếp) vẫn được tính vào điểm AUTO (Sec 10.5.B, tr. 86)!"
  },
  {
    id: "Q04",
    topic: "scoring",
    difficulty: "Thực chiến",
    question: "Để giành được 1 SWARM RP tại giải khu vực/vòng loại (Regional Championships & All Other Events), tổng điểm LEAVE + PARK của Liên minh phải đạt tối thiểu bao nhiêu điểm?",
    options: [
      "16 điểm (ví dụ: 2 Robot đều LEAVE 6đ + 2 Robot đều TELEOP PARK 10đ = 16đ)",
      "10 điểm (chỉ cần 2 Robot TELEOP PARK là đủ)",
      "20 điểm (cả 2 Robot phải PARK ở cả AUTO và TELEOP)",
      "13 điểm (1 Robot AUTO PARK + 1 Robot LEAVE + 1 Robot TELEOP PARK)"
    ],
    answer: 0,
    ruleId: "G304",
    refLabel: "Table 10-2 & Table 10-3 (tr. 91)",
    explanation: "Theo Table 10-3 (tr. 91): Ngưỡng SWARM RP là ≥ 16 điểm gộp LEAVE (3đ/Robot) + AUTO PARK (5đ/Robot) + TELEOP PARK (5đ/Robot). Ngưỡng POLLINATOR 1 RP là ≥ 4 TIPS và POLLINATOR 2 RP là ≥ 7 TIPS."
  },
  {
    id: "Q05",
    topic: "scoring",
    difficulty: "Thực chiến",
    question: "Cuối trận, trong 1 FLOWER (tất cả đều nằm trong vùng ghi điểm giữa vòng trên và vòng giữa) có từ dưới lên trên: [NECTAR Xanh, POLLEN, POLLEN, POLLEN, NECTAR Đỏ]. Ai ghi được bao nhiêu điểm từ FLOWER này?",
    options: [
      "Liên minh Xanh: 5 điểm (Bottom NECTAR Bonus). Liên minh Đỏ: 10 điểm (sở hữu FLOWER, 2đ × 5 quả gồm cả NECTAR Xanh!)",
      "Liên minh Xanh: 5 + 2 = 7 điểm. Liên minh Đỏ: 8 điểm (chỉ tính POLLEN và NECTAR Đỏ)",
      "Cả hai liên minh chia đôi: mỗi bên 5 điểm",
      "Liên minh Đỏ ăn trọn 15 điểm (cả Bottom Bonus lẫn 5 quả)"
    ],
    answer: 0,
    ruleId: "G410",
    refLabel: "Section 10.5.2 (tr. 88–89) & Table 10-2 (tr. 91)",
    explanation: "Cực kỳ chính xác theo Mục 10.5.2 (tr. 88): Liên minh có NECTAR dưới cùng (Xanh) nhận Bottom NECTAR Bonus = 5 điểm. Liên minh có NECTAR trên cùng (Đỏ) SỞ HỮU FLOWER và nhận 2 điểm cho MỌI POLLEN và NECTAR nằm trong vùng ghi điểm FLOWER đó (5 quả × 2đ = 10đ), bất kể liên minh nào đã thả!"
  },
  {
    id: "Q06",
    topic: "scoring",
    difficulty: "Thực chiến",
    question: "Nếu một FLOWER cuối trận CHỈ có duy nhất 1 quả NECTAR Đỏ (cùng 3 quả POLLEN) nằm trong vùng ghi điểm, Liên minh Đỏ ghi được bao nhiêu điểm từ FLOWER đó?",
    options: [
      "13 điểm (5 điểm Bottom NECTAR Bonus + 4 quả × 2 điểm = 8 điểm)",
      "8 điểm (chỉ được tính điểm sở hữu, không tính Bottom Bonus)",
      "5 điểm (chỉ được tính Bottom Bonus)",
      "11 điểm (5 điểm Bottom Bonus + 3 POLLEN × 2 điểm)"
    ],
    answer: 0,
    ruleId: "G410",
    refLabel: "Section 10.5.2 & Figure 10-5 B/D (tr. 88–89)",
    explanation: "Xem Hình 10-5 trường hợp B và D (tr. 89): Khi chỉ có 1 quả NECTAR hợp lệ trong FLOWER, quả đó đồng thời là 'TOP & BOTTOM'! Do đó Liên minh Đỏ nhận cả 5 điểm Bottom Bonus lẫn 2 điểm cho cả 4 vật phẩm (1 NECTAR + 3 POLLEN) = 5 + 8 = 13 điểm."
  },
  {
    id: "Q07",
    topic: "scoring",
    difficulty: "Thực chiến",
    question: "Phát biểu nào ĐÚNG về khu vực GARDEN (ô A1 của Đỏ và F6 của Xanh)?",
    options: [
      "GARDEN KHÔNG phải vùng bảo vệ; cả 2 liên minh đều được vào lấy bóng ra, và cuối trận mọi POLLEN hay NECTAR (bất kể màu) trong GARDEN tính 1 điểm cho màu GARDEN đó.",
      "GARDEN là vùng bảo vệ tuyệt đối; Robot đối thủ chạy vào lấy bóng sẽ bị MAJOR FOUL.",
      "Chỉ POLLEN vàng mới ghi điểm trong GARDEN; NECTAR không ghi điểm ở GARDEN.",
      "NECTAR màu Xanh nằm trong GARDEN Đỏ cuối trận sẽ cộng 1 điểm cho Liên minh Xanh."
    ],
    answer: 0,
    ruleId: "G411",
    refLabel: "Section 10.5.3 (tr. 89) & Table 10-2 (tr. 91)",
    explanation: "Theo Mục 10.5.3 (tr. 89): GARDEN không phải vùng bảo vệ, cả hai bên đều có thể lấy bóng ra trong trận. Cuối TELEOP, bất kỳ POLLEN hay NECTAR nào (thuộc bên nào cũng được) nằm ít nhất 1 phần trong GARDEN đều cộng 1 điểm cho Liên minh mang màu GARDEN đó."
  },
  {
    id: "Q08",
    topic: "scoring",
    difficulty: "Cơ bản",
    question: "Để nhận điểm LEAVE (3 điểm) khi kết thúc AUTO, Robot cần đáp ứng điều kiện gì?",
    options: [
      "Di chuyển sao cho không còn chạm vào thành sân (perimeter wall) nữa.",
      "Đi qua hoàn toàn vạch giữa sân sang phía đối thủ.",
      "Di chuyển ra khỏi hoàn toàn ô TILE xuất phát.",
      "Phải đỗ vào trong LOADING ZONE."
    ],
    answer: 0,
    ruleId: "G304",
    refLabel: "Section 10.5.4 LEAVE (tr. 90)",
    explanation: "Theo Mục 10.5.4 (tr. 90): LEAVE chỉ yêu cầu Robot di chuyển sao cho KHÔNG còn tiếp xúc với thành sân (perimeter wall) vào lúc kết thúc AUTO! (Còn PARK yêu cầu ít nhất 1 phần Robot nằm trong LOADING ZONE)."
  },
  {
    id: "Q09",
    topic: "scoring",
    difficulty: "Khó / Bẫy luật",
    question: "Điều kiện kỹ thuật nào xác định một HIVE đã được tính là TIPPED (lật thành công)?",
    options: [
      "HIVE chuyển sang trạng thái ổn định còn lại (CELL chúc xuống thành CELL hướng lên) VÀ bộ giảm chấn (damper) trước đó chưa chạm khung bắt đầu chạm vào khung.",
      "Chỉ cần HIVE nghiêng quá góc ngang 0° rồi lắc lại là đã tính 1 TIP.",
      "Đủ đúng 4 quả bóng rơi vào CELL là tự động tính 1 TIP bất kể HIVE có lật hay không.",
      "Phải đợi tất cả bóng rơi hết xuống sàn thì mới tính 1 TIP."
    ],
    answer: 0,
    ruleId: "G417",
    refLabel: "Section 10.5.1 & Figure 10-3 (tr. 87)",
    explanation: "Theo Mục 10.5.1 (tr. 87): HIVE được tính TIPPED khi (A) xoay từ trạng thái ổn định này sang trạng thái ổn định kia VÀ (B) bộ giảm chấn (damper) phía kia bắt đầu chạm khung. Hộp cam nhắc: bắn vào CELL đang chúc xuống lúc HIVE đang lật có thể cản đà lật làm mất TIP!"
  },
  {
    id: "Q10",
    topic: "scoring",
    difficulty: "Thực chiến",
    question: "Tại thời điểm đồng hồ trận đấu phát âm thanh 'Chime' không đồng khớp với màn hình đồng hồ sân (visual FIELD timer), nguồn nào có giá trị pháp lý chính thức?",
    options: [
      "Đồng hồ hiển thị trên sân (visual FIELD timers) là nguồn thẩm quyền chính thức.",
      "Âm thanh 'Chime' luôn là tín hiệu chính thức.",
      "Cái nào xảy ra sớm hơn được tính là chính thức.",
      "Trận đấu bắt buộc phải dừng và đấu lại do ARENA FAULT."
    ],
    answer: 0,
    ruleId: "G410",
    refLabel: "Section 9.11 (tr. 79), G410 (tr. 110) & T201 (tr. 148)",
    explanation: "Mục 9.11 (tr. 79) nêu rõ: Âm thanh chỉ là tiện ích hỗ trợ; nếu có sai lệch giữa âm thanh và đồng hồ hiển thị trên sân, đồng hồ hiển thị (visual FIELD timers) là thẩm quyền chính thức. Độ trễ âm thanh cũng KHÔNG phải ARENA FAULT (tr. 148)."
  },

  // ======================== DRIVE TEAM & IN-MATCH RULES ========================
  {
    id: "Q11",
    topic: "drive",
    difficulty: "Cơ bản",
    question: "Cơ cấu tối đa của một DRIVE TEAM trong một trận đấu FTC gồm bao nhiêu người và quy định độ tuổi thế nào?",
    options: [
      "Tối đa 4 người cùng đội: tối đa 1 DRIVE COACH (có thể là người lớn) + tối đa 3 STUDENT (DRIVER và HUMAN PLAYER).",
      "Tối đa 3 người cùng đội: 2 DRIVER và 1 DRIVE COACH.",
      "Tối đa 4 người, trong đó tối đa 2 người lớn (Coach và Human Player).",
      "Tối đa 5 người, được mượn Driver giỏi hơn của đội đồng minh ở vòng Playoff."
    ],
    answer: 0,
    ruleId: "G423",
    refLabel: "Section 10.2 & Table 10-1 (tr. 81–82)",
    explanation: "Theo Table 10-1 (tr. 82): Tối đa 4 người từ cùng 1 đội, chỉ tối đa 1 người không phải STUDENT (là DRIVE COACH). DRIVER và HUMAN PLAYER tối đa tổng 3 người và đều phải là STUDENT. Cấm mượn/'nhận nuôi' Driver của đội đồng minh để lấy lợi thế chiến thuật ở Playoff (tr. 82)!"
  },
  {
    id: "Q12",
    topic: "drive",
    difficulty: "Thực chiến",
    question: "Khi đặt Robot lên sân trước trận đấu (G304), lựa chọn nào dưới đây VI PHẠM luật Pre-MATCH?",
    options: [
      "Đặt Robot bên phần sân đội mình, chạm thành sân, nhưng một góc bánh xe nằm đè vào vạch LOADING ZONE.",
      "Đặt Robot chạm thành sân ở cột A (bên Đỏ), không chạm FLOWER, không vào LOADING ZONE, tiếp xúc 4 quả POLLEN pre-load nằm trên mặt TILE sát Robot.",
      "4 quả POLLEN pre-load đặt trên phễu hơi nhô ra ngoài khung 18 × 18 × 18 in. của Robot.",
      "Chọn 1 OpMode TELEOP và bấm INIT dù đội không chạy AUTO."
    ],
    answer: 0,
    ruleId: "G304",
    refLabel: "Rule G304 (tr. 104–105), R102 (tr. 122), G305 (tr. 105)",
    explanation: "Theo G304.E (tr. 104): Robot xuất phát KHÔNG được nằm trong LOADING ZONE (vốn bao gồm cả vạch băng dính!). Còn 4 POLLEN pre-load ĐƯỢC nhô ngoài hộp 18 in. (R102 tr. 122) và ĐƯỢC đặt trên sàn chạm Robot (G304); chọn & INIT TELEOP khi không chạy AUTO là đúng theo G305!"
  },
  {
    id: "Q13",
    topic: "drive",
    difficulty: "Khó / Bẫy luật",
    question: "Trong 8 giây chuyển tiếp giữa AUTO và TELEOP, Driver bấm nút INIT cho OpMode TELEOP và các servo cánh tay lập tức giật về vị trí khởi tạo. Tình huống này thế nào?",
    options: [
      "VI PHẠM G403 (chuyển động có cấp nguồn trong giai đoạn chuyển tiếp)! Nếu code INIT làm servo/motor nhúc nhích, đội PHẢI đợi TELEOP bắt đầu mới được bấm INIT.",
      "Hoàn toàn hợp lệ vì luật cho phép bấm INIT trong 8 giây chuyển tiếp.",
      "Chỉ bị phạt nếu bánh xe khung gầm di chuyển, còn servo nhúc nhích thì không sao.",
      "Tự động bị RED CARD ngay lập tức."
    ],
    answer: 0,
    ruleId: "G403",
    refLabel: "Rule G403 & Orange Box (tr. 107)",
    explanation: "Hộp cam G403 (tr. 107) cảnh báo đích danh trường hợp này: Đội được bấm Stop/INIT/Start trên app DS trong 8 giây chuyển tiếp, NHƯNG nếu phần INIT khiến cơ cấu (motor/servo) di chuyển hoặc giật (twitch) thì vi phạm G403 — phải chờ TELEOP bắt đầu mới bấm INIT!"
  },
  {
    id: "Q14",
    topic: "drive",
    difficulty: "Thực chiến",
    question: "Ở phút 1:05 còn lại của trận đấu (tức là TRƯỚC mốc 1:00), Robot của bạn bỏ 2 quả NECTAR vào vùng ghi điểm của một FLOWER. Trọng tài sẽ xử lý ra sao?",
    options: [
      "Phạt 2 MAJOR FOULS (+40 điểm cho đối thủ — mỗi quả NECTAR 1 MAJOR FOUL theo G410), nhưng 2 quả NECTAR đó vẫn được tính điểm nếu giữ nguyên đến cuối trận.",
      "Chỉ nhắc nhở bằng lời (VERBAL WARNING) vì chỉ sớm 5 giây.",
      "Phạt 2 MINOR FOULS (+10 điểm cho đối thủ) và trọng tài nhặt 2 quả NECTAR ra khỏi FLOWER.",
      "Không bị phạt vì chỉ cần sau AUTO là được bỏ NECTAR vào FLOWER."
    ],
    answer: 0,
    ruleId: "G410",
    refLabel: "Rule G410 (tr. 110) & Section 10.5.2 Orange Box (tr. 88)",
    explanation: "G410 (tr. 110): Robot KHÔNG được đưa NECTAR vào vùng ghi điểm FLOWER cho đến 60 giây cuối (mốc 1:00 trên đồng hồ sân). Mức phạt cứng là MAJOR FOUL (+20đ) cho MỖI QUẢ NECTAR (không có bước Verbal Warning!). Theo tr. 88, thành tích ghi sớm vẫn được chấm nhưng chịu án phạt."
  },
  {
    id: "Q15",
    topic: "drive",
    difficulty: "Khó / Bẫy luật",
    question: "Robot của bạn thiết kế hệ thống intake cực nhanh tích hợp cơ chế 'hút bao nhiêu cũng được rồi tự động nhả quả thứ 5 ra ngoài trong 1 giây'. Nếu Robot lặp lại hành động này nhiều lần trong trận thì có hợp lệ không?",
    options: [
      "KHÔNG! Việc lặp lại (REPEATED) hành vi CONTROL từ 5 bóng trở lên nhiều khả năng bị coi là STRATEGIC vi phạm G407 (MAJOR FOUL + YELLOW CARD), KỂ CẢ KHI có cơ cấu tự lọc 'giữ 4 nhả thừa'!",
      "Hợp lệ hoàn toàn vì mỗi lần chỉ giữ quả thứ 5 dưới 3 giây (MOMENTARY).",
      "Hợp lệ miễn là quả thứ 5 không phải NECTAR.",
      "Chỉ bị MINOR FOUL (+5 điểm) cho quả thứ 5."
    ],
    answer: 0,
    ruleId: "G407",
    refLabel: "Rule G407 Orange Box (tr. 108)",
    explanation: "Sách luật ghi rõ từng chữ trong Hộp cam G407 (tr. 108): 'REPEATED instances of a ROBOT CONTROLLING 5 or more SCORING ELEMENTS are likely to be perceived as STRATEGIC, even if the ROBOT has a keep 4 and discard the rest sorting mechanism.' (Tương tự với G408 về NECTAR đối thủ!)."
  },
  {
    id: "Q16",
    topic: "drive",
    difficulty: "Thực chiến",
    question: "Trong trận, HIVE của Liên minh Đỏ vừa TIP lần đầu tiên lúc đồng hồ còn 1:35. Khi nào Human Player của Đỏ được đưa quả NECTAR đầu tiên (trong 5 quả ở ALLIANCE AREA) vào sân, và bằng cách nào?",
    options: [
      "Được đưa 1 NECTAR ngay (hoặc giữ lại đưa sau) bằng tay không (không dùng dụng cụ), sao cho bóng chạm mặt TILE trong LOADING ZONE trước khi chạm Robot hoặc chi tiết sân.",
      "Phải thả trực tiếp thẳng từ tay vào phễu của Robot đang đậu trong LOADING ZONE.",
      "Phải đợi đến đúng mốc 1:00 mới được thả bất kỳ quả NECTAR nào.",
      "DRIVE COACH cầm thả qua hàng rào vào ô GARDEN Đỏ."
    ],
    answer: 0,
    ruleId: "G427",
    refLabel: "Rules G426 (tr. 117), G427 (tr. 118) & G424 (tr. 116)",
    explanation: "Mỗi lần HIVE màu mình TIP được mở khóa 1 NECTAR (G426.A), không bắt buộc thả ngay lập tức. Khi thả (G427): không dùng dụng cụ, do STUDENT Drive Team cùng màu thả (không phải Drive Coach — G424), và bóng PHẢI chạm mặt TILE trong LOADING ZONE trước khi chạm Robot hay chi tiết sân!"
  },
  {
    id: "Q17",
    topic: "drive",
    difficulty: "Thực chiến",
    question: "Một quả NECTAR của Liên minh Đỏ (đã ở trong sân) bị bắn văng ra ngoài sân lúc đồng hồ còn 1:40 (HIVE chưa TIP lần nào). Human Player Đỏ xử lý thế nào?",
    options: [
      "Có thể đưa quả NECTAR Đỏ đó trở lại sân BẤT KỲ LÚC NÀO qua LOADING ZONE (chạm TILE trước) theo G427 — không cần đợi HIVE TIP hay mốc 1:00.",
      "Không được đưa lại vào sân cho đến khi HIVE TIP hoặc còn 60 giây cuối.",
      "Phải đưa quả NECTAR đó cho FIELD STAFF, Human Player không được tự thả.",
      "Quả NECTAR đó bị loại khỏi trận đấu vĩnh viễn."
    ],
    answer: 0,
    ruleId: "G426",
    refLabel: "Sec 10.8.2 (tr. 97), G426 Orange Box (tr. 117), G427 (tr. 118)",
    explanation: "Hộp cam G426 (tr. 117) nêu rõ: 'NECTAR that leaves the FIELD may be re-entered at any time as described in G427.' Còn nếu nhặt phải POLLEN hoặc NECTAR của ĐỐI THỦ văng ra ngoài thì mới phải đưa cho FIELD STAFF gần nhất (G427 tr. 118)!"
  },
  {
    id: "Q18",
    topic: "drive",
    difficulty: "Thực chiến",
    question: "Trong trận đấu đang diễn ra, DRIVE COACH (là người lớn / mentor) ĐƯỢC PHÉP làm việc nào sau đây?",
    options: [
      "Cầm máy DRIVER STATION, xử lý sự cố DS, chọn OpMode và bấm INIT / Start (▶) / Stop (■) trên app DRIVER STATION.",
      "Cầm tay cầm gamepad phụ điều khiển cơ cấu bắn bóng khi Driver chính đang lái.",
      "Nhặt quả NECTAR của đội mình đưa cho Human Player thả vào sân.",
      "Cầm máy DS và đồng thời thả NECTAR vào LOADING ZONE."
    ],
    answer: 0,
    ruleId: "G423",
    refLabel: "Rule G423 Orange Box (tr. 116) & Rule G424 (tr. 116)",
    explanation: "Rất nhiều người hay nhầm! DRIVE COACH bị cấm tuyệt đối cầm tay cầm gamepad (G423) và cấm chạm SCORING ELEMENTS (G424), NHƯNG hộp cam G423 (tr. 116) liệt kê rõ 6 việc DRIVE COACH ĐƯỢC PHÉP làm: cầm/sửa máy DS, chọn OpMode, và bấm INIT / Start (▶) / Stop (■) trên app DS!"
  },
  {
    id: "Q19",
    topic: "drive",
    difficulty: "Khó / Bẫy luật",
    question: "Robot Đỏ chủ động lái vào góc thành sân ở khu vực Alliance Area Đỏ, vô tình để đuôi Robot đập trúng dây cáp tay cầm đang thõng qua thành sân của chính Driver Đỏ. Lỗi này tính sao?",
    options: [
      "Liên minh Đỏ vi phạm G425 (Drive Team gián tiếp chạm Robot) — lỗi áp cho đội của thành viên Drive Team đó BẤT KỂ người hay Robot là bên chủ động va chạm!",
      "Không bị phạt vì Robot tự đâm vào dây chứ Drive Team không cố tình chạm Robot.",
      "Chỉ bị phạt nếu là dây của đội đối thủ.",
      "Vi phạm G422 (rời khỏi Alliance Area)."
    ],
    answer: 0,
    ruleId: "G425",
    refLabel: "Rule G425 & Orange Box (tr. 117)",
    explanation: "Hộp cam G425 (tr. 117): Tay cầm, dây cáp thõng xuống, quần áo đều tính là tiếp xúc gián tiếp! Và với G425.A/B, lỗi áp cho đội của thành viên DRIVE TEAM đó bất kể người hay Robot chủ động chạm. Phải buộc gọn dây tay cầm!"
  },
  {
    id: "Q20",
    topic: "drive",
    difficulty: "Thực chiến",
    question: "Robot của bạn chạy vào dưới gầm HIVE và dừng chờ sẵn nhiều lần mỗi khi đồng minh sắp bắn lật HIVE để bóng đổ thẳng vào phễu trên nóc Robot mà không chạm sàn. Điều này vi phạm luật nào?",
    options: [
      "Vi phạm G409 (Don't catch SCORING ELEMENTS) — có tính STRATEGIC nên bị YELLOW CARD mỗi trận!",
      "Hợp lệ vì bóng rơi ra từ HIVE là bóng tự do.",
      "Chỉ vi phạm nếu Robot hứng nhiều hơn 4 quả cùng lúc (G407).",
      "Vi phạm G417 (meddling with HIVE)."
    ],
    answer: 0,
    ruleId: "G409",
    refLabel: "Rule G409 & Orange Box (tr. 109)",
    explanation: "G409 (tr. 109): Cấm hứng hoặc làm chệch hướng bóng đổ ra từ HIVE bị TIP cho đến khi bóng chạm thứ khác ngoài Robot (tức phải chạm sàn TILE trước!). Dừng lặp lại dưới HIVE chờ hứng là ví dụ A về lỗi STRATEGIC → YELLOW CARD."
  },
  {
    id: "Q21",
    topic: "drive",
    difficulty: "Thực chiến",
    question: "Hành động nào sau đây với FLOWER là HỢP LỆ theo G418 và G415?",
    options: [
      "Robot có cản trước hình lõm (concave) ôm nhẹ bên ngoài thân FLOWER để căn chỉnh, thả POLLEN/NECTAR từ ĐỈNH (đúng giờ) và rút POLLEN từ ĐÁY.",
      "Dùng tay kẹp rút quả NECTAR của đối thủ ra khỏi cửa đáy FLOWER.",
      "Thò thanh gạt qua khe hở giữa 4 ống dọc bên hông FLOWER để khều POLLEN ra.",
      "Đâm tốc độ cao vào thành sân cạnh FLOWER để rung cho bóng văng ra ngoài."
    ],
    answer: 0,
    ruleId: "G418",
    refLabel: "Rule G418 (tr. 112–113) & Rule G415 Orange Box (tr. 111)",
    explanation: "Theo G415 (tr. 111), cản trước hình lõm ôm nhẹ thân FLOWER để căn chỉnh là HỢP LỆ. Theo G418 (tr. 112–113), chỉ được thả POLLEN/NECTAR từ ĐỈNH và chỉ rút POLLEN (không rút NECTAR) từ ĐÁY; mọi trò kéo ngang hông, lắc FLOWER, ép NECTAR qua vòng giữa hoặc húc tường làm rơi bóng đều là STRATEGIC (MAJOR FOUL + YELLOW CARD)!"
  },
  {
    id: "Q22",
    topic: "drive",
    difficulty: "Thực chiến",
    question: "Nếu Robot đội bạn bị hỏng nặng không thể ra sân ở trận Vòng loại thứ 4 (đã pass Inspection trước đó), đội cần làm gì để KHÔNG bị DISQUALIFIED (0 điểm & 0 RP) theo G203?",
    options: [
      "Báo Lead Queuer và vẫn cử ít nhất 1 thành viên STUDENT của DRIVE TEAM ra đứng ở ALLIANCE AREA trong trận đó.",
      "Ở lại Pit sửa Robot, không cần ai ra sân vì đã báo lỗi hỏng.",
      "Nhờ đội đồng minh cử người đứng thay trong ALLIANCE AREA.",
      "Không có cách nào, Robot không ra sân chắc chắn bị 0 điểm và 0 RP."
    ],
    answer: 0,
    ruleId: "G203",
    refLabel: "Rule G203 (tr. 100) & Section 10.3.4 (tr. 85)",
    explanation: "Mục 10.3.4 (tr. 85) & G203 (tr. 100): Một đội có Robot đã qua Inspection nhưng bị DISABLED hoặc vắng mặt VẪN được hưởng trọn điểm trận và RP của Liên minh miễn là có ÍT NHẤT 1 STUDENT DRIVE TEAM có mặt trong ALLIANCE AREA!"
  },

  // ======================== PENALTIES, FOULS & CARDS ========================
  {
    id: "Q23",
    topic: "fouls",
    difficulty: "Khó / Bẫy luật",
    question: "Robot Xanh ép (PIN) Robot Đỏ vào thành sân liên tục trong suốt 15 giây mà không nhả ra. Tổng số lỗi phạt dành cho Liên minh Xanh theo G421 là bao nhiêu?",
    options: [
      "6 MAJOR FOULS (+120 điểm cho Liên minh Đỏ)!",
      "1 MAJOR FOUL (+20 điểm cho Liên minh Đỏ).",
      "5 MAJOR FOULS (+100 điểm cho Liên minh Đỏ).",
      "1 MINOR FOUL mỗi 3 giây = 5 MINOR FOULS (+25 điểm)."
    ],
    answer: 0,
    ruleId: "G421",
    refLabel: "Rule G421 (tr. 115) & Table 10-6 (tr. 95)",
    explanation: "Ví dụ chính xác trong Table 10-6 (tr. 95)! Khi hết 3 giây đầu (vi phạm xảy ra) tính 1 MAJOR FOUL, sau đó cứ mỗi 3 giây tiếp theo chưa khắc phục cộng thêm 1 MAJOR FOUL: 1 + (15/3) = 6 MAJOR FOULS = +120 điểm cho đối thủ!"
  },
  {
    id: "Q24",
    topic: "fouls",
    difficulty: "Khó / Bẫy luật",
    question: "Khi đang PIN đối thủ (G421), Robot của bạn lùi ra cách đối thủ 2.5 ft. (~76 cm) trong 2 giây rồi lại lao vào ép tiếp. Bộ đếm PIN hoạt động thế nào?",
    options: [
      "Bộ đếm chỉ TẠM DỪNG (pause) trong 2 giây rồi ĐẾM TIẾP (không reset!), vì muốn kết thúc PIN count phải tách cách ≥ 2 ft. trong HƠN 3 giây!",
      "Bộ đếm reset về 0 ngay lập tức vì đã lùi quá 2 ft.",
      "Không tính lỗi vì đối thủ chưa bị ép quá 3 giây liên tục.",
      "Tự động dính thêm 1 YELLOW CARD."
    ],
    answer: 0,
    ruleId: "G421",
    refLabel: "Rule G421.A & G421.B (tr. 115)",
    explanation: "G421 (tr. 115) quy định rất chặt: PIN count chỉ KẾT THÚC khi tách nhau ≥ 2 ft. (~61 cm) trong HƠN 3 giây (hoặc 1 trong 2 Robot di chuyển ≥ 2 ft. khỏi điểm bắt đầu PIN trong HƠN 3 giây, hoặc bên ép bị ép ngược). Nếu quay lại trong vòng ≤ 3 giây thì bộ đếm chạy nối tiếp!"
  },
  {
    id: "Q25",
    topic: "fouls",
    difficulty: "Thực chiến",
    question: "Ở mốc còn 65 giây, Robot Xanh đang căn chỉnh chuẩn bị thả NECTAR vào FLOWER đúng lúc 1:00. Robot Đỏ cố tình lao tới đâm mạnh vào Robot Xanh làm quả NECTAR rơi vào FLOWER sớm (vi phạm G410). Trọng tài xử lý thế nào?",
    options: [
      "Liên minh Đỏ bị phạt MAJOR FOUL (+20đ) theo G204 (và thêm YELLOW CARD nếu lặp lại). Liên minh Xanh KHÔNG bị phạt lỗi G410!",
      "Liên minh Xanh vẫn bị phạt MAJOR FOUL theo G410 vì NECTAR đã vào FLOWER sớm.",
      "Cả hai liên minh cùng bị 1 MAJOR FOUL.",
      "Trận đấu bị dừng và đấu lại (Replay)."
    ],
    answer: 0,
    ruleId: "G204",
    refLabel: "Rule G204 Example A (tr. 100–101)",
    explanation: "Đây là Ví dụ A in trực tiếp trong hộp cam G204 (tr. 101)! Cố tình ép đối thủ phạm luật bị phạt MAJOR FOUL (kèm YELLOW CARD nếu REPEATED), và đội bị ép KHÔNG chịu bất kỳ hình phạt nào."
  },
  {
    id: "Q26",
    topic: "fouls",
    difficulty: "Thực chiến",
    question: "Robot A thuộc Liên minh Đỏ nhận Thẻ Đỏ (DISQUALIFIED) trong một trận Vòng loại (Qualification MATCH). Đồng minh của họ là Robot B chịu ảnh hưởng gì?",
    options: [
      "Robot A nhận 0 điểm MATCH & 0 RP; đồng minh Robot B KHÔNG bị ảnh hưởng gì (vẫn nhận trọn điểm & RP của Liên minh Đỏ)!",
      "Cả Liên minh Đỏ (cả Robot A và B) đều nhận 0 điểm & 0 RP.",
      "Robot B mất toàn bộ RP nhưng giữ điểm MATCH.",
      "Robot B cũng tự động nhận 1 Thẻ Vàng sang trận sau."
    ],
    answer: 0,
    ruleId: "T601",
    refLabel: "Rule T601 (tr. 155) & Sec 13.7 (tr. 156)",
    explanation: "Khác biệt sống còn giữa Vòng loại và Playoff! Theo T601 (tr. 155), ở Vòng loại, DQ chỉ áp lên ĐÚNG đội bị phạt (đồng minh không bị ảnh hưởng). Nhưng ở Playoff (Sec 10.6.3 & 13.7, tr. 95 & 156), Thẻ Vàng, Thẻ Đỏ và DQ áp cho CẢ LIÊN MINH!"
  },
  {
    id: "Q27",
    topic: "fouls",
    difficulty: "Khó / Bẫy luật",
    question: "Trong Vòng Playoff, Đội 1 của Liên minh Xanh bị 1 Thẻ Vàng ở Trận 1, sau đó Đội 2 của CÙNG Liên minh Xanh bị 1 Thẻ Vàng ở Trận 4. Điều gì xảy ra?",
    options: [
      "Cả Liên minh Xanh cộng dồn thành 2 Thẻ Vàng → tự động chuyển thành THẺ ĐỎ (DISQUALIFIED) cho toàn Liên minh ở Trận 4 (0 điểm và thua Trận 4)!",
      "Không bị Thẻ Đỏ vì mỗi đội mới nhận 1 Thẻ Vàng riêng lẻ.",
      "Thẻ Vàng tự động xóa sau mỗi vòng Playoff nên không cộng dồn.",
      "Chỉ Đội 2 bị loại khỏi Trận 4, Đội 1 vẫn giữ điểm của mình."
    ],
    answer: 0,
    ruleId: "G205",
    refLabel: "Section 10.6.1 & 10.6.3 (tr. 93–95)",
    explanation: "Mục 10.6.3 (tr. 95): Trong Playoff, Thẻ Vàng và Thẻ Đỏ gán cho CẢ LIÊN MINH chứ không phải riêng từng đội. Liên minh nhận đủ 2 Thẻ Vàng (dù từ 2 đội khác nhau) sẽ nhận ngay Thẻ Đỏ và bị DISQUALIFIED cả Liên minh ở trận đó!"
  },
  {
    id: "Q28",
    topic: "fouls",
    difficulty: "Thực chiến",
    question: "Trong một pha va chạm bình thường trên sân, Robot Xanh va vào công tắc nguồn (Main Power Switch) lắp trơ trụi không che chắn ở mặt ngoài khung Robot Đỏ làm Robot Đỏ tắt nguồn ngừng chạy. Trọng tài thường xử lý thế nào?",
    options: [
      "Khả năng cao KHÔNG phạt Robot Xanh, vì hư hại/mất chức năng của công tắc nguồn, dây điện hở hay intake mỏng manh không được che chắn trong gameplay bình thường thường không tính là vi phạm G419.",
      "Phạt ngay Robot Xanh MAJOR FOUL + RED CARD vì làm Robot Đỏ không lái được.",
      "Cho dừng trận để đội Đỏ bật lại công tắc rồi đấu lại.",
      "Phạt Robot Xanh MINOR FOUL."
    ],
    answer: 0,
    ruleId: "G419",
    refLabel: "Rule G419 Orange Box (tr. 113–114) & R603 (tr. 136)",
    explanation: "Hộp cam G419 (tr. 113) nói rõ: hỏng/tắt công tắc nguồn HỞ không bảo vệ trong gameplay bình thường không bị tính lỗi G419! Ngược lại, nếu đội Đỏ đã che chắn công tắc nguồn hợp lý mà đối thủ vẫn cố tình thọc vào tắt thì mới là lỗi làm mất chức năng dẫn tới RED CARD (Ví dụ G, tr. 114). Bài học thiết kế: PHẢI bọc bảo vệ Main Power Switch!"
  },
  {
    id: "Q29",
    topic: "fouls",
    difficulty: "Thực chiến",
    question: "Nếu một đội nhận 1 Thẻ Vàng ở trận Vòng loại thứ 3 khi họ đang đánh với tư cách SURROGATE (có dấu * trên lịch), Thẻ Vàng đó được áp vào đâu?",
    options: [
      "Vẫn có hiệu lực: thẻ áp vào trận Vòng loại TRƯỚC ĐÓ của đội và đội mang theo Thẻ Vàng sang tất cả các trận Vòng loại sau đó!",
      "Không có hiệu lực vì trận SURROGATE không tính vào bảng xếp hạng.",
      "Chỉ lưu lại làm cảnh cáo bằng lời.",
      "Chuyển sang áp ở vòng Playoff."
    ],
    answer: 0,
    ruleId: "T601",
    refLabel: "Table 10-5 (tr. 94) & Section 13.6.2 (tr. 154)",
    explanation: "Table 10-5 (tr. 94) & Sec 13.6.2 (tr. 154): Tuy kết quả thắng/thua/điểm của trận SURROGATE không tính vào xếp hạng, nhưng YELLOW và RED CARD trong trận SURROGATE vẫn có hiệu lực đầy đủ và được ghi vào trận Vòng loại trước đó của đội!"
  },
  {
    id: "Q30",
    topic: "fouls",
    difficulty: "Thực chiến",
    question: "Ở trận Vòng loại cuối cùng (ngay trước khi toàn bộ Thẻ Vàng được xóa để sang Playoff), một đội cố tình vi phạm một điều luật có khung phạt 'YELLOW CARD' vì nghĩ 'thẻ sắp xóa rồi không sao'. Điều gì dễ xảy ra theo G205?",
    options: [
      "Bị Head REFEREE xem xét rất gắt và RẤT CÓ KHẢ NĂNG bị nâng thẳng lên THẺ ĐỎ (RED CARD — 0 điểm & 0 RP) theo G205!",
      "Đội đó thông minh và chỉ bị đúng 1 Thẻ Vàng không ảnh hưởng gì.",
      "Không bị phạt gì thêm ngoài khung hình phạt ghi ở điều luật gốc.",
      "Thẻ Vàng đó sẽ bị giữ luôn sang vòng Playoff."
    ],
    answer: 0,
    ruleId: "G205",
    refLabel: "Rule G205 (tr. 101)",
    explanation: "G205 (tr. 101) chỉ đích danh chiêu trò này: 'Violating a rule that only results in a YELLOW CARD in an ALLIANCE'S potential last MATCH prior to cards clearing... will be under increased scrutiny and will likely result in a RED CARD!'"
  },

  // ======================== ROBOT CONSTRUCTION & INSPECTION ========================
  {
    id: "Q31",
    topic: "robot",
    difficulty: "Cơ bản",
    question: "Giới hạn kích thước xuất phát (R102) và giới hạn mở rộng tối đa trong trận (R105) của Robot BIOBUZZ 2026–2027 là bao nhiêu?",
    options: [
      "Xuất phát: 18 × 18 × 18 in. · Mở rộng tối đa: 18 × 24 × 29 in. cao (chiều 29 in. luôn là chiều cao thẳng đứng).",
      "Xuất phát: 18 × 18 × 18 in. · Mở rộng không giới hạn chiều cao.",
      "Xuất phát: 18 × 18 × 18 in. · Mở rộng tối đa: 20 × 42 in. nằm ngang, không giới hạn chiều cao.",
      "Xuất phát: 16 × 16 × 16 in. · Mở rộng tối đa: 24 × 24 × 36 in."
    ],
    answer: 0,
    ruleId: "R105",
    refLabel: "Rule R102 (tr. 122) & Rule R105 (tr. 123–125)",
    explanation: "R102: Khối xuất phát 18 × 18 × 18 in. (45.70 cm). R105.A: Mở rộng tối đa trong BIOBUZZ là 18 in. (45.70 cm) × 24 in. (61.0 cm) × 29 in. (73.65 cm) CAO — chiều 29 in. LUÔN là chiều thẳng đứng tính từ mặt sân TILE!"
  },
  {
    id: "Q32",
    topic: "robot",
    difficulty: "Khó / Bẫy luật",
    question: "Cơ cấu thanh trượt của Robot bạn có thể kéo dài cơ khí tới 32 inch chiều cao, nhưng đội lập trình đã viết code giới hạn encoder dừng cứng ở 28.5 inch. Robot có qua được Inspection không?",
    options: [
      "KHÔNG ĐẠT! Luật R105.B yêu cầu Robot PHẢI bị giới hạn VẬT LÝ / CƠ KHÍ nằm trong 18 × 24 × 29 in. KHÔNG dựa vào phần mềm!",
      "ĐẠT, miễn là chứng minh được code luôn dừng dưới 29 inch.",
      "ĐẠT nếu gắn thêm cảm biến giới hạn hành trình (limit switch) nối về Control Hub.",
      "ĐẠT miễn không kéo quá 29 inch trong trận."
    ],
    answer: 0,
    ruleId: "R105",
    refLabel: "Rule R105.B & Figure 12-3 (tr. 123–124)",
    explanation: "Hình 12-3 & Hộp cam R105 (tr. 124) nhấn mạnh: 'A ROBOT that can mechanically exceed the sizing limit would be in violation even if the ROBOT has software limiting the position of the extension during the MATCH.' Phải lắp chốt chặn cơ khí (hard stop)!"
  },
  {
    id: "Q33",
    topic: "robot",
    difficulty: "Cơ bản",
    question: "Giới hạn khối lượng tối đa (Weight Limit) của Robot trong mùa giải BIOBUZZ 2026–2027 là bao nhiêu?",
    options: [
      "KHÔNG có giới hạn khối lượng chính thức (nhưng cần tránh làm hỏng sàn TILE và quá tải pin).",
      "Tối đa 42 lbs (~19 kg).",
      "Tối đa 20 lbs (~9 kg).",
      "Tối đa 35 lbs (~15.8 kg)."
    ],
    answer: 0,
    ruleId: "R104",
    refLabel: "Rule R104 (tr. 122)",
    explanation: "R104 (tr. 122): 'There is no explicit weight limit for FIRST Tech Challenge ROBOTS playing BIOBUZZ.' (Chú ý: con số 20 lbs / ~9 kg ở R903 trang 145 là ngưỡng soi kỹ cho OPERATOR CONSOLE, không phải Robot!)."
  },
  {
    id: "Q34",
    topic: "robot",
    difficulty: "Cơ bản",
    question: "Một Robot FTC được lắp tối đa bao nhiêu Motor và bao nhiêu Servo (tính trên TẤT CẢ các cấu hình cơ cấu tháo lắp tại 1 giải)?",
    options: [
      "Tối đa 8 Motor (R501) và 8 Servo (R502).",
      "Tối đa 8 Motor và 12 Servo (6 cổng trên mỗi REV Hub).",
      "Tối đa 6 Motor và 8 Servo.",
      "8 Motor và 8 Servo trên mỗi cấu hình riêng lẻ (nếu có 2 cơ cấu thay thế thì tổng được 10 Motor)."
    ],
    answer: 0,
    ruleId: "R503",
    refLabel: "Rule R503 (tr. 134) & Rule I302 (tr. 24)",
    explanation: "R503 (tr. 134) & I302 (tr. 24): Tối đa 8 motor và 8 servo TỔNG CỘNG cho toàn bộ các cơ cấu/cấu hình sử dụng tại cùng 1 sự kiện (dù không gắn lên Robot cùng lúc!). (Chú ý REV Control Hub + Expansion Hub có tổng cộng 12 cổng servo, nhưng luật CHỈ cho dùng tối đa 8 servo — rất dễ quên!)."
  },
  {
    id: "Q35",
    topic: "robot",
    difficulty: "Thực chiến",
    question: "Một Servo thường (không phải linear servo) muốn hợp lệ theo R502 phải thỏa ĐỒNG THỜI 2 thông số kỹ thuật nào ở 6V?",
    options: [
      "Công suất cơ đầu ra ≤ 8W @6V VÀ Dòng khóa trục (Stall Current) ≤ 4A @6V.",
      "Công suất cơ ≤ 10W @6V VÀ Dòng khóa ≤ 5A @6V.",
      "Chỉ cần Dòng khóa ≤ 4A @6V là đủ (hoặc chỉnh software limit trong servo xuống dưới 4A).",
      "Điện áp hoạt động tối đa đúng 5V."
    ],
    answer: 0,
    ruleId: "R502",
    refLabel: "Rule R502 Table 12-2 (tr. 133)",
    explanation: "R502 (tr. 133): Servo phải thỏa CẢ HAI điều kiện @6V: Mechanical Output Power ≤ 8W (tính bằng 0.25 × Stall Torque [N·m] × No Load Speed [rad/s]) VÀ Stall Current ≤ 4A (dòng cực đại phần cứng, KHÔNG tính giới hạn mềm!). Linear Servo: ≤ 1A @6V."
  },
  {
    id: "Q36",
    topic: "robot",
    difficulty: "Thực chiến",
    question: "Sau khi đã pass Inspection, đội bạn gặp lỗi và cần chỉnh sửa trong Pit. Thay đổi nào dưới đây BẮT BUỘC phải mang Robot đi Re-Inspection (I303)?",
    options: [
      "Cắt sửa khung nhôm và lắp thêm một cơ cấu dẫn bóng mới chưa từng trình diện lúc Inspection ban đầu.",
      "Sửa lại code lập trình AUTO và TELEOP.",
      "Thay một motor bị cháy bằng một motor giống hệt (identical).",
      "Bắn thêm dây rút cố định dây điện và thay bảng số ROBOT SIGN mới."
    ],
    answer: 0,
    ruleId: "I303",
    refLabel: "Rule I303 (tr. 25) & Rule I301 (tr. 24)",
    explanation: "Theo I303 (tr. 25): Sửa code (D), thay linh kiện/cơ cấu giống hệt (E/F), thêm dây rút (A), đổi ROBOT SIGN (C) thường KHÔNG cần Re-Inspection (trừ khi đổi kích thước/an toàn). Lắp linh kiện/cơ cấu mới chưa qua kiểm tra BẮT BUỘC phải Re-Inspect — nếu không đi Re-Inspect mà ra sân sẽ bị RED CARD theo G303.B!"
  },
  {
    id: "Q37",
    topic: "robot",
    difficulty: "Thực chiến",
    question: "Thiết kế bảng số đội (ROBOT SIGN) nào sau đây BỊ CẤM theo R401–R403?",
    options: [
      "Xếp chồng các chữ số đứng thẳng từ trên xuống dưới (1 ở trên, 3 ở dưới, 5 ở dưới...) hoặc dùng màn hình LED hiển thị số đội.",
      "Gắn 2 bảng trên 2 mặt liền kề vuông góc nhau (90°), mỗi bảng nền xanh đặc 6.5 × 2.5 in., chữ số trắng cao 2.25 in.",
      "Xoay ngang cả tấm biển 90° (chữ số cũng xoay ngang 90° nằm dọc theo tấm biển).",
      "Gắn 1 bảng ở mặt trên (top) Robot và 1 bảng ở mặt hông vuông góc (90°) dễ nhìn từ 12 ft."
    ],
    answer: 0,
    ruleId: "R403",
    refLabel: "Rules R401–R403 & Figure 12-10 (tr. 129–131)",
    explanation: "Xem Hình 12-10 (tr. 131): Xếp chồng chữ số theo chiều dọc ('vertically stacked') là 'Still NOT OK', còn xoay cả tấm biển 90° ('Still OK') lại HỢP LỆ! Ngoài ra R402.E & R403.E cấm dùng điện / LED Display / mica chiếu cạnh để hiện màu Liên minh hay số đội."
  },
  {
    id: "Q38",
    topic: "robot",
    difficulty: "Thực chiến",
    question: "Trong danh sách các bộ xử lý Vision lập trình được (programmable vision coprocessor) theo R702 (Table 12-9), thiết bị nào ĐƯỢC PHÉP lập trình lại và sử dụng?",
    options: [
      "CHỈ Limelight Vision Limelight 3A (LL_3A). (OpenMV Cam, Luxonis OAK-1 và Limelight 3G đều BỊ CẤM!).",
      "Cả Limelight 3A và Limelight 3G đều hợp lệ.",
      "OpenMV Cam, HuskyLens và SparkFun OTOS (có thể tự sửa mã nguồn OTOS).",
      "Bất kỳ camera stereo USB 2 mắt nào cắm vào Control Hub."
    ],
    answer: 0,
    ruleId: "R702",
    refLabel: "Rule R702 Table 12-9 (tr. 140–141) & R708 (tr. 143)",
    explanation: "R702 Table 12-9 (tr. 140–141): Chỉ duy nhất Limelight 3A (LL_3A) được hỗ trợ lập trình lại. Ví dụ 6 (tr. 141) cấm đích danh OpenMV Cam, Luxonis OAK-1 và Limelight 3G! SparkFun OTOS & OctoQuad được dùng nhưng CẤM sửa phần mềm bên trong (chỉ nạp firmware nhị phân từ hãng). R708 cấm camera stereo!"
  },
  {
    id: "Q39",
    topic: "robot",
    difficulty: "Thực chiến",
    question: "Về đấu dây điện theo R609 (Table 12-8) và R610, điều nào sau đây là ĐÚNG?",
    options: [
      "Nguồn chính 12V & dây motor chính tối thiểu 18 AWG; dây servo/LED tối thiểu 22 AWG; tín hiệu ≤1A tối thiểu 28 AWG; CẤM chập nhiều dây nhỏ song song thay 1 dây lớn.",
      "Có thể chập 2 sợi dây 22 AWG song song để thay thế cho dây nguồn chính 18 AWG.",
      "Dây nối từ motor tới Hub bắt buộc phải sơn màu Đỏ và Đen theo R610.",
      "Được gắn thêm mạch Boost Converter giữa pin 12V và Control Hub để giữ điện áp luôn ổn định 12.5V."
    ],
    answer: 0,
    ruleId: "R609",
    refLabel: "Rules R609–R612 & Table 12-8 (tr. 138–139)",
    explanation: "R609 (tr. 138–139): 18 AWG cho nguồn 12V / motor / cầu chì 11–20A; 22 AWG cho servo/LED/Core Hex/TETRIX; 28 AWG cho tín hiệu ≤1A; CẤM chập dây nhỏ song song. R610 miễn trừ dây motor/servo/tín hiệu. R612 CẤM mạch boost/buck làm thay đổi điện áp tự nhiên của pin!"
  },
  {
    id: "Q40",
    topic: "robot",
    difficulty: "Thực chiến",
    question: "Trong danh sách kiểm tra phần mềm & mạng Wi-Fi trước khi thi đấu (R704, R705, R711, R904), hành động nào VI PHẠM luật?",
    options: [
      "Bật FTC Dashboard để xem đồ thị telemetry qua Wi-Fi trong lúc trận đấu chính thức đang diễn ra, hoặc dùng tay cầm Bluetooth không dây.",
      "Đổi tên Control Hub thành `<số đội>-RC`, đổi mật khẩu Wi-Fi khỏi mặc định, tắt Bluetooth trên RC & DS.",
      "Xóa toàn bộ các mạng Wi-Fi đã nhớ trên Driver Hub, chỉ giữ duy nhất mạng Control Hub của đội.",
      "Gắn camera GoPro lên Robot quay tư liệu với Wi-Fi và Bluetooth đã TẮT hoàn toàn."
    ],
    answer: 0,
    ruleId: "R704",
    refLabel: "Rules R704 (tr. 141), R709 (tr. 143), R711 (tr. 143), R904 (tr. 145)",
    explanation: "R704.D (tr. 141) cấm thẳng FTC Dashboard, FTControl Panels và stream video liên tục qua Wi-Fi khi thi đấu! R904 (tr. 145) cấm tuyệt đối tay cầm không dây/Bluetooth. Các lựa chọn còn lại đều là quy chuẩn BẮT BUỘC đúng luật."
  },

  // ======================== EVENT, AWARDS & TOURNAMENT ========================
  {
    id: "Q41",
    topic: "event_awards",
    difficulty: "Cơ bản",
    question: "Khi sạc pin Robot 12V trong khu vực Pit tại sự kiện (E511), giới hạn an toàn bắt buộc là gì?",
    options: [
      "Dòng sạc trung bình KHÔNG vượt quá 3 Ampe/kênh (≤ 3A) và PHẢI dùng đầu nối phân cực an toàn (CẤM kẹp cá sấu!).",
      "Được sạc nhanh 5A để kịp giữa các trận đấu.",
      "Được kẹp cá sấu tạm nếu có người trông giữ.",
      "Được đặt pin lên máy sưởi nhẹ để tăng hiệu suất xả trước trận."
    ],
    answer: 0,
    ruleId: "E504",
    refLabel: "Rule E511 (tr. 40) & Rule E510 (tr. 39)",
    explanation: "E511 (tr. 40): Cấm dùng bộ sạc > 3A dòng trung bình mỗi kênh và TUYỆT ĐỐI không dùng kẹp cá sấu! E510 (tr. 39) cấm làm nóng pin hay làm lạnh cầu chì/tản nhiệt để trục lợi."
  },
  {
    id: "Q42",
    topic: "event_awards",
    difficulty: "Thực chiến",
    question: "Về Team PORTFOLIO (A201), quy định nào sau đây là CHÍNH XÁC?",
    options: [
      "1 trang bìa (không chấm nội dung) + tối đa 15 trang nội dung, cỡ Letter/A4, bản số < 15MB, chỉ chứa thành tựu từ 01/01/2026, KHÔNG ghi họ tên đầy đủ học sinh (chỉ first name + last initial).",
      "Tối đa 15 trang TÍNH CẢ trang bìa, bản số < 25MB, và BGK sẽ bấm vào mã QR xem video Robot chạy.",
      "Tuyệt đối cấm dùng bất kỳ công cụ AI nào khi soạn thảo Portfolio.",
      "Bắt buộc phải nộp Portfolio mới được xét giải Connect, Reach, Sustain và Design."
    ],
    answer: 0,
    ruleId: "A201",
    refLabel: "Rule A201 (tr. 48) & Section 6.3 (tr. 53–57)",
    explanation: "A201 (tr. 48): 1 trang bìa + tối đa 15 trang nội dung (tổng 16 trang), < 15MB, mốc mùa giải từ 01/01/2026, bảo mật PII không ghi tên đầy đủ học sinh; BGK KHÔNG bấm link/video; ĐƯỢC dùng AI nếu ghi credit ở chú thích; Portfolio chỉ bắt buộc cho Inspire, Think và Control."
  },
  {
    id: "Q43",
    topic: "event_awards",
    difficulty: "Thực chiến",
    question: "Trong giờ mở sân đo đạc & căn chỉnh cảm biến trước Vòng loại (T405 — Calibration Time), hành động nào BỊ CẤM?",
    options: [
      "Lái khung gầm (CHASSIS) Robot tự chạy bằng động cơ trên sân, bắn (LAUNCH) bóng, hoặc tập thả bóng lặp đi lặp lại.",
      "Bật nguồn Robot, bấm INIT OpMode và duỗi các cơ cấu tay gắp để đo khoảng cách.",
      "Bưng Robot bằng tay đặt ở nhiều vị trí khác nhau trên sân để căn camera AprilTag.",
      "Cắm laptop lập trình vào Robot và dùng thước dây đo chiều cao HIVE / FLOWER."
    ],
    answer: 0,
    ruleId: "T401",
    refLabel: "Rule T405 & Orange Box (tr. 151)",
    explanation: "T405 (tr. 151) liệt kê cực rõ: ĐƯỢC bật nguồn, INIT, duỗi cơ cấu, cầm bóng, cắm laptop, bưng Robot bằng tay và đo đạc; nhưng CẤM (I) lái CHASSIS chạy tự hành/TeleOp trên sân, (J) LAUNCH bóng, và (K) luyện tập lặp lại. Vi phạm bị Verbal Warning → tái phạm bị YELLOW CARD!"
  },
  {
    id: "Q44",
    topic: "event_awards",
    difficulty: "Thực chiến",
    question: "Đội bạn không đồng tình với cách trọng tài chấm điểm FLOWER ở trận Vòng loại vừa kết thúc và có quay lại video rõ nét. Đội cần làm gì tại Question Box (T301–T303 & T401)?",
    options: [
      "Cử tối đa 2 người (ít nhất 1 STUDENT) đeo thẻ DRIVE TEAM tới Question Box hỏi lịch sự theo điều luật cụ thể, KHÔNG mang video ra đòi xem (vì mọi nhân sự giải bị cấm xem video) và KHÔNG ghi âm khi chưa xin phép (E116).",
      "Mentor (người lớn) một mình mang điện thoại quay video ra trình bày với Head REFEREE để rõ ràng nhất.",
      "Đề nghị Event Director bác bỏ quyết định của Head REFEREE.",
      "Đợi đến khi kết thúc toàn bộ lễ trao giải rồi mới hỏi."
    ],
    answer: 0,
    ruleId: "T301",
    refLabel: "Rules T301–T303 (tr. 149), T401 (tr. 150) & E116 (tr. 36)",
    explanation: "T301: Tối đa 2 người, ÍT NHẤT 1 STUDENT. T401: Phán quyết Head REFEREE là cuối cùng (Event Director/PDP không được bác bỏ) và KHÔNG BAO GIỜ xem video/ảnh. T302: Hỏi sớm trước Alliance Selection (tốt nhất trong vòng 3 trận). E116: Không ghi âm/ghi hình khi chưa có sự đồng ý!"
  },
  {
    id: "Q45",
    topic: "event_awards",
    difficulty: "Khó / Bẫy luật",
    question: "Trong bảng tính Điểm Thăng hạng (Advancement Points — Table 4-1), hai đội có tổng điểm bằng nhau. Tiêu chí phân định phụ (Tiebreaker #2) đầu tiên sau Tổng điểm là gì, và giải Nhất Inspire đáng giá bao nhiêu điểm?",
    options: [
      "Tiebreaker #2 là Điểm Giải thưởng BGK (Judged Team Award Points); giải Nhất Inspire trị giá 60 điểm (cao hơn cả Vô địch Playoff = 40 điểm).",
      "Tiebreaker #2 là Điểm Playoff; giải Nhất Inspire trị giá 40 điểm ngang Vô địch Playoff.",
      "Tiebreaker #2 là Điểm Vòng loại; giải Nhất Inspire trị giá 50 điểm.",
      "Tiebreaker #2 là Điểm trung bình AUTO; giải Nhất Inspire trị giá 30 điểm."
    ],
    answer: 0,
    ruleId: "ADV",
    refLabel: "Table 4-1 (tr. 28) & Table 4-2 (tr. 29)",
    explanation: "Theo Table 4-1 (tr. 28) & Table 4-2 (tr. 29): Inspire 1st = 60đ (2nd = 30đ, 3rd = 15đ), Vô địch Playoff = 40đ (Á quân = 20đ), các giải BGK khác 1st = 12đ. Khi bằng tổng điểm Advancement, tiêu chí phụ #2 xét Điểm Giải thưởng BGK trước cả Điểm Playoff (#3)!"
  },
  // ======================== BỔ SUNG BAO PHỦ TOÀN BỘ ĐỀ (Q46 – Q60) ========================
  {
    id: "Q46",
    topic: "event_awards",
    difficulty: "Cơ bản",
    question: "Theo Mục 1.7.1 & 1.7.3, nếu có mâu thuẫn giữa nội dung Hộp màu cam (Orange Box) và lời Điều luật, hoặc giữa đơn vị inch và cm, cái nào có giá trị pháp lý cao hơn?",
    options: [
      "Lời Điều luật luôn ưu tiên hơn Hộp màu cam, và đơn vị hệ Anh (inch, ft, lb) luôn ưu tiên hơn đơn vị hệ mét (cm, m, kg) trong ngoặc.",
      "Hộp màu cam luôn bổ sung và thay thế lời Điều luật gốc.",
      "Đội ngoài Bắc Mỹ được ưu tiên áp dụng đơn vị hệ mét (cm, kg).",
      "Phản hồi trên diễn đàn Q&A luôn có giá trị cao hơn bản PDF sách luật."
    ],
    answer: 0,
    ruleId: "CIC",
    refLabel: "Section 1.7.1–1.7.4 (tr. 17–19)",
    explanation: "Mục 1.7.1 (tr. 18): Hộp cam KHÔNG mang trọng lượng pháp lý thay thế điều luật nếu có mâu thuẫn; đơn vị hệ Anh (imperial) luôn là chuẩn cuối cùng. Mục 1.7.4 (tr. 19): Q&A không thay thế văn bản sách luật!"
  },
  {
    id: "Q47",
    topic: "event_awards",
    difficulty: "Thực chiến",
    question: "Một bản Team Update mới được FIRST phát hành vào thứ Năm, nhưng SAU buổi họp Driver's Meeting của giải đấu cuối tuần đó. Bản Team Update này có áp dụng cho giải đó không?",
    options: [
      "KHÔNG! Các Team Update công bố SAU buổi Driver's Meeting của một giải đấu sẽ không áp dụng cho giải đó.",
      "CÓ, áp dụng ngay lập tức kể từ vòng Playoff.",
      "CÓ, nếu có hơn 50% đội đồng ý.",
      "Tùy Head REFEREE chọn áp dụng một phần."
    ],
    answer: 0,
    ruleId: "CIC",
    refLabel: "Section 1.7.3 Team Updates (tr. 19)",
    explanation: "Mục 1.7.3 (tr. 19) ghi rõ: 'Team Updates that are published after the driver's meeting at an event will not apply to that event.'"
  },
  {
    id: "Q48",
    topic: "event_awards",
    difficulty: "Cơ bản",
    question: "Theo luật I102, hạn chót để người lớn của đội làm thủ tục Check-in tại Pit Administration là khi nào, và có điều kiện gì đi kèm?",
    options: [
      "Chậm nhất 45 phút trước giờ dự kiến bắt đầu Qualification MATCHES, và PHẢI có ít nhất 1 STUDENT của đội có mặt tại địa điểm thi đấu.",
      "Chậm nhất 15 phút trước Qualification MATCHES, chỉ cần Mentor có mặt.",
      "Bất kỳ lúc nào trước trận Vòng loại đầu tiên của riêng đội mình.",
      "Phải có mặt đủ 100% thành viên trong roster mới được Check-in."
    ],
    answer: 0,
    ruleId: "I102",
    refLabel: "Rule I102 (tr. 22)",
    explanation: "I102 (tr. 22): Người lớn của đội phải check-in chậm nhất 45 phút trước giờ bắt đầu Qualification MATCHES (trừ khi Event Director đồng ý khác) VÀ ít nhất 1 STUDENT phải đã có mặt tại nhà thi đấu."
  },
  {
    id: "Q49",
    topic: "event_awards",
    difficulty: "Thực chiến",
    question: "Trong Lễ Khai mạc hoặc Lễ Bế mạc (ngoài các trận Playoff), quy định E701–E702 đối với khu vực Pit là gì?",
    options: [
      "Cấm dùng máy công cụ/dụng cụ ồn (búa, cưa) hay la hét; TỐI ĐA 5 thành viên được ở lại Pit và PHẢI có ít nhất 1 đại diện ngồi xem lễ.",
      "Cả đội đều phải đóng cửa Pit rời đi hết, không ai được ở lại Pit.",
      "Được dùng máy khoan nhẹ miễn không bật nhạc to.",
      "Tối đa 2 người ở lại Pit, không bắt buộc có người ngồi xem lễ."
    ],
    answer: 0,
    ruleId: "E504",
    refLabel: "Rules E701 & E702 (tr. 41)",
    explanation: "E701–E702 (tr. 41): Trong lễ ngoài Playoff, không dùng máy công cụ, dụng cụ tay gây ồn hoặc nói lớn làm ảnh hưởng lễ; tối đa 5 thành viên ở Pit và ít nhất 1 đại diện theo dõi lễ để truyền đạt thông tin quan trọng cho đội."
  },
  {
    id: "Q50",
    topic: "event_awards",
    difficulty: "Thực chiến",
    question: "Trong 8 giải Team Judged Awards chính (Mục 6.3), NHỮNG giải thưởng nào BẮT BUỘC phải nộp Team PORTFOLIO mới đủ điều kiện xét giải?",
    options: [
      "Inspire Award, Think Award và Control Award (3 giải này bắt buộc PORTFOLIO; Connect, Reach, Sustain, Innovate, Design không bắt buộc).",
      "Tất cả 8 giải thưởng đều bắt buộc phải nộp PORTFOLIO.",
      "Chỉ duy nhất Think Award và Inspire Award bắt buộc PORTFOLIO.",
      "Chỉ 3 giải nhóm MCI (Design, Control, Innovate) bắt buộc PORTFOLIO."
    ],
    answer: 0,
    ruleId: "A201",
    refLabel: "Section 6.3 Tables 6-2 to 6-9 (tr. 53–57)",
    explanation: "Theo Mục 6.3 (tr. 53–57): PORTFOLIO là tiêu chí BẮT BUỘC (Required) của đúng 3 giải: Inspire Award (Table 6-2), Think Award (Table 6-3) và Control Award (Table 6-8). 5 giải Connect, Reach, Sustain, Innovate và Design ghi rõ 'A PORTFOLIO is not required for this award'."
  },
  {
    id: "Q51",
    topic: "scoring",
    difficulty: "Thực chiến",
    question: "Hệ thống AprilTags trên cụm HIVE mùa BIOBUZZ dùng họ tag nào và dãy số ID nào được gắn dưới CELL Đỏ phía khán giả (Red Audience) và CELL Xanh phía khán giả (Blue Audience)?",
    options: [
      "Họ 36h11 (3.25 in. vuông): Red Audience = ID 34, 35, 36, 37 · Blue Audience = ID 38, 39, 40, 41.",
      "Họ 36h11 (4 in. vuông): Red Audience = ID 1, 2, 3, 4 · Blue Audience = ID 5, 6, 7, 8.",
      "Họ 16h5: Red Audience = ID 30–33 · Blue Audience = ID 42–45.",
      "Họ 36h11: Red Audience = ID 30, 31, 32, 33 · Blue Audience = ID 42, 43, 44, 45."
    ],
    answer: 0,
    ruleId: "R702",
    refLabel: "Section 9.9 & Figure 9-17 (tr. 74–77)",
    explanation: "Theo Mục 9.9 & Hình 9-17 (tr. 76–77): AprilTags 36h11 cỡ 3.25 in. vuông dán mặt dưới các CELL: Đỏ xa khán giả = 30–33; Đỏ phía khán giả = 34–37; Xanh phía khán giả = 38–41; Xanh xa khán giả = 42–45."
  },
  {
    id: "Q52",
    topic: "scoring",
    difficulty: "Thực chiến",
    question: "Trước khi trận đấu bắt đầu, 3 quả NECTAR Đỏ và 3 quả NECTAR Xanh được đặt trong CELL nào của HIVE?",
    options: [
      "Trong CELL hướng LÊN (upward-facing) của màu tương ứng — mẹo nhớ: CELL hướng về phía một FLOWER sẽ chúc xuống, CELL còn lại hướng lên!",
      "Đặt toàn bộ trong CELL chúc xuống.",
      "Cả 2 CELL của mỗi HIVE đều đặt sẵn 3 quả NECTAR.",
      "Không đặt NECTAR trên HIVE, cả 8 quả NECTAR đều để ở ALLIANCE AREA."
    ],
    answer: 0,
    ruleId: "G417",
    refLabel: "Section 10.3.1 & Figure 10-2 (tr. 83–84)",
    explanation: "Mục 10.3.1 (tr. 83–84): 3 NECTAR đặt trong mỗi CELL hướng lên cùng màu (6 quả) và 5 NECTAR ở mỗi ALLIANCE AREA cùng màu (10 quả). Mẹo nhớ trong sách luật: CELL hướng về phía FLOWER luôn chúc xuống."
  },
  {
    id: "Q53",
    topic: "drive",
    difficulty: "Thực chiến",
    question: "Nếu một Liên minh thấy thứ tự đặt Robot trước trận ảnh hưởng tới chiến thuật AUTO và báo với Head REFEREE trước khi setup, thứ tự đặt luân phiên theo Mục 10.3.4 là gì?",
    options: [
      "1. Robot Đỏ đầu tiên → 2. Robot Xanh đầu tiên → 3. Robot Đỏ thứ hai → 4. Robot Xanh thứ hai.",
      "1. Cả 2 Robot Đỏ đặt xong trước → 2. Cả 2 Robot Xanh đặt sau.",
      "1. Robot Xanh đầu tiên → 2. Robot Đỏ đầu tiên → 3. Robot Xanh thứ hai → 4. Robot Đỏ thứ hai.",
      "Bốc thăm tung đồng xu trước mỗi trận."
    ],
    answer: 0,
    ruleId: "G304",
    refLabel: "Section 10.3.4 ROBOTS (tr. 85)",
    explanation: "Mục 10.3.4 (tr. 85): Nếu một trong hai liên minh báo Head Ref trước khi setup, thứ tự đặt luân phiên cố định là: (1) 1st Red → (2) 1st Blue → (3) 2nd Red → (4) 2nd Blue. Ở Vòng loại, Red 1 / Blue 1 đặt trước; ở Playoff, Đội trưởng Liên minh chọn."
  },
  {
    id: "Q54",
    topic: "drive",
    difficulty: "Thực chiến",
    question: "Trong trận đấu, Robot Đỏ vô tình bắn trượt HIVE làm 1 quả POLLEN bay văng ra khỏi sân. Trọng tài sẽ xử lý tình huống này theo G405 như thế nào?",
    options: [
      "KHÔNG phạt lỗi G405 (vì bóng bay ra ngoài trong nỗ lực ghi điểm, không phải cố tình đẩy văng); FIELD STAFF sẽ đưa quả POLLEN đó trở lại sân ở vị trí thuận tiện gần nhất.",
      "Phạt ngay 1 MAJOR FOUL (+20 điểm cho Xanh) vì mọi quả bóng ra khỏi sân đều phạm G405.",
      "Phạt 1 MINOR FOUL (+5 điểm) và Human Player Đỏ tự nhặt ném lại vào sân.",
      "Cho dừng trận đấu để đặt lại bóng vào vị trí cũ."
    ],
    answer: 0,
    ruleId: "G405",
    refLabel: "Rule G405 (tr. 107) & Section 10.8.2 (tr. 97)",
    explanation: "Hộp cam G405 (tr. 107): Bóng bay ra khỏi sân trong nỗ lực ghi điểm, khi chặn cú bắn, hoặc do va chạm Robot-với-Robot KHÔNG phải cố tình đẩy ra (deliberate ejection) nên KHÔNG bị phạt! Theo Sec 10.8.2 (tr. 97), FIELD STAFF sẽ thả POLLEN lại sân sớm nhất có thể."
  },
  {
    id: "Q55",
    topic: "fouls",
    difficulty: "Thực chiến",
    question: "Một Liên minh dồn 10 quả POLLEN vào góc GARDEN của họ rồi đứng chắn không cho Robot đối thủ tiếp cận. Hành động này vi phạm luật nào?",
    options: [
      "Vi phạm G411 (Do not hoard SCORING ELEMENTS — cấm ngăn đối thủ tiếp cận quá 8 SCORING ELEMENTS) → có tính STRATEGIC nên bị MAJOR FOUL (+20đ) + YELLOW CARD!",
      "Hợp lệ hoàn toàn vì GARDEN thuộc màu Liên minh của họ.",
      "Chỉ bị MINOR FOUL (+5đ) cho 2 quả thừa.",
      "Hợp lệ miễn không chạm vào Robot đối thủ quá 3 giây."
    ],
    answer: 0,
    ruleId: "G411",
    refLabel: "Rule G411 & Orange Box (tr. 110)",
    explanation: "G411 (tr. 110): Cấm 1 Liên minh ngăn đối thủ tiếp cận nhiều hơn 8 SCORING ELEMENTS. Hộp cam nêu đích danh: dồn hơn 8 bóng vào một góc sân hoặc GARDEN rồi chặn lối vào của đối thủ là hành vi STRATEGIC (MAJOR FOUL + YELLOW CARD)!"
  },
  {
    id: "Q56",
    topic: "robot",
    difficulty: "Thực chiến",
    question: "Theo R303 (COTS tối đa 1 bậc tự do — single DoF), linh kiện thương mại nào sau đây ĐƯỢC MIỄN TRỪ (hợp lệ dù có hơn 1 DoF)?",
    options: [
      "Bánh xe đa hướng (omni/mecanum), bộ dead-wheel odometry (có lò xo nhún), khớp các-đăng (U-joint), khớp cầu (rod-end) và cơ cấu cóc (ratchet).",
      "Tay kẹp COTS có cổ tay xoay 2 trục lắp sẵn 2 servo từ nhà sản xuất.",
      "Cụm máy bắn bóng COTS hoàn chỉnh chế tạo riêng cho mùa giải BIOBUZZ.",
      "Hộp số chuyển số 2 tốc độ (shifting gearbox) bán sẵn."
    ],
    answer: 0,
    ruleId: "R303",
    refLabel: "Rule R303 (tr. 127–128) & Rule R301 (tr. 127)",
    explanation: "R303 (tr. 128) liệt kê 5 nhóm ngoại lệ hợp lệ: (H) ratcheting devices, (I) omni/mecanum wheels, (J) dead-wheel odometry kits, (K) U-joints/flexible couplers, (L) ball joints/rod ends. Hộp số chuyển cấp (shifting) và tay kẹp có cổ tay xoay COTS đều BỊ CẤM!"
  },
  {
    id: "Q57",
    topic: "robot",
    difficulty: "Thực chiến",
    question: "Về mạch điện tự chế (CUSTOM CIRCUIT — R607) và nối đất khung Robot chống tĩnh điện (R605), điều nào sau đây ĐÚNG?",
    options: [
      "Custom Circuit không được xuất điện áp ổn áp vượt quá 5V (trừ khi CHỈ cấp cho LED); nối đất khung CHỈ dùng 1 trong 3 dây có điện trở hợp lệ (REV-31-1269, AndyMark am-4648a, Swyft SR-Ground-01) nối từ cổng XT30 COTS vào khung.",
      "Có thể bắt trực tiếp dây đồng từ cực âm pin 12V vào khung nhôm Robot để chống tĩnh điện.",
      "Custom Circuit được cấp nguồn ổn áp 9V cho cảm biến miễn dưới 1A.",
      "Được gắn chổi quét kim loại dưới gầm nối khung Robot xuống mặt sàn TILE để xả tĩnh điện."
    ],
    answer: 0,
    ruleId: "R605",
    refLabel: "Rule R605 Table 12-6 (tr. 136–137) & Rule R607 (tr. 137)",
    explanation: "R605 (tr. 136–137): Khung Robot tuyệt đối không làm đường dẫn dòng và không nối đất xuống sàn; chỉ được nối đất ESD bằng 3 dây điện trở hợp lệ trong Table 12-6. R607 (tr. 137): Custom Circuit không cấp điện áp ổn áp > 5V trừ khi chỉ cấp LED."
  },
  {
    id: "Q58",
    topic: "robot",
    difficulty: "Cơ bản",
    question: "Robot BIOBUZZ của bạn dùng 2 bánh đà (flywheels) quay tốc độ cao để bắn POLLEN và NECTAR lên HIVE. Điều này có vi phạm luật R801 (cấm thiết bị tạo luồng khí tốc độ cao) không?",
    options: [
      "KHÔNG vi phạm! Hộp cam R801 nêu rõ bánh đà (flywheels) hoặc con lăn quay tốc độ cao để thao tác bóng KHÔNG bị coi là thiết bị tạo luồng khí tốc độ cao.",
      "VI PHẠM R801 vì bánh đà quay nhanh tạo gió.",
      "Chỉ hợp lệ nếu quay dưới 2000 RPM.",
      "Chỉ được dùng lò xo cơ khí, cấm bánh đà quay."
    ],
    answer: 0,
    ruleId: "R801",
    refLabel: "Rule R801 Orange Box (tr. 144)",
    explanation: "Hộp cam R801 (tr. 144): 'High-speed flywheels or rollers used for manipulating SCORING ELEMENTS would not on their own be considered a high-speed airflow device.' R801 chỉ cấm khí nén/bơm/hút chân không và quạt thổi bóng!"
  },
  {
    id: "Q59",
    topic: "fouls",
    difficulty: "Thực chiến",
    question: "Nếu đội bạn bị xếp lịch thi đấu 2 trận nối tiếp nhau (back-to-back MATCHES), luật T406 bảo đảm thời gian nghỉ tối thiểu giữa 2 trận là bao nhiêu (và đội có được xin hội ý/timeout không)?",
    options: [
      "KHÔNG có quyền xin timeout; thời gian nghỉ tối thiểu cho trận nối tiếp là 5 phút ở Vòng loại và 8 phút ở Playoff (tính từ khi kết quả trận trước hiển thị).",
      "Mỗi đội có 1 lần timeout 5 phút ở Vòng Playoff.",
      "Nghỉ tối thiểu 3 phút ở Vòng loại và 5 phút ở Playoff.",
      "Nghỉ tối thiểu 10 phút cho mọi trận đấu."
    ],
    answer: 0,
    ruleId: "T401",
    refLabel: "Rule T406 (tr. 151–152)",
    explanation: "T406 (tr. 151–152): FTC không có team timeouts, nhưng hệ thống EMS tự động đảm bảo tối thiểu 5 phút nghỉ giữa 2 trận nối tiếp ở Vòng loại và tối thiểu 8 phút ở Playoff (tính từ lúc đăng kết quả trận trước)."
  },
  {
    id: "Q60",
    topic: "event_awards",
    difficulty: "Khó / Bẫy luật",
    question: "Tại FIRST Championship (Mục 15.3 — Liên minh 3 Robot), nếu một trận Playoff phải ĐẤU LẠI (Replay do ARENA FAULT) so với phải ĐẤU THÊM do HÒA (Tie), quy định chọn 2 trong 3 Robot theo C301 khác nhau thế nào?",
    options: [
      "Replay do ARENA FAULT PHẢI dùng đúng 2 Robot của trận gốc (trừ khi Arena Fault làm 1 Robot hỏng không chạy được); còn trận đấu thêm do HÒA (Tie) được tự do chọn bất kỳ 2 trong 3 Robot!",
      "Cả Replay lẫn trận đánh thêm do Hòa đều bắt buộc giữ nguyên 2 Robot cũ.",
      "Cả Replay lẫn trận đánh thêm do Hòa đều được tùy ý đổi sang Robot thứ 3.",
      "Ở FIRST Championship cả 3 Robot cùng thi đấu trên sân một lúc (3 vs 3)."
    ],
    answer: 0,
    ruleId: "C301",
    refLabel: "Section 15.3 & Rule C301 (tr. 170)",
    explanation: "C301 (tr. 170): Khi đấu lại (Replay) do ARENA FAULT, phải giữ đúng 2 Robot như trận gốc (ngoại lệ duy nhất: Head Ref xác nhận Arena Fault làm 1 Robot hỏng không vận hành được). Ngược lại, nếu đấu thêm trận do HÒA thì Liên minh được quyền chọn bất kỳ 2 trong 3 Robot!"
  },
  // ======================== CHI TIẾT ĐỀ THI BIOBUZZ (MỤC 8–10 · Q61–Q70) ========================
  {
    id: "Q61",
    topic: "scoring",
    difficulty: "Thực chiến",
    question: "Theo Mục 9.6.2 & 9.7 (tr. 70–73), kích thước chuẩn của miệng CELL trên HIVE và miệng thả phía trên của mỗi FLOWER là bao nhiêu?",
    options: [
      "Miệng CELL rộng ~20 × cao 14 × sâu 12 in. (đáy miệng cao 53.5\", đỉnh cao 65.6\"); miệng trên FLOWER đường kính ~4 in. ở độ cao ~21.5 in.",
      "Miệng CELL rộng ~14 × cao 10 × sâu 10 in. (cao 36\"); miệng trên FLOWER đường kính ~6 in. ở độ cao ~18 in.",
      "Miệng CELL rộng ~24 × cao 18 × sâu 14 in. (cao 48\"); miệng trên FLOWER đường kính ~3 in. ở độ cao ~29 in.",
      "Miệng CELL rộng ~18 × cao 12 × sâu 12 in. (cao 40\"); miệng trên FLOWER đường kính ~5 in. ở độ cao ~15 in."
    ],
    answer: 0,
    ruleId: "SEC9-HIVE",
    refLabel: "Section 9.6.2 & Section 9.7 (tr. 70–73)",
    explanation: "Mục 9.6.2 (tr. 70–72): Miệng CELL ~20 × 14 × 12 in., đáy miệng cao 53.5 in., đỉnh cao 65.6 in. Mục 9.7 (tr. 72–73): Miệng trên FLOWER đường kính ~4 in. (10.15 cm) ở độ cao ~21.5 in. (54.6 cm) kèm tấm chắn lưng 1.25 in."
  },
  {
    id: "Q62",
    topic: "scoring",
    difficulty: "Khó / Bẫy luật",
    question: "Ở giây cuối của AUTO (2:00), Robot bắn 1 quả POLLEN vào HIVE; trong thời gian 8 giây chuyển tiếp (trước khi TELEOP bắt đầu), HIVE xoay hết hành trình và bộ giảm chấn (damper) chạm vào khung. Cú HIVE TIP này được chấm thế nào theo Mục 10.5.B & 10.5.1?",
    options: [
      "Được chấm là 1 AUTO HIVE TIP (+20 điểm AUTO), vì cú TIP hoàn tất (đổi trạng thái ổn định & damper chạm khung) TRƯỚC khi TELEOP bắt đầu!",
      "Không tính điểm vì HIVE chỉ chạm khung sau khi còi hết AUTO đã kêu.",
      "Chỉ được tính là TELEOP HIVE TIP (+20 điểm TELEOP).",
      "Bị phạt MINOR FOUL vì bóng chuyển động trong 8 giây chuyển tiếp."
    ],
    answer: 0,
    ruleId: "SEC10-SCORE",
    refLabel: "Section 10.5.B & Section 10.5.1 (tr. 86–87)",
    explanation: "Mục 10.5.B (tr. 86) & Mục 10.5.1 (tr. 87): Một HIVE TIP được tính khi HIVE xoay từ trạng thái ổn định này sang trạng thái kia VÀ bộ giảm chấn (damper) chạm khung. Nếu cú TIP hoàn tất TRƯỚC khi TELEOP bắt đầu (kể cả trong 8 giây chuyển tiếp!) thì vẫn tính là điểm AUTO!"
  },
  {
    id: "Q63",
    topic: "scoring",
    difficulty: "Cơ bản",
    question: "Cuối trận đấu BIOBUZZ (sau khi mọi vật đã ngừng chuyển động), mỗi quả bóng còn nằm trong CELL hướng lên của HIVE được bao nhiêu điểm, và nếu màn hình bảng điểm trực tiếp cập nhật chậm/nhầm tạm thời thì có phải ARENA FAULT không?",
    options: [
      "2 điểm/quả (tính cho cả POLLEN và NECTAR); sai lệch hoặc trễ tạm thời của bảng điểm trực tiếp KHÔNG PHẢI ARENA FAULT.",
      "5 điểm/quả (chỉ tính NECTAR); bảng điểm nhảy chậm là ARENA FAULT được đấu lại.",
      "1 điểm/quả (chỉ tính POLLEN); không phải ARENA FAULT.",
      "0 điểm (chỉ khi HIVE lật mới có điểm)."
    ],
    answer: 0,
    ruleId: "SEC10-SCORE",
    refLabel: "Section 10.5 (tr. 86) & Table 10-2 (tr. 91)",
    explanation: "Table 10-2 (tr. 91): Mỗi POLLEN hoặc NECTAR còn lại trong CELL hướng lên cuối trận được +2 điểm. Mục 10.5 (tr. 86): Bảng điểm trực tiếp nhập tay bởi tình nguyện viên nên trễ/sai tạm thời KHÔNG bao giờ là ARENA FAULT."
  },
  {
    id: "Q64",
    topic: "scoring",
    difficulty: "Cơ bản",
    question: "Theo Mục 9.1–9.5 (tr. 63–68), sách luật phân biệt thuật ngữ 'Zone' và 'Area' như thế nào, và nhìn từ phía khán giả (Audience) thì ALLIANCE AREA Đỏ nằm bên nào?",
    options: [
      "'Zone' là vùng BÊN TRONG mặt sân FIELD (như LOADING ZONE), 'Area' là khu vực BÊN NGOÀI sân (như ALLIANCE AREA); nhìn từ phía khán giả, ĐỎ luôn ở bên TRÁI và XANH bên PHẢI.",
      "'Zone' nằm ngoài sân còn 'Area' nằm trong sân; nhìn từ khán giả, XANH bên trái và ĐỎ bên phải.",
      "Hai thuật ngữ hoàn toàn đồng nghĩa; vị trí Đỏ/Xanh thay đổi tùy từng giải đấu.",
      "'Zone' chỉ dành cho Robot, 'Area' chỉ dành cho bóng POLLEN."
    ],
    answer: 0,
    ruleId: "SEC9-FIELD",
    refLabel: "Section 9.1 & Section 9.5 (tr. 64, 68)",
    explanation: "Mục 9.1 (tr. 64): 'zone' chỉ không gian bên trong sân FIELD (ví dụ LOADING ZONE 23×11\"), 'area' chỉ không gian bên ngoài sân (ví dụ ALLIANCE AREA 97×54\"). Mục 9.5 (tr. 68): Nhìn từ phía khán giả, ALLIANCE AREA Đỏ luôn bên TRÁI (cột A–C), Xanh bên PHẢI (cột D–F)."
  },
  {
    id: "Q65",
    topic: "drive",
    difficulty: "Thực chiến",
    question: "Trước 1 trận Vòng loại, Robot của đội bạn bị hỏng đột xuất không thể đặt lên sân (hoặc bị DISABLED trước trận). Theo Mục 10.3.1 & 10.3.4 (tr. 83–85), điều gì xảy ra?",
    options: [
      "4 bóng Pre-load của Robot đó được đặt giữa LOADING ZONE sát thành sân; đội vẫn ĐƯỢC nhận điểm trận & RP của Liên minh nếu Robot đã pass Inspection và có ≥ 1 STUDENT DRIVE TEAM đứng trong ALLIANCE AREA.",
      "4 bóng Pre-load bị rút khỏi sân và đội chắc chắn nhận 0 điểm, 0 RP.",
      "Đội đồng minh được chất cả 8 bóng Pre-load lên Robot của họ.",
      "Trận đấu bị hoãn lại 15 phút để đội sửa xong Robot."
    ],
    answer: 0,
    ruleId: "SEC10-SETUP",
    refLabel: "Section 10.3.1 & Section 10.3.4 (tr. 83, 85)",
    explanation: "Mục 10.3.1 (tr. 83): Robot vắng mặt có 4 Pre-load đặt giữa LOADING ZONE sát thành sân. Mục 10.3.4 (tr. 85): Đội vẫn nhận điểm trận & RP nếu Robot đã pass Inspection VÀ có tối thiểu 1 STUDENT DRIVE TEAM có mặt trong ALLIANCE AREA!"
  },
  {
    id: "Q66",
    topic: "drive",
    difficulty: "Khó / Bẫy luật",
    question: "Sau khi còi khai cuộc AUTO đã vang lên được 10 giây, Drive Team mới phát hiện một bông FLOWER bị thiếu mất 1 quả POLLEN so với chuẩn setup. Đội có quyền yêu cầu đấu lại (Replay) vì ARENA FAULT không?",
    options: [
      "KHÔNG! Theo Mục 10.8.2 (tr. 97), trận đấu vô tình bắt đầu với bóng thiếu, hỏng hoặc đặt sai vị trí KHÔNG phải ARENA FAULT — Drive Team phải kiểm tra và báo FIELD STAFF TRƯỚC khi trận bắt đầu!",
      "CÓ, đó là lỗi setup của trọng tài nên chắc chắn được đấu lại trận.",
      "CÓ, nếu đội thua sát nút dưới 10 điểm.",
      "FIELD STAFF sẽ tạm dừng đồng hồ để đặt bù bóng vào FLOWER."
    ],
    answer: 0,
    ruleId: "SEC10-PENALTY",
    refLabel: "Section 10.8.2 SCORING ELEMENT Logistics (tr. 97)",
    explanation: "Mục 10.8.2 (tr. 97) cảnh báo thẳng: 'An ARENA FAULT is not called for MATCHES that accidentally begin with damaged SCORING ELEMENTS, the incorrect number of SCORING ELEMENTS, or incorrectly placed SCORING ELEMENTS.' Hãy luôn kiểm tra sân trước giờ G!"
  },
  {
    id: "Q67",
    topic: "drive",
    difficulty: "Cơ bản",
    question: "Trong trận đấu, nếu 1 quả POLLEN vàng và 1 quả NECTAR Đỏ cùng văng ra khỏi thành sân, nhân sự sân sẽ xử lý 2 quả này khác nhau như thế nào theo Mục 10.8.2 (tr. 97)?",
    options: [
      "Quả POLLEN được FIELD STAFF thả trực tiếp trở lại mặt sân ở chỗ gần nhất thuận tiện; còn quả NECTAR Đỏ được trả về cho DRIVE TEAM Đỏ để Human Player tự thả lại theo luật G427.",
      "Cả 2 quả đều bị loại bỏ khỏi trận đấu tới hết giờ.",
      "Cả 2 quả đều được FIELD STAFF ném trực tiếp vào CELL của HIVE.",
      "Cả 2 quả đều trả về cho Human Player Đỏ."
    ],
    answer: 0,
    ruleId: "SEC10-PENALTY",
    refLabel: "Section 10.8.2 (tr. 97) & Rule G427 (tr. 117)",
    explanation: "Mục 10.8.2 (tr. 97): POLLEN văng ra sân → FIELD STAFF đưa lại vào sân sớm nhất ở vị trí gần nhất an toàn; NECTAR văng ra sân → trả lại cho DRIVE TEAM của Liên minh màu đó để đưa lại vào sân qua LOADING ZONE theo Mục 11.4.6 (G427)."
  },
  {
    id: "Q68",
    topic: "fouls",
    difficulty: "Thực chiến",
    question: "Theo định nghĩa khung thời lượng & ý định xử phạt tại Mục 10.6 (tr. 92), mốc thời gian của MOMENTARY, CONTINUOUS và điều kiện xác định hành vi STRATEGIC là gì?",
    options: [
      "MOMENTARY = dưới ~3 giây; CONTINUOUS = trên ~10 giây; hành động vô tình KHÔNG là STRATEGIC trừ khi đội đã bị trọng tài nhắc cảnh cáo nhiều lần mà vẫn lặp lại.",
      "MOMENTARY = dưới 5 giây; CONTINUOUS = trên 15 giây; mọi va chạm đều mặc định là STRATEGIC.",
      "MOMENTARY = dưới 1 giây; CONTINUOUS = trên 3 giây; chỉ lỗi trong 30s cuối mới bị tính STRATEGIC.",
      "MOMENTARY = 1 lần trong giải; CONTINUOUS = 2 trận liên tiếp."
    ],
    answer: 0,
    ruleId: "SEC10-PENALTY",
    refLabel: "Section 10.6 Rule Violations (tr. 92)",
    explanation: "Mục 10.6 (tr. 92): MOMENTARY = ít hơn ~3 giây; CONTINUOUS = lâu hơn ~10 giây; REPEATED = xảy ra nhiều hơn 1 lần trong 1 trận; STRATEGIC = cố tình/liều lĩnh nhằm trục lợi (tai nạn bất ngờ KHÔNG là STRATEGIC, nhưng nếu tái diễn sau nhiều lần cảnh cáo thì sẽ bị xét STRATEGIC!)."
  },
  {
    id: "Q69",
    topic: "fouls",
    difficulty: "Khó / Bẫy luật",
    question: "Theo Mục 10.6.1 & Table 10-5 (tr. 93–94), khi nào các Thẻ Vàng & cảnh cáo được xóa sạch, và nếu một đội bị rút Thẻ Vàng ở khoảng GIỮA Vòng loại và Vòng Playoff thì thẻ đó áp vào đâu?",
    options: [
      "Thẻ Vàng & cảnh cáo G301 bị xóa sau Practice, sau Vòng loại và sau Playoff bảng (các cảnh cáo khác của Head Ref vẫn mang từ Vòng loại sang Playoff); thẻ rút giữa Vòng loại & Playoff áp vào trận Playoff ĐẦU TIÊN của cả Liên minh!",
      "Mọi Thẻ Vàng và mọi cảnh cáo đều giữ nguyên từ Practice tới tận trận Chung kết.",
      "Thẻ rút giữa Vòng loại và Playoff không có trận đấu nên bị hủy bỏ.",
      "Tất cả cảnh cáo của Head Ref đều tự động xóa hết trước vòng Playoff."
    ],
    answer: 0,
    ruleId: "SEC10-PENALTY",
    refLabel: "Section 10.6.1 & Table 10-5 (tr. 93–94)",
    explanation: "Mục 10.6.1 & Table 10-5 (tr. 93–94): YELLOW CARDS và G301 warnings bị xóa sau Practice, sau Vòng loại và sau Playoff bảng, NHƯNG các verbal warnings khác của Head Ref vẫn mang từ Vòng loại sang Playoff! Thẻ rút giữa Vòng loại và Playoff áp vào trận Playoff 1 của cả Liên minh."
  },
  {
    id: "Q70",
    topic: "robot",
    difficulty: "Cơ bản",
    question: "Khi thiết kế cơ cấu thu bóng (intake) và lập trình tự hành (AUTO) cho mùa BIOBUZZ, dung sai kích thước sân đấu chuẩn (Mục 9.1) và đặc tính hình học bóng POLLEN/NECTAR (Mục 9.8) là gì?",
    options: [
      "Sân đấu có dung sai chung ±1 inch (±2.5 cm), và bóng nhựa Gopher ResisDent™ KHÔNG tròn hoàn hảo, có sai lệch kích thước nên cơ cấu & code phải chừa dung sai.",
      "Sân đấu chính xác tuyệt đối ±0.05 inch và mọi quả bóng đều tròn hoàn hảo 100%.",
      "Sân đấu có dung sai ±5 inch và bóng làm bằng xốp mềm dễ rách.",
      "Chỉ giải quốc tế mới có dung sai ±1 inch, giải khu vực chính xác tuyệt đối."
    ],
    answer: 0,
    ruleId: "SEC9-HIVE",
    refLabel: "Section 9.1 (tr. 63) & Section 9.8 (tr. 74)",
    explanation: "Mục 9.1 (tr. 63): Mọi kích thước danh nghĩa của sân BIOBUZZ mang dung sai ±1 in. (±2.5 cm). Mục 9.8 (tr. 74): POLLEN (~2.8\") và NECTAR (~3.6\") không tròn hoàn hảo và có biến thiên kích thước — cơ khí phải thiết kế intake đàn hồi và lập trình nên dùng AprilTags / cảm biến thay vì chạy mù theo thời gian!"
  }
];

// ============================================================================
// FLASHCARDS ÔN TẬP NHANH (24 THẺ PHÂN NHÓM TOÀN BỘ SÁCH LUẬT TU13)
// ============================================================================
window.FTC_FLASHCARDS = [
  { id: "fc01", cat: "scoring", front: "Thời lượng 3 giai đoạn của 1 trận BIOBUZZ?", back: "30s AUTO → 8s Chuyển tiếp (Robot đứng yên hoàn toàn, G403) → 2:00 TELEOP.", ruleId: "G403", page: 85 },
  { id: "fc02", cat: "scoring", front: "Tổng số bóng & kích thước POLLEN vs. NECTAR?", back: "40 POLLEN vàng (~2.8 in. / 7.1 cm) + 8 NECTAR đỏ + 8 NECTAR xanh (~3.6 in. / 9.1 cm). Tổng 56 bóng.", ruleId: "G407", page: 74 },
  { id: "fc03", cat: "scoring", front: "Điểm số HIVE TIP, Bóng trong CELL, Bottom NECTAR, Owned FLOWER & GARDEN?", back: "HIVE TIP = 20đ · Bóng còn trong CELL = 2đ · Bottom NECTAR = 5đ · Bóng trong FLOWER sở hữu = 2đ/quả · GARDEN = 1đ/quả.", ruleId: "G417", page: 91 },
  { id: "fc04", cat: "scoring", front: "3 mốc Ranking Points (RP) phụ ở Vòng loại là gì?", back: "SWARM RP: LEAVE+PARK ≥ 16đ (+1 RP) · POLLINATOR 1: ≥ 4 TIPS (+1 RP) · POLLINATOR 2: ≥ 7 TIPS (+1 RP). Thắng = 3 RP, Hòa = 1 RP.", ruleId: "G304", page: 91 },
  { id: "fc05", cat: "scoring", front: "Ai SỞ HỮU FLOWER và điểm tính thế nào?", back: "Liên minh có NECTAR màu mình ở TRÊN CÙNG trong vùng ghi điểm sở hữu FLOWER → ăn 2đ cho MỌI POLLEN & NECTAR (cả 2 màu) trong FLOWER đó! NECTAR dưới cùng ăn 5đ Bottom Bonus.", ruleId: "G410", page: 88 },
  { id: "fc06", cat: "scoring", front: "AprilTags BIOBUZZ: họ tag, kích thước & dãy ID trên 4 CELL?", back: "Họ 36h11, 3.25 in. vuông dưới đáy CELL: Đỏ xa khán giả 30–33 · Đỏ khán giả 34–37 · Xanh khán giả 38–41 · Xanh xa khán giả 42–45.", ruleId: "R702", page: 76 },
  { id: "fc07", cat: "fouls", front: "Số bóng tối đa 1 Robot được CONTROL cùng lúc (G407)?", back: "Tối đa 4 quả (POLLEN + NECTAR). Lặp lại việc giữ ≥5 quả bị phạt STRATEGIC (MAJOR FOUL + YELLOW CARD) dù có cơ cấu tự lọc nhả ra!", ruleId: "G407", page: 108 },
  { id: "fc08", cat: "fouls", front: "Khi nào được bỏ NECTAR vào FLOWER & mức phạt nếu bỏ sớm (G410)?", back: "CHỈ trong 60 giây cuối (mốc 1:00 trên đồng hồ sân). Bỏ sớm → MAJOR FOUL (+20đ) cho MỖI QUẢ NECTAR (vẫn tính điểm nhưng phạt nặng!).", ruleId: "G410", page: 110 },
  { id: "fc09", cat: "fouls", front: "Luật G409 cấm hứng bóng từ HIVE quy định cụ thể thế nào?", back: "Cấm hứng hoặc làm chệch hướng bóng đổ ra từ HIVE bị TIP cho đến khi bóng chạm thứ khác ngoài Robot (tức phải chạm mặt sàn TILE trước!).", ruleId: "G409", page: 109 },
  { id: "fc10", cat: "fouls", front: "PINNING (G421): giới hạn mấy giây & cách reset bộ đếm?", back: "Tối đa 3 giây; quá hạn phạt MAJOR FOUL (+20đ) và CỘNG THÊM 1 MAJOR FOUL mỗi 3 giây! Reset chỉ khi tách ≥ 2 ft. (~61 cm) HƠN 3 giây.", ruleId: "G421", page: 115 },
  { id: "fc11", cat: "fouls", front: "Human Player mở khóa 5 NECTAR & thả vào sân thế nào (G426–G427)?", back: "1 NECTAR / mỗi HIVE TIP màu mình, hoặc mở hết ở 1:00 cuối. Thả tay không vào LOADING ZONE, bóng PHẢI chạm TILE trước khi chạm Robot/sân!", ruleId: "G427", page: 117 },
  { id: "fc12", cat: "fouls", front: "DRIVE COACH được làm gì & CẤM làm gì trong trận (G423–G424)?", back: "CẤM cầm tay cầm gamepad (G423) & CẤM chạm bóng (G424). ĐƯỢC cầm/sửa máy DS, chọn OpMode, bấm INIT / Start / Stop trên app DS!", ruleId: "G423", page: 116 },
  { id: "fc13", cat: "fouls", front: "Khác biệt giữa Thẻ Đỏ / DQ ở Vòng loại vs. Vòng Playoff?", back: "Vòng loại (T601): chỉ đội bị DQ nhận 0đ & 0 RP (đồng minh KHÔNG bị ảnh hưởng). Playoff (Sec 10.6.3 & 13.7): Thẻ Vàng/Đỏ & DQ áp lên CẢ LIÊN MINH!", ruleId: "T601", page: 155 },
  { id: "fc14", cat: "fouls", front: "Giới hạn tích trữ bóng (Hoarding — G411) là bao nhiêu quả?", back: "Một Liên minh không được ngăn đối thủ tiếp cận nhiều hơn 8 SCORING ELEMENTS (vd: gom >8 bóng vào góc/GARDEN rồi chắn).", ruleId: "G411", page: 110 },
  { id: "fc15", cat: "robot", front: "Kích thước xuất phát (R102) & Mở rộng tối đa (R105)?", back: "Xuất phát: 18 × 18 × 18 in. (pre-load được nhô ngoài). Mở rộng tối đa: 18 × 24 × 29 in. CAO — PHẢI chặn cứng bằng CƠ KHÍ (chỉ chặn bằng code là rớt Inspection!).", ruleId: "R105", page: 123 },
  { id: "fc16", cat: "robot", front: "Giới hạn Motor, Servo, Khối lượng & Pin chính (R104, R502–R503, R601)?", back: "Tối đa 8 Motor (R501) + 8 Servo (R502: ≤8W & ≤4A @6V; Linear ≤1A) tính gộp MỌI cấu hình. Không giới hạn cân nặng. Đúng 1 Pin chính 12V NiMH (Table 12-4).", ruleId: "R503", page: 134 },
  { id: "fc17", cat: "robot", front: "Tiết diện dây điện tối thiểu (AWG — Table 12-8) & luật chập dây?", back: "18 AWG: Nguồn 12V & Motor chính · 22 AWG: Servo, LED, Core Hex/TETRIX · 28 AWG: Tín hiệu ≤1A. CẤM chập nhiều dây nhỏ song song thay 1 dây lớn!", ruleId: "R609", page: 138 },
  { id: "fc18", cat: "robot", front: "Bộ xử lý Vision lập trình được DUY NHẤT hợp lệ theo R702?", back: "CHỈ Limelight Vision Limelight 3A (LL_3A). OpenMV Cam, Luxonis OAK-1 và Limelight 3G đều BỊ CẤM! Cổng USB chỉ nhận webcam UVC 1 cảm biến (cấm stereo).", ruleId: "R702", page: 140 },
  { id: "fc19", cat: "robot", front: "Quy chuẩn Biển số đội (ROBOT SIGN — R401–R403)?", back: "Tối thiểu 2 biển cách nhau ≥90°, nền Đỏ/Xanh đặc ≥6.5 × 2.5 in., chữ số trắng cao ~2.25 in., viền ≥0.25 in., KHÔNG xếp chồng dọc, KHÔNG dùng LED/điện!", ruleId: "R401", page: 129 },
  { id: "fc20", cat: "robot", front: "Cài đặt Wi-Fi & Android bắt buộc trước Field Inspection (R704–R711)?", back: "Tên <số đội>-RC/-DS · Đổi mật khẩu Wi-Fi Control Hub · Tắt Bluetooth · Xóa mọi mạng Wi-Fi khác trên DS · Ngắt laptop & TẮT FTC Dashboard khi thi đấu!", ruleId: "R705", page: 143 },
  { id: "fc21", cat: "event", front: "Giới hạn Team PORTFOLIO (A201) & 3 giải BẮT BUỘC nộp Portfolio?", back: "1 bìa (không chấm) + ≤15 trang nội dung, Letter/A4, <15MB, từ 01/01/2026, không ghi tên đầy đủ HS, dùng AI phải credit. Bắt buộc cho: Inspire, Think, Control!", ruleId: "A201", page: 48 },
  { id: "fc22", cat: "event", front: "Quy định Phỏng vấn BGK (A205–A210)?", back: "Tối thiểu 10 phút (5 phút đầu không ngắt lời + Q&A), ≥2 STUDENT, tối đa 1 người lớn im lặng, CẤM chụp ảnh/quay phim/ghi âm!", ruleId: "A203", page: 49 },
  { id: "fc23", cat: "event", front: "Question Box (T301) & Xem lại Video (T401)?", back: "Tối đa 2 người, ÍT NHẤT 1 STUDENT đeo thẻ Drive Team. Head Ref quyết định cuối cùng, KHÔNG BAO GIỜ xem video/ảnh dưới mọi hình thức!", ruleId: "T301", page: 149 },
  { id: "fc24", cat: "event", front: "Sạc pin an toàn (E511), Check-in (I102) & Giờ đo sân (T405)?", back: "Sạc pin ≤3A/kênh, đầu phân cực, CẤM kẹp cá sấu · Check-in chậm nhất 45 phút trước Vòng loại (có ≥1 HS) · Giờ đo sân T405: CẤM lái CHASSIS và CẤM LAUNCH bóng!", ruleId: "E504", page: 40 }
];

// ============================================================================
// BẢNG TIÊU CHÍ GIẢI THƯỞNG CHÍNH THỨC (SECTION 6.3 · TABLES 6-2 ĐẾN 6-10)
// ============================================================================
window.FTC_AWARDS_GUIDE = [
  { name: "Inspire Award", group: "Giải danh giá nhất (60 / 30 / 15đ Advancement)", portfolio: true, page: 53, required: ["Bắt buộc nộp PORTFOLIO.", "Ứng cử viên mạnh ở ÍT NHẤT 1 giải trong cả 3 nhóm: MCI, TA và Think Award.", "Đội tích cực, hòa đồng, mọi thành viên đều đóng góp vào thành công chung.", "Chia sẻ được kinh nghiệm và kiến thức rõ ràng với BGK."] },
  { name: "Think Award", group: "Nhóm Tài liệu (Documentation · 12 / 6 / 3đ)", portfolio: true, page: 54, required: ["Bắt buộc nộp PORTFOLIO có ít nhất 1 chủ đề kỹ thuật: bằng chứng quy trình kỹ thuật (engineering process), bài học áp dụng lên Robot, so sánh các phương án lựa chọn, và/hoặc ứng dụng Toán học vào thiết kế/lập trình."] },
  { name: "Connect Award", group: "Nhóm Team Attributes — TA (12 / 6 / 3đ)", portfolio: false, page: 54, required: ["Trình bày kế hoạch phát triển kỹ năng thành viên gồm CẢ HAI: (A) mục tiêu học tập của đội, VÀ (B) các bước đã/sẽ làm để đạt mục tiêu đó. (Khuyến khích: kết nối chuyên gia STEM & cộng đồng kỹ sư)."] },
  { name: "Reach Award", group: "Nhóm Team Attributes — TA (12 / 6 / 3đ)", portfolio: false, page: 55, required: ["Trình bày rõ cả 3 yếu tố kế hoạch Outreach: mục tiêu, chiến lược, và cách hoạt động đó giúp phát triển cộng đồng FIRST.", "Chứng minh tuyển mới thành công đội thi, HLV, mentor hoặc tình nguyện viên chưa từng tham gia FIRST."] },
  { name: "Sustain Award", group: "Nhóm Team Attributes — TA (12 / 6 / 3đ)", portfolio: false, page: 55, required: ["Trình bày kế hoạch bền vững dài hạn (tài chính, kế hoạch mùa giải và/hoặc mục tiêu dài hạn).", "Giải thích cách đội đo lường, rà soát và theo dõi tiến độ các kế hoạch bền vững đó."] },
  { name: "Innovate Award (RTX)", group: "Nhóm MCI (12 / 6 / 3đ)", portfolio: false, page: 56, required: ["Chứng minh năng lực kỹ thuật qua quá trình phát triển thiết kế.", "Thiết kế toàn Robot hoặc 1 cơ cấu có tính sáng tạo, độc đáo.", "Thiết kế sáng tạo phải ổn định, tin cậy và giúp đạt mục tiêu trận đấu trong đa số trận."] },
  { name: "Control Award", group: "Nhóm MCI (12 / 6 / 3đ)", portfolio: true, page: 56, required: ["Bắt buộc nộp PORTFOLIO tóm tắt đủ 3 phần: linh kiện phần cứng/phần mềm điều khiển, bài toán từng hệ thống giải quyết, và chức năng của chúng (không cần in toàn bộ code).", "Sử dụng ít nhất 1 giải pháp phần cứng/phần mềm có phản hồi ngoại vi (external feedback / cảm biến) để cải thiện hiệu suất Robot."] },
  { name: "Design Award", group: "Nhóm MCI (12 / 6 / 3đ)", portfolio: false, page: 57, required: ["Mô tả hoặc chứng minh Robot tinh gọn, hiệu quả (dễ chế tạo & vận hành) và/hoặc thực tế, dễ bảo trì.", "Xét thiết kế của TOÀN BỘ Robot hoặc quy trình chi tiết tạo ra nó — không chỉ 1 chi tiết đơn lẻ."] },
  { name: "Compass Award", group: "Giải cá nhân tri ân Mentor (0đ Advancement · Tùy chọn)", portfolio: false, page: 58, required: ["Học sinh đề cử HLV/Mentor qua video dài 40–60 giây (tối đa 60s tính cả credit).", "Định dạng .mp4/.mov/.avi/.wmv (không nhận link streaming), nhạc có bản quyền/cho phép và ghi credit rõ ràng."] }
];

// ============================================================================
// GIÁO TRÌNH 5 BUỔI DẠY ĐỘI + CHECKLIST THỰC CHIẾN
// ============================================================================
window.FTC_TEACHING = {
  curriculum: [
    {
      session: "Buổi 1",
      duration: "30–40 phút",
      audience: "Toàn đội (All Members)",
      title: "Tổng quan BIOBUZZ, Sân đấu, Tính điểm & Chiến thuật RP",
      objectives: [
        "Hiểu rõ mục tiêu trò chơi BIOBUZZ™ (HIVE TIP, FLOWER Ownership, GARDEN, LEAVE & PARK).",
        "Nắm kích thước POLLEN (2.8 in.) vs NECTAR (3.6 in.), phân bổ 56 quả bóng ban đầu và bản đồ 6×6 ô TILE.",
        "Thuộc bảng điểm Table 10-2 & 3 mốc RP (SWARM ≥16đ, POLLINATOR 1 ≥4 TIPS, POLLINATOR 2 ≥7 TIPS).",
        "Nắm tinh thần 'Spirit of the Rule' mùa 2026–2027 & 4 điều Hợp đồng Liêm chính CIC (Section 1.5)."
      ],
      keyRules: ["CIC", "G304", "G410", "G417"],
      suggestedQuizTopic: "scoring"
    },
    {
      session: "Buổi 2",
      duration: "45 phút",
      audience: "Drive Team (Driver, Human Player, Drive Coach) & Lập trình",
      title: "Luật Thực chiến trên sân: Pre-MATCH, AUTO, Chuyển tiếp & Lỗi dễ mất điểm nhất",
      objectives: [
        "Thuộc lòng 8 bước đặt Robot Pre-MATCH (G304) & bật timer 30s AUTO + INIT (G305).",
        "Hiểu ranh giới nửa sân AUTO (A-B-C Đỏ / D-E-F Xanh — G402) và lỗi servo giật trong 8s chuyển tiếp (G403).",
        "Nắm 6 luật đặc thù BIOBUZZ dễ dính lỗi nhất: G407 (max 4 bóng), G408 (cấm NECTAR đối thủ), G409 (cấm hứng bóng rơi từ HIVE), G410 (NECTAR vào FLOWER chỉ 60s cuối), G417 (HIVE), G418 (FLOWER).",
        "Thực hành quy trình Human Player mở khóa & thả NECTAR chạm TILE LOADING ZONE (G426–G427) và phân vai Drive Coach (G423–G424)."
      ],
      keyRules: ["G304", "G402", "G403", "G407", "G409", "G410", "G426", "G427"],
      suggestedQuizTopic: "drive"
    },
    {
      session: "Buổi 3",
      duration: "35 phút",
      audience: "Drive Team & Đội trưởng",
      title: "Va chạm, Hệ thống Lỗi phạt, Thẻ Vàng/Đỏ & Question Box",
      objectives: [
        "Phân biệt MINOR FOUL (+5đ), MAJOR FOUL (+20đ), YELLOW CARD (2 thẻ = RED CARD), DISABLED & DISQUALIFIED (Vòng loại vs Playoff!).",
        "Thực hành đếm 3 giây PINNING và cách lùi ≥ 2 ft. > 3 giây để reset (G421).",
        "Hiểu luật chống gài bẫy G204, luật va chạm/lật/hư hại G419–G420 và nguy cơ Thẻ Đỏ từ G205.",
        "Tập diễn tập xử lý sự cố tại Question Box (T301–T303, T401 không xem video, T201 khi nào mới được Replay)."
      ],
      keyRules: ["G204", "G205", "G419", "G420", "G421", "T201", "T301", "T401"],
      suggestedQuizTopic: "fouls"
    },
    {
      session: "Buổi 4",
      duration: "45–60 phút",
      audience: "Ban Cơ khí, Điện & Lập trình",
      title: "Thiết kế đúng luật & Vượt qua Inspection ngay lần đầu (Section 3 & 12)",
      objectives: [
        "Kiểm tra cứng kích thước 18×18×18 in. (R102) & mở rộng 18×24×29 in. CAO có chặn cơ khí (R105).",
        "Rà soát danh sách Motor (R501), Servo ≤8W & ≤4A @6V (R502), tổng 8 motor/8 servo trên mọi cấu hình (R503/I302), COTS 1 DoF (R303).",
        "Đấu điện chuẩn: 1 Pin 12V NiMH (R601), 1 Main Power Switch có bảo vệ (R603), dây 18/22/28 AWG & màu dây (R609–R610), dây nối đất điện trở (R605).",
        "Cấu hình Control Hub, Limelight 3A (R702), tắt FTC Dashboard (R704), đặt tên & cài đặt Android (R705/R711), biển số ROBOT SIGN (R401–R403) và 7 trường hợp Re-Inspection (I303)."
      ],
      keyRules: ["I301", "I303", "R102", "R105", "R401", "R502", "R503", "R601", "R609", "R702", "R704"],
      suggestedQuizTopic: "robot"
    },
    {
      session: "Buổi 5",
      duration: "35 phút",
      audience: "Toàn đội, Nhóm Media/Portfolio & Mentor",
      title: "An toàn sự kiện, Pit, Portfolio, Phỏng vấn BGK & Chiến lược Thăng hạng",
      objectives: [
        "Thống nhất nội quy an toàn Pit: kính bảo hộ chắn bên, giày kín mũi (E101), cấm phát Wi-Fi/Hotspot/Bluetooth (E301), sạc pin ≤3A không kẹp cá sấu (E511), giờ đo sân T405.",
        "Chuẩn hóa Team PORTFOLIO đúng luật A201 (1 bìa + ≤15 trang, <15MB, từ 01/01/2026, ẩn họ tên đầy đủ học sinh, ghi credit AI nếu dùng).",
        "Tập dượt Initial Interview ≥ 10 phút (5 phút trình bày + Q&A từ Question Bank), nguyên tắc 1 người lớn im lặng & cấm ghi hình (A205–A210).",
        "Hiểu bảng điểm Advancement Points (Table 4-1: Inspire #1 = 60đ, Playoff #1 = 40đ) & quy tắc Alliance Selection (T701–T703)."
      ],
      keyRules: ["I102", "E101", "E301", "E504", "A201", "A203", "ADV", "T405", "T601"],
      suggestedQuizTopic: "event_awards"
    }
  ],

  checklists: {
    prematch: [
      { id: "pm1", text: "ROBOT SIGNS gắn chắc ≥ 2 mặt (≥90°), ĐÚNG MÀU Liên minh Đỏ/Xanh của trận này", ref: "G303.D · R402" },
      { id: "pm2", text: "Robot nằm HOÀN TOÀN bên nửa sân đội mình (A-B-C Đỏ / D-E-F Xanh), không nhô quá thành sân", ref: "G304.A" },
      { id: "pm3", text: "Robot CHẠM thành sân (perimeter wall), KHÔNG chạm FLOWER, KHÔNG đè vào LOADING ZONE", ref: "G304.C–E" },
      { id: "pm4", text: "Robot nằm gọn khối 18 × 18 × 18 in. (tự giữ dáng); không bỏ quên thước căn chỉnh/dụng cụ trên sân", ref: "G303.C · G304.F" },
      { id: "pm5", text: "Tiếp xúc ĐÚNG 4 quả POLLEN pre-load (đặt trong/trên Robot hoặc trên TILE chạm Robot, bên nửa sân mình)", ref: "G304.G" },
      { id: "pm6", text: "Kiểm tra nhanh mặt sân có đủ bóng, bóng không vỡ/đặt sai — nếu sai PHẢI báo FIELD STAFF TRƯỚC trận!", ref: "Sec 10.8.2" },
      { id: "pm7", text: "Ngắt kết nối mọi laptop lập trình; tắt FTC Dashboard; đã chọn OpMode + bật timer 30s AUTO + bấm INIT + đứng yên", ref: "G304.H · G305 · R704" },
      { id: "pm8", text: "Đủ thẻ DRIVE TEAM / DRIVE COACH đeo trên thắt lưng; quấn gọn dây tay cầm không để thõng vào sân!", ref: "Sec 10.3.2 · G425" }
    ],
    inspection: [
      { id: "in1", text: "Robot + mọi cấu hình lắp đổi vừa hộp 18 × 18 × 18 in. (tự đỡ không tì hộp)", ref: "I301 · R102 · R103" },
      { id: "in2", text: "Khi duỗi cơ khí hết cỡ (không dùng code chặn!), Robot luôn ≤ 18 × 24 × 29 in. CAO", ref: "R105.A–B" },
      { id: "in3", text: "Không cạnh sắc, không vật nặng rời, lấy bóng & nhấc Robot ra được khi TẮT nguồn", ref: "R201 · R203" },
      { id: "in4", text: "Tổng TẤT CẢ cấu hình ≤ 8 Motor (Table 12-1) & ≤ 8 Servo (≤8W & ≤4A @6V; mang sẵn datasheet nếu cần)", ref: "I302 · R501–R503" },
      { id: "in5", text: "Đúng 1 Pin chính 12V NiMH (Table 12-4) + cầu chì 20A nguyên bản + đúng 1 Main Power Switch hợp lệ được che chắn", ref: "R601 · R603 · R604" },
      { id: "in6", text: "Đấu dây đúng 18 / 22 / 28 AWG, đúng màu bus 12V/+5V, khung cách điện (nối đất chỉ dùng dây điện trở Table 12-6)", ref: "R605 · R609 · R610" },
      { id: "in7", text: "Tên <số đội>-RC & -DS, đã đổi mật khẩu Wi-Fi Control Hub, Bluetooth TẮT, DS đã quên mọi Wi-Fi khác, tay cầm có dây USB", ref: "R705 · R711 · R904" },
      { id: "in8", text: "2 bộ biển số Đỏ & Xanh (≥ 6.5 × 2.5 in., chữ số trắng cao ~2.25 in., viền ≥ 0.25 in., không xếp dọc, không LED)", ref: "R401–R403" }
    ]
  }
};
