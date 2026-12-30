// Advisory adapter. A partner must call it with its own trusted transaction fields.
// The callback may show a native confirmation screen. It must never move funds.
function preflight(transaction,showReview){
 const {action,intent,text='',independentCheck=false}=transaction;
 const review=(typeof module!=='undefined'?require('./engine'):Shield).analyze(text,{action,intent});
 const mismatch=review.action!==action;
 let state=review.hold||action!=='pay'||mismatch||intent!=='send'?'paused':'verify';
 const baseline=Object.freeze({text,action,intent,amount:transaction.amount,payee:transaction.payee,reference:transaction.reference});
 return {
   review:Object.freeze(review),
   get state(){return state},
   cancel(){if(state==='verify')state='cancelled'},
   confirm(current){
    if(state!=='verify')return false;
    if(!current||!current.independentCheck||Object.keys(baseline).some(k=>baseline[k]!==current[k])){
     state='paused';return false
    }
    state='review';showReview(baseline);return true
   }
 }
}
if(typeof module!=='undefined')module.exports={preflight};
