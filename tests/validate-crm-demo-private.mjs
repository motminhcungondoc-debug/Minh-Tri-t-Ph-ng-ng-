import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

test("CRM prototype is excluded from the public build", async()=>{
 await assert.rejects(access(resolve("dist-public/tools/crm-demo/index.html")));
 const publicHome=await readFile(resolve("dist-public/index.html"),"utf8");
 assert.doesNotMatch(publicHome,/CRM_SERVICE_VERTICAL_SLICE|DEMO-L-001|tools\/crm-demo/i);
});

test("CRM prototype contains no external destinations or network/storage hooks", async()=>{
 const files=[
  resolve("tools/crm-demo/index.html"),
  resolve("tools/crm-demo/crm-demo.mjs")
 ];
 for(const file of files){
  const content=await readFile(file,"utf8");
  assert.doesNotMatch(content,/https?:\/\//i);
  assert.doesNotMatch(content,/(fetch\s*\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie)/i);
 }
});
