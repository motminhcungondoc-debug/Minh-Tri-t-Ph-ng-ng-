#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const file = resolve(process.cwd(), "data/matrix/kinh-dich-64.json");
const matrix = JSON.parse(await readFile(file, "utf8"));
const forbiddenKeys = new Set(["schemaVersion", "editor", "courtesyName", "status"]);
const forbiddenPaths = [];
function scan(value, path = "$") {
  if (!value || typeof value !== "object") return;
  for (const [key, child] of Object.entries(value)) {
    if (forbiddenKeys.has(key)) forbiddenPaths.push(path + "." + key);
    scan(child, path + "." + key);
  }
}
scan(matrix);
assert.deepEqual(forbiddenPaths, [], "Prohibited metadata fields must not exist anywhere in the research matrix.");

assert.equal(matrix.hexagrams.length, 64, "Matrix must contain exactly 64 hexagrams.");
const ids = matrix.hexagrams.map((h) => h.id);
assert.equal(new Set(ids).size, 64, "Hexagram IDs must be unique.");
assert.deepEqual([...ids].sort((a,b) => a-b), Array.from({length:64}, (_,i) => i+1), "Hexagram IDs must cover 1–64.");

const byPattern = new Map(matrix.hexagrams.map((h) => [h.pattern, h]));
assert.equal(byPattern.size, 64, "Six-line patterns must be unique.");
const pureNames = new Map([
  [1, "Càn vi Thiên"], [2, "Khôn vi Địa"], [29, "Khảm vi Thủy"], [30, "Ly vi Hỏa"],
  [51, "Chấn vi Lôi"], [52, "Cấn vi Sơn"], [57, "Tốn vi Phong"], [58, "Đoài vi Trạch"]
]);
for (const h of matrix.hexagrams) {
  assert.match(h.pattern, /^[01]{6}$/, `Hexagram ${h.id}: pattern must be six binary digits.`);
  assert.equal(h.lineAtoms?.length, 6, `Hexagram ${h.id}: must contain six line atoms.`);
  assert.equal(h.crossInteractions?.length, 6, `Hexagram ${h.id}: must contain six moving-line mappings.`);
  assert.equal(h.actionPlan?.length, 6, `Hexagram ${h.id}: must contain six action-plan entries.`);
  const positions = h.lineAtoms.map((line) => line.position);
  assert.deepEqual(positions, [1,2,3,4,5,6], `Hexagram ${h.id}: line positions must be bottom-to-top 1–6.`);
  for (const line of h.lineAtoms) {
    const bit = h.pattern[line.position - 1];
    assert.equal(line.polarity, bit === "1" ? "Dương" : "Âm", `Hexagram ${h.id}, line ${line.position}: polarity must match the pattern.`);
    assert.equal(line.id, `H${String(h.id).padStart(2,"0")}-L${line.position}`, `Hexagram ${h.id}: line ID must be stable.`);
  }
  const expectedPureName = pureNames.get(h.id);
  if (expectedPureName) assert.equal(h.fullNameHanViet, expectedPureName, `Hexagram ${h.id}: pure-trigram full name must use the approved naming form.`);
  for (const mapping of h.crossInteractions) {
    assert.ok(mapping.movingLine >= 1 && mapping.movingLine <= 6, `Hexagram ${h.id}: moving line must be 1–6.`);
    const bits = h.pattern.split("");
    bits[mapping.movingLine - 1] = bits[mapping.movingLine - 1] === "1" ? "0" : "1";
    const changed = byPattern.get(bits.join(""));
    assert.ok(changed, `Hexagram ${h.id}: moving line must map to an existing changed hexagram.`);
    assert.equal(mapping.changedHexagram?.id, changed.id, `Hexagram ${h.id}, moving line ${mapping.movingLine}: changed hexagram mapping is incorrect.`);
  }
}
const lineIds = matrix.hexagrams.flatMap((h) => h.lineAtoms.map((line) => line.id));
assert.equal(lineIds.length, 384, "Matrix must contain exactly 384 atomic line records.");
assert.equal(new Set(lineIds).size, 384, "Atomic line IDs must be unique.");
console.log("PASS: 64 hexagrams, 384 line atoms, six-line mappings, eight pure-hexagram names, and metadata contract.");
