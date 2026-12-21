import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const researchDir = path.join(root, "data", "research-private");
const sourcePath = path.join(researchDir, "source-register-domain-batch-v0.1.json");
const sourceRegister = JSON.parse(fs.readFileSync(sourcePath, "utf8"));
const sourceIds = new Set((sourceRegister.sources || []).map((item) => item.source_id));
const jsonFiles = fs.readdirSync(researchDir).filter((name) => name.startsWith("kinh-dich-") && name.endsWith(".json"));
const records = [];
for (const name of jsonFiles) {
  const fullPath = path.join(researchDir, name);
  const data = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  if (data.module_id !== "KINH_DICH" || !Array.isArray(data.blocks)) continue;
  records.push({ name, data });
}
const hexagramFiles = records.filter(({ data }) => data.blocks.length === 7);
const foundationFiles = records.filter(({ name, data }) => name === "kinh-dich-content-batch-v0.1.json" && data.blocks.length === 8);
const methodFiles = records.filter(({ name, data }) => name === "kinh-dich-methodology-batch-v0.2.json" && data.blocks.length === 44);
const allBlocks = records.flatMap(({ data }) => data.blocks);
const lineCount = hexagramFiles.reduce((sum, { data }) => sum + data.blocks.length - 1, 0);
const uniqueHexagramNames = new Set(hexagramFiles.map(({ data }) => data.module_name));
const ids = allBlocks.map((block) => block.block_id);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
const errors = [];
if (hexagramFiles.length !== 64) errors.push(`Expected 64 hexagram files; found ${hexagramFiles.length}`);
if (foundationFiles.length !== 1) errors.push(`Expected one 8-block foundation file; found ${foundationFiles.length}`);
if (methodFiles.length !== 1) errors.push(`Expected one 44-block methodology file; found ${methodFiles.length}`);
if (allBlocks.length !== 500) errors.push(`Expected 500 Kinh Dịch blocks; found ${allBlocks.length}`);
if (lineCount !== 384) errors.push(`Expected 384 line records; found ${lineCount}`);
if (uniqueHexagramNames.size !== 64) errors.push(`Expected 64 unique hexagram names; found ${uniqueHexagramNames.size}`);
if (new Set(ids).size !== ids.length) errors.push(`Duplicate block IDs: ${[...new Set(duplicateIds)].join(", ")}`);
for (const { name, data } of records) {
  if (data.publication_status !== "internal_only") errors.push(`${name}: publication_status must be internal_only`);
  if (data.block_count !== data.blocks.length) errors.push(`${name}: block_count mismatch`);
  for (const block of data.blocks) {
    if (block.module_id !== "KINH_DICH") errors.push(`${name}/${block.block_id}: wrong module_id`);
    if (block.review_status !== "needs_independent_review") errors.push(`${name}/${block.block_id}: review_status must remain pending`);
    if (block.public_ready !== false) errors.push(`${name}/${block.block_id}: public_ready must be false`);
    if (!Array.isArray(block.internal_provenance)) errors.push(`${name}/${block.block_id}: missing internal_provenance array`);
    for (const sourceId of block.internal_provenance || []) {
      if (!sourceIds.has(sourceId)) errors.push(`${name}/${block.block_id}: unknown source ID ${sourceId}`);
    }
    const searchable = [block.title, block.classical_text, block.content].filter(Boolean).join(" ");
    if (searchable.includes("http://") || searchable.includes("https://")) errors.push(`${name}/${block.block_id}: URL must not appear in content`);
  }
  for (const block of data.blocks) {
    const special = block.special_line;
    for (const sourceId of special?.internal_provenance || []) {
      if (!sourceIds.has(sourceId)) errors.push(`${name}/${block.block_id}: unknown special-line source ID ${sourceId}`);
    }
  }
}
if (errors.length) {
  console.error("Kinh Dịch corpus validation failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Kinh Dịch corpus PASS: 64 hexagrams, 384 line records, 52 methodology records = 500 internal-only blocks.");
}
