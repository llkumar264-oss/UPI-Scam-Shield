const fs=require('fs'),assert=require('node:assert/strict'),crypto=require('crypto');
const {casesFrom,stats}=require('../src/metrics');
const read=f=>fs.readFileSync(f,'utf8');
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const original=require('../src/baseline-engine'), revised=require('../src/engine');
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\p{P}\s]/gu,'');
const used=new Set(['fresh','challenge','probes'].flatMap(k=>casesFrom(read('data/'+k+'.txt')).map(r=>norm(r.text))));
for(const line of read('data/train.txt').trim().split(/\r?\n/)){
 const [stem,...ends]=line.slice(2).split('|');for(const part of ends){used.add(norm(stem+part));used.add(norm(part+stem))}
}
const numbered=process.argv.includes('--numbered');const audit=casesFrom(read(numbered?'data/numbered.txt':'data/audit.txt'));if(numbered)for(const c of casesFrom(read('data/audit.txt')))used.add(norm(c.text));
assert.equal(audit.length,numbered?24:48);
for(const r of audit){assert(!used.has(norm(r.text)));used.add(norm(r.text))}
const results={};
for(const [name,engine] of Object.entries({original,firstRevision:require('../src/frozen-engine'),revised})){
 const rows=audit.map(c=>({...c,...engine.analyze(c.text)}));
 const report={};
 for(const slice of ['all','otp','identity','digits','en','hi','mix']){
 const subset=rows.filter(r=>slice==='all'||r.group===slice||r.lang===slice);
 report[slice]={strong:stats(subset),any:stats(subset,r=>r.hold)}
 }
 results[name]={report,rows};console.log(name,report.all,report.otp.any.tp,report.identity.any.tp);
 console.log('Errors at either-warning threshold',rows.filter(r=>r.hold!==!!r.y).map(r=>[r.id,r.level,r.kind]))
}
fs.writeFileSync(numbered?'test/numbered-results.json':'test/audit-results.json',JSON.stringify({sha256:Object.fromEntries(['src/baseline-engine.js','src/engine.js','src/frozen-engine.js','src/features.js','src/model.js','data/audit.txt','data/numbered.txt'].map(f=>[f,hash(f)])),results},null,2));

