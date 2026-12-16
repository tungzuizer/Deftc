// ============================================================================
// CẤU HÌNH ĐỒNG BỘ GOOGLE SHEETS & TÀI KHOẢN ADMIN — FTC BIOBUZZ™ TU13
// ============================================================================
// Hướng dẫn nhanh:
//   - Nếu bạn muốn mọi học sinh vào trực tiếp link GitHub Pages đều tự đồng bộ
//     về Google Sheet mà KHÔNG cần dùng link mời (?sync=...), hãy dán URL Web App
//     Google Apps Script vào `defaultSyncUrl` bên dưới rồi commit & push lên GitHub!
//   - Hoặc bạn cũng có thể dán trực tiếp trong trang Admin -> tab "Cài đặt & Đồng bộ"
//     rồi bấm "Sao chép link mời học sinh" để gửi vào nhóm Zalo/Messenger đội.
// ============================================================================

window.FTC_SYNC_CONFIG = {
  // Dán URL Google Apps Script Web App dạng "https://script.google.com/macros/s/.../exec"
  defaultSyncUrl: "",

  // Tài khoản Admin mặc định (có thể đổi mật khẩu trực tiếp trong trang Admin)
  // Tên đăng nhập: admin | Mật khẩu mặc định: FTC2027
  defaultAdminUser: "admin",
  defaultAdminPassHash: "b45f0cead5595a80bc06523df122d43a0ec6f8e295ee0a91f841d5bc81c5a5b0"
};
