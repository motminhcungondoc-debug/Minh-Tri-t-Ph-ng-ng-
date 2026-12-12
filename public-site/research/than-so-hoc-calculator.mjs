const MASTER_NUMBERS = new Set([11, 22, 33]);
const VOWELS = new Set(['A', 'E', 'I', 'O', 'U', 'Y']);

export function digitSum(value) {
  return String(value).replace(/[^0-9]/g, '').split('').reduce((sum, digit) => sum + Number(digit), 0);
}

export function reduceNumber(value, preserveMaster = true) {
  if (!Number.isInteger(value) || value < 0) throw new TypeError('value must be a non-negative integer');
  let current = value;
  while (current > 9 && !(preserveMaster && MASTER_NUMBERS.has(current))) {
    current = digitSum(current);
  }
  return current;
}

export function normalizeVietnameseName(value) {
  return String(value ?? '')
    .toLocaleUpperCase('vi-VN')
    .replace(/Đ/g, 'D')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Z ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function pythagoreanValue(letter) {
  return ((letter.charCodeAt(0) - 65) % 9) + 1;
}

export function calculateDateNumbers(isoDate, targetYear = new Date().getFullYear()) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate ?? ''));
  if (!match) throw new TypeError('invalid date: use YYYY-MM-DD');
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const check = new Date(0);
  check.setUTCFullYear(year, month - 1, day);
  check.setUTCHours(0, 0, 0, 0);
  if (year < 1 || check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
    throw new RangeError('invalid date: not a real Gregorian calendar date');
  }
  if (!Number.isInteger(targetYear) || targetYear < 1900 || targetYear > 2200) {
    throw new RangeError('invalid target year: choose a year from 1900 to 2200');
  }
  const lifePathRaw = digitSum(match[1] + match[2] + match[3]);
  const attitudeRaw = day + month;
  const personalYearRaw = day + month + digitSum(targetYear);
  return {
    isoDate: String(isoDate),
    targetYear,
    lifePathRaw,
    lifePath: reduceNumber(lifePathRaw),
    birthdayRaw: day,
    birthday: reduceNumber(day),
    attitudeRaw,
    attitude: reduceNumber(attitudeRaw),
    personalYearRaw,
    personalYear: reduceNumber(personalYearRaw)
  };
}

export function calculateNameNumbers(fullName) {
  const normalizedName = normalizeVietnameseName(fullName);
  if (!normalizedName) throw new TypeError('name must contain at least one letter');
  const letterValues = [...normalizedName.replace(/\s/g, '')].map(letter => ({ letter, value: pythagoreanValue(letter), vowel: VOWELS.has(letter) }));
  const expressionRaw = letterValues.reduce((sum, item) => sum + item.value, 0);
  const soulUrgeRaw = letterValues.filter(item => item.vowel).reduce((sum, item) => sum + item.value, 0);
  const personalityRaw = letterValues.filter(item => !item.vowel).reduce((sum, item) => sum + item.value, 0);
  return {
    normalizedName,
    letterValues,
    expressionRaw,
    expression: reduceNumber(expressionRaw),
    soulUrgeRaw,
    soulUrge: reduceNumber(soulUrgeRaw),
    personalityRaw,
    personality: reduceNumber(personalityRaw)
  };
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function numberCard(label, value, raw) {
  const master = MASTER_NUMBERS.has(value) ? '<small>Số chủ được giữ</small>' : '';
  return '<div class="calc-value"><span>' + label + '</span><b>' + value + '</b><small>Tổng gốc: ' + raw + '</small>' + master + '</div>';
}

function attachCalculator() {
  const form = document.getElementById('numberCalcForm');
  const result = document.getElementById('numberCalcResult');
  if (!form || !result) return;
  const targetYear = form.elements.namedItem('targetYear');
  if (targetYear && !targetYear.value) targetYear.value = String(new Date().getFullYear());
  form.addEventListener('submit', event => {
    event.preventDefault();
    try {
      const date = calculateDateNumbers(form.elements.namedItem('birthDate').value, Number(targetYear.value));
      const fullName = form.elements.namedItem('fullName').value.trim();
      const name = fullName ? calculateNameNumbers(fullName) : null;
      const dateCards = [
        numberCard('Đường đời', date.lifePath, date.lifePathRaw),
        numberCard('Ngày sinh', date.birthday, date.birthdayRaw),
        numberCard('Thái độ', date.attitude, date.attitudeRaw),
        numberCard('Năm cá nhân ' + date.targetYear, date.personalYear, date.personalYearRaw)
      ].join('');
      const nameCards = name ? '<h3>Chỉ số theo tên: ' + escapeHtml(name.normalizedName) + '</h3><div class="calc-values">' + [
        numberCard('Biểu đạt', name.expression, name.expressionRaw),
        numberCard('Linh hồn', name.soulUrge, name.soulUrgeRaw),
        numberCard('Nhân cách', name.personality, name.personalityRaw)
      ].join('') + '</div><p class="calc-note">Nguyên âm theo quy ước của trang: A, E, I, O, U, Y. Bảng quy đổi chỉ dùng chữ Latin sau khi chuẩn hóa tên tiếng Việt.</p>' : '';
      result.innerHTML = '<h3>Kết quả tính có thể tái lập</h3><p>Ngày sinh: <b>' + escapeHtml(date.isoDate) + '</b> · Năm cá nhân: <b>' + date.targetYear + '</b></p><div class="calc-values">' + dateCards + '</div>' + nameCards + '<p class="calc-note">Đây là kết quả số học theo quy ước Pythagore đã công bố; không phải phép đo khoa học, chẩn đoán hoặc dự báo chắc chắn.</p>';
      result.hidden = false;
    } catch (error) {
      result.textContent = error.message;
      result.hidden = false;
    }
  });
  form.addEventListener('reset', () => {
    queueMicrotask(() => { result.hidden = true; result.textContent = ''; });
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attachCalculator, { once: true });
  else attachCalculator();
}
