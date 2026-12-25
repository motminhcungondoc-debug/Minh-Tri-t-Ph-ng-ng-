/**
 * MINH TRIET — SAFE WORKFLOW OVERRIDES
 * Append this file after the existing Mã.gs functions, or replace the matching
 * function bodies with these versions. In Apps Script V8, the later declarations
 * take precedence. Test in the linked project before enabling triggers.
 *
 * Script Properties required (never put values in Sheet cells or source code):
 * OPENROUTER_API_KEY
 * NOTION_TOKEN
 * NOTION_PARENT_PAGE_ID
 * GITHUB_TOKEN
 * GITHUB_CONTENT_BRANCH   (must be a non-production branch such as work/minh-triet-drafts)
 *
 * Existing sheet columns preserved:
 * A topic | D internal AI research | E cleaned JSON draft | F Notion draft status
 * G GitHub draft-branch status | H Founder approval (exact word DUYET)
 */

function mtCallFreeAi_(apiKey, prompt) {
  if (!apiKey) throw new Error("Thiếu OPENROUTER_API_KEY trong Script Properties.");
  var url = "https://openrouter.ai/api/v1/chat/completions";
  var response = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    headers: {
      "Authorization": "Bearer " + apiKey,
      "Accept": "application/json",
      "HTTP-Referer": "https://minh-triet-phuong-dong-public.onrender.com/",
      "X-Title": "Minh Triet Phuong Dong"
    },
    payload: JSON.stringify({
      model: "openrouter/free",
      messages: [{ role: "user", content: String(prompt || "") }],
      temperature: 0.2,
      max_tokens: 5000
    }),
    muteHttpExceptions: true
  });
  var code = response.getResponseCode();
  if (code !== 200) {
    // Free-only: fail closed. Never retry against a paid model or a paid fallback.
    throw new Error("OpenRouter free route HTTP " + code + ". Dừng tại đây; không tự chuyển sang model trả phí. " + response.getContentText().substring(0, 240));
  }
  var data = JSON.parse(response.getContentText());
  var message = data && data.choices && data.choices[0] && data.choices[0].message;
  if (!message || typeof message.content !== "string" || !message.content.trim()) {
    throw new Error("OpenRouter trả về phản hồi rỗng/không đúng cấu trúc.");
  }
  return message.content.trim();
}

function mtSafeProperty_(key) {
  return PropertiesService.getScriptProperties().getProperty(key) || "";
}

function mtSafeSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Trang tính1");
  if (!sheet) throw new Error('Không tìm thấy tab "Trang tính1".');
  if (!String(sheet.getRange(1, 8).getValue() || "").trim()) {
    sheet.getRange(1, 8).setValue("FOUNDER_APPROVAL");
  }
  return sheet;
}

function mtSafeSetStatus_(sheet, row, col, text) {
  sheet.getRange(row, col).setValue(String(text).substring(0, 1800));
}

function mtSafeParseJson_(raw) {
  var text = String(raw || "").trim();
  var match = text.match(/```json\s*([\s\S]*?)\s*```/i);
  if (match && match[1]) text = match[1].trim();
  return JSON.parse(text);
}

function mtSafeStripPublicReferences_(value) {
  if (Array.isArray(value)) return value.map(mtSafeStripPublicReferences_);
  if (!value || typeof value !== "object") return value;
  var blocked = /^(sources?|citations?|references?|bibliography|source_urls?|source_ids?|raw_sources?)$/i;
  var clean = {};
  Object.keys(value).forEach(function(key) {
    if (!blocked.test(key)) clean[key] = mtSafeStripPublicReferences_(value[key]);
  });
  return clean;
}

