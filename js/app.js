// ============================================================================
// FTC BIOBUZZ™ 2026–2027 (TU13) — Ứng dụng Học Luật, Dạy Đội & Kiểm Tra
// ============================================================================

(function () {
  const ALL_RULES = [
    ...window.FTC_RULES_GAME,
    ...window.FTC_RULES_ROBOT,
    ...window.FTC_RULES_EVENT
  ];

  // Bảng ánh xạ các mã luật gộp để bấm tham chiếu chéo KHÔNG BAO GIỜ bị gãy link
  const RULE_ALIAS = {
    I304: "I303",
    E103: "E101",
    E104: "E101",
    E106: "E102",
    E108: "E102",
    E114: "E102",
    E116: "E102",
    E117: "E102",
    E302: "E301",
    E502: "E504",
    E503: "E504",
    E505: "E504",
    E506: "E504",
    E507: "E504",
    E510: "E504",
    E511: "E504",
    E601: "E504",
    E701: "E504",
    E702: "E504",
    A202: "A201",
    A204: "A203",
    A205: "A203",
    A207: "A203",
    A208: "A203",
    A209: "A203",
    A210: "A203",
    A212: "A203",
    A213: "A203",
    A214: "A203",
    A215: "A203",
    R302: "R301",
    R304: "R301",
    R305: "R301",
    R504: "R503",
    R506: "R503",
    R602: "R601",
    R604: "R601",
    R606: "R605",
    R607: "R609",
    R608: "R505",
    R610: "R609",
    R612: "R609",
    R613: "R609",
    R706: "R701",
    R707: "R702",
    R708: "R702",
    R710: "R709",
    R711: "R705",
    R902: "R901",
    R903: "R901",
    R904: "R901",
    T202: "T201",
    T302: "T301",
    T303: "T301",
    T402: "T401",
    T403: "T401",
    T404: "T401",
    T405: "T401",
    T406: "T401",
    T701: "T601",
    T702: "T601",
    T703: "T601",
    T704: "T601",
    T705: "T601"
  };

  const ROLE_LABELS = {
    drive: "Drive Team",
    build: "Cơ khí & Điện",
    code: "Lập trình & Vision",
    event: "Sự kiện & Giải thưởng"
  };

  const STORAGE_KEYS = {
    mastered: "ftc_biobuzz_tu13_mastered_v1",
    history: "ftc_biobuzz_tu13_quiz_history_v1",
    checklists: "ftc_biobuzz_tu13_checklists_v1"
  };

  // ==================== STATE ====================
  let currentView = "rules";
  let pdfBlobUrl = null;
  let pendingPdfPage = null;

  const filters = {
    search: "",
    group: "all",
    importance: "all",
    role: "all"
  };

  let masteredSet = new Set(loadJson(STORAGE_KEYS.mastered, []));
  let checklistState = loadJson(STORAGE_KEYS.checklists, {});

  // Quiz state
  let quizSession = null;
  let quizTimerInterval = null;

  // Flashcard state
  let flashcards = [...window.FTC_FLASHCARDS];
  let flashIdx = 0;
  let flashFlipped = false;

  // ==================== HELPERS ====================
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  function resolveRuleId(code) {
    const upper = String(code || "").toUpperCase().trim();
    if (ALL_RULES.some((r) => r.id === upper)) return upper;
    if (RULE_ALIAS[upper]) return RULE_ALIAS[upper];
    return upper;
  }

  function findRuleById(code) {
    const resolved = resolveRuleId(code);
    return ALL_RULES.find((r) => r.id === resolved) || null;
  }

  function updateMasteryUI() {
    const el = document.getElementById("masteryCounter");
    if (el) el.textContent = `${masteredSet.size}/${ALL_RULES.length}`;
  }

  // ==================== PDF PAGE OPENER ====================
  function openPdfPage(page, contextTitle) {
    if (pdfBlobUrl) {
      window.open(`${pdfBlobUrl}#page=${page}`, "_blank", "noopener");
      showToast(`Đang mở file PDF TU13 tại Trang ${page}/175`);
      return;
    }
    pendingPdfPage = page;
    const modal = document.getElementById("pdfPromptModal");
    const body = document.getElementById("modalBody");
    const title = document.getElementById("modalTitle");
    if (!modal || !body) return;

    title.textContent = `Trích dẫn gốc: Trang ${page} / 175 (TU13)`;
    body.innerHTML = `
      <p>Nội dung <strong>${escapeHtml(contextTitle || "điều luật")}</strong> nằm tại <strong>Trang ${page} / 175</strong> trong tài liệu <em>2026–2027 FIRST Tech Challenge Competition Manual — BIOBUZZ™ Presented by RTX (Version: TU13)</em>.</p>
      <p>Để mở thẳng đúng <strong>Trang ${page}</strong> trên trình duyệt, hãy chọn file PDF TU13 lưu trên máy tính của bạn (chỉ cần chọn 1 lần cho cả phiên học, dữ liệu ở hoàn toàn trên máy bạn).</p>
      <p style="font-size:13px;color:#64748B;">Hoặc tải bản mới nhất từ trang chính thức: <a href="https://www.firstinspires.org/robotics/ftc" target="_blank" rel="noopener noreferrer">firstinspires.org/robotics/ftc ↗</a></p>
    `;
    modal.hidden = false;
  }

  function initPdfAttachment() {
    const fileInput = document.getElementById("pdfFileInput");
    const attachLabel = document.getElementById("pdfAttachLabel");
    const statusText = document.getElementById("pdfStatusText");
    const modal = document.getElementById("pdfPromptModal");

    const triggerPick = () => fileInput && fileInput.click();

    document.getElementById("sourcesAttachPdfBtn")?.addEventListener("click", triggerPick);
    document.getElementById("modalChoosePdfBtn")?.addEventListener("click", triggerPick);
    document.getElementById("closeModalBtn")?.addEventListener("click", () => (modal.hidden = true));
    document.getElementById("modalCancelBtn")?.addEventListener("click", () => (modal.hidden = true));
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });

    fileInput?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (pdfBlobUrl) URL.revokeObjectURL(pdfBlobUrl);
      pdfBlobUrl = URL.createObjectURL(file);
      attachLabel?.classList.add("is-loaded");
      if (statusText) statusText.textContent = "PDF TU13 đã nạp ✓";
      if (modal) modal.hidden = true;
      showToast(`Đã nạp "${file.name}"! Bấm vào bất kỳ số Trang nào để mở trực tiếp.`);
      if (pendingPdfPage) {
        const p = pendingPdfPage;
        pendingPdfPage = null;
        window.open(`${pdfBlobUrl}#page=${p}`, "_blank", "noopener");
      }
    });
  }

  // ==================== NAVIGATION & DEEP LINKING ====================
  function switchView(viewName, updateHash = true) {
    currentView = viewName;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view").forEach((sec) => {
      sec.classList.toggle("is-active", sec.id === `view-${viewName}`);
    });
    if (updateHash) {
      history.replaceState(null, "", `#${viewName}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToRule(rawCode) {
    const rule = findRuleById(rawCode);
    if (!rule) {
      showToast(`Không tìm thấy mã luật ${rawCode}`);
      return;
    }
    // Reset filters so the target rule is guaranteed visible
    filters.search = "";
    filters.group = "all";
    filters.importance = "all";
    filters.role = "all";
    syncFilterControls();
    switchView("rules", false);
    renderRules();
    history.replaceState(null, "", `#rule-${rule.id}`);

    requestAnimationFrame(() => {
      const card = document.getElementById(`rule-${rule.id}`);
      if (!card) return;
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      document.querySelectorAll(".rule-card.is-highlighted").forEach((c) => c.classList.remove("is-highlighted"));
      card.classList.add("is-highlighted");
      setTimeout(() => card.classList.remove("is-highlighted"), 2600);
    });
  }

  function handleUrlHash() {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    if (hash.startsWith("rule-")) {
      jumpToRule(hash.slice(5));
      return;
    }
    if (["rules", "field", "quiz", "teach", "sources"].includes(hash)) {
      switchView(hash, false);
    }
  }

  function copyRuleLink(ruleId) {
    const base = window.location.href.split("#")[0];
    const url = `${base}#rule-${ruleId}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        () => showToast(`Đã sao chép đường dẫn tới luật ${ruleId}!`),
        () => showToast(`Đường dẫn luật: #rule-${ruleId}`)
      );
    } else {
      window.prompt("Sao chép đường dẫn điều luật:", url);
    }
  }

  // ==================== VIEW 1: RULES LIBRARY ====================
  function syncFilterControls() {
    const s = document.getElementById("ruleSearchInput");
    const g = document.getElementById("groupFilter");
    const i = document.getElementById("importanceFilter");
    const clr = document.getElementById("clearSearchBtn");
    if (s) s.value = filters.search;
    if (g) g.value = filters.group;
    if (i) i.value = filters.importance;
    if (clr) clr.hidden = !filters.search;
    document.querySelectorAll(".role-pill").forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.role === filters.role);
    });
  }

  function getFilteredRules() {
    const q = filters.search.trim().toLowerCase();
    return ALL_RULES.filter((r) => {
      if (filters.group !== "all" && r.group !== filters.group) return false;
      if (filters.role !== "all" && !r.roles.includes(filters.role)) return false;
      if (filters.importance === "critical" && r.importance !== "critical") return false;
      if (filters.importance === "biobuzz" && r.evergreen !== false) return false;
      if (filters.importance === "unmastered" && masteredSet.has(r.id)) return false;
      if (q) {
        const hay = [
          r.id,
          r.subsection,
          r.titleVi,
          r.titleEn,
          r.summary,
          r.violation,
          r.orangeBox,
          r.verbatimEn,
          ...(r.details || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderQuickJumpChips() {
    const hotRules = ["G304", "G402", "G403", "G407", "G408", "G409", "G410", "G417", "G418", "G421", "G423", "G426", "G427", "R105", "R503", "A201", "T301"];
    const mount = document.getElementById("quickJumpChips");
    if (!mount) return;
    mount.innerHTML = hotRules
      .map((id) => `<button type="button" class="jump-chip" data-jump-rule="${id}">${id}</button>`)
      .join("");
    mount.querySelectorAll("[data-jump-rule]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToRule(btn.dataset.jumpRule));
    });
  }

  function renderRules() {
    const list = getFilteredRules();
    const container = document.getElementById("rulesContainer");
    const countEl = document.getElementById("rulesResultCount");
    if (countEl) countEl.textContent = `Hiển thị ${list.length} / ${ALL_RULES.length} cụm điều luật`;
    if (!container) return;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Không tìm thấy điều luật phù hợp</h3>
          <p style="margin-top:6px;">Thử xóa bộ lọc hoặc tìm theo mã luật gốc (vd: G410, R105, A201, T301).</p>
          <button type="button" class="btn btn-secondary btn-sm" id="resetAllFiltersBtn" style="margin-top:12px;">Đặt lại tất cả bộ lọc</button>
        </div>
      `;
      document.getElementById("resetAllFiltersBtn")?.addEventListener("click", () => {
        filters.search = "";
        filters.group = "all";
        filters.importance = "all";
        filters.role = "all";
        syncFilterControls();
        renderRules();
      });
      return;
    }

    let lastSub = "";
    const htmlParts = [];

    list.forEach((r) => {
      if (r.subsection !== lastSub) {
        lastSub = r.subsection;
        htmlParts.push(`<div class="subsection-divider">${escapeHtml(r.subsection)}</div>`);
      }

      const isMastered = masteredSet.has(r.id);
      const typeTag = r.evergreen
        ? `<span class="tag-sample tag-evergreen">*Evergreen</span>`
        : `<span class="tag-sample tag-biobuzz">🐝 BIOBUZZ 2026–27</span>`;
      const criticalTag = r.importance === "critical" ? `<span class="badge-critical">🔥 Luật sống còn</span>` : "";

      const bulletsHtml = (r.details || []).map((d) => `<li>${escapeHtml(d)}</li>`).join("");
      const refsHtml = (r.refs || [])
        .map((ref) => `<button type="button" class="ref-chip" data-jump-rule="${ref}">${ref}</button>`)
        .join("");
      const rolesHtml = (r.roles || [])
        .map((role) => `<span class="mini-role-tag">${ROLE_LABELS[role] || role}</span>`)
        .join("");

      htmlParts.push(`
        <article id="rule-${r.id}" class="rule-card${r.evergreen ? "" : " is-biobuzz"}${isMastered ? " is-mastered" : ""}">
          <div class="rule-head">
            <div class="rule-title-group">
              <div class="rule-badges">
                <span class="rule-code-badge">${escapeHtml(r.id)}</span>
                ${typeTag}
                ${criticalTag}
                <span class="rule-meta-page">Trang ${r.page} / 175 · TU13</span>
              </div>
              <h3 class="rule-title-vi">${escapeHtml(r.titleVi)}</h3>
              <div class="rule-title-en">${escapeHtml(r.titleEn)}</div>
            </div>

            <div class="rule-actions">
              <button type="button" class="pdf-mini-btn" data-pdf-page="${r.page}" data-pdf-title="${escapeHtml(r.id + " — " + r.titleVi)}">📄 Trang ${r.page}</button>
              <button type="button" class="rule-action-btn" data-copy-link="${r.id}" title="Sao chép đường dẫn trực tiếp tới điều luật này">🔗 Copy link</button>
              <button type="button" class="rule-action-btn${isMastered ? " is-done" : ""}" data-toggle-master="${r.id}">
                ${isMastered ? "✓ Đã học" : "○ Đánh dấu đã học"}
              </button>
            </div>
          </div>

          <div class="rule-violation-bar sev-${r.severity}">
            <span>⚖️ Xử phạt / Hậu quả:</span>
            <span>${escapeHtml(r.violation)}</span>
          </div>

          <p class="rule-summary">${escapeHtml(r.summary)}</p>
          ${bulletsHtml ? `<ul class="rule-bullets">${bulletsHtml}</ul>` : ""}

          ${
            r.orangeBox
              ? `<div class="orange-callout">
                  <span class="orange-callout-label">⚠ Lưu ý hộp cam (Competition Manual TU13 · Trang ${r.page})</span>
                  ${escapeHtml(r.orangeBox)}
                </div>`
              : ""
          }

          <details class="rule-verbatim">
            <summary>Xem nguyên văn tiếng Anh (TU13 Verbatim — nguồn thẩm quyền cao nhất theo Sec 1.7.2)</summary>
            <blockquote>"${escapeHtml(r.verbatimEn)}" — <strong>Rule ${escapeHtml(r.id)}, Page ${r.page} of 175 (TU13)</strong></blockquote>
          </details>

          <div class="rule-foot">
            <div class="ref-links">
              <span>Tham chiếu chéo:</span>
              ${refsHtml || "<span>Không có</span>"}
            </div>
            <div class="role-tags">${rolesHtml}</div>
          </div>
        </article>
      `);
    });

    container.innerHTML = htmlParts.join("");

    // Bind events inside rule cards
    container.querySelectorAll("[data-pdf-page]").forEach((btn) => {
      btn.addEventListener("click", () => openPdfPage(Number(btn.dataset.pdfPage), btn.dataset.pdfTitle));
    });
    container.querySelectorAll("[data-copy-link]").forEach((btn) => {
      btn.addEventListener("click", () => copyRuleLink(btn.dataset.copyLink));
    });
    container.querySelectorAll("[data-jump-rule]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToRule(btn.dataset.jumpRule));
    });
    container.querySelectorAll("[data-toggle-master]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleMaster;
        if (masteredSet.has(id)) {
          masteredSet.delete(id);
        } else {
          masteredSet.add(id);
        }
        saveJson(STORAGE_KEYS.mastered, [...masteredSet]);
        updateMasteryUI();
        renderRules();
      });
    });
  }

  // ==================== VIEW 2: STATIC TABLES IN FIELD VIEW ====================
  function renderFieldReferenceTables() {
    const ov = window.FTC_OVERVIEW;

    // Table 10-2
    const scoreTbl = document.getElementById("scoringRefTable");
    if (scoreTbl) {
      scoreTbl.innerHTML = `
        <thead>
          <tr><th>Nhóm</th><th>Hạng mục ghi điểm</th><th>AUTO</th><th>TELEOP</th><th>Nguồn</th></tr>
        </thead>
        <tbody class="tabular">
          ${ov.scoringTable
            .map(
              (r) => `<tr>
              <td><strong>${escapeHtml(r.category)}</strong></td>
              <td>${escapeHtml(r.item)}</td>
              <td><strong>${escapeHtml(r.auto)}</strong></td>
              <td><strong>${escapeHtml(r.teleop)}</strong></td>
              <td style="font-size:12px;color:#64748B;">${escapeHtml(r.ref)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      `;
    }

    // Table 10-3
    const rpTbl = document.getElementById("rpRefTable");
    if (rpTbl) {
      rpTbl.innerHTML = `
        <thead>
          <tr><th>Loại RP</th><th>Thưởng</th><th>Giải Khu vực &amp; Vòng loại</th><th>Championship</th></tr>
        </thead>
        <tbody class="tabular">
          ${ov.rpThresholds
            .map(
              (r) => `<tr>
              <td><strong>${escapeHtml(r.name)}</strong></td>
              <td><span class="tag-sample tag-evergreen">${escapeHtml(r.rp)}</span></td>
              <td>${escapeHtml(r.regional)}</td>
              <td style="color:#64748B;">${escapeHtml(r.champ)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      `;
    }

    // Match Timeline Table 9-1
    const tlMount = document.getElementById("matchTimelineMount");
    if (tlMount) {
      tlMount.innerHTML = ov.matchTimeline
        .map(
          (t) => `
          <div class="timeline-item${t.critical ? " is-critical" : ""}">
            <div class="timeline-time">⏱ ${escapeHtml(t.timer)}</div>
            <div class="timeline-phase">${escapeHtml(t.phase)}</div>
            <div class="timeline-audio">🔊 ${escapeHtml(t.audio)}</div>
            <div class="timeline-detail">${escapeHtml(t.detail)}</div>
            <div style="font-family:var(--font-mono);font-size:11px;color:#64748B;margin-top:6px;">${escapeHtml(t.ref)}</div>
          </div>
        `
        )
        .join("");
    }

    // Duration Terms
    const durMount = document.getElementById("durationTermsMount");
    if (durMount) {
      durMount.innerHTML = ov.durationTerms
        .map(
          (d) => `
          <div class="duration-box">
            <strong>${escapeHtml(d.term)}</strong>
            <div>${escapeHtml(d.meaning)}</div>
            <div style="font-size:11px;color:#64748B;margin-top:4px;">${escapeHtml(d.ref)}</div>
          </div>
        `
        )
        .join("");
    }

    // Penalties Table 10-4
    const penMount = document.getElementById("penaltiesMount");
    if (penMount) {
      penMount.innerHTML = ov.penalties
        .map(
          (p) => `
          <div class="penalty-card">
            <span class="penalty-badge ${p.badge}">${escapeHtml(p.type)}</span>
            <p style="font-weight:650;font-size:14px;">${escapeHtml(p.effect)}</p>
            <p style="font-size:13px;color:#52525B;margin-top:5px;">${escapeHtml(p.note)}</p>
            <div style="font-family:var(--font-mono);font-size:11px;color:#64748B;margin-top:6px;">${escapeHtml(p.ref)}</div>
          </div>
        `
        )
        .join("");
    }

    // Glossary
    const glMount = document.getElementById("glossaryMount");
    if (glMount) {
      glMount.innerHTML = ov.glossary
        .map(
          (g) => `
          <div class="glossary-item">
            <div class="glossary-term">
              <span>${escapeHtml(g.term)}</span>
              <button type="button" class="pdf-mini-btn" style="min-height:26px;padding:2px 7px;font-size:11px;" data-pdf-page="${g.page}" data-pdf-title="Glossary: ${escapeHtml(g.term)}">tr.${g.page}</button>
            </div>
            <p>${escapeHtml(g.def)}</p>
          </div>
        `
        )
        .join("");
    }

    // Bind pdf buttons in view-field
    document.querySelectorAll("#view-field [data-pdf-page]").forEach((btn) => {
      btn.addEventListener("click", () => openPdfPage(Number(btn.dataset.pdfPage), btn.dataset.pdfTitle || "Sách luật TU13"));
    });
  }

  // ==================== VIEW 3: QUIZ ENGINE ====================
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatSeconds(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderQuizHistory() {
    const list = loadJson(STORAGE_KEYS.history, []);
    const mount = document.getElementById("quizHistoryList");
    if (!mount) return;
    if (list.length === 0) {
      mount.innerHTML = `<p style="color:#64748B;font-size:13.5px;">Chưa có bài kiểm tra nào được lưu trên máy này. Hãy chọn chế độ bên trái để bắt đầu!</p>`;
      return;
    }
    mount.innerHTML = list
      .slice(0, 10)
      .map(
        (h) => `
        <div class="history-item">
          <div>
            <strong>${escapeHtml(h.member || "Thành viên ẩn danh")}</strong>
            <div style="font-size:12px;color:#64748B;">${escapeHtml(h.modeLabel)} · ${escapeHtml(h.date)} · ⏱ ${escapeHtml(h.duration)}</div>
          </div>
          <span class="history-score ${h.percent >= 80 ? "pass" : "fail"}">${h.correct}/${h.total} (${h.percent}%)</span>
        </div>
      `
      )
      .join("");
  }

  function startQuiz(overrideTopic = null) {
    const member = document.getElementById("quizMemberName")?.value.trim() || "Thành viên đội";
    const modeSelect = document.getElementById("quizModeSelect");
    const topicSelect = document.getElementById("quizTopicSelect");
    const immediate = document.getElementById("quizImmediateFeedback")?.checked ?? true;

    let mode = modeSelect?.value || "exam20";
    let topic = topicSelect?.value || "scoring";
    if (overrideTopic) {
      mode = "topic";
      topic = overrideTopic;
      if (modeSelect) modeSelect.value = "topic";
      if (topicSelect) topicSelect.value = overrideTopic;
      const tf = document.getElementById("quizTopicField");
      if (tf) tf.hidden = false;
    }

    let pool = [];
    let modeLabel = "";

    if (mode === "exam20") {
      pool = shuffle(window.FTC_QUIZ_BANK).slice(0, 20);
      modeLabel = "Thi thử 20 câu";
    } else if (mode === "all45") {
      pool = shuffle(window.FTC_QUIZ_BANK);
      modeLabel = "Tổng ôn 45 câu";
    } else if (mode === "traps") {
      pool = shuffle(window.FTC_QUIZ_BANK.filter((q) => q.difficulty !== "Cơ bản"));
      modeLabel = "Trọng tài khó";
    } else {
      pool = shuffle(window.FTC_QUIZ_BANK.filter((q) => q.topic === topic));
      const topicNames = {
        scoring: "Tính điểm & BIOBUZZ",
        drive: "Drive Team & Sân đấu",
        fouls: "Lỗi phạt & Thẻ",
        robot: "Robot & Inspection",
        event_awards: "Sự kiện & Portfolio"
      };
      modeLabel = `Chuyên đề: ${topicNames[topic] || topic}`;
    }

    // Xáo trộn thứ tự các phương án A/B/C/D cho mỗi câu hỏi để chống học vẹt vị trí!
    const prepared = pool.map((q) => {
      const indexed = q.options.map((text, idx) => ({ text, isRight: idx === q.answer }));
      const mixed = shuffle(indexed);
      return {
        ...q,
        mixedOptions: mixed.map((x) => x.text),
        correctIndex: mixed.findIndex((x) => x.isRight)
      };
    });

    quizSession = {
      member,
      modeLabel,
      immediate,
      questions: prepared,
      answers: new Array(prepared.length).fill(null),
      currentIdx: 0,
      seconds: 0
    };

    document.getElementById("quizSetupPanel").hidden = true;
    document.getElementById("quizResultPanel").hidden = true;
    document.getElementById("quizActivePanel").hidden = false;

    clearInterval(quizTimerInterval);
    quizTimerInterval = setInterval(() => {
      if (!quizSession) return;
      quizSession.seconds += 1;
      const tEl = document.getElementById("quizTimerDisplay");
      if (tEl) tEl.textContent = formatSeconds(quizSession.seconds);
    }, 1000);

    renderActiveQuestion();
  }

  function renderActiveQuestion() {
    if (!quizSession) return;
    const { questions, answers, currentIdx, immediate } = quizSession;
    const q = questions[currentIdx];
    const chosen = answers[currentIdx];

    document.getElementById("quizProgressLabel").textContent = `Câu ${currentIdx + 1} / ${questions.length}`;
    document.getElementById("quizDiffBadge").textContent = q.difficulty;
    document.getElementById("quizProgressFill").style.width = `${((currentIdx + 1) / questions.length) * 100}%`;
    document.getElementById("quizQuestionText").textContent = q.question;

    const letters = ["A", "B", "C", "D"];
    const optsMount = document.getElementById("quizOptionsList");
    const locked = immediate && chosen !== null;

    optsMount.innerHTML = q.mixedOptions
      .map((optText, i) => {
        let cls = "quiz-option";
        if (locked) {
          if (i === q.correctIndex) cls += " is-correct";
          else if (i === chosen) cls += " is-wrong";
        } else if (i === chosen) {
          cls += " is-selected";
        }
        return `
          <button type="button" class="${cls}" data-opt-idx="${i}" ${locked ? "disabled" : ""}>
            <span class="option-letter">${letters[i]}</span>
            <span>${escapeHtml(optText)}</span>
          </button>
        `;
      })
      .join("");

    optsMount.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        quizSession.answers[currentIdx] = Number(btn.dataset.optIdx);
        renderActiveQuestion();
      });
    });

    const fb = document.getElementById("quizFeedbackBox");
    if (locked) {
      const isRight = chosen === q.correctIndex;
      const ruleObj = findRuleById(q.ruleId);
      fb.hidden = false;
      fb.className = `quiz-feedback ${isRight ? "is-correct" : "is-wrong"}`;
      fb.innerHTML = `
        <strong>${isRight ? "✅ Chính xác!" : "❌ Chưa đúng!"}</strong>
        <p style="margin-top:6px;">${escapeHtml(q.explanation)}</p>
        <div style="font-family:var(--font-mono);font-size:12px;margin-top:6px;color:#475569;">Nguồn TU13: ${escapeHtml(q.refLabel)}</div>
        <div class="quiz-feedback-actions">
          <button type="button" class="ref-chip" id="fbJumpRuleBtn">Xem luật ${escapeHtml(q.ruleId)} ↗</button>
          ${ruleObj ? `<button type="button" class="pdf-mini-btn" id="fbPdfBtn">📄 Trang ${ruleObj.page}</button>` : ""}
        </div>
      `;
      document.getElementById("fbJumpRuleBtn")?.addEventListener("click", () => jumpToRule(q.ruleId));
      document.getElementById("fbPdfBtn")?.addEventListener("click", () => openPdfPage(ruleObj.page, `${ruleObj.id} — ${ruleObj.titleVi}`));
    } else {
      fb.hidden = true;
    }

    const prevBtn = document.getElementById("prevQuestionBtn");
    const nextBtn = document.getElementById("nextQuestionBtn");
    prevBtn.disabled = currentIdx === 0;
    nextBtn.disabled = chosen === null;
    nextBtn.textContent = currentIdx === questions.length - 1 ? "Nộp bài & Chấm điểm ✓" : "Câu tiếp theo →";
  }

  function finishQuiz() {
    if (!quizSession) return;
    clearInterval(quizTimerInterval);

    const { member, modeLabel, questions, answers, seconds } = quizSession;
    let correct = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) correct += 1;
    });
    const total = questions.length;
    const percent = Math.round((correct / total) * 100);
    const passed = percent >= 80;
    const duration = formatSeconds(seconds);

    // Lưu lịch sử
    const history = loadJson(STORAGE_KEYS.history, []);
    history.unshift({
      member,
      modeLabel,
      correct,
      total,
      percent,
      duration,
      date: new Date().toLocaleString("vi-VN")
    });
    saveJson(STORAGE_KEYS.history, history.slice(0, 20));
    renderQuizHistory();

    document.getElementById("quizActivePanel").hidden = true;
    const resPanel = document.getElementById("quizResultPanel");
    resPanel.hidden = false;

    const letters = ["A", "B", "C", "D"];
    const wrongFirst = questions
      .map((q, idx) => ({ q, idx, chosen: answers[idx], ok: answers[idx] === q.correctIndex }))
      .sort((a, b) => Number(a.ok) - Number(b.ok));

    resPanel.innerHTML = `
      <div class="result-banner ${passed ? "pass" : "fail"}">
        <div>
          <div style="font-size:13px;font-weight:700;text-transform:uppercase;">${passed ? "🎉 ĐẠT CHUẨN RA SÂN (≥ 80%)" : "⚠ CHƯA ĐẠT CHUẨN (< 80%) — CẦN ÔN LẠI CÁC CÂU SAI"}</div>
          <h2 style="margin-top:4px;">${escapeHtml(member)} — ${escapeHtml(modeLabel)}</h2>
          <p style="margin-top:4px;font-size:13.5px;">Thời gian: <strong>${duration}</strong> · Ngày kiểm tra: ${new Date().toLocaleString("vi-VN")} · Chuẩn sách luật BIOBUZZ TU13</p>
        </div>
        <div class="result-big-score">${correct}/${total} (${percent}%)</div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
        <button type="button" class="btn btn-primary" id="retryQuizBtn">Làm bài kiểm tra mới</button>
        <button type="button" class="btn btn-secondary" onclick="window.print()">🖨️ In phiếu kết quả cho Đội trưởng</button>
      </div>

      <h3>Chi tiết từng câu (Ưu tiên hiện câu sai trước để ôn tập)</h3>
      <div class="review-list">
        ${wrongFirst
          .map(({ q, idx, chosen, ok }) => {
            const ruleObj = findRuleById(q.ruleId);
            return `
              <div class="review-item ${ok ? "is-correct" : "is-wrong"}">
                <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                  <strong>Câu ${idx + 1}: ${escapeHtml(q.question)}</strong>
                  <span style="font-weight:800;color:${ok ? "#047857" : "#DC2626"};">${ok ? "✓ Đúng" : "✕ Sai"}</span>
                </div>
                <p style="font-size:13.5px;margin-top:6px;">
                  Bạn chọn: <strong>${chosen !== null ? letters[chosen] + ". " + escapeHtml(q.mixedOptions[chosen]) : "Chưa chọn"}</strong>
                  ${!ok ? `<br/>Đáp án đúng: <strong style="color:#047857;">${letters[q.correctIndex]}. ${escapeHtml(q.mixedOptions[q.correctIndex])}</strong>` : ""}
                </p>
                <p style="font-size:13.5px;color:#3F3F46;margin-top:6px;">💡 ${escapeHtml(q.explanation)}</p>
                <div style="margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span style="font-family:var(--font-mono);font-size:12px;color:#64748B;">${escapeHtml(q.refLabel)}</span>
                  <button type="button" class="ref-chip" data-jump-rule="${q.ruleId}">Mở luật ${q.ruleId} ↗</button>
                  ${ruleObj ? `<button type="button" class="pdf-mini-btn" data-pdf-page="${ruleObj.page}" data-pdf-title="${escapeHtml(ruleObj.id)}">📄 Trang ${ruleObj.page}</button>` : ""}
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    document.getElementById("retryQuizBtn")?.addEventListener("click", () => {
      resPanel.hidden = true;
      document.getElementById("quizSetupPanel").hidden = false;
    });
    resPanel.querySelectorAll("[data-jump-rule]").forEach((b) => {
      b.addEventListener("click", () => jumpToRule(b.dataset.jumpRule));
    });
    resPanel.querySelectorAll("[data-pdf-page]").forEach((b) => {
      b.addEventListener("click", () => openPdfPage(Number(b.dataset.pdfPage), b.dataset.pdfTitle));
    });
  }

  function initQuizControls() {
    const modeSelect = document.getElementById("quizModeSelect");
    const topicField = document.getElementById("quizTopicField");
    modeSelect?.addEventListener("change", () => {
      if (topicField) topicField.hidden = modeSelect.value !== "topic";
    });

    document.getElementById("startQuizBtn")?.addEventListener("click", () => startQuiz());
    document.getElementById("clearHistoryBtn")?.addEventListener("click", () => {
      saveJson(STORAGE_KEYS.history, []);
      renderQuizHistory();
      showToast("Đã xóa lịch sử kiểm tra.");
    });

    document.getElementById("quitQuizBtn")?.addEventListener("click", () => {
      clearInterval(quizTimerInterval);
      quizSession = null;
      document.getElementById("quizActivePanel").hidden = true;
      document.getElementById("quizSetupPanel").hidden = false;
    });

    document.getElementById("prevQuestionBtn")?.addEventListener("click", () => {
      if (!quizSession || quizSession.currentIdx <= 0) return;
      quizSession.currentIdx -= 1;
      renderActiveQuestion();
    });

    document.getElementById("nextQuestionBtn")?.addEventListener("click", () => {
      if (!quizSession) return;
      if (quizSession.currentIdx < quizSession.questions.length - 1) {
        quizSession.currentIdx += 1;
        renderActiveQuestion();
      } else {
        finishQuiz();
      }
    });

    renderQuizHistory();
  }

  // ==================== VIEW 4: TEACHING, FLASHCARDS & CHECKLISTS ====================
  function renderFlashcard() {
    const card = flashcards[flashIdx];
    const el = document.getElementById("flashcardCard");
    if (!el || !card) return;
    el.classList.toggle("is-flipped", flashFlipped);
    el.setAttribute("aria-pressed", String(flashFlipped));
    document.getElementById("flashcardCounter").textContent = `${flashIdx + 1} / ${flashcards.length}`;
    document.getElementById("flashcardSideLabel").textContent = flashFlipped
      ? `ĐÁP ÁN CHUẨN TU13 · LUẬT ${card.ruleId} (TRANG ${card.page})`
      : "CÂU HỎI ÔN TẬP NHANH";
    document.getElementById("flashcardContent").textContent = flashFlipped ? card.back : card.front;
    document.getElementById("flashcardHint").textContent = flashFlipped
      ? "Bấm lại để lật về câu hỏi · Hoặc bấm nút bên dưới để mở điều luật gốc"
      : "Bấm vào thẻ (hoặc phím Space) để lật xem đáp án chuẩn sách luật";
  }

  function renderChecklists() {
    ["prematch", "inspection"].forEach((groupKey) => {
      const mount = document.getElementById(`${groupKey}ChecklistMount`);
      if (!mount) return;
      const items = window.FTC_TEACHING.checklists[groupKey];
      mount.innerHTML = items
        .map((item) => {
          const checked = Boolean(checklistState[item.id]);
          return `
            <label class="checklist-row${checked ? " is-checked" : ""}">
              <input type="checkbox" data-chk-id="${item.id}" ${checked ? "checked" : ""} />
              <span class="checklist-text">${escapeHtml(item.text)}</span>
              <span class="checklist-ref">${escapeHtml(item.ref)}</span>
            </label>
          `;
        })
        .join("");

      mount.querySelectorAll("[data-chk-id]").forEach((inp) => {
        inp.addEventListener("change", () => {
          checklistState[inp.dataset.chkId] = inp.checked;
          saveJson(STORAGE_KEYS.checklists, checklistState);
          renderChecklists();
        });
      });
    });
  }

  function renderTeachingView() {
    // Curriculum
    const curMount = document.getElementById("curriculumMount");
    if (curMount) {
      curMount.innerHTML = window.FTC_TEACHING.curriculum
        .map(
          (s) => `
          <div class="session-card">
            <div class="session-head">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="session-pill">${escapeHtml(s.session)} · ${escapeHtml(s.duration)}</span>
                <h3>${escapeHtml(s.title)}</h3>
              </div>
              <span class="mini-role-tag">Đối tượng: ${escapeHtml(s.audience)}</span>
            </div>
            <ul class="session-objectives">
              ${s.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}
            </ul>
            <div class="session-foot">
              <div class="ref-links">
                <span>Luật trọng tâm:</span>
                ${s.keyRules.map((r) => `<button type="button" class="ref-chip" data-jump-rule="${r}">${r}</button>`).join("")}
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-start-topic-quiz="${s.suggestedQuizTopic}">📝 Kiểm tra cuối buổi →</button>
            </div>
          </div>
        `
        )
        .join("");

      curMount.querySelectorAll("[data-jump-rule]").forEach((b) => {
        b.addEventListener("click", () => jumpToRule(b.dataset.jumpRule));
      });
      curMount.querySelectorAll("[data-start-topic-quiz]").forEach((b) => {
        b.addEventListener("click", () => {
          switchView("quiz");
          startQuiz(b.dataset.startTopicQuiz);
        });
      });
    }

    // Flashcards
    renderFlashcard();
    document.getElementById("flashcardCard")?.addEventListener("click", () => {
      flashFlipped = !flashFlipped;
      renderFlashcard();
    });
    document.getElementById("prevFlashcardBtn")?.addEventListener("click", () => {
      flashIdx = (flashIdx - 1 + flashcards.length) % flashcards.length;
      flashFlipped = false;
      renderFlashcard();
    });
    document.getElementById("nextFlashcardBtn")?.addEventListener("click", () => {
      flashIdx = (flashIdx + 1) % flashcards.length;
      flashFlipped = false;
      renderFlashcard();
    });
    document.getElementById("shuffleFlashcardsBtn")?.addEventListener("click", () => {
      flashcards = shuffle(flashcards);
      flashIdx = 0;
      flashFlipped = false;
      renderFlashcard();
      showToast("Đã xáo trộn bộ Flashcard!");
    });
    document.getElementById("jumpFlashcardRuleBtn")?.addEventListener("click", () => {
      jumpToRule(flashcards[flashIdx].ruleId);
    });

    // Keyboard shortcut Space/Arrows when on teach view
    document.addEventListener("keydown", (e) => {
      if (currentView !== "teach") return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.code === "Space") {
        e.preventDefault();
        flashFlipped = !flashFlipped;
        renderFlashcard();
      } else if (e.code === "ArrowRight") {
        flashIdx = (flashIdx + 1) % flashcards.length;
        flashFlipped = false;
        renderFlashcard();
      } else if (e.code === "ArrowLeft") {
        flashIdx = (flashIdx - 1 + flashcards.length) % flashcards.length;
        flashFlipped = false;
        renderFlashcard();
      }
    });

    // Checklists
    renderChecklists();
    document.querySelectorAll("[data-reset-checklist]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.resetChecklist;
        window.FTC_TEACHING.checklists[key].forEach((i) => delete checklistState[i.id]);
        saveJson(STORAGE_KEYS.checklists, checklistState);
        renderChecklists();
        showToast("Đã đặt lại checklist.");
      });
    });
  }

  // ==================== VIEW 5: OFFICIAL SOURCES & FULL INDEX ====================
  function renderSourcesView() {
    const ov = window.FTC_OVERVIEW;

    // Principles
    const pMount = document.getElementById("manualPrinciplesMount");
    if (pMount) {
      pMount.innerHTML = `
        <div class="principle-box">
          <h3>📖 Nguồn thẩm quyền &amp; Đơn vị đo</h3>
          <p>${escapeHtml(ov.manual.englishAuthorityNote)}</p>
        </div>
        <div class="principle-box">
          <h3>🗓️ Lịch cập nhật Team Updates</h3>
          <p>${escapeHtml(ov.manual.teamUpdatesNote)}</p>
        </div>
        <div class="principle-box">
          <h3>❓ Hệ thống Hỏi–Đáp Q&amp;A</h3>
          <p>${escapeHtml(ov.manual.qaNote)}</p>
        </div>
      `;
    }

    // Official Links
    const lMount = document.getElementById("officialLinksMount");
    if (lMount) {
      lMount.innerHTML = ov.officialLinks
        .map(
          (l) => `
          <div class="official-link-item">
            <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.title)} ↗</a>
            <div class="official-link-meta">${escapeHtml(l.url)} · ${escapeHtml(l.source)}</div>
            <p style="font-size:13px;color:#52525B;">${escapeHtml(l.desc)}</p>
          </div>
        `
        )
        .join("");
    }

    // Rule Prefixes Table
    const preTbl = document.getElementById("rulePrefixesTable");
    if (preTbl) {
      preTbl.innerHTML = `
        <thead>
          <tr><th>Ký hiệu</th><th>Chương (Section)</th><th>Nội dung</th><th>Trang</th></tr>
        </thead>
        <tbody class="tabular">
          ${ov.rulePrefixes
            .map(
              (p) => `<tr>
              <td><span class="rule-code-badge" style="font-size:12px;">${p.code}</span></td>
              <td><strong>${escapeHtml(p.section)}</strong></td>
              <td>${escapeHtml(p.vi)}</td>
              <td style="white-space:nowrap;">${escapeHtml(p.pages)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      `;
    }

    // Full Rule Index Table with deep-links & PDF triggers
    const idxTbl = document.getElementById("fullRuleIndexTable");
    if (idxTbl) {
      idxTbl.innerHTML = `
        <thead>
          <tr><th>Mã luật</th><th>Loại</th><th>Nội dung chính</th><th>Trang TU13</th><th>Đường dẫn</th></tr>
        </thead>
        <tbody class="tabular">
          ${ALL_RULES.map(
            (r) => `<tr>
              <td><button type="button" class="ref-chip" data-jump-rule="${r.id}">${escapeHtml(r.id)}</button></td>
              <td>${r.evergreen ? `<span class="tag-sample tag-evergreen">*Evergreen</span>` : `<span class="tag-sample tag-biobuzz">BIOBUZZ</span>`}</td>
              <td><strong>${escapeHtml(r.titleVi)}</strong></td>
              <td><button type="button" class="pdf-mini-btn" data-pdf-page="${r.page}" data-pdf-title="${escapeHtml(r.id)}">📄 tr.${r.page}</button></td>
              <td><button type="button" class="rule-action-btn" data-copy-link="${r.id}">🔗 #rule-${r.id}</button></td>
            </tr>`
          ).join("")}
        </tbody>
      `;

      idxTbl.querySelectorAll("[data-jump-rule]").forEach((b) => {
        b.addEventListener("click", () => jumpToRule(b.dataset.jumpRule));
      });
      idxTbl.querySelectorAll("[data-pdf-page]").forEach((b) => {
        b.addEventListener("click", () => openPdfPage(Number(b.dataset.pdfPage), b.dataset.pdfTitle));
      });
      idxTbl.querySelectorAll("[data-copy-link]").forEach((b) => {
        b.addEventListener("click", () => copyRuleLink(b.dataset.copyLink));
      });
    }
  }

  // ==================== BOOTSTRAP ====================
  function init() {
    // Topbar navigation
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    document.getElementById("brandHome")?.addEventListener("click", (e) => {
      e.preventDefault();
      switchView("rules");
    });

    // Quiz count badge
    const qBadge = document.getElementById("navQuizCount");
    if (qBadge) qBadge.textContent = String(window.FTC_QUIZ_BANK.length);

    // Filter controls
    const searchInput = document.getElementById("ruleSearchInput");
    const clearSearch = document.getElementById("clearSearchBtn");
    searchInput?.addEventListener("input", () => {
      filters.search = searchInput.value;
      if (clearSearch) clearSearch.hidden = !filters.search;
      renderRules();
    });
    clearSearch?.addEventListener("click", () => {
      filters.search = "";
      if (searchInput) searchInput.value = "";
      clearSearch.hidden = true;
      renderRules();
      searchInput?.focus();
    });

    document.getElementById("groupFilter")?.addEventListener("change", (e) => {
      filters.group = e.target.value;
      renderRules();
    });
    document.getElementById("importanceFilter")?.addEventListener("change", (e) => {
      filters.importance = e.target.value;
      renderRules();
    });
    document.querySelectorAll(".role-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        filters.role = pill.dataset.role;
        syncFilterControls();
        renderRules();
      });
    });

    // Initialize modules
    updateMasteryUI();
    initPdfAttachment();
    renderQuickJumpChips();
    renderRules();
    window.FTC_FIELD_UI.init(jumpToRule, openPdfPage);
    renderFieldReferenceTables();
    initQuizControls();
    renderTeachingView();
    renderSourcesView();

    // Handle initial hash & back/forward
    handleUrlHash();
    window.addEventListener("hashchange", handleUrlHash);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
