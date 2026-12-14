export function digitSum(value) {
  return [...String(value)].reduce((sum, char) => sum + (char >= '0' && char <= '9' ? Number(char) : 0), 0);
}
export function digitalRoot(value) {
  if (!Number.isInteger(value) || value < 0) throw new TypeError('value must be a non-negative integer');
  return value === 0 ? 0 : 1 + ((value - 1) % 9);
}
export function calculateBirthDateNumbers(isoDate) {
  const match = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(String(isoDate ?? ''));
  if (!match) throw new TypeError('invalid date: use YYYY-MM-DD');
  const year = Number(match[1]), month = Number(match[2]), day = Number(match[3]);
  const check = new Date(0);
  check.setUTCFullYear(year, month - 1, day);
  check.setUTCHours(0, 0, 0, 0);
  if (year < 1 || check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
    throw new RangeError('invalid Gregorian calendar date');
  }
  const digits = match[1] + match[2] + match[3];
  const S = digitSum(digits), D = digitalRoot(day), M = digitalRoot(month), Y = digitalRoot(year);
  const counts = Array.from({ length: 10 }, (_, digit) => [...digits].filter(char => Number(char) === digit).length);
  const highestFrequency = Math.max(...counts);
  const mostFrequent = counts.map((count, digit) => count === highestFrequency && count > 0 ? digit : null).filter(value => value !== null);
  return { isoDate: String(isoDate), year, month, day, S, R: digitalRoot(S), D, M, Y, counts, highestFrequency, mostFrequent };
}
