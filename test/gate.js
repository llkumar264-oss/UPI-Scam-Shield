const {preflight}=require('../src/gate'),assert=require('node:assert/strict');
const base={intent:'send',action:'pay',text:'Stationery',amount:200,payee:'campus',reference:'demo',independentCheck:true};
let n=0;const inspect=changes=>preflight({...base,...changes},()=>n++);
for(const changes of [{intent:'receive'},{intent:'unknown'},{action:'mandate'},{action:'unknown'},{text:'Refund available, scan the QR now'},{text:'upi://mandate?am=22'},{text:'Please enter PIN'}]){
 const g=inspect(changes);assert.equal(g.state,'paused');assert.equal(g.confirm({...base,...changes}),false)
}
for(const diff of [{amount:310},{payee:'elsewhere'},{reference:'different'},{independentCheck:false},{intent:'receive'},{text:'changed'}]){
 const g=inspect();assert.equal(g.state,'verify');assert(!g.confirm({...base,...diff}));assert(!g.confirm(base))
}
const cancel=inspect();cancel.cancel();assert(!cancel.confirm(base));assert.equal(n,0);
const pass=inspect();assert(pass.confirm(base));assert(!pass.confirm(base));assert.equal(n,1);
console.log('Payment rehearsal tests passed')
