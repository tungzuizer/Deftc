/**
 * ============================================================================
 * FTC BIOBUZZ™ 2026–2027 (TU13) — GOOGLE SHEETS SYNC BACKEND (APPS SCRIPT)
 * ============================================================================
 * Hướng dẫn cài đặt (2 phút, miễn phí 100%):
 *  1. Tạo 1 Google Sheet mới (ví dụ đặt tên: "FTC BIOBUZZ - Ket qua doi").
 *  2. Trên thanh menu chọn: Tiện ích mở rộng -> Apps Script.
 *  3. Xóa hết code mặc định, dán toàn bộ file này vào -> bấm Lưu (Ctrl + S).
 *  4. Bấm "Triển khai" (Deploy) -> "Tùy chọn triển khai mới" (New deployment).
 *  5. Chọn loại: "Ứng dụng web" (Web app):
 *       - Thực thi với tư cách (Execute as): Tôi (Me)
 *       - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 *  6. Bấm "Triển khai" -> cấp quyền -> Sao chép URL dạng:
 *       https://script.google.com/macros/s/....../exec
 *  7. Dán URL đó vào trang Admin -> tab "Cài đặt & Đồng bộ" trên web!
 *
 * Tài khoản Admin mặc định:
 *   - Tên đăng nhập: admin
 *   - Mật khẩu:      FTC2027 (có thể đổi trực tiếp trong trang Admin!)
 * ============================================================================
 */

var SHEET_STUDENTS = "HocSinh";
var SHEET_ATTEMPTS = "BaiLam";
var DEFAULT_ADMIN_USER = "admin";
// SHA-256("FTC2027")
var DEFAULT_ADMIN_PASS_HASH = "b45f0cead5595a80bc06523df122d43a0ec6f8e295ee0a91f841d5bc81c5a5b0";

var STUDENT_HEADERS = [
  "StudentKey",
  "HoTen",
  "LopNhom",
  "VaiTro",
  "LuatDaThuoc",
  "TongLuat",
  "PhanTramHoc",
  "CauDung",
  "TongCauHoi",
  "SoLuotThi",
  "DiemCaoNhat",
  "DiemGanNhat",
  "DatChuan",
  "CapNhat",
  "RawProgressJson"
];

var ATTEMPT_HEADERS = [
  "AttemptId",
  "ThoiGian",
  "StudentKey",
  "HoTen",
  "LopNhom",
  "VaiTro",
  "CheDoThi",
  "SoCauDung",
  "TongCau",
  "PhanTram",
  "DatChuan",
  "ThoiLuong",
  "LuatLamSai",
  "ChiTietCauSaiJson"
];

