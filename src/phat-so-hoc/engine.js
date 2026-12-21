(function(root){
  "use strict";
  const VERSION="0.2.0";
  const LAYOUT=Object.freeze([4,9,2,3,5,7,8,1,6]);
  const LENSES=Object.freeze([
    {id:"mindfulness",label:"Chánh niệm",question:"Tôi có nhận biết rõ điều đang diễn ra trước khi phản ứng không?",description:"Nhận diện trải nghiệm hiện tại và phản ứng của mình."},
    {id:"compassion",label:"Từ bi",question:"Tôi có quan tâm đến khó khăn của người khác mà vẫn giữ ranh giới lành mạnh không?",description:"Quan tâm và giảm gây hại, không đồng nghĩa chiều theo mọi yêu cầu."},
    {id:"wisdom",label:"Trí tuệ",question:"Tôi có kiểm tra dữ kiện và giới hạn hiểu biết trước khi kết luận không?",description:"Phân biệt điều biết, điều suy đoán và điều chưa rõ."},
    {id:"diligence",label:"Tinh tấn",question:"Tôi có duy trì việc cần làm bằng những bước nhỏ, đều đặn không?",description:"Nỗ lực có định hướng, không phải ép mình đến kiệt sức."},
    {id:"patience",label:"Nhẫn nại",question:"Tôi có thể chờ và xử lý bất đồng mà không vội phản ứng không?",description:"Chịu đựng có chọn lọc, không cam chịu nguy hiểm hoặc bạo lực."},
    {id:"self_regulation",label:"Tự điều chỉnh",question:"Tôi có nhận ra khi nào cần dừng, nghỉ hoặc tìm hỗ trợ không?",description:"Điều chỉnh hành vi và nhịp độ theo hoàn cảnh thực tế."},
    {id:"learning",label:"Học hỏi",question:"Tôi có sẵn sàng cập nhật khi gặp bằng chứng mới không?",description:"Học từ trải nghiệm, phản hồi và dữ kiện có thể kiểm tra."},
    {id:"service",label:"Phụng sự",question:"Tôi có đóng góp điều hữu ích mà không tự xóa bỏ nhu cầu chính đáng của mình không?",description:"Hành động có ích, có giới hạn và tôn trọng người nhận."},
    {id:"relationships",label:"Kết nối",question:"Tôi có giao tiếp rõ ràng và lắng nghe người liên quan không?",description:"Xây dựng quan hệ dựa trên tôn trọng và đồng thuận."},
    {id:"balance",label:"Cân bằng",question:"Tôi có phân bổ thời gian, sức lực và trách nhiệm hợp lý không?",description:"Nhận biết sự mất cân bằng và điều chỉnh khả thi."},
    {id:"responsibility",label:"Trách nhiệm",question:"Tôi có nhận phần trách nhiệm thuộc về mình và sửa sai khi cần không?",description:"Chịu trách nhiệm mà không nhận lỗi thay người khác."},
    {id:"transformation",label:"Chuyển hóa",question:"Tôi có biến điều đã nhận ra thành một thay đổi nhỏ, cụ thể không?",description:"Chuyển nhận thức thành hành động có thể quan sát."}
  ]);
  function parseISODate(value){
    if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(value))throw new TypeError("Ngày sinh phải có dạng YYYY-MM-DD.");
    const [year,month,day]=value.split("-").map(Number);
    const date=new Date(Date.UTC(year,month-1,day));
    if(date.getUTCFullYear()!==year||date.getUTCMonth()!==month-1||date.getUTCDate()!==day)throw new RangeError("Ngày sinh không hợp lệ theo lịch Gregory.");
    if(year<1583)throw new RangeError("Phiên bản này chỉ hỗ trợ lịch Gregory từ năm 1583.");
    return {year,month,day};
  }
  function digitSum(value){return String(value).replace(/\D/g,"").split("").reduce((sum,digit)=>sum+Number(digit),0);}
  function reduceToDigit(value){let n=Number(value);if(!Number.isFinite(n)||n<0)throw new RangeError("Giá trị cần rút gọn phải là số không âm.");while(n>9)n=digitSum(String(n));return n;}
  function analyzeBirthDate(value){
    const date=parseISODate(value),digits=String(date.year).padStart(4,"0")+String(date.month).padStart(2,"0")+String(date.day).padStart(2,"0");
    const frequency=Array.from({length:10},(_,digit)=>({digit,count:[...digits].filter(ch=>Number(ch)===digit).length}));
    const sum=digitSum(digits);
    return Object.freeze({
      method_version:VERSION,date:value,digits:digits.split("").map(Number),
      digit_sum:sum,reduced_digit_sum:reduceToDigit(sum),
      S:sum,R:reduceToDigit(sum),D:reduceToDigit(date.day),M:reduceToDigit(date.month),Y:reduceToDigit(date.year),
      year_digit_sum:digitSum(String(date.year)),month_digit_sum:digitSum(String(date.month)),day_digit_sum:digitSum(String(date.day)),
      frequency,zero_count:frequency[0].count,
      limitations:["Phép đếm mô tả chữ số của ngày nhập; không đo tính cách, trí tuệ, sức khỏe hoặc số phận.","Không có bằng chứng cho thấy tần suất chữ số dự báo kết quả đời sống.","Không gộp phép tính này với Pythagoras, Chaldean, Tử Vi hoặc Bát Tự."]
    });
  }
  function buildLoShuGrid(frequency){
    if(!Array.isArray(frequency)||frequency.length!==10)throw new TypeError("frequency phải có đủ 10 chữ số từ 0 đến 9.");
    const counts=new Map(frequency.map(item=>[Number(item.digit),Number(item.count)]));
    return LAYOUT.map((digit,index)=>({digit,count:counts.get(digit)||0,row:Math.floor(index/3),column:index%3}));
  }
  function scoreReflectionLenses(answers){
    const values=answers&&typeof answers==="object"?answers:{};
    const scored=LENSES.map(lens=>{
      const raw=values[lens.id],score=raw===undefined||raw===null||raw===""?null:Number(raw);
      if(score!==null&&(!Number.isInteger(score)||score<1||score>5))throw new RangeError("Mỗi câu trả lời phải là số nguyên từ 1 đến 5.");
      return {id:lens.id,label:lens.label,score,description:lens.description};
    });
    const completed=scored.filter(item=>item.score!==null);
    if(completed.length<8)return {method_version:VERSION,status:"insufficient_data",answered:completed.length,required:8,results:[],notice:"Cần ít nhất 8/12 câu trả lời tự đánh giá; không suy ra nhóm từ ngày sinh."};
    const ordered=completed.slice().sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
    const max=ordered[0].score,tied=ordered.filter(item=>item.score===max);
    return {method_version:VERSION,status:tied.length>1?"balanced_profile":"scored_reflection",answered:completed.length,required:8,results:ordered.slice(0,3).map(item=>({id:item.id,label:item.label,score:item.score,description:item.description})),tie_count:tied.length,notice:"Đây là kết quả tự đánh giá theo câu trả lời hiện tại, không phải căn cơ kinh điển, chẩn đoán tâm lý hoặc phẩm chất cố định."};
  }
  function buildReport(dateText,answers){const date=analyzeBirthDate(dateText);return {method_version:VERSION,scope:"reflective_education_only",date_analysis:date,lo_shu_grid:buildLoShuGrid(date.frequency),reflection:scoreReflectionLenses(answers||{}),no_prediction:true};}
  const api={version:VERSION,layout:LAYOUT.slice(),lenses:LENSES.map(item=>({...item})),parseISODate,digitSum,reduceToDigit,analyzeBirthDate,buildLoShuGrid,scoreReflectionLenses,buildReport};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  if(root)root.MinhTrietPhatSoHoc=api;
})(typeof globalThis!=="undefined"?globalThis:this);
