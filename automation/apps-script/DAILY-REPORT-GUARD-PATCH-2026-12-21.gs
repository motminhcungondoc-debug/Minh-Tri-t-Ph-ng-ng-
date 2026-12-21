/**
 * MINH TRIET — DAILY FOUNDER REPORT PATCH
 * Date: 2026-12-21
 *
 * Replace the existing guiBaoCaoSangHangNgay() with this version.
 * Add caiDatLichBaoCaoHangNgay() and run it ONCE from the Apps Script editor.
 *
 * Preserves existing sheet tabs and A:G data. Reads:
 * A = topic, E = final AI content, F = Notion status, G = GitHub status.
 * It does NOT treat a single checkmark as proof of a completed/approved item.
 */

const MT_REPORT_EMAIL = 'motminhcungon.doc@gmail.com';
const MT_REPORT_TZ = 'Asia/Ho_Chi_Minh';
const MT_REPORT_HANDLER = 'guiBaoCaoSangHangNgay';
const MT_REPORT_HOUR = 7;

function caiDatLichBaoCaoHangNgay() {
  // Only replace triggers for this one report handler; leave the work-queue trigger intact.
  ScriptApp.getProjectTriggers().forEach(function(trigger) {
    if (trigger.getHandlerFunction() === MT_REPORT_HANDLER) {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  ScriptApp.newTrigger(MT_REPORT_HANDLER)
    .timeBased()
    .everyDays(1)
    .atHour(MT_REPORT_HOUR)
    .inTimezone(MT_REPORT_TZ)
    .create();

  Logger.log('Đã cài một trigger báo cáo hằng ngày vào khung 07:00–08:00, múi giờ Asia/Ho_Chi_Minh.');
}

function guiBaoCaoSangHangNgay() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    Logger.log('Bỏ qua: một tiến trình báo cáo khác đang chạy.');
    return;
  }

  try {
    var today = Utilities.formatDate(new Date(), MT_REPORT_TZ, 'yyyy-MM-dd');
    var props = PropertiesService.getScriptProperties();
    var sentKey = 'MT_DAILY_REPORT_SENT_' + today;

    if (props.getProperty(sentKey)) {
      Logger.log('Bỏ qua: báo cáo ngày ' + today + ' đã được gửi.');
      return;
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Trang tính1');
    if (!sheet) throw new Error('Không tìm thấy tab "Trang tính1".');

    var lastRow = sheet.getLastRow();
    var rows = lastRow >= 2
      ? sheet.getRange(2, 1, lastRow - 1, 7).getDisplayValues()
      : [];

    var totalTopics = 0;
    var hasFinalContent = 0;
    var notionMarked = 0;
    var githubMarked = 0;
    var bothMarked = 0;
    var failedRows = 0;
    var waitingRows = 0;
    var completedExamples = [];

    rows.forEach(function(row, index) {
      var topic = String(row[0] || '').trim();   // A
      var finalText = String(row[4] || '').trim(); // E
      var notionStatus = String(row[5] || '').trim(); // F
      var githubStatus = String(row[6] || '').trim(); // G

      if (!topic) return;
      totalTopics++;

      var hasContent = finalText.length > 0 && !/^(lỗi|error|❌)/i.test(finalText);
      var notionError = /❌|lỗi|error/i.test(notionStatus);
      var githubError = /❌|lỗi|error/i.test(githubStatus);
      var notionOk = /DRAFT_OK\\s*\\||đã đẩy sang notion|notion.*(?:success|đã đẩy)/i.test(notionStatus) && !notionError;
      var githubOk = /DRAFT_GITHUB_OK\\s*\\||đã đẩy github|github.*(?:success|đã đẩy)/i.test(githubStatus) && !githubError;

      if (hasContent) hasFinalContent++;
      if (notionOk) notionMarked++;
      if (githubOk) githubMarked++;
      if (notionOk && githubOk && hasContent) {
        bothMarked++;
        completedExamples.push('• Dòng ' + (index + 2) + ': ' + topic.substring(0, 90));
      } else {
        waitingRows++;
      }
      if (notionError || githubError || /^(lỗi|error|❌)/i.test(finalText)) failedRows++;
    });

    var topFive = completedExamples.slice(-5);
    var subject = '[MINH TRIẾT] Báo cáo điều hành Founder — ' + today;
    var body = [
      'MINH TRIẾT PHƯƠNG ĐÔNG — BÁO CÁO ĐIỀU HÀNH',
      'Ngày: ' + today + ' (Asia/Ho_Chi_Minh)',
      '',
      '1. HÀNG ĐỢI NỘI DUNG',
      '• Chủ đề có dữ liệu: ' + totalTopics,
      '• Có nội dung tại cột E: ' + hasFinalContent,
      '• Cột F ghi nhận trạng thái Notion thành công: ' + notionMarked,
      '• Cột G ghi nhận trạng thái GitHub thành công: ' + githubMarked,
      '• Có nội dung và cả hai cột F/G ghi nhận thành công: ' + bothMarked,
      '• Còn thiếu ít nhất một bước: ' + waitingRows,
      '• Có trạng thái lỗi được ghi nhận: ' + failedRows,
      '',
      '2. NỘI DUNG CÓ CẢ HAI TRẠNG THÁI',
      topFive.length ? topFive.join('\n') : '(Chưa có dòng nào thỏa điều kiện cột E + F + G.)',
      '',
      '3. KIỂM SOÁT CHẤT LƯỢNG',
      '• Dấu trạng thái trong Sheet chỉ là trạng thái được ghi nhận, chưa thay thế việc mở và kiểm tra từng trang Notion/commit GitHub.',
      '• Sheet hiện chưa có cột QA độc lập và Founder approval; vì vậy KHÔNG thể kết luận số bài đã được nghiệm thu hoặc được phép xuất bản.',
      '• Không dùng tổng số trên đây làm số lượng sản phẩm đã bán hoặc doanh thu.',
      '',
      '4. GIỚI HẠN DỮ LIỆU',
      'Báo cáo chỉ đọc tab Trang tính1 và các cột A, E, F, G. Không đọc hoặc gửi token, mật khẩu hay dữ liệu riêng tư.',
      '',
      'Google Sheet: ' + ss.getUrl(),
      '',
      'Ghi chú: Nếu trạng thái ở cột F/G chưa có ID/URL đích thì cần kiểm tra trực tiếp Notion/GitHub trước khi nghiệm thu.'
    ].join('\n');

    MailApp.sendEmail({
      to: MT_REPORT_EMAIL,
      subject: subject,
      body: body,
      name: 'Minh Triết Phương Đông — Báo cáo điều hành'
    });

    // Set the idempotency key only after MailApp succeeds.
    props.setProperty(sentKey, new Date().toISOString());
    Logger.log('Đã gửi báo cáo ngày ' + today + ' tới ' + MT_REPORT_EMAIL);
  } finally {
    lock.releaseLock();
  }
}