function xuLyMotDong(dong) {
  var sheet = mtSafeSheet_();
  var row = Number(dong || layDongHienTai());
  var topic = String(sheet.getRange(row, 1).getValue() || "").trim();
  var existing = String(sheet.getRange(row, 5).getValue() || "").trim();
  if (!topic) return false;
  if (existing && !/^(lỗi ai|blocked:)/i.test(existing)) return existing;

  var apiKey = mtSafeProperty_("OPENROUTER_API_KEY");
  if (!apiKey) {
    mtSafeSetStatus_(sheet, row, 5, "BLOCKED: thiếu Script Property OPENROUTER_API_KEY; không đọc khóa từ CAUHINH.");
    return false;
  }

  try {
    var internalResearch = traCuuNguonQuocTe(topic.substring(0, 60));
    var researchPrompt = [
      "Bạn là trợ lý nghiên cứu nội bộ của Minh Triết Phương Đông.",
      "Chủ đề: " + topic,
      "Ghi chú tham khảo nội bộ (chỉ dùng để kiểm tra, không sao chép vào bản public): " + internalResearch,
      "Tách dữ kiện, quy ước truyền thống, giả thuyết dự án và câu hỏi cần xác minh.",
      "Không bịa nguồn, không gán diễn giải huyền học thành khoa học thực nghiệm."
    ].join("\n");
    var research = mtCallFreeAi_(apiKey, researchPrompt);
    sheet.getRange(row, 4).setValue("OPENROUTER — BẢN NGHIÊN CỨU NỘI BỘ\n" + research);

    var finalPrompt = [
      "Biên soạn một bản nháp JSON tiếng Việt cho Minh Triết Phương Đông.",
      "Chủ đề: " + topic,
      "Chất liệu nội bộ đã nghiên cứu: " + research,
      "Chỉ trả về một JSON object hợp lệ, không markdown fence.",
      "Không đưa URL, source ID, bibliography, citations, danh mục nguồn hoặc raw research vào JSON public.",
      "Không khẳng định dự báo định mệnh; không chẩn đoán y tế/tâm lý; không hứa hẹn tài chính.",
      "Tách rõ dữ kiện, diễn giải truyền thống, giả thuyết và câu hỏi phản tư.",
      "Nếu thiếu căn cứ, ghi rõ giới hạn thay vì tự lấp chỗ trống."
    ].join("\n");
    var raw = mtCallFreeAi_(apiKey, finalPrompt);
    var parsed = mtSafeParseJson_(raw);
    var cleaned = mtSafeStripPublicReferences_(parsed);
    var finalJson = JSON.stringify(cleaned, null, 2);
    sheet.getRange(row, 5).setValue(finalJson);
    return finalJson;
  } catch (e) {
    mtSafeSetStatus_(sheet, row, 5, "Lỗi AI/JSON: " + e.message);
    Logger.log("xuLyMotDong row " + row + ": " + e.message);
    return false;
  }
}

function daySangNotion(dongChiDinh) {
  var sheet = mtSafeSheet_();
  var row = Number(dongChiDinh || layDongHienTai());
  var topic = String(sheet.getRange(row, 1).getValue() || "").trim();
  var content = String(sheet.getRange(row, 5).getValue() || "").trim();
  var current = String(sheet.getRange(row, 6).getValue() || "").trim();
  if (!topic || !content || /^(lỗi|blocked:)/i.test(content)) return false;
  if (/DRAFT_OK\s*\|/i.test(current)) return true;

  var token = mtSafeProperty_("NOTION_TOKEN");
  var parentId = mtSafeProperty_("NOTION_PARENT_PAGE_ID");
  if (!token || !parentId) {
    mtSafeSetStatus_(sheet, row, 6, "BLOCKED: cần Script Properties NOTION_TOKEN và NOTION_PARENT_PAGE_ID.");
    return false;
  }

  var chunks = [];
  for (var i = 0; i < content.length; i += 1800) {
    chunks.push({
      object: "block",
      type: "paragraph",
      paragraph: { rich_text: [{ type: "text", text: { content: content.substring(i, i + 1800) } }] }
    });
  }
  if (chunks.length > 90) {
    mtSafeSetStatus_(sheet, row, 6, "BLOCKED: nội dung vượt 90 block; cần chia nhỏ trước khi gửi Notion.");
    return false;
  }

  var url = "https://api.notion.com/v1/pages";
  var response = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    headers: {
      "Authorization": "Bearer " + token,
      "Notion-Version": "2022-06-28"
    },
    payload: JSON.stringify({
      parent: { page_id: parentId },
      properties: {
        title: { title: [{ text: { content: "[BẢN NHÁP] " + topic.substring(0, 180) } }] }
      },
      children: chunks
    }),
    muteHttpExceptions: true
  });
  var status = response.getResponseCode();
  if (status !== 200 && status !== 201) {
    mtSafeSetStatus_(sheet, row, 6, "ERROR: Notion HTTP " + status + " — " + response.getContentText().substring(0, 300));
    return false;
  }
  var result = JSON.parse(response.getContentText());
  if (!result.id || !result.url) {
    mtSafeSetStatus_(sheet, row, 6, "ERROR: Notion response thiếu page ID/URL; cần kiểm tra thủ công.");
    return false;
  }
  mtSafeSetStatus_(sheet, row, 6, "DRAFT_OK | id=" + result.id + " | url=" + result.url);
  return true;
}

