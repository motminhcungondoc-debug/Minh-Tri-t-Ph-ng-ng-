(() => {
  "use strict";
  const form = document.getElementById("pshBirthForm");
  if (!form) return;

  const dateInput = document.getElementById("pshBirthDate");
  const mount = document.getElementById("pshBirthResult");
  const engine = window.MinhTrietPhatSoHoc;
  const adapterApi = window.MinhTrietPhatSoHocAdapter;

  const today = new Date();
  dateInput.max = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().slice(0, 10);

  function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined && text !== null) element.textContent = String(text);
    return element;
  }
  function append(parent, tag, className, text) {
    const element = make(tag, className, text);
    parent.appendChild(element);
    return element;
  }
  function style(element, rules) {
    Object.assign(element.style, rules);
    return element;
  }
  function clear(element) {
    element.replaceChildren();
  }

  if (!engine || !adapterApi) {
    mount.textContent = "Chưa tải được bộ tính hoặc adapter Phật Số Học. Hãy tải lại trang.";
    return;
  }

  let adapter;
  try {
    adapter = adapterApi.createAdapter(engine);
  } catch (error) {
    mount.textContent = error.message || "Phiên bản bộ tính không tương thích.";
    return;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    clear(mount);
    let result;
    try {
      result = adapter.analyze({
        fullName: "",
        birthDate: dateInput.value,
        birthHour: null,
        reflectionAnswers: {}
      });
    } catch (error) {
      mount.textContent = error && error.message ? error.message : "Không thể tạo bản đọc từ dữ liệu hiện tại.";
      return;
    }
    if (!result.isValid) {
      mount.textContent = result.errors.join(" ");
      return;
    }

    const report = result.report;
    const analysis = report.date_analysis;
    const sheet = append(mount, "article", "psh-reading-sheet");
    append(sheet, "div", "eyebrow",
      "MINH TRIẾT PHƯƠNG ĐÔNG · PHẬT SỐ HỌC 佛數學 · PHƯƠNG PHÁP " + analysis.method_version);
    append(sheet, "h4", "", "Bản đọc mô tả chữ số và gợi mở tự quán");

    const date = new Date(result.normalizedInput.birthDate + "T00:00:00Z");
    const dateText = new Intl.DateTimeFormat("vi-VN", {
      day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
    }).format(date);
    const dateLine = append(sheet, "p");
    append(dateLine, "b", "", "Ngày nhập: ");
    dateLine.appendChild(document.createTextNode(dateText));
    append(sheet, "p", "",
      "Đây là phép đếm chữ số theo ngày Gregorian. Kết quả chỉ mô tả dữ liệu đầu vào, không phải dự báo số phận, tính cách, trí tuệ, sức khỏe hay tương lai.");

    append(sheet, "h4", "", "Tóm tắt phép tính");
    const stats = style(append(sheet, "div", "psh-reading-stats"), {
      display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(86px,1fr))", gap: "8px"
    });
    [
      ["S · Tổng ngày sinh", analysis.S], ["R · Căn S", analysis.R],
      ["D · Căn ngày", analysis.D], ["M · Căn tháng", analysis.M],
      ["Y · Căn năm", analysis.Y], ["Số 0", analysis.zero_count]
    ].forEach(([label, value]) => {
      const card = append(stats, "div", "psh-reading-stat");
      append(card, "span", "", label);
      append(card, "b", "", value);
    });

    append(sheet, "h4", "", "Bản đồ tần suất chữ số");
    const bars = append(sheet, "div", "psh-digit-grid");
    analysis.frequency.forEach(item => {
      const bar = append(bars, "div", "psh-digit");
      append(bar, "b", "", item.digit);
      append(bar, "span", "", "xuất hiện " + item.count + " lần");
    });

    append(sheet, "h4", "", "Lạc Thư · sơ đồ truyền thống");
    append(sheet, "p", "",
      "Lạc Thư là lớp biểu tượng số học truyền thống Trung Hoa, không phải giáo lý Phật giáo và không phải phép đo khoa học. Bảng dưới đây chỉ đặt tần suất các chữ số 1–9 vào bố cục Lạc Thư đã cố định của dự án; số 0 được báo riêng.");
    const grid = style(append(sheet, "div", "psh-lo-shu-grid"), {
      display: "grid", gridTemplateColumns: "repeat(3,minmax(64px,1fr))",
      gap: "8px", maxWidth: "320px"
    });
    report.lo_shu_grid.forEach(cell => {
      const box = style(append(grid, "div", "psh-lo-shu-cell"), {
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", gap: "4px", padding: "12px",
        border: "1px solid #c8d2c8", borderRadius: "8px", background: "#f7f8f5"
      });
      append(box, "b", "", cell.digit).style.fontSize = "22px";
      append(box, "span", "tiny muted", cell.count + " lần");
    });
    append(sheet, "p", "tiny muted",
      "Mỗi ô hiển thị số Lạc Thư và số lần chữ số đó xuất hiện trong ngày nhập.");

    append(sheet, "h4", "", "12 trục quán chiếu của dự án");
    append(sheet, "p", "",
      "Đây là bộ câu hỏi phản tư do dự án thiết kế, không phải danh mục “12 căn cơ” được xác lập trong kinh điển. Chưa chấm điểm vì người dùng chưa trả lời bảng hỏi; không suy ra các trục này từ ngày sinh.");
    const lensList = append(sheet, "ol");
    engine.lenses.forEach(item => {
      const li = append(lensList, "li");
      append(li, "b", "", item.label + ": ");
      li.appendChild(document.createTextNode(item.description));
    });

    append(sheet, "h4", "", "Tự đánh giá 12 trục quán chiếu");
    append(sheet, "p", "",
      "Chấm theo trải nghiệm của chính bạn trong giai đoạn gần đây. Đây không phải bài kiểm tra tâm lý hay phép đo căn cơ tôn giáo. Cần trả lời ít nhất 8/12 câu để xem ba chủ đề tự phản tư nổi bật.");
    const questionnaire = append(sheet, "div", "psh-lens-questionnaire");
    engine.lenses.forEach(item => {
      const label = style(append(questionnaire, "label", "psh-lens-question"), {
        display: "grid", gridTemplateColumns: "minmax(0,1fr) 150px",
        gap: "12px", alignItems: "center", padding: "10px 0",
        borderBottom: "1px solid #e3e8e3"
      });
      const prompt = append(label, "span");
      append(prompt, "b", "", item.label);
      append(prompt, "small", "", item.question).style.display = "block";
      const select = append(label, "select");
      select.dataset.lensAnswer = item.id;
      [["", "Chưa trả lời"], ["1", "1 · Hiếm khi"], ["2", "2 · Ít khi"],
        ["3", "3 · Đôi khi"], ["4", "4 · Thường xuyên"], ["5", "5 · Gần như luôn"]]
        .forEach(([value, text]) => {
          const option = append(select, "option", "", text);
          option.value = value;
        });
    });

    const scoreButton = append(sheet, "button", "btn primary", "Xem kết quả tự đánh giá");
    scoreButton.type = "button";
    const scoreTarget = append(sheet, "div", "psh-lens-score");
    scoreTarget.setAttribute("role", "status");
    scoreTarget.setAttribute("aria-live", "polite");
    scoreButton.addEventListener("click", () => {
      const answers = Object.fromEntries(
        [...mount.querySelectorAll("[data-lens-answer]")]
          .filter(select => select.value !== "")
          .map(select => [select.dataset.lensAnswer, Number(select.value)])
      );
      const scored = engine.scoreReflectionLenses(answers);
      clear(scoreTarget);
      if (scored.status === "insufficient_data") {
        scoreTarget.textContent = scored.notice + " Đã trả lời " + scored.answered + "/12.";
        return;
      }
      append(scoreTarget, "p", "", "Ba chủ đề tự phản tư nổi bật trong câu trả lời hiện tại:");
      const list = append(scoreTarget, "ol");
      scored.results.forEach(item => {
        const li = append(list, "li");
        append(li, "b", "", item.label);
        li.appendChild(document.createTextNode(" · " + item.score + "/5 — " + item.description));
      });
      append(scoreTarget, "p", "tiny muted", scored.notice);
    });

    append(sheet, "h4", "", "Giới hạn phương pháp");
    const limits = append(sheet, "ul");
    analysis.limitations.forEach(item => append(limits, "li", "", item));
    append(sheet, "p", "",
      "Phật học được trình bày như hệ thống giáo lý và thực hành riêng; các phép số Lạc Thư, Pythagoras, Chaldean, Tử Vi và Bát Tự không được gộp thành một công thức.");

    const actions = append(sheet, "div", "psh-reading-actions");
    const printButton = append(actions, "button", "btn primary", "In / Lưu PDF");
    printButton.type = "button";
    printButton.addEventListener("click", () => window.print());
    const clearButton = append(actions, "button", "btn outline", "Xóa bản đọc");
    clearButton.type = "button";
    clearButton.addEventListener("click", () => {
      clear(mount);
      form.reset();
    });
  });
})();
