const fs=require('node:fs'), {features,predict}=require('./src/features');
const rows=fs.readFileSync('data/train.txt','utf8').trim().split(/\r?\n/).flatMap(line=>{
 const [head,...ends]=line.slice(2).split('|');
 return ends.flatMap(tail=>['. ',' — '].map((sep,k)=>({text:k?tail+sep+head:head+sep+tail,y:+(line[0]==='+')})))
});
const examples=rows.map(({text,y})=>[features(text),y]), w=new Float64Array(32768);
let seed=3844;
for(let epoch=0;epoch<36;epoch++){
 for(let i=examples.length-1;i>0;i--){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0;
  const j=seed%(i+1);
  [examples[i],examples[j]]=[examples[j],examples[i]]
 }
 for(const [x,y] of examples){
  const delta=(y-predict(x,w))*1.25/Math.sqrt(x.length);
  for(const i of x)w[i]+=delta
 }
}
const packed=Buffer.from(w.map(v=>Math.max(-127,Math.min(127,Math.round(v*48)))));
fs.writeFileSync('src/model.js',"const weights=Int8Array.from(atob('"+packed.toString('base64')+"'),c=>c.charCodeAt(0));\nconst model=Float32Array.from(weights,x=>x/48);\nif(typeof module!=='undefined')module.exports=model;\n");
console.log('Trained on',rows.length,'synthetic texts. Max weight',Math.max(...w));
