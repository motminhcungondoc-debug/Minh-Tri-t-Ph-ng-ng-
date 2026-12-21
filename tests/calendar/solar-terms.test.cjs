const test=require('node:test');
const assert=require('node:assert/strict');
globalThis.Astronomy=require('../vendor/astronomy-engine.node.min.js');
globalThis.MinTrietSexagenary=require('../../src/calendar/sexagenary-day-hour.js');
const solar=require('../../src/calendar/solar-terms.js');

test('24 solar terms are returned in chronological order with 12 Jie and 12 Qi',()=>{
 const terms=solar.listSolarTerms(2026,7);
 assert.equal(terms.length,24);
 assert.equal(terms.filter(x=>x.type==='jie').length,12);
 assert.equal(terms.filter(x=>x.type==='qi').length,12);
 for(let i=1;i<terms.length;i++)assert.ok(terms[i].utc_ms>terms[i-1].utc_ms);
});
test('2026 Li Chun agrees with an independent published ephemeris time',()=>{
 const term=solar.findSolarTerm(2026,315,7);
 const published=Date.parse('2026-02-03T20:01:55Z');
 assert.ok(Math.abs(term.utc_ms-published)<20000,term.utc_iso);
 assert.equal(term.local_iso.slice(0,10),'2026-02-04');
});
test('2025 Li Chun agrees with an independent published ephemeris time',()=>{
 const term=solar.findSolarTerm(2025,315,7);
 const published=Date.parse('2025-02-03T14:10:29Z');
 assert.ok(Math.abs(term.utc_ms-published)<30000,term.utc_iso);
});
test('BaZi year and month pillars switch at Li Chun, with boundary uncertainty guard',()=>{
 const near=solar.getBaZiPillars('2026-02-04T03:01:54+07:00',7);
 assert.equal(near.status,'needs_high_precision_verification');
 assert.equal(near.year.name,'Ất Tỵ');
 assert.equal(near.month.name,'Kỷ Sửu');
 const after=solar.getBaZiPillars('2026-02-04T03:06:00+07:00',7);
 assert.equal(after.status,'calculated');
 assert.equal(after.year.name,'Bính Ngọ');
 assert.equal(after.month.name,'Canh Dần');
 assert.equal(after.is_definitive,true);
});
test('BaZi time input must include and match an explicit timezone',()=>{
 assert.throws(()=>solar.getBaZiYearPillar('2026-02-04T03:02:00',7),/ISO 8601 có múi giờ/);
 assert.throws(()=>solar.getBaZiYearPillar('2026-02-04T03:02:00+08:00',7),/không khớp/);
});
test('solar-term target degrees and supported years are validated',()=>{
 assert.throws(()=>solar.findSolarTerm(2026,17,7),/bội số 15/);
 assert.throws(()=>solar.findSolarTerm(1899,315,7),/1900–2200/);
});
