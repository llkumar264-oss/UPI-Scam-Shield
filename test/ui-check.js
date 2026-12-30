const fs=require('fs'),assert=require('node:assert/strict');
const copy=new Function(fs.readFileSync('src/copy.js','utf8')+';return {labels,advice,reasons,examples}')();
const {analyze}=require('../src/engine'),{casesFrom}=require('../src/metrics');
for(const key of ['probes','audit','numbered','fresh','challenge'])for(const row of casesFrom(fs.readFileSync('data/'+key+'.txt','utf8'))){
 const r=analyze(row.text,row);assert(copy.labels[r.kind],r.kind);r.reasons.forEach(k=>assert(copy.reasons[k],k))
}
const html=fs.readFileSync('site/index.html','utf8');
assert(!/localStorage|sessionStorage|XMLHttpRequest|sendBeacon|fetch\(|<script src|indexedDB/.test(html));
assert(html.includes("connect-src 'none'"));assert(html.includes('Numbered codes'));
console.log('Reason translations and static privacy checks passed');
