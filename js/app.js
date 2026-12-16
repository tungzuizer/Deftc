// ============================================================================
// FTC BIOBUZZ™ 2026–2027 (TU13) — Minimalist iOS App + Multi-Student Data Save
// + PDF-First In-Page Viewer (ZERO TAB SWITCHING!)
// ============================================================================

(function () {
  const ALL_RULES = [
    ...(window.FTC_RULES_GUIDE || []),
    ...window.FTC_RULES_GAME,
    ...window.FTC_RULES_ROBOT,
    ...window.FTC_RULES_EVENT
  ];

  const ORIGINAL_SECTIONS = window.FTC_ORIGINAL_MANUAL || [];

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
    event: "Sự kiện & Portfolio"
  };

  const LEGACY_KEYS = {
    mastered: "ftc_biobuzz_tu13_mastered_v1",
    history: "ftc_biobuzz_tu13_quiz_history_v1",
    checklists: "ftc_biobuzz_tu13_checklists_v1",
    wrongQs: "ftc_biobuzz_tu13_wrong_qs_v1",
    correctQs: "ftc_biobuzz_tu13_correct_qs_v1",
    flashMastered: "ftc_biobuzz_tu13_flash_mastered_v1"
  };

  const STORE_KEY = "ftc_biobuzz_profiles_v2";
  const TEXT_LARGE_KEY = "ftc_biobuzz_tu13_text_large_v1";

  const CHEVRON_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`;

  const PDF_CHAPTER_SHORTCUTS = [
    { label: "Mục 1–2", page: 1 },
    { label: "Mục 3", page: 22 },
    { label: "Mục 4", page: 27 },
    { label: "Mục 5", page: 33 },
    { label: "Mục 6 Giải", page: 43 },
    { label: "Mục 8–9 Sân", page: 62 },
    { label: "Mục 10 Điểm", page: 81 },
    { label: "Mục 11 (G)", page: 99 },
    { label: "Mục 12 (R)", page: 119 },
    { label: "Mục 13–15", page: 147 },
    { label: "Mục 16", page: 171 }
  ];

  // 6 Học phần phủ trọn 100% Đề thi BIOBUZZ (6 chuyên đề Mục 8–10 + 88 cụm luật = 94 mục)
  const LEARNING_MODULES = [
    {
      id: "mod-game-overview",
      number: "Bài 1",
      section: "Mục 8–10 · tr.62–97",
      title: "Chi tiết Đề thi BIOBUZZ, Sân & Tính điểm",
      desc: "Toàn cảnh luật chơi, kích thước sân 144\", HIVE/FLOWER/AprilTags, xếp 56 quả bóng, quy tắc FLOWER Owner, 6 RP và Thẻ phạt.",
      color: "orange",
      quizTopic: "scoring",
      icon: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
      match: (r) => r.group === "guide"
    },
    {
      id: "mod-scoring-control",
      number: "Bài 2",
      section: "Mục 11 · tr.99–117",
      title: "Ra sân, AUTO, Bóng, HIVE & FLOWER",
      desc: "An toàn trên sân, Setup trước trận, AUTO 30s, giới hạn 4 bóng, cấm hứng bóng, khóa FLOWER 60s cuối và Human Player thả NECTAR.",
      color: "blue",
      quizTopic: "drive",
      icon: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>`,
      match: (r) => r.group === "game" && (/^(G1|G2|G3|G40|G41[0-8]$)/.test(r.id) || r.id === "G427")
    },
    {
      id: "mod-contact-drive",
      number: "Bài 3",
      section: "Mục 11 · tr.113–118",
      title: "Va chạm, PINNING & Vùng Bảo vệ",
      desc: "Luật chặn PIN 3 giây, cấm làm hỏng Robot, vùng an toàn LOADING ZONE, Drive Team và khu vực điều khiển.",
      color: "red",
      quizTopic: "fouls",
      icon: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      match: (r) => r.group === "game" && (/^G4(19|2[0-6]|28)$/.test(r.id))
    },
    {
      id: "mod-robot-mech",
      number: "Bài 4",
      section: "Mục 12 · tr.119–134",
      title: "Robot — Kích thước, Cơ khí & Motor",
      desc: "Khung 18×18×18\", giới hạn mở rộng 18×24×29\", cân nặng, vật liệu COTS, bảng số ROBOT SIGN, 8 Motor & Servo.",
      color: "indigo",
      quizTopic: "robot",
      icon: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
      match: (r) => r.group === "robot" && /^R[1-5]/.test(r.id)
    },
    {
      id: "mod-robot-elec",
      number: "Bài 5",
      section: "Mục 12 · tr.135–145",
      title: "Điện, Pin, Điều khiển & Vision",
      desc: "Pin 12V NiMH, công tắc nguồn, tiết diện dây 18/22/28 AWG, Control Hub, Limelight 3A, cấm FTC Dashboard & tay cầm không dây.",
      color: "teal",
      quizTopic: "robot",
      icon: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
      match: (r) => r.group === "robot" && /^R[6-9]/.test(r.id)
    },
    {
      id: "mod-event-awards",
      number: "Bài 6",
      section: "Mục 1–6 & 13–15",
      title: "Inspection, Sự kiện, Giải thưởng & Giải đấu",
      desc: "Check-in 45 phút, kiểm tra Robot, an toàn Pit & Wi-Fi, Portfolio 15 trang, phỏng vấn BGK, Question Box & Playoff.",
      color: "green",
      quizTopic: "event_awards",
      icon: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`,
      match: (r) => ["inspection", "event", "awards", "tournament"].includes(r.group)
    }
  ];

  // ==================== STORAGE & MULTI-STUDENT PROFILES ====================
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
      // ignore storage quota errors
    }
  }

  function makeEmptyProfile(id, name = "Học sinh 1", role = "drive", named = false, className = "") {
    return {
      id,
      name,
      className,
      role,
      named,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      mastered: [],
      checklists: {},
      wrongQs: [],
      correctQs: [],
      flashMastered: [],
      history: [],
      bookmarks: [],
      lastPdfPage: 1,
      lastRuleId: null
    };
  }

  function isGateRequired() {
    if (window.FTCAdminSync?.isAdminLoggedIn?.()) return false;
    return isDefaultUnnamedProfile(getActiveProfile());
  }

  function normalizeStudentName(name) {
    return String(name || "").trim().replace(/\s+/g, " ").toLowerCase();
  }

  function isDefaultUnnamedProfile(p) {
    if (!p) return true;
    if (p.named === true) return false;
    return normalizeStudentName(p.name) === "học sinh 1" || !String(p.name || "").trim();
  }

  function findProfileByName(name) {
    const key = normalizeStudentName(name);
    if (!key) return null;
    return Object.values(profileStore.profiles).find((p) => normalizeStudentName(p.name) === key) || null;
  }

  function getAvatarColor(name) {
    const palette = ["#2563EB", "#7C3AED", "#0D9488", "#D97706", "#E11D48", "#0284C7", "#059669"];
    const s = String(name || "H");
    let h = 0;
    for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return palette[h % palette.length];
  }

  function loadProfileStore() {
    const existing = loadJson(STORE_KEY, null);
    if (existing && existing.profiles && Object.keys(existing.profiles).length > 0) {
      if (!existing.profiles[existing.activeId]) {
        existing.activeId = Object.keys(existing.profiles)[0];
      }
      Object.values(existing.profiles).forEach((p) => {
        if (typeof p.named !== "boolean") {
          p.named = normalizeStudentName(p.name) !== "học sinh 1";
        }
      });
      return existing;
    }

    // Tự động chuyển dữ liệu cũ (nếu có) sang hồ sơ mặc định đầu tiên
    const defId = "stu-default";
    const defProfile = makeEmptyProfile(defId, "Học sinh 1", "drive", false);
    defProfile.mastered = loadJson(LEGACY_KEYS.mastered, []);
    defProfile.checklists = loadJson(LEGACY_KEYS.checklists, {});
    defProfile.wrongQs = loadJson(LEGACY_KEYS.wrongQs, []);
    defProfile.correctQs = loadJson(LEGACY_KEYS.correctQs, []);
    defProfile.flashMastered = loadJson(LEGACY_KEYS.flashMastered, []);
    defProfile.history = loadJson(LEGACY_KEYS.history, []);

    const store = { activeId: defId, welcomed: false, profiles: { [defId]: defProfile } };
    saveJson(STORE_KEY, store);
    return store;
  }

  let profileStore = loadProfileStore();
  let savePulseTimer = null;

  function getActiveProfile() {
    return profileStore.profiles[profileStore.activeId];
  }

  function flashSavedIndicator() {
    if (window.FTCAdminSync?.isAdminLoggedIn?.()) return;
    const pill = document.getElementById("navSaveStatus");
    const lbl = document.getElementById("navSaveLabel");
    if (!pill || !lbl) return;
    pill.classList.add("is-pulsing");
    lbl.textContent = "Đã lưu ✓";
    clearTimeout(savePulseTimer);
    savePulseTimer = setTimeout(() => {
      if (window.FTCAdminSync?.isAdminLoggedIn?.()) return;
      pill.classList.remove("is-pulsing");
      lbl.textContent = "Đã lưu";
    }, 1800);
  }

  function persistActiveProfile(silent = false) {
    const p = getActiveProfile();
    if (!p) return;
    p.mastered = [...masteredSet];
    p.checklists = { ...checklistState };
    p.wrongQs = [...wrongQuestionSet];
    p.correctQs = [...correctQuestionSet];
    p.flashMastered = [...flashMasteredSet];
    p.bookmarks = [...pdfBookmarks];
    p.lastPdfPage = inlinePdfPage;
    if (activeRuleId) p.lastRuleId = activeRuleId;
    p.updatedAt = new Date().toISOString();
    saveJson(STORE_KEY, profileStore);
    if (!silent) {
      flashSavedIndicator();
      if (p.named && !isDefaultUnnamedProfile(p)) {
        window.FTCAdminSync?.syncStudentProfile?.(p, false);
      }
    }
  }

  function signInOrCreateStudent(rawName, role = "drive", updateRoleIfExists = false, rawClass = "") {
    const cleanName = String(rawName || "").trim().replace(/\s+/g, " ").slice(0, 40);
    const cleanClass = String(rawClass || "").trim().replace(/\s+/g, " ").slice(0, 30);
    if (cleanName.length < 2) return null;

    persistActiveProfile(true);
    const existing = findProfileByName(cleanName);
    if (existing) {
      existing.named = true;
      if (updateRoleIfExists && role) existing.role = role;
      if (cleanClass) existing.className = cleanClass;
      existing.updatedAt = new Date().toISOString();
      profileStore.activeId = existing.id;
      profileStore.welcomed = true;
      saveJson(STORE_KEY, profileStore);
      hydrateStateFromActiveProfile();
      flashSavedIndicator();
      window.FTCAdminSync?.syncStudentProfile?.(existing, true);
      return { profile: existing, resumed: true };
    }

    const current = getActiveProfile();
    const currentHasData =
      current &&
      ((current.mastered || []).length > 0 ||
        (current.correctQs || []).length > 0 ||
        (current.history || []).length > 0 ||
        (current.flashMastered || []).length > 0);

    if (current && isDefaultUnnamedProfile(current) && (!currentHasData || Object.keys(profileStore.profiles).length === 1)) {
      current.name = cleanName;
      current.className = cleanClass || current.className || "";
      current.role = role || current.role || "drive";
      current.named = true;
      current.updatedAt = new Date().toISOString();
      profileStore.welcomed = true;
      saveJson(STORE_KEY, profileStore);
      hydrateStateFromActiveProfile();
      flashSavedIndicator();
      window.FTCAdminSync?.syncStudentProfile?.(current, true);
      return { profile: current, resumed: false };
    }

    const id = `stu-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    const fresh = makeEmptyProfile(id, cleanName, role || "drive", true, cleanClass);
    profileStore.profiles[id] = fresh;
    profileStore.activeId = id;
    profileStore.welcomed = true;
    saveJson(STORE_KEY, profileStore);
    hydrateStateFromActiveProfile();
    flashSavedIndicator();
    window.FTCAdminSync?.syncStudentProfile?.(fresh, true);
    return { profile: fresh, resumed: false };
  }

  function hydrateStateFromActiveProfile() {
    const p = getActiveProfile();
    masteredSet = new Set(p.mastered || []);
    checklistState = { ...(p.checklists || {}) };
    wrongQuestionSet = new Set(p.wrongQs || []);
    correctQuestionSet = new Set(p.correctQs || []);
    flashMasteredSet = new Set(p.flashMastered || []);
    pdfBookmarks = Array.isArray(p.bookmarks) ? [...p.bookmarks] : [];
    inlinePdfPage = Math.max(1, Math.min(175, Number(p.lastPdfPage) || 1));

    const nameInput = document.getElementById("quizMemberName");
    if (nameInput) nameInput.value = isDefaultUnnamedProfile(p) ? "" : (p.name || "");

    updateProfileChrome();
    updateProgressWidgets();
    renderRules();
    renderQuizHistory();
    renderFlashcard();
    renderChecklists();
    renderPdfBookmarks();
  }

  // ==================== APP STATE ====================
  let currentView = "discover";
  let pdfSourceUrl = null;
  let pdfFileName = "";

  const filters = {
    search: "",
    role: "all"
  };
  let activeModuleId = null; // null = Home 6-Module Grid; string = Focused Lesson Reader
  let activeRuleId = null;
  let lessonSubFilter = "all"; // "all" | "biobuzz" | "unmastered"

  let masteredSet = new Set();
  let checklistState = {};
  let wrongQuestionSet = new Set();
  let correctQuestionSet = new Set();
  let flashMasteredSet = new Set();
  let pdfBookmarks = [];

  let selectedQuizMode = "exam20";
  let quizSession = null;
  let quizTimerInterval = null;

  let flashCat = "all";
  let flashPool = [...window.FTC_FLASHCARDS];
  let flashIdx = 0;
  let flashFlipped = false;

  // PDF-FIRST default in both File đề tab AND Slide-Over Sheet!
  let origViewMode = "pdf"; // "pdf" | "text" | "index"
  let origSelectedSecId = ORIGINAL_SECTIONS[0]?.id || "sec-1";
  let origSearchQuery = "";
  let inlinePdfPage = 1;

  let drawerState = {
    open: false,
    mode: "pdf", // "pdf" | "text"
    page: 99,
    secIdx: 0,
    highlightRuleId: null,
    wide: false
  };

  // ==================== HELPERS ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightMatches(text, query) {
    const safe = escapeHtml(text);
    const q = (query || "").trim();
    if (!q || q.length < 2) return safe;
    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escapedQ})`, "gi"), `<mark class="orig-hl">$1</mark>`);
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
    }, 2400);
  }

  function resolveRuleId(code) {
    const upper = String(code || "").toUpperCase().trim();
    if (ALL_RULES.some((r) => r.id === upper)) return upper;
    if (RULE_ALIAS[upper]) return RULE_ALIAS[upper];
    return upper;
  }

  function findRuleById(code) {
    return ALL_RULES.find((r) => r.id === resolveRuleId(code)) || null;
  }

  function findOriginalSectionByPage(page) {
    const p = Math.max(1, Math.min(175, Number(page) || 1));
    let idx = ORIGINAL_SECTIONS.findIndex((s) => p >= s.pageStart && p <= s.pageEnd);
    if (idx === -1) {
      idx = 0;
      for (let i = 0; i < ORIGINAL_SECTIONS.length; i++) {
        if (p >= ORIGINAL_SECTIONS[i].pageStart) idx = i;
      }
    }
    return idx;
  }

  function findOriginalSectionByRule(ruleId) {
    const resolved = resolveRuleId(ruleId);
    const rule = findRuleById(resolved);
    if (rule) {
      if (rule.group === "game") {
        const gIdx = ORIGINAL_SECTIONS.findIndex((s) => s.autoPopulateFromGroup === "game");
        if (gIdx !== -1) return gIdx;
      }
      if (rule.group === "robot") {
        const rIdx = ORIGINAL_SECTIONS.findIndex((s) => s.autoPopulateFromGroup === "robot");
        if (rIdx !== -1) return rIdx;
      }
    }
    const blockIdx = ORIGINAL_SECTIONS.findIndex((s) =>
      (s.blocks || []).some((b) => (b.ruleCodes || []).includes(resolved))
    );
    if (blockIdx !== -1) return blockIdx;
    return rule ? findOriginalSectionByPage(rule.page) : 0;
  }

  function getInitials(name) {
    const parts = String(name || "H").trim().split(/\s+/).filter(Boolean);
    const letterWord = [...parts].reverse().find((w) => /[A-Za-zÀ-ỹ]/.test(w.charAt(0)));
    if (letterWord) return letterWord.charAt(0).toUpperCase();
    return parts[0] ? parts[0].charAt(0).toUpperCase() : "H";
  }

  function cleanRuleTitle(title) {
    return String(title || "").replace(/^\[BIOBUZZ\]\s*/i, "").trim();
  }

  function formatShortDate(iso) {
    if (!iso) return "—";
    try {
      return new Date(iso).toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return "—";
    }
  }

  // ==================== PROFILE, MANDATORY NAME GATE & ADMIN LOGIN ====================
  function updateProfileChrome() {
    const p = getActiveProfile();
    if (!p) return;
    const isAdmin = Boolean(window.FTCAdminSync?.isAdminLoggedIn?.());
    const unnamed = isDefaultUnnamedProfile(p);

    const navAdminTab = document.getElementById("navAdminTab");
    const mobileAdminTab = document.getElementById("mobileAdminTab");
    if (navAdminTab) navAdminTab.hidden = !isAdmin;
    if (mobileAdminTab) mobileAdminTab.hidden = !isAdmin;

    const navAvatar = document.getElementById("navProfileAvatar");
    const navName = document.getElementById("navProfileName");
    const navSave = document.getElementById("navSaveStatus");
    const navSaveLbl = document.getElementById("navSaveLabel");
    if (isAdmin) {
      if (navAvatar) {
        navAvatar.textContent = "AD";
        navAvatar.style.background = "#6D28D9";
      }
      if (navName) navName.textContent = "Admin";
      if (navSave) {
        navSave.hidden = false;
        navSave.classList.add("is-admin");
      }
      if (navSaveLbl) navSaveLbl.textContent = "Quản trị";
      return;
    }

    if (navSave) navSave.classList.remove("is-admin");
    if (navSaveLbl) navSaveLbl.textContent = "Đã lưu";
    if (navAvatar) {
      navAvatar.textContent = unnamed ? "+" : getInitials(p.name);
      navAvatar.style.background = unnamed ? "#D97706" : getAvatarColor(p.name);
    }
    if (navName) navName.textContent = unnamed ? "Nhập tên" : p.name;
    if (navSave) navSave.hidden = unnamed;
  }

  let welcomeSelectedRole = "drive";
  let welcomeGateMode = "student"; // "student" | "admin"

  function switchWelcomeGateMode(mode) {
    welcomeGateMode = mode === "admin" ? "admin" : "student";
    const stuPane = document.getElementById("welcomeStudentPane");
    const admPane = document.getElementById("welcomeAdminPane");
    const title = document.getElementById("welcomeGateTitle");
    document.querySelectorAll("[data-gate-mode]").forEach((btn) => {
      const act = btn.dataset.gateMode === welcomeGateMode;
      btn.classList.toggle("is-active", act);
      btn.setAttribute("aria-selected", String(act));
    });
    if (stuPane) stuPane.hidden = welcomeGateMode !== "student";
    if (admPane) admPane.hidden = welcomeGateMode !== "admin";
    if (title) {
      title.textContent =
        welcomeGateMode === "admin"
          ? "Đăng nhập Quản trị (Admin)"
          : isGateRequired()
            ? "Bắt buộc nhập tên để tham gia"
            : "Đổi tên / Hồ sơ học sinh";
    }
    const errStu = document.getElementById("welcomeNameError");
    const errAdm = document.getElementById("adminLoginError");
    if (errStu) errStu.hidden = true;
    if (errAdm) errAdm.hidden = true;
    setTimeout(() => {
      if (welcomeGateMode === "admin") {
        const u = document.getElementById("adminUserInput");
        if (u && !u.value.trim()) u.focus();
        else document.getElementById("adminPassInput")?.focus();
      } else {
        document.getElementById("welcomeNameInput")?.focus();
      }
    }, 50);
  }

  function updateWelcomeMatchHint() {
    const inp = document.getElementById("welcomeNameInput");
    const clsInp = document.getElementById("welcomeClassInput");
    const banner = document.getElementById("welcomeMatchBanner");
    const errEl = document.getElementById("welcomeNameError");
    const submitBtn = document.getElementById("welcomeSubmitBtn");
    if (!inp || !banner || !submitBtn) return;
    if (errEl) errEl.hidden = true;
    const raw = inp.value.trim();
    const match = findProfileByName(raw);
    if (match && !isDefaultUnnamedProfile(match)) {
      const mLen = (match.mastered || []).length;
      const qLen = (match.correctQs || []).length;
      welcomeSelectedRole = match.role || "drive";
      if (clsInp && !clsInp.value.trim() && match.className) clsInp.value = match.className;
      document.querySelectorAll("#welcomeRoleGrid [data-welcome-role]").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.welcomeRole === welcomeSelectedRole);
      });
      banner.hidden = false;
      banner.innerHTML = `✓ Đã tìm thấy dữ liệu của <strong>${escapeHtml(match.name)}</strong> (${mLen}/${ALL_RULES.length} mục · ${qLen}/${window.FTC_QUIZ_BANK.length} câu đúng) — bấm vào để học tiếp!`;
      submitBtn.textContent = `Tiếp tục với hồ sơ ${match.name} →`;
    } else {
      banner.hidden = true;
      submitBtn.textContent = raw
        ? `Xác nhận tên "${raw}" & Vào học →`
        : "Vào học & Lưu kết quả →";
    }
  }

  function renderWelcomeExistingList() {
    const sec = document.getElementById("welcomeExistingSection");
    const list = document.getElementById("welcomeExistingList");
    if (!sec || !list) return;
    const namedProfiles = Object.values(profileStore.profiles).filter((p) => !isDefaultUnnamedProfile(p));
    if (namedProfiles.length === 0) {
      sec.hidden = true;
      return;
    }
    sec.hidden = false;
    list.innerHTML = namedProfiles
      .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")))
      .map((p) => {
        const mLen = (p.mastered || []).length;
        const pct = Math.round((mLen / ALL_RULES.length) * 100);
        const qLen = (p.correctQs || []).length;
        const isCurrent = p.id === profileStore.activeId;
        return `
          <button type="button" class="welcome-student-chip${isCurrent ? " is-current" : ""}" data-welcome-pick="${escapeHtml(p.id)}">
            <span class="ios-avatar" style="background:${getAvatarColor(p.name)};">${escapeHtml(getInitials(p.name))}</span>
            <span class="welcome-chip-body">
              <strong>${escapeHtml(p.name)}${isCurrent ? " (đang chọn)" : ""}</strong>
              <span>${escapeHtml(ROLE_LABELS[p.role] || p.role)} · ${pct}% (${mLen}/${ALL_RULES.length} mục) · ${qLen}/${window.FTC_QUIZ_BANK.length} câu</span>
            </span>
            <span class="welcome-chip-go" aria-hidden="true">→</span>
          </button>
        `;
      })
      .join("");

    list.querySelectorAll("[data-welcome-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.welcomePick;
        const target = profileStore.profiles[id];
        if (!target) return;
        persistActiveProfile(true);
        profileStore.activeId = id;
        profileStore.welcomed = true;
        saveJson(STORE_KEY, profileStore);
        hydrateStateFromActiveProfile();
        closeWelcomeGate();
        flashSavedIndicator();
        showToast(`Chào mừng ${target.name} quay lại!`);
      });
    });
  }

  function openWelcomeGate(prefillCurrent = false, mode = "student") {
    const backdrop = document.getElementById("welcomeGateBackdrop");
    const modal = document.getElementById("welcomeGateModal");
    const inp = document.getElementById("welcomeNameInput");
    const clsInp = document.getElementById("welcomeClassInput");
    const closeBtn = document.getElementById("closeWelcomeGateBtn");
    const reqNote = document.getElementById("welcomeReqNote");
    if (!backdrop || !modal) return;
    const mandatory = isGateRequired();
    const active = getActiveProfile();
    welcomeSelectedRole = active?.role || "drive";
    document.querySelectorAll("#welcomeRoleGrid [data-welcome-role]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.welcomeRole === welcomeSelectedRole);
    });
    if (inp) {
      inp.value = prefillCurrent && active && !isDefaultUnnamedProfile(active) ? active.name : "";
    }
    if (clsInp) {
      clsInp.value = prefillCurrent && active && !isDefaultUnnamedProfile(active) ? (active.className || "") : "";
    }
    if (closeBtn) closeBtn.hidden = mandatory;
    if (reqNote) {
      reqNote.textContent = mandatory ? "Bắt buộc nhập tên để bắt đầu" : "Chọn học sinh khác hoặc bấm ✕ để quay lại";
    }
    if (mandatory) document.body.classList.add("gate-locked");
    renderWelcomeExistingList();
    updateWelcomeMatchHint();
    backdrop.hidden = false;
    modal.hidden = false;
    switchWelcomeGateMode(mode);
  }

  function closeWelcomeGate(force = false) {
    if (!force && isGateRequired()) {
      const errEl = document.getElementById("welcomeNameError");
      if (welcomeGateMode === "student" && errEl) {
        errEl.textContent = "Bạn bắt buộc phải điền Họ và tên (hoặc đăng nhập Admin) trước khi sử dụng trang web.";
        errEl.hidden = false;
      }
      showToast("Bắt buộc nhập tên của bạn để tham gia!");
      return;
    }
    const backdrop = document.getElementById("welcomeGateBackdrop");
    const modal = document.getElementById("welcomeGateModal");
    if (backdrop) backdrop.hidden = true;
    if (modal) modal.hidden = true;
    document.body.classList.remove("gate-locked");
  }

  function initWelcomeGate() {
    const form = document.getElementById("welcomeNameForm");
    const inp = document.getElementById("welcomeNameInput");
    const clsInp = document.getElementById("welcomeClassInput");
    const errEl = document.getElementById("welcomeNameError");

    document.querySelectorAll("[data-gate-mode]").forEach((btn) => {
      btn.addEventListener("click", () => switchWelcomeGateMode(btn.dataset.gateMode));
    });

    inp?.addEventListener("input", updateWelcomeMatchHint);

    document.querySelectorAll("#welcomeRoleGrid [data-welcome-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        welcomeSelectedRole = btn.dataset.welcomeRole;
        document.querySelectorAll("#welcomeRoleGrid [data-welcome-role]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.welcomeRole === welcomeSelectedRole);
        });
      });
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = (inp?.value || "").trim().replace(/\s+/g, " ");
      const clsVal = (clsInp?.value || "").trim().replace(/\s+/g, " ");
      if (val.length < 2) {
        if (errEl) {
          errEl.textContent = "Vui lòng nhập Họ và tên hợp lệ (tối thiểu 2 ký tự) để tham gia.";
          errEl.hidden = false;
        }
        inp?.focus();
        return;
      }
      if (normalizeStudentName(val) === "học sinh 1") {
        if (errEl) {
          errEl.textContent = "Hãy nhập tên thật của bạn thay vì tên mặc định.";
          errEl.hidden = false;
        }
        inp?.focus();
        return;
      }
      const res = signInOrCreateStudent(val, welcomeSelectedRole, true, clsVal);
      if (!res) return;
      if (errEl) errEl.hidden = true;
      closeWelcomeGate(true);
      showToast(
        res.resumed
          ? `Chào mừng ${res.profile.name} quay lại!`
          : `Xin chào ${res.profile.name}! Kết quả sẽ tự động lưu.`
      );
    });

    // Admin Login Form
    const adminForm = document.getElementById("adminLoginForm");
    const adminPassInp = document.getElementById("adminPassInput");
    const togglePassBtn = document.getElementById("toggleAdminPassBtn");
    togglePassBtn?.addEventListener("click", () => {
      if (!adminPassInp) return;
      const isHidden = adminPassInp.type === "password";
      adminPassInp.type = isHidden ? "text" : "password";
      togglePassBtn.textContent = isHidden ? "Ẩn" : "Hiện";
    });

    adminForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const userVal = document.getElementById("adminUserInput")?.value.trim() || "";
      const passVal = adminPassInp?.value || "";
      const errAdm = document.getElementById("adminLoginError");
      const subBtn = document.getElementById("adminSubmitBtn");
      if (errAdm) errAdm.hidden = true;
      if (subBtn) {
        subBtn.disabled = true;
        subBtn.textContent = "Đang xác thực Admin...";
      }
      try {
        const res = await window.FTCAdminSync?.loginAdmin?.(userVal, passVal);
        if (res && res.ok) {
          if (adminPassInp) adminPassInp.value = "";
          updateProfileChrome();
          closeWelcomeGate(true);
          switchView("admin");
          showToast("Đăng nhập Admin thành công!");
        } else if (errAdm) {
          errAdm.textContent = res?.error || "Sai tên đăng nhập hoặc mật khẩu Admin.";
          errAdm.hidden = false;
          adminPassInp?.focus();
        }
      } finally {
        if (subBtn) {
          subBtn.disabled = false;
          subBtn.textContent = "Đăng nhập trang Quản trị (Admin) →";
        }
      }
    });

    const dismissWelcome = () => {
      if (isGateRequired()) return;
      closeWelcomeGate();
    };
    document.getElementById("closeWelcomeGateBtn")?.addEventListener("click", dismissWelcome);
    document.getElementById("welcomeGateBackdrop")?.addEventListener("click", dismissWelcome);

    document.getElementById("welcomeImportJsonBtn")?.addEventListener("click", () => {
      document.getElementById("importDataInput")?.click();
    });

    document.addEventListener("keydown", (e) => {
      const m = document.getElementById("welcomeGateModal");
      if (e.key === "Escape" && m && !m.hidden && !isGateRequired()) closeWelcomeGate();
    });
  }

  function renderProfileModal() {
    const active = getActiveProfile();
    const isAdmin = Boolean(window.FTCAdminSync?.isAdminLoggedIn?.());
    const nameInp = document.getElementById("profileNameInput");
    const classInp = document.getElementById("profileClassInput");
    const roleSel = document.getElementById("profileRoleSelect");
    const sumLine = document.getElementById("profileSummaryLine");
    const savedMeta = document.getElementById("profileLastSavedMeta");
    const statsGrid = document.getElementById("profileStatsGrid");
    const teamWrap = document.getElementById("profileTeamTableWrap");
    const admHeadBtn = document.getElementById("openAdminFromModalBtn");
    const admCtaBtn = document.getElementById("profileOpenAdminCtaBtn");
    const admDesc = document.getElementById("profileAdminBannerDesc");
    if (nameInp) nameInp.value = isDefaultUnnamedProfile(active) ? "" : (active.name || "");
    if (classInp) classInp.value = isDefaultUnnamedProfile(active) ? "" : (active.className || "");
    if (roleSel) roleSel.value = active.role || "drive";
    if (teamWrap) teamWrap.hidden = !isAdmin;
    if (admHeadBtn) admHeadBtn.textContent = isAdmin ? "Trang Admin" : "Admin";
    if (admCtaBtn) admCtaBtn.textContent = isAdmin ? "Mở bảng kết quả Admin →" : "Đăng nhập Admin →";
    if (admDesc) {
      admDesc.textContent = isAdmin
        ? "Bạn đang đăng nhập quyền Quản trị viên (Admin). Bấm để xem bảng tổng hợp bài làm của tất cả học sinh."
        : "Đăng nhập tài khoản Admin để xem bảng điểm, câu làm sai chi tiết và đồng bộ Google Sheets của cả đội.";
    }

    const bestActive = (active.history || []).reduce((mx, h) => Math.max(mx, Number(h.percent) || 0), -1);
    const totalChecks =
      (window.FTC_TEACHING?.checklists?.prematch?.length || 0) +
      (window.FTC_TEACHING?.checklists?.inspection?.length || 0);
    const doneChecks = Object.values(checklistState).filter(Boolean).length;

    if (statsGrid) {
      statsGrid.innerHTML = `
        <div class="profile-stat-box">
          <span class="pstat-val tabular">${masteredSet.size}/${ALL_RULES.length}</span>
          <span class="pstat-lbl">Mục đã thuộc</span>
        </div>
        <div class="profile-stat-box">
          <span class="pstat-val tabular">${correctQuestionSet.size}/${window.FTC_QUIZ_BANK.length}</span>
          <span class="pstat-lbl">Câu đã đúng</span>
        </div>
        <div class="profile-stat-box">
          <span class="pstat-val tabular">${flashMasteredSet.size}/${window.FTC_FLASHCARDS.length}</span>
          <span class="pstat-lbl">Thẻ ghi nhớ</span>
        </div>
        <div class="profile-stat-box">
          <span class="pstat-val tabular">${bestActive >= 0 ? `${bestActive}%` : `${doneChecks}/${totalChecks}`}</span>
          <span class="pstat-lbl">${bestActive >= 0 ? "Điểm cao nhất" : "Checklist"}</span>
        </div>
      `;
    }
    if (savedMeta) {
      savedMeta.textContent = `✓ Tự lưu lúc ${formatShortDate(active.updatedAt)}`;
    }
    if (sumLine) {
      sumLine.textContent = `Trang PDF: tr.${inlinePdfPage} · ${pdfBookmarks.length} dấu trang · ${wrongQuestionSet.size} câu cần ôn lại`;
    }

    const profiles = Object.values(profileStore.profiles);

    // 1. Profile Switcher List
    const listMount = document.getElementById("profileListMount");
    if (listMount) {
      listMount.innerHTML = profiles
        .map((p) => {
          const isCurrent = p.id === profileStore.activeId;
          const mCount = (p.mastered || []).length;
          const qCount = (p.correctQs || []).length;
          return `
            <div class="profile-item-row">
              <button type="button" class="profile-item-left" data-switch-profile="${escapeHtml(p.id)}">
                <span class="ios-avatar" style="background:${isCurrent ? getAvatarColor(p.name) : "#94A3B8"};">${escapeHtml(getInitials(p.name))}</span>
                <span class="profile-item-meta">
                  <strong>${escapeHtml(p.name)}</strong>
                  <span>${escapeHtml(ROLE_LABELS[p.role] || p.role)} · ${mCount}/${ALL_RULES.length} mục · ${qCount}/${window.FTC_QUIZ_BANK.length} câu</span>
                </span>
              </button>
              <div class="profile-item-actions">
                ${isCurrent ? `<span class="ios-tag evergreen">Đang dùng</span>` : `<button type="button" class="ios-text-btn" data-switch-profile="${escapeHtml(p.id)}">Chọn</button>`}
                ${profiles.length > 1 ? `<button type="button" class="ios-text-btn danger" data-delete-profile="${escapeHtml(p.id)}">Xóa</button>` : ""}
              </div>
            </div>
          `;
        })
        .join("");

      listMount.querySelectorAll("[data-switch-profile]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.switchProfile;
          if (!profileStore.profiles[id]) return;
          persistActiveProfile(true);
          profileStore.activeId = id;
          profileStore.welcomed = true;
          saveJson(STORE_KEY, profileStore);
          hydrateStateFromActiveProfile();
          renderProfileModal();
          showToast(`Đã chuyển sang hồ sơ ${profileStore.profiles[id].name}`);
        });
      });

      listMount.querySelectorAll("[data-delete-profile]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.deleteProfile;
          const target = profileStore.profiles[id];
          if (!target) return;
          if (!window.confirm(`Xóa hồ sơ "${target.name}" khỏi máy này?`)) return;
          delete profileStore.profiles[id];
          if (profileStore.activeId === id) {
            profileStore.activeId = Object.keys(profileStore.profiles)[0];
          }
          saveJson(STORE_KEY, profileStore);
          hydrateStateFromActiveProfile();
          renderProfileModal();
          showToast(`Đã xóa hồ sơ ${target.name}`);
        });
      });
    }

    // 2. Team Progress Table
    const tbl = document.getElementById("teamProgressTable");
    if (tbl) {
      tbl.innerHTML = `
        <thead>
          <tr>
            <th>Học sinh</th>
            <th>Vai trò</th>
            <th>Thuộc luật</th>
            <th>Câu đúng</th>
            <th>Điểm thi cao nhất</th>
            <th>Cập nhật</th>
          </tr>
        </thead>
        <tbody class="tabular">
          ${profiles
            .map((p) => {
              const mLen = (p.mastered || []).length;
              const mPct = Math.round((mLen / ALL_RULES.length) * 100);
              const cLen = (p.correctQs || []).length;
              const bestScore = (p.history || []).reduce((mx, h) => Math.max(mx, Number(h.percent) || 0), -1);
              const bestText =
                bestScore >= 0
                  ? `<span class="ios-tag ${bestScore >= 80 ? "evergreen" : "critical"}">${bestScore}%</span>`
                  : `<span style="color:var(--label-tertiary);">Chưa thi</span>`;
              return `
                <tr>
                  <td><strong>${escapeHtml(p.name)}</strong></td>
                  <td>${escapeHtml(ROLE_LABELS[p.role] || p.role)}</td>
                  <td>${mLen}/${ALL_RULES.length} (${mPct}%)</td>
                  <td>${cLen}/${window.FTC_QUIZ_BANK.length}</td>
                  <td>${bestText}</td>
                  <td style="font-size:0.78rem;color:var(--label-tertiary);white-space:nowrap;">${escapeHtml(formatShortDate(p.updatedAt))}</td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      `;
    }
  }

  function openProfileModal() {
    persistActiveProfile();
    renderProfileModal();
    document.getElementById("profileModalBackdrop").hidden = false;
    document.getElementById("profileModal").hidden = false;
  }

  function closeProfileModal() {
    document.getElementById("profileModalBackdrop").hidden = true;
    document.getElementById("profileModal").hidden = true;
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function sanitizeFilename(name) {
    return String(name || "HocSinh")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9_-]+/g, "_")
      .replace(/^_+|_+$/g, "") || "HocSinh";
  }

  function exportActiveProfileJson() {
    persistActiveProfile();
    const p = getActiveProfile();
    const payload = {
      schema: "ftc-biobuzz-tu13-student-v2",
      exportedAt: new Date().toISOString(),
      profile: p
    };
    downloadFile(
      `FTC_BIOBUZZ_${sanitizeFilename(p.name)}.json`,
      JSON.stringify(payload, null, 2),
      "application/json;charset=utf-8"
    );
    showToast(`Đã tải file lưu dữ liệu của ${p.name}`);
  }

  function exportTeamCsv() {
    persistActiveProfile();
    const rows = [
      ["Ten hoc sinh", "Vai tro", "Muc da thuoc", "Tong muc", "% Hoan thanh", `Cau dung (/${window.FTC_QUIZ_BANK.length})`, `The thuoc (/${window.FTC_FLASHCARDS.length})`, "Diem thi cao nhat (%)", "Dat chuan (>=80%)", "Cap nhat"]
    ];
    Object.values(profileStore.profiles).forEach((p) => {
      const mLen = (p.mastered || []).length;
      const mPct = Math.round((mLen / ALL_RULES.length) * 100);
      const best = (p.history || []).reduce((mx, h) => Math.max(mx, Number(h.percent) || 0), -1);
      rows.push([
        p.name,
        ROLE_LABELS[p.role] || p.role,
        mLen,
        ALL_RULES.length,
        `${mPct}%`,
        (p.correctQs || []).length,
        (p.flashMastered || []).length,
        best >= 0 ? `${best}%` : "Chua thi",
        best >= 80 ? "Dat" : best >= 0 ? "Chua dat" : "Chua thi",
        formatShortDate(p.updatedAt)
      ]);
    });
    const csv = "\uFEFF" + rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    downloadFile("FTC_BIOBUZZ_TienDoDoi.csv", csv, "text/csv;charset=utf-8");
    showToast("Đã xuất bảng tiến độ cả đội (.csv)");
  }

  function initProfileModal() {
    document.getElementById("openProfileModalBtn")?.addEventListener("click", openProfileModal);
    document.getElementById("openSaveFromHomeBtn")?.addEventListener("click", openProfileModal);
    document.getElementById("closeProfileModalBtn")?.addEventListener("click", closeProfileModal);
    document.getElementById("profileModalBackdrop")?.addEventListener("click", closeProfileModal);
    document.getElementById("openWelcomeFromModalBtn")?.addEventListener("click", () => {
      closeProfileModal();
      openWelcomeGate(false, "student");
    });

    const openAdminAction = () => {
      closeProfileModal();
      if (window.FTCAdminSync?.isAdminLoggedIn?.()) {
        switchView("admin");
      } else {
        openWelcomeGate(false, "admin");
      }
    };
    document.getElementById("openAdminFromModalBtn")?.addEventListener("click", openAdminAction);
    document.getElementById("profileOpenAdminCtaBtn")?.addEventListener("click", openAdminAction);

    const saveCurrentMeta = () => {
      const p = getActiveProfile();
      const newName = document.getElementById("profileNameInput")?.value.trim();
      const newClass = document.getElementById("profileClassInput")?.value.trim() || "";
      const newRole = document.getElementById("profileRoleSelect")?.value || "drive";
      if (!newName || newName.length < 2) {
        showToast("Vui lòng nhập họ tên học sinh (tối thiểu 2 ký tự)");
        document.getElementById("profileNameInput")?.focus();
        return;
      }
      p.name = newName.slice(0, 40);
      p.className = newClass.slice(0, 30);
      p.role = newRole;
      p.named = true;
      profileStore.welcomed = true;
      persistActiveProfile();
      window.FTCAdminSync?.syncStudentProfile?.(p, true);
      updateProfileChrome();
      const qInp = document.getElementById("quizMemberName");
      if (qInp) qInp.value = p.name;
      renderRules();
      renderProfileModal();
      showToast(`Đã lưu hồ sơ ${p.name}`);
    };

    document.getElementById("saveProfileMetaBtn")?.addEventListener("click", saveCurrentMeta);
    document.getElementById("profileNameInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        saveCurrentMeta();
      }
    });

    document.getElementById("inlineAddProfileForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("newStudentNameInput");
      const roleSel = document.getElementById("newStudentRoleSelect");
      const name = inp?.value.trim();
      if (!name) {
        inp?.focus();
        showToast("Hãy nhập tên bạn mới trước khi tạo");
        return;
      }
      const res = signInOrCreateStudent(name, roleSel?.value || "drive");
      if (!res) return;
      if (inp) inp.value = "";
      renderProfileModal();
      showToast(
        res.resumed
          ? `Đã chuyển sang hồ sơ có sẵn: ${res.profile.name}`
          : `Đã tạo & chuyển sang hồ sơ ${res.profile.name}`
      );
    });

    document.getElementById("exportCurrentProfileBtn")?.addEventListener("click", exportActiveProfileJson);
    document.getElementById("exportTeamCsvBtn")?.addEventListener("click", exportTeamCsv);

    const importInput = document.getElementById("importDataInput");
    document.getElementById("importProfilesBtn")?.addEventListener("click", () => importInput?.click());
    importInput?.addEventListener("change", async (e) => {
      const files = [...(e.target.files || [])];
      if (!files.length) return;
      let importedCount = 0;

      for (const file of files) {
        try {
          const text = await file.text();
          const data = JSON.parse(text);
          const incomingList = [];
          if (data && data.profile && data.profile.name) {
            incomingList.push(data.profile);
          } else if (data && data.profiles) {
            Object.values(data.profiles).forEach((p) => incomingList.push(p));
          }

          incomingList.forEach((inc) => {
            const safeId = inc.id && inc.id !== "stu-default" ? inc.id : `stu-imp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
            profileStore.profiles[safeId] = {
              ...makeEmptyProfile(safeId, inc.name || "Học sinh", inc.role || "drive", true),
              ...inc,
              named: true,
              id: safeId
            };
            profileStore.activeId = safeId;
            profileStore.welcomed = true;
            importedCount += 1;
          });
        } catch {
          // ignore malformed file
        }
      }

      importInput.value = "";
      if (importedCount > 0) {
        saveJson(STORE_KEY, profileStore);
        hydrateStateFromActiveProfile();
        renderProfileModal();
        closeWelcomeGate(true);
        if (window.FTCAdminSync?.isAdminLoggedIn?.()) {
          window.FTCAdminSync.renderAdminDashboard();
        }
        showToast(`Đã nhập thành công ${importedCount} hồ sơ học sinh`);
      } else {
        showToast("File không đúng định dạng dữ liệu FTC BIOBUZZ (.json)");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!document.getElementById("profileModal")?.hidden) closeProfileModal();
      }
    });
  }

  // ==================== PROGRESS WIDGETS ====================
  function updateProgressWidgets() {
    const total = ALL_RULES.length;
    const count = masteredSet.size;

    const topCounter = document.getElementById("masteryCounter");
    if (topCounter) topCounter.textContent = `${count}/${total}`;

    const qPill = document.getElementById("quizMasteredPill");
    if (qPill) qPill.textContent = `Đã đúng ${correctQuestionSet.size}/${window.FTC_QUIZ_BANK.length}`;
    const wBadge = document.getElementById("wrongCountBadge");
    if (wBadge) wBadge.textContent = String(wrongQuestionSet.size);
  }

  // ==================== TEXT SCALE ====================
  function initTextScale() {
    const btn = document.getElementById("textScaleBtn");
    let isLarge = Boolean(loadJson(TEXT_LARGE_KEY, false));

    const apply = () => {
      document.documentElement.classList.toggle("text-lg", isLarge);
      btn?.classList.toggle("is-active", isLarge);
    };

    apply();
    btn?.addEventListener("click", () => {
      isLarge = !isLarge;
      saveJson(TEXT_LARGE_KEY, isLarge);
      apply();
      showToast(isLarge ? "Đã bật cỡ chữ lớn" : "Đã về cỡ chữ mặc định");
    });
  }

  // ==================== IN-PAGE EMBEDDED PDF (PDF-FIRST, ZERO TAB SWITCHING) ====================
  function loadPdfIntoIframe(frameId, url, page) {
    const frame = document.getElementById(frameId);
    if (!frame) return;
    const fresh = frame.cloneNode(false);
    fresh.hidden = false;
    fresh.src = `${url}#page=${page}&view=FitH`;
    frame.replaceWith(fresh);
  }

  function setPdfSource(url, name) {
    pdfSourceUrl = url;
    pdfFileName = name;

    const dot = document.getElementById("pdfDot");
    if (dot) dot.style.background = "#34C759";

    const inlineName = document.getElementById("inlinePdfFileName");
    if (inlineName) inlineName.textContent = name;

    syncInlinePdfFrame(inlinePdfPage, false);
    if (drawerState.open && drawerState.mode === "pdf") {
      syncDrawerPdfFrame(drawerState.page);
    }
  }

  function renderPdfChapterBar() {
    const bar = document.getElementById("pdfChapterBar");
    if (!bar) return;
    bar.innerHTML = PDF_CHAPTER_SHORTCUTS.map((ch, idx) => {
      const nextP = PDF_CHAPTER_SHORTCUTS[idx + 1]?.page || 176;
      const isActive = inlinePdfPage >= ch.page && inlinePdfPage < nextP;
      return `<button type="button" class="pdf-chap-btn${isActive ? " is-active" : ""}" data-pdf-chap-page="${ch.page}">${ch.label} (${ch.page})</button>`;
    }).join("");

    bar.querySelectorAll("[data-pdf-chap-page]").forEach((btn) => {
      btn.addEventListener("click", () => syncInlinePdfFrame(Number(btn.dataset.pdfChapPage), true));
    });
  }

  function renderPdfBookmarks() {
    const bar = document.getElementById("pdfBookmarksBar");
    if (!bar) return;
    if (!pdfBookmarks.length) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    bar.innerHTML = `
      <span style="color:var(--label-tertiary);font-weight:500;">Trang đã lưu:</span>
      ${pdfBookmarks
        .slice()
        .sort((a, b) => a - b)
        .map(
          (pg) => `
          <span class="bookmark-pill">
            <button type="button" style="border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:0;" data-bm-jump="${pg}">Tr.${pg}</button>
            <button type="button" class="bookmark-del" style="border:0;background:none;cursor:pointer;padding:0 2px;" data-bm-del="${pg}" aria-label="Xóa dấu trang ${pg}">×</button>
          </span>
        `
        )
        .join("")}
    `;

    bar.querySelectorAll("[data-bm-jump]").forEach((btn) => {
      btn.addEventListener("click", () => syncInlinePdfFrame(Number(btn.dataset.bmJump), true));
    });
    bar.querySelectorAll("[data-bm-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pg = Number(btn.dataset.bmDel);
        pdfBookmarks = pdfBookmarks.filter((x) => x !== pg);
        persistActiveProfile();
        renderPdfBookmarks();
        showToast(`Đã bỏ lưu trang ${pg}`);
      });
    });
  }

  function syncInlinePdfFrame(page, shouldSave = true) {
    const p = Math.max(1, Math.min(175, Number(page) || 1));
    inlinePdfPage = p;
    const empty = document.getElementById("inlinePdfEmptyState");
    const wrap = document.getElementById("inlinePdfFrameWrap");
    const inp = document.getElementById("inlinePdfPageInput");
    if (inp) inp.value = String(p);
    renderPdfChapterBar();
    if (shouldSave) persistActiveProfile();

    if (!pdfSourceUrl) {
      if (empty) empty.hidden = false;
      if (wrap) wrap.hidden = true;
      return;
    }

    if (empty) empty.hidden = true;
    if (wrap) wrap.hidden = false;
    loadPdfIntoIframe("inlinePdfIframe", pdfSourceUrl, p);
  }

  function syncDrawerPdfFrame(page) {
    const p = Math.max(1, Math.min(175, Number(page) || 1));
    const empty = document.getElementById("drawerPdfEmpty");
    const frame = document.getElementById("drawerPdfIframe");
    const inp = document.getElementById("drawerPageInput");
    if (inp) inp.value = String(p);

    if (!pdfSourceUrl) {
      if (empty) empty.hidden = false;
      if (frame) frame.hidden = true;
      return;
    }

    if (empty) empty.hidden = true;
    loadPdfIntoIframe("drawerPdfIframe", pdfSourceUrl, p);
  }

  function initPdfSupport() {
    const fileInput = document.getElementById("pdfFileInput");
    const triggerPick = () => fileInput && fileInput.click();

    ["inlineChoosePdfBtn", "inlineEmptyChoosePdfBtn", "drawerChoosePdfBtn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", triggerPick);
    });

    fileInput?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (pdfSourceUrl && pdfSourceUrl.startsWith("blob:")) URL.revokeObjectURL(pdfSourceUrl);
      const blobUrl = URL.createObjectURL(file);
      setPdfSource(blobUrl, file.name);
      showToast(`Đã mở ${file.name} ngay trong trang`);
      if (drawerState.open) {
        switchDrawerMode("pdf");
      } else if (currentView === "original") {
        switchOrigViewMode("pdf");
      }
    });

    if (window.FTC_BUNDLED_PDF_PATH) {
      if (window.location.protocol === "file:") {
        setPdfSource(window.FTC_BUNDLED_PDF_PATH, "BIOBUZZ_TU13.pdf · 175 trang");
      } else {
        fetch(window.FTC_BUNDLED_PDF_PATH, { method: "HEAD" })
          .then((res) => {
            if (res.ok) setPdfSource(window.FTC_BUNDLED_PDF_PATH, "BIOBUZZ_TU13.pdf · 175 trang");
          })
          .catch(() => {});
      }
    }
  }

  // ==================== ORIGINAL MANUAL RENDERER ====================
  function renderOriginalBlockHtml(b, searchQuery) {
    const parasHtml = (b.paragraphs || [])
      .map((p) => `<p class="orig-en-text">${highlightMatches(p, searchQuery)}</p>`)
      .join("");

    const tableHtml = b.table
      ? `<div class="table-wrap" style="margin:10px 0;">
          <table class="ios-table">
            <thead><tr>${b.table.headers.map((h) => `<th>${highlightMatches(h, searchQuery)}</th>`).join("")}</tr></thead>
            <tbody class="tabular">
              ${b.table.rows
                .map((row) => `<tr>${row.map((cell) => `<td>${highlightMatches(cell, searchQuery)}</td>`).join("")}</tr>`)
                .join("")}
            </tbody>
          </table>
        </div>`
      : "";

    const orangeHtml = b.orangeBox
      ? `<div class="ios-callout orange" style="margin-top:8px;">
          <span class="ios-callout-title">Orange Box · Page ${escapeHtml(b.page)}</span>
          ${highlightMatches(b.orangeBox, searchQuery)}
        </div>`
      : "";

    const codesHtml = (b.ruleCodes || []).length
      ? `<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <span style="font-size:0.78rem;color:var(--label-tertiary);">Giải thích Tiếng Việt:</span>
          ${b.ruleCodes
            .map((code) => `<button type="button" class="ref-chip" data-orig-jump-vi="${escapeHtml(code)}">${escapeHtml(code)}</button>`)
            .join("")}
        </div>`
      : "";

    return `
      <div class="orig-block">
        <div class="orig-block-head">
          <h3>${highlightMatches(b.heading, searchQuery)}</h3>
          <span class="orig-page-tag">Page ${escapeHtml(b.page)} / 175</span>
        </div>
        ${parasHtml}
        ${tableHtml}
        ${orangeHtml}
        ${codesHtml}
      </div>
    `;
  }

  function renderOriginalSectionHtml(sec, options = {}) {
    const { highlightRuleId = null, searchQuery = "", inDrawer = false } = options;
    const parts = [];

    parts.push(`
      <div class="orig-doc-header">
        <div>
          <h2>${escapeHtml(sec.secNum)}: ${escapeHtml(sec.title)}</h2>
          <div class="orig-doc-sub">${escapeHtml(sec.titleVi)} · Pages ${sec.pageStart}–${sec.pageEnd}</div>
        </div>
        ${
          pdfSourceUrl && !inDrawer
            ? `<button type="button" class="ios-tint-btn sm" data-orig-open-pdf-page="${sec.pageStart}">Mở PDF tr.${sec.pageStart}</button>`
            : ""
        }
      </div>
    `);

    (sec.blocks || []).forEach((b) => parts.push(renderOriginalBlockHtml(b, searchQuery)));
    (sec.extraTables || []).forEach((tb) => parts.push(renderOriginalBlockHtml(tb, searchQuery)));

    if (sec.autoPopulateFromGroup) {
      const targetResolved = highlightRuleId ? resolveRuleId(highlightRuleId) : null;
      const rules = ALL_RULES.filter((r) => r.group === sec.autoPopulateFromGroup);

      rules.forEach((r) => {
        const isTarget = targetResolved && r.id === targetResolved;
        parts.push(`
          <div class="orig-rule-row${isTarget ? " is-target-highlight" : ""}" data-orig-rule="${escapeHtml(r.id)}">
            <div class="orig-block-head">
              <div>
                <span class="rule-code-badge" style="margin-right:6px;">${escapeHtml(r.id)}</span>
                <span class="orig-rule-headline">${highlightMatches(r.titleEn, searchQuery)}</span>
              </div>
              <span class="orig-page-tag">p.${r.page}</span>
            </div>
            <p class="orig-en-text">${highlightMatches(r.verbatimEn, searchQuery)}</p>
            <div class="orig-violation-line">Violation: ${highlightMatches(r.violation, searchQuery)}</div>
            ${
              r.orangeBox
                ? `<div class="ios-callout orange" style="margin-top:8px;">
                    <span class="ios-callout-title">Orange Box · p.${r.page}</span>
                    ${highlightMatches(r.orangeBox, searchQuery)}
                  </div>`
                : ""
            }
            <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="ref-chip" data-orig-jump-vi="${escapeHtml(r.id)}">Bài giảng ${escapeHtml(r.id)}</button>
              ${pdfSourceUrl ? `<button type="button" class="ios-tint-btn sm" style="height:28px;font-size:0.76rem;" data-orig-open-pdf-page="${r.page}">PDF tr.${r.page}</button>` : ""}
            </div>
          </div>
        `);
      });
    }

    if (sec.autoPopulateGlossary) {
      const gl = window.FTC_OVERVIEW.glossary;
      parts.push(`
        <div class="table-wrap">
          <table class="ios-table">
            <thead><tr><th>Term</th><th>Official Definition (TU13)</th><th>Page</th></tr></thead>
            <tbody>
              ${gl
                .map(
                  (g) => `<tr>
                  <td><strong style="font-family:var(--font-mono);">${highlightMatches(g.term, searchQuery)}</strong></td>
                  <td>${highlightMatches(g.def, searchQuery)}</td>
                  <td class="tabular">p.${g.page}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `);
    }

    return parts.join("");
  }

  // ==================== iOS SLIDE-OVER SHEET (PDF-FIRST, ZERO TAB SWITCH) ====================
  function openOriginalDrawer({ page = 1, ruleId = null, title = "" } = {}) {
    const secIdx = ruleId ? findOriginalSectionByRule(ruleId) : findOriginalSectionByPage(page);
    const sec = ORIGINAL_SECTIONS[secIdx] || ORIGINAL_SECTIONS[0];
    const resolvedRule = ruleId ? findRuleById(ruleId) : null;
    const targetPage = Math.max(1, Math.min(175, Number(page) || (resolvedRule ? resolvedRule.page : sec.pageStart)));

    drawerState.open = true;
    drawerState.secIdx = secIdx;
    drawerState.page = targetPage;
    drawerState.highlightRuleId = ruleId ? resolveRuleId(ruleId) : null;
    // Mặc định mở thẳng đúng trang PDF gốc nếu đã có file PDF!
    drawerState.mode = pdfSourceUrl ? "pdf" : "text";

    const drawer = document.getElementById("originalDrawer");
    const backdrop = document.getElementById("originalDrawerBackdrop");
    if (drawer) drawer.hidden = false;
    if (backdrop) backdrop.hidden = false;

    const titleEl = document.getElementById("drawerTitle");
    if (titleEl) {
      titleEl.textContent = title ? `${title} · tr.${targetPage}` : `${sec.secNum}: ${sec.title}`;
    }

    renderDrawerContent();
  }

  function closeOriginalDrawer() {
    drawerState.open = false;
    document.getElementById("originalDrawer").hidden = true;
    document.getElementById("originalDrawerBackdrop").hidden = true;
  }

  function switchDrawerMode(mode) {
    drawerState.mode = mode;
    document.querySelectorAll(".drawer-tab").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.drawerMode === mode);
    });
    const paneText = document.getElementById("drawerTextPane");
    const panePdf = document.getElementById("drawerPdfPane");
    if (paneText) paneText.hidden = mode !== "text";
    if (panePdf) panePdf.hidden = mode !== "pdf";

    if (mode === "pdf") {
      syncDrawerPdfFrame(drawerState.page);
    }
  }

  function renderDrawerContent() {
    const sec = ORIGINAL_SECTIONS[drawerState.secIdx] || ORIGINAL_SECTIONS[0];
    const pageInp = document.getElementById("drawerPageInput");
    if (pageInp) pageInp.value = String(drawerState.page);

    const paneText = document.getElementById("drawerTextPane");
    if (paneText) {
      paneText.innerHTML = renderOriginalSectionHtml(sec, {
        highlightRuleId: drawerState.highlightRuleId,
        inDrawer: true
      });

      paneText.querySelectorAll("[data-orig-jump-vi]").forEach((btn) => {
        btn.addEventListener("click", () => {
          closeOriginalDrawer();
          jumpToRule(btn.dataset.origJumpVi);
        });
      });

      paneText.querySelectorAll("[data-orig-open-pdf-page]").forEach((btn) => {
        btn.addEventListener("click", () => {
          drawerState.page = Number(btn.dataset.origOpenPdfPage);
          switchDrawerMode("pdf");
        });
      });

      requestAnimationFrame(() => {
        if (drawerState.highlightRuleId) {
          const targetEl = paneText.querySelector(`[data-orig-rule="${drawerState.highlightRuleId}"]`);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
          }
        }
        paneText.scrollTop = 0;
      });
    }

    switchDrawerMode(drawerState.mode);
  }

  function initDrawer() {
    document.getElementById("drawerCloseBtn")?.addEventListener("click", closeOriginalDrawer);
    document.getElementById("originalDrawerBackdrop")?.addEventListener("click", closeOriginalDrawer);
    document.getElementById("drawerFallbackTextBtn")?.addEventListener("click", () => switchDrawerMode("text"));

    document.getElementById("drawerExpandWidthBtn")?.addEventListener("click", () => {
      drawerState.wide = !drawerState.wide;
      document.getElementById("originalDrawer")?.classList.toggle("is-wide", drawerState.wide);
      const btn = document.getElementById("drawerExpandWidthBtn");
      if (btn) btn.textContent = drawerState.wide ? "Thu gọn" : "Rộng";
    });

    document.querySelectorAll(".drawer-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchDrawerMode(btn.dataset.drawerMode));
    });

    document.getElementById("drawerPrevPageBtn")?.addEventListener("click", () => {
      if (drawerState.mode === "pdf" && pdfSourceUrl) {
        drawerState.page = Math.max(1, drawerState.page - 1);
        syncDrawerPdfFrame(drawerState.page);
      } else {
        drawerState.secIdx = (drawerState.secIdx - 1 + ORIGINAL_SECTIONS.length) % ORIGINAL_SECTIONS.length;
        const sec = ORIGINAL_SECTIONS[drawerState.secIdx];
        drawerState.page = sec.pageStart;
        drawerState.highlightRuleId = null;
        document.getElementById("drawerTitle").textContent = `${sec.secNum}: ${sec.title}`;
        renderDrawerContent();
      }
    });

    document.getElementById("drawerNextPageBtn")?.addEventListener("click", () => {
      if (drawerState.mode === "pdf" && pdfSourceUrl) {
        drawerState.page = Math.min(175, drawerState.page + 1);
        syncDrawerPdfFrame(drawerState.page);
      } else {
        drawerState.secIdx = (drawerState.secIdx + 1) % ORIGINAL_SECTIONS.length;
        const sec = ORIGINAL_SECTIONS[drawerState.secIdx];
        drawerState.page = sec.pageStart;
        drawerState.highlightRuleId = null;
        document.getElementById("drawerTitle").textContent = `${sec.secNum}: ${sec.title}`;
        renderDrawerContent();
      }
    });

    document.getElementById("drawerPageInput")?.addEventListener("change", (e) => {
      const p = Math.max(1, Math.min(175, Number(e.target.value) || 1));
      drawerState.page = p;
      e.target.value = String(p);
      if (drawerState.mode === "pdf" && pdfSourceUrl) {
        syncDrawerPdfFrame(p);
      } else {
        drawerState.secIdx = findOriginalSectionByPage(p);
        const sec = ORIGINAL_SECTIONS[drawerState.secIdx];
        drawerState.highlightRuleId = null;
        document.getElementById("drawerTitle").textContent = `${sec.secNum}: ${sec.title} · tr.${p}`;
        renderDrawerContent();
      }
    });

    document.getElementById("openQuickOriginalBtn")?.addEventListener("click", () => {
      openOriginalDrawer({ page: inlinePdfPage || 99, title: "Competition Manual TU13" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawerState.open) closeOriginalDrawer();
    });
  }

  // ==================== NAVIGATION ====================
  function switchView(viewName, updateHash = true) {
    if (viewName === "admin" && !window.FTCAdminSync?.isAdminLoggedIn?.()) {
      openWelcomeGate(false, "admin");
      return;
    }
    currentView = viewName;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view").forEach((sec) => {
      sec.classList.toggle("is-active", sec.id === `view-${viewName}`);
    });
    if (viewName === "original" && origViewMode === "pdf") {
      syncInlinePdfFrame(inlinePdfPage, false);
    }
    if (viewName === "admin") {
      window.FTCAdminSync?.renderAdminDashboard?.();
      if (window.FTCAdminSync?.getSyncUrl?.()) {
        window.FTCAdminSync.fetchAdminCloudData(false);
      }
    }
    window.FTC_VENUE_3D?.setActive(viewName === "discover");
    if (updateHash) history.replaceState(null, "", `#${viewName}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getModuleForRule(rule) {
    return LEARNING_MODULES.find((m) => m.match(rule)) || LEARNING_MODULES[0];
  }

  function getRulesForModule(mod, roleFilter = "all") {
    return ALL_RULES.filter((r) => mod.match(r) && (roleFilter === "all" || (r.roles || []).includes(roleFilter)));
  }

  function openLesson(moduleId, focusRuleId = null) {
    const mod = LEARNING_MODULES.find((m) => m.id === moduleId) || LEARNING_MODULES[0];
    activeModuleId = mod.id;
    lessonSubFilter = "all";
    document.querySelectorAll("[data-lesson-filter]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.lessonFilter === "all");
    });

    const modRules = getRulesForModule(mod, filters.role);
    const pool = modRules.length ? modRules : getRulesForModule(mod, "all");
    if (focusRuleId && pool.some((r) => r.id === focusRuleId)) {
      activeRuleId = focusRuleId;
    } else {
      const firstUnmastered = pool.find((r) => !masteredSet.has(r.id));
      activeRuleId = (firstUnmastered || pool[0])?.id || null;
    }

    if (activeRuleId) {
      const p = getActiveProfile();
      if (p && p.lastRuleId !== activeRuleId) {
        p.lastRuleId = activeRuleId;
        persistActiveProfile(true);
      }
    }

    renderRules();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeLessonToHome() {
    activeModuleId = null;
    activeRuleId = null;
    if (activeRuleId) {
      const p = getActiveProfile();
      if (p && p.lastRuleId !== activeRuleId) {
        p.lastRuleId = activeRuleId;
        persistActiveProfile(true);
      }
    }

    renderRules();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToRule(rawCode) {
    const rule = findRuleById(rawCode);
    if (!rule) {
      showToast(`Không tìm thấy luật ${rawCode}`);
      return;
    }
    filters.search = "";
    filters.role = "all";
    const s = document.getElementById("ruleSearchInput");
    const clr = document.getElementById("clearSearchBtn");
    if (s) s.value = "";
    if (clr) clr.hidden = true;
    document.querySelectorAll("#roleFilterRow .role-pill").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.role === "all");
    });

    const mod = getModuleForRule(rule);
    switchView("rules", false);
    openLesson(mod.id, rule.id);
    history.replaceState(null, "", `#rule-${rule.id}`);
  }

  function handleUrlHash() {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    if (hash.startsWith("rule-")) {
      jumpToRule(hash.slice(5));
      return;
    }
    if (hash === "sources") {
      switchView("original", false);
      switchOrigViewMode("index");
      return;
    }
    if (["discover", "rules", "field", "quiz", "teach", "original", "admin"].includes(hash)) {
      switchView(hash, false);
    }
  }

  function copyRuleLink(ruleId) {
    const base = window.location.href.split("#")[0];
    const url = `${base}#rule-${ruleId}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        () => showToast(`Đã sao chép liên kết luật ${ruleId}`),
        () => showToast(`Liên kết: #rule-${ruleId}`)
      );
    } else {
      window.prompt("Sao chép liên kết điều luật:", url);
    }
  }

  // ==================== VIEW 1: GUIDED 6-MODULE HUB + FOCUSED READER ====================
  function renderRules() {
    const homeStage = document.getElementById("rulesHomeStage");
    const lessonStage = document.getElementById("rulesLessonStage");
    if (!homeStage || !lessonStage) return;

    if (activeModuleId) {
      homeStage.hidden = true;
      lessonStage.hidden = false;
      renderFocusedLesson();
    } else {
      homeStage.hidden = false;
      lessonStage.hidden = true;
      renderRulesHome();
    }
  }

  function renderRulesHome() {
    const q = filters.search.trim().toLowerCase();
    const searchPanel = document.getElementById("rulesSearchResults");
    const homeContent = document.getElementById("rulesHomeContent");

    // 1. Live Search Mode
    if (q.length > 0) {
      if (homeContent) homeContent.hidden = true;
      if (searchPanel) {
        searchPanel.hidden = false;
        const hits = ALL_RULES.filter((r) => {
          if (filters.role !== "all" && !(r.roles || []).includes(filters.role)) return false;
          const hay = [r.id, r.subsection, r.titleVi, r.titleEn, r.summary, r.violation, r.orangeBox, r.verbatimEn, ...(r.details || [])]
            .join(" ")
            .toLowerCase();
          return hay.includes(q);
        });

        if (hits.length === 0) {
          searchPanel.innerHTML = `<div class="ios-empty-state"><h3>Không tìm thấy "${escapeHtml(filters.search)}"</h3><p>Thử mã luật khác (vd: G410, R105, A201) hoặc từ khóa như NECTAR, PIN, servo.</p></div>`;
        } else {
          searchPanel.innerHTML = `
            <div class="ios-group-label" style="padding-left:4px;">Tìm thấy ${hits.length} điều luật khớp</div>
            <div class="ios-grouped-list">
              ${hits
                .map((r) => {
                  const mod = getModuleForRule(r);
                  const done = masteredSet.has(r.id);
                  return `
                    <button type="button" class="search-hit-row" data-hit-rule="${r.id}">
                      <div style="min-width:0;flex:1;">
                        <div class="rule-meta-line" style="margin-bottom:3px;">
                          <span class="rule-code-badge">${escapeHtml(r.id)}</span>
                          ${r.evergreen ? `<span class="ios-tag evergreen">Evergreen</span>` : `<span class="ios-tag biobuzz">BIOBUZZ</span>`}
                          <span class="rule-meta-page">${escapeHtml(mod.number)} · tr.${r.page}</span>
                        </div>
                        <div style="font-weight:600;font-size:0.94rem;color:var(--label);">${escapeHtml(cleanRuleTitle(r.titleVi))}</div>
                        <div style="font-size:0.83rem;color:var(--label-secondary);margin-top:2px;">${escapeHtml(r.summary)}</div>
                      </div>
                      <span class="lesson-status-dot${done ? " is-done" : ""}" style="margin-top:0;">✓</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          `;
          searchPanel.querySelectorAll("[data-hit-rule]").forEach((btn) => {
            btn.addEventListener("click", () => jumpToRule(btn.dataset.hitRule));
          });
        }
      }
      return;
    }

    // 2. Normal Guided Home Mode (Continue Card + 6 Module Cards)
    if (searchPanel) searchPanel.hidden = true;
    if (homeContent) homeContent.hidden = false;

    const scopedRules = ALL_RULES.filter((r) => filters.role === "all" || (r.roles || []).includes(filters.role));
    const doneScoped = scopedRules.filter((r) => masteredSet.has(r.id)).length;
    const pct = scopedRules.length ? Math.round((doneScoped / scopedRules.length) * 100) : 0;

    const activeProfile = getActiveProfile();
    const lastSavedRule = activeProfile?.lastRuleId ? findRuleById(activeProfile.lastRuleId) : null;
    const resumeRule =
      lastSavedRule &&
      !masteredSet.has(lastSavedRule.id) &&
      (filters.role === "all" || (lastSavedRule.roles || []).includes(filters.role))
        ? lastSavedRule
        : null;

    // Recommend last-read unmastered rule first, then next critical unmastered rule
    const nextRule =
      resumeRule ||
      scopedRules.find((r) => !masteredSet.has(r.id) && r.importance === "critical") ||
      scopedRules.find((r) => !masteredSet.has(r.id)) ||
      scopedRules[0];
    const nextMod = nextRule ? getModuleForRule(nextRule) : LEARNING_MODULES[0];

    // Circular Progress Ring math (r = 28, C = 175.9)
    const circ = 2 * Math.PI * 28;
    const dashOffset = circ * (1 - pct / 100);
    const unnamed = isDefaultUnnamedProfile(activeProfile);
    const activeName = unnamed ? "bạn mới" : activeProfile.name;

    const contCard = document.getElementById("continueLearningCard");
    if (contCard) {
      const roleTag = filters.role === "all" ? "Toàn bộ đề BIOBUZZ™ TU13" : `Lộ trình ${ROLE_LABELS[filters.role]}`;
      contCard.innerHTML = `
        <div class="hero-left">
          <div class="ios-ring-wrap" aria-label="Tiến độ ${pct}%">
            <svg width="68" height="68" viewBox="0 0 68 68">
              <circle cx="34" cy="34" r="28" fill="none" stroke="#E2E8F0" stroke-width="6" />
              <circle cx="34" cy="34" r="28" fill="none" stroke="#10B981" stroke-width="6" stroke-linecap="round"
                stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}" />
            </svg>
            <span class="ios-ring-pct">${pct}%</span>
          </div>
          <div style="min-width:0;">
            <div class="hero-greeting-row">
              <span class="hero-greeting">Chào ${escapeHtml(activeName)} · ${escapeHtml(roleTag)}</span>
              ${
                unnamed
                  ? `<button type="button" class="hero-name-cta" id="heroEnterNameBtn">Nhập tên để lưu tiến trình</button>`
                  : `<span class="hero-saved-badge">✓ Tự lưu · ${escapeHtml(formatShortDate(activeProfile.updatedAt))}</span>
                     <button type="button" class="hero-switch-btn" id="heroSwitchStudentBtn">Đổi người học</button>`
              }
            </div>
            <div class="hero-title">
              ${pct === 100 ? "Xuất sắc! Bạn đã thuộc sạch toàn bộ luật TU13" : `Học tiếp: ${escapeHtml(nextRule.id)} — ${escapeHtml(cleanRuleTitle(nextRule.titleVi))}`}
            </div>
            <div class="hero-sub">
              ${
                pct === 100
                  ? `Thử làm bài thi thử 20 câu hoặc tổng ôn ${window.FTC_QUIZ_BANK.length} câu để kiểm chứng nhé.`
                  : `${escapeHtml(nextMod.number)}: ${escapeHtml(nextMod.title)} · Đã thuộc ${doneScoped}/${scopedRules.length} mục`
              }
            </div>
          </div>
        </div>
        <div class="hero-actions">
          ${
            pct === 100
              ? `<button type="button" class="ios-primary-btn" id="continueGoQuizBtn">Vào thi thử ngay →</button>`
              : `<button type="button" class="ios-primary-btn" id="continueNextRuleBtn">Học tiếp ngay →</button>`
          }
        </div>
      `;

      document.getElementById("continueNextRuleBtn")?.addEventListener("click", () => {
        openLesson(nextMod.id, nextRule.id);
      });
      document.getElementById("continueGoQuizBtn")?.addEventListener("click", () => switchView("quiz"));
      document.getElementById("heroEnterNameBtn")?.addEventListener("click", () => openWelcomeGate(false));
      document.getElementById("heroSwitchStudentBtn")?.addEventListener("click", () => openWelcomeGate(false));
    }

    // 6 Clean Pastel-Accented Guided Module Cards
    const grid = document.getElementById("learningModulesGrid");
    if (grid) {
      grid.innerHTML = LEARNING_MODULES.map((mod) => {
        const modRules = getRulesForModule(mod, filters.role);
        const modDone = modRules.filter((r) => masteredSet.has(r.id)).length;
        const modPct = modRules.length ? Math.round((modDone / modRules.length) * 100) : 0;
        const bioCount = modRules.filter((r) => r.evergreen === false).length;

        return `
          <button type="button" class="module-card accent-${mod.color}" data-open-module="${mod.id}">
            <div class="module-card-top">
              <div style="display:flex;align-items:flex-start;gap:12px;">
                <span class="module-icon-badge ${mod.color}" aria-hidden="true">${mod.icon}</span>
                <div>
                  <div class="module-pill-row">
                    <span class="module-num-pill">${escapeHtml(mod.number)}</span>
                    <span class="module-pages-note">${escapeHtml(mod.section)}</span>
                  </div>
                  <div class="module-title">${escapeHtml(mod.title)}</div>
                </div>
              </div>
              <span style="color:var(--label-tertiary);flex-shrink:0;margin-top:2px;">${CHEVRON_SVG}</span>
            </div>
            <div class="module-desc">${escapeHtml(mod.desc)}</div>
            <div class="module-foot">
              <div class="ios-bar-track">
                <div class="ios-bar-fill green" style="width:${modPct}%"></div>
              </div>
              <div class="module-foot-meta tabular">
                <span><strong>${modDone}/${modRules.length}</strong> luật${bioCount > 0 ? ` · ${bioCount} BIOBUZZ` : ""}</span>
                <strong>${modPct}%</strong>
              </div>
            </div>
          </button>
        `;
      }).join("");

      grid.querySelectorAll("[data-open-module]").forEach((btn) => {
        btn.addEventListener("click", () => openLesson(btn.dataset.openModule));
      });
    }
  }

  function renderFocusedLesson() {
    const mod = LEARNING_MODULES.find((m) => m.id === activeModuleId) || LEARNING_MODULES[0];
    const allModRules = getRulesForModule(mod, filters.role);
    const basePool = allModRules.length ? allModRules : getRulesForModule(mod, "all");
    const doneInMod = basePool.filter((r) => masteredSet.has(r.id)).length;

    const titleEl = document.getElementById("lessonModuleTitle");
    const progEl = document.getElementById("lessonModuleProgress");
    if (titleEl) titleEl.textContent = `${mod.number} · ${mod.title}`;
    if (progEl) progEl.textContent = `${doneInMod}/${basePool.length} đã thuộc`;

    // Apply sub-filter inside the module
    let visibleRules = basePool.filter((r) => {
      if (lessonSubFilter === "biobuzz") return r.evergreen === false;
      if (lessonSubFilter === "unmastered") return !masteredSet.has(r.id);
      return true;
    });

    const listEl = document.getElementById("lessonRuleList");
    const detailEl = document.getElementById("lessonRuleDetail");

    if (visibleRules.length === 0) {
      if (listEl) {
        listEl.innerHTML = `<div style="padding:18px;text-align:center;font-size:0.86rem;color:var(--label-secondary);">Không còn luật nào ở mục lọc này.</div>`;
      }
      if (detailEl) {
        detailEl.innerHTML = `
          <div class="ios-empty-state">
            <h3>${lessonSubFilter === "unmastered" ? "Tuyệt vời! Bạn đã thuộc hết bài này" : "Không có luật khớp bộ lọc"}</h3>
            <p>${lessonSubFilter === "unmastered" ? "Thử làm bài kiểm tra trắc nghiệm để củng cố kiến thức nhé." : "Chuyển về 'Tất cả' để xem đầy đủ các luật trong bài."}</p>
            <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap;">
              <button type="button" class="ios-secondary-btn sm" id="lessonResetSubBtn">Hiện tất cả bài này</button>
              <button type="button" class="ios-primary-btn sm" id="lessonGoQuizDoneBtn">Kiểm tra bài này</button>
            </div>
          </div>
        `;
        document.getElementById("lessonResetSubBtn")?.addEventListener("click", () => {
          lessonSubFilter = "all";
          document.querySelectorAll("[data-lesson-filter]").forEach((b) => b.classList.toggle("is-active", b.dataset.lessonFilter === "all"));
          renderFocusedLesson();
        });
        document.getElementById("lessonGoQuizDoneBtn")?.addEventListener("click", () => {
          switchView("quiz");
          startQuiz(mod.quizTopic);
        });
      }
      return;
    }

    if (!visibleRules.some((r) => r.id === activeRuleId)) {
      activeRuleId = visibleRules[0].id;
    }

    const currentIdx = visibleRules.findIndex((r) => r.id === activeRuleId);
    const rule = visibleRules[currentIdx];

    // Left Pane: Compact Scannable Rule List
    if (listEl) {
      listEl.innerHTML = visibleRules
        .map((r) => {
          const isSel = r.id === rule.id;
          const isDone = masteredSet.has(r.id);
          return `
            <button type="button" class="lesson-nav-item${isSel ? " is-selected" : ""}" data-select-rule="${r.id}">
              <span class="lesson-status-dot${isDone ? " is-done" : ""}">✓</span>
              <span class="lesson-nav-body">
                <span class="lesson-nav-top">
                  <span class="lesson-nav-code">${escapeHtml(r.id)}</span>
                  ${r.evergreen ? "" : `<span class="ios-tag biobuzz" style="font-size:0.65rem;padding:1px 6px;">BIOBUZZ</span>`}
                </span>
                <span class="lesson-nav-title">${escapeHtml(cleanRuleTitle(r.titleVi))}</span>
              </span>
            </button>
          `;
        })
        .join("");

      listEl.querySelectorAll("[data-select-rule]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeRuleId = btn.dataset.selectRule;
          persistActiveProfile(true);
          history.replaceState(null, "", `#rule-${activeRuleId}`);
          renderFocusedLesson();
        });
      });
    }

    // Right Pane: Calm, Spacious Single-Rule Reading Sheet
    if (detailEl && rule) {
      const isMastered = masteredSet.has(rule.id);
      const isFirst = currentIdx === 0;
      const isLast = currentIdx === visibleRules.length - 1;
      const bulletsHtml = (rule.details || []).map((d) => `<li>${escapeHtml(d)}</li>`).join("");
      const tableHtml = rule.table
        ? `<div class="reader-section-label">Bảng tra cứu nhanh chuẩn TU13</div>
           <div class="table-wrap" style="margin-bottom:18px;">
             <table class="ios-table">
               <thead><tr>${rule.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
               <tbody class="tabular">
                 ${rule.table.rows
                   .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
                   .join("")}
               </tbody>
             </table>
           </div>`
        : "";
      const ruleRes = window.getRuleResources ? window.getRuleResources(rule) : null;
      const ruleFigId = ruleRes?.figureId || (window.FTC_RULE_FIGURES || {})[rule.id];
      const ruleFig = ruleRes?.figure || (ruleFigId && window.FTC_MANUAL_FIGURES ? window.FTC_MANUAL_FIGURES[ruleFigId] : null);
      const figureHtml = ruleFig
        ? `<div class="reader-section-label">Hình minh họa chính thức (TU13 · tr.${ruleFig.page})</div>
           <div class="reader-figure-card">
             <button type="button" class="hint-figure-btn reader-figure-btn" data-zoom-figure="${escapeHtml(ruleFigId)}">
               <img src="${escapeHtml(ruleFig.src)}" alt="${escapeHtml(ruleFig.title)}" loading="lazy" />
               <span class="hint-zoom-pill">${ICON_ZOOM_SVG} Chạm để phóng to</span>
             </button>
             <div class="reader-figure-meta">
               <div>
                 <div class="reader-figure-title">${escapeHtml(ruleFig.title)}</div>
                 <div class="reader-figure-cap">${escapeHtml(ruleFig.caption)}</div>
               </div>
               <button type="button" class="ios-tint-btn sm" data-fig-open-pdf="${ruleFig.page}" data-fig-title="${escapeHtml(ruleFig.title)}">Mở PDF · tr.${ruleFig.page}</button>
             </div>
           </div>`
        : "";
      const relatedResourcesHtml = ruleRes
        ? `<div class="reader-resources-box">
            <div class="reader-section-label" style="margin-top:0;">Tài liệu liên quan &amp; Nguồn đối chiếu (${escapeHtml(rule.id)})</div>
            ${
              ruleRes.tip
                ? `<div class="reader-coach-tip"><strong>Mẹo thực hành:</strong> ${escapeHtml(ruleRes.tip)}</div>`
                : ""
            }
            <div class="reader-res-pdf-row">
              ${ruleRes.pdfRefs
                .map(
                  (pr) => `<button type="button" class="ios-tint-btn sm" data-fig-open-pdf="${pr.page}" data-fig-title="${escapeHtml(pr.label)}">PDF tr.${pr.page} · ${escapeHtml(pr.label)}</button>`
                )
                .join("")}
            </div>
            ${
              ruleRes.docs.length
                ? `<div class="ios-grouped-list" style="margin-top:12px;">
                    ${ruleRes.docs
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
                  </div>`
                : ""
            }
          </div>`
        : "";
      const refsHtml = (rule.refs || [])
        .map((ref) => `<button type="button" class="ref-chip" data-jump-rule="${ref}">${ref}</button>`)
        .join("");
      const rolesHtml = (rule.roles || [])
        .map((role) => `<span class="mini-role-tag">${ROLE_LABELS[role] || role}</span>`)
        .join("");

      detailEl.innerHTML = `
        <div class="reader-head-row">
          <div class="rule-meta-line" style="margin-bottom:0;">
            <span class="rule-code-badge">${escapeHtml(rule.id)}</span>
            ${rule.evergreen ? `<span class="ios-tag evergreen">Evergreen</span>` : `<span class="ios-tag biobuzz">BIOBUZZ mới</span>`}
            ${rule.importance === "critical" ? `<span class="ios-tag critical">Quan trọng</span>` : ""}
            <span class="rule-meta-page">tr.${rule.page} · ${currentIdx + 1}/${visibleRules.length}</span>
          </div>
          <div class="reader-head-actions">
            <button type="button" class="ios-master-toggle compact${isMastered ? " is-done" : ""}" id="readerToggleMasterTopBtn">
              <span>${isMastered ? "✓ Đã thuộc" : "○ Đánh dấu thuộc"}</span>
            </button>
            <button type="button" class="ios-tint-btn sm" id="readerOpenPdfTopBtn">Xem PDF · tr.${rule.page}</button>
          </div>
        </div>

        <h2 class="reader-title-vi">${escapeHtml(cleanRuleTitle(rule.titleVi))}</h2>
        <div class="reader-title-en">${escapeHtml(rule.titleEn)}</div>

        <div class="reader-summary-box">${escapeHtml(rule.summary)}</div>

        ${
          bulletsHtml
            ? `<div class="reader-section-label">Chi tiết cần nhớ</div>
               <ul class="reader-bullets">${bulletsHtml}</ul>`
            : ""
        }

        ${tableHtml}

        ${figureHtml}

        <div class="reader-section-label">${rule.group === "guide" ? "Lưu ý thực chiến quan trọng" : "Mức phạt khi vi phạm"}</div>
        <div class="reader-penalty-box sev-${rule.severity}">
          <span class="penalty-dot sev-${rule.severity}" style="margin-top:6px;"></span>
          <span><strong>${escapeHtml(rule.violation)}</strong></span>
        </div>

        ${
          rule.orangeBox
            ? `<div class="ios-callout orange">
                <span class="ios-callout-title">Hộp cam lưu ý · Trang ${rule.page}</span>
                ${escapeHtml(rule.orangeBox)}
              </div>`
            : ""
        }

        <details class="rule-verbatim">
          <summary>Xem nguyên văn tiếng Anh (TU13)</summary>
          <blockquote>"${escapeHtml(rule.verbatimEn)}" — <strong>Rule ${escapeHtml(rule.id)}, Page ${rule.page} of 175</strong></blockquote>
        </details>

        ${relatedResourcesHtml}

        ${
          refsHtml || rolesHtml
            ? `<div class="ref-links" style="margin-top:10px;">
                ${refsHtml ? `<span>Liên quan:</span> ${refsHtml}` : ""}
                ${rolesHtml}
              </div>`
            : ""
        }

        <div class="reader-action-bar">
          <button type="button" class="ios-secondary-btn sm" id="readerPrevRuleBtn" ${isFirst ? "disabled" : ""}>‹ Luật trước</button>

          <div class="reader-action-mid">
            <button type="button" class="ios-text-btn" id="readerCopyLinkBtn">Sao chép link</button>
          </div>

          ${
            isLast
              ? `<button type="button" class="ios-primary-btn sm" id="readerFinishModQuizBtn">Kiểm tra bài này →</button>`
              : `<button type="button" class="ios-primary-btn sm" id="readerNextRuleBtn">Luật tiếp ›</button>`
          }
        </div>
      `;

      document.getElementById("readerPrevRuleBtn")?.addEventListener("click", () => {
        if (currentIdx > 0) {
          activeRuleId = visibleRules[currentIdx - 1].id;
          persistActiveProfile(true);
          renderFocusedLesson();
        }
      });

      document.getElementById("readerNextRuleBtn")?.addEventListener("click", () => {
        if (currentIdx < visibleRules.length - 1) {
          activeRuleId = visibleRules[currentIdx + 1].id;
          persistActiveProfile(true);
          renderFocusedLesson();
        }
      });

      document.getElementById("readerFinishModQuizBtn")?.addEventListener("click", () => {
        switchView("quiz");
        startQuiz(mod.quizTopic);
      });

      document.getElementById("readerToggleMasterTopBtn")?.addEventListener("click", () => {
        if (masteredSet.has(rule.id)) {
          masteredSet.delete(rule.id);
          showToast(`Đã bỏ đánh dấu ${rule.id}`);
        } else {
          masteredSet.add(rule.id);
          showToast(`Đã lưu thuộc luật ${rule.id}`);
        }
        persistActiveProfile();
        updateProgressWidgets();
        renderFocusedLesson();
      });

      document.getElementById("readerOpenPdfTopBtn")?.addEventListener("click", () => {
        openOriginalDrawer({ page: rule.page, ruleId: rule.id, title: `${rule.id} — ${rule.titleEn}` });
      });

      document.getElementById("readerCopyLinkBtn")?.addEventListener("click", () => copyRuleLink(rule.id));

      detailEl.querySelectorAll("[data-jump-rule]").forEach((btn) => {
        btn.addEventListener("click", () => jumpToRule(btn.dataset.jumpRule));
      });
      detailEl.querySelectorAll("[data-zoom-figure]").forEach((btn) => {
        btn.addEventListener("click", () => openFigureLightbox(btn.dataset.zoomFigure));
      });
      detailEl.querySelectorAll("[data-fig-open-pdf]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openOriginalDrawer({ page: Number(btn.dataset.figOpenPdf), title: btn.dataset.figTitle });
        });
      });
    }
  }

  // ==================== VIEW 3: FIELD REFERENCE TABLES ====================
  function renderFieldReferenceTables() {
    const ov = window.FTC_OVERVIEW;

    const scoreTbl = document.getElementById("scoringRefTable");
    if (scoreTbl) {
      scoreTbl.innerHTML = `
        <thead>
          <tr><th>Nhóm</th><th>Hạng mục</th><th>AUTO</th><th>TELEOP</th><th>Nguồn</th></tr>
        </thead>
        <tbody class="tabular">
          ${ov.scoringTable
            .map(
              (r) => `<tr>
              <td><strong>${escapeHtml(r.category)}</strong></td>
              <td>${escapeHtml(r.item)}</td>
              <td><strong>${escapeHtml(r.auto)}</strong></td>
              <td><strong>${escapeHtml(r.teleop)}</strong></td>
              <td style="font-size:0.78rem;color:var(--label-tertiary);">${escapeHtml(r.ref)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      `;
    }

    const rpTbl = document.getElementById("rpRefTable");
    if (rpTbl) {
      rpTbl.innerHTML = `
        <thead>
          <tr><th>Loại RP</th><th>Thưởng</th><th>Khu vực / Vòng loại</th><th>Championship</th></tr>
        </thead>
        <tbody class="tabular">
          ${ov.rpThresholds
            .map(
              (r) => `<tr>
              <td><strong>${escapeHtml(r.name)}</strong></td>
              <td><span class="ios-tag evergreen">${escapeHtml(r.rp)}</span></td>
              <td>${escapeHtml(r.regional)}</td>
              <td style="color:var(--label-tertiary);">${escapeHtml(r.champ)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      `;
    }

    const tlMount = document.getElementById("matchTimelineMount");
    if (tlMount) {
      tlMount.innerHTML = ov.matchTimeline
        .map(
          (t) => `
          <div class="timeline-item${t.critical ? " is-critical" : ""}">
            <div class="timeline-time">${escapeHtml(t.timer)}</div>
            <div class="timeline-phase">${escapeHtml(t.phase)}</div>
            <div class="timeline-audio">Âm thanh: ${escapeHtml(t.audio)}</div>
            <div class="timeline-detail">${escapeHtml(t.detail)}</div>
            <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--label-tertiary);margin-top:6px;">${escapeHtml(t.ref)}</div>
          </div>
        `
        )
        .join("");
    }

    const durMount = document.getElementById("durationTermsMount");
    if (durMount) {
      durMount.innerHTML = ov.durationTerms
        .map(
          (d) => `
          <div class="duration-box">
            <strong>${escapeHtml(d.term)}</strong>
            <div style="color:var(--label-secondary);margin-top:2px;">${escapeHtml(d.meaning)}</div>
            <div style="font-size:0.74rem;color:var(--label-tertiary);margin-top:4px;">${escapeHtml(d.ref)}</div>
          </div>
        `
        )
        .join("");
    }

    const penMount = document.getElementById("penaltiesMount");
    if (penMount) {
      penMount.innerHTML = ov.penalties
        .map(
          (p) => `
          <div class="penalty-card">
            <span class="penalty-badge ${p.badge}">${escapeHtml(p.type)}</span>
            <p style="font-weight:600;font-size:0.89rem;">${escapeHtml(p.effect)}</p>
            <p style="font-size:0.83rem;color:var(--label-secondary);margin-top:4px;">${escapeHtml(p.note)}</p>
            <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--label-tertiary);margin-top:6px;">${escapeHtml(p.ref)}</div>
          </div>
        `
        )
        .join("");
    }

    const glMount = document.getElementById("glossaryMount");
    if (glMount) {
      glMount.innerHTML = ov.glossary
        .map(
          (g) => `
          <div class="glossary-item">
            <div class="glossary-term">
              <span>${escapeHtml(g.term)}</span>
              <button type="button" class="ios-text-btn" style="font-size:0.76rem;padding:2px 4px;" data-open-original-page="${g.page}" data-open-original-title="Glossary: ${escapeHtml(g.term)}">tr.${g.page}</button>
            </div>
            <p>${escapeHtml(g.def)}</p>
          </div>
        `
        )
        .join("");
    }

    document.querySelectorAll("[data-open-original-page]").forEach((btn) => {
      btn.addEventListener("click", () =>
        openOriginalDrawer({
          page: Number(btn.dataset.openOriginalPage),
          title: btn.dataset.openOriginalTitle || "Competition Manual TU13"
        })
      );
    });
  }

  // ==================== VIEW 4: 60-QUESTION QUIZ ====================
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

  function selectQuizMode(mode) {
    selectedQuizMode = mode;
    document.querySelectorAll("#quizModeCards .ios-mode-row").forEach((c) => {
      c.classList.toggle("is-selected", c.dataset.quizMode === mode);
    });
    const topicField = document.getElementById("quizTopicField");
    if (topicField) topicField.hidden = mode !== "topic";
  }

  function renderQuizHistory() {
    const list = getActiveProfile()?.history || [];
    const mount = document.getElementById("quizHistoryList");
    if (!mount) return;
    if (list.length === 0) {
      mount.innerHTML = `<p style="color:var(--label-tertiary);font-size:0.88rem;">Chưa có bài kiểm tra nào cho hồ sơ <strong>${escapeHtml(getActiveProfile().name)}</strong>.</p>`;
      return;
    }
    mount.innerHTML = list
      .slice(0, 10)
      .map(
        (h) => `
        <div class="history-item">
          <div>
            <strong style="font-size:0.9rem;">${escapeHtml(h.member || getActiveProfile().name)}</strong>
            <div style="font-size:0.78rem;color:var(--label-tertiary);">${escapeHtml(h.modeLabel)} · ${escapeHtml(h.duration)} · ${escapeHtml(h.date || "")}</div>
          </div>
          <span class="history-score ${h.percent >= 80 ? "pass" : "fail"}">${h.correct}/${h.total} (${h.percent}%)</span>
        </div>
      `
      )
      .join("");
  }

  function startQuiz(overrideTopic = null) {
    let profile = getActiveProfile();
    if (isDefaultUnnamedProfile(profile) && !window.FTCAdminSync?.isAdminLoggedIn?.()) {
      openWelcomeGate(false, "student");
      showToast("Bắt buộc nhập tên học sinh trước khi làm bài kiểm tra!");
      return;
    }
    const rawName = document.getElementById("quizMemberName")?.value.trim();
    if (rawName && normalizeStudentName(rawName) !== normalizeStudentName(profile.name)) {
      const res = signInOrCreateStudent(rawName, profile.role || "drive");
      if (res) profile = res.profile;
    }
    const member = isDefaultUnnamedProfile(profile) ? "Admin (Xem thử)" : profile.name;
    const topicSelect = document.getElementById("quizTopicSelect");
    const immediate = document.getElementById("quizImmediateFeedback")?.checked ?? true;

    let mode = selectedQuizMode;
    let topic = topicSelect?.value || "scoring";
    if (overrideTopic) {
      mode = "topic";
      topic = overrideTopic;
      selectQuizMode("topic");
      if (topicSelect) topicSelect.value = overrideTopic;
    }

    let pool = [];
    let modeLabel = "";

    if (mode === "exam20") {
      pool = shuffle(window.FTC_QUIZ_BANK).slice(0, 20);
      modeLabel = "Thi thử 20 câu";
    } else if (mode === "all60") {
      pool = shuffle(window.FTC_QUIZ_BANK);
      modeLabel = `Tổng ôn ${window.FTC_QUIZ_BANK.length} câu`;
    } else if (mode === "wrong") {
      pool = shuffle(window.FTC_QUIZ_BANK.filter((q) => wrongQuestionSet.has(q.id)));
      if (pool.length === 0) {
        showToast("Hiện không có câu nào từng làm sai");
        return;
      }
      modeLabel = `Ôn ${pool.length} câu từng sai`;
    } else if (mode === "traps") {
      pool = shuffle(window.FTC_QUIZ_BANK.filter((q) => q.difficulty !== "Cơ bản"));
      modeLabel = "Trọng tài khó & Bẫy luật";
    } else {
      pool = shuffle(window.FTC_QUIZ_BANK.filter((q) => q.topic === topic));
      const topicNames = {
        scoring: "Tính điểm & BIOBUZZ",
        drive: "Drive Team & Sân đấu",
        fouls: "Lỗi phạt & Thẻ",
        robot: "Robot & Inspection",
        event_awards: "Sự kiện, Giải & Giải đấu"
      };
      modeLabel = topicNames[topic] || topic;
    }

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
      hintOpen: new Array(prepared.length).fill(false),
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

  function recordAnswerProgress(q, isCorrect) {
    if (isCorrect) {
      correctQuestionSet.add(q.id);
      wrongQuestionSet.delete(q.id);
    } else {
      wrongQuestionSet.add(q.id);
    }
    persistActiveProfile();
    updateProgressWidgets();
  }

  const ICON_BULB_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/></svg>`;
  const ICON_ZOOM_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`;

  function getQuizHintData(q) {
    const raw = (window.FTC_QUIZ_HINTS || {})[q.id];
    const ruleObj = findRuleById(q.ruleId);
    const figId = raw?.figureId || (window.FTC_RULE_FIGURES || {})[q.ruleId] || null;
    const figure = figId && window.FTC_MANUAL_FIGURES ? window.FTC_MANUAL_FIGURES[figId] : null;
    return {
      hint: raw?.hint || (ruleObj ? ruleObj.summary : "Đối chiếu trực tiếp mục sách luật tương ứng trước khi chọn."),
      quote: raw?.quote || (ruleObj ? ruleObj.verbatimEn : ""),
      citation: raw?.citation || q.refLabel,
      page: raw?.page || figure?.page || ruleObj?.page || 62,
      figureId: figId,
      figure
    };
  }

  let lightboxActivePage = 62;
  let lightboxActiveTitle = "BIOBUZZ Competition Manual TU13";

  function openFigureLightbox(figureId, citationOverride = "") {
    const fig = (window.FTC_MANUAL_FIGURES || {})[figureId];
    if (!fig) return;
    const backdrop = document.getElementById("figureLightboxBackdrop");
    const modal = document.getElementById("figureLightboxModal");
    const img = document.getElementById("lightboxImg");
    const title = document.getElementById("lightboxTitle");
    const cap = document.getElementById("lightboxCaption");
    const foot = document.getElementById("lightboxFoot");
    const pdfBtn = document.getElementById("lightboxOpenPdfBtn");
    if (!backdrop || !modal || !img) return;

    lightboxActivePage = fig.page;
    lightboxActiveTitle = fig.title;
    img.src = fig.src;
    img.alt = fig.title;
    if (title) title.textContent = fig.title;
    if (cap) cap.textContent = fig.caption;
    if (foot) {
      foot.textContent = citationOverride
        ? `${citationOverride} · Trích trực tiếp từ BIOBUZZ™ Competition Manual TU13`
        : `Trang ${fig.page} / 175 · Trích trực tiếp từ BIOBUZZ™ Competition Manual TU13`;
    }
    if (pdfBtn) pdfBtn.textContent = `Mở PDF · tr.${fig.page}`;

    backdrop.hidden = false;
    modal.hidden = false;
  }

  function closeFigureLightbox() {
    const backdrop = document.getElementById("figureLightboxBackdrop");
    const modal = document.getElementById("figureLightboxModal");
    if (backdrop) backdrop.hidden = true;
    if (modal) modal.hidden = true;
  }

  function initFigureLightbox() {
    document.getElementById("closeLightboxBtn")?.addEventListener("click", closeFigureLightbox);
    document.getElementById("figureLightboxBackdrop")?.addEventListener("click", closeFigureLightbox);
    document.getElementById("lightboxOpenPdfBtn")?.addEventListener("click", () => {
      closeFigureLightbox();
      openOriginalDrawer({ page: lightboxActivePage, title: lightboxActiveTitle });
    });
    document.addEventListener("keydown", (e) => {
      const modal = document.getElementById("figureLightboxModal");
      if (e.key === "Escape" && modal && !modal.hidden) {
        closeFigureLightbox();
      }
    });
  }

  function renderActiveQuestion() {
    if (!quizSession) return;
    const { questions, answers, hintOpen, currentIdx, immediate } = quizSession;
    const q = questions[currentIdx];
    const chosen = answers[currentIdx];
    const hintData = getQuizHintData(q);
    const isHintShown = Boolean(hintOpen[currentIdx]);

    document.getElementById("quizProgressLabel").textContent = `Câu ${currentIdx + 1} / ${questions.length}`;
    document.getElementById("quizDiffBadge").textContent = q.difficulty;
    document.getElementById("quizProgressFill").style.width = `${((currentIdx + 1) / questions.length) * 100}%`;
    document.getElementById("quizQuestionText").textContent = q.question;

    const hintMount = document.getElementById("quizHintArea");
    if (hintMount) {
      hintMount.innerHTML = `
        <div class="quiz-hint-bar">
          <button type="button" class="quiz-hint-toggle${isHintShown ? " is-open" : ""}" id="toggleQuizHintBtn" aria-expanded="${isHintShown}">
            <span class="hint-bulb">${ICON_BULB_SVG}</span>
            <span>${isHintShown ? "Ẩn gợi ý (Trích dẫn &amp; Hình ảnh)" : "Xem gợi ý · Trích dẫn &amp; Hình ảnh TU13"}</span>
            <span class="hint-chevron" aria-hidden="true">${isHintShown ? "▴" : "▾"}</span>
          </button>
          <span class="quiz-hint-ref-pill">Nguồn: ${escapeHtml(hintData.citation)}</span>
        </div>
        ${
          isHintShown
            ? `<div class="quiz-hint-card${hintData.figure ? " has-figure" : ""}">
                <div class="hint-col-text">
                  <div class="hint-section-kicker">Gợi ý cách đọc luật</div>
                  <p class="hint-cue-text">${escapeHtml(hintData.hint)}</p>
                  ${
                    hintData.quote
                      ? `<div class="hint-section-kicker" style="margin-top:12px;">Trích dẫn nguyên văn TU13</div>
                         <blockquote class="hint-quote-block">“${escapeHtml(hintData.quote)}”</blockquote>`
                      : ""
                  }
                  <div class="hint-meta-actions">
                    <span class="hint-citation-tag">${escapeHtml(hintData.citation)}</span>
                    <button type="button" class="ios-tint-btn sm" id="hintOpenPdfBtn">Mở PDF gốc · tr.${hintData.page}</button>
                  </div>
                </div>
                ${
                  hintData.figure
                    ? `<div class="hint-col-media">
                        <button type="button" class="hint-figure-btn" id="hintZoomFigureBtn" aria-label="Phóng to ${escapeHtml(hintData.figure.title)}">
                          <img src="${escapeHtml(hintData.figure.src)}" alt="${escapeHtml(hintData.figure.title)}" loading="lazy" />
                          <span class="hint-zoom-pill">${ICON_ZOOM_SVG} Phóng to hình</span>
                        </button>
                        <div class="hint-figure-caption">
                          <strong>${escapeHtml(hintData.figure.title)}</strong>
                          <span>${escapeHtml(hintData.figure.caption)}</span>
                        </div>
                      </div>`
                    : ""
                }
              </div>`
            : ""
        }
      `;

      document.getElementById("toggleQuizHintBtn")?.addEventListener("click", () => {
        quizSession.hintOpen[currentIdx] = !quizSession.hintOpen[currentIdx];
        renderActiveQuestion();
      });
      document.getElementById("hintOpenPdfBtn")?.addEventListener("click", () => {
        openOriginalDrawer({ page: hintData.page, ruleId: q.ruleId, title: `Gợi ý · ${hintData.citation}` });
      });
      document.getElementById("hintZoomFigureBtn")?.addEventListener("click", () => {
        if (hintData.figureId) openFigureLightbox(hintData.figureId, hintData.citation);
      });
    }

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
        const idx = Number(btn.dataset.optIdx);
        quizSession.answers[currentIdx] = idx;
        if (immediate) recordAnswerProgress(q, idx === q.correctIndex);
        renderActiveQuestion();
      });
    });

    const fb = document.getElementById("quizFeedbackBox");
    if (locked) {
      const isRight = chosen === q.correctIndex;
      const ruleObj = findRuleById(q.ruleId);
      const showInlineMedia = !isHintShown && Boolean(hintData.figure);
      fb.hidden = false;
      fb.className = `ios-quiz-feedback ${isRight ? "is-correct" : "is-wrong"}`;
      fb.innerHTML = `
        <strong>${isRight ? "Chính xác!" : "Chưa đúng — đã tự lưu vào mục Ôn lại câu sai"}</strong>
        <p style="margin-top:6px;">${escapeHtml(q.explanation)}</p>
        ${
          !isHintShown && hintData.quote
            ? `<blockquote class="hint-quote-block compact">“${escapeHtml(hintData.quote)}”</blockquote>`
            : ""
        }
        ${
          showInlineMedia
            ? `<div class="fb-figure-strip">
                <button type="button" class="fb-figure-thumb-btn" id="fbZoomFigBtn">
                  <img src="${escapeHtml(hintData.figure.src)}" alt="${escapeHtml(hintData.figure.title)}" loading="lazy" />
                  <span class="fb-figure-meta">
                    <strong>${escapeHtml(hintData.figure.title)}</strong>
                    <span>Chạm để phóng to hình minh họa gốc TU13 (tr.${hintData.figure.page})</span>
                  </span>
                </button>
              </div>`
            : ""
        }
        <div style="font-family:var(--font-mono);font-size:0.78rem;margin-top:8px;color:var(--label-secondary);">${escapeHtml(q.refLabel)}</div>
        <div class="quiz-feedback-actions">
          ${hintData.figureId ? `<button type="button" class="ios-secondary-btn sm" id="fbOpenLightboxBtn">${ICON_ZOOM_SVG} Phóng to hình · tr.${hintData.figure.page}</button>` : ""}
          <button type="button" class="ios-tint-btn sm" id="fbOrigBtn">Xem PDF · tr.${hintData.page}</button>
          ${ruleObj ? `<button type="button" class="ref-chip" id="fbJumpRuleBtn">Bài giảng ${escapeHtml(q.ruleId)}</button>` : ""}
        </div>
      `;
      document.getElementById("fbOrigBtn")?.addEventListener("click", () => {
        openOriginalDrawer({ page: hintData.page, ruleId: q.ruleId, title: `${q.ruleId} — Đối chiếu TU13` });
      });
      document.getElementById("fbJumpRuleBtn")?.addEventListener("click", () => jumpToRule(q.ruleId));
      document.getElementById("fbZoomFigBtn")?.addEventListener("click", () => openFigureLightbox(hintData.figureId, hintData.citation));
      document.getElementById("fbOpenLightboxBtn")?.addEventListener("click", () => openFigureLightbox(hintData.figureId, hintData.citation));
    } else {
      fb.hidden = true;
    }

    const prevBtn = document.getElementById("prevQuestionBtn");
    const nextBtn = document.getElementById("nextQuestionBtn");
    prevBtn.disabled = currentIdx === 0;
    nextBtn.disabled = chosen === null;
    nextBtn.textContent = currentIdx === questions.length - 1 ? "Nộp bài" : "Tiếp theo";
  }

  function finishQuiz() {
    if (!quizSession) return;
    clearInterval(quizTimerInterval);

    const { member, modeLabel, questions, answers, seconds, immediate } = quizSession;
    const letters = ["A", "B", "C", "D"];
    let correct = 0;
    const wrongRulesSet = new Set();
    const wrongDetails = [];
    questions.forEach((q, idx) => {
      const chosen = answers[idx];
      const ok = chosen === q.correctIndex;
      if (ok) {
        correct += 1;
      } else {
        if (q.ruleId) wrongRulesSet.add(q.ruleId);
        wrongDetails.push({
          id: q.id,
          ruleId: q.ruleId || "TU13",
          question: q.question,
          chosenText: chosen !== null ? `${letters[chosen]}. ${q.mixedOptions[chosen]}` : "Chưa chọn",
          correctText: `${letters[q.correctIndex]}. ${q.mixedOptions[q.correctIndex]}`
        });
      }
      if (!immediate) recordAnswerProgress(q, ok);
    });
    const total = questions.length;
    const percent = Math.round((correct / total) * 100);
    const passed = percent >= 80;
    const duration = formatSeconds(seconds);
    const nowIso = new Date().toISOString();

    const profile = getActiveProfile();
    const attemptRecord = {
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: nowIso,
      member,
      className: profile.className || "",
      role: profile.role || "drive",
      modeLabel,
      correct,
      total,
      percent,
      duration,
      date: new Date().toLocaleDateString("vi-VN"),
      wrongRules: [...wrongRulesSet],
      wrongDetails
    };

    profile.history = [attemptRecord, ...(profile.history || [])].slice(0, 40);
    persistActiveProfile();
    renderQuizHistory();

    const hasSyncUrl = Boolean(window.FTCAdminSync?.getSyncUrl?.());

    document.getElementById("quizActivePanel").hidden = true;
    const resPanel = document.getElementById("quizResultPanel");
    resPanel.hidden = false;

    const wrongFirst = questions
      .map((q, idx) => ({ q, idx, chosen: answers[idx], ok: answers[idx] === q.correctIndex }))
      .sort((a, b) => Number(a.ok) - Number(b.ok));

    const wrongInThisRun = wrongFirst.filter((x) => !x.ok).length;

    resPanel.innerHTML = `
      <div class="result-banner ${passed ? "pass" : "fail"}">
        <div>
          <div style="font-size:0.78rem;font-weight:700;text-transform:uppercase;color:${passed ? "var(--green-ink)" : "var(--red-ink)"};">
            ${passed ? "Đạt chuẩn ra sân (≥ 80%)" : "Chưa đạt chuẩn (< 80%)"}
          </div>
          <h2 style="margin-top:4px;">${escapeHtml(member)} — ${escapeHtml(modeLabel)}</h2>
          <p id="quizCloudSyncStatus" style="margin-top:3px;font-size:0.86rem;color:var(--label-secondary);">
            ${hasSyncUrl ? "Đang gửi kết quả lên hệ thống Admin..." : "Đã tự động lưu vào hồ sơ"} · Thời gian ${duration}
          </p>
        </div>
        <div class="result-big-score">${correct}/${total} (${percent}%)</div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;">
        <button type="button" class="ios-primary-btn sm" id="retryQuizBtn">Làm bài mới</button>
        ${wrongInThisRun > 0 ? `<button type="button" class="ios-tint-btn sm" id="drillWrongNowBtn">Ôn ngay ${wrongQuestionSet.size} câu sai</button>` : ""}
        <button type="button" class="ios-secondary-btn sm" id="exportAfterQuizBtn">Tải file kết quả (.json)</button>
        <button type="button" class="ios-secondary-btn sm" onclick="window.print()">In phiếu điểm</button>
      </div>

      <h3 style="font-size:1rem;">Chi tiết từng câu (Câu sai ở trên)</h3>
      <div class="review-list">
        ${wrongFirst
          .map(({ q, idx, chosen, ok }) => {
            const ruleObj = findRuleById(q.ruleId);
            const hData = getQuizHintData(q);
            return `
              <div class="review-item ${ok ? "is-correct" : "is-wrong"}">
                <div style="display:flex;justify-content:space-between;gap:10px;">
                  <strong>Câu ${idx + 1}: ${escapeHtml(q.question)}</strong>
                  <span style="font-weight:700;white-space:nowrap;color:${ok ? "var(--green-ink)" : "var(--red-ink)"};">${ok ? "Đúng" : "Sai"}</span>
                </div>
                <p style="font-size:0.88rem;margin-top:6px;">
                  Bạn chọn: <strong>${chosen !== null ? letters[chosen] + ". " + escapeHtml(q.mixedOptions[chosen]) : "Chưa chọn"}</strong>
                  ${!ok ? `<br/>Đáp án đúng: <strong style="color:var(--green-ink);">${letters[q.correctIndex]}. ${escapeHtml(q.mixedOptions[q.correctIndex])}</strong>` : ""}
                </p>
                <p style="font-size:0.86rem;color:var(--label-secondary);margin-top:6px;">${escapeHtml(q.explanation)}</p>
                <div style="margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--label-tertiary);">${escapeHtml(q.refLabel)}</span>
                  ${hData.figureId ? `<button type="button" class="ios-secondary-btn sm" style="height:28px;font-size:0.76rem;gap:5px;" data-rev-fig="${hData.figureId}" data-rev-cite="${escapeHtml(hData.citation)}">${ICON_ZOOM_SVG} Hình · tr.${hData.figure.page}</button>` : ""}
                  ${ruleObj ? `<button type="button" class="ios-tint-btn sm" style="height:28px;font-size:0.76rem;" data-rev-orig="${q.ruleId}" data-rev-page="${hData.page}">PDF · tr.${hData.page}</button>` : ""}
                  <button type="button" class="ref-chip" data-jump-rule="${q.ruleId}">Luật ${q.ruleId}</button>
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
    document.getElementById("drillWrongNowBtn")?.addEventListener("click", () => {
      selectQuizMode("wrong");
      startQuiz();
    });
    document.getElementById("exportAfterQuizBtn")?.addEventListener("click", exportActiveProfileJson);

    // Gửi kết quả làm bài lên Google Sheets (nếu đã kết nối) và cập nhật trạng thái
    if (hasSyncUrl && profile.named && !isDefaultUnnamedProfile(profile)) {
      window.FTCAdminSync.submitQuizResult(profile, attemptRecord).then((syncRes) => {
        const statusEl = document.getElementById("quizCloudSyncStatus");
        if (!statusEl) return;
        if (syncRes?.synced) {
          statusEl.textContent = `✓ Đã lưu & gửi kết quả lên hệ thống Admin · Thời gian ${duration}`;
        } else if (syncRes?.queued) {
          statusEl.textContent = `Đã lưu trên máy (sẽ tự gửi lên Admin khi có mạng) · Thời gian ${duration}`;
        }
      });
    }
    resPanel.querySelectorAll("[data-jump-rule]").forEach((b) => {
      b.addEventListener("click", () => jumpToRule(b.dataset.jumpRule));
    });
    resPanel.querySelectorAll("[data-rev-orig]").forEach((b) => {
      b.addEventListener("click", () =>
        openOriginalDrawer({ page: Number(b.dataset.revPage), ruleId: b.dataset.revOrig, title: `Đối chiếu ${b.dataset.revOrig}` })
      );
    });
    resPanel.querySelectorAll("[data-rev-fig]").forEach((b) => {
      b.addEventListener("click", () => openFigureLightbox(b.dataset.revFig, b.dataset.revCite));
    });
  }

  function initQuizControls() {
    document.querySelectorAll("#quizModeCards .ios-mode-row").forEach((card) => {
      card.addEventListener("click", () => selectQuizMode(card.dataset.quizMode));
    });

    document.getElementById("startQuizBtn")?.addEventListener("click", () => startQuiz());
    document.getElementById("clearHistoryBtn")?.addEventListener("click", () => {
      getActiveProfile().history = [];
      persistActiveProfile();
      renderQuizHistory();
      showToast("Đã xóa lịch sử điểm");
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
  }

  // ==================== VIEW 5: FLASHCARDS, CHECKLISTS, AWARDS & SYLLABUS ====================
  function rebuildFlashPool() {
    if (flashCat === "all") {
      flashPool = [...window.FTC_FLASHCARDS];
    } else if (flashCat === "need_review") {
      flashPool = window.FTC_FLASHCARDS.filter((c) => !flashMasteredSet.has(c.id));
      if (flashPool.length === 0) {
        showToast("Đã thuộc hết 24/24 thẻ ghi nhớ");
        flashCat = "all";
        document.querySelectorAll("#flashcardCatFilter [data-fc-cat]").forEach((c) => {
          c.classList.toggle("is-active", c.dataset.fcCat === "all");
        });
        flashPool = [...window.FTC_FLASHCARDS];
      }
    } else {
      flashPool = window.FTC_FLASHCARDS.filter((c) => c.cat === flashCat);
    }
    flashIdx = 0;
    flashFlipped = false;
    renderFlashcard();
  }

  function renderFlashcard() {
    const card = flashPool[flashIdx];
    const el = document.getElementById("flashcardCard");
    if (!el || !card) return;
    const isMastered = flashMasteredSet.has(card.id);

    el.classList.toggle("is-flipped", flashFlipped);
    el.setAttribute("aria-pressed", String(flashFlipped));
    document.getElementById("flashcardCounter").textContent = `${flashIdx + 1} / ${flashPool.length} · Thuộc ${flashMasteredSet.size}/${window.FTC_FLASHCARDS.length}`;
    document.getElementById("flashcardSideLabel").textContent = flashFlipped
      ? `ĐÁP ÁN CHUẨN TU13 · ${card.ruleId} (TRANG ${card.page})`
      : `${isMastered ? "ĐÃ THUỘC · " : ""}CÂU HỎI ÔN TẬP`;
    document.getElementById("flashcardContent").textContent = flashFlipped ? card.back : card.front;
    document.getElementById("flashcardHint").textContent = flashFlipped
      ? "Chạm lần nữa để quay về câu hỏi"
      : "Chạm vào thẻ để lật xem đáp án";
  }

  function renderChecklists() {
    const meta = { prematch: "G303 · G304 · G305", inspection: "Section 3.3 & 12" };

    ["prematch", "inspection"].forEach((groupKey) => {
      const mount = document.getElementById(`${groupKey}ChecklistMount`);
      if (!mount) return;
      const items = window.FTC_TEACHING.checklists[groupKey];
      const doneCount = items.filter((i) => Boolean(checklistState[i.id])).length;
      const pct = Math.round((doneCount / items.length) * 100);

      const lbl = document.getElementById(`${groupKey}ProgressLabel`);
      const fill = document.getElementById(`${groupKey}ProgressFill`);
      if (lbl) lbl.textContent = `${meta[groupKey]} · ${doneCount}/${items.length}`;
      if (fill) fill.style.width = `${pct}%`;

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
          persistActiveProfile();
          renderChecklists();
        });
      });
    });
  }

  function renderAwardsGuide() {
    const mount = document.getElementById("awardsGuideMount");
    if (!mount) return;
    mount.innerHTML = window.FTC_AWARDS_GUIDE.map(
      (a) => `
      <div class="award-card">
        <div class="award-card-head">
          <div>
            <h3>${escapeHtml(a.name)}</h3>
            <div class="award-group-meta">${escapeHtml(a.group)}</div>
          </div>
          <span class="ios-tag ${a.portfolio ? "biobuzz" : "evergreen"}">${a.portfolio ? "Cần Portfolio" : "Tự chọn"}</span>
        </div>
        <ul class="award-req-list">
          ${a.required.map((req) => `<li>${escapeHtml(req)}</li>`).join("")}
        </ul>
        <div class="award-card-foot">
          <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--label-tertiary);">Mục 6.3 · tr.${a.page}</span>
          <button type="button" class="ios-text-btn" style="font-size:0.8rem;" data-award-orig-page="${a.page}" data-award-name="${escapeHtml(a.name)}">PDF tr.${a.page}</button>
        </div>
      </div>
    `
    ).join("");

    mount.querySelectorAll("[data-award-orig-page]").forEach((btn) => {
      btn.addEventListener("click", () =>
        openOriginalDrawer({ page: Number(btn.dataset.awardOrigPage), title: `Section 6.3 — ${btn.dataset.awardName}` })
      );
    });
  }

  function renderTeachingView() {
    const curMount = document.getElementById("curriculumMount");
    if (curMount) {
      curMount.innerHTML = window.FTC_TEACHING.curriculum
        .map(
          (s) => `
          <div class="session-card">
            <div class="session-head">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="session-pill">${escapeHtml(s.session)} · ${escapeHtml(s.duration)}</span>
                <h3 style="font-size:0.98rem;">${escapeHtml(s.title)}</h3>
              </div>
              <span class="mini-role-tag">${escapeHtml(s.audience)}</span>
            </div>
            <ul class="session-objectives">
              ${s.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}
            </ul>
            <div class="session-foot">
              <div class="ref-links">
                ${s.keyRules.map((r) => `<button type="button" class="ref-chip" data-jump-rule="${r}">${r}</button>`).join("")}
              </div>
              <button type="button" class="ios-tint-btn sm" data-start-topic-quiz="${s.suggestedQuizTopic}">Làm đề cuối buổi</button>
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

    document.querySelectorAll("#flashcardCatFilter [data-fc-cat]").forEach((chip) => {
      chip.addEventListener("click", () => {
        flashCat = chip.dataset.fcCat;
        document.querySelectorAll("#flashcardCatFilter [data-fc-cat]").forEach((c) => {
          c.classList.toggle("is-active", c.dataset.fcCat === flashCat);
        });
        rebuildFlashPool();
      });
    });

    document.getElementById("flashcardCard")?.addEventListener("click", () => {
      flashFlipped = !flashFlipped;
      renderFlashcard();
    });
    document.getElementById("prevFlashcardBtn")?.addEventListener("click", () => {
      flashIdx = (flashIdx - 1 + flashPool.length) % flashPool.length;
      flashFlipped = false;
      renderFlashcard();
    });
    document.getElementById("nextFlashcardBtn")?.addEventListener("click", () => {
      flashIdx = (flashIdx + 1) % flashPool.length;
      flashFlipped = false;
      renderFlashcard();
    });
    document.getElementById("shuffleFlashcardsBtn")?.addEventListener("click", () => {
      flashPool = shuffle(flashPool);
      flashIdx = 0;
      flashFlipped = false;
      renderFlashcard();
      showToast("Đã xáo trộn thẻ");
    });
    document.getElementById("markFcKnownBtn")?.addEventListener("click", () => {
      const card = flashPool[flashIdx];
      if (!card) return;
      flashMasteredSet.add(card.id);
      persistActiveProfile();
      updateProgressWidgets();
      showToast(`Đã lưu thuộc thẻ ${card.ruleId}`);
      if (flashCat === "need_review") {
        rebuildFlashPool();
      } else {
        flashIdx = (flashIdx + 1) % flashPool.length;
        flashFlipped = false;
        renderFlashcard();
      }
    });
    document.getElementById("markFcReviewBtn")?.addEventListener("click", () => {
      const card = flashPool[flashIdx];
      if (!card) return;
      flashMasteredSet.delete(card.id);
      persistActiveProfile();
      updateProgressWidgets();
      showToast(`Giữ ${card.ruleId} để ôn lại`);
      flashIdx = (flashIdx + 1) % flashPool.length;
      flashFlipped = false;
      renderFlashcard();
    });
    document.getElementById("openFlashcardOriginalBtn")?.addEventListener("click", () => {
      const card = flashPool[flashIdx];
      if (!card) return;
      openOriginalDrawer({ page: card.page, ruleId: card.ruleId, title: `Luật ${card.ruleId}` });
    });

    document.addEventListener("keydown", (e) => {
      if (currentView !== "teach" || drawerState.open || !document.getElementById("profileModal")?.hidden) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.code === "Space") {
        e.preventDefault();
        flashFlipped = !flashFlipped;
        renderFlashcard();
      } else if (e.code === "ArrowRight") {
        flashIdx = (flashIdx + 1) % flashPool.length;
        flashFlipped = false;
        renderFlashcard();
      } else if (e.code === "ArrowLeft") {
        flashIdx = (flashIdx - 1 + flashPool.length) % flashPool.length;
        flashFlipped = false;
        renderFlashcard();
      }
    });

    renderAwardsGuide();
    document.querySelectorAll("[data-reset-checklist]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.resetChecklist;
        window.FTC_TEACHING.checklists[key].forEach((i) => delete checklistState[i.id]);
        persistActiveProfile();
        renderChecklists();
        showToast("Đã đặt lại checklist");
      });
    });
  }

  // ==================== VIEW 2: FILE ĐỀ PDF + NGUYÊN VĂN + MỤC LỤC ====================
  function switchOrigViewMode(mode) {
    origViewMode = mode;
    document.querySelectorAll(".ios-seg-btn[data-orig-view-mode]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.origViewMode === mode);
    });
    const pdfWs = document.getElementById("originalPdfWorkspace");
    const textWs = document.getElementById("originalTextWorkspace");
    const idxWs = document.getElementById("originalIndexWorkspace");
    if (pdfWs) pdfWs.hidden = mode !== "pdf";
    if (textWs) textWs.hidden = mode !== "text";
    if (idxWs) idxWs.hidden = mode !== "index";

    if (mode === "pdf") {
      syncInlinePdfFrame(inlinePdfPage, false);
    }
  }

  function renderOriginalManualView() {
    const toc = document.getElementById("originalTocList");
    if (toc) {
      toc.innerHTML = ORIGINAL_SECTIONS.map(
        (s) => `
          <button type="button" class="ios-list-row${s.id === origSelectedSecId ? " is-active" : ""}" data-orig-sec="${s.id}">
            <span class="ios-row-title">${escapeHtml(s.secNum)} · ${escapeHtml(s.titleVi.split(",")[0])}</span>
            <span class="ios-row-count tabular">${s.pageStart}</span>
          </button>
        `
      ).join("");

      toc.querySelectorAll("[data-orig-sec]").forEach((btn) => {
        btn.addEventListener("click", () => {
          origSelectedSecId = btn.dataset.origSec;
          origSearchQuery = "";
          const sInp = document.getElementById("originalSearchInput");
          if (sInp) sInp.value = "";
          renderOriginalManualView();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    }

    const mount = document.getElementById("originalManualMount");
    if (!mount) return;
    const q = origSearchQuery.trim().toLowerCase();

    let sectionsToRender = [];
    if (q.length >= 2) {
      sectionsToRender = ORIGINAL_SECTIONS.filter((s) => {
        if (JSON.stringify(s).toLowerCase().includes(q)) return true;
        if (s.autoPopulateFromGroup) {
          return ALL_RULES.filter((r) => r.group === s.autoPopulateFromGroup).some((r) =>
            `${r.id} ${r.titleEn} ${r.verbatimEn} ${r.orangeBox || ""}`.toLowerCase().includes(q)
          );
        }
        if (s.autoPopulateGlossary) {
          return window.FTC_OVERVIEW.glossary.some((g) => `${g.term} ${g.def}`.toLowerCase().includes(q));
        }
        return false;
      });
    } else {
      const activeSec = ORIGINAL_SECTIONS.find((s) => s.id === origSelectedSecId) || ORIGINAL_SECTIONS[0];
      sectionsToRender = [activeSec];
    }

    if (sectionsToRender.length === 0) {
      mount.innerHTML = `<div class="ios-empty-state"><h3>Không tìm thấy "${escapeHtml(origSearchQuery)}"</h3><p>Thử từ khóa tiếng Anh như <code>NECTAR</code>, <code>damper</code>, <code>18 in.</code>, <code>Limelight</code>.</p></div>`;
      return;
    }

    mount.innerHTML = sectionsToRender
      .map((sec) => `<article class="orig-section-doc">${renderOriginalSectionHtml(sec, { searchQuery: origSearchQuery })}</article>`)
      .join("");

    mount.querySelectorAll("[data-orig-jump-vi]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToRule(btn.dataset.origJumpVi));
    });
    mount.querySelectorAll("[data-orig-open-pdf-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        inlinePdfPage = Number(btn.dataset.origOpenPdfPage || 1);
        switchOrigViewMode("pdf");
      });
    });
  }

  function renderOriginalIndexPane() {
    const ov = window.FTC_OVERVIEW;

    const pMount = document.getElementById("manualPrinciplesMount");
    if (pMount) {
      pMount.innerHTML = `
        <div class="principle-box">
          <h3>Nguồn thẩm quyền &amp; Đơn vị đo</h3>
          <p>${escapeHtml(ov.manual.englishAuthorityNote)}</p>
        </div>
        <div class="principle-box">
          <h3>Lịch cập nhật Team Updates</h3>
          <p>${escapeHtml(ov.manual.teamUpdatesNote)}</p>
        </div>
        <div class="principle-box">
          <h3>Hệ thống Hỏi–Đáp Q&amp;A</h3>
          <p>${escapeHtml(ov.manual.qaNote)}</p>
        </div>
      `;
    }

    const lMount = document.getElementById("officialLinksMount");
    if (lMount) {
      const allOfficialDocs = Object.values(window.FTC_OFFICIAL_DOCS || {});
      const cats = [
        { key: "all", label: `Tất cả (${allOfficialDocs.length})` },
        { key: "field", label: "Sân & CAD" },
        { key: "robot", label: "Robot & Điện" },
        { key: "code", label: "Lập trình & Wi-Fi" },
        { key: "inspect", label: "Kiểm định & An toàn" },
        { key: "awards", label: "Portfolio & BGK" },
        { key: "game", label: "Luật & Q&A" },
        { key: "event", label: "Giải đấu & Sự kiện" }
      ];
      let activeDocCat = "all";

      const paintDocs = () => {
        const filtered = activeDocCat === "all" ? allOfficialDocs : allOfficialDocs.filter((d) => d.cat === activeDocCat);
        lMount.innerHTML = `
          <div class="docs-filter-chips">
            ${cats
              .map(
                (c) => `<button type="button" class="docs-chip${c.key === activeDocCat ? " is-active" : ""}" data-doc-cat="${c.key}">${escapeHtml(c.label)}</button>`
              )
              .join("")}
          </div>
          <div class="official-docs-scroll">
            ${filtered
              .map(
                (d) => `
                <a class="res-doc-card compact" href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer">
                  <div class="res-doc-top">
                    <span class="res-doc-badge">${escapeHtml(d.badge)}</span>
                    <span class="res-doc-page">TU13 · tr.${d.sourcePage} ↗</span>
                  </div>
                  <strong class="res-doc-title">${escapeHtml(d.title)}</strong>
                  <span class="res-doc-desc">${escapeHtml(d.desc)}</span>
                </a>
              `
              )
              .join("")}
          </div>
        `;
        lMount.querySelectorAll("[data-doc-cat]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeDocCat = btn.dataset.docCat;
            paintDocs();
          });
        });
      };

      paintDocs();
    }

    const preTbl = document.getElementById("rulePrefixesTable");
    if (preTbl) {
      preTbl.innerHTML = `
        <thead>
          <tr><th>Mã</th><th>Chương</th><th>Nội dung</th><th>Trang</th></tr>
        </thead>
        <tbody class="tabular">
          ${ov.rulePrefixes
            .map(
              (p) => `<tr>
              <td><span class="rule-code-badge">${p.code}</span></td>
              <td><strong>${escapeHtml(p.section)}</strong></td>
              <td>${escapeHtml(p.vi)}</td>
              <td style="white-space:nowrap;">${escapeHtml(p.pages)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      `;
    }

    const idxTbl = document.getElementById("fullRuleIndexTable");
    if (idxTbl) {
      idxTbl.innerHTML = `
        <thead>
          <tr><th>Mã luật</th><th>Loại</th><th>Nội dung chính</th><th>PDF gốc</th><th>Link</th></tr>
        </thead>
        <tbody class="tabular">
          ${ALL_RULES.map(
            (r) => `<tr>
              <td><button type="button" class="ref-chip" data-jump-rule="${r.id}">${escapeHtml(r.id)}</button></td>
              <td>${r.evergreen ? `<span class="ios-tag evergreen">Evergreen</span>` : `<span class="ios-tag biobuzz">BIOBUZZ</span>`}</td>
              <td><strong>${escapeHtml(r.titleVi)}</strong></td>
              <td><button type="button" class="ios-text-btn" style="font-size:0.82rem;" data-idx-orig="${r.id}" data-idx-page="${r.page}">tr.${r.page}</button></td>
              <td><button type="button" class="ios-text-btn" style="font-size:0.82rem;" data-copy-link="${r.id}">Sao chép</button></td>
            </tr>`
          ).join("")}
        </tbody>
      `;

      idxTbl.querySelectorAll("[data-jump-rule]").forEach((b) => {
        b.addEventListener("click", () => jumpToRule(b.dataset.jumpRule));
      });
      idxTbl.querySelectorAll("[data-idx-orig]").forEach((b) => {
        b.addEventListener("click", () =>
          openOriginalDrawer({ page: Number(b.dataset.idxPage), ruleId: b.dataset.idxOrig, title: `Luật ${b.dataset.idxOrig}` })
        );
      });
      idxTbl.querySelectorAll("[data-copy-link]").forEach((b) => {
        b.addEventListener("click", () => copyRuleLink(b.dataset.copyLink));
      });
    }
  }

  function initOriginalManualControls() {
    document.querySelectorAll(".ios-seg-btn[data-orig-view-mode]").forEach((btn) => {
      btn.addEventListener("click", () => switchOrigViewMode(btn.dataset.origViewMode));
    });
    document.getElementById("inlineSwitchToTextBtn")?.addEventListener("click", () => switchOrigViewMode("text"));

    document.getElementById("originalSearchInput")?.addEventListener("input", (e) => {
      origSearchQuery = e.target.value;
      renderOriginalManualView();
    });

    const jumpByPageNum = () => {
      const val = Number(document.getElementById("originalPageJumpInput")?.value);
      if (!val || val < 1 || val > 175) {
        showToast("Nhập số trang từ 1 đến 175");
        return;
      }
      const idx = findOriginalSectionByPage(val);
      origSelectedSecId = ORIGINAL_SECTIONS[idx].id;
      origSearchQuery = "";
      const sInp = document.getElementById("originalSearchInput");
      if (sInp) sInp.value = "";
      renderOriginalManualView();
      showToast(`Đã mở ${ORIGINAL_SECTIONS[idx].secNum} (chứa tr.${val})`);
    };

    document.getElementById("originalPageJumpBtn")?.addEventListener("click", jumpByPageNum);
    document.getElementById("originalPageJumpInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") jumpByPageNum();
    });

    document.getElementById("inlinePdfPrevBtn")?.addEventListener("click", () => syncInlinePdfFrame(inlinePdfPage - 1, true));
    document.getElementById("inlinePdfNextBtn")?.addEventListener("click", () => syncInlinePdfFrame(inlinePdfPage + 1, true));
    document.getElementById("inlinePdfPageInput")?.addEventListener("change", (e) => syncInlinePdfFrame(Number(e.target.value), true));

    document.getElementById("bookmarkPdfPageBtn")?.addEventListener("click", () => {
      if (!pdfBookmarks.includes(inlinePdfPage)) {
        pdfBookmarks.push(inlinePdfPage);
        persistActiveProfile();
        renderPdfBookmarks();
        showToast(`Đã lưu dấu trang ${inlinePdfPage}`);
      } else {
        showToast(`Trang ${inlinePdfPage} đã có trong danh sách lưu`);
      }
    });

    renderPdfChapterBar();
    renderOriginalManualView();
    renderOriginalIndexPane();
  }

  // ==================== BACK TO TOP ====================
  function initBackToTop() {
    const btn = document.getElementById("backToTopBtn");
    if (!btn) return;
    window.addEventListener(
      "scroll",
      () => {
        btn.hidden = window.scrollY < 420;
      },
      { passive: true }
    );
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ==================== BOOTSTRAP ====================
  function init() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.view === "rules" && currentView === "rules" && activeModuleId) {
          closeLessonToHome();
          return;
        }
        switchView(btn.dataset.view);
      });
    });
    document.getElementById("brandHome")?.addEventListener("click", (e) => {
      e.preventDefault();
      activeModuleId = null;
      switchView("discover");
    });

    document.getElementById("discoverStartLearnBtn")?.addEventListener("click", () => {
      activeModuleId = null;
      switchView("rules");
      renderRules();
    });
    document.getElementById("discoverStartQuizBtn")?.addEventListener("click", () => {
      switchView("quiz");
    });

    const qBadge = document.getElementById("navQuizCount");
    if (qBadge) qBadge.textContent = String(window.FTC_QUIZ_BANK.length);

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

    document.querySelectorAll("#roleFilterRow .role-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.role = btn.dataset.role;
        document.querySelectorAll("#roleFilterRow .role-pill").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.role === filters.role);
        });
        renderRules();
      });
    });

    document.getElementById("backToModulesBtn")?.addEventListener("click", closeLessonToHome);
    document.querySelectorAll("[data-lesson-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lessonSubFilter = btn.dataset.lessonFilter;
        document.querySelectorAll("[data-lesson-filter]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.lessonFilter === lessonSubFilter);
        });
        renderFocusedLesson();
      });
    });
    document.getElementById("lessonPracticeQuizBtn")?.addEventListener("click", () => {
      const mod = LEARNING_MODULES.find((m) => m.id === activeModuleId);
      switchView("quiz");
      if (mod) startQuiz(mod.quizTopic);
    });

    // Keyboard navigation ← / → inside Focused Lesson Reader
    document.addEventListener("keydown", (e) => {
      if (
        currentView !== "rules" ||
        !activeModuleId ||
        drawerState.open ||
        !document.getElementById("profileModal")?.hidden ||
        !document.getElementById("welcomeGateModal")?.hidden ||
        !document.getElementById("figureLightboxModal")?.hidden
      ) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.key === "ArrowRight") document.getElementById("readerNextRuleBtn")?.click();
      else if (e.key === "ArrowLeft") document.getElementById("readerPrevRuleBtn")?.click();
    });

    initTextScale();
    initProfileModal();
    initWelcomeGate();
    initDrawer();
    initFigureLightbox();

    document.getElementById("quizSwitchStudentBtn")?.addEventListener("click", () => {
      openWelcomeGate(false, "student");
    });

    window.FTCAppBridge = {
      getAllProfiles: () => Object.values(profileStore.profiles),
      getTotalRulesCount: () => ALL_RULES.length,
      showToast,
      jumpToRule,
      openAdminLoginGate: () => openWelcomeGate(false, "admin"),
      deleteLocalStudentByKey: (key) => {
        Object.keys(profileStore.profiles).forEach((pid) => {
          const p = profileStore.profiles[pid];
          if (normalizeStudentName(p.name) === key) {
            delete profileStore.profiles[pid];
          }
        });
        if (!Object.keys(profileStore.profiles).length) {
          const defId = "stu-default";
          profileStore.profiles[defId] = makeEmptyProfile(defId, "Học sinh 1", "drive", false);
          profileStore.activeId = defId;
        } else if (!profileStore.profiles[profileStore.activeId]) {
          profileStore.activeId = Object.keys(profileStore.profiles)[0];
        }
        saveJson(STORE_KEY, profileStore);
        hydrateStateFromActiveProfile();
      },
      onAdminLoggedOut: () => {
        updateProfileChrome();
        if (currentView === "admin") switchView("discover");
        if (isGateRequired()) openWelcomeGate(false, "student");
        showToast("Đã đăng xuất tài khoản Admin");
      }
    };

    window.FTCAdminSync?.init?.();

    window.FTC_VENUE_3D?.init({
      onJumpRule: (code) => jumpToRule(code),
      onSwitchView: (v) => switchView(v),
      onOpenPdf: (page, title) => openOriginalDrawer({ page, title }),
      onZoomFigure: (figId, cite) => openFigureLightbox(figId, cite),
      onStartTopicQuiz: (topic) => {
        switchView("quiz");
        startQuiz(topic);
      },
      onStartRoleTrack: (role) => {
        filters.role = role || "all";
        document.querySelectorAll("#roleFilterRow .role-pill").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.role === filters.role);
        });
        activeModuleId = null;
        switchView("rules");
        renderRules();
        showToast(`Đã lọc lộ trình cho vai trò ${ROLE_LABELS[filters.role] || "Tất cả đội"}`);
      }
    });

    window.FTC_FIELD_UI.init(jumpToRule, (page, title) => openOriginalDrawer({ page, title }));
    renderFieldReferenceTables();
    initQuizControls();
    renderTeachingView();
    initOriginalManualControls();
    initBackToTop();

    // Hydrate active student profile data BEFORE loading PDF so lastPdfPage & bookmarks restore cleanly
    hydrateStateFromActiveProfile();
    initPdfSupport();

    handleUrlHash();
    window.addEventListener("hashchange", handleUrlHash);

    // Bắt buộc điền tên học sinh (hoặc đăng nhập Admin) trước khi sử dụng trang web
    if (isGateRequired() && document.getElementById("welcomeGateModal")?.hidden) {
      openWelcomeGate(false, "student");
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
