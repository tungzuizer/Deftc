// ============================================================================
// FTC BIOBUZZ™ 2026–2027 (TU13) — ADMIN AUTH, GOOGLE SHEETS SYNC & DASHBOARD
// ============================================================================

(function () {
  const SYNC_URL_KEY = "ftc_biobuzz_sync_url_v1";
  const SYNC_QUEUE_KEY = "ftc_biobuzz_sync_queue_v1";
  const ADMIN_AUTH_KEY = "ftc_biobuzz_admin_auth_v1";
  const ADMIN_SESSION_KEY = "ftc_biobuzz_admin_session_v1";

  const ROLE_LABELS = {
    drive: "Drive Team",
    build: "Cơ khí & Điện",
    code: "Lập trình & Vision",
    event: "Sự kiện & Portfolio"
  };

  // ==================== PURE-JS SHA-256 (WORKS ON HTTPS, HTTP & FILE://) ====================
  function sha256Hex(ascii) {
    const str = unescape(encodeURIComponent(String(ascii || "")));
    const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    let result = "";
    const words = [];
    const asciiBitLength = str.length * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};

    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }

    let padded = str + "\x80";
    while ((padded.length % 64) - 56) padded += "\x00";
    for (let i = 0; i < padded.length; i++) {
      const j = padded.charCodeAt(i);
      if (j >> 8) return "";
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;

    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = hash[0];
        const e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }

    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeCsvCell(val) {
    let s = String(val ?? "");
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return `"${s.replace(/"/g, '""')}"`;
  }

  function normName(name) {
    return String(name || "").trim().replace(/\s+/g, " ").toLowerCase();
  }

  function formatDateTime(iso) {
    if (!iso) return "—";
    try {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return String(iso);
      return d.toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return String(iso);
    }
  }

  function loadJson(storage, key, fallback) {
    try {
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(storage, key, val) {
    try {
      storage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage quota errors
    }
  }

  // ==================== SYNC URL & TEAM INVITE LINK ====================
  function isValidAppsScriptUrl(url) {
    const s = String(url || "").trim();
    return /^https:\/\/script\.google\.com\/(a\/macros\/[^/]+\/)?macros\/s\/[A-Za-z0-9_-]+\/exec(\?.*)?$/i.test(s);
  }

  function getSyncUrl() {
    try {
      const saved = localStorage.getItem(SYNC_URL_KEY);
      if (saved && isValidAppsScriptUrl(saved)) return saved.trim();
    } catch {}
    const cfgUrl = String(window.FTC_SYNC_CONFIG?.defaultSyncUrl || "").trim();
    if (cfgUrl && isValidAppsScriptUrl(cfgUrl)) return cfgUrl;
    return "";
  }

  function setSyncUrl(url) {
    const clean = String(url || "").trim();
    try {
      if (!clean) localStorage.removeItem(SYNC_URL_KEY);
      else localStorage.setItem(SYNC_URL_KEY, clean);
    } catch {}
  }

  function captureSyncFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const rawSync = params.get("sync");
      if (rawSync && isValidAppsScriptUrl(rawSync)) {
        setSyncUrl(rawSync.trim());
        params.delete("sync");
        const nextSearch = params.toString();
        const nextUrl =
          window.location.pathname +
          (nextSearch ? `?${nextSearch}` : "") +
          (window.location.hash || "");
        window.history.replaceState(null, "", nextUrl);
        return true;
      }
    } catch {}
    return false;
  }

  function buildStudentInviteLink() {
    const syncUrl = getSyncUrl();
    const base = `${window.location.origin}${window.location.pathname}`;
    if (!syncUrl) return base;
    return `${base}?sync=${encodeURIComponent(syncUrl)}`;
  }

  // ==================== ADMIN AUTHENTICATION ====================
  function getLocalAdminCreds() {
    const stored = loadJson(localStorage, ADMIN_AUTH_KEY, null);
    const defaultUser = String(window.FTC_SYNC_CONFIG?.defaultAdminUser || "admin").trim().toLowerCase();
    const defaultHash = String(
      window.FTC_SYNC_CONFIG?.defaultAdminPassHash ||
        "b45f0cead5595a80bc06523df122d43a0ec6f8e295ee0a91f841d5bc81c5a5b0"
    )
      .trim()
      .toLowerCase();
    return {
      user: String(stored?.user || defaultUser).trim().toLowerCase(),
      passHash: String(stored?.passHash || defaultHash).trim().toLowerCase()
    };
  }

  function getAdminSession() {
    return loadJson(sessionStorage, ADMIN_SESSION_KEY, null);
  }

  function isAdminLoggedIn() {
    const s = getAdminSession();
    return Boolean(s && s.user && s.passHash);
  }

  async function postGas(payload, overrideUrl = "") {
    const url = overrideUrl || getSyncUrl();
    if (!url) throw new Error("Chưa cấu hình đường dẫn Google Sheets.");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);
    try {
      // Dùng text/plain;charset=utf-8 để là CORS Simple Request (không bị preflight OPTIONS với Google Apps Script)
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        redirect: "follow",
        signal: controller.signal
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  async function loginAdmin(username, password) {
    const cleanUser = String(username || "").trim().toLowerCase();
    const cleanPass = String(password || "");
    if (!cleanUser || !cleanPass) {
      return { ok: false, error: "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu Admin." };
    }
    const passHash = sha256Hex(cleanPass);
    const localCreds = getLocalAdminCreds();
    const syncUrl = getSyncUrl();

    // Nếu đã kết nối Google Sheets, ưu tiên xác thực qua Apps Script (đồng bộ mật khẩu giữa các máy)
    if (syncUrl) {
      try {
        const remote = await postGas({
          action: "admin_login",
          adminUser: cleanUser,
          adminPassHash: passHash
        });
        if (remote && remote.ok) {
          saveJson(localStorage, ADMIN_AUTH_KEY, { user: cleanUser, passHash });
          saveJson(sessionStorage, ADMIN_SESSION_KEY, {
            user: cleanUser,
            passHash,
            loggedInAt: new Date().toISOString()
          });
          return { ok: true, mode: "cloud" };
        }
        return { ok: false, error: remote?.error || "Sai tên đăng nhập hoặc mật khẩu Admin." };
      } catch {
        // Khi mất mạng hoặc URL chưa phản hồi, rơi về xác thực cục bộ
      }
    }

    if (cleanUser === localCreds.user && passHash === localCreds.passHash) {
      saveJson(sessionStorage, ADMIN_SESSION_KEY, {
        user: cleanUser,
        passHash,
        loggedInAt: new Date().toISOString()
      });
      return { ok: true, mode: "local" };
    }
    return { ok: false, error: "Sai tên đăng nhập hoặc mật khẩu Admin." };
  }

  function logoutAdmin() {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {}
    adminState.cloudLoaded = false;
    adminState.cloudStudents = [];
    adminState.cloudAttempts = [];
    adminState.cloudError = "";
  }

  async function changeAdminPassword(currentPassword, newPassword) {
    const session = getAdminSession();
    const localCreds = getLocalAdminCreds();
    const user = session?.user || localCreds.user;
    const curHash = sha256Hex(currentPassword);
    const nextHash = sha256Hex(newPassword);

    if (String(newPassword || "").length < 6) {
      return { ok: false, error: "Mật khẩu mới cần ít nhất 6 ký tự." };
    }

    const syncUrl = getSyncUrl();
    if (syncUrl) {
      try {
        const res = await postGas({
          action: "admin_change_password",
          adminUser: user,
          currentPassHash: curHash,
          newPassHash: nextHash
        });
        if (!res || !res.ok) {
          return { ok: false, error: res?.error || "Không thể đổi mật khẩu trên Google Sheets." };
        }
      } catch (err) {
        return { ok: false, error: `Lỗi kết nối Google Sheets: ${err.message}` };
      }
    } else if (curHash !== localCreds.passHash) {
      return { ok: false, error: "Mật khẩu hiện tại không đúng." };
    }

    saveJson(localStorage, ADMIN_AUTH_KEY, { user, passHash: nextHash });
    saveJson(sessionStorage, ADMIN_SESSION_KEY, {
      user,
      passHash: nextHash,
      loggedInAt: session?.loggedInAt || new Date().toISOString()
    });
    return {
      ok: true,
      syncedCloud: Boolean(syncUrl),
      message: syncUrl
        ? "Đã đổi mật khẩu Admin trên cả máy này và Google Sheets!"
        : "Đã đổi mật khẩu Admin trên máy này!"
    };
  }

  // ==================== STUDENT PROGRESS & QUIZ CLOUD SYNC ====================
  function buildStudentPayload(profile) {
    const bridge = window.FTCAppBridge;
    const totalRules = bridge?.getTotalRulesCount?.() || 94;
    const totalQuizBank = (window.FTC_QUIZ_BANK || []).length || 70;
    const hist = Array.isArray(profile.history) ? profile.history : [];
    const bestScore = hist.reduce((mx, h) => Math.max(mx, Number(h.percent) || 0), -1);
    const lastScore = hist.length > 0 ? Number(hist[0].percent) || 0 : -1;
    return {
      name: profile.name,
      className: profile.className || "",
      role: profile.role || "drive",
      masteredCount: (profile.mastered || []).length,
      totalRules,
      correctQsCount: (profile.correctQs || []).length,
      totalQuizBank,
      attemptsCount: hist.length,
      bestScore,
      lastScore,
      wrongQs: (profile.wrongQs || []).slice(0, 80),
      flashCount: (profile.flashMastered || []).length,
      bookmarksCount: (profile.bookmarks || []).length,
      updatedAt: profile.updatedAt || new Date().toISOString()
    };
  }

  function enqueuePendingPayload(payload) {
    const q = loadJson(localStorage, SYNC_QUEUE_KEY, []);
    q.push({ payload, queuedAt: new Date().toISOString() });
    saveJson(localStorage, SYNC_QUEUE_KEY, q.slice(-50));
  }

  let flushInProgress = false;
  async function flushPendingQueue() {
    const syncUrl = getSyncUrl();
    if (!syncUrl || flushInProgress) return { flushed: 0, remaining: 0 };
    const queue = loadJson(localStorage, SYNC_QUEUE_KEY, []);
    if (!queue.length) return { flushed: 0, remaining: 0 };
    flushInProgress = true;
    const remaining = [];
    let flushed = 0;
    try {
      for (const item of queue) {
        try {
          const res = await postGas(item.payload, syncUrl);
          if (res && res.ok) flushed += 1;
          else remaining.push(item);
        } catch {
          remaining.push(item);
        }
      }
      saveJson(localStorage, SYNC_QUEUE_KEY, remaining);
    } finally {
      flushInProgress = false;
    }
    return { flushed, remaining: remaining.length };
  }

  let studentSyncTimer = null;
  function syncStudentProfile(profile, immediate = false) {
    if (!profile || !profile.named || !getSyncUrl()) return;
    const sendNow = async () => {
      const payload = {
        action: "sync_student",
        student: buildStudentPayload(profile)
      };
      try {
        await postGas(payload);
      } catch {
        // Chỉ xếp hàng nếu chưa có yêu cầu sync_student cùng học sinh trong hàng đợi
        const q = loadJson(localStorage, SYNC_QUEUE_KEY, []);
        const filtered = q.filter(
          (item) => !(item.payload?.action === "sync_student" && normName(item.payload?.student?.name) === normName(profile.name))
        );
        filtered.push({ payload, queuedAt: new Date().toISOString() });
        saveJson(localStorage, SYNC_QUEUE_KEY, filtered.slice(-50));
      }
    };

    clearTimeout(studentSyncTimer);
    if (immediate) sendNow();
    else studentSyncTimer = setTimeout(sendNow, 2500);
  }

  async function submitQuizResult(profile, attempt) {
    const syncUrl = getSyncUrl();
    if (!syncUrl || !profile) {
      return { synced: false, queued: false, configured: false };
    }
    const payload = {
      action: "submit_quiz",
      student: buildStudentPayload(profile),
      attempt
    };
    try {
      const res = await postGas(payload, syncUrl);
      if (res && res.ok) {
        flushPendingQueue();
        return { synced: true, queued: false, configured: true };
      }
      enqueuePendingPayload(payload);
      return { synced: false, queued: true, configured: true, error: res?.error || "Lỗi máy chủ" };
    } catch (err) {
      enqueuePendingPayload(payload);
      return { synced: false, queued: true, configured: true, error: err.message };
    }
  }

  async function testSyncConnection(url) {
    if (!isValidAppsScriptUrl(url)) {
      return {
        ok: false,
        error: "URL chưa đúng định dạng Google Apps Script (phải có dạng https://script.google.com/macros/s/.../exec)."
      };
    }
    try {
      const res = await postGas({ action: "ping" }, url.trim());
      if (res && res.ok && res.service === "FTC_BIOBUZZ_SYNC") {
        return { ok: true, spreadsheetName: res.spreadsheetName || "Google Sheets" };
      }
      return { ok: false, error: res?.error || "Web App phản hồi nhưng không phải script FTC BIOBUZZ." };
    } catch (err) {
      return {
        ok: false,
        error: `Không kết nối được (${err.message}). Hãy kiểm tra bạn đã chọn quyền truy cập "Bất kỳ ai (Anyone)" khi Deploy Web App chưa.`
      };
    }
  }

  // ==================== ADMIN DASHBOARD STATE & DATA MERGE ====================
  const adminState = {
    tab: "students", // "students" | "attempts" | "settings"
    search: "",
    roleFilter: "all",
    statusFilter: "all", // "all" | "pass" | "fail" | "none"
    sortBy: "best", // "best" | "recent" | "name" | "learn"
    loadingCloud: false,
    cloudLoaded: false,
    cloudError: "",
    cloudFetchedAt: "",
    spreadsheetName: "",
    cloudStudents: [],
    cloudAttempts: [],
    selectedStudentKey: null
  };

  async function fetchAdminCloudData(showToastFeedback = false) {
    const syncUrl = getSyncUrl();
    const session = getAdminSession();
    if (!syncUrl || !session) return false;

    adminState.loadingCloud = true;
    adminState.cloudError = "";
    renderAdminDashboard();

    try {
      const res = await postGas({
        action: "admin_fetch",
        adminUser: session.user,
        adminPassHash: session.passHash
      });
      if (res && res.ok) {
        adminState.cloudLoaded = true;
        adminState.cloudStudents = Array.isArray(res.students) ? res.students : [];
        adminState.cloudAttempts = Array.isArray(res.attempts) ? res.attempts : [];
        adminState.cloudFetchedAt = res.fetchedAt || new Date().toISOString();
        adminState.spreadsheetName = res.spreadsheetName || "Google Sheets";
        adminState.cloudError = "";
        if (showToastFeedback) {
          window.FTCAppBridge?.showToast?.(
            `Đã tải ${adminState.cloudStudents.length} học sinh & ${adminState.cloudAttempts.length} lượt làm bài từ Google Sheets`
          );
        }
        return true;
      }
      adminState.cloudError = res?.error || "Không thể đọc dữ liệu từ Google Sheets.";
      if (showToastFeedback) window.FTCAppBridge?.showToast?.(adminState.cloudError);
      return false;
    } catch (err) {
      adminState.cloudError = `Không kết nối được Google Sheets (${err.message}). Đang hiển thị dữ liệu cục bộ.`;
      if (showToastFeedback) window.FTCAppBridge?.showToast?.("Không kết nối được Google Sheets — đang xem dữ liệu cục bộ");
      return false;
    } finally {
      adminState.loadingCloud = false;
      renderAdminDashboard();
    }
  }

  function getMergedDataset() {
    const bridge = window.FTCAppBridge;
    const totalRules = bridge?.getTotalRulesCount?.() || 94;
    const totalQuizBank = (window.FTC_QUIZ_BANK || []).length || 70;
    const localProfiles = bridge?.getAllProfiles?.() || [];

    const studentMap = new Map();
    const attemptMap = new Map();

    // 1. Nạp dữ liệu Cloud trước
    adminState.cloudStudents.forEach((cs) => {
      const k = normName(cs.key || cs.name);
      if (!k) return;
      studentMap.set(k, {
        key: k,
        name: cs.name,
        className: cs.className || "",
        role: cs.role || "drive",
        masteredCount: Number(cs.masteredCount) || 0,
        totalRules: Number(cs.totalRules) || totalRules,
        learnPct: Number(cs.learnPct) || Math.round(((Number(cs.masteredCount) || 0) / totalRules) * 100),
        correctQsCount: Number(cs.correctQsCount) || 0,
        totalQuizBank: Number(cs.totalQuizBank) || totalQuizBank,
        attemptsCount: Number(cs.attemptsCount) || 0,
        bestScore: typeof cs.bestScore === "number" ? cs.bestScore : -1,
        lastScore: typeof cs.lastScore === "number" ? cs.lastScore : -1,
        updatedAt: cs.updatedAt || "",
        wrongQs: Array.isArray(cs.wrongQs) ? cs.wrongQs : [],
        source: "cloud",
        localProfileId: null
      });
    });

    adminState.cloudAttempts.forEach((ca, idx) => {
      const id = ca.id || `cloud-att-${idx}-${normName(ca.member)}-${ca.timestamp}`;
      attemptMap.set(id, {
        ...ca,
        id,
        studentKey: normName(ca.studentKey || ca.member),
        passed: Number(ca.percent) >= 80,
        wrongRules: Array.isArray(ca.wrongRules) ? ca.wrongRules : [],
        wrongDetails: Array.isArray(ca.wrongDetails) ? ca.wrongDetails : [],
        source: "cloud"
      });
    });

    // 2. Gộp thêm dữ liệu cục bộ (những bạn làm trên máy này hoặc mới nhập từ file .json)
    localProfiles.forEach((p) => {
      if (!p || !p.named || normName(p.name) === "học sinh 1") return;
      const k = normName(p.name);
      if (!k) return;

      const hist = Array.isArray(p.history) ? p.history : [];
      hist.forEach((h, idx) => {
        const aid = h.id || `local-${p.id}-${idx}-${h.date || ""}-${h.correct}-${h.total}`;
        if (!attemptMap.has(aid)) {
          attemptMap.set(aid, {
            id: aid,
            timestamp: h.timestamp || p.updatedAt || "",
            dateLabel: h.date || "",
            studentKey: k,
            member: h.member || p.name,
            className: h.className || p.className || "",
            role: h.role || p.role || "drive",
            modeLabel: h.modeLabel || "Kiểm tra",
            correct: Number(h.correct) || 0,
            total: Number(h.total) || 0,
            percent: Number(h.percent) || 0,
            passed: Number(h.percent) >= 80,
            duration: h.duration || "—",
            wrongRules: Array.isArray(h.wrongRules) ? h.wrongRules : [],
            wrongDetails: Array.isArray(h.wrongDetails) ? h.wrongDetails : [],
            source: "local"
          });
        }
      });

      const localMastered = (p.mastered || []).length;
      const localCorrect = (p.correctQs || []).length;
      const localBest = hist.reduce((mx, h) => Math.max(mx, Number(h.percent) || 0), -1);
      const localLast = hist.length > 0 ? Number(hist[0].percent) || 0 : -1;

      const existing = studentMap.get(k);
      if (existing) {
        existing.localProfileId = p.id;
        existing.source = "both";
        if (!existing.className && p.className) existing.className = p.className;
        if (localMastered > existing.masteredCount) {
          existing.masteredCount = localMastered;
          existing.learnPct = Math.round((localMastered / totalRules) * 100);
        }
        if (localCorrect > existing.correctQsCount) existing.correctQsCount = localCorrect;
        if (localBest > existing.bestScore) existing.bestScore = localBest;
        if (String(p.updatedAt || "") > String(existing.updatedAt || "")) {
          existing.updatedAt = p.updatedAt;
          if (localLast >= 0) existing.lastScore = localLast;
        }
        const mergedWrong = new Set([...(existing.wrongQs || []), ...(p.wrongQs || [])]);
        existing.wrongQs = [...mergedWrong];
      } else {
        studentMap.set(k, {
          key: k,
          name: p.name,
          className: p.className || "",
          role: p.role || "drive",
          masteredCount: localMastered,
          totalRules,
          learnPct: Math.round((localMastered / totalRules) * 100),
          correctQsCount: localCorrect,
          totalQuizBank,
          attemptsCount: hist.length,
          bestScore: localBest,
          lastScore: localLast,
          updatedAt: p.updatedAt || p.createdAt || "",
          wrongQs: [...(p.wrongQs || [])],
          source: "local",
          localProfileId: p.id
        });
      }
    });

    // 3. Đồng bộ lại số lượt thi & điểm cao nhất từ tổng hợp attempts
    const attempts = [...attemptMap.values()].sort((a, b) =>
      String(b.timestamp || "").localeCompare(String(a.timestamp || ""))
    );

    const attemptsByStudent = new Map();
    attempts.forEach((a) => {
      const k = a.studentKey;
      if (!attemptsByStudent.has(k)) attemptsByStudent.set(k, []);
      attemptsByStudent.get(k).push(a);
    });

    studentMap.forEach((st, k) => {
      const stAtts = attemptsByStudent.get(k) || [];
      st.attempts = stAtts;
      st.attemptsCount = Math.max(st.attemptsCount, stAtts.length);
      if (stAtts.length > 0) {
        const bestFromAtt = stAtts.reduce((mx, a) => Math.max(mx, Number(a.percent) || 0), -1);
        st.bestScore = Math.max(st.bestScore, bestFromAtt);
        st.lastScore = Number(stAtts[0].percent) || 0;
        if (String(stAtts[0].timestamp || "") > String(st.updatedAt || "")) {
          st.updatedAt = stAtts[0].timestamp;
        }
      }
    });

    const students = [...studentMap.values()];
    return { students, attempts, studentMap, attemptsByStudent };
  }

  function computeTopMissedRules(attempts) {
    const counts = new Map();
    attempts.forEach((a) => {
      const seenInAttempt = new Set();
      (a.wrongRules || []).forEach((code) => {
        const c = String(code || "").trim().toUpperCase();
        if (!c || seenInAttempt.has(c)) return;
        seenInAttempt.add(c);
        counts.set(c, (counts.get(c) || 0) + 1);
      });
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([ruleId, count]) => ({ ruleId, count }));
  }

  // ==================== EXPORTS (CSV / JSON) ====================
  function downloadBlob(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportAdminStudentsCsv() {
    const { students } = getMergedDataset();
    const rows = [
      [
        "Ho ten",
        "Lop / Nhom",
        "Vai tro",
        "Luat da thuoc",
        "Tong luat",
        "% Thuoc luat",
        "Cau dung",
        "So luot lam bai",
        "Diem cao nhat (%)",
        "Diem gan nhat (%)",
        "Trang thai",
        "Nguon du lieu",
        "Cap nhat"
      ]
    ];
    students.forEach((s) => {
      const stLabel = s.bestScore >= 80 ? "Dat chuan" : s.bestScore >= 0 ? "Can on them" : "Chua thi";
      rows.push([
        s.name,
        s.className || "",
        ROLE_LABELS[s.role] || s.role,
        s.masteredCount,
        s.totalRules,
        `${s.learnPct}%`,
        s.correctQsCount,
        s.attemptsCount,
        s.bestScore >= 0 ? `${s.bestScore}%` : "Chua thi",
        s.lastScore >= 0 ? `${s.lastScore}%` : "—",
        stLabel,
        s.source === "cloud" ? "Google Sheets" : s.source === "both" ? "Cloud + May nay" : "May nay",
        formatDateTime(s.updatedAt)
      ]);
    });
    const csv = "\uFEFF" + rows.map((r) => r.map(safeCsvCell).join(",")).join("\r\n");
    downloadBlob("FTC_BIOBUZZ_Admin_BangHocSinh.csv", csv, "text/csv;charset=utf-8");
    window.FTCAppBridge?.showToast?.(`Đã xuất bảng tổng hợp ${students.length} học sinh (.csv)`);
  }

  function exportAdminAttemptsCsv() {
    const { attempts } = getMergedDataset();
    const rows = [
      ["Thoi gian", "Ho ten", "Lop / Nhom", "Vai tro", "Bai kiem tra", "Dung", "Tong cau", "Diem (%)", "Ket qua", "Thoi luong", "Cac luat lam sai", "Nguon"]
    ];
    attempts.forEach((a) => {
      rows.push([
        formatDateTime(a.timestamp) || a.dateLabel || "",
        a.member,
        a.className || "",
        ROLE_LABELS[a.role] || a.role,
        a.modeLabel,
        a.correct,
        a.total,
        `${a.percent}%`,
        a.passed ? "Dat" : "Chua dat",
        a.duration,
        (a.wrongRules || []).join("; "),
        a.source === "cloud" ? "Google Sheets" : "May nay"
      ]);
    });
    const csv = "\uFEFF" + rows.map((r) => r.map(safeCsvCell).join(",")).join("\r\n");
    downloadBlob("FTC_BIOBUZZ_Admin_LichSuNopBai.csv", csv, "text/csv;charset=utf-8");
    window.FTCAppBridge?.showToast?.(`Đã xuất lịch sử ${attempts.length} lượt làm bài (.csv)`);
  }

  // ==================== STUDENT DETAIL MODAL ====================
  function openStudentDetailModal(studentKey) {
    const { studentMap } = getMergedDataset();
    const st = studentMap.get(studentKey);
    const backdrop = document.getElementById("adminStudentModalBackdrop");
    const modal = document.getElementById("adminStudentModal");
    const body = document.getElementById("adminStudentModalBody");
    const titleEl = document.getElementById("adminStudentModalTitle");
    if (!st || !backdrop || !modal || !body) return;

    adminState.selectedStudentKey = studentKey;
    if (titleEl) {
      titleEl.textContent = st.className ? `${st.name} · ${st.className}` : st.name;
    }

    const attempts = st.attempts || [];
    const statusBadge =
      st.bestScore >= 80
        ? `<span class="ios-tag evergreen">Đạt chuẩn (≥ 80%)</span>`
        : st.bestScore >= 0
          ? `<span class="ios-tag critical">Cần ôn thêm (&lt; 80%)</span>`
          : `<span class="ios-tag">Chưa làm bài kiểm tra</span>`;

    body.innerHTML = `
      <div class="adm-stu-summary">
        <div class="adm-stu-badges">
          <span class="mini-role-tag">${escapeHtml(ROLE_LABELS[st.role] || st.role)}</span>
          ${st.className ? `<span class="mini-role-tag">Lớp/Nhóm: ${escapeHtml(st.className)}</span>` : ""}
          ${statusBadge}
          <span class="adm-source-pill ${st.source === "local" ? "local" : "cloud"}">
            ${st.source === "local" ? "Lưu trên máy này" : st.source === "both" ? "Cloud + Máy này" : "Google Sheets"}
          </span>
        </div>
        <div class="profile-stats-grid" style="margin-top:14px;margin-bottom:0;">
          <div class="profile-stat-box">
            <span class="pstat-val tabular">${st.masteredCount}/${st.totalRules}</span>
            <span class="pstat-lbl">Luật đã thuộc (${st.learnPct}%)</span>
          </div>
          <div class="profile-stat-box">
            <span class="pstat-val tabular">${st.attemptsCount}</span>
            <span class="pstat-lbl">Lượt nộp bài</span>
          </div>
          <div class="profile-stat-box">
            <span class="pstat-val tabular">${st.bestScore >= 0 ? `${st.bestScore}%` : "—"}</span>
            <span class="pstat-lbl">Điểm cao nhất</span>
          </div>
          <div class="profile-stat-box">
            <span class="pstat-val tabular">${st.correctQsCount}/${st.totalQuizBank}</span>
            <span class="pstat-lbl">Câu đã làm đúng</span>
          </div>
        </div>
      </div>

      ${
        attempts.length === 0
          ? `<div class="ios-empty-state compact" style="margin-top:16px;">
              <h3>Chưa có lượt nộp bài kiểm tra</h3>
              <p>Bạn ${escapeHtml(st.name)} đã đăng nhập học ${st.masteredCount}/${st.totalRules} mục luật nhưng chưa hoàn thành bài kiểm tra nào.</p>
            </div>`
          : `<div class="ios-group-label" style="margin-top:18px;">Chi tiết từng lần làm bài (${attempts.length} lượt)</div>
             <div class="adm-attempt-cards">
               ${attempts
                 .map(
                   (a) => `
                 <div class="adm-attempt-card">
                   <div class="adm-attempt-top">
                     <div>
                       <strong>${escapeHtml(a.modeLabel)}</strong>
                       <div class="adm-sub-meta">${escapeHtml(formatDateTime(a.timestamp) || a.dateLabel || "—")} · Thời gian: ${escapeHtml(a.duration || "—")}</div>
                     </div>
                     <span class="history-score ${a.passed ? "pass" : "fail"}">${a.correct}/${a.total} (${a.percent}%)</span>
                   </div>
                   ${
                     (a.wrongDetails && a.wrongDetails.length > 0)
                       ? `<details class="adm-wrong-details">
                            <summary>Xem ${a.wrongDetails.length} câu làm sai cần góp ý</summary>
                            <div class="adm-wrong-list">
                              ${a.wrongDetails
                                .map(
                                  (w) => `
                                <div class="adm-wrong-item">
                                  <div class="adm-wrong-q">
                                    <button type="button" class="ref-chip" data-adm-jump-rule="${escapeHtml(w.ruleId || "")}">${escapeHtml(w.ruleId || "TU13")}</button>
                                    <span>${escapeHtml(w.question || "")}</span>
                                  </div>
                                  <div class="adm-wrong-ans">
                                    <span class="is-bad">Chọn: ${escapeHtml(w.chosenText || "—")}</span>
                                    <span class="is-good">Đúng: ${escapeHtml(w.correctText || "—")}</span>
                                  </div>
                                </div>`
                                )
                                .join("")}
                            </div>
                          </details>`
                       : (a.wrongRules && a.wrongRules.length > 0)
                         ? `<div class="adm-wrong-chips">
                              <span>Luật làm sai:</span>
                              ${a.wrongRules.map((rid) => `<button type="button" class="ref-chip" data-adm-jump-rule="${escapeHtml(rid)}">${escapeHtml(rid)}</button>`).join("")}
                            </div>`
                         : `<div class="adm-perfect-note">✓ Xuất sắc — không sai câu nào trong lượt này!</div>`
                   }
                 </div>`
                 )
                 .join("")}
             </div>`
      }
    `;

    body.querySelectorAll("[data-adm-jump-rule]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.admJumpRule;
        if (!code) return;
        closeStudentDetailModal();
        window.FTCAppBridge?.jumpToRule?.(code);
      });
    });

    backdrop.hidden = false;
    modal.hidden = false;
  }

  function closeStudentDetailModal() {
    const backdrop = document.getElementById("adminStudentModalBackdrop");
    const modal = document.getElementById("adminStudentModal");
    if (backdrop) backdrop.hidden = true;
    if (modal) modal.hidden = true;
  }

  // ==================== ADMIN DASHBOARD RENDERER ====================
  function renderAdminDashboard() {
    const mount = document.getElementById("adminDashboardMount");
    if (!mount) return;

    if (!isAdminLoggedIn()) {
      mount.innerHTML = `
        <div class="ios-card" style="max-width:520px;margin:28px auto;text-align:center;padding:32px 24px;">
          <h2>Khu vực dành riêng cho Quản trị viên (Admin)</h2>
          <p style="color:var(--label-secondary);margin-top:8px;">Vui lòng đăng nhập bằng tài khoản Admin để xem danh sách học sinh và kết quả làm bài tập.</p>
          <button type="button" class="ios-primary-btn" id="admPromptLoginBtn" style="margin-top:18px;">Đăng nhập tài khoản Admin →</button>
        </div>
      `;
      document.getElementById("admPromptLoginBtn")?.addEventListener("click", () => {
        window.FTCAppBridge?.openAdminLoginGate?.();
      });
      return;
    }

    const syncUrl = getSyncUrl();
    const { students, attempts } = getMergedDataset();
    const testedStudents = students.filter((s) => s.attemptsCount > 0 || s.bestScore >= 0);
    const passedStudents = students.filter((s) => s.bestScore >= 80);
    const passRate = testedStudents.length ? Math.round((passedStudents.length / testedStudents.length) * 100) : 0;
    const avgScore = attempts.length
      ? Math.round(attempts.reduce((sum, a) => sum + (Number(a.percent) || 0), 0) / attempts.length)
      : 0;
    const topMissed = computeTopMissedRules(attempts);

    const q = adminState.search.trim().toLowerCase();
    const filteredStudents = students
      .filter((s) => {
        if (adminState.roleFilter !== "all" && s.role !== adminState.roleFilter) return false;
        if (adminState.statusFilter === "pass" && s.bestScore < 80) return false;
        if (adminState.statusFilter === "fail" && !(s.bestScore >= 0 && s.bestScore < 80)) return false;
        if (adminState.statusFilter === "none" && s.bestScore >= 0) return false;
        if (q && !`${s.name} ${s.className} ${ROLE_LABELS[s.role] || ""}`.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        if (adminState.sortBy === "name") return a.name.localeCompare(b.name, "vi");
        if (adminState.sortBy === "learn") return b.learnPct - a.learnPct || b.bestScore - a.bestScore;
        if (adminState.sortBy === "recent") return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
        return b.bestScore - a.bestScore || b.attemptsCount - a.attemptsCount || b.learnPct - a.learnPct;
      });

    const filteredAttempts = attempts.filter((a) => {
      if (adminState.roleFilter !== "all" && a.role !== adminState.roleFilter) return false;
      if (adminState.statusFilter === "pass" && !a.passed) return false;
      if (adminState.statusFilter === "fail" && a.passed) return false;
      if (q && !`${a.member} ${a.className} ${a.modeLabel} ${(a.wrongRules || []).join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const syncBannerHtml = syncUrl
      ? `<div class="adm-sync-status is-connected">
           <span class="adm-sync-dot"></span>
           <span><strong>Google Sheets đã kết nối</strong>${adminState.spreadsheetName ? ` (${escapeHtml(adminState.spreadsheetName)})` : ""}${adminState.cloudFetchedAt ? ` · Cập nhật ${escapeHtml(formatDateTime(adminState.cloudFetchedAt))}` : ""}</span>
         </div>`
      : `<div class="adm-sync-status is-local">
           <span class="adm-sync-dot"></span>
           <span><strong>Chế độ nội bộ (chưa gắn Google Sheets)</strong> · Đang xem dữ liệu trên máy này &amp; file .json đã nhập. <button type="button" class="ios-text-btn" data-adm-goto-settings>Gắn Google Sheets (2 phút) →</button></span>
         </div>`;

    const studentsTabHtml = `
      <div class="adm-toolbar">
        <div class="ios-search-field adm-search-field">
          <svg class="ios-search-svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>
          <input type="search" id="admSearchInput" placeholder="Tìm theo tên học sinh, lớp/nhóm..." value="${escapeHtml(adminState.search)}" />
        </div>
        <select id="admRoleFilter" class="ios-select" aria-label="Lọc theo vai trò">
          <option value="all"${adminState.roleFilter === "all" ? " selected" : ""}>Tất cả vai trò</option>
          <option value="drive"${adminState.roleFilter === "drive" ? " selected" : ""}>Drive Team</option>
          <option value="build"${adminState.roleFilter === "build" ? " selected" : ""}>Cơ khí &amp; Điện</option>
          <option value="code"${adminState.roleFilter === "code" ? " selected" : ""}>Lập trình &amp; Vision</option>
          <option value="event"${adminState.roleFilter === "event" ? " selected" : ""}>Sự kiện &amp; Portfolio</option>
        </select>
        <select id="admStatusFilter" class="ios-select" aria-label="Lọc trạng thái đạt chuẩn">
          <option value="all"${adminState.statusFilter === "all" ? " selected" : ""}>Mọi trạng thái</option>
          <option value="pass"${adminState.statusFilter === "pass" ? " selected" : ""}>Đạt chuẩn (≥ 80%)</option>
          <option value="fail"${adminState.statusFilter === "fail" ? " selected" : ""}>Cần ôn thêm (&lt; 80%)</option>
          <option value="none"${adminState.statusFilter === "none" ? " selected" : ""}>Chưa làm bài thi</option>
        </select>
        <select id="admSortBy" class="ios-select" aria-label="Sắp xếp học sinh">
          <option value="best"${adminState.sortBy === "best" ? " selected" : ""}>Sắp xếp: Điểm cao nhất</option>
          <option value="recent"${adminState.sortBy === "recent" ? " selected" : ""}>Sắp xếp: Mới hoạt động</option>
          <option value="learn"${adminState.sortBy === "learn" ? " selected" : ""}>Sắp xếp: % Thuộc luật</option>
          <option value="name"${adminState.sortBy === "name" ? " selected" : ""}>Sắp xếp: Tên A–Z</option>
        </select>
      </div>

      ${
        filteredStudents.length === 0
          ? `<div class="ios-empty-state" style="margin-top:14px;">
               <h3>Chưa có dữ liệu học sinh phù hợp</h3>
               <p>${students.length === 0 ? "Khi học sinh nhập tên và làm bài tập, kết quả sẽ xuất hiện ngay tại đây." : "Thử xóa từ khóa tìm kiếm hoặc đổi bộ lọc trạng thái."}</p>
             </div>`
          : `<div class="ios-card" style="padding:8px 14px;margin-top:14px;">
               <div class="table-wrap">
                 <table class="ios-table adm-table">
                   <thead>
                     <tr>
                       <th>Học sinh</th>
                       <th>Vai trò</th>
                       <th>Học luật</th>
                       <th>Lượt thi</th>
                       <th>Điểm cao / Gần nhất</th>
                       <th>Trạng thái</th>
                       <th>Cập nhật</th>
                       <th>Thao tác</th>
                     </tr>
                   </thead>
                   <tbody class="tabular">
                     ${filteredStudents
                       .map((s) => {
                         const stPill =
                           s.bestScore >= 80
                             ? `<span class="ios-tag evergreen">Đạt chuẩn</span>`
                             : s.bestScore >= 0
                               ? `<span class="ios-tag critical">Cần ôn thêm</span>`
                               : `<span class="ios-tag">Chưa thi</span>`;
                         return `
                           <tr>
                             <td>
                               <div class="adm-stu-cell">
                                 <strong>${escapeHtml(s.name)}</strong>
                                 <span class="adm-stu-sub">${s.className ? `${escapeHtml(s.className)} · ` : ""}${s.source === "local" ? "Máy này" : "Cloud"}</span>
                               </div>
                             </td>
                             <td>${escapeHtml(ROLE_LABELS[s.role] || s.role)}</td>
                             <td>
                               <div class="adm-mini-prog">
                                 <span>${s.masteredCount}/${s.totalRules} (${s.learnPct}%)</span>
                                 <div class="ios-bar-track sm"><div class="ios-bar-fill blue" style="width:${s.learnPct}%;"></div></div>
                               </div>
                             </td>
                             <td><strong>${s.attemptsCount}</strong></td>
                             <td>
                               ${
                                 s.bestScore >= 0
                                   ? `<strong style="color:${s.bestScore >= 80 ? "var(--green-ink)" : "var(--red-ink)"};">${s.bestScore}%</strong> <span style="color:var(--label-tertiary);font-size:0.8rem;">/ ${s.lastScore >= 0 ? `${s.lastScore}%` : "—"}</span>`
                                   : `<span style="color:var(--label-tertiary);">—</span>`
                               }
                             </td>
                             <td>${stPill}</td>
                             <td style="font-size:0.8rem;color:var(--label-tertiary);white-space:nowrap;">${escapeHtml(formatDateTime(s.updatedAt))}</td>
                             <td style="white-space:nowrap;">
                               <button type="button" class="ios-tint-btn sm" data-adm-view-stu="${escapeHtml(s.key)}">Chi tiết</button>
                               <button type="button" class="ios-text-btn danger" style="margin-left:6px;" data-adm-del-stu="${escapeHtml(s.key)}" data-adm-del-name="${escapeHtml(s.name)}">Xóa</button>
                             </td>
                           </tr>
                         `;
                       })
                       .join("")}
                   </tbody>
                 </table>
               </div>
             </div>`
      }
    `;

    const attemptsTabHtml = `
      ${
        topMissed.length > 0
          ? `<div class="ios-card" style="margin-bottom:16px;">
               <div class="ios-card-head" style="margin-bottom:10px;">
                 <div>
                   <h2>Top điều luật học sinh hay làm sai nhất</h2>
                   <p class="ios-card-sub">Bấm vào mã luật để mở ngay bài giảng đối chiếu khi họp đội.</p>
                 </div>
               </div>
               <div class="adm-missed-grid">
                 ${topMissed
                   .map((m) => {
                     const maxC = topMissed[0].count || 1;
                     const pct = Math.max(16, Math.round((m.count / maxC) * 100));
                     return `
                       <button type="button" class="adm-missed-pill" data-adm-jump-rule="${escapeHtml(m.ruleId)}">
                         <div class="adm-missed-top">
                           <strong>Luật ${escapeHtml(m.ruleId)}</strong>
                           <span>${m.count} lượt sai</span>
                         </div>
                         <div class="ios-bar-track sm"><div class="ios-bar-fill red" style="width:${pct}%;"></div></div>
                       </button>
                     `;
                   })
                   .join("")}
               </div>
             </div>`
          : ""
      }

      <div class="adm-toolbar">
        <div class="ios-search-field adm-search-field">
          <svg class="ios-search-svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>
          <input type="search" id="admSearchInput" placeholder="Tìm theo tên học sinh, bài thi hoặc mã luật sai (vd: G410)..." value="${escapeHtml(adminState.search)}" />
        </div>
        <button type="button" class="ios-secondary-btn sm" id="admExportAttemptsCsvBtn">Xuất Excel lịch sử bài làm (.csv)</button>
      </div>

      ${
        filteredAttempts.length === 0
          ? `<div class="ios-empty-state" style="margin-top:14px;">
               <h3>Chưa có lượt nộp bài nào</h3>
               <p>Mỗi khi học sinh hoàn thành bài kiểm tra ở mục <strong>Kiểm tra</strong>, kết quả chi tiết sẽ hiển thị ngay tại đây.</p>
             </div>`
          : `<div class="ios-card" style="padding:8px 14px;margin-top:14px;">
               <div class="table-wrap">
                 <table class="ios-table adm-table">
                   <thead>
                     <tr>
                       <th>Thời gian</th>
                       <th>Học sinh</th>
                       <th>Bài kiểm tra</th>
                       <th>Điểm số</th>
                       <th>Thời lượng</th>
                       <th>Các luật làm sai</th>
                       <th>Xem</th>
                     </tr>
                   </thead>
                   <tbody class="tabular">
                     ${filteredAttempts
                       .slice(0, 100)
                       .map(
                         (a) => `
                       <tr>
                         <td style="font-size:0.8rem;color:var(--label-tertiary);white-space:nowrap;">${escapeHtml(formatDateTime(a.timestamp) || a.dateLabel || "—")}</td>
                         <td>
                           <strong>${escapeHtml(a.member)}</strong>
                           ${a.className ? `<div class="adm-stu-sub">${escapeHtml(a.className)}</div>` : ""}
                         </td>
                         <td>${escapeHtml(a.modeLabel)}</td>
                         <td><span class="history-score ${a.passed ? "pass" : "fail"}">${a.correct}/${a.total} (${a.percent}%)</span></td>
                         <td style="font-size:0.84rem;color:var(--label-secondary);">${escapeHtml(a.duration || "—")}</td>
                         <td>
                           ${
                             (a.wrongRules || []).length > 0
                               ? `<div class="adm-inline-chips">${a.wrongRules
                                   .slice(0, 5)
                                   .map((r) => `<span class="adm-mini-err">${escapeHtml(r)}</span>`)
                                   .join("")}${a.wrongRules.length > 5 ? `<span class="adm-mini-err">+${a.wrongRules.length - 5}</span>` : ""}</div>`
                               : `<span style="color:var(--green-ink);font-weight:600;font-size:0.82rem;">✓ 100% đúng</span>`
                           }
                         </td>
                         <td><button type="button" class="ios-tint-btn sm" data-adm-view-stu="${escapeHtml(a.studentKey)}">Chi tiết</button></td>
                       </tr>`
                       )
                       .join("")}
                   </tbody>
                 </table>
               </div>
             </div>`
      }
    `;

    const inviteLink = buildStudentInviteLink();
    const settingsTabHtml = `
      <div class="adm-settings-grid">
        <div class="ios-card">
          <div class="ios-card-head">
            <div>
              <h2>Đồng bộ online qua Google Sheets (miễn phí)</h2>
              <p class="ios-card-sub">Học sinh làm bài trên điện thoại/laptop riêng → điểm tự bay thẳng về Google Sheet &amp; trang Admin này.</p>
            </div>
          </div>

          <div class="adm-field-group">
            <label for="admSyncUrlInput" class="welcome-field-label">Đường dẫn Google Apps Script Web App (.../exec)</label>
            <input type="url" id="admSyncUrlInput" class="welcome-name-input" placeholder="https://script.google.com/macros/s/.../exec" value="${escapeHtml(syncUrl)}" />
            <div class="adm-btn-row">
              <button type="button" class="ios-primary-btn sm" id="admSaveSyncUrlBtn">Kiểm tra &amp; Lưu kết nối</button>
              ${syncUrl ? `<button type="button" class="ios-text-btn danger" id="admClearSyncUrlBtn">Ngắt kết nối</button>` : ""}
            </div>
            <div id="admSyncTestFeedback" class="adm-inline-msg" hidden></div>
          </div>

          ${
            syncUrl
              ? `<div class="adm-invite-box">
                   <div class="welcome-field-label" style="color:#1E3A8A;">Link mời cả đội (tự động gắn kết nối Google Sheets)</div>
                   <p style="font-size:0.82rem;color:var(--label-secondary);margin-bottom:8px;">Gửi link này vào nhóm Zalo/Messenger đội — học sinh mở trên điện thoại là tự động đồng bộ bài làm về trang Admin của bạn!</p>
                   <div class="adm-invite-row">
                     <input type="text" id="admInviteLinkInput" class="ios-inline-input" readonly value="${escapeHtml(inviteLink)}" />
                     <button type="button" class="ios-primary-btn sm" id="admCopyInviteBtn">Sao chép link mời</button>
                   </div>
                 </div>`
              : ""
          }

          <div class="adm-setup-steps">
            <div class="adm-setup-head">
              <strong>Hướng dẫn tạo Google Sheet kết nối (chỉ mất 2 phút)</strong>
              <button type="button" class="ios-tint-btn sm" id="admCopyGasBtn">Sao chép mã Apps Script</button>
            </div>
            <ol class="sd-playbook-steps">
              <li><strong>Bước 1:</strong> Tạo 1 bảng tính Google Sheets mới (vd: <em>FTC BIOBUZZ - Kết quả đội</em>), vào menu <strong>Tiện ích mở rộng → Apps Script</strong>.</li>
              <li><strong>Bước 2:</strong> Bấm nút <strong>"Sao chép mã Apps Script"</strong> ở trên (hoặc mở file <code>docs/google-apps-script.gs</code>), dán đè vào trình soạn thảo rồi nhấn <strong>Lưu (Ctrl + S)</strong>.</li>
              <li><strong>Bước 3:</strong> Bấm <strong>Triển khai (Deploy) → Tùy chọn triển khai mới → Ứng dụng web</strong>. Chọn Thực thi: <strong>Tôi</strong>, Quyền truy cập: <strong>Bất kỳ ai (Anyone)</strong> → bấm <strong>Triển khai</strong> &amp; sao chép đường link <code>.../exec</code>.</li>
              <li><strong>Bước 4:</strong> Dán link đó vào ô phía trên và bấm <strong>Kiểm tra &amp; Lưu kết nối</strong> (hoặc dán vào <code>js/sync-config.js</code> rồi push lên GitHub để link gốc luôn tự đồng bộ).</li>
            </ol>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="ios-card">
            <div class="ios-card-head">
              <div>
                <h2>Đổi mật khẩu tài khoản Admin</h2>
                <p class="ios-card-sub">Tên đăng nhập: <code>${escapeHtml(getAdminSession()?.user || "admin")}</code> · Mặc định ban đầu là <code>FTC2027</code>.</p>
              </div>
            </div>
            <form id="admChangePassForm" class="adm-pass-form" autocomplete="off">
              <label class="welcome-field-label" for="admCurPassInput">Mật khẩu hiện tại</label>
              <input type="password" id="admCurPassInput" class="welcome-name-input" placeholder="Nhập mật khẩu hiện tại..." required />

              <label class="welcome-field-label" for="admNewPassInput" style="margin-top:10px;">Mật khẩu mới (tối thiểu 6 ký tự)</label>
              <input type="password" id="admNewPassInput" class="welcome-name-input" placeholder="Nhập mật khẩu mới..." minlength="6" required />

              <label class="welcome-field-label" for="admConfirmPassInput" style="margin-top:10px;">Nhập lại mật khẩu mới</label>
              <input type="password" id="admConfirmPassInput" class="welcome-name-input" placeholder="Nhập lại mật khẩu mới..." minlength="6" required />

              <div id="admPassFeedback" class="adm-inline-msg" hidden></div>
              <button type="submit" class="ios-primary-btn sm" style="margin-top:14px;">Cập nhật mật khẩu Admin</button>
            </form>
          </div>

          <div class="ios-card">
            <div class="ios-card-head">
              <div>
                <h2>Xuất báo cáo &amp; Gộp dữ liệu dự phòng</h2>
                <p class="ios-card-sub">Hoạt động ngay cả khi học sinh làm offline rồi gửi file <code>.json</code> về cho huấn luyện viên.</p>
              </div>
            </div>
            <div class="ios-grouped-list">
              <button type="button" class="ios-list-row" id="admSetExportStudentsBtn">
                <div>
                  <div style="font-weight:600;color:var(--label);">Xuất bảng tổng hợp học sinh ra Excel (.csv)</div>
                  <div style="font-size:0.78rem;color:var(--label-secondary);">Tên, lớp, vai trò, % thuộc luật, số lượt thi &amp; điểm cao nhất</div>
                </div>
                <span class="ios-row-count">↓</span>
              </button>
              <button type="button" class="ios-list-row" id="admSetExportAttemptsBtn">
                <div>
                  <div style="font-weight:600;color:var(--label);">Xuất chi tiết từng lượt nộp bài (.csv)</div>
                  <div style="font-size:0.78rem;color:var(--label-secondary);">Đầy đủ thời gian, bài thi, điểm số và danh sách luật làm sai</div>
                </div>
                <span class="ios-row-count">↓</span>
              </button>
              <button type="button" class="ios-list-row" id="admSetImportJsonBtn">
                <div>
                  <div style="font-weight:600;color:var(--blue);">Nhập &amp; gộp nhiều file kết quả học sinh (.json)</div>
                  <div style="font-size:0.78rem;color:var(--label-secondary);">Chọn cùng lúc nhiều file .json học sinh gửi về để tổng hợp ngay</div>
                </div>
                <span class="ios-row-count">↑</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    mount.innerHTML = `
      <div class="ios-page-head">
        <div>
          <div class="discover-eyebrow" style="color:#6D28D9;">QUẢN TRỊ VIÊN (ADMIN) · THEO DÕI HỌC TẬP &amp; CHẤM BÀI</div>
          <h1 class="ios-large-title">Bảng kết quả làm bài tập</h1>
          <p class="ios-subtitle">Xem tiến độ học luật, điểm kiểm tra chi tiết từng câu sai và xuất bảng điểm cho toàn đội FTC BIOBUZZ™.</p>
        </div>
        <div class="adm-head-actions">
          ${syncUrl ? `<button type="button" class="ios-tint-btn sm" id="admRefreshCloudBtn"${adminState.loadingCloud ? " disabled" : ""}>${adminState.loadingCloud ? "Đang tải..." : "↻ Làm mới từ Sheet"}</button>` : ""}
          <button type="button" class="ios-secondary-btn sm" id="admQuickCsvBtn">Xuất Excel (.csv)</button>
          <button type="button" class="ios-secondary-btn sm" id="admQuickImportBtn">Nhập .json</button>
          <button type="button" class="ios-text-btn danger" id="admLogoutBtn">Đăng xuất Admin</button>
        </div>
      </div>

      ${syncBannerHtml}
      ${adminState.cloudError ? `<div class="ios-callout orange" style="margin-bottom:16px;"><strong>Lưu ý đồng bộ:</strong> ${escapeHtml(adminState.cloudError)}</div>` : ""}

      <div class="adm-kpi-grid">
        <div class="adm-kpi-card">
          <span class="adm-kpi-lbl">Học sinh tham gia</span>
          <strong class="adm-kpi-val tabular">${students.length}</strong>
          <span class="adm-kpi-sub">${testedStudents.length} bạn đã làm bài kiểm tra</span>
        </div>
        <div class="adm-kpi-card">
          <span class="adm-kpi-lbl">Đạt chuẩn ra sân (≥ 80%)</span>
          <strong class="adm-kpi-val tabular" style="color:var(--green-ink);">${passRate}%</strong>
          <span class="adm-kpi-sub">${passedStudents.length}/${testedStudents.length} bạn đã thi đạt chuẩn</span>
        </div>
        <div class="adm-kpi-card">
          <span class="adm-kpi-lbl">Điểm trung bình bài thi</span>
          <strong class="adm-kpi-val tabular" style="color:var(--blue);">${attempts.length ? `${avgScore}%` : "—"}</strong>
          <span class="adm-kpi-sub">Tính trên tất cả lượt nộp bài</span>
        </div>
        <div class="adm-kpi-card">
          <span class="adm-kpi-lbl">Tổng lượt nộp bài</span>
          <strong class="adm-kpi-val tabular">${attempts.length}</strong>
          <span class="adm-kpi-sub">${topMissed.length ? `Hay sai nhất: ${topMissed[0].ruleId}` : "Chưa có dữ liệu lỗi sai"}</span>
        </div>
      </div>

      <div class="sd-tabs-bar" role="tablist" aria-label="Mục quản trị" style="margin-bottom:18px;">
        <button type="button" role="tab" class="sd-tab-btn${adminState.tab === "students" ? " is-active" : ""}" data-adm-tab="students">Bảng học sinh <span class="sd-tab-cnt">${students.length}</span></button>
        <button type="button" role="tab" class="sd-tab-btn${adminState.tab === "attempts" ? " is-active" : ""}" data-adm-tab="attempts">Lịch sử nộp bài <span class="sd-tab-cnt">${attempts.length}</span></button>
        <button type="button" role="tab" class="sd-tab-btn${adminState.tab === "settings" ? " is-active" : ""}" data-adm-tab="settings">Cài đặt &amp; Đồng bộ Google Sheets</button>
      </div>

      <div id="admTabPanel">
        ${adminState.tab === "attempts" ? attemptsTabHtml : adminState.tab === "settings" ? settingsTabHtml : studentsTabHtml}
      </div>
    `;

    bindAdminDashboardEvents(mount);
  }

  function bindAdminDashboardEvents(mount) {
    mount.querySelectorAll("[data-adm-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        adminState.tab = btn.dataset.admTab;
        renderAdminDashboard();
      });
    });

    mount.querySelector("[data-adm-goto-settings]")?.addEventListener("click", () => {
      adminState.tab = "settings";
      renderAdminDashboard();
    });

    document.getElementById("admRefreshCloudBtn")?.addEventListener("click", () => fetchAdminCloudData(true));
    document.getElementById("admQuickCsvBtn")?.addEventListener("click", exportAdminStudentsCsv);
    document.getElementById("admQuickImportBtn")?.addEventListener("click", () => {
      document.getElementById("importDataInput")?.click();
    });
    document.getElementById("admLogoutBtn")?.addEventListener("click", () => {
      logoutAdmin();
      window.FTCAppBridge?.onAdminLoggedOut?.();
    });

    document.getElementById("admSearchInput")?.addEventListener("input", (e) => {
      const pos = e.target.selectionStart;
      adminState.search = e.target.value;
      renderAdminDashboard();
      const inp = document.getElementById("admSearchInput");
      if (inp) {
        inp.focus();
        try { inp.setSelectionRange(pos, pos); } catch {}
      }
    });
    document.getElementById("admRoleFilter")?.addEventListener("change", (e) => {
      adminState.roleFilter = e.target.value;
      renderAdminDashboard();
    });
    document.getElementById("admStatusFilter")?.addEventListener("change", (e) => {
      adminState.statusFilter = e.target.value;
      renderAdminDashboard();
    });
    document.getElementById("admSortBy")?.addEventListener("change", (e) => {
      adminState.sortBy = e.target.value;
      renderAdminDashboard();
    });

    mount.querySelectorAll("[data-adm-view-stu]").forEach((btn) => {
      btn.addEventListener("click", () => openStudentDetailModal(btn.dataset.admViewStu));
    });

    mount.querySelectorAll("[data-adm-del-stu]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const key = btn.dataset.admDelStu;
        const name = btn.dataset.admDelName || key;
        if (!window.confirm(`Xóa học sinh "${name}" và toàn bộ bài làm của bạn này?`)) return;

        // Xóa trên máy cục bộ nếu có
        window.FTCAppBridge?.deleteLocalStudentByKey?.(key);

        // Xóa trên Google Sheets nếu đang kết nối
        const syncUrl = getSyncUrl();
        const session = getAdminSession();
        if (syncUrl && session) {
          try {
            await postGas({
              action: "admin_delete_student",
              adminUser: session.user,
              adminPassHash: session.passHash,
              studentKey: key
            });
            adminState.cloudStudents = adminState.cloudStudents.filter((s) => normName(s.key || s.name) !== key);
            adminState.cloudAttempts = adminState.cloudAttempts.filter((a) => normName(a.studentKey || a.member) !== key);
          } catch {}
        }
        window.FTCAppBridge?.showToast?.(`Đã xóa dữ liệu của ${name}`);
        renderAdminDashboard();
      });
    });

    mount.querySelectorAll("[data-adm-jump-rule]").forEach((btn) => {
      btn.addEventListener("click", () => window.FTCAppBridge?.jumpToRule?.(btn.dataset.admJumpRule));
    });

    document.getElementById("admExportAttemptsCsvBtn")?.addEventListener("click", exportAdminAttemptsCsv);
    document.getElementById("admSetExportStudentsBtn")?.addEventListener("click", exportAdminStudentsCsv);
    document.getElementById("admSetExportAttemptsBtn")?.addEventListener("click", exportAdminAttemptsCsv);
    document.getElementById("admSetImportJsonBtn")?.addEventListener("click", () => {
      document.getElementById("importDataInput")?.click();
    });

    document.getElementById("admSaveSyncUrlBtn")?.addEventListener("click", async () => {
      const inp = document.getElementById("admSyncUrlInput");
      const fb = document.getElementById("admSyncTestFeedback");
      const btn = document.getElementById("admSaveSyncUrlBtn");
      const url = inp?.value.trim() || "";
      if (!fb || !btn) return;
      btn.disabled = true;
      btn.textContent = "Đang kiểm tra kết nối...";
      fb.hidden = false;
      fb.className = "adm-inline-msg";
      fb.textContent = "Đang gọi thử Google Apps Script Web App...";

      const res = await testSyncConnection(url);
      btn.disabled = false;
      btn.textContent = "Kiểm tra & Lưu kết nối";
      if (res.ok) {
        setSyncUrl(url);
        adminState.spreadsheetName = res.spreadsheetName;
        fb.className = "adm-inline-msg is-ok";
        fb.textContent = `✓ Kết nối thành công tới Google Sheet "${res.spreadsheetName}"! Đang đồng bộ dữ liệu...`;
        await fetchAdminCloudData(false);
        flushPendingQueue();
        window.FTCAppBridge?.showToast?.("Đã lưu kết nối Google Sheets thành công!");
      } else {
        fb.className = "adm-inline-msg is-err";
        fb.textContent = res.error;
      }
    });

    document.getElementById("admClearSyncUrlBtn")?.addEventListener("click", () => {
      if (!window.confirm("Ngắt kết nối Google Sheets trên trình duyệt này?")) return;
      setSyncUrl("");
      adminState.cloudLoaded = false;
      adminState.cloudStudents = [];
      adminState.cloudAttempts = [];
      adminState.spreadsheetName = "";
      renderAdminDashboard();
      window.FTCAppBridge?.showToast?.("Đã ngắt kết nối Google Sheets");
    });

    document.getElementById("admCopyInviteBtn")?.addEventListener("click", () => {
      const inp = document.getElementById("admInviteLinkInput");
      const link = inp?.value || buildStudentInviteLink();
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(link).then(
          () => window.FTCAppBridge?.showToast?.("Đã sao chép link mời đội — gửi vào nhóm để học sinh mở nhé!"),
          () => window.prompt("Sao chép link mời học sinh:", link)
        );
      } else {
        window.prompt("Sao chép link mời học sinh:", link);
      }
    });

    document.getElementById("admCopyGasBtn")?.addEventListener("click", async () => {
      try {
        const resp = await fetch("docs/google-apps-script.gs");
        if (!resp.ok) throw new Error("Không tải được file script");
        const code = await resp.text();
        await navigator.clipboard.writeText(code);
        window.FTCAppBridge?.showToast?.("Đã sao chép toàn bộ mã Google Apps Script vào clipboard!");
      } catch {
        window.FTCAppBridge?.showToast?.("Hãy mở file docs/google-apps-script.gs trong thư mục dự án để sao chép.");
      }
    });

    document.getElementById("admChangePassForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const cur = document.getElementById("admCurPassInput")?.value || "";
      const next = document.getElementById("admNewPassInput")?.value || "";
      const conf = document.getElementById("admConfirmPassInput")?.value || "";
      const fb = document.getElementById("admPassFeedback");
      if (!fb) return;

      if (next !== conf) {
        fb.hidden = false;
        fb.className = "adm-inline-msg is-err";
        fb.textContent = "Mật khẩu nhập lại không khớp.";
        return;
      }
      const res = await changeAdminPassword(cur, next);
      fb.hidden = false;
      fb.className = `adm-inline-msg ${res.ok ? "is-ok" : "is-err"}`;
      fb.textContent = res.ok ? `✓ ${res.message}` : res.error;
      if (res.ok) {
        e.target.reset();
        window.FTCAppBridge?.showToast?.("Đã cập nhật mật khẩu Admin!");
      }
    });
  }

  function initStudentDetailModal() {
    document.getElementById("closeAdminStudentModalBtn")?.addEventListener("click", closeStudentDetailModal);
    document.getElementById("adminStudentModalBackdrop")?.addEventListener("click", closeStudentDetailModal);
    document.addEventListener("keydown", (e) => {
      const m = document.getElementById("adminStudentModal");
      if (e.key === "Escape" && m && !m.hidden) closeStudentDetailModal();
    });
  }

  function init() {
    const captured = captureSyncFromUrl();
    initStudentDetailModal();
    window.addEventListener("online", () => {
      flushPendingQueue();
    });
    if (getSyncUrl()) {
      setTimeout(() => flushPendingQueue(), 1200);
    }
    if (captured) {
      setTimeout(() => {
        window.FTCAppBridge?.showToast?.("Đã kết nối tự động với hệ thống theo dõi của đội ✓");
      }, 600);
    }
  }

  window.FTCAdminSync = {
    init,
    sha256Hex,
    getSyncUrl,
    setSyncUrl,
    buildStudentInviteLink,
    isAdminLoggedIn,
    getAdminSession,
    loginAdmin,
    logoutAdmin,
    changeAdminPassword,
    syncStudentProfile,
    submitQuizResult,
    flushPendingQueue,
    fetchAdminCloudData,
    renderAdminDashboard,
    openStudentDetailModal,
    closeStudentDetailModal
  };
})();
