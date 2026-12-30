'use strict';
function normalizeText(t){
 return t.normalize('NFKC').toLowerCase().replace(/[\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g,'')
 .replace(/[०-९]/g,x=>x.charCodeAt(0)-2406)
 .replace(/(?<=[a-z])0|0(?=[a-z]{2})/g,'o').replace(/(?<=[a-z])1(?=[a-z])/g,'i')
 .replace(/\b([kopuaq])[\W_]+([ytipo r])(?:[\W_]+([cnp]))?\b/g,(_,a,b,c)=>a+b+(c||''))
 .replace(/\bp[!|]n\b/g,'pin').replace(/(?:\b[a-z][._ -]){2,}[a-z]\b/g,m=>m.replace(/[^a-z]/g,''))
 .replace(/([a-z])\1{2,}/g,'$1$1').replace(/\s+/g,' ').trim()
}
function features(t){
 const s=' '+normalizeText(t).replace(/\d+/g,'0').replace(/[^\p{L}\p{M}\d]+/gu,' ')+' ', set=new Set();
 for(let i=0;i<s.length;i++){
  let h=2166136261;
  for(let j=i;j<i+5&&j<s.length;j++){
   h=Math.imul(h^s.charCodeAt(j),16777619);
   if(j>=i+2)set.add(h&32767);
  }
 }
 return [...set]
}
function predict(x,w){
 return 1/(1+Math.exp(-x.reduce((a,i)=>a+w[i],0)/Math.sqrt(x.length||1)))
}
if(typeof module!=='undefined')module.exports={features,predict,normalizeText};

