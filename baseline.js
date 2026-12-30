const fs=require('node:fs'),crypto=require('node:crypto');
const buf=fs.readFileSync(process.argv[2]);
const hash=t=>crypto.createHash('sha256').update(t).digest('hex');
const rows=buf.toString().trim().split(/\r?\n/).filter(l=>/^(spam|ham)\t/.test(l)).map(line=>{
 const t=line.slice(line.indexOf('\t')+1).toLowerCase().replace(/\s+/g,' ').trim();
 return {test:parseInt(hash(t).slice(0,8),16)%5===0,y:+line.startsWith('spam'),words:t.match(/[\p{L}\d]+/gu)||[]}
});
const counts=[0,0],tokens=[0,0],v=new Map();
for(const {y,words,test} of rows)if(!test){
 counts[y]++;
 for(const word of words){
  if(!v.has(word))v.set(word,[0,0]);
  v.get(word)[y]++;tokens[y]++
 }
}
const out={hash:hash(buf),train:counts[0]+counts[1],test:rows.length-counts[0]-counts[1],tp:0,tn:0,fp:0,fn:0};
for(const {y,words,test} of rows)if(test){
 const scores=counts.map((n,c)=>Math.log(n)+words.reduce((a,w)=>a+(v.has(w)?Math.log((1+v.get(w)[c])/(tokens[c]+v.size)):0),0));
 const p=+(scores[1]>scores[0]);
 out[(p===y?'t':'f')+(p?'p':'n')]++;
}
fs.writeFileSync('data/uci.json',JSON.stringify(out,null,2));console.log(out)
