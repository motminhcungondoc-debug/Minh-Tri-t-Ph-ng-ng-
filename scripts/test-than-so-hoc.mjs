import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const modulePath = resolve(here, '../public-site/research/than-so-hoc-calculator.mjs');
assert.ok(existsSync(modulePath), 'the Pythagorean numerology calculator module must exist before its behavior can be tested');

const { calculateDateNumbers, calculateNameNumbers, normalizeVietnameseName } = await import(modulePath);

assert.deepEqual(
  (({ lifePath, birthday, attitude, personalYear }) => ({ lifePath, birthday, attitude, personalYear }))(calculateDateNumbers('2000-01-01', 2026)),
  { lifePath: 4, birthday: 1, attitude: 2, personalYear: 3 },
  '2000-01-01 must produce the published base calculation'
);
assert.deepEqual(
  (({ lifePath, birthday, attitude, personalYear }) => ({ lifePath, birthday, attitude, personalYear }))(calculateDateNumbers('2000-02-29', 2026)),
  { lifePath: 6, birthday: 11, attitude: 4, personalYear: 5 },
  'leap-day dates and master number 11 must be handled deterministically'
);
assert.deepEqual(
  (({ lifePath, birthday, attitude, personalYear }) => ({ lifePath, birthday, attitude, personalYear }))(calculateDateNumbers('1999-12-31', 2026)),
  { lifePath: 8, birthday: 4, attitude: 7, personalYear: 8 },
  'year-boundary dates must be calculated consistently'
);
assert.throws(() => calculateDateNumbers('2001-02-29', 2026), /invalid date/i, 'invalid Gregorian dates must be rejected');
assert.equal(normalizeVietnameseName('Nguyễn Thị Ánh'), 'NGUYEN THI ANH', 'Vietnamese diacritics must normalize consistently');
assert.equal(normalizeVietnameseName('Đặng'), 'DANG', 'Vietnamese Đ must map to D in the Latin-letter system');
assert.deepEqual(
  (({ expression, soulUrge, personality }) => ({ expression, soulUrge, personality }))(calculateNameNumbers('John Doe')),
  { expression: 8, soulUrge: 8, personality: 9 },
  'Pythagorean name values must be reproducible'
);
assert.throws(() => calculateNameNumbers(''), /at least one letter/i, 'empty names must not produce a misleading result');\nassert.deepEqual(\n  (({ expression, soulUrge, personality }) => ({ expression, soulUrge, personality }))(calculateNameNumbers('Nguyễn Thị Ánh')),\n  { expression: 11, soulUrge: 7, personality: 4 },\n  'Vietnamese names must normalize and apply the published Y-vowel convention'\n);

process.stdout.write('PASS: 8 Pythagorean numerology cases\n');
