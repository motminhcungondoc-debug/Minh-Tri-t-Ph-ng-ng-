/**
 * MINH TRIET — DAILY FOUNDER REPORT (GUARDED)
 * Version: 2026-12-21-v2
 *
 * Two independent entry points:
 *   guiBaoCaoSangHangNgay()       — scheduled daily report; idempotency guard applies.
 *   guiBaoCaoSangHangNgay_Thu()  — manual TEST email; does not consume the daily key.
 *
 * Reads only Trang tính1 columns A, E, F, G. Does not write to the Sheet.
 * IMPORTANT: MailApp + PropertiesService cannot provide a true atomic exactly-once
 * transaction. This version records SENDING before sending and moves to SENT only
 * after MailApp returns. If execution stops in the middle, state remains SENDING;
 * the function will NOT automatically resend. Check the inbox before manual recovery.
 */

var MTDR_EMAIL = 'motminhcungon.doc@gmail.com';
var MTDR_TZ = 'Asia/Ho_Chi_Minh';
var MTDR_HANDLER = 'guiBaoCaoSangHangNgay';
var MTDR_HOUR = 7;
var MTDR_STATE_PREFIX = 'MT_DAILY_REPORT_STATE_';
var MTDR_TEST_LOCK = 'MT_DAILY_REPORT_TEST_LOCK';

function caiDatLichBaoCaoHangNgay() {
  // Create the replacement first. If creation fails, the old schedule remains intact.
  var newTrigger = ScriptApp.newTrigger(MTDR_HANDLER)
    .timeBased()
    .everyDays(1)
    .atHour(MTDR_HOUR)
    .inTimezone(MTDR_TZ)
    .create();

  // Only remove duplicate/old triggers for this report handler.
  // Queue/worker triggers (e.g. tuDongLamViecKhiNgu) are not touched.
  ScriptApp.getProjectTriggers().forEach(function(trigger) {
    if (trigger.getHandlerFunction() === MTDR_HANDLER &&
        trigger.getUniqueId() !== newTrigger.getUniqueId()) {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  Logger.log('Đã tạo trigger báo cáo 07:00–08:00 ' + MTDR_TZ +
    '; giữ nguyên trigger của các hàm khác.');
}

function guiBaoCaoSangHangNgay() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    throw new Error('Không lấy được khóa báo cáo trong 30 giây. Không gửi email; kiểm tra Executions và chạy lại thủ công nếu cần.');
  }

  try {
    var day = Utilities.formatDate(new Date(), MTDR_TZ, 'yyyy-MM-dd');
    var props = PropertiesService.getScriptProperties();
    var key = MTDR_STATE_PREFIX + day;
    var state = props.getProperty(key) || '';

    if (state.indexOf('SENT|') === 0) {
      Logger.log('Đã gửi báo cáo ngày ' + day + '; bỏ qua lần chạy lặp.');
      return;
    }
    if (state.indexOf('SENDING|') === 0 || state.indexOf('REVIEW|') === 0) {
      throw new Error('Báo cáo ngày ' + day + ' đang ở trạng thái ' + state +
        '. Không tự gửi lại để tránh email trùng. Kiểm tra hộp thư trước khi khôi phục.');
    }

    var report = mtBuildDailyReport_();
    // Write-ahead state: a timeout after sending must not cause an automatic duplicate.
    props.setProperty(key, 'SENDING|' + new Date().toISOString());

    try {
      MailApp.sendEmail({
        to: MTDR_EMAIL,
        subject: report.subject,
        body: report.body,
        name: 'Minh Triết Phương Đông — Báo cáo điều hành'
      });
      props.setProperty(key, 'SENT|' + new Date().toISOString());
      Logger.log('MailApp đã nhận lệnh gửi báo cáo ngày ' + day + ' tới ' + MTDR_EMAIL);
    } catch (sendError) {
      // The send result may be ambiguous if the execution was interrupted.
      // Fail closed: do not retry automatically.
      props.setProperty(key, 'REVIEW|' + new Date().toISOString() +
        '|error=' + String(sendError.message || sendError).substring(0, 300));
      throw sendError;
    }
  } finally {
    lock.releaseLock();
  }
}

/**
 * Manual test: sends a clearly labelled test email to MTDR_EMAIL.
 * Does not read/write the daily SENT/SENDING state and cannot consume the daily slot.
 */
function guiBaoCaoSangHangNgay_Thu() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    throw new Error('Đang có tiến trình khác chạy. Chưa gửi email thử; hãy thử lại sau.');
  }
  try {
    var report = mtBuildDailyReport_();
    MailApp.sendEmail({
      to: MTDR_EMAIL,
      subject: '[KIỂM TRA — KHÔNG PHẢI BÁO CÁO ĐỊNH KỲ] ' + report.subject,
      body: 'ĐÂY LÀ EMAIL KIỂM TRA THỦ CÔNG. Email này không đánh dấu báo cáo định kỳ đã gửi.\n\n' + report.body,
      name: 'Minh Triết Phương Đông — Kiểm tra báo cáo'
    });
    Logger.log('Đã gọi MailApp gửi email KIỂM TRA tới ' + MTDR_EMAIL);
  } finally {
    lock.releaseLock();
  }
}