function dayLenGitHub(dongChiDinh) {
  var sheet = mtSafeSheet_();
  var row = Number(dongChiDinh || layDongHienTai());
  var approval = String(sheet.getRange(row, 8).getValue() || "").trim().toUpperCase();
  var content = String(sheet.getRange(row, 5).getValue() || "").trim();
  if (!content || /^(lỗi|blocked:)/i.test(content)) return false;

  if (approval !== "DUYET") {
    mtSafeSetStatus_(sheet, row, 7, "WAIT_APPROVAL: chỉ lưu nháp; Founder ghi DUYET ở cột H mới được đẩy lên branch làm việc.");
    return false;
  }

  var token = mtSafeProperty_("GITHUB_TOKEN");
  var branch = mtSafeProperty_("GITHUB_CONTENT_BRANCH").trim();
  if (!token || !/^(work|draft|feature)\/[A-Za-z0-9._/-]+$/.test(branch) || /(^|\/)(main|master|release|production)(\/|$)/i.test(branch)) {
    mtSafeSetStatus_(sheet, row, 7, "BLOCKED: cần GITHUB_TOKEN và GITHUB_CONTENT_BRANCH dạng work/... hoặc draft/...; không cho phép main/release.");
    return false;
  }

  var object;
  try {
    object = mtSafeParseJson_(content);
  } catch (e) {
    mtSafeSetStatus_(sheet, row, 7, "BLOCKED: nội dung E không phải JSON hợp lệ; chưa gửi GitHub.");
    return false;
  }

  var path = "data/drafts/minh-triet-row-" + row + ".json";
  var encodedPath = path.split("/").map(encodeURIComponent).join("/");
  var url = "https://api.github.com/repos/motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-/contents/" + encodedPath;
  var headers = {
    "Authorization": "Bearer " + token,
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28"
  };

  var sha = null;
  var getRes = UrlFetchApp.fetch(url + "?ref=" + encodeURIComponent(branch), {
    method: "get", headers: headers, muteHttpExceptions: true
  });
  if (getRes.getResponseCode() === 200) {
    sha = JSON.parse(getRes.getContentText()).sha || null;
  } else if (getRes.getResponseCode() !== 404) {
    mtSafeSetStatus_(sheet, row, 7, "ERROR: GitHub GET HTTP " + getRes.getResponseCode());
    return false;
  }

  var body = {
    message: "Save reviewed Minh Triet draft for row " + row,
    content: Utilities.base64Encode(Utilities.newBlob(JSON.stringify(object, null, 2)).getBytes()),
    branch: branch
  };
  if (sha) body.sha = sha;

  var putRes = UrlFetchApp.fetch(url, {
    method: "put",
    contentType: "application/json",
    headers: headers,
    payload: JSON.stringify(body),
    muteHttpExceptions: true
  });
  var putCode = putRes.getResponseCode();
  if (putCode !== 200 && putCode !== 201) {
    mtSafeSetStatus_(sheet, row, 7, "ERROR: GitHub PUT HTTP " + putCode + " — " + putRes.getContentText().substring(0, 250));
    return false;
  }
  var saved = JSON.parse(putRes.getContentText());
  var commitSha = saved.commit && saved.commit.sha ? saved.commit.sha : "";
  var fileSha = saved.content && saved.content.sha ? saved.content.sha : "";
  var htmlUrl = saved.content && saved.content.html_url ? saved.content.html_url : "";
  mtSafeSetStatus_(sheet, row, 7, "DRAFT_GITHUB_OK | branch=" + branch + " | commit=" + commitSha + " | file=" + fileSha + " | url=" + htmlUrl);
  return true;
}

