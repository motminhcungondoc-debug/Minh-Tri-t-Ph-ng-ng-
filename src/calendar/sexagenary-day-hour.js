(function (root) {
  "use strict";
  const STEMS = ["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"];
  const BRANCHES = ["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
  const ANCHOR = Object.freeze({date:"2019-01-27",jdn:2458511,cycleIndex:0,label:"Giáp Tý"});
  const VERSION = "0.1.0";
  function mod(value, divisor) { return ((value % divisor) + divisor) % divisor; }
  function parseDate(dateText) {
    if (typeof dateText !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateText)) throw new TypeError("Ngày phải có dạng YYYY-MM-DD.");
    const p = dateText.split("-").map(Number), year=p[0], month=p[1], day=p[2];
    const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const md = [31,leap?29:28,31,30,31,30,31,31,30,31,30,31];
    if (year < 1582 || month < 1 || month > 12 || day < 1 || day > md[month-1]) throw new RangeError("Ngày không hợp lệ hoặc ngoài phạm vi hỗ trợ.");
    if (year===1582 && (month<10 || (month===10 && day<15))) throw new RangeError("Chỉ hỗ trợ lịch Gregory từ 1582-10-15.");
    return {year,month,day};
  }
  function gregorianToJdn(dateText) {
    const p=parseDate(dateText), a=Math.floor((14-p.month)/12), y=p.year+4800-a, m=p.month+12*a-3;
    return p.day+Math.floor((153*m+2)/5)+365*y+Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400)-32045;
  }
  function sexagenaryFromIndex(index) {
    const i=mod(index,60);
    return {cycle_index_zero_based:i,cycle_number_one_based:i+1,stem_index_zero_based:i%10,branch_index_zero_based:i%12,stem:STEMS[i%10],branch:BRANCHES[i%12],name:STEMS[i%10]+" "+BRANCHES[i%12]};
  }
  function dayPillar(dateText,boundaryPolicy) {
    const policy=boundaryPolicy||"civil_midnight";
    if(policy!=="civil_midnight"&&policy!=="zi_hour_start") throw new RangeError("boundaryPolicy phải là civil_midnight hoặc zi_hour_start.");
    const jdn=gregorianToJdn(dateText), index=mod(jdn-ANCHOR.jdn+ANCHOR.cycleIndex,60);
    return Object.assign({date:dateText,jdn,boundary_policy:policy,anchor:ANCHOR,method_version:VERSION,limitations:[
      "Ngày đầu vào là ngày dân dụng địa phương; phiên bản này chưa tự chuyển múi giờ.",
      "Quy ước đổi ngày lúc 23:00 hay 00:00 tùy trường phái.",
      "Không phải phép lập đủ Tứ Trụ/Bát Tự."
    ]},sexagenaryFromIndex(index));
  }
  function hourBranch(hour) {
    if(!Number.isInteger(hour)||hour<0||hour>23) throw new RangeError("Giờ phải là số nguyên từ 0 đến 23.");
    const index=mod(Math.floor((hour+1)/2),12);
    const start=index===0?"23:00":"00";
    const end=index===0?"00:59":String(index*2).padStart(2,"0")+":59";
    return {index,name:BRANCHES[index],time_range:index===0?"23:00–00:59":String(index*2-1).padStart(2,"0")+":00–"+end};
  }
  function addGregorianDays(dateText,amount) {
    const p=parseDate(dateText), d=new Date(Date.UTC(p.year,p.month-1,p.day+amount));
    return d.getUTCFullYear()+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+String(d.getUTCDate()).padStart(2,"0");
  }
  function hourPillar(dateText,hour,boundaryPolicy) {
    const policy=boundaryPolicy||"civil_midnight";
    if(policy!=="civil_midnight"&&policy!=="zi_hour_start") throw new RangeError("boundaryPolicy phải là civil_midnight hoặc zi_hour_start.");
    const branch=hourBranch(hour), effectiveDate=policy==="zi_hour_start"&&hour===23?addGregorianDays(dateText,1):dateText;
    const day=dayPillar(effectiveDate,policy), stemIndex=mod((day.stem_index_zero_based%5)*2+branch.index,10);
    return {input_date:dateText,local_hour:hour,effective_day_for_hour_stem:effectiveDate,boundary_policy:policy,stem:STEMS[stemIndex],branch:branch.name,name:STEMS[stemIndex]+" "+branch.name,method_version:VERSION,limitations:day.limitations};
  }
  const api={version:VERSION,anchor:ANCHOR,stems:STEMS.slice(),branches:BRANCHES.slice(),gregorianToJdn,sexagenaryFromIndex,dayPillar,hourBranch,hourPillar};
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
  if(root) root.MinTrietSexagenary=api;
})(typeof globalThis!=="undefined"?globalThis:this);
