const test=require('node:test');
const assert=require('node:assert/strict');
const lunar=require('../../src/calendar/vietnamese-lunar.js');

test('Vietnamese lunar new year dates for recent years',()=>{
 assert.deepEqual([lunar.convertSolar2Lunar(17,2,2026).day,lunar.convertSolar2Lunar(17,2,2026).month,lunar.convertSolar2Lunar(17,2,2026).year],[1,1,2026]);
 assert.deepEqual([lunar.convertSolar2Lunar(29,1,2025).day,lunar.convertSolar2Lunar(29,1,2025).month,lunar.convertSolar2Lunar(29,1,2025).year],[1,1,2025]);
 assert.deepEqual([lunar.convertSolar2Lunar(10,2,2024).day,lunar.convertSolar2Lunar(10,2,2024).month,lunar.convertSolar2Lunar(10,2,2024).year],[1,1,2024]);
 assert.deepEqual([lunar.convertSolar2Lunar(22,1,2023).day,lunar.convertSolar2Lunar(22,1,2023).month,lunar.convertSolar2Lunar(22,1,2023).year],[1,1,2023]);
});
test('leap second lunar month in 2023 is marked explicitly',()=>{
 assert.deepEqual(lunar.convertSolar2Lunar(22,3,2023),{day:1,month:2,year:2023,leap:1,time_zone:7,calendar:'Vietnamese astronomical lunisolar calendar',method_version:'0.1.0'});
 assert.deepEqual(lunar.convertSolar2Lunar(20,4,2023).day,1);
 assert.deepEqual(lunar.convertSolar2Lunar(20,4,2023).month,3);
});
test('solar-to-lunar and lunar-to-solar round trip',()=>{
 for(const date of [[1,1,2026],[17,2,2026],[22,3,2023],[20,4,2023],[31,12,2024],[1,1,2000]]){
  const lunarDate=lunar.convertSolar2Lunar(...date);
  const solar=lunar.convertLunar2Solar(lunarDate.day,lunarDate.month,lunarDate.year,lunarDate.leap,7);
  assert.deepEqual([solar.day,solar.month,solar.year],date);
 }
});
test('timezone is explicit and can shift local new-moon day',()=>{
 const vietnam=lunar.convertSolar2Lunar(17,2,2026,7);
 const china=lunar.convertSolar2Lunar(17,2,2026,8);
 assert.equal(vietnam.time_zone,7);assert.equal(china.time_zone,8);
});
test('rejects invalid Gregorian and lunar inputs',()=>{
 assert.throws(()=>lunar.convertSolar2Lunar(29,2,2025),RangeError);
 assert.throws(()=>lunar.convertSolar2Lunar(1,1,1799),RangeError);
 assert.throws(()=>lunar.convertSolar2Lunar(1,1,2026,15),RangeError);
 assert.throws(()=>lunar.convertLunar2Solar(1,2,2023,1,7),RangeError);
 assert.throws(()=>lunar.convertLunar2Solar(31,1,2026,0,7),RangeError);
});
