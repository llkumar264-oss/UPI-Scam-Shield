const $=id=>document.getElementById(id), msg=$('message'),dlg=document.querySelector('dialog');
const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=ic(i.dataset.i));
let lang=0,channel=0,selected=0,page=0,result,timer;
const l=(...a)=>a[lang],tr=a=>a[lang];
function toast(t){clearTimeout(timer);$('toast').textContent=t;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,3400)}
function pop(title,html){$('modalTitle').textContent=title;$('inside').innerHTML=html;dlg.showModal()}
$('close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left)dlg.close()};
$('help').onclick=()=>pop(l('Already sent money?','पैसे भेज दिए?','Paise bhej diye?'),'<p>'+l('Contact your bank immediately through its official app or helpline. Report suspected financial cyber fraud in India by calling 1930 right away.','तुरंत अपने बैंक के आधिकारिक नंबर पर संपर्क करें। भारत में वित्तीय साइबर ठगी की रिपोर्ट के लिए अभी 1930 पर कॉल करें।','Turant apne bank ki official helpline par call karein. India mein financial cyber fraud ki report abhi 1930 par karein.')+'</p><a class="primary" href="tel:1930">'+ic('phone')+' '+l('Call','कॉल करें','Call')+' 1930</a><p>'+l('Save the transaction ID, screenshots and sender details. File a complaint on the official portal.','लेनदेन आईडी, स्क्रीनशॉट और नंबर सुरक्षित रखें। आधिकारिक पोर्टल पर शिकायत दर्ज करें।','Transaction ID, screenshots aur sender details save karein. Official portal par complaint karein.')+'</p><p><a target="_blank" rel="noopener noreferrer" href="https://cybercrime.gov.in/">cybercrime.gov.in ↗</a></p>');
$('about').onclick=$('privacy').onclick=()=>pop('How it works','<p>Paste a message or describe a UPI request. A local language model and rules check for pressure, requests for secrets and mismatches between incoming money and an outgoing payment.</p><p>The scanner does not read your inbox, open links, check sender identities or control any payment app. It cannot guarantee safety.</p><p>Analysis runs in this tab. There are no uploads, analytics or saved scan history. Clear the editor after use. Your clipboard and browser are controlled separately.</p><p>Use the language menu to change warnings. The test lab and deployment brief are in English.</p>');
function samples(){
 $('samples').innerHTML=examples.slice(page*5,page*5+5).map(([name,desc,icon],j)=>{
  const i=j+page*5, [bg,fg]=[['#fff1d9','#e58a03'],['#f0eaff','#8450e7'],['#e5efff','#2664e8'],['#ffebef','#e44970'],['#dcf8f0','#009474']][j];
  return '<button data-ex="'+i+'" class="sample '+(i===selected?'selected':'')+'" aria-pressed="'+(i===selected)+'"><span class="mark" style="--bg:'+bg+';--fg:'+fg+'">'+ic(icon)+'</span><span><b>'+name+'</b><small>'+desc+'</small></span>'+ic('up')+'</button>'
 }).join('');
 $('more').innerHTML=(page?'First examples':'More examples')+ic('right')
}
$('more').onclick=()=>{page=1-page;samples()};
function choose(c){
 channel=+c;$('context').hidden=channel!==2;
 document.querySelectorAll('[data-channel]').forEach(b=>{const on=+b.dataset.channel===channel;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 $('editTitle').textContent=channel===2?l('Check a UPI request','यूपीआई अनुरोध जाँचें','UPI request check karein'):l('Check a message','संदेश जाँचें','Message check karein');
 $('scan').lastElementChild.textContent=channel===2?l('Check payment','भुगतान जाँचें','Payment check karein'):l('Scan message','संदेश स्कैन करें','Message scan karein');
 msg.placeholder=channel===2?'Enter a payment note or paste a upi://pay link…':l('Paste a message here. Leave out PINs and OTPs.','यहाँ संदेश डालें। पिन या ओटीपी न लिखें।','Message yahan paste karein. PIN ya OTP na daalein.');
}
function loadExample(i){
 const [,,,c,text,intent,action]=examples[i];selected=i;choose(c);msg.value=text;$('intent').value=intent||'unknown';$('action').value=action||'pay';samples();scan()
}
$('samples').onclick=e=>{const b=e.target.closest('[data-ex]');if(b){loadExample(+b.dataset.ex);if(innerWidth<741)$('verdict').scrollIntoView({block:'center'})}};
document.querySelectorAll('[data-channel]').forEach(b=>b.onclick=()=>{
 const c=+b.dataset.channel;if(c===channel)return;
 if(selected>=0)loadExample([0,1,2][c]);else{choose(c);scan()}
});
function manual(){if(selected!==-1){selected=-1;samples()}scan()}
msg.oninput=$('action').onchange=$('intent').onchange=manual;
$('lang').onchange=()=>{lang=+$('lang').value;choose(channel);$('clear').lastElementChild.textContent=l('Clear','हटाएँ','Clear');$('sub').textContent=l('Check a message or payment request before you act.','कोई कदम उठाने से पहले संदेश या भुगतान अनुरोध जाँचें।','Kuch bhi karne se pehle message ya payment request check karein.');scan()};
$('clear').onclick=()=>{msg.value='';$('intent').value='unknown';$('action').value='unknown';manual();msg.focus()};
$('paste').onclick=async()=>{try{const v=await navigator.clipboard.readText();if(!v)throw Error();msg.value=v;manual()}catch{msg.focus();msg.select();toast('Paste using Ctrl + V, ⌘ + V or a long press.')}};
function scan(){
 const ctx=channel===2?{intent:$('intent').value,action:$('action').value}:{};
 result=Shield.analyze(msg.value,ctx);
 const r=result,v=$('verdict'),t=msg.value;
 $('count').textContent=t.length+' / 4096';$('scan').disabled=r.level==='empty';
 const key=r.kind==='threat'&&/power|electricity|bijli|बिजली/i.test(t)?'bill':r.kind==='verify'&&r.level==='stop'&&/kyc|केवाईसी/i.test(t)?'kyc':r.kind;
 const risk={stop:['High risk','अधिक खतरा','High risk'],check:['Caution','सावधानी','Savdhaan'],low:['Lower risk','कम खतरा','Kam risk'],empty:['Waiting','प्रतीक्षा','Waiting']};
 const heading=tr(labels[key]);
 const clues=Shield.clues(t);clues.rush=clues.time;clues.credentials=clues.pin;clues.authority=clues.account;clues.approval=clues.approve;const lines=r.reasons.slice(0,3).map(k=>'<div class="reason">'+ic(reasons[k][0])+'<span>'+reasons[k][lang+1]+'</span>'+(clues[k]?'<small class=clue>&ldquo;'+esc(clues[k])+'&rdquo;</small>':'')+'</div>').join('');
 v.className='card '+r.level;
 v.setAttribute('lang',['en','hi','hi-Latn'][lang]);
 v.innerHTML='<div class="hero"><span class="badge">'+ic(r.level==='stop'||r.level==='check'?'alert':'shield')+tr(risk[r.level])+'</span><h2>'+heading+'</h2>'+art(r.level)+'</div><div class="evidence">'+
 (lines?'<h3>'+l('Warning signs','खतरे के संकेत','Warning signs')+'</h3>'+lines:'<h3>'+l('How to use this result','ध्यान रखें','Dhyaan rakhein')+'</h3><p>'+(r.level==='empty'?l('Paste a message or pick an example below.','संदेश डालें या नीचे उदाहरण चुनें।','Message daalein ya example chunein.'):l('No strong match was found. Scammers can impersonate people you know. This scan cannot verify the sender.','ठगी के स्पष्ट संकेत नहीं मिले। पहचान की पुष्टि अलग से करें।','Saaf sanket nahi mile. Sender ki pehchaan alag se check karein.'))+'</p>')+
 (r.amount?'<p><b>₹'+esc(r.amount)+' · '+l('Outgoing UPI request','खाते से भुगतान','Paise jaayenge')+'</b></p>':'')+
 '</div><div class="next">'+ic('shield')+'<div><h3>'+l('What to do','क्या करें','Kya karein')+'</h3><p>'+tr(advice[key]||advice.verify)+'</p></div></div>'+
 (channel===2&&r.level!=='empty'?'<button class="primary" id="guard">'+ic('lock')+l('Simulate approval','मंज़ूरी का डेमो','Approval demo')+'</button>':'');
 if($('guard'))$('guard').onclick=rehearse;
}
$('scan').onclick=()=>{scan();$('verdict').focus({preventScroll:true});$('verdict').animate([{opacity:.5},{opacity:1}],{duration:270});if(innerWidth<741)$('verdict').scrollIntoView({block:'center'});else toast(l('Scan complete','जाँच पूरी हुई','Scan complete')+' · '+$('verdict').querySelector('.badge').textContent)};
function navigate(p){
 for(const name of ['scanner','lab','plan'])$(name).hidden=p!==name;
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.page===p));
 if(p==='lab')runLab();window.scrollTo(0,0)
}
document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>navigate(b.dataset.page));
let labRows=[];
const pct=x=>Number.isFinite(x)?+(x*100).toFixed(1)+'%':'—';
const strategy=r=>$('policy').value==='model'?r.score>=.5:$('policy').value==='both'?r.hold:r.level==='stop';
function runLab(){
 const cases=casesFrom(datasets[+$('dataset').value]).filter(c=>!$('slice').value||c.lang===$('slice').value);
 const start=performance.now();labRows=cases.map(c=>({...c,...Shield.analyze(c.text,c)}));
 $('speed').textContent=cases.length+' scans · '+(performance.now()-start).toFixed(1)+' ms total';
 const s=stats(labRows,strategy);
 $('metrics').innerHTML=[['Precision',s.precision,s.tp+' / '+(s.tp+s.fp)+' warnings correct'],['Recall',s.recall,s.tp+' / '+(s.tp+s.fn)+' scams flagged'],['False alarm rate',s.fpr,s.fp+' / '+(s.tn+s.fp)+' legitimate flagged']].map(([name,x,detail])=>'<div class="stat">'+name+'<strong>'+pct(x)+'</strong><small>'+detail+'</small></div>').join('');
 $('caveat').textContent=($('dataset').value==='0'?'Synthetic retest, previously inspected. ':$('dataset').value==='3'?'Synthetic code cases, separate follow-up. ':'Synthetic development data. ')+s.fn+' missed scams · '+s.fp+' false alarms. '+($('policy').value==='stop'?'Cautions are counted as negative.':'')+' Timing covers local inference only.';
 showCases()
}
function showCases(){
 const f=$('show').value,rows=labRows.filter(r=>f==='all'||(f==='errors'?+strategy(r)!==r.y:r.group===f));
 $('cases').innerHTML=rows.length?'<table><thead><tr><th>Message</th><th>Type</th><th>Label</th><th>Flagged</th><th>App verdict</th><th></th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+esc(r.text)+(r.intent?'<br><small>Intent: '+r.intent+' · Action: '+r.action+'</small>':'')+'</td><td>'+r.group+'</td><td>'+(r.y?'Scam':'Legitimate')+'</td><td>'+(strategy(r)?'Yes':'No')+'</td><td>'+({stop:'High risk',low:'Lower risk',check:'Caution'})[r.level]+'</td><td><button data-test="'+r.id+'">Try '+ic('arrow')+'</button></td></tr>').join('')+'</tbody></table>':'<p>No matches for this filter.</p>'
}
$('cases').onclick=e=>{const b=e.target.closest('[data-test]');if(!b)return;const r=labRows.find(c=>c.id===+b.dataset.test);choose(r.intent?2:0);msg.value=r.text;$('intent').value=r.intent||'unknown';$('action').value=r.action||'pay';manual();navigate('scanner')};
$('rerun').onclick=()=>{runLab();toast('Benchmark complete')};
$('dataset').onchange=$('slice').onchange=$('policy').onchange=runLab;
$('show').onchange=showCases;
$('uci').innerHTML='English spam baseline · Multinomial Naive Bayes on the <a target="_blank" href="https://archive.ics.uci.edu/dataset/228/sms%2Bspam%2Bcollection">UCI SMS Spam Collection</a>. '+uci.train+' training and '+uci.test+' test messages. Spam precision '+pct(uci.tp/(uci.tp+uci.fp))+', recall '+pct(uci.tp/(uci.tp+uci.fn))+'. Spam and UPI fraud use different labels. These scores are not comparable.';
$('print').onclick=()=>window.print();
loadExample(0);



