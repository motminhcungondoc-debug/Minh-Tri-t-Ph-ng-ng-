import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const html = await readFile('preview-site/index.html', 'utf8');
const manifest = JSON.parse(await readFile('preview-site/manifest.json', 'utf8'));
const han = JSON.parse(await readFile('preview-site/data/han-dictionary.json', 'utf8'));
const nom = JSON.parse(await readFile('preview-site/data/nom-dictionary.json', 'utf8'));
const sw = await readFile('preview-site/sw.js', 'utf8');
const icon = await readFile('preview-site/icons/icon.svg', 'utf8');
const icon192 = await readFile('preview-site/icons/icon-192.png');
const icon512 = await readFile('preview-site/icons/icon-512.png');

assert.match(html, /id="lookup"/, 'lookup screen missing');
assert.match(html, /data-dict="han"/, 'Han dictionary tab missing');
assert.match(html, /data-dict="nom"/, 'Han-Nom dictionary tab missing');
assert.match(html, /serviceWorker\.register\('\.\/sw\.js'\)/, 'service worker registration missing');
assert.equal(han.collection_id, 'HAN-LOOKUP');
assert.equal(nom.collection_id, 'HAN-NOM-LOOKUP');
assert.ok(han.entries.length >= 8, 'Han sample dataset too small');
assert.ok(nom.entries.length >= 3, 'Han-Nom sample dataset too small');
assert.ok(manifest.name && manifest.start_url && manifest.display, 'PWA manifest incomplete');
assert.match(icon, /<svg[\s>]/, 'PWA icon is not SVG');
new Function(sw);
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.ok(scripts.length, 'No inline application script found');
for (const [, source] of scripts) new Function(source);
console.log('PASS: HTML application script, service worker, PWA manifest, icon and dictionary JSON validated.');
console.log(`Han sample entries: ${han.entries.length}; Han-Nom sample entries: ${nom.entries.length}`);