function mtBuildDailyReport_() {
  var day = Utilities.formatDate(new Date(), MTDR_TZ, 'yyyy-MM-dd');
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Không xác định được Google Spreadsheet đang liên kết.');
  var sheet = ss.getSheetByName('Trang tính1');
  if (!sheet) throw new Error('Không tìm thấy tab "Trang tính1". Không gửi báo cáo.');

  var lastRow = sheet.getLastRow();
  var rows = lastRow >= 2 ? sheet.getRange(2, 1, lastRow - 1, 7).getDisplayValues() : [];
  var total = 0, contentCount = 0, notionCount = 0, githubCount = 0;
  var bothCount = 0, failedCount = 0, waitingCount = 0;
  var examples = [];

  rows.forEach(function(row, index) {
    var topic = String(row[0] || '').trim();
    if (!topic) return;
    total++;

    var finalText = String(row[4] || '').trim();
    var notionStatus = String(row[5] || '').trim();
    var githubStatus = String(row[6] || '').trim();

    var hasContent = finalText.length > 0 && !/^(lỗi|error|❌|blocked:)/i.test(finalText);
    var notionError = /❌|lỗi|error|blocked:/i.test(notionStatus);
    var githubError = /❌|lỗi|error|blocked:/i.test(githubStatus);
    var notionOk = /DRAFT_OK\s*\|/i.test(notionStatus) && !notionError;
    var githubOk = /DRAFT_GITHUB_OK\s*\|/i.test(githubStatus) && !githubError;

    if (hasContent) contentCount++;
    if (notionOk) notionCount++;
    if (githubOk) githubCount++;
    if (notionOk && githubOk && hasContent) {
      bothCount++;
      examples.push('• Dòng ' + (index + 2) + ': ' + topic.substring(0, 90));
    } else {
      waitingCount++;
    }
    if (notionError || githubError || /^(lỗi|error|❌|blocked:)/i.test(finalText)) failedCount++;
  });

  var subject = 'Báo cáo sáng nay — MINH TRIẾT — ' + day;
  var body = [
    'MINH TRIẾT PHƯƠNG ĐÔNG — BÁO CÁO ĐIỀU HÀNH',
    'Ngày: ' + day + ' (' + MTDR_TZ + ')',
    '',
    '1. HÀNG ĐỢI NỘI DUNG',
    '• Chủ đề có dữ liệu: ' + total,
    '• Có nội dung tại cột E: ' + contentCount,
    '• Cột F có mã DRAFT_OK: ' + notionCount,
    '• Cột G có mã DRAFT_GITHUB_OK: ' + githubCount,
    '• Có nội dung và cả hai trạng thái F/G: ' + bothCount,
    '• Còn thiếu ít nhất một bước: ' + waitingCount,
    '• Có trạng thái lỗi/blocked: ' + failedCount,
    '',
    '2. TỐI ĐA 5 DÒNG CÓ CẢ HAI TRẠNG THÁI',
    examples.length ? examples.slice(-5).join('\n') : '(Chưa có dòng nào thỏa điều kiện.)',
    '',
    '3. KIỂM SOÁT CHẤT LƯỢNG',
    '• DRAFT_OK chỉ là trạng thái ghi nhận; không chứng minh trang Notion/commit còn tồn tại hoặc nội dung đã được kiểm tra.',
    '• DRAFT_GITHUB_OK chỉ là trạng thái ghi nhận; không đồng nghĩa đã merge, deploy hoặc xuất bản.',
    '• Chưa có QA độc lập và Founder approval trong phép đếm này; không kết luận bài đã nghiệm thu.',
    '• Không dùng các số liệu này làm số sản phẩm bán được hoặc doanh thu.',
    '',
    '4. PHẠM VI',
    'Chỉ đọc tab Trang tính1, cột A, E, F, G. Không sửa Sheet; không đọc/gửi token, mật khẩu hay dữ liệu riêng tư.',
    'Google Sheet: ' + ss.getUrl(),
    '',
    'Lưu ý: Báo cáo là thống kê trạng thái trong Sheet, không phải xác minh trực tiếp Notion/GitHub.'
  ].join('\n');

  return { subject: subject, body: body };
}

/**
 * Read-only diagnostic. Run manually; result appears in Apps Script execution log.
 */
function xemTrangThaiBaoCaoHangNgay() {
  var day = Utilities.formatDate(new Date(), MTDR_TZ, 'yyyy-MM-dd');
  var state = PropertiesService.getScriptProperties()
    .getProperty(MTDR_STATE_PREFIX + day) || '(chưa có trạng thái)';
  Logger.log('Ngày ' + day + ': ' + state);
  ScriptApp.getProjectTriggers().forEach(function(trigger) {
    if (trigger.getHandlerFunction() === MTDR_HANDLER) {
      Logger.log('Report trigger: ' + trigger.getUniqueId());
    }
  });
}