function doGet() {
  return jsonOut({
    ok: true,
    service: "FTC_BIOBUZZ_SYNC",
    version: "1.0",
    time: new Date().toISOString()
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var body = JSON.parse(raw);
    var action = String(body.action || "");

    if (action === "ping") {
      ensureSheets();
      return jsonOut({
        ok: true,
        service: "FTC_BIOBUZZ_SYNC",
        spreadsheetName: SpreadsheetApp.getActiveSpreadsheet().getName(),
        time: new Date().toISOString()
      });
    }

    if (action === "sync_student") {
      return handleSyncStudent(body);
    }

    if (action === "submit_quiz") {
      return handleSubmitQuiz(body);
    }

    if (action === "admin_login") {
      if (!verifyAdminCreds(body.adminUser, body.adminPassHash)) {
        return jsonOut({ ok: false, error: "Sai tên đăng nhập hoặc mật khẩu Admin." });
      }
      return jsonOut({ ok: true, verified: true });
    }

    if (action === "admin_fetch") {
      if (!verifyAdminCreds(body.adminUser, body.adminPassHash)) {
        return jsonOut({ ok: false, error: "Không có quyền Admin hoặc mật khẩu đã thay đổi." });
      }
      return handleAdminFetch();
    }

    if (action === "admin_change_password") {
      if (!verifyAdminCreds(body.adminUser, body.currentPassHash)) {
        return jsonOut({ ok: false, error: "Mật khẩu hiện tại không đúng." });
      }
      var nextHash = String(body.newPassHash || "").trim().toLowerCase();
      if (!/^[a-f0-9]{64}$/.test(nextHash)) {
        return jsonOut({ ok: false, error: "Định dạng mật khẩu mới không hợp lệ." });
      }
      PropertiesService.getScriptProperties().setProperty("ADMIN_PASS_HASH", nextHash);
      return jsonOut({ ok: true, message: "Đã cập nhật mật khẩu Admin trên Google Sheets." });
    }

    if (action === "admin_delete_student") {
      if (!verifyAdminCreds(body.adminUser, body.adminPassHash)) {
        return jsonOut({ ok: false, error: "Không có quyền Admin." });
      }
      return handleAdminDeleteStudent(body.studentKey);
    }

    return jsonOut({ ok: false, error: "Action không hợp lệ: " + action });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function verifyAdminCreds(user, passHash) {
  var props = PropertiesService.getScriptProperties();
  var expectedUser = String(props.getProperty("ADMIN_USER") || DEFAULT_ADMIN_USER).trim().toLowerCase();
  var expectedHash = String(props.getProperty("ADMIN_PASS_HASH") || DEFAULT_ADMIN_PASS_HASH).trim().toLowerCase();
  return (
    String(user || "").trim().toLowerCase() === expectedUser &&
    String(passHash || "").trim().toLowerCase() === expectedHash
  );
}

function safeCell(val) {
  if (val === null || val === undefined) return "";
  if (typeof val === "number" || typeof val === "boolean") return val;
  var s = String(val);
  // Chặn công thức spreadsheet injection (=, +, -, @)
  if (/^[=+\-@\t\r]/.test(s)) return "'" + s;
  return s;
}

function normKey(name) {
  return String(name || "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

function ensureSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var shStudents = ss.getSheetByName(SHEET_STUDENTS);
  if (!shStudents) {
    shStudents = ss.insertSheet(SHEET_STUDENTS);
    shStudents.appendRow(STUDENT_HEADERS);
    shStudents.setFrozenRows(1);
    shStudents.getRange(1, 1, 1, STUDENT_HEADERS.length).setFontWeight("bold").setBackground("#EFF6FF");
  } else if (shStudents.getLastRow() === 0) {
    shStudents.appendRow(STUDENT_HEADERS);
    shStudents.setFrozenRows(1);
  }

  var shAttempts = ss.getSheetByName(SHEET_ATTEMPTS);
  if (!shAttempts) {
    shAttempts = ss.insertSheet(SHEET_ATTEMPTS);
    shAttempts.appendRow(ATTEMPT_HEADERS);
    shAttempts.setFrozenRows(1);
    shAttempts.getRange(1, 1, 1, ATTEMPT_HEADERS.length).setFontWeight("bold").setBackground("#F0FDF4");
  } else if (shAttempts.getLastRow() === 0) {
    shAttempts.appendRow(ATTEMPT_HEADERS);
    shAttempts.setFrozenRows(1);
  }

  return { shStudents: shStudents, shAttempts: shAttempts };
}

function upsertStudentRow(shStudents, st) {
  var name = String(st.name || "").trim().slice(0, 60);
  if (!name) return null;
  var key = normKey(name);
  var className = String(st.className || "").trim().slice(0, 40);
  var role = String(st.role || "drive").trim().slice(0, 30);
  var masteredCount = Number(st.masteredCount) || 0;
  var totalRules = Number(st.totalRules) || 94;
  var learnPct = totalRules > 0 ? Math.round((masteredCount / totalRules) * 100) : 0;
  var correctQsCount = Number(st.correctQsCount) || 0;
  var totalQuizBank = Number(st.totalQuizBank) || 70;
  var attemptsCount = Number(st.attemptsCount) || 0;
  var bestScore = st.bestScore === null || st.bestScore === undefined ? -1 : Number(st.bestScore);
  var lastScore = st.lastScore === null || st.lastScore === undefined ? -1 : Number(st.lastScore);
  var passedText = bestScore >= 80 ? "Đạt chuẩn" : bestScore >= 0 ? "Cần ôn thêm" : "Chưa thi";
  var updatedAt = String(st.updatedAt || new Date().toISOString());

  var rawSummary = JSON.stringify({
    wrongQs: Array.isArray(st.wrongQs) ? st.wrongQs.slice(0, 80) : [],
    flashCount: Number(st.flashCount) || 0,
    bookmarksCount: Number(st.bookmarksCount) || 0
  });

  var rowValues = [
    safeCell(key),
    safeCell(name),
    safeCell(className),
    safeCell(role),
    masteredCount,
    totalRules,
    learnPct,
    correctQsCount,
    totalQuizBank,
    attemptsCount,
    bestScore,
    lastScore,
    passedText,
    safeCell(updatedAt),
    rawSummary
  ];

  var lastRow = shStudents.getLastRow();
  if (lastRow >= 2) {
    var keys = shStudents.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var i = 0; i < keys.length; i++) {
      if (String(keys[i][0] || "").trim().toLowerCase() === key) {
        shStudents.getRange(i + 2, 1, 1, rowValues.length).setValues([rowValues]);
        return { key: key, updated: true };
      }
    }
  }
  shStudents.appendRow(rowValues);
  return { key: key, created: true };
}

function handleSyncStudent(body) {
  var sheets = ensureSheets();
  var st = body.student || {};
  var res = upsertStudentRow(sheets.shStudents, st);
  if (!res) return jsonOut({ ok: false, error: "Thiếu tên học sinh." });
  return jsonOut({ ok: true, result: res });
}

function handleSubmitQuiz(body) {
  var sheets = ensureSheets();
  var st = body.student || {};
  var att = body.attempt || {};

  var name = String(att.member || st.name || "").trim().slice(0, 60);
  if (!name) return jsonOut({ ok: false, error: "Thiếu tên học sinh khi nộp bài." });
  var key = normKey(name);

  var attemptId = String(att.id || ("att-" + Date.now() + "-" + Math.floor(Math.random() * 10000)));
  // Tránh trùng attemptId khi mạng yếu retry lại
  var lastAttRow = sheets.shAttempts.getLastRow();
  var alreadyExists = false;
  if (lastAttRow >= 2) {
    var existingIds = sheets.shAttempts.getRange(2, 1, lastAttRow - 1, 1).getValues();
    for (var i = existingIds.length - 1; i >= Math.max(0, existingIds.length - 200); i--) {
      if (String(existingIds[i][0] || "") === attemptId) {
        alreadyExists = true;
        break;
      }
    }
  }

  if (!alreadyExists) {
    var percent = Number(att.percent) || 0;
    var wrongRulesStr = Array.isArray(att.wrongRules) ? att.wrongRules.join(", ") : String(att.wrongRules || "");
    var wrongDetailsJson = JSON.stringify(Array.isArray(att.wrongDetails) ? att.wrongDetails.slice(0, 70) : []);
    sheets.shAttempts.appendRow([
      safeCell(attemptId),
      safeCell(att.timestamp || new Date().toISOString()),
      safeCell(key),
      safeCell(name),
      safeCell(att.className || st.className || ""),
      safeCell(att.role || st.role || "drive"),
      safeCell(att.modeLabel || "Kiểm tra"),
      Number(att.correct) || 0,
      Number(att.total) || 0,
      percent,
      percent >= 80 ? "Đạt" : "Chưa đạt",
      safeCell(att.duration || "00:00"),
      safeCell(wrongRulesStr),
      wrongDetailsJson
    ]);
  }

  upsertStudentRow(sheets.shStudents, st);
  return jsonOut({ ok: true, attemptId: attemptId, duplicate: alreadyExists });
}

function handleAdminFetch() {
  var sheets = ensureSheets();

  var students = [];
  var stLast = sheets.shStudents.getLastRow();
  if (stLast >= 2) {
    var stRows = sheets.shStudents.getRange(2, 1, stLast - 1, STUDENT_HEADERS.length).getValues();
    for (var i = 0; i < stRows.length; i++) {
      var r = stRows[i];
      if (!r[1]) continue;
      var extra = {};
      try {
        extra = r[14] ? JSON.parse(String(r[14])) : {};
      } catch (_) {}
      students.push({
        key: String(r[0] || ""),
        name: String(r[1] || ""),
        className: String(r[2] || ""),
        role: String(r[3] || "drive"),
        masteredCount: Number(r[4]) || 0,
        totalRules: Number(r[5]) || 94,
        learnPct: Number(r[6]) || 0,
        correctQsCount: Number(r[7]) || 0,
        totalQuizBank: Number(r[8]) || 70,
        attemptsCount: Number(r[9]) || 0,
        bestScore: r[10] === "" || r[10] === null ? -1 : Number(r[10]),
        lastScore: r[11] === "" || r[11] === null ? -1 : Number(r[11]),
        status: String(r[12] || ""),
        updatedAt: String(r[13] || ""),
        wrongQs: Array.isArray(extra.wrongQs) ? extra.wrongQs : [],
        flashCount: Number(extra.flashCount) || 0,
        source: "cloud"
      });
    }
  }

  var attempts = [];
  var atLast = sheets.shAttempts.getLastRow();
  if (atLast >= 2) {
    var atRows = sheets.shAttempts.getRange(2, 1, atLast - 1, ATTEMPT_HEADERS.length).getValues();
    for (var j = 0; j < atRows.length; j++) {
      var a = atRows[j];
      if (!a[3]) continue;
      var wrongDetails = [];
      try {
        wrongDetails = a[13] ? JSON.parse(String(a[13])) : [];
      } catch (_) {}
      attempts.push({
        id: String(a[0] || ""),
        timestamp: String(a[1] || ""),
        studentKey: String(a[2] || ""),
        member: String(a[3] || ""),
        className: String(a[4] || ""),
        role: String(a[5] || "drive"),
        modeLabel: String(a[6] || ""),
        correct: Number(a[7]) || 0,
        total: Number(a[8]) || 0,
        percent: Number(a[9]) || 0,
        passed: Number(a[9]) >= 80,
        duration: String(a[11] || ""),
        wrongRules: String(a[12] || "")
          .split(",")
          .map(function (s) { return s.trim(); })
          .filter(Boolean),
        wrongDetails: wrongDetails,
        source: "cloud"
      });
    }
  }

  return jsonOut({
    ok: true,
    spreadsheetName: SpreadsheetApp.getActiveSpreadsheet().getName(),
    fetchedAt: new Date().toISOString(),
    students: students,
    attempts: attempts
  });
}

function handleAdminDeleteStudent(rawKey) {
  var key = normKey(rawKey);
  if (!key) return jsonOut({ ok: false, error: "Thiếu studentKey." });
  var sheets = ensureSheets();
  var removedStudents = 0;
  var removedAttempts = 0;

  var stLast = sheets.shStudents.getLastRow();
  if (stLast >= 2) {
    var stKeys = sheets.shStudents.getRange(2, 1, stLast - 1, 1).getValues();
    for (var i = stKeys.length - 1; i >= 0; i--) {
      if (String(stKeys[i][0] || "").trim().toLowerCase() === key) {
        sheets.shStudents.deleteRow(i + 2);
        removedStudents += 1;
      }
    }
  }

  var atLast = sheets.shAttempts.getLastRow();
  if (atLast >= 2) {
    var atKeys = sheets.shAttempts.getRange(2, 3, atLast - 1, 1).getValues();
    for (var j = atKeys.length - 1; j >= 0; j--) {
      if (String(atKeys[j][0] || "").trim().toLowerCase() === key) {
        sheets.shAttempts.deleteRow(j + 2);
        removedAttempts += 1;
      }
    }
  }

  return jsonOut({ ok: true, removedStudents: removedStudents, removedAttempts: removedAttempts });
}
