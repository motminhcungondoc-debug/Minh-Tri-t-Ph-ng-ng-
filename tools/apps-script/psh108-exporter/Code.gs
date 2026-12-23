/**
 * Minh Triết Phương Đông — Phật Số Học 108 Apps Script exporter.
 * Store all provider secrets in Script Properties only.
 * AI output is always draft_ai; DeepSeek critique is not source verification.
 */
const PSH108 = Object.freeze({
  SHEET_NAME:"PSH108_PLAN", COUNT:108,
  HEADERS:["id","index","knowledge_layer","title","knowledge_type","seed_context","source_refs","operational_definition","provenance","reflection_prompt","counter_reading","interpretation_limits","review_status","ai_critique","human_reviewer","human_review_date"],
  LAYERS:["buddhist_scholarship","minh_triet_reflection"],
  REQUIRED:["id","index","title","operational_definition","knowledge_type","provenance","review_status","reflection_prompt","counter_reading","interpretation_limits"]
});
function onOpen(){
  SpreadsheetApp.getUi().createMenu("Minh Triết 108")
    .addItem("1. Tạo khung 108 trạng thái","initialize108Plan")
    .addItem("2. Sinh bản nháp + phản biện AI","generate108Drafts")
    .addItem("3. Kiểm tra registry 108","validate108Registry")
    .addItem("4. Xuất JSON ra Drive","export108Json").addToUi();
}
/** Creates blank ID slots only; refuses to overwrite an existing sheet. */
function initialize108Plan(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  if(ss.getSheetByName(PSH108.SHEET_NAME)) throw new Error("Sheet đã tồn tại; dừng để tránh ghi đè.");
  const sh=ss.insertSheet(PSH108.SHEET_NAME);
  sh.getRange(1,1,1,PSH108.HEADERS.length).setValues([PSH108.HEADERS]);
  const rows=[];
  for(let i=1;i<=108;i++) rows.push(["PSH-"+String(i).padStart(3,"0"),i,"","","","","","","","","","","not_started","","",""]);
  sh.getRange(2,1,108,PSH108.HEADERS.length).setValues(rows);
  sh.setFrozenRows(1); sh.autoResizeColumns(1,PSH108.HEADERS.length);
  SpreadsheetApp.getUi().alert("Đã tạo 108 định danh trống; chưa có nội dung nào được coi là hoàn thành.");
}
/** Qwen drafts eligible rows; DeepSeek critiques. Incomplete plan rows are skipped. */
function generate108Drafts(){
  const sh=requireSheet_(), values=sh.getDataRange().getValues(), c=headerMap_(values[0]);
  let done=0, skipped=0;
  for(let r=1;r<values.length;r++){
    const row=values[r], id=String(row[c.id]||""), layer=String(row[c.knowledge_layer]||"");
    const title=String(row[c.title]||"").trim(), kind=String(row[c.knowledge_type]||"").trim();
    const seed=String(row[c.seed_context]||"").trim(), refs=String(row[c.source_refs]||"").trim();
    if(!title||!kind||!seed||PSH108.LAYERS.indexOf(layer)<0||(layer==="buddhist_scholarship"&&!refs)){skipped++;continue;}
    const plan={id:id,index:Number(row[c.index]),knowledge_layer:layer,title:title,knowledge_type:kind,seed_context:seed,source_refs:refs};
    const system="Return exactly one JSON object in Vietnamese. Do not invent citations, editions, pages, authors or Buddhist doctrine. For buddhist_scholarship use only supplied sources and state uncertainty. For minh_triet_reflection label it project-authored, not canonical Buddhist teaching. No diagnosis, personality labeling, destiny or future prediction. Include title, operational_definition, provenance, reflection_prompt, counter_reading, interpretation_limits.";
    const raw=callModel_("QWEN",system,JSON.stringify(plan));
    const draft=normalizeDraft_(raw,plan); validateRecord_(draft);
    const critique=callModel_("DEEPSEEK","Critique concisely in Vietnamese: unsupported claims, fabricated citations, mixed knowledge layers, fatalism, clinical claims, missing limits. You are not a source verifier and must not approve.",JSON.stringify({expected_id:id,expected_layer:layer,sources_supplied:refs,draft:draft}));
    sh.getRange(r+1,c.operational_definition+1).setValue(draft.operational_definition);
    sh.getRange(r+1,c.provenance+1).setValue(JSON.stringify(draft.provenance));
    sh.getRange(r+1,c.reflection_prompt+1).setValue(draft.reflection_prompt);
    sh.getRange(r+1,c.counter_reading+1).setValue(draft.counter_reading);
    sh.getRange(r+1,c.interpretation_limits+1).setValue(draft.interpretation_limits);
    sh.getRange(r+1,c.review_status+1).setValue("draft_ai");
    sh.getRange(r+1,c.ai_critique+1).setValue(critique); done++;
  }
  SpreadsheetApp.getUi().alert("Bản nháp tạo: "+done+"\nBỏ qua do thiếu dữ liệu: "+skipped+"\nChưa có mục nào được tự động duyệt.");
}
function callModel_(provider,systemPrompt,userPrompt){
  const p=PropertiesService.getScriptProperties(), key=p.getProperty(provider+"_API_KEY");
  const endpoint=p.getProperty(provider+"_ENDPOINT"), model=p.getProperty(provider+"_MODEL");
  if(!key||!endpoint||!model) throw new Error("Thiếu Script Properties "+provider+"_API_KEY / _ENDPOINT / _MODEL.");
  const res=UrlFetchApp.fetch(endpoint,{method:"post",contentType:"application/json",headers:{Authorization:"Bearer "+key},
    payload:JSON.stringify({model:model,temperature:0.2,messages:[{role:"system",content:systemPrompt},{role:"user",content:userPrompt}]}),muteHttpExceptions:true});
  const status=res.getResponseCode(), body=res.getContentText();
  if(status<200||status>=300) throw new Error(provider+" HTTP "+status+": "+body.slice(0,400));
  const json=JSON.parse(body), content=json&&json.choices&&json.choices[0]&&json.choices[0].message&&json.choices[0].message.content;
  if(!content) throw new Error(provider+" trả về nội dung rỗng.");
  return String(content).trim();
}
function normalizeDraft_(raw,plan){
  const x=JSON.parse(String(raw)), provenance=x.provenance&&typeof x.provenance==="object"?x.provenance:{};
  provenance.source_type=plan.knowledge_layer==="buddhist_scholarship"?"source_based_draft":"project_authored";
  provenance.sources=plan.source_refs?plan.source_refs.split(/\n|;/).map(s=>s.trim()).filter(Boolean):[];
  provenance.verification="not_verified";
  return {id:plan.id,index:plan.index,title:String(x.title||plan.title).trim(),operational_definition:String(x.operational_definition||"").trim(),
    knowledge_type:plan.knowledge_type,knowledge_layer:plan.knowledge_layer,provenance:provenance,review_status:"draft_ai",
    reflection_prompt:String(x.reflection_prompt||"").trim(),counter_reading:String(x.counter_reading||"").trim(),
    interpretation_limits:String(x.interpretation_limits||"").trim()};
}
function validate108Registry(){
  const records=readRecords_(), errors=[], seen={};
  if(records.length!==108) errors.push("Phải có đúng 108 dòng; hiện có "+records.length);
  records.forEach((x,i)=>{try{validateRecord_(x);}catch(e){errors.push(x.id+": "+e.message);}
    if(seen[x.id]) errors.push("Trùng ID "+x.id); seen[x.id]=true;
    if(Number(x.index)!==i+1) errors.push("Index sai tại dòng "+(i+2));});
  if(errors.length){SpreadsheetApp.getUi().alert("VALIDATION FAILED\n"+errors.join("\n").slice(0,4000));return false;}
  SpreadsheetApp.getUi().alert("Cấu trúc 108 hợp lệ; không đồng nghĩa nội dung đã được thẩm định học thuật."); return true;
}
function export108Json(){
  if(!validate108Registry()) throw new Error("Không xuất khi validation thất bại.");
  const payload={schema_version:"1.0.0",registry_id:"MINH_TRIET_PHAT_SO_HOC_108",generated_at:new Date().toISOString(),record_count:108,publication_status:"internal_draft",records:readRecords_()};
  const stamp=Utilities.formatDate(new Date(),Session.getScriptTimeZone(),"yyyyMMdd-HHmmss");
  const file=DriveApp.createFile("minh-triet-psh108-"+stamp+".json",JSON.stringify(payload,null,2),MimeType.PLAIN_TEXT);
  SpreadsheetApp.getUi().alert("Đã xuất JSON nội bộ:\n"+file.getUrl());
}
function readRecords_(){
  const v=requireSheet_().getDataRange().getValues(), c=headerMap_(v[0]);
  return v.slice(1).map(row=>({id:String(row[c.id]||""),index:Number(row[c.index]),title:String(row[c.title]||""),
    operational_definition:String(row[c.operational_definition]||""),knowledge_type:String(row[c.knowledge_type]||""),
    knowledge_layer:String(row[c.knowledge_layer]||""),provenance:parseJson_(row[c.provenance]),review_status:String(row[c.review_status]||"not_started"),
    reflection_prompt:String(row[c.reflection_prompt]||""),counter_reading:String(row[c.counter_reading]||""),
    interpretation_limits:String(row[c.interpretation_limits]||""),ai_critique:String(row[c.ai_critique]||""),
    human_reviewer:String(row[c.human_reviewer]||""),human_review_date:String(row[c.human_review_date]||"")}));
}
function validateRecord_(x){
  PSH108.REQUIRED.forEach(k=>{if(x[k]===undefined||x[k]===null||String(x[k]).trim()==="") throw new Error("Thiếu "+k);});
  if(!/^PSH-\d{3}$/.test(x.id)||Number(x.index)<1||Number(x.index)>108) throw new Error("ID/index ngoài chuẩn.");
  if(["draft_ai","not_started","in_review","approved"].indexOf(x.review_status)<0) throw new Error("review_status không hợp lệ.");
  if(x.knowledge_layer&&PSH108.LAYERS.indexOf(x.knowledge_layer)<0) throw new Error("knowledge_layer không hợp lệ.");
  if(x.knowledge_layer==="buddhist_scholarship"&&(!x.provenance||!x.provenance.sources||!x.provenance.sources.length)) throw new Error("Thiếu nguồn nghiên cứu Phật học.");
}
function requireSheet_(){const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PSH108.SHEET_NAME);if(!sh)throw new Error("Chạy initialize108Plan trước.");return sh;}
function headerMap_(headers){const m={};headers.forEach((h,i)=>m[String(h)]=i);PSH108.HEADERS.forEach(h=>{if(m[h]===undefined)throw new Error("Thiếu cột "+h);});return m;}
function parseJson_(v){const s=String(v||"").trim();if(!s)return {};try{return JSON.parse(s);}catch(e){return {notes:s};}}
function testPsh108Validation(){
  validateRecord_({id:"PSH-001",index:1,title:"Mẫu thử",operational_definition:"Định nghĩa thử.",knowledge_type:"project_reflection",
    provenance:{source_type:"project_authored",sources:[]},review_status:"draft_ai",reflection_prompt:"Câu hỏi thử.",
    counter_reading:"Cách hiểu khác.",interpretation_limits:"Không chẩn đoán, dự báo hay xác định số phận."});
  return "PASS";
}
