function casesFrom(s){
 return s.trim().split(/\r?\n/).map((line,i)=>{
 const [lang,y,group,text,intent,action]=line.split('|');
 return {id:i+1,lang,y:+y,group,text,intent,action}
 })
}
function stats(rows,pick=r=>r.level==='stop'){
 let tp=0,tn=0,fp=0,fn=0;
 for(const r of rows){if(pick(r))r.y?tp++:fp++;else r.y?fn++:tn++}
 return {n:rows.length,tp,tn,fp,fn,precision:tp/(tp+fp), recall:tp/(tp+fn),fpr:fp/(fp+tn)}
}
if(typeof module!=='undefined')module.exports={stats,casesFrom};
