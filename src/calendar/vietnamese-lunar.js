(function(root){
"use strict";
const VERSION="0.2.0",DAY_MS=86400000,JD_UNIX=2440587.5,BOUNDARY_UNCERTAINTY_MS=120000;
const SYNODIC_MONTH=29.530588853;
const BASE_JDN=2415021.076998695;
const DEG=Math.PI/180;
function int(value){return Math.floor(value);}
function jdFromDate(day,month,year){
 let a=int((14-month)/12),y=year+4800-a,m=month+12*a-3;
 let jd=day+int((153*m+2)/5)+365*y+int(y/4)-int(y/100)+int(y/400)-32045;
 if(jd<2299161)jd=day+int((153*m+2)/5)+365*y+int(y/4)-32083;
 return jd;
}
function jdToDate(jd){
 let a,b,c;
 if(jd>2299160){a=jd+32044;b=int((4*a+3)/146097);c=a-int((b*146097)/4);}
 else{b=0;c=jd+32082;}
 const d=int((4*c+3)/1461),e=c-int((1461*d)/4),m=int((5*e+2)/153);
 const day=e-int((153*m+2)/5)+1,month=m+3-12*int(m/10),year=b*100+d-4800+int(m/10);
 return {day,month,year};
}
function approximateNewMoon(k){
 const t=k/1236.85,t2=t*t,t3=t2*t;
 const jd1=2415020.75933+SYNODIC_MONTH*k+0.0001178*t2-0.000000155*t3+0.00033*Math.sin((166.56+132.87*t-0.009173*t2)*DEG);
 const m=359.2242+29.10535608*k-0.0000333*t2-0.00000347*t3;
 const mp=306.0253+385.81691806*k+0.0107306*t2+0.00001236*t3;
 const f=21.2964+390.67050646*k-0.0016528*t2-0.00000239*t3;
 let c1=(0.1734-0.000393*t)*Math.sin(m*DEG)+0.0021*Math.sin(2*m*DEG);
 c1=c1-0.4068*Math.sin(mp*DEG)+0.0161*Math.sin(2*mp*DEG)-0.0004*Math.sin(3*mp*DEG);
 c1=c1+0.0104*Math.sin(2*f*DEG)-0.0051*Math.sin((m+mp)*DEG)-0.0074*Math.sin((m-mp)*DEG);
 c1=c1+0.0004*Math.sin((2*f+m)*DEG)-0.0004*Math.sin((2*f-m)*DEG)-0.0006*Math.sin((2*f+mp)*DEG);
 c1=c1+0.0010*Math.sin((2*f-mp)*DEG)+0.0005*Math.sin((2*mp+m)*DEG);
 let deltaT;
 if(t< -11)deltaT=0.001+0.000839*t+0.0002261*t2-0.00000845*t3-0.000000081*t*t3;
 else deltaT=-0.000278+0.000265*t+0.000262*t2;
 return jd1+c1-deltaT;
}
function astronomyApi(){
 if(root&&root.Astronomy&&typeof root.Astronomy.SearchMoonPhase==="function")return root.Astronomy;
 if(typeof require==="function"){
  try{require("../vendor/astronomy-engine.browser.min.js");}catch{}
  if(typeof globalThis!=="undefined"&&globalThis.Astronomy&&typeof globalThis.Astronomy.SearchMoonPhase==="function")return globalThis.Astronomy;
 }
 throw new Error("Thiếu Astronomy Engine; không được dùng phép xấp xỉ để chốt ngày Sóc.");
}
function newMoon(k){
 const approximateJd=approximateNewMoon(k),approximateMs=(approximateJd-JD_UNIX)*DAY_MS;
 const event=astronomyApi().SearchMoonPhase(0,new Date(approximateMs-2*DAY_MS),4);
 if(!event||!event.date)throw new Error("Không xác định được thời điểm Sóc bằng ephemeris.");
 return event.date.getTime()/DAY_MS+JD_UNIX;
}
function newMoonEvent(k,timeZone){
 validateTimeZone(timeZone);
 const jd=newMoon(k),utcMs=(jd-JD_UNIX)*DAY_MS,localMs=utcMs+timeZone*3600000;
 const millisOfLocalDay=((localMs%DAY_MS)+DAY_MS)%DAY_MS,distance=Math.min(millisOfLocalDay,DAY_MS-millisOfLocalDay);
 const localDate=new Date(localMs),pad=n=>String(n).padStart(2,"0");
 const localIso=localDate.getUTCFullYear()+"-"+pad(localDate.getUTCMonth()+1)+"-"+pad(localDate.getUTCDate())+"T"+pad(localDate.getUTCHours())+":"+pad(localDate.getUTCMinutes())+":"+pad(localDate.getUTCSeconds());
 return {jdn:int(jd+0.5+timeZone/24),utc_ms:utcMs,utc_iso:new Date(utcMs).toISOString(),local_iso:localIso,time_zone:timeZone,distance_to_midnight_ms:distance,boundary_status:distance<=BOUNDARY_UNCERTAINTY_MS?"needs_high_precision_verification":"outside_uncertainty_window"};
}
function newMoonDay(k,timeZone){return newMoonEvent(k,timeZone).jdn;}
function sunLongitudeSector(jdn,timeZone){
 const t=(jdn-2451545.5-timeZone/24)/36525,t2=t*t;
 const m=357.52910+35999.05030*t-0.0001559*t2-0.00000048*t*t2;
 const l0=280.46645+36000.76983*t+0.0003032*t2;
 let dl=(1.914600-0.004817*t-0.000014*t2)*Math.sin(DEG*m);
 dl=dl+(0.019993-0.000101*t)*Math.sin(2*DEG*m)+0.000290*Math.sin(3*DEG*m);
 let longitude=(l0+dl)%360;if(longitude<0)longitude+=360;
 return int(longitude/30);
}
function lunarMonth11(year,timeZone){
 const off=jdFromDate(31,12,year)-2415021;
 let k=int(off/SYNODIC_MONTH),nm=newMoonDay(k,timeZone);
 if(sunLongitudeSector(nm,timeZone)>=9)nm=newMoonDay(k-1,timeZone);
 return nm;
}
function leapMonthOffset(a11,timeZone){
 const k=int((a11-BASE_JDN)/SYNODIC_MONTH+0.5);
 let last=0,i=1,arc=sunLongitudeSector(newMoonDay(k+i,timeZone),timeZone);
 do{last=arc;i++;arc=sunLongitudeSector(newMoonDay(k+i,timeZone),timeZone);}while(arc!==last&&i<14);
 return i-1;
}
function validateTimeZone(timeZone){
 if(typeof timeZone!=="number"||!Number.isFinite(timeZone)||timeZone< -12||timeZone>14)throw new RangeError("Múi giờ phải nằm trong khoảng -12 đến +14 giờ.");
}
function validateGregorian(day,month,year){
 if(!Number.isInteger(day)||!Number.isInteger(month)||!Number.isInteger(year)||year<1800||year>2199)throw new RangeError("Phiên bản lịch Việt Nam v0.1 hỗ trợ năm 1800–2199.");
 const jdn=jdFromDate(day,month,year),back=jdToDate(jdn);
 if(back.day!==day||back.month!==month||back.year!==year)throw new RangeError("Ngày dương lịch không hợp lệ.");
 return jdn;
}
function convertSolar2Lunar(day,month,year,timeZone=7){
 validateTimeZone(timeZone);
 const dayNumber=validateGregorian(day,month,year);
 const k=int((dayNumber-BASE_JDN)/SYNODIC_MONTH);
 let monthStartEvent=newMoonEvent(k+1,timeZone);
 if(monthStartEvent.jdn>dayNumber)monthStartEvent=newMoonEvent(k,timeZone);
 const monthStart=monthStartEvent.jdn;
 let a11=lunarMonth11(year,timeZone),b11=a11,lunarYear;
 if(a11>=monthStart){lunarYear=year;b11=a11;a11=lunarMonth11(year-1,timeZone);}
 else{lunarYear=year+1;b11=lunarMonth11(year+1,timeZone);}
 const lunarDay=dayNumber-monthStart+1;
 const diff=int((monthStart-a11)/29);
 let lunarMonth=diff+11,lunarLeap=0;
 if(b11-a11>365){
  const leapDiff=leapMonthOffset(a11,timeZone);
  if(diff>=leapDiff){lunarMonth=diff+10;if(diff===leapDiff)lunarLeap=1;}
 }
 if(lunarMonth>12)lunarMonth-=12;
 if(lunarMonth>=11&&diff<4)lunarYear-=1;
 return {day:lunarDay,month:lunarMonth,year:lunarYear,leap:lunarLeap,time_zone:timeZone,calendar:"Vietnamese astronomical lunisolar calendar",method_version:VERSION,new_moon_utc_iso:monthStartEvent.utc_iso,new_moon_boundary_status:monthStartEvent.boundary_status};
}
function convertLunar2Solar(lunarDay,lunarMonth,lunarYear,leap=0,timeZone=7){
 validateTimeZone(timeZone);
 if(!Number.isInteger(lunarDay)||lunarDay<1||lunarDay>30||!Number.isInteger(lunarMonth)||lunarMonth<1||lunarMonth>12||!Number.isInteger(lunarYear)||lunarYear<1800||lunarYear>2199||![0,1].includes(leap))throw new RangeError("Ngày âm, tháng âm, năm âm hoặc cờ tháng nhuận không hợp lệ.");
 let a11,b11;
 if(lunarMonth<11){a11=lunarMonth11(lunarYear-1,timeZone);b11=lunarMonth11(lunarYear,timeZone);}
 else{a11=lunarMonth11(lunarYear,timeZone);b11=lunarMonth11(lunarYear+1,timeZone);}
 const k=int(0.5+(a11-BASE_JDN)/SYNODIC_MONTH);
 let off=lunarMonth-11;if(off<0)off+=12;
 if(b11-a11>365){
  const leapOff=leapMonthOffset(a11,timeZone),leapMonth=(leapOff-2+12)%12;
  if(leap&&lunarMonth!==leapMonth)throw new RangeError("Tháng nhuận không khớp năm âm lịch đã chọn.");
  if(leap||off>=leapOff)off++;
 }else if(leap)throw new RangeError("Năm âm lịch này không có tháng nhuận theo quy tắc đã chọn.");
 const monthEvent=newMoonEvent(k+off,timeZone),monthStart=monthEvent.jdn,solar=jdToDate(monthStart+lunarDay-1);
 const roundTrip=convertSolar2Lunar(solar.day,solar.month,solar.year,timeZone);
 if(roundTrip.day!==lunarDay||roundTrip.month!==lunarMonth||roundTrip.year!==lunarYear||roundTrip.leap!==leap)throw new RangeError("Ngày âm không tồn tại trong tháng đã chọn.");
 return {...solar,time_zone:timeZone,calendar:"Vietnamese astronomical lunisolar calendar",method_version:VERSION,new_moon_utc_iso:monthEvent.utc_iso,new_moon_boundary_status:monthEvent.boundary_status};
}
const api={version:VERSION,jdFromDate,jdToDate,newMoon,approximateNewMoon,newMoonEvent,newMoonDay,sunLongitudeSector,lunarMonth11,leapMonthOffset,convertSolar2Lunar,convertLunar2Solar};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(root)root.MinhTrietVietnameseLunar=api;
})(typeof globalThis!=="undefined"?globalThis:this);