function tuDongLamViecKhiNgu() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(25000)) return;
  try {
    var sheet = mtSafeSheet_();
    var last = sheet.getLastRow();
    for (var row = 2; row <= last; row++) {
      var topic = String(sheet.getRange(row, 1).getValue() || "").trim();
      if (!topic) continue;
      var content = String(sheet.getRange(row, 5).getValue() || "").trim();
      var notion = String(sheet.getRange(row, 6).getValue() || "").trim();
      var github = String(sheet.getRange(row, 7).getValue() || "").trim();
      var approval = String(sheet.getRange(row, 8).getValue() || "").trim().toUpperCase();

      if (!content || /^(lỗi ai|blocked:)/i.test(content)) {
        var generated = xuLyMotDong(row);
        if (generated) daySangNotion(row);
        return;
      }
      if (!notion && content) {
        daySangNotion(row);
        return;
      }
      if (/DRAFT_OK\s*\|/i.test(notion) && approval === "DUYET" && !/DRAFT_GITHUB_OK\s*\|/i.test(github)) {
        dayLenGitHub(row);
        return;
      }
    }
    Logger.log("Không có hàng đủ điều kiện; không tự tạo thêm đề bài và không tự xuất bản.");
  } catch (e) {
    Logger.log("tuDongLamViecKhiNgu: " + e.message);
  } finally {
    lock.releaseLock();
  }
}

function aiTuLenKeHoach() {
  var sheet = mtSafeSheet_();
  var apiKey = mtSafeProperty_("OPENROUTER_API_KEY");
  if (!apiKey) throw new Error("Thiếu Script Property OPENROUTER_API_KEY.");
  var last = sheet.getLastRow();
  var existing = new Set();
  var history = [];
  if (last >= 2) {
    var values = sheet.getRange(2, 1, last - 1, 1).getDisplayValues();
    values.forEach(function(row) {
      var value = String(row[0] || "").trim();
      if (!value) return;
      var key = value.toLowerCase().replace(/[^\w\u00C0-\u024F\u1E00-\u1EFF]+/g, " ").trim();
      existing.add(key);
      history.push(value.substring(0, 120));
    });
  }
  var prompt = "Đề xuất tối đa 10 đề tài nghiên cứu Minh Triết mới, không trùng các đề tài sau:\n" +
    history.slice(-30).map(function(x) { return "- " + x; }).join("\n") +
    "\nMỗi dòng một đề tài, tiếng Việt, không lời dẫn. Không tự tạo công thức chưa được thẩm định.";
  var raw = mtCallFreeAi_(apiKey, prompt);
  var lines = raw.split(/\r?\n/);
  var row = sheet.getLastRow() + 1;
  var added = 0;
  lines.forEach(function(line) {
    if (added >= 10) return;
    var topic = line.replace(/^[\d.\-*)\s]+/, "").trim();
    if (topic.length < 16) return;
    var key = topic.toLowerCase().replace(/[^\w\u00C0-\u024F\u1E00-\u1EFF]+/g, " ").trim();
    if (existing.has(key)) return;
    sheet.getRange(row, 1).setValue(topic);
    existing.add(key);
    row++;
    added++;
  });
  Logger.log("Đã thêm " + added + " đề tài mới, không trùng theo chuẩn hóa văn bản.");
  return added;
}
