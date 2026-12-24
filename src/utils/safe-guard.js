export function safeNumber(
  value: unknown,
  fallback: number | null = null
): number | null {
  if (value === null || value === undefined) return fallback;
  const raw = String(value).trim().replace(/,/g, '.');
  if (!raw) return fallback;
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
}

export function parseVnDate(input: unknown): Date | null {
  const s = String(input ?? '').trim();
  const m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (!m) return null;

  const day = Number(m[1]);
  const month = Number(m[2]);
  const year = Number(m[3]);

  if (year < 1900 || year > 2100) return null;
  if (month < 1 || month > 12) return null;
  if (day < 1 || day > 31) return null;

  const d = new Date(year, month - 1, day, 12, 0, 0);
  if (
    d.getFullYear() !== year ||
    d.getMonth() !== month - 1 ||
    d.getDate() !== day
  ) {
    return null;
  }
  return d;
}
export function normalizeVietnameseName(input: unknown): string {
  return String(input ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();
}export function normalizeVietnameseName(input: unknown): string {
  return String(input ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();
}export function reduceNumber(
  input: number,
  keepMaster = true
): number {
  if (!Number.isFinite(input)) return 0;

  let n = Math.abs(Math.trunc(input));
  if (n === 0) return 0;

  while (n > 9) {
    if (keepMaster && [11, 22, 33].includes(n)) return n;
    n = String(n)
      .split('')
      .reduce((sum, ch) => sum + Number(ch), 0);
  }
  return n;
}const CAN = ['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
const CHI = ['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];

export function canChiYear(lunarYear: number) {
  if (!Number.isInteger(lunarYear)) {
    return { can: '', chi: '', label: 'Không xác định' };
  }

  const index = ((lunarYear - 4) % 60 + 60) % 60;
  const can = CAN[index % 10];
  const chi = CHI[index % 12];

  return { can, chi, label: `${can} ${chi}` };
}export function getHexagram(bits: unknown, table: Record<string, any>) {
  const key = String(bits ?? '')
    .replace(/[^01]/g, '')
    .padStart(6, '0')
    .slice(-6);

  return table[key] ?? {
    key,
    name: 'Không xác định',
    upper: '',
    lower: '',
    lines: [],
  };
}export function safeMod(a: number, b: number): number {
  if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return 0;
  return ((a % b) + b) % b;
}const cases = [
  '', null, undefined, 'abc', '31/02/2024', '29/02/2023',
  '29/02/2024', '01/01/1900', '31/12/2100',
  '23:59', '00:00', 'Nguyễn Đức Anh', 'Đặng Thị Ánh',
  '   ', '😀', '0', '-1', '108', '109'
];
