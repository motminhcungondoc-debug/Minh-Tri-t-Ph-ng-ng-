(function(root){
"use strict";
const VERSION="0.2.0",ASTRONOMY_ENGINE_COMMIT="865d3da7d8112bbc7911238052c6af4aaf877181",DAY_MS=86400000,JD_UNIX=2440587.5,BOUNDARY_UNCERTAINTY_MS=120000;
const STEMS=["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"];
const BRANCHES=["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
const TERMS=[
 {name:"Tiểu Hàn",han:"小寒",degree:285,type:"jie"},{name:"Đại Hàn",han:"大寒",degree:300,type:"qi"},
 {name:"Lập Xuân",han:"立春",degree:315,type:"jie"},{name:"Vũ Thủy",han:"雨水",degree:330,type:"qi"},
 {name:"Kinh Trập",han:"驚蟄",degree:345,type:"jie"},{name:"Xuân Phân",han:"春分",degree:0,type:"qi"},
 {name:"Thanh Minh",han:"清明",degree:15,type:"jie"},{name:"Cốc Vũ",han:"穀雨",degree:30,type:"qi"},
 {name:"Lập Hạ",han:"立夏",degree:45,type:"jie"},{name:"Tiểu Mãn",han:"小滿",degree:60,type:"qi"},
 {name:"Mang Chủng",han:"芒種",degree:75,type:"jie"},{name:"Hạ Chí",han:"夏至",degree:90,type:"qi"},
 {name:"Tiểu Thử",han:"小暑",degree:105,type:"jie"},{name:"Đại Thử",han:"大暑",degree:120,type:"qi"},
 {name:"Lập Thu",han:"立秋",degree:135,type:"jie"},{name:"Xử Thử",han:"處暑",degree:150,type:"qi"},
 {name:"Bạch Lộ",han:"白露",degree:165,type:"jie"},{name:"Thu Phân",han:"秋分",degree:180,type:"qi"},
 {name:"Hàn Lộ",han:"寒露",degree:195,type:"jie"},{name:"Sương Giáng",han:"霜降",degree:210,type:"qi"},
 {name:"Lập Đông",han:"立冬",degree:225,type:"jie"},{name:"Tiểu Tuyết",han:"小雪",degree:240,type:"qi"},
 {name:"Đại Tuyết",han:"大雪",degree:255,type:"jie"},{name:"Đông Chí",han:"冬至",degree:270,type:"qi"}
];
const MONTH_INDEX_BY_JIE={315:0,345:1,15:2,45:3,75:4,105:5,135:6,165:7,195:8,225:9,255:10,285:11};
const termCache=new Map();
function mod(n,m){return ((n%m)+m)%m;}
function normalizeDegrees(value){return mod(value,360);}
function astronomyApi(){
 if(root&&root.Astronomy&&typeof root.Astronomy.SunPosition==="function")return root.Astronomy;
 if(typeof require==="function"){
  try{require("../vendor/astronomy-engine.browser.min.js");}catch{}
  if(typeof globalThis!=="undefined"&&globalThis.Astronomy&&typeof globalThis.Astronomy.SunPosition==="function")return globalThis.Astronomy;
 }
 throw new Error("Thiếu Astronomy Engine. Không được dùng phép xấp xỉ để chốt trụ Bát Tự.");
}
function apparentSolarLongitude(jdUT){
 const utcMs=(jdUT-JD_UNIX)*DAY_MS;
 return normalizeDegrees(astronomyApi().SunPosition(new Date(utcMs)).elon);
}
function parseInstant(instant){
 if(typeof instant!=="string"||!/(?:Z|[+-]\d{2}:\d{2})$/i.test(instant))throw new TypeError("Thời điểm sinh phải là ISO 8601 có múi giờ rõ ràng, ví dụ 2026-02-04T03:02:00+07:00.");
 const ms=Date.parse(instant);if(!Number.isFinite(ms))throw new TypeError("Thời điểm sinh không hợp lệ.");
 return ms;
}
function validateOffset(offset){
 if(typeof offset!=="number"||!Number.isFinite(offset)||offset< -12||offset>14)throw new RangeError("Múi giờ phải nằm trong khoảng -12 đến +14.");
}
function formatLocalIso(utcMs,offset){
 const d=new Date(utcMs+offset*3600000),pad=n=>String(n).padStart(2,"0");
 const sign=offset>=0?"+":"-",abs=Math.abs(offset),hh=pad(Math.floor(abs)),mm=pad(Math.round((abs-Math.floor(abs))*60));
 return d.getUTCFullYear()+"-"+pad(d.getUTCMonth()+1)+"-"+pad(d.getUTCDate())+"T"+pad(d.getUTCHours())+":"+pad(d.getUTCMinutes())+":"+pad(d.getUTCSeconds())+"."+String(d.getUTCMilliseconds()).padStart(3,"0")+sign+hh+":"+mm;
}
function findSolarTerm(year,targetDegree,timeZone=7){
 validateOffset(timeZone);
 if(!Number.isInteger(year)||year<1900||year>2200)throw new RangeError("Năm tiết khí phải nằm trong khoảng 1900–2200.");
 if(!Number.isFinite(targetDegree)||targetDegree<0||targetDegree>=360||targetDegree%15!==0)throw new RangeError("Kinh độ tiết khí phải là bội số 15° từ 0° đến 345°.");
 const key=year+":"+targetDegree+":"+timeZone;if(termCache.has(key))return {...termCache.get(key)};
 const start=Date.UTC(year,0,1),end=Date.UTC(year+1,0,1),step=6*3600000;
 let lo=start,prev=apparentSolarLongitude(lo/DAY_MS+JD_UNIX);
 for(let hi=start+step;hi<=end;hi+=step){
  const raw=apparentSolarLongitude(hi/DAY_MS+JD_UNIX),curr=raw<prev-180?raw+360:raw;
  let target=targetDegree;while(target<prev)target+=360;
  if(prev<=target&&target<=curr){
   let left=lo,right=hi;
   for(let i=0;i<52&&right-left>100;i++){
    const mid=(left+right)/2,lon=apparentSolarLongitude(mid/DAY_MS+JD_UNIX),unwrapped=lon<prev-180?lon+360:lon;
    if(unwrapped>=target)right=mid;else left=mid;
   }
   const utcMs=(left+right)/2,term=TERMS.find(x=>x.degree===targetDegree);
   const result={year,target_degree:targetDegree,name:term?.name||"",han:term?.han||"",type:term?.type||"",utc_ms:utcMs,utc_iso:new Date(utcMs).toISOString(),local_iso:formatLocalIso(utcMs,timeZone),time_zone:timeZone,uncertainty_ms:BOUNDARY_UNCERTAINTY_MS,method_version:VERSION,ephemeris:"Astronomy Engine VSOP87",upstream_commit:ASTRONOMY_ENGINE_COMMIT,accuracy_note:"Astronomy Engine documents approximately 1 arcminute angular accuracy; births within 2 minutes of a term boundary require independent verification."};
   termCache.set(key,result);return {...result};
  }
  lo=hi;prev=raw;
 }
 throw new Error("Không tìm thấy thời điểm tiết khí trong năm đã chọn.");
}
function listSolarTerms(year,timeZone=7){return TERMS.map(term=>findSolarTerm(year,term.degree,timeZone)).sort((a,b)=>a.utc_ms-b.utc_ms);}
function parseBirthLocal(instant,timeZone){
 validateOffset(timeZone);const ms=parseInstant(instant),explicit=instant.match(/([+-])(\d{2}):(\d{2})$/);
 if(explicit){const offset=(explicit[1]==="-"?-1:1)*(Number(explicit[2])+Number(explicit[3])/60);if(Math.abs(offset-timeZone)>0.001)throw new RangeError("Múi giờ trong chuỗi thời điểm không khớp tham số timeZone.");}
 else if(timeZone!==0)throw new RangeError("Chuỗi Z chỉ phù hợp khi timeZone=0; hãy nhập offset địa phương tường minh.");
 const d=new Date(ms+timeZone*3600000);
 return {utc_ms:ms,year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate(),hour:d.getUTCHours(),minute:d.getUTCMinutes(),second:d.getUTCSeconds(),date:d.getUTCFullYear()+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+String(d.getUTCDate()).padStart(2,"0")};
}
function pillarFromIndex(index){const i=mod(index,60),stem=i%10,branch=i%12;return {cycle_index:i,stem_index:stem,branch_index:branch,stem:STEMS[stem],branch:BRANCHES[branch],name:STEMS[stem]+" "+BRANCHES[branch]};}
function getBaZiYearPillar(instant,timeZone=7){
 const local=parseBirthLocal(instant,timeZone),lichun=findSolarTerm(local.year,315,timeZone),pillarYear=local.utc_ms<lichun.utc_ms?local.year-1:local.year,distance=Math.abs(local.utc_ms-lichun.utc_ms);
 return {...pillarFromIndex(pillarYear-1984),gregorian_year:local.year,pillar_year:pillarYear,year_boundary:"Lập Xuân 315°",boundary_utc:lichun.utc_iso,boundary_local:lichun.local_iso,boundary_distance_ms:distance,boundary_status:distance<=BOUNDARY_UNCERTAINTY_MS?"needs_high_precision_verification":"outside_uncertainty_window",is_definitive:distance>BOUNDARY_UNCERTAINTY_MS,time_zone:timeZone,method_version:VERSION};
}
function getBaZiMonthPillar(instant,timeZone=7){
 const local=parseBirthLocal(instant,timeZone);
 if(local.year<1901||local.year>2199)throw new RangeError("Trụ tháng v0.2 hỗ trợ năm sinh 1901–2199 để có đủ tiết khí liền kề.");
 const all=[...listSolarTerms(local.year-1,timeZone),...listSolarTerms(local.year,timeZone),...listSolarTerms(local.year+1,timeZone)].filter(term=>term.type==="jie").sort((a,b)=>a.utc_ms-b.utc_ms);
 const previous=all.filter(term=>term.utc_ms<=local.utc_ms).at(-1),next=all.find(term=>term.utc_ms>local.utc_ms);
 if(!previous)throw new Error("Không xác định được tiết Jie trước thời điểm sinh.");
 const monthIndex=MONTH_INDEX_BY_JIE[previous.target_degree];if(monthIndex===undefined)throw new Error("Tiết khí không nằm trong bảng 12 tháng.");
 const year=getBaZiYearPillar(instant,timeZone),startStem=mod((year.stem_index%5)*2+2,10),stemIndex=mod(startStem+monthIndex,10),branchIndex=mod(monthIndex+2,12);
 const previousDistance=local.utc_ms-previous.utc_ms,nextDistance=next?next.utc_ms-local.utc_ms:Infinity,nearest=Math.min(previousDistance,nextDistance);
 return {month_index_from_yin:monthIndex,stem_index:stemIndex,branch_index:branchIndex,stem:STEMS[stemIndex],branch:BRANCHES[branchIndex],name:STEMS[stemIndex]+" "+BRANCHES[branchIndex],last_jie:previous.name,last_jie_degree:previous.target_degree,last_jie_utc:previous.utc_iso,next_jie:next?.name||"",next_jie_utc:next?.utc_iso||"",boundary_distance_ms:nearest,boundary_status:nearest<=BOUNDARY_UNCERTAINTY_MS?"needs_high_precision_verification":"outside_uncertainty_window",is_definitive:nearest>BOUNDARY_UNCERTAINTY_MS,time_zone:timeZone,method_version:VERSION};
}
function getBaZiPillars(instant,timeZone=7,boundaryPolicy="civil_midnight"){
 const local=parseBirthLocal(instant,timeZone),year=getBaZiYearPillar(instant,timeZone),month=getBaZiMonthPillar(instant,timeZone);
 const sexagenary=(root&&root.MinTrietSexagenary)||(typeof require==="function"?require("./sexagenary-day-hour.js"):null);
 if(!sexagenary)throw new Error("Chưa nạp bộ tính Can Chi ngày/giờ.");
 const hour=sexagenary.hourPillar(local.date,local.hour,boundaryPolicy),day=sexagenary.dayPillar(hour.effective_day_for_hour_stem,boundaryPolicy);
 const isDefinitive=year.is_definitive&&month.is_definitive;
 return {status:isDefinitive?"calculated":"needs_high_precision_verification",is_definitive: isDefinitive,input:instant,time_zone:timeZone,time_basis:"local_standard_time",boundary_policy:boundaryPolicy,year,month,day,hour:{...hour,minute:local.minute,second:local.second},limitations:["Tháng và năm trụ được xác định theo 12 tiết Jie; không dùng tháng âm lịch làm tháng trụ.","Chưa hiệu chỉnh giờ mặt trời thực theo kinh độ nơi sinh.","Quy tắc đổi ngày Tý có nhiều trường phái; phải ghi rõ boundary_policy.","Births within 2 minutes of solar-term boundaries require independent ephemeris verification.","Đây là engine lịch pháp nền, chưa phải bản luận giải Bát Tự hoàn chỉnh."]};
}
const api={version:VERSION,astronomyEngineCommit:ASTRONOMY_ENGINE_COMMIT,terms:TERMS.map(x=>({...x})),apparentSolarLongitude,findSolarTerm,listSolarTerms,getBaZiYearPillar,getBaZiMonthPillar,getBaZiPillars};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(root)root.MinhTrietSolarTerms=api;
})(typeof globalThis!=="undefined"?globalThis:this);
