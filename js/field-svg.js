// ============================================================================
// Sơ đồ Sân BIOBUZZ™ Tương tác (SVG chuẩn Figure 9-2, 9-5, 9-17 & 10-2)
// + Máy tính điểm & Mô phỏng Ranking Points (Table 10-2 & Table 10-3, Trang 91)
// ============================================================================

window.FTC_FIELD_UI = (function () {
  let selectedZoneId = "hive";

  // State cho máy tính điểm 1 Liên minh (2 Robot)
  const calcState = {
    leaveCount: 2,         // 0..2 (3đ / Robot)
    autoParkCount: 0,      // 0..2 (5đ / Robot)
    teleopParkCount: 2,    // 0..2 (5đ / Robot)
    autoTips: 1,           // 0..10 (20đ / TIP)
    teleopTips: 3,         // 0..20 (20đ / TIP)
    remainingCell: 2,      // 0..20 (2đ / quả)
    bottomNectarCount: 2,  // 0..4 FLOWER (5đ / FLOWER)
    ownedFlowerBalls: 8,   // 0..40 quả trong các FLOWER sở hữu (2đ / quả)
    gardenBalls: 4,        // 0..20 quả trong GARDEN (1đ / quả)
    oppMinorFouls: 0,      // +5đ / lỗi đối thủ phạm
    oppMajorFouls: 0       // +20đ / lỗi đối thủ phạm
  };

  function renderFieldSvg() {
    // Tọa độ SVG: viewBox 0 0 680 480
    // Sân 6×6 TILE đặt ở x=150..510 (360×360 → mỗi TILE = 60×60), y=45..405
    const tile = 60;
    const fx = 150;
    const fy = 45;
    const fsize = tile * 6; // 360

    let gridLines = "";
    const cols = ["A", "B", "C", "D", "E", "F"];
    for (let i = 0; i < 6; i++) {
      // Col labels (top)
      gridLines += `<text x="${fx + i * tile + tile / 2}" y="${fy - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="${i < 3 ? "#B91C1C" : "#1D4ED8"}">${cols[i]}</text>`;
      // Row labels (6 top -> 1 bottom)
      const rowNum = 6 - i;
      gridLines += `<text x="${fx - 12}" y="${fy + i * tile + tile / 2 + 4}" text-anchor="end" font-size="11" font-weight="700" fill="#64748B">${rowNum}</text>`;
      if (i > 0) {
        gridLines += `<line x1="${fx + i * tile}" y1="${fy}" x2="${fx + i * tile}" y2="${fy + fsize}" stroke="${i === 3 ? "#475569" : "#94A3B8"}" stroke-width="${i === 3 ? "2" : "1"}" stroke-dasharray="${i === 3 ? "5 3" : "2 3"}" />`;
        gridLines += `<line x1="${fx}" y1="${fy + i * tile}" x2="${fx + fsize}" y2="${fy + i * tile}" stroke="#94A3B8" stroke-width="1" stroke-dasharray="2 3" />`;
      }
    }

    const cls = (id) => `field-interactive${selectedZoneId === id ? " is-selected" : ""}`;

    return `
      <svg viewBox="0 0 680 460" role="img" aria-label="Sơ đồ sân FTC BIOBUZZ 2026-2027 (6x6 TILES)">
        <!-- Nền ngoài sân -->
        <rect x="0" y="0" width="680" height="460" rx="10" fill="#F1EFEA" />

        <!-- ALLIANCE AREA - RED (Trái) -->
        <g class="${cls("alliance-area")}" data-zone="alliance-area">
          <rect x="20" y="${fy + tile}" width="124" height="${tile * 4}" fill="#FEE2E2" stroke="#DC2626" stroke-width="2" rx="10" />
          <text x="82" y="${fy + tile * 1.95}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991B1B">ALLIANCE AREA</text>
          <text x="82" y="${fy + tile * 1.95 + 16}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#DC2626">ĐỎ (97" × 54")</text>
          <text x="82" y="${fy + tile * 1.95 + 34}" text-anchor="middle" font-size="10" fill="#7F1D1D">5 NECTAR Đỏ chờ</text>
          <!-- 5 Red Nectar dots neatly centered below text -->
          <circle cx="58" cy="${fy + tile * 3.15}" r="5.5" fill="#DC2626" stroke="#7F1D1D" stroke-width="1" />
          <circle cx="74" cy="${fy + tile * 3.15}" r="5.5" fill="#DC2626" stroke="#7F1D1D" stroke-width="1" />
          <circle cx="90" cy="${fy + tile * 3.15}" r="5.5" fill="#DC2626" stroke="#7F1D1D" stroke-width="1" />
          <circle cx="106" cy="${fy + tile * 3.15}" r="5.5" fill="#DC2626" stroke="#7F1D1D" stroke-width="1" />
          <circle cx="82" cy="${fy + tile * 3.15 + 15}" r="5.5" fill="#DC2626" stroke="#7F1D1D" stroke-width="1" />
        </g>

        <!-- ALLIANCE AREA - BLUE (Phải) -->
        <g class="${cls("alliance-area")}" data-zone="alliance-area">
          <rect x="${fx + fsize + 6}" y="${fy + tile}" width="124" height="${tile * 4}" fill="#DBEAFE" stroke="#2563EB" stroke-width="2" rx="10" />
          <text x="${fx + fsize + 68}" y="${fy + tile * 1.95}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1E3A8A">ALLIANCE AREA</text>
          <text x="${fx + fsize + 68}" y="${fy + tile * 1.95 + 16}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563EB">XANH (97" × 54")</text>
          <text x="${fx + fsize + 68}" y="${fy + tile * 1.95 + 34}" text-anchor="middle" font-size="10" fill="#1E40AF">5 NECTAR Xanh chờ</text>
          <!-- 5 Blue Nectar dots neatly centered below text -->
          <circle cx="${fx + fsize + 44}" cy="${fy + tile * 3.15}" r="5.5" fill="#2563EB" stroke="#1E3A8A" stroke-width="1" />
          <circle cx="${fx + fsize + 60}" cy="${fy + tile * 3.15}" r="5.5" fill="#2563EB" stroke="#1E3A8A" stroke-width="1" />
          <circle cx="${fx + fsize + 76}" cy="${fy + tile * 3.15}" r="5.5" fill="#2563EB" stroke="#1E3A8A" stroke-width="1" />
          <circle cx="${fx + fsize + 92}" cy="${fy + tile * 3.15}" r="5.5" fill="#2563EB" stroke="#1E3A8A" stroke-width="1" />
          <circle cx="${fx + fsize + 68}" cy="${fy + tile * 3.15 + 15}" r="5.5" fill="#2563EB" stroke="#1E3A8A" stroke-width="1" />
        </g>

        <!-- MẶT SÂN FIELD (6x6 TILES) -->
        <g class="${cls("field-base")}" data-zone="field-base">
          <rect x="${fx}" y="${fy}" width="${fsize}" height="${fsize}" fill="#CBD5E1" stroke="#18181B" stroke-width="4" />
          <!-- Tô nền mờ phân chia nửa sân AUTO (A-C Đỏ / D-F Xanh) -->
          <rect x="${fx}" y="${fy}" width="${tile * 3}" height="${fsize}" fill="#EF4444" fill-opacity="0.06" />
          <rect x="${fx + tile * 3}" y="${fy}" width="${tile * 3}" height="${fsize}" fill="#3B82F6" fill-opacity="0.06" />
          ${gridLines}
          <text x="${fx + tile * 1.5}" y="${fy + 16}" text-anchor="middle" font-size="10" font-weight="700" fill="#B91C1C" opacity="0.75">NỬA SÂN ĐỎ (A–C)</text>
          <text x="${fx + tile * 4.5}" y="${fy + 16}" text-anchor="middle" font-size="10" font-weight="700" fill="#1D4ED8" opacity="0.75">NỬA SÂN XANH (D–F)</text>
        </g>

        <!-- LOADING ZONE - RED (A5) & BLUE (F2) -->
        <g class="${cls("loading-zone")}" data-zone="loading-zone">
          <rect x="${fx + 2}" y="${fy + tile + 2}" width="29" height="${tile - 4}" fill="#FCA5A5" fill-opacity="0.55" stroke="#DC2626" stroke-width="2.5" />
          <text x="${fx + 16}" y="${fy + tile + 33}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#7F1D1D" transform="rotate(-90 ${fx + 16} ${fy + tile + 33})">LOAD</text>

          <rect x="${fx + fsize - 31}" y="${fy + tile * 4 + 2}" width="29" height="${tile - 4}" fill="#93C5FD" fill-opacity="0.55" stroke="#2563EB" stroke-width="2.5" />
          <text x="${fx + fsize - 16}" y="${fy + tile * 4 + 33}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1E3A8A" transform="rotate(90 ${fx + fsize - 16} ${fy + tile * 4 + 33})">LOAD</text>
        </g>

        <!-- GARDEN - RED (A1 bottom-left) & BLUE (F6 top-right) -->
        <g class="${cls("garden")}" data-zone="garden">
          <rect x="${fx + 2}" y="${fy + fsize - 13}" width="${tile - 4}" height="11" fill="#FECACA" stroke="#DC2626" stroke-width="2" />
          <circle cx="${fx + 12}" cy="${fy + fsize - 7}" r="3.6" fill="#FACC15" stroke="#A16207" stroke-width="0.9" />
          <circle cx="${fx + 22}" cy="${fy + fsize - 7}" r="3.6" fill="#FACC15" stroke="#A16207" stroke-width="0.9" />
          <circle cx="${fx + 32}" cy="${fy + fsize - 7}" r="3.6" fill="#FACC15" stroke="#A16207" stroke-width="0.9" />
          <circle cx="${fx + 42}" cy="${fy + fsize - 7}" r="3.6" fill="#FACC15" stroke="#A16207" stroke-width="0.9" />
          <text x="${fx + 30}" y="${fy + fsize - 18}" text-anchor="middle" font-size="9" font-weight="800" fill="#991B1B">GARDEN ĐỎ</text>

          <rect x="${fx + fsize - tile + 2}" y="${fy + 2}" width="${tile - 4}" height="11" fill="#BFDBFE" stroke="#2563EB" stroke-width="2" />
          <circle cx="${fx + fsize - 42}" cy="${fy + 7.5}" r="3.6" fill="#FACC15" stroke="#A16207" stroke-width="0.9" />
          <circle cx="${fx + fsize - 32}" cy="${fy + 7.5}" r="3.6" fill="#FACC15" stroke="#A16207" stroke-width="0.9" />
          <circle cx="${fx + fsize - 22}" cy="${fy + 7.5}" r="3.6" fill="#FACC15" stroke="#A16207" stroke-width="0.9" />
          <circle cx="${fx + fsize - 12}" cy="${fy + 7.5}" r="3.6" fill="#FACC15" stroke="#A16207" stroke-width="0.9" />
          <text x="${fx + fsize - 30}" y="${fy + 24}" text-anchor="middle" font-size="9" font-weight="800" fill="#1E3A8A">GARDEN XANH</text>
        </g>

        <!-- 4 FLOWERS (mỗi hoa 4 POLLEN) -->
        <g class="${cls("flowers")}" data-zone="flowers">
          <!-- Top FLOWER (B6/C6 seam) -->
          <circle cx="${fx + tile * 2}" cy="${fy + 10}" r="11" fill="#15803D" stroke="#FACC15" stroke-width="2.5" />
          <circle cx="${fx + tile * 2}" cy="${fy + 10}" r="4.5" fill="#FEF08A" />
          <text x="${fx + tile * 2}" y="${fy + 30}" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">FLOWER (4)</text>

          <!-- Left FLOWER (A2/A3 seam) -->
          <circle cx="${fx + 10}" cy="${fy + tile * 4}" r="11" fill="#15803D" stroke="#FACC15" stroke-width="2.5" />
          <circle cx="${fx + 10}" cy="${fy + tile * 4}" r="4.5" fill="#FEF08A" />
          <text x="${fx + 26}" y="${fy + tile * 4 + 3}" text-anchor="start" font-size="9" font-weight="800" fill="#166534">FLOWER (4)</text>

          <!-- Right FLOWER (F4/F5 seam) -->
          <circle cx="${fx + fsize - 10}" cy="${fy + tile * 2}" r="11" fill="#15803D" stroke="#FACC15" stroke-width="2.5" />
          <circle cx="${fx + fsize - 10}" cy="${fy + tile * 2}" r="4.5" fill="#FEF08A" />
          <text x="${fx + fsize - 26}" y="${fy + tile * 2 + 3}" text-anchor="end" font-size="9" font-weight="800" fill="#166534">FLOWER (4)</text>

          <!-- Bottom FLOWER (D1/E1 seam) -->
          <circle cx="${fx + tile * 4}" cy="${fy + fsize - 10}" r="11" fill="#15803D" stroke="#FACC15" stroke-width="2.5" />
          <circle cx="${fx + tile * 4}" cy="${fy + fsize - 10}" r="4.5" fill="#FEF08A" />
          <text x="${fx + tile * 4}" y="${fy + fsize - 24}" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">FLOWER (4)</text>
        </g>

        <!-- HIVE STRUCTURE (Center C3, C4, D3, D4) -->
        <g class="${cls("hive")}" data-zone="hive">
          <!-- Metal Frame -->
          <rect x="${fx + tile * 2 - 4}" y="${fy + tile * 2 - 4}" width="${tile * 2 + 8}" height="${tile * 2 + 8}" rx="8" fill="#FFFFFF" fill-opacity="0.86" stroke="#334155" stroke-width="2.5" />
          <!-- Center crossbar -->
          <line x1="${fx + tile * 2 - 4}" y1="${fy + tile * 3}" x2="${fx + tile * 4 + 4}" y2="${fy + tile * 3}" stroke="#18181B" stroke-width="3.5" />

          <!-- RED HIVE (C3–C4) -->
          <!-- Top Red CELL (Downward tilted, Tags 30–33) -->
          <rect x="${fx + tile * 2 + 4}" y="${fy + tile * 2 + 4}" width="48" height="44" rx="5" fill="#FEE2E2" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 2" />
          <text x="${fx + tile * 2 + 28}" y="${fy + tile * 2 + 22}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#991B1B">RED CELL</text>
          <text x="${fx + tile * 2 + 28}" y="${fy + tile * 2 + 34}" text-anchor="middle" font-size="8" font-weight="700" fill="#B91C1C">Tags 30–33</text>
          <text x="${fx + tile * 2 + 28}" y="${fy + tile * 2 + 44}" text-anchor="middle" font-size="7.5" fill="#7F1D1D">(Chúc xuống)</text>

          <!-- Bottom Red CELL (Upward tilted, 3 Red NECTAR, Tags 34–37) -->
          <rect x="${fx + tile * 2 + 4}" y="${fy + tile * 3 + 12}" width="48" height="44" rx="5" fill="#FCA5A5" stroke="#B91C1C" stroke-width="2.5" />
          <circle cx="${fx + tile * 2 + 16}" cy="${fy + tile * 3 + 25}" r="4.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1" />
          <circle cx="${fx + tile * 2 + 28}" cy="${fy + tile * 3 + 25}" r="4.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1" />
          <circle cx="${fx + tile * 2 + 40}" cy="${fy + tile * 3 + 25}" r="4.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1" />
          <text x="${fx + tile * 2 + 28}" y="${fy + tile * 3 + 41}" text-anchor="middle" font-size="8" font-weight="800" fill="#7F1D1D">Tags 34–37</text>
          <text x="${fx + tile * 2 + 28}" y="${fy + tile * 3 + 51}" text-anchor="middle" font-size="7.5" font-weight="700" fill="#7F1D1D">Hướng lên (3)</text>

          <!-- BLUE HIVE (D3–D4) -->
          <!-- Top Blue CELL (Upward tilted, 3 Blue NECTAR, Tags 42–45) -->
          <rect x="${fx + tile * 3 + 8}" y="${fy + tile * 2 + 4}" width="48" height="44" rx="5" fill="#93C5FD" stroke="#1D4ED8" stroke-width="2.5" />
          <circle cx="${fx + tile * 3 + 20}" cy="${fy + tile * 2 + 17}" r="4.5" fill="#2563EB" stroke="#FFFFFF" stroke-width="1" />
          <circle cx="${fx + tile * 3 + 32}" cy="${fy + tile * 2 + 17}" r="4.5" fill="#2563EB" stroke="#FFFFFF" stroke-width="1" />
          <circle cx="${fx + tile * 3 + 44}" cy="${fy + tile * 2 + 17}" r="4.5" fill="#2563EB" stroke="#FFFFFF" stroke-width="1" />
          <text x="${fx + tile * 3 + 32}" y="${fy + tile * 2 + 33}" text-anchor="middle" font-size="8" font-weight="800" fill="#1E3A8A">Tags 42–45</text>
          <text x="${fx + tile * 3 + 32}" y="${fy + tile * 2 + 43}" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1E3A8A">Hướng lên (3)</text>

          <!-- Bottom Blue CELL (Downward tilted, Tags 38–41) -->
          <rect x="${fx + tile * 3 + 8}" y="${fy + tile * 3 + 12}" width="48" height="44" rx="5" fill="#DBEAFE" stroke="#2563EB" stroke-width="2" stroke-dasharray="3 2" />
          <text x="${fx + tile * 3 + 32}" y="${fy + tile * 3 + 30}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1E3A8A">BLUE CELL</text>
          <text x="${fx + tile * 3 + 32}" y="${fy + tile * 3 + 42}" text-anchor="middle" font-size="8" font-weight="700" fill="#1D4ED8">Tags 38–41</text>
          <text x="${fx + tile * 3 + 32}" y="${fy + tile * 3 + 52}" text-anchor="middle" font-size="7.5" fill="#1E40AF">(Chúc xuống)</text>

          <!-- Label BIOBUZZ center -->
          <rect x="${fx + tile * 2.55}" y="${fy + tile * 3 - 7}" width="54" height="14" rx="3" fill="#F59E0B" stroke="#18181B" stroke-width="1" />
          <text x="${fx + tile * 3}" y="${fy + tile * 3 + 3}" text-anchor="middle" font-size="8" font-weight="900" fill="#18181B">BIOBUZZ</text>
        </g>

        <!-- PRELOAD POLLEN INDICATOR -->
        <g class="${cls("scoring-elements")}" data-zone="scoring-elements">
          <rect x="20" y="${fy + fsize - 40}" width="118" height="40" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5" />
          <text x="79" y="${fy + fsize - 23}" text-anchor="middle" font-size="10" font-weight="800" fill="#92400E">POLLEN &amp; NECTAR</text>
          <text x="79" y="${fy + fsize - 9}" text-anchor="middle" font-size="9.5" fill="#78350F">4 Pre-load / Robot</text>
        </g>

        <!-- AUDIENCE LABEL -->
        <rect x="${fx + tile * 1.4}" y="${fy + fsize + 14}" width="${tile * 3.2}" height="24" rx="12" fill="#1C1C1E" />
        <text x="${fx + tile * 3}" y="${fy + fsize + 30}" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF" letter-spacing="0.06em">KHÁN GIẢ (AUDIENCE)</text>
      </svg>
    `;
  }

  function renderZoneDetail(onJumpRule, onOpenPdf) {
    const zone = window.FTC_OVERVIEW.fieldElements.find((z) => z.id === selectedZoneId) || window.FTC_OVERVIEW.fieldElements[1];
    const detailEl = document.getElementById("fieldDetailPanel");
    if (!detailEl) return;

    const specsHtml = zone.specs.map((s) => `<li>${s}</li>`).join("");
    const rulesHtml = zone.rules
      .map((r) => `<button type="button" class="ref-chip" data-jump-rule="${r}">${r}</button>`)
      .join("");

    detailEl.innerHTML = `
      <div class="ios-card-head">
        <div>
          <h2>${zone.name}</h2>
          <p class="ios-card-sub">${zone.section} · Trang ${zone.page}/175</p>
        </div>
        <button type="button" class="ios-tint-btn sm" data-pdf-page="${zone.page}" title="Mở Bản gốc TU13 ngay bên cạnh (không chuyển tab)">Bản gốc · tr.${zone.page}</button>
      </div>
      <ul class="field-detail-specs">${specsHtml}</ul>
      <div class="ios-callout orange">
        <span class="ios-callout-title">Điểm cần nhấn mạnh khi dạy đội</span>
        ${zone.teachingTip}
      </div>
      <div class="rule-foot">
        <div class="ref-links">
          <span>Luật liên quan:</span>
          ${rulesHtml}
        </div>
      </div>
    `;

    detailEl.querySelectorAll("[data-jump-rule]").forEach((btn) => {
      btn.addEventListener("click", () => onJumpRule(btn.dataset.jumpRule));
    });
    detailEl.querySelectorAll("[data-pdf-page]").forEach((btn) => {
      btn.addEventListener("click", () => onOpenPdf(Number(btn.dataset.pdfPage), zone.name));
    });
  }

  function renderZoneButtons(onSelect) {
    const wrap = document.getElementById("fieldZoneButtons");
    if (!wrap) return;
    wrap.innerHTML = window.FTC_OVERVIEW.fieldElements
      .map(
        (z) =>
          `<button type="button" class="zone-btn${z.id === selectedZoneId ? " is-active" : ""}" data-zone-btn="${z.id}">${z.name.split(" (")[0]}</button>`
      )
      .join("");

    wrap.querySelectorAll("[data-zone-btn]").forEach((btn) => {
      btn.addEventListener("click", () => onSelect(btn.dataset.zoneBtn));
    });
  }

  function renderCalculator() {
    const mount = document.getElementById("scoreCalculatorMount");
    if (!mount) return;

    const leavePts = calcState.leaveCount * 3;
    const autoParkPts = calcState.autoParkCount * 5;
    const teleopParkPts = calcState.teleopParkCount * 5;
    const swarmPts = leavePts + autoParkPts + teleopParkPts;

    const autoTipPts = calcState.autoTips * 20;
    const teleopTipPts = calcState.teleopTips * 20;
    const totalTips = calcState.autoTips + calcState.teleopTips;
    const cellPts = calcState.remainingCell * 2;

    const bottomNectarPts = calcState.bottomNectarCount * 5;
    const ownedFlowerPts = calcState.ownedFlowerBalls * 2;
    const gardenPts = calcState.gardenBalls * 1;
    const foulBonusPts = calcState.oppMinorFouls * 5 + calcState.oppMajorFouls * 20;

    const autoTotal = leavePts + autoParkPts + autoTipPts;
    const teleopTotal = teleopParkPts + teleopTipPts + cellPts + bottomNectarPts + ownedFlowerPts + gardenPts;
    const grandTotal = autoTotal + teleopTotal + foulBonusPts;

    const swarmEarned = swarmPts >= 16;
    const poll1Earned = totalTips >= 4;
    const poll2Earned = totalTips >= 7;
    const bonusRPs = (swarmEarned ? 1 : 0) + (poll1Earned ? 1 : 0) + (poll2Earned ? 1 : 0);

    const row = (label, key, min, max, ptsHint) => `
      <div class="calc-row">
        <div>
          <strong>${label}</strong>
          <div style="font-size:11.5px;color:#64748B;">${ptsHint}</div>
        </div>
        <div class="stepper">
          <button type="button" data-calc-dec="${key}" data-min="${min}" aria-label="Giảm ${label}">−</button>
          <span>${calcState[key]}</span>
          <button type="button" data-calc-inc="${key}" data-max="${max}" aria-label="Tăng ${label}">+</button>
        </div>
      </div>
    `;

    mount.innerHTML = `
      <div class="calc-layout">
        <div class="calc-groups">
          <div class="calc-box">
            <h3>Robot — LEAVE &amp; PARK (SWARM RP)</h3>
            ${row("LEAVE (hết AUTO)", "leaveCount", 0, 2, "3đ / Robot (tối đa 2)")}
            ${row("AUTO PARK (Loading Zone)", "autoParkCount", 0, 2, "5đ / Robot (tối đa 2)")}
            ${row("TELEOP PARK (Loading Zone)", "teleopParkCount", 0, 2, "5đ / Robot (tối đa 2)")}
          </div>

          <div class="calc-box">
            <h3>HIVE — TIPS &amp; CELL (POLLINATOR RP)</h3>
            ${row("HIVE TIP trong AUTO", "autoTips", 0, 10, "20đ / TIP")}
            ${row("HIVE TIP trong TELEOP", "teleopTips", 0, 20, "20đ / TIP")}
            ${row("Bóng còn trong CELL hướng lên", "remainingCell", 0, 20, "2đ / quả (cuối trận)")}
          </div>

          <div class="calc-box">
            <h3>FLOWER &amp; GARDEN (Cuối trận)</h3>
            ${row("Bottom NECTAR Bonus", "bottomNectarCount", 0, 4, "5đ / FLOWER (tối đa 4 hoa)")}
            ${row("Bóng trong FLOWER sở hữu", "ownedFlowerBalls", 0, 40, "2đ / quả (POLLEN & NECTAR)")}
            ${row("Bóng trong GARDEN mình", "gardenBalls", 0, 20, "1đ / quả (bất kể màu)")}
          </div>

          <div class="calc-box">
            <h3>Điểm thưởng từ lỗi đối thủ (Table 10-4)</h3>
            ${row("Đối thủ phạm MINOR FOUL", "oppMinorFouls", 0, 20, "+5đ / lỗi")}
            ${row("Đối thủ phạm MAJOR FOUL", "oppMajorFouls", 0, 15, "+20đ / lỗi")}
          </div>
        </div>

        <div class="calc-summary-card">
          <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#A1A1AA;font-weight:700;">TỔNG ĐIỂM LIÊN MINH</div>
          <div class="calc-total-score">${grandTotal}</div>

          <div class="calc-breakdown tabular">
            <div class="calc-breakdown-row"><span>Điểm AUTO</span><strong>${autoTotal} đ</strong></div>
            <div class="calc-breakdown-row"><span>Điểm TELEOP</span><strong>${teleopTotal} đ</strong></div>
            <div class="calc-breakdown-row"><span>Điểm từ Lỗi đối thủ</span><strong>+${foulBonusPts} đ</strong></div>
            <div class="calc-breakdown-row"><span>Tổng LEAVE + PARK</span><strong>${swarmPts} / 16 đ</strong></div>
            <div class="calc-breakdown-row"><span>Tổng HIVE TIPS</span><strong>${totalTips} TIPS</strong></div>
          </div>

          <div class="rp-status-list tabular">
            <div class="rp-status-item${swarmEarned ? " is-earned" : ""}">
              <span>SWARM RP (≥ 16đ)</span>
              <span>${swarmEarned ? "✓ +1 RP" : `Thiếu ${16 - swarmPts}đ`}</span>
            </div>
            <div class="rp-status-item${poll1Earned ? " is-earned" : ""}">
              <span>POLLINATOR 1 RP (≥ 4 TIPS)</span>
              <span>${poll1Earned ? "✓ +1 RP" : `Thiếu ${4 - totalTips} TIP`}</span>
            </div>
            <div class="rp-status-item${poll2Earned ? " is-earned" : ""}">
              <span>POLLINATOR 2 RP (≥ 7 TIPS)</span>
              <span>${poll2Earned ? "✓ +1 RP" : `Thiếu ${7 - totalTips} TIP`}</span>
            </div>
            <div style="font-size:12.5px;color:#D4D4D8;margin-top:4px;">
              RP thành tích: <strong style="color:#FCD34D;">+${bonusRPs} RP</strong> · Nếu THẮNG (+3 RP) = <strong style="color:#34D399;">${bonusRPs + 3} / 6 RP</strong>
            </div>
          </div>
        </div>
      </div>
    `;

    mount.querySelectorAll("[data-calc-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.calcDec;
        const min = Number(btn.dataset.min);
        if (calcState[key] > min) {
          calcState[key] -= 1;
          renderCalculator();
        }
      });
    });

    mount.querySelectorAll("[data-calc-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.calcInc;
        const max = Number(btn.dataset.max);
        if (calcState[key] < max) {
          calcState[key] += 1;
          renderCalculator();
        }
      });
    });
  }

  function init(onJumpRule, onOpenPdf) {
    const svgWrap = document.getElementById("biobuzzFieldSvgWrap");

    const selectZone = (id) => {
      selectedZoneId = id;
      if (svgWrap) {
        svgWrap.innerHTML = renderFieldSvg();
        svgWrap.querySelectorAll("[data-zone]").forEach((el) => {
          el.addEventListener("click", () => selectZone(el.dataset.zone));
        });
      }
      renderZoneButtons(selectZone);
      renderZoneDetail(onJumpRule, onOpenPdf);
    };

    selectZone("hive");
    renderCalculator();

    const resetBtn = document.getElementById("resetCalcBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        Object.keys(calcState).forEach((k) => (calcState[k] = 0));
        renderCalculator();
      });
    }
  }

  return { init };
})();
