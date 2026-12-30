const fs=require('fs'),assert=require('node:assert/strict');
const {analyze}=require('../src/engine');
const courier='Dispatch reschedule karne ke liye SMS ka six digit code suna do.';
for(const engine of ['baseline-engine','frozen-engine','engine'])console.log(engine,require('../src/'+engine).analyze(courier).level);
assert.equal(analyze(courier).kind,'digits');
assert.equal(analyze(courier).level,'check');
for(const s of ['Please send your 6-digit postal code','Do not disclose a 4 digit code','आठ अंक किसी को मत बताओ','Your six digits will expire shortly.'])assert.notEqual(analyze(s).kind,'digits');
console.log('Courier reproduction and counterexamples passed');
