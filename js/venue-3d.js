// ============================================================================
// SA BÀN 3D / 2D TƯƠNG TÁC TOÀN CẢNH NGÀY THI FTC BIOBUZZ™ 2026–2027 (TU13)
// 100% hoạt động offline (pure Canvas 3D isometric + HTML 3D-projected hotspots)
// Mọi thông số, quy trình, điểm số bám sát BIOBUZZ_Competition_Manual_TU13.pdf
// ============================================================================

(function () {
  const VENUE_STATIONS = [
    {
      id: "field",
      order: 1,
      name: "Sân Thi Đấu Robot",
      shortTag: "2v2 BIOBUZZ · 2:30",
      badgeColor: "#3B82F6",
      glowColor: "rgba(59, 130, 246, 0.38)",
      pos: { x: 0, z: 0, h: 1.9 },
      camYaw: -0.68,
      eyebrow: "TRỤ CỘT 1 · THI ĐẤU ROBOT TRÊN SÂN",
      quickIntro:
        "Trung tâm sôi động nhất nhà thi đấu! Mỗi trận có 2 Liên minh (Đỏ vs. Xanh, mỗi bên 2 Robot của 2 đội bắt cặp ngẫu nhiên) cùng phối hợp ghi điểm trong 2 phút 30 giây.",
      whatHappens: [
        { title: "Nhịp thi đấu 2 phút 30 giây", text: "30 giây AUTO tự hành bằng code → 8 giây chuyển tiếp → 2 phút TELEOP (2 học sinh lái tay cầm + 1 Human Player thả NECTAR)." },
        { title: "Ghi điểm HIVE & 4 bông hoa FLOWER", text: "Bắn bóng POLLEN & NECTAR làm lật tổ ong HIVE (+20đ/lần & mở khóa NECTAR), rồi tranh quyền sở hữu 4 FLOWER trong 60 giây cuối." },
        { title: "Săn 6 Ranking Points & Playoff", text: "Mỗi trận Vòng loại có thể kiếm tối đa 6 RP để leo bảng xếp hạng, bước vào Chọn Liên minh & Playoff loại trực tiếp kép." }
      ],
      impactStat: "Vô địch Playoff = 40đ · Vòng loại = tối đa 16đ Thăng hạng (Table 4-1, tr. 28)",
      whoLeads: ["Drive Team (tối đa 4 người)", "Lập trình & Vision", "Cơ khí & Điện"],
      figureId: "fig_9_1_arena",
      pdfPage: 62,
      pdfTitle: "Section 8: Game Overview — BIOBUZZ",
      primaryAction: { label: "Học Bài 1: Luật chơi BIOBUZZ", type: "rule", target: "SEC8" },
      secondaryAction: { label: "Mở Sân & Tính điểm", type: "view", target: "field" }
    },
    {
      id: "pit",
      order: 2,
      name: "Khu Gian Hàng (Team Pit)",
      shortTag: "3×3×3m · Sửa Robot & Đón BGK",
      badgeColor: "#F59E0B",
      glowColor: "rgba(245, 158, 11, 0.38)",
      pos: { x: -4.9, z: -0.3, h: 1.85 },
      camYaw: -0.32,
      eyebrow: "TRỤ CỘT 4 · GIAN HÀNG ĐỘI & PHỎNG VẤN PIT",
      quickIntro:
        "“Ngôi nhà” của đội suốt cả ngày thi (kích thước tối đa khoảng 10×10×10 ft ≈ 3×3×3m, Mục 5.5 tr. 38) — vừa là xưởng kỹ thuật sửa Robot, vừa là gian trưng bày thương hiệu đội để đón Ban Giám Khảo & đội bạn!",
      whatHappens: [
        { title: "Trưng bày bản sắc & nguyên mẫu", text: "Gắn biển số đội, poster mùa giải, nguyên mẫu (prototypes) cũ–mới, sổ thiết kế và ảnh hoạt động cộng đồng STEM." },
        { title: "Đón BGK phỏng vấn Pit (Mục 6.1.3)", text: "BGK sẽ bất ngờ ghé gian hàng hỏi sâu về cơ khí, code & outreach — cơ hội trình diễn sản phẩm thật ngay tại chỗ." },
        { title: "Xưởng sửa Robot & An toàn Pit", text: "Đeo kính bảo hộ 100% (E101), sạc pin ≤ 3A không kẹp cá sấu (E511), tắt mọi Wi-Fi/hotspot riêng (E301), tối đa 5 người ở Pit trong lễ (E702)." },
        { title: "Giao lưu Gracious Professionalism®", text: "Sẵn sàng cho đội bạn mượn ốc vít, pin, dụng cụ và trao đổi chiến thuật để tìm đồng minh ăn ý cho vòng Playoff." }
      ],
      impactStat: "1 trong 3 nguồn chấm giải chính của BGK (Figure 6-2, tr. 45)",
      whoLeads: ["Toàn đội luân phiên trực", "Cơ khí & Điện", "Truyền thông & Outreach"],
      figureId: "fig_6_2_portfolio",
      pdfPage: 38,
      pdfTitle: "Section 5.5: Team Pits & Safety",
      primaryAction: { label: "Xem luật An toàn Pit (E504)", type: "rule", target: "E504" },
      secondaryAction: { label: "Xem 9 Giải thưởng BGK", type: "view", target: "teach" }
    },
    {
      id: "judging",
      order: 3,
      name: "Phòng Thuyết Trình BGK",
      shortTag: "≥10 phút · 5p nói + Hỏi đáp",
      badgeColor: "#EC4899",
      glowColor: "rgba(236, 72, 153, 0.38)",
      pos: { x: 4.5, z: -3.2, h: 2.0 },
      camYaw: -1.18,
      eyebrow: "TRỤ CỘT 3 · THUYẾT TRÌNH & PHỎNG VẤN BAN GIÁM KHẢO",
      quickIntro:
        "Phòng gặp riêng Ban Giám Khảo (Initial Interview — Mục 6.1.2, tr. 46). Bắt buộc tham gia nếu muốn xét bất kỳ giải thưởng BGK nào (A203) — và mang lại số điểm thăng hạng CAO NHẤT giải!",
      whatHappens: [
        { title: "Thời lượng công bằng ≥ 10 phút (A205)", text: "5 phút đầu học sinh thuyết trình liền mạch KHÔNG bị ngắt lời (A207), phần thời gian còn lại trả lời câu hỏi mở của BGK." },
        { title: "100% Học sinh làm chủ (A204, A208)", text: "Ít nhất 2 học sinh cùng thuyết trình (đội ≥ 2 bạn). Tối đa 1 người lớn vào ngồi quan sát IM LẶNG — không nhắc bài." },
        { title: "Mang Robot & hỗ trợ thông dịch (A209)", text: "Được mang Robot, nguyên mẫu vào minh họa ('show & tell') và đăng ký thông dịch viên nếu khác ngôn ngữ." },
        { title: "Không bắt buộc có Robot vẫn xét giải", text: "Theo hộp cam A204 (tr. 49), ngay cả khi Robot chưa hoàn thiện, đội vẫn được tham gia phòng phỏng vấn và xét giải BGK." }
      ],
      impactStat: "Giải Nhất Inspire = 60đ Thăng hạng (CAO HƠN Vô địch Playoff = 40đ!)",
      whoLeads: ["Nhóm Thuyết trình & Ngoại giao", "Kỹ sư giải thích cơ khí/code", "Mọi học sinh trong đội"],
      figureId: "fig_6_3_interview",
      pdfPage: 46,
      pdfTitle: "Section 6.1.2: Initial Interview Timeline",
      primaryAction: { label: "Xem luật Phỏng vấn & Portfolio (A201)", type: "rule", target: "A201" },
      secondaryAction: { label: "Xem tiêu chí 9 Giải thưởng", type: "view", target: "teach" }
    },
    {
      id: "portfolio",
      order: 4,
      name: "Hồ Sơ Kỹ Thuật (Portfolio)",
      shortTag: "1 Bìa + 15 Trang · < 15MB",
      badgeColor: "#8B5CF6",
      glowColor: "rgba(139, 92, 246, 0.38)",
      pos: { x: 4.9, z: 0.7, h: 1.95 },
      camYaw: -1.02,
      eyebrow: "TRỤ CỘT 2 · HỒ SƠ KỸ THUẬT (TEAM PORTFOLIO)",
      quickIntro:
        "Cuốn “hồ sơ tinh hoa” tóm gọn toàn bộ quá trình chế tạo Robot, lập trình, chiến lược tài chính và lan tỏa STEM của đội từ ngày 01/01/2026 (A201, tr. 48).",
      whatHappens: [
        { title: "Giới hạn 1 Bìa + 15 Trang (A201)", text: "Đúng 1 trang bìa (ghi số đội, không chấm nội dung) + tối đa 15 trang nội dung khổ Letter/A4, file số < 15 MB." },
        { title: "Bắt buộc cho 3 giải thưởng lớn", text: "Phải nộp Portfolio mới đủ điều kiện tranh giải Inspire (60đ), Think và Control; 5 giải còn lại không bắt buộc nhưng rất có lợi." },
        { title: "Bảo mật học sinh & không dùng QR/link", text: "Chỉ ghi tên + chữ cái đầu họ (vd: Minh A.), không ghi họ tên đầy đủ; BGK không bấm link/video ngoài nên sơ đồ phải rõ ngay trên trang." },
        { title: "Nộp đúng hạn & để bản dự phòng ở Pit", text: "Nộp theo hướng dẫn BTC (hoặc bản in tại Initial Interview, A202) và đặt thêm 1 bản tại Gian hàng Pit." }
      ],
      impactStat: "Bắt buộc cho Inspire (60đ), Think (12đ) & Control (12đ) — Mục 6.3",
      whoLeads: ["Thiết kế đồ họa & Viết nội dung", "Kỹ sư CAD/Code cung cấp số liệu", "Quản lý dự án"],
      figureId: "fig_6_1_awards",
      pdfPage: 48,
      pdfTitle: "Rule A201: Team PORTFOLIO Requirements",
      primaryAction: { label: "Đọc chi tiết luật Portfolio (A201)", type: "rule", target: "A201" },
      secondaryAction: { label: "Mở PDF gốc · tr.48", type: "pdf", target: 48 }
    },
    {
      id: "inspection",
      order: 5,
      name: "Trạm Kiểm Định & Check-in",
      shortTag: "Check-in 45p · Hộp 18×18×18\"",
      badgeColor: "#10B981",
      glowColor: "rgba(16, 185, 129, 0.38)",
      pos: { x: -4.2, z: -3.5, h: 1.9 },
      camYaw: -0.45,
      eyebrow: "CỬA ẢI BẮT BUỘC BUỔI SÁNG · CHECK-IN & INSPECTION",
      quickIntro:
        "Trước khi được phép ra sân thi đấu chính thức, đội phải làm thủ tục Check-in đúng giờ (I102) và đưa Robot vượt qua 2 bài kiểm định an toàn & kỹ thuật (Section 3.3, tr. 23–25).",
      whatHappens: [
        { title: "Check-in đúng giờ (I102)", text: "Người lớn của đội báo danh tại Pit Admin chậm nhất 45 phút trước Qualification MATCHES và phải có ≥ 1 học sinh đã có mặt." },
        { title: "Cổng 1 — Robot Inspection (Cơ khí & Điện)", text: "Lọt hộp 18×18×18\" (R102), vươn cơ khí ≤ 18×24×29\" cao (R105), ≤ 8 motor & 8 servo (R503), bảng số 2 mặt, dây 18/22/28 AWG." },
        { title: "Cổng 2 — Field Inspection (Phần mềm)", text: "Kiểm tên Wi-Fi `<số đội>-RC`, đã đổi mật khẩu mặc định (R709), tắt Bluetooth & FTC Dashboard (R704), tay cầm có dây (R904)." },
        { title: "Tái kiểm định khi sửa Robot (I303)", text: "Mọi thay đổi lớn về kích thước, cơ cấu hoặc an toàn sau khi đã pass đều phải xin Inspector kiểm tra lại." }
      ],
      impactStat: "Phải pass Inspection mới được đá Qualification & Playoff (Mục 3.3)",
      whoLeads: ["Cơ khí & Điện", "Lập trình viên", "Mentor (Check-in)"],
      figureId: "fig_12_1_expansion",
      pdfPage: 22,
      pdfTitle: "Section 3: Eligibility & Robot Inspection",
      primaryAction: { label: "Mở Checklist Tự kiểm định Robot", type: "view", target: "teach" },
      secondaryAction: { label: "Xem luật Kích thước R105", type: "rule", target: "R105" }
    },
    {
      id: "queuing",
      order: 6,
      name: "Xếp Hàng & Question Box",
      shortTag: "Đưa Robot ra sân · Hỏi trọng tài",
      badgeColor: "#EA580C",
      glowColor: "rgba(234, 88, 12, 0.36)",
      pos: { x: -4.2, z: 3.3, h: 1.75 },
      camYaw: -0.22,
      eyebrow: "LUỒNG DI CHUYỂN TRƯỚC & SAU MỖI TRẬN ĐẤU",
      quickIntro:
        "Khu kết nối giữa Gian hàng Pit và Sân đấu chính: nơi đội đẩy Robot ra chờ trận kế tiếp và là nơi đặt Question Box để đối thoại văn minh với Trọng tài trưởng.",
      whatHappens: [
        { title: "Di chuyển ra hàng chờ Queuing", text: "Đẩy Robot bằng xe đẩy lọt cửa 30\", không gắn loa hay động cơ tự đẩy (E601), đúng giờ lịch thi để không làm chậm trận (G301)." },
        { title: "Soi sân 5 giây trước còi khai cuộc", text: "Đặt Robot + 4 bóng Pre-load đúng luật (G304) và báo ngay nếu sân thiếu bóng TRƯỚC khi trận bắt đầu (Mục 10.8.2)." },
        { title: "Hỏi trọng tài tại Question Box (T301)", text: "Cử tối đa 2 người đeo thẻ Drive Team (ÍT NHẤT 1 HỌC SINH) ra hỏi Head Referee lịch sự theo đúng mã điều luật." },
        { title: "Quy tắc không xem video (T401)", text: "Phán quyết của Head Referee là cuối cùng và mọi nhân sự giải TUYỆT ĐỐI không xem video quay lại từ điện thoại." }
      ],
      impactStat: "Lịch nối tiếp đảm bảo nghỉ ≥ 5p (Vòng loại) / ≥ 8p (Playoff) — T406",
      whoLeads: ["Drive Team (Học sinh)", "Đội kỹ thuật đẩy Robot"],
      figureId: "fig_11_1_starting",
      pdfPage: 149,
      pdfTitle: "Rules T301–T401: Question Box & Head Referee",
      primaryAction: { label: "Xem luật Question Box (T301)", type: "rule", target: "T301" },
      secondaryAction: { label: "Checklist trước mỗi trận", type: "view", target: "teach" }
    },
    {
      id: "stage",
      order: 7,
      name: "Sân Khấu Trao Giải & Playoff",
      shortTag: "Chọn Liên minh · Inspire 60đ",
      badgeColor: "#06B6D4",
      glowColor: "rgba(6, 182, 212, 0.4)",
      pos: { x: 4.1, z: 3.5, h: 2.0 },
      camYaw: -0.95,
      eyebrow: "ĐỈNH CAO NGÀY THI · ALLIANCE SELECTION, PLAYOFF & GIẢI THƯỞNG",
      quickIntro:
        "Nơi diễn ra Lễ Khai mạc, lễ Chọn Liên minh (Alliance Selection), vòng Playoff nghẹt thở và Lễ Trao giải quyết định tấm vé thăng hạng lên cấp Quốc gia / FIRST Championship!",
      whatHappens: [
        { title: "Chọn Liên minh Playoff (T701–T702)", text: "Cử 1–2 học sinh đại diện lên sân khấu chọn đồng minh; đội đã từ chối lời mời sẽ không được Liên minh khác mời lại." },
        { title: "Playoff nhánh thắng – nhánh thua", text: "Thi đấu loại trực tiếp kép (Figure 13-2); đặc biệt Thẻ Vàng/Đỏ trong Playoff áp cho CẢ LIÊN MINH (Mục 10.6.3)." },
        { title: "Lễ trao 9 Giải BGK & Cúp sân đấu", text: "Vinh danh Inspire, Think, Connect, Reach, Sustain, Innovate, Control, Design, Compass cùng Vô địch/Á quân Robot." },
        { title: "Tổng Điểm Thăng hạng (Table 4-1)", text: "Cộng từ Vòng loại + Chọn Liên minh + Playoff + Giải BGK; bằng tổng điểm sẽ ưu tiên Điểm Giải BGK trước cả Playoff!" }
      ],
      impactStat: "Inspire 1st = 60đ · 2nd = 30đ · Playoff Vô địch = 40đ · Giải BGK 1st = 12đ",
      whoLeads: ["Cả đội (tối thiểu 1 đại diện ngồi lễ — E702)", "1–2 học sinh Alliance Selection"],
      figureId: "fig_4_1_adv_table",
      pdfPage: 28,
      pdfTitle: "Table 4-1: Advancement Points & Awards",
      primaryAction: { label: "Xem bảng Điểm Thăng hạng (ADV)", type: "rule", target: "ADV" },
      secondaryAction: { label: "Xem 9 Giải thưởng chi tiết", type: "view", target: "teach" }
    }
  ];

  // 4 Pillars comparison for complete beginners
  const FOUR_PILLARS = [
    {
      id: "field",
      color: "blue",
      badge: "Trên sân đấu",
      title: "1. Robot & Chiến thuật sân",
      points: "Vô địch Playoff: 40đ · Vòng loại: 2–16đ",
      summary: "Chế tạo Robot (lọt hộp 18\"), lập trình tự hành 30s AUTO + lái 2 phút TELEOP phối hợp 2v2 bắn lật HIVE & chiếm 4 FLOWER.",
      forWho: "Hợp với bạn thích cơ khí, 3D CAD, điện tử, lập trình Java/Vision, lái tay cầm."
    },
    {
      id: "portfolio",
      color: "purple",
      badge: "Hồ sơ tinh hoa",
      title: "2. Engineering Portfolio (15 trang)",
      points: "Bắt buộc cho Inspire (60đ), Think & Control",
      summary: "1 trang bìa + tối đa 15 trang kể câu chuyện kỹ thuật, thiết kế, thử nghiệm, tài chính & tác động cộng đồng của đội.",
      forWho: "Hợp với bạn thích thiết kế Canva/Figma, viết lách, chụp ảnh, quản lý dự án."
    },
    {
      id: "judging",
      color: "rose",
      badge: "Phòng BGK",
      title: "3. Thuyết trình & Phỏng vấn BGK",
      points: "Mở khóa toàn bộ 9 Giải thưởng BGK",
      summary: "Tối thiểu 10 phút trước BGK: 5 phút thuyết trình tự do không bị ngắt lời + hỏi đáp trực tiếp hoàn toàn do học sinh làm chủ.",
      forWho: "Hợp với bạn tự tin giao tiếp, kể chuyện, phản biện, tiếng Anh / trình bày."
    },
    {
      id: "pit",
      color: "amber",
      badge: "Gian hàng 3×3m",
      title: "4. Gian hàng Pit & Cộng đồng",
      points: "Chấm Pit Interview & giải Connect/Reach/Sustain",
      summary: "Trang trí gian hàng bản sắc đội, vận hành xưởng sửa Robot an toàn, đón BGK phỏng vấn Pit và kết nối lan tỏa STEM.",
      forWho: "Hợp với bạn thích tổ chức sự kiện, ngoại giao, trang trí, hỗ trợ đồng đội."
    }
  ];

  // 1-Day Tournament Timeline for complete beginners
  const DAY_TIMELINE = [
    { step: "01", time: "Đầu sáng (-45p)", title: "Check-in & Dựng gian hàng Pit", desc: "Báo danh Pit Admin trước 45p (I102), trang trí gian hàng 3×3m, kiểm tra an toàn kính & sạc pin ≤ 3A.", stationId: "pit" },
    { step: "02", time: "Sáng sớm", title: "Kiểm định Robot & Kết nối sân", desc: "Đo hộp 18×18×18\", kiểm cơ khí mở rộng ≤ 29\" cao, kiểm Wi-Fi Control Hub & Driver Hub.", stationId: "inspection" },
    { step: "03", time: "Buổi sáng", title: "Nộp Portfolio & Thuyết trình BGK", desc: "Nộp Portfolio 15 trang (A201), học sinh thuyết trình 5 phút + hỏi đáp cùng Ban Giám Khảo.", stationId: "judging" },
    { step: "04", time: "Sáng → Chiều", title: "Đấu Vòng loại & Đón Pit Interview", desc: "Ra sân đấu 2v2 săn 6 RP/trận; xen kẽ đón BGK xuống gian hàng Pit xem nguyên mẫu & hỏi sâu.", stationId: "field" },
    { step: "05", time: "Giữa chiều", title: "Chọn Liên minh & Vòng Playoff", desc: "Cử 1–2 học sinh lên sân khấu chọn đồng minh (T701), bước vào nhánh đấu loại trực tiếp kép.", stationId: "queuing" },
    { step: "06", time: "Cuối ngày", title: "Lễ Trao giải & Tính vé Thăng hạng", desc: "Trao 9 giải BGK + Vô địch sân đấu; cộng điểm Thăng hạng (Inspire 60đ + Playoff 40đ...).", stationId: "stage" }
  ];

  // ==================== PURE-JS 3D ISOMETRIC ENGINE ====================
  const state = {
    canvas: null,
    ctx: null,
    hotspotsMount: null,
    selectedId: "field",
    detailTab: "overview", // "overview" | "guides" | "docs" | "figures"
    mode: "3d", // "3d" | "2d"
    autoRotate: true,
    showLabels: true,
    yaw: -0.64,
    targetYaw: -0.64,
    pitch: 0.62,
    targetPitch: 0.62,
    zoom: 1.0,
    targetZoom: 1.0,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragMoved: false,
    time: 0,
    rafId: null,
    active: true,
    hitRegions: [],
    particles: [],
    callbacks: {}
  };

  function initParticles() {
    state.particles = [];
    for (let i = 0; i < 36; i += 1) {
      state.particles.push({
        x: (Math.random() - 0.5) * 18,
        y: 1.2 + Math.random() * 5.2,
        z: (Math.random() - 0.5) * 16,
        r: 1.0 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 0.55
      });
    }
  }

  function project3D(x, y, z, w, h) {
    const cy = Math.cos(state.yaw);
    const sy = Math.sin(state.yaw);
    const rx = x * cy - z * sy;
    const rz = x * sy + z * cy;

    const cp = Math.cos(state.pitch);
    const sp = Math.sin(state.pitch);
    // Standard right-handed isometric camera:
    // +y = UP on screen, +rz = TOWARD camera (down-screen in tilted view)
    const syWorld = y * cp - rz * sp;
    // camDist: larger = FARTHER from camera, smaller = CLOSER to camera
    const camDist = 28 - (y * sp + rz * cp);
    const persp = 28 / Math.max(8, state.mode === "2d" ? 28 : 28 + (camDist - 28) * 0.42);
    const scaleFactor = state.mode === "2d" ? 0.068 : 0.078;
    const baseScale = Math.min(w, h * 1.45) * scaleFactor * state.zoom;

    return {
      sx: w * 0.5 + rx * baseScale * persp,
      sy: h * (state.mode === "2d" ? 0.50 : 0.54) - syWorld * baseScale * persp,
      camDist,
      scale: baseScale * persp
    };
  }

  function polyPath(ctx, pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0].sx, pts[0].sy);
    for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].sx, pts[i].sy);
    ctx.closePath();
  }

  function pushBoxFaces(list, cx, cz, sx, sy, sz, baseY, colors, meta = null) {
    const hx = sx * 0.5;
    const hz = sz * 0.5;
    const y0 = baseY;
    const y1 = baseY + sy;

    const v = [
      [cx - hx, y0, cz - hz], // 0: back-left-bottom
      [cx + hx, y0, cz - hz], // 1: back-right-bottom
      [cx + hx, y0, cz + hz], // 2: front-right-bottom
      [cx - hx, y0, cz + hz], // 3: front-left-bottom
      [cx - hx, y1, cz - hz], // 4: back-left-top
      [cx + hx, y1, cz - hz], // 5: back-right-top
      [cx + hx, y1, cz + hz], // 6: front-right-top
      [cx - hx, y1, cz + hz]  // 7: front-left-top
    ];

    // Push as a single atomic 3D box so its faces sort internally and boxes sort cleanly by center camDist
    list.push({
      kind: "box",
      center: [cx, baseY + sy * 0.5, cz],
      v,
      colors,
      meta
    });
  }

  function pushPad(list, cx, cz, sx, sz, y, fill, stroke, stationId = null) {
    const hx = sx * 0.5;
    const hz = sz * 0.5;
    list.push({
      verts: [
        [cx - hx, y, cz - hz],
        [cx + hx, y, cz - hz],
        [cx + hx, y, cz + hz],
        [cx - hx, y, cz + hz]
      ],
      fill,
      stroke,
      lineWidth: stationId && stationId === state.selectedId ? 2.4 : 1.25,
      stationId
    });
  }

  function buildSceneGeometry(t) {
    const baseBoxes = [];
    const pads = [];
    const props = [];

    // LAYER 0: Base Venue Platform (Dark Navy Architectural Slab)
    pushBoxFaces(baseBoxes, 0, 0, 14.2, 0.38, 11.4, -0.38, {
      top: "#132645",
      sideA: "#0B162B",
      sideB: "#0F203D",
      stroke: "rgba(56, 189, 248, 0.45)",
      lineWidth: 1.3
    });

    // LAYER 1: Glowing Floor Pads for all 7 Stations
    const padSpecs = [
      { id: "field", cx: 0, cz: 0, sx: 4.7, sz: 4.5, fill: "rgba(59, 130, 246, 0.2)", stroke: "#3B82F6" },
      { id: "pit", cx: -4.9, cz: -0.3, sx: 3.1, sz: 4.1, fill: "rgba(245, 158, 11, 0.18)", stroke: "#F59E0B" },
      { id: "inspection", cx: -4.2, cz: -3.5, sx: 3.2, sz: 2.2, fill: "rgba(16, 185, 129, 0.18)", stroke: "#10B981" },
      { id: "queuing", cx: -4.2, cz: 3.3, sx: 3.2, sz: 2.3, fill: "rgba(234, 88, 12, 0.18)", stroke: "#EA580C" },
      { id: "judging", cx: 4.5, cz: -3.2, sx: 3.4, sz: 2.5, fill: "rgba(236, 72, 153, 0.18)", stroke: "#EC4899" },
      { id: "portfolio", cx: 4.9, cz: 0.7, sx: 2.9, sz: 3.0, fill: "rgba(139, 92, 246, 0.18)", stroke: "#8B5CF6" },
      { id: "stage", cx: 4.1, cz: 3.5, sx: 3.7, sz: 2.3, fill: "rgba(6, 182, 212, 0.18)", stroke: "#06B6D4" }
    ];

    padSpecs.forEach((p) => {
      const sel = state.selectedId === p.id;
      pushPad(
        pads,
        p.cx,
        p.cz,
        p.sx,
        p.sz,
        0.02,
        sel ? p.fill.replace("0.18", "0.38").replace("0.2", "0.38") : p.fill,
        sel ? "#FFFFFF" : p.stroke,
        p.id
      );
    });

    // Red & Blue Alliance Area mats on Layer 1
    pushPad(pads, -1.98, 0, 0.62, 2.3, 0.03, "rgba(239, 68, 68, 0.42)", "#F87171", "field");
    pushPad(pads, 1.98, 0, 0.62, 2.3, 0.03, "rgba(59, 130, 246, 0.42)", "#60A5FA", "field");

    // LAYER 2: 3D Extruded Buildings, Arena, Robots & Props
    // 3. CENTERPIECE: BIOBUZZ™ Competition Field (144"x144")
    pushBoxFaces(props, 0, 0, 3.2, 0.14, 3.2, 0.02, {
      top: "#64748B",
      sideA: "#334155",
      sideB: "#475569",
      stroke: "rgba(226, 232, 240, 0.55)"
    }, { stationId: "field" });
    // Central HIVE Structure (Golden-amber + Red/Blue Cells)
    pushBoxFaces(props, 0, 0, 0.96, 0.86, 0.76, 0.16, {
      top: "#FBBF24",
      sideA: "#D97706",
      sideB: "#B45309",
      stroke: "#FEF3C7"
    }, { stationId: "field" });
    pushBoxFaces(props, -0.34, 0, 0.36, 0.36, 0.5, 1.02, {
      top: "#F87171",
      sideA: "#DC2626",
      sideB: "#B91C1C",
      stroke: "#FECACA"
    }, { stationId: "field" });
    pushBoxFaces(props, 0.34, 0, 0.36, 0.36, 0.5, 1.02, {
      top: "#60A5FA",
      sideA: "#2563EB",
      sideB: "#1D4ED8",
      stroke: "#BFDBFE"
    }, { stationId: "field" });
    // 4 Yellow FLOWERS on perimeter walls
    [[-1.44, 0.65], [1.44, -0.65], [-0.55, -1.44], [0.55, 1.44]].forEach(([fx, fz]) => {
      pushBoxFaces(props, fx, fz, 0.24, 0.54, 0.24, 0.16, {
        top: "#FDE047",
        sideA: "#EAB308",
        sideB: "#CA8A04",
        stroke: "#FEF9C3"
      }, { stationId: "field" });
    });
    // 4 Animated Mini Robots patrolling the BIOBUZZ Field!
    const r1x = -0.95 + Math.cos(t * 1.1) * 0.34;
    const r1z = -0.85 + Math.sin(t * 1.1) * 0.34;
    const r2x = 0.95 + Math.cos(t * 0.95 + 2.1) * 0.35;
    const r2z = 0.85 + Math.sin(t * 0.95 + 2.1) * 0.32;
    const r3x = -0.8 + Math.sin(t * 0.85 + 1.0) * 0.28;
    const r3z = 0.95 + Math.cos(t * 0.85 + 1.0) * 0.22;
    const r4x = 0.85 + Math.sin(t * 1.05 + 3.8) * 0.28;
    const r4z = -0.9 + Math.cos(t * 1.05 + 3.8) * 0.25;
    [
      [r1x, r1z, "#EF4444", "#B91C1C"],
      [r3x, r3z, "#F87171", "#DC2626"],
      [r2x, r2z, "#3B82F6", "#1D4ED8"],
      [r4x, r4z, "#60A5FA", "#2563EB"]
    ].forEach(([rx, rz, topC, sideC]) => {
      pushBoxFaces(props, rx, rz, 0.34, 0.3, 0.34, 0.16, {
        top: topC,
        sideA: sideC,
        sideB: sideC,
        stroke: "#FFFFFF"
      }, { stationId: "field" });
    });

    // 4. LEFT WING: TEAM PIT BOOTHS (3 colorful 3×3m booths + banners + workbenches)
    const pitColors = [
      { top: "#FBBF24", sideA: "#D97706", sideB: "#92400E" },
      { top: "#38BDF8", sideA: "#0284C7", sideB: "#075985" },
      { top: "#A78BFA", sideA: "#7C3AED", sideB: "#5B21B6" }
    ];
    [-1.4, -0.3, 0.8].forEach((pz, i) => {
      pushBoxFaces(props, -5.85, pz, 0.24, 1.15, 0.95, 0.02, {
        ...pitColors[i],
        stroke: "rgba(255,255,255,0.5)"
      }, { stationId: "pit" });
      pushBoxFaces(props, -5.25, pz - 0.45, 1.1, 0.6, 0.1, 0.02, {
        top: "#475569",
        sideA: "#334155",
        sideB: "#1E293B",
        stroke: "rgba(148,163,184,0.4)"
      }, { stationId: "pit" });
      pushBoxFaces(props, -4.95, pz + 0.05, 0.72, 0.38, 0.46, 0.02, {
        top: "#F1F5F9",
        sideA: "#94A3B8",
        sideB: "#64748B",
        stroke: "#FFFFFF"
      }, { stationId: "pit" });
    });

    // 5. TOP-LEFT: INSPECTION & 18×18×18" SIZING BOX
    pushBoxFaces(props, -4.9, -3.5, 1.12, 0.98, 1.12, 0.02, {
      top: "rgba(52, 211, 153, 0.62)",
      sideA: "rgba(16, 185, 129, 0.48)",
      sideB: "rgba(5, 150, 105, 0.54)",
      stroke: "#A7F3D0",
      lineWidth: 1.6
    }, { stationId: "inspection" });
    pushBoxFaces(props, -3.45, -3.5, 0.95, 0.56, 1.35, 0.02, {
      top: "#2DD4BF",
      sideA: "#0D9488",
      sideB: "#115E59",
      stroke: "#CCFBF1"
    }, { stationId: "inspection" });

    // 6. TOP-RIGHT: JUDGING ROOM (Presentation Screen + Table + 3 Judges)
    pushBoxFaces(props, 4.5, -4.25, 2.7, 1.35, 0.22, 0.02, {
      top: "#F472B6",
      sideA: "#DB2777",
      sideB: "#9D174D",
      stroke: "#FBCFE8"
    }, { stationId: "judging" });
    pushBoxFaces(props, 4.5, -4.08, 1.62, 0.72, 0.08, 0.45, {
      top: "#FDF2F8",
      sideA: "#F9A8D4",
      sideB: "#EC4899",
      stroke: "#FFFFFF"
    }, { stationId: "judging" });
    pushBoxFaces(props, 4.5, -3.0, 1.85, 0.42, 0.75, 0.02, {
      top: "#F8FAFC",
      sideA: "#CBD5E1",
      sideB: "#94A3B8",
      stroke: "#FFFFFF"
    }, { stationId: "judging" });
    [-0.55, 0, 0.55].forEach((ox) => {
      pushBoxFaces(props, 4.5 + ox, -2.38, 0.26, 0.46, 0.26, 0.02, {
        top: "#F472B6",
        sideA: "#BE185D",
        sideB: "#831843",
        stroke: "#FBCFE8"
      }, { stationId: "judging" });
    });

    // 7. RIGHT WING: ENGINEERING PORTFOLIO PAVILION (15-page Open Book Pedestal!)
    pushBoxFaces(props, 4.9, 0.7, 1.65, 0.62, 1.65, 0.02, {
      top: "#A78BFA",
      sideA: "#7C3AED",
      sideB: "#5B21B6",
      stroke: "#EDE9FE"
    }, { stationId: "portfolio" });
    const bob = Math.sin(t * 2.1) * 0.09;
    pushBoxFaces(props, 4.66, 0.7, 0.64, 0.16, 0.88, 0.85 + bob, {
      top: "#FFFFFF",
      sideA: "#DDD6FE",
      sideB: "#C4B5FD",
      stroke: "#8B5CF6"
    }, { stationId: "portfolio" });
    pushBoxFaces(props, 5.14, 0.7, 0.64, 0.16, 0.88, 0.88 + bob, {
      top: "#FEF3C7",
      sideA: "#FDE68A",
      sideB: "#F59E0B",
      stroke: "#8B5CF6"
    }, { stationId: "portfolio" });

    // 8. BOTTOM-LEFT: QUEUING LANE & HEAD REF QUESTION BOX
    const cartX = -4.6 + Math.sin(t * 0.9) * 0.42;
    pushBoxFaces(props, cartX, 3.1, 0.88, 0.38, 0.66, 0.04, {
      top: "#FB923C",
      sideA: "#EA580C",
      sideB: "#C2410C",
      stroke: "#FFEDD5"
    }, { stationId: "queuing" });
    pushBoxFaces(props, -3.15, 3.45, 0.74, 0.8, 0.74, 0.02, {
      top: "#FDE047",
      sideA: "#CA8A04",
      sideB: "#A16207",
      stroke: "#FEF9C3"
    }, { stationId: "queuing" });

    // 9. BOTTOM-RIGHT: AWARDS STAGE & INSPIRE TROPHY PODIUM
    pushBoxFaces(props, 4.1, 3.5, 3.1, 0.36, 1.85, 0.02, {
      top: "#22D3EE",
      sideA: "#0891B2",
      sideB: "#155E75",
      stroke: "#CFFAFE"
    }, { stationId: "stage" });
    // LED Stage Backdrop on outer-right edge so Inspire Trophy stands unobstructed in front!
    pushBoxFaces(props, 5.45, 3.5, 0.2, 1.32, 1.72, 0.38, {
      top: "#38BDF8",
      sideA: "#0E7490",
      sideB: "#164E63",
      stroke: "#A5F3FC"
    }, { stationId: "stage" });
    const tBob = Math.sin(t * 2.5 + 1.0) * 0.08;
    pushBoxFaces(props, 3.9, 3.5, 0.85, 0.4, 0.72, 0.38, {
      top: "#F8FAFC",
      sideA: "#94A3B8",
      sideB: "#64748B",
      stroke: "#FFFFFF"
    }, { stationId: "stage" });
    pushBoxFaces(props, 3.9, 3.5, 0.46, 0.62, 0.46, 0.88 + tBob, {
      top: "#FDE047",
      sideA: "#F59E0B",
      sideB: "#D97706",
      stroke: "#FEF9C3"
    }, { stationId: "stage" });

    return { baseBoxes, pads, props };
  }

  function drawBox(ctx, box, w, h, recordHit = false) {
    const pv = box.v.map(([x, y, z]) => project3D(x, y, z, w, h));
    const c = box.colors;
    const sideDefs = [
      { idx: [0, 1, 5, 4], fill: c.sideA },
      { idx: [1, 2, 6, 5], fill: c.sideB },
      { idx: [2, 3, 7, 6], fill: c.sideA },
      { idx: [3, 0, 4, 7], fill: c.sideB }
    ];

    // Sort 4 vertical side faces FARTHEST -> NEAREST (larger camDist first), then ALWAYS draw the roof on top!
    const facesToDraw = sideDefs.map((s) => {
      const pts = s.idx.map((i) => pv[i]);
      const avgDist = pts.reduce((a, p) => a + p.camDist, 0) / 4;
      return { pts, fill: s.fill, avgDist };
    });
    facesToDraw.sort((a, b) => b.avgDist - a.avgDist);
    // Only draw the 2 nearest visible vertical sides + roof (clean isometric look without wireframe bleed!)
    const visibleSides = facesToDraw.slice(2);
    const roofPts = [pv[4], pv[5], pv[6], pv[7]];

    [...visibleSides, { pts: roofPts, fill: c.top }].forEach((f) => {
      polyPath(ctx, f.pts);
      ctx.fillStyle = f.fill;
      ctx.fill();
      if (c.stroke) {
        ctx.strokeStyle = c.stroke;
        ctx.lineWidth = c.lineWidth || 1;
        ctx.stroke();
      }
      if (recordHit && box.meta && box.meta.stationId) {
        state.hitRegions.push({ sid: box.meta.stationId, pts: f.pts });
      }
    });
  }

  function renderFrame() {
    const canvas = state.canvas;
    const ctx = state.ctx;
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(340, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Smooth camera interpolation
    if (state.autoRotate && !state.dragging && state.mode === "3d") {
      state.targetYaw += 0.0022;
    }
    state.yaw += (state.targetYaw - state.yaw) * 0.09;
    state.pitch += (state.targetPitch - state.pitch) * 0.11;
    state.zoom += (state.targetZoom - state.zoom) * 0.12;
    state.time += 0.016;

    // 1. Deep Futuristic Architectural Blueprint Background
    const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.42, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    bgGrad.addColorStop(0, "#1A335C");
    bgGrad.addColorStop(0.55, "#0E1F3D");
    bgGrad.addColorStop(1, "#071021");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const { baseBoxes, pads, props } = buildSceneGeometry(state.time);
    state.hitRegions = [];

    // 2. LAYER 0: Draw Base Venue Platform FIRST
    baseBoxes.forEach((b) => drawBox(ctx, b, w, h, false));

    // 3. Architectural Floor Grid Lines on top of Base Platform
    ctx.save();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
    ctx.lineWidth = 1;
    for (let gx = -7; gx <= 7; gx += 1) {
      const p1 = project3D(gx, 0.01, -5.6, w, h);
      const p2 = project3D(gx, 0.01, 5.6, w, h);
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.lineTo(p2.sx, p2.sy);
      ctx.stroke();
    }
    for (let gz = -5; gz <= 5; gz += 1) {
      const p1 = project3D(-7.0, 0.01, gz, w, h);
      const p2 = project3D(7.0, 0.01, gz, w, h);
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.lineTo(p2.sx, p2.sy);
      ctx.stroke();
    }
    ctx.restore();

    // 4. LAYER 1: Draw Glowing Zone Floor Pads
    pads.forEach((pad) => {
      const pts = pad.verts.map(([x, y, z]) => project3D(x, y, z, w, h));
      polyPath(ctx, pts);
      ctx.fillStyle = pad.fill;
      ctx.fill();
      if (pad.stroke) {
        ctx.strokeStyle = pad.stroke;
        ctx.lineWidth = pad.lineWidth || 1.25;
        ctx.stroke();
      }
      if (pad.stationId) {
        state.hitRegions.push({ sid: pad.stationId, pts });
      }
    });

    // 5. LAYER 2: Draw All 3D Buildings, Robots & Props sorted FARTHEST -> NEAREST!
    const sortedProps = props.map((b) => {
      const cp = project3D(b.center[0], b.center[1], b.center[2], w, h);
      // Slightly prefer lower baseY to draw before objects stacked directly on top of them
      return { b, sortKey: cp.camDist - b.center[1] * 0.35 };
    });
    sortedProps.sort((a, b) => b.sortKey - a.sortKey);
    sortedProps.forEach(({ b }) => drawBox(ctx, b, w, h, true));

    // 6. Glowing Animated Connection Arcs between Center Field & Surrounding Zones
    const centerAnchor = project3D(0, 0.85, 0, w, h);
    VENUE_STATIONS.forEach((st) => {
      if (st.id === "field") return;
      const targetAnchor = project3D(st.pos.x, 0.72, st.pos.z, w, h);
      const midX = (centerAnchor.sx + targetAnchor.sx) * 0.5;
      const midY = Math.min(centerAnchor.sy, targetAnchor.sy) - (state.mode === "2d" ? 8 : 26);
      const isSel = state.selectedId === st.id;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(centerAnchor.sx, centerAnchor.sy);
      ctx.quadraticCurveTo(midX, midY, targetAnchor.sx, targetAnchor.sy);
      ctx.strokeStyle = isSel ? st.badgeColor : "rgba(148, 163, 184, 0.28)";
      ctx.lineWidth = isSel ? 2.4 : 1.15;
      ctx.setLineDash(isSel ? [] : [4, 5]);
      ctx.stroke();

      const u = (state.time * 0.35 + st.order * 0.17) % 1;
      const inv = 1 - u;
      const px = inv * inv * centerAnchor.sx + 2 * inv * u * midX + u * u * targetAnchor.sx;
      const py = inv * inv * centerAnchor.sy + 2 * inv * u * midY + u * u * targetAnchor.sy;
      ctx.beginPath();
      ctx.arc(px, py, isSel ? 4.0 : 2.5, 0, Math.PI * 2);
      ctx.fillStyle = st.badgeColor;
      ctx.fill();
      ctx.restore();
    });

    // 7. Ambient Floating Tech Dust Particles
    ctx.save();
    state.particles.forEach((pt) => {
      const py = pt.y + Math.sin(state.time * pt.speed + pt.phase) * 0.28;
      const p = project3D(pt.x, py, pt.z, w, h);
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(125, 211, 252, 0.42)";
      ctx.fill();
    });
    ctx.restore();

    // 8. Sync Floating 3D HTML Hotspot Pins
    if (state.hotspotsMount) {
      state.hotspotsMount.style.display = state.showLabels ? "block" : "none";
      if (state.showLabels) {
        const pinOrder = VENUE_STATIONS.map((st) => {
          const p = project3D(st.pos.x, state.mode === "2d" ? 0.25 : st.pos.h, st.pos.z, w, h);
          return { st, p };
        }).sort((a, b) => b.p.camDist - a.p.camDist);

        pinOrder.forEach(({ st, p }, rank) => {
          const pin = state.hotspotsMount.querySelector(`[data-pin-id="${st.id}"]`);
          if (!pin) return;
          const clampedX = Math.max(92, Math.min(w - 92, p.sx));
          const clampedY = Math.max(58, Math.min(h - 44, p.sy));
          pin.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0) translate(-50%, -100%)`;
          pin.style.zIndex = String(state.selectedId === st.id ? 20 : 2 + rank);
          pin.classList.toggle("is-selected", state.selectedId === st.id);
        });
      }
    }
  }

  function loop() {
    if (state.active) renderFrame();
    state.rafId = window.requestAnimationFrame(loop);
  }

  function pointInPoly(px, py, pts) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i].sx, yi = pts[i].sy;
      const xj = pts[j].sx, yj = pts[j].sy;
      const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-6) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function selectStation(stationId, focusCamera = true) {
    const st = VENUE_STATIONS.find((s) => s.id === stationId) || VENUE_STATIONS[0];
    if (state.selectedId !== st.id) state.detailTab = "overview";
    state.selectedId = st.id;
    if (focusCamera) {
      state.autoRotate = false;
      syncToolbarUI();
      if (state.mode === "3d") {
        state.targetYaw = st.camYaw;
      }
    }
    renderStationDetail(st);
    document.querySelectorAll("[data-venue-step]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.venueStep === st.id);
    });
    document.querySelectorAll("[data-day-station]").forEach((c) => {
      c.classList.toggle("is-active", c.dataset.dayStation === st.id);
    });
  }

  function syncToolbarUI() {
    document.getElementById("venueMode3dBtn")?.classList.toggle("is-active", state.mode === "3d");
    document.getElementById("venueMode2dBtn")?.classList.toggle("is-active", state.mode === "2d");
    document.getElementById("venueAutoRotateBtn")?.classList.toggle("is-active", state.autoRotate);
    document.getElementById("venueLabelsBtn")?.classList.toggle("is-active", state.showLabels);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPlaybookItem(raw) {
    const s = String(raw || "");
    const colonIdx = s.indexOf(":");
    if (colonIdx > 2 && colonIdx <= 68) {
      return `<strong>${escapeHtml(s.slice(0, colonIdx + 1))}</strong> ${escapeHtml(s.slice(colonIdx + 1).trim())}`;
    }
    return escapeHtml(s);
  }

  function renderStationDetail(st) {
    const mount = document.getElementById("venueStationDetail");
    if (!mount || !st) return;

    const fig = st.figureId && window.FTC_MANUAL_FIGURES ? window.FTC_MANUAL_FIGURES[st.figureId] : null;
    const idx = VENUE_STATIONS.findIndex((s) => s.id === st.id);
    const nextSt = VENUE_STATIONS[(idx + 1) % VENUE_STATIONS.length];
    const pack = (window.FTC_STATION_RESOURCES || {})[st.id] || null;
    const docsCatalog = window.FTC_OFFICIAL_DOCS || {};
    const figsCatalog = window.FTC_MANUAL_FIGURES || {};
    const tab = state.detailTab || "overview";

    const pdfCount = pack ? pack.pdfRefs.length : 0;
    const guideCount = pack ? pack.playbooks.length : 0;
    const docList = pack ? pack.officialDocs.map((did) => docsCatalog[did]).filter(Boolean) : [];
    const figList = pack ? pack.figures.map((fid) => ({ fid, f: figsCatalog[fid] })).filter((x) => Boolean(x.f)) : [];
    const totalDocsTab = pdfCount + docList.length;

    const overviewPaneHtml = `
      <div class="sd-overview-grid${fig ? " has-media" : ""}">
        <div class="sd-points-col">
          <div class="sd-points-list">
            ${st.whatHappens
              .map(
                (item, i) => `
              <div class="sd-point-row">
                <span class="sd-point-num" style="--st-color:${st.badgeColor};">0${i + 1}</span>
                <div class="sd-point-body">
                  <strong>${escapeHtml(item.title)}</strong>
                  <p>${escapeHtml(item.text)}</p>
                </div>
              </div>`
              )
              .join("")}
          </div>

          <div class="sd-meta-strip">
            <div class="sd-meta-cell">
              <span class="sd-meta-k">Tác động giải thưởng</span>
              <span class="sd-meta-v">${escapeHtml(st.impactStat)}</span>
            </div>
            <div class="sd-meta-cell">
              <span class="sd-meta-k">Ai phụ trách</span>
              <div class="sd-roles-wrap">${st.whoLeads.map((r) => `<span class="mini-role-tag">${escapeHtml(r)}</span>`).join("")}</div>
            </div>
          </div>

          <div class="sd-actions-bar">
            <button type="button" class="ios-primary-btn sm" id="venuePrimaryActionBtn">${escapeHtml(st.primaryAction.label)} →</button>
            <button type="button" class="ios-secondary-btn sm" id="venueSecondaryActionBtn">${escapeHtml(st.secondaryAction.label)}</button>
            ${pack && pack.quizTopic ? `<button type="button" class="ios-tint-btn sm" id="venueTopicQuizBtn">Luyện câu hỏi</button>` : ""}
          </div>
        </div>

        ${
          fig
            ? `<div class="sd-media-col">
                <div class="sd-figure-card">
                  <button type="button" class="sd-figure-img-btn" id="venueZoomFigBtn" aria-label="Phóng to ${escapeHtml(fig.title)}">
                    <img src="${escapeHtml(fig.src)}" alt="${escapeHtml(fig.title)}" decoding="async" />
                  </button>
                  <div class="sd-figure-foot">
                    <div>
                      <strong>${escapeHtml(fig.title)}</strong>
                      <span>${escapeHtml(fig.caption)}</span>
                    </div>
                    <button type="button" class="ios-tint-btn sm" id="venueZoomFigBtn2">Phóng to</button>
                  </div>
                </div>
                ${
                  pack
                    ? `<button type="button" class="sd-jump-docs-banner" data-sd-switch-tab="guides">
                        <span><strong>Xem cẩm nang &amp; ${totalDocsTab} tài liệu liên quan</strong><br/><small>Mẫu hướng dẫn, checklist, PDF từng mục &amp; link FIRST chính thức</small></span>
                        <span aria-hidden="true">→</span>
                      </button>`
                    : ""
                }
              </div>`
            : ""
        }
      </div>
    `;

    const guidesPaneHtml = pack
      ? `<div class="sd-playbooks-grid">
          ${pack.playbooks
            .map(
              (pb, pbIdx) => `
            <div class="sd-playbook-card">
              <div class="sd-playbook-head">
                <span class="sd-playbook-num">0${pbIdx + 1}</span>
                <h3>${escapeHtml(pb.title)}</h3>
              </div>
              <ol class="sd-playbook-steps">
                ${pb.items.map((it) => `<li>${formatPlaybookItem(it)}</li>`).join("")}
              </ol>
            </div>`
            )
            .join("")}
        </div>`
      : "";

    const docsPaneHtml = pack
      ? `<div class="sd-docs-split">
          <div>
            <div class="sd-col-title">Trang PDF gốc TU13 (mở ngay trong trang)</div>
            <div class="ios-grouped-list">
              ${pack.pdfRefs
                .map(
                  (r) => `
                <button type="button" class="ios-list-row sd-doc-row" data-res-pdf-page="${r.page}" data-res-pdf-title="${escapeHtml(r.code + ": " + r.title)}">
                  <div class="sd-doc-row-main">
                    <span class="sd-doc-code">${escapeHtml(r.code)} · tr.${r.page}</span>
                    <strong>${escapeHtml(r.title)}</strong>
                  </div>
                  <span class="sd-doc-go">Mở PDF ›</span>
                </button>`
                )
                .join("")}
            </div>
          </div>

          <div>
            <div class="sd-col-title">Tài liệu &amp; công cụ chính thức FIRST® (trích từ TU13)</div>
            <div class="ios-grouped-list">
              ${docList
                .map(
                  (d) => `
                <a class="ios-list-row sd-doc-row" href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer">
                  <div class="sd-doc-row-main">
                    <div class="sd-doc-badges">
                      <span class="res-doc-badge">${escapeHtml(d.badge)}</span>
                      <span class="res-doc-page">TU13 · tr.${d.sourcePage}</span>
                    </div>
                    <strong>${escapeHtml(d.title)}</strong>
                    <span class="sd-doc-desc">${escapeHtml(d.desc)}</span>
                  </div>
                  <span class="sd-doc-go">↗</span>
                </a>`
                )
                .join("")}
            </div>
          </div>
        </div>
        ${
          pack.relatedRules.length
            ? `<div class="ref-links" style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);">
                <span>Đi tới bài học luật liên quan:</span>
                ${pack.relatedRules.map((rid) => `<button type="button" class="ref-chip" data-res-jump-rule="${escapeHtml(rid)}">${escapeHtml(rid)}</button>`).join("")}
              </div>`
            : ""
        }`
      : "";

    const figuresPaneHtml = figList.length
      ? `<div class="sd-gallery-grid">
          ${figList
            .map(
              ({ fid, f }) => `
            <div class="sd-figure-card compact">
              <button type="button" class="sd-figure-img-btn" data-res-zoom-fig="${escapeHtml(fid)}" data-res-zoom-cite="${escapeHtml(f.title)}">
                <img src="${escapeHtml(f.src)}" alt="${escapeHtml(f.title)}" decoding="async" />
              </button>
              <div class="sd-figure-foot">
                <div>
                  <strong>${escapeHtml(f.title)}</strong>
                  <span>${escapeHtml(f.caption)}</span>
                </div>
                <button type="button" class="ios-tint-btn sm" data-res-zoom-fig="${escapeHtml(fid)}" data-res-zoom-cite="${escapeHtml(f.title)}">tr.${f.page}</button>
              </div>
            </div>`
            )
            .join("")}
        </div>`
      : "";

    mount.innerHTML = `
      <div class="sd-accent-bar" style="background:${st.badgeColor};"></div>
      <div class="sd-header">
        <div class="sd-header-main">
          <div class="venue-detail-eyebrow" style="color:${st.badgeColor};">
            <span class="venue-dot" style="background:${st.badgeColor};"></span>
            ${escapeHtml(st.eyebrow)}
          </div>
          <h2 class="venue-detail-title">${st.order}. ${escapeHtml(st.name)}</h2>
          <p class="sd-lead">${escapeHtml(st.quickIntro)}</p>
        </div>
        <div class="venue-detail-head-btns">
          <button type="button" class="ios-tint-btn sm" id="venueOpenPdfBtn">Xem PDF · tr.${st.pdfPage}</button>
          <button type="button" class="ios-secondary-btn sm" id="venueNextStationBtn">Khu tiếp: ${escapeHtml(nextSt.name)} →</button>
        </div>
      </div>

      <div class="sd-tabs-bar" role="tablist" aria-label="Nội dung chi tiết khu vực">
        <button type="button" role="tab" class="sd-tab-btn${tab === "overview" ? " is-active" : ""}" data-sd-tab="overview">Tổng quan</button>
        ${pack ? `<button type="button" role="tab" class="sd-tab-btn${tab === "guides" ? " is-active" : ""}" data-sd-tab="guides">Cẩm nang &amp; Mẫu <span class="sd-tab-cnt">${guideCount}</span></button>` : ""}
        ${pack ? `<button type="button" role="tab" class="sd-tab-btn${tab === "docs" ? " is-active" : ""}" data-sd-tab="docs">Tài liệu &amp; PDF <span class="sd-tab-cnt">${totalDocsTab}</span></button>` : ""}
        ${figList.length ? `<button type="button" role="tab" class="sd-tab-btn${tab === "figures" ? " is-active" : ""}" data-sd-tab="figures">Hình ảnh TU13 <span class="sd-tab-cnt">${figList.length}</span></button>` : ""}
      </div>

      <div class="sd-tab-panel">
        ${
          tab === "guides"
            ? guidesPaneHtml
            : tab === "docs"
              ? docsPaneHtml
              : tab === "figures"
                ? figuresPaneHtml
                : overviewPaneHtml
        }
      </div>
    `;

    const runAction = (act) => {
      if (!act) return;
      if (act.type === "rule" && state.callbacks.onJumpRule) state.callbacks.onJumpRule(act.target);
      else if (act.type === "view" && state.callbacks.onSwitchView) state.callbacks.onSwitchView(act.target);
      else if (act.type === "pdf" && state.callbacks.onOpenPdf) state.callbacks.onOpenPdf(act.target, st.pdfTitle);
    };

    mount.querySelectorAll("[data-sd-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.detailTab = btn.dataset.sdTab;
        renderStationDetail(st);
      });
    });
    mount.querySelectorAll("[data-sd-switch-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.detailTab = btn.dataset.sdSwitchTab;
        renderStationDetail(st);
      });
    });

    document.getElementById("venuePrimaryActionBtn")?.addEventListener("click", () => runAction(st.primaryAction));
    document.getElementById("venueSecondaryActionBtn")?.addEventListener("click", () => runAction(st.secondaryAction));
    document.getElementById("venueTopicQuizBtn")?.addEventListener("click", () => {
      if (pack && pack.quizTopic) state.callbacks.onStartTopicQuiz?.(pack.quizTopic);
    });
    document.getElementById("venueOpenPdfBtn")?.addEventListener("click", () => {
      state.callbacks.onOpenPdf?.(st.pdfPage, st.pdfTitle);
    });
    document.getElementById("venueNextStationBtn")?.addEventListener("click", () => selectStation(nextSt.id, true));
    const zoomMain = () => {
      if (st.figureId && state.callbacks.onZoomFigure) state.callbacks.onZoomFigure(st.figureId, st.pdfTitle);
    };
    document.getElementById("venueZoomFigBtn")?.addEventListener("click", zoomMain);
    document.getElementById("venueZoomFigBtn2")?.addEventListener("click", zoomMain);

    mount.querySelectorAll("[data-res-pdf-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.callbacks.onOpenPdf?.(Number(btn.dataset.resPdfPage), btn.dataset.resPdfTitle);
      });
    });
    mount.querySelectorAll("[data-res-zoom-fig]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.callbacks.onZoomFigure?.(btn.dataset.resZoomFig, btn.dataset.resZoomCite);
      });
    });
    mount.querySelectorAll("[data-res-jump-rule]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.callbacks.onJumpRule?.(btn.dataset.resJumpRule);
      });
    });
  }

  function renderSupportingBeginnerSections() {
    // 1. 7-station bottom quick tour bar
    const stepBar = document.getElementById("venueQuickTourBar");
    if (stepBar) {
      stepBar.innerHTML = VENUE_STATIONS.map(
        (st) => `
        <button type="button" class="venue-tour-chip${st.id === state.selectedId ? " is-active" : ""}" data-venue-step="${st.id}">
          <span class="venue-dot" style="background:${st.badgeColor};"></span>
          <span>${st.order}. ${escapeHtml(st.name)}</span>
        </button>
      `
      ).join("");
      stepBar.querySelectorAll("[data-venue-step]").forEach((btn) => {
        btn.addEventListener("click", () => selectStation(btn.dataset.venueStep, true));
      });
    }

    // 2. 4 Pillars Cards
    const pillarsMount = document.getElementById("fourPillarsMount");
    if (pillarsMount) {
      pillarsMount.innerHTML = FOUR_PILLARS.map(
        (p) => `
        <button type="button" class="pillar-card accent-${p.color}" data-pillar-station="${p.id}">
          <div class="pillar-top">
            <span class="pillar-badge ${p.color}">${escapeHtml(p.badge)}</span>
            <span class="pillar-arrow" aria-hidden="true">→</span>
          </div>
          <h3 class="pillar-title">${escapeHtml(p.title)}</h3>
          <div class="pillar-points">${escapeHtml(p.points)}</div>
          <p class="pillar-desc">${escapeHtml(p.summary)}</p>
          <div class="pillar-who">${escapeHtml(p.forWho)}</div>
        </button>
      `
      ).join("");
      pillarsMount.querySelectorAll("[data-pillar-station]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectStation(btn.dataset.pillarStation, true);
          document.getElementById("venueStageShell")?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
    }

    // 3. 1-Day Tournament Timeline
    const dayMount = document.getElementById("dayTimelineMount");
    if (dayMount) {
      dayMount.innerHTML = DAY_TIMELINE.map(
        (item) => `
        <button type="button" class="day-step-card${item.stationId === state.selectedId ? " is-active" : ""}" data-day-station="${item.stationId}">
          <div class="day-step-top">
            <span class="day-step-num">${item.step}</span>
            <span class="day-step-time">${escapeHtml(item.time)}</span>
          </div>
          <h4>${escapeHtml(item.title)}</h4>
          <p>${escapeHtml(item.desc)}</p>
        </button>
      `
      ).join("");
      dayMount.querySelectorAll("[data-day-station]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectStation(btn.dataset.dayStation, true);
          document.getElementById("venueStageShell")?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
    }

    // 4. Beginner Role Picker cards
    document.querySelectorAll("[data-pick-role-learn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.callbacks.onStartRoleTrack?.(btn.dataset.pickRoleLearn);
      });
    });
  }

  function initHotspots() {
    const mount = document.getElementById("venueHotspotsLayer");
    state.hotspotsMount = mount;
    if (!mount) return;

    mount.innerHTML = VENUE_STATIONS.map(
      (st) => `
      <button type="button" class="venue-pin${st.id === state.selectedId ? " is-selected" : ""}" data-pin-id="${st.id}" style="--pin-color:${st.badgeColor};">
        <span class="venue-pin-dot" style="background:${st.badgeColor};"></span>
        <span class="venue-pin-text">
          <strong>${escapeHtml(st.name)}</strong>
          <span>${escapeHtml(st.shortTag)}</span>
        </span>
      </button>
    `
    ).join("");

    mount.querySelectorAll("[data-pin-id]").forEach((pin) => {
      pin.addEventListener("click", (e) => {
        e.stopPropagation();
        selectStation(pin.dataset.pinId, true);
      });
    });
  }

  function bindCanvasInteractions() {
    const canvas = state.canvas;
    if (!canvas) return;

    const onDown = (clientX, clientY) => {
      state.dragging = true;
      state.dragMoved = false;
      state.dragStartX = clientX;
      state.dragStartY = clientY;
      canvas.style.cursor = "grabbing";
    };

    const onMove = (clientX, clientY) => {
      if (!state.dragging) return;
      const dx = clientX - state.dragStartX;
      const dy = clientY - state.dragStartY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        state.dragMoved = true;
        state.autoRotate = false;
        syncToolbarUI();
      }
      state.targetYaw += dx * 0.0085;
      if (state.mode === "3d") {
        state.targetPitch = Math.max(0.35, Math.min(1.15, state.targetPitch + dy * 0.005));
      }
      state.dragStartX = clientX;
      state.dragStartY = clientY;
    };

    const onUp = (clientX, clientY) => {
      if (!state.dragging) return;
      state.dragging = false;
      canvas.style.cursor = "grab";
      if (!state.dragMoved) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const py = clientY - rect.top;
        // Reverse order (frontmost drawn last!)
        for (let i = state.hitRegions.length - 1; i >= 0; i -= 1) {
          if (pointInPoly(px, py, state.hitRegions[i].pts)) {
            selectStation(state.hitRegions[i].sid, true);
            break;
          }
        }
      }
    };

    canvas.addEventListener("pointerdown", (e) => {
      canvas.setPointerCapture?.(e.pointerId);
      onDown(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointermove", (e) => onMove(e.clientX, e.clientY));
    canvas.addEventListener("pointerup", (e) => onUp(e.clientX, e.clientY));
    canvas.addEventListener("pointercancel", () => { state.dragging = false; canvas.style.cursor = "grab"; });

    canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.1 : 0.1;
        state.targetZoom = Math.max(0.72, Math.min(1.55, state.targetZoom + delta));
      },
      { passive: false }
    );

    // Toolbar controls
    document.getElementById("venueMode3dBtn")?.addEventListener("click", () => {
      state.mode = "3d";
      state.targetPitch = 0.62;
      syncToolbarUI();
    });
    document.getElementById("venueMode2dBtn")?.addEventListener("click", () => {
      state.mode = "2d";
      state.autoRotate = false;
      state.targetPitch = 1.48;
      state.targetYaw = 0;
      syncToolbarUI();
    });
    document.getElementById("venueAutoRotateBtn")?.addEventListener("click", () => {
      if (state.mode === "2d") {
        state.mode = "3d";
        state.targetPitch = 0.62;
      }
      state.autoRotate = !state.autoRotate;
      syncToolbarUI();
    });
    document.getElementById("venueLabelsBtn")?.addEventListener("click", () => {
      state.showLabels = !state.showLabels;
      syncToolbarUI();
    });
    document.getElementById("venueZoomInBtn")?.addEventListener("click", () => {
      state.targetZoom = Math.min(1.55, state.targetZoom + 0.15);
    });
    document.getElementById("venueZoomOutBtn")?.addEventListener("click", () => {
      state.targetZoom = Math.max(0.72, state.targetZoom - 0.15);
    });
    document.getElementById("venueResetCamBtn")?.addEventListener("click", () => {
      state.mode = "3d";
      state.autoRotate = true;
      state.targetYaw = -0.64;
      state.targetPitch = 0.62;
      state.targetZoom = 1.0;
      syncToolbarUI();
    });
  }

  window.FTC_VENUE_3D = {
    init(callbacks = {}) {
      state.callbacks = callbacks;
      state.canvas = document.getElementById("ftcVenue3dCanvas");
      if (!state.canvas) return;
      state.ctx = state.canvas.getContext("2d");

      // Respect reduced motion preference
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        state.autoRotate = false;
      }

      initParticles();
      initHotspots();
      bindCanvasInteractions();
      renderSupportingBeginnerSections();
      selectStation("field", false);
      syncToolbarUI();

      renderFrame();
      if (!state.rafId) loop();
    },
    setActive(isActive) {
      state.active = Boolean(isActive);
      if (state.active) renderFrame();
    },
    selectStation
  };
})();
