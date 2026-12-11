import { cp, mkdir, readdir, readFile, rm, stat } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'dist');

const copyDirs = [
  ['public-site', '.'],
  ['minh-triet-phuong-dong', 'minh-triet-phuong-dong'],
  ['preview-site', 'preview-site'],
];

const copyFiles = [
  ['data/catalog/knowledge-domains.json', 'data/catalog/knowledge-domains.json'],
  ['data/catalog/source-register.json', 'data/catalog/source-register.json'],
  ['data/questionnaires/intake-v1.json', 'data/questionnaires/intake-v1.json'],
  ['src/calendar/sexagenary-day-hour.js', 'src/calendar/sexagenary-day-hour.js'],
  ['src/human-understanding/adaptive-interview.js', 'src/human-understanding/adaptive-interview.js'],
  ['src/human-understanding/preliminary-report.js', 'src/human-understanding/preliminary-report.js'],
];

const forbiddenNames = new Set([
  '.git', '.github', '.env', '.env.local', '.env.production',
  'node_modules', 'api', 'backups', 'private', 'secrets',
]);

async function copyAllowedTree(source, destination) {
  await cp(path.join(root, source), path.join(out, destination), {
    recursive: true,
    filter: async (entry) => {
      const name = path.basename(entry);
      if (forbiddenNames.has(name) || name.startsWith('.')) return false;
      return true;
    },
  });
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

for (const [source, destination] of copyDirs) {
  await copyAllowedTree(source, destination);
}

for (const [source, destination] of copyFiles) {
  const from = path.join(root, source);
  await stat(from);
  const to = path.join(out, destination);
  await mkdir(path.dirname(to), { recursive: true });
  await cp(from, to);
}

const required = [
  'index.html',
  'minh-triet-phuong-dong/index.html',
  'preview-site/index.html',
  'minh-triet-phuong-dong/app.js',
  'minh-triet-phuong-dong/sw.js',
  'preview-site/sw.js',
  'data/catalog/knowledge-domains.json',
  'data/catalog/source-register.json',
  'data/questionnaires/intake-v1.json',
  'src/calendar/sexagenary-day-hour.js',
  'src/human-understanding/adaptive-interview.js',
  'src/human-understanding/preliminary-report.js',
];

for (const relative of required) {
  await stat(path.join(out, relative));
}

const home = await readFile(path.join(out, 'index.html'), 'utf8');
for (const route of ['/minh-triet-phuong-dong/', '/preview-site/']) {
  if (!home.includes(route)) throw new Error(`Public homepage is missing route: ${route}`);
}

const secretPatterns = [
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /\bgh[pousr]_[A-Za-z0-9]{30,}\b/,
  /\bgithub_pat_[A-Za-z0-9_]{30,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bsk-(?:live|test)-[A-Za-z0-9]{20,}\b/,
];

const textExtensions = new Set(['.html', '.js', '.css', '.json', '.webmanifest', '.txt', '.xml', '.svg']);
const files = await walk(out);
for (const file of files) {
  const relative = path.relative(out, file).split(path.sep);
  if (relative.some(part => forbiddenNames.has(part) || part.startsWith('.'))) {
    throw new Error(`Blocked path found in public output: ${relative.join('/')}`);
  }
  if (!textExtensions.has(path.extname(file).toLowerCase())) continue;
  const text = await readFile(file, 'utf8');
  if (secretPatterns.some(pattern => pattern.test(text))) {
    throw new Error(`Possible credential detected in public output: ${path.relative(out, file)}`);
  }
}

console.log(`Public review build passed: ${files.length} files copied to dist/.`);
console.log('Included: public landing page, Minh Triết PWA, Hán-Nôm research PWA, and the exact shared data/script dependencies.');
console.log('Excluded: repository metadata, GitHub workflows, API, backups, environment files, and unrelated root data.');
