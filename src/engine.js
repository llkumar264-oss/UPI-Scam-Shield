'use strict';
const Shield=(()=>{
 const node=typeof module!=='undefined';
 const fx=node?require('./features'):{normalizeText,features,predict};
 const w=node?require('./model'):model;
 const rx={
   threat:/dis[\s-]?connect|cut (?:off|today|tonight|at|by|within|your)|suspend|deactivat|terminat|shut (?:down|off)|will (?:be )?(?:cut|block|freeze|expire)|block(?:ed)? (?:ho|today|soon)|band (?:ho|kar)|ka+t (?:di|ho|ja|denge)|katne|kategi|ruk ja|काट|कट[ने ]|बंद (?:हो|कर)|ब्लॉक|रोक द|निलंबित|निष्क्रिय|सीज़|जब्त|arrest|warrant|legal action|freeze|frozen|बंद होगी|समाप्त हो/,
   time:/immediat|urgent|tonight|within|right now|today|last chance|final (?:warning|notice)|\bnow\b|hurry|minutes?|aaj|abh[iy]|turant|jaldi|raat|फौरन|आज|अभी|तुरंत|तत्काल|मिनट|रात|जल्द/,
   contact:/\b(?:call|ring|dial|contact|whatsapp|helpline|phone|text me|reach out|callback|reply|sampark|karen sampark)\b|कॉल|सम्पर्क|संपर्क|फ़?ोन|डायल|इस नंबर|(?:\+91[ -]?)?[6-9][\dx -]{8,13}[\dx]/,
   link:/https?:|www\.|(?:[a-z0-9-]+\.)+(?:com|org|co|in|io|xyz|ly|me|example|net|top|app|info|site|click)\b|\blink\b|click|लिंक|क्लिक/,
   account:/\b(?:kyc|bank|account|sim|pan|card|payments?|electricity|power|bijli|bill|aadhaa?r|wallet|parcel|delivery|courier|toll|fastag|gas|fine|challan|tax|customs|support|customer care|police|cbi|rbi|verification)\b|टोल|बिजली|बिल|केवाईसी|खात|बैंक|सिम|कार्ड|पार्सल|पुलिस|केवाइसी|आधार/,
   reward:/refund|cash\s?back|reward|prize|won\b|winnings?|lottery|receive\b|receiving|incoming|reversal|reimburse|collect (?:your|money|cash)|claim|subsidy|payout|credit (?:your|into|of)|money back|scholarship|getting paid|paise (?:paane|pane|lene|mil)|paisa (?:lene|mil)|inaam|inam|jeeta|jeet g|wap[a]?s|रिफंड|रिफ़ंड|इनाम|के लिए राशि पाने|पाने के लिए|मिलें?गे|प्राप्त|कैशबैक|वापस|लॉटरी|छात्रवृत्ति|सब्सिडी|जीत/,
   pin:/\b(?:m?pin|passcode|password|cvv|otp|one time (?:code|password)|verification code|security code)\b|पिन|ओटीपी|ओ टी पी|पासवर्ड|सीवीवी|कोड/,
   disclose:/\b(?:share|tell|send|give|disclose|reveal|read (?:it |me )?out|forward|reply|dictate|provide|confirm your|bata\w*|bol\w*|bhej\w*|dedo)\b|बताओ|बता[इईए]|बताय|भेज|साझा|बोल|शेयर|दें/,
   enter:/\b(?:enter|put|type|input|use|punch|fill|verify|da+l\w*|lagao|bhar\w*)\b|डाल|दर्ज|भरें|लगाएं/,
   approve:/approv|accept|authori[sz]e|tap pay|press pay|confirm (?:the |this )?(?:payment|request|mandate)|स्वीकार|मंजू[ऱ]|अप्रूव|एक्सेप्ट|पे दबा/,
   request:/request|collect|mandate|autopay|auto-debit|अनुरोध|रिक्वेस्ट|भुगतान|मैंडेट/,
   scan:/\b(?:qr|scan|barcode|q r)\b|क्यूआर|स्कैन|क्यू आर/,
   remote:/any\s?desk|team\s?viewer|quicksupport|rustdesk|remote (?:access|support|control|desktop)|एनीडेस्क|टीमव्यूअर|रिमोट एक्सेस|\.apk\b/,
   screen:/screen.{0,18}(?:sh[ae]r|dikha|cast|mirror|record|access)|(?:sh[ae]r|see|view|show|broadcast|mirror|cast|record).{0,18}screen|स्क्रीन.{0,15}(?:शेयर|साझा|दिखा|कास्ट|रिकॉर्ड)|डिस्प्ले.{0,10}दिखा/,
   install:/install|download|open (?:this|the) app|enable|grant|allow|डाउनलोड|इंस्टॉल|इंस्टाल|अनुमति/,
   bait:/task|part.time|work from home|earn|job|invest|returns?|profit|commission|double|trading|hiring|vacancy|salary|rating|naukri|kamai|कमाई|नौकरी|काम करके|मुनाफा|निवेश|टास्क|दोगुना|कमीशन/,
   advance:/deposit|registration|fee\b|charges?|advance|unlock|processing|recharge|activation|refundable|token|security amount|upfront|release|withdraw|सिक्योरिटी|शुल्क|फीस|रिचार्ज|डिपॉजिट|अग्रिम|जमा कर/,
   money:/\b(?:send|transfer|pay|deposit|remit|wire|move|upi|bharo|bhej\w*|rup[ae]y\w*|jama|paise|paisa|rs)\b|₹|भुगतान|ट्रांसफर|पैसे|भेज|रुपये|जमा कर|यूपीआई/,
   divert:/(?:temporary|safe|secure) (?:account|wallet|vault)|secure (?:account|wallet)|safety account|verification account|custody|सुरक्षित खाते|जांच खाते|जाँच खाते|सेफ अकाउंट/,
   secret:/stay on (?:the )?(?:line|call)|do not (?:hang up|tell)|don.t (?:hang up|tell)|keep (?:it|this) secret|confidential|किसी को मत बताना|फोन मत काट|कॉल मत काट|kisi ko mat batana/,
   official:/visit (?:your |the |nearest )*(?:bank|branch)|official (?:app|website|number)|number (?:on|printed)|आधिकारिक|शाखा|branch (?:ja|mein)/,
   social:/new (?:number|phone)|mera naya number|naya no|phone (?:lost|kho|toot)|नया नंबर|फोन खो|hospital|अस्पताल|emergency|accident|gift cards?|voucher codes?/,
 };
 // Remove only a local negative instruction. A second, affirmative request must still be scored.
 function positive(t){
  return t.split(/[!।;\n,]|\.(?=\s|$)|\b(?:but|instead|lekin)\b|लेकिन/).map(s=>s
    .replace(/\b(?:don['’]?t|do not|never(?: need to)?|won't|will not|cannot|no need to|not required to)\s+(?:ever\s+)?(?:ask (?:you )?(?:for |to )?)?(?:share|tell|disclose|enter|send|give|provide|reveal|install|download|scan|click|approve|accept|pay|call|forward|open|use|transfer|type|respond|read out|verify)\b.{0,41}?(?=\band\b|\bthen\b|$)/g,' ')
    .replace(/\b(?:no (?:upi )?pin (?:is )?(?:needed|required)|(?:upi )?pin (?:is )?(?:not|never) (?:needed|required))\b/g,' ')
    .replace(/(?:share|forward|call|scan|click|install|bata\w*|bhej\w*|da+l\w*|pay|accept|approve)\s+(?:kabhi\s+)?(?:mat|nahi|na)\s*\w*|\b(?:mat|na)\s+(?:bata\w*|bhej\w*|da+l\w*|karo)/g,' ')
    .replace(/(?:शेयर|साझा|स्कैन|क्लिक|कॉल|इंस्टॉल|डाउनलोड|दर्ज|भुगतान|स्वीकार)\s+(?:मत|न|नहीं)\s*कर[^\s]*|(?:मत|न|नहीं)\s*(?:बत[^\s]*|भेज[^\s]*|डाल[^\s]*|दें)/g,' ')
  ).join(' ')
 }

 // Keep the model frozen. Apply local spelling and negation rules only to evidence.
 function credentials(t){
   return t.replace(/(?<![\p{L}\p{M}])(?:o[\p{P}\p{Z}\s+*]{0,6}t[\p{P}\p{Z}\s+*]{0,6}p|ओ[\p{P}\p{Z}\s+*]{0,6}टी[\p{P}\p{Z}\s+*]{0,6}पी)(?![\p{L}\p{M}])/gu,' otp ')
    .replace(/\b(?:never|do not|don['’]?t|should not|must not)\s+(?:ever\s+)?(?:give|send|share|dictate|read out|disclose|tell|reveal|forward|say|speak)\b/g,' ')
    .replace(/(?:नेवर|मत|नहीं|न)\s*(?:सुन[^\s।,]*|देना|दीजिए|बता[^\s।,]*)|\b(?:mat|na|nahi)\s+(?:dena|sunao|suna|bolna|bol|do)\b/g,' ')
    .replace(/\b(?:one[- ]time (?:passcode|password|code)|verification passcode)\b/g,' otp ');
 }
 function identityPressure(t){
   const claim=/\b(?:i['’]?m|i am|this is|it['’]?s|speaking|here|your|main|mai|mein|hu|hoon|tumhar\w*|aapka|aapki)\b|मैं|बोल रह|तुम्हार|आपक[ाीे]/.test(t);
   const setback=/\b(?:stolen|stranded|locked out|broke[n]?|lost|unable|declined|failed|injured|stuck|can['’]?t|cannot|not working|isn['’]?t working|need help|chori|phas\w*|kharab|chal nahi|nahi chal|kho gaya|band hai|urgent|emergency)\b|नहीं चल|फँस|चोरी|गुम|परेशान|खो ग|बंद है|अटक|मुसीबत|चोट/.test(t);
   const reroute=/(?:personal|private|alternate|different|new|another|doosre|naye)\s+(?:account|upi|id|wallet|number|khate)|निजी खात|व्यक्तिगत खात|दूसरे खात|नए खात|नये खात|नए नंबर|निजी नंबर/.test(t);
   const ask=/\b(?:pay|lend|transfer|wire|remit|loan me|bhej\w*|jama kar\w*|daal\w*|payment kar\w*)\b|(?:send|spare|cover|spot|front|float|advance).{0,35}(?:\d|₹|money|cash|rent|bill|rupees|fare|funds|fee)|(?:पैस|रुप|खात|₹|फीस|किराय|बिल|रकम|भुगतान|\d).{0,40}(?:कर[ोें]|कर द|डाल|दे द|जमा|भेज|ट्रांसफर)/.test(t);
   return ask&&(reroute||claim&&setback)
 }


 // A numbered code might be a delivery hand-off code. Ask the user to
 // verify its purpose, without assuming it authorises a bank transaction.
 function numberedCode(t){
   const code=/(?:\b(?:[4-8]|four|five|six|seven|eight|char|chaar|paanch|cheh|chhe|saat|aath)\b|चार|पांच|पाँच|छह|छः|सात|आठ)\s*[-– ]?\s*(?:digits?\b|numbers?\b|ank\w*|अंक|अङ्क)|(?:login|sign[- ]in|authentication|access|sms|verification|security|verify)\s*(?:wa[li]a\s*)?(?:code|digits?)\b/;
   const disclose=/\b(?:say|recite|relay|forward|dictate|text|read|share|send|pass on|tell|give|repeat|provide|bata\w*|bta\w*|bol\w*|bhej\w*|suna\w*|dena|dedo)\b|बत[^\s]*|भेज|दोहरा|सुना|बोल|पढ़|साझा|शेयर|दीजिए|देना/;
   const exclude=/\b(?:postal|zip|pincode|pin code|order id|tracking|invoice|area code|roll number|product code|sku|reference number)\b|पिनकोड|डाक कोड/;
   return t.split(/[।;!?]|\.(?=\s|$)|\b(?:but|lekin|instead)\b|लेकिन/).some(line=>{
     const affirmative=line.replace(/\b(?:never|do not|don't|don’t|must not|should not)\s+(?:ever\s+)?(?:share|repeat|read|forward|send|tell|give|say|provide|text|pass on|dictate)\b/g,' ')
      .replace(/\b(?:mat|na|nahi)\s+(?:bata\w*|bhej\w*|bol\w*|dena|do|suna\w*)|(?:share|send|forward|bata\w*|bol\w*)\s+(?:mat|na|nahi)\b/g,' ')
      .replace(/(?:कभी\s+)?(?:मत|न|नहीं)\s+(?:बत[^\s]*|देना|बोल[^\s]*|भेज[^\s]*|दीजिए|सुन[^\s]*)|(?:शेयर|साझा)\s+(?:मत|न|नहीं)\s+कर[^\s]*/g,' ');
     const match=affirmative.match(code);
     if(!match||exclude.test(line))return false;
     const window=affirmative.slice(Math.max(0,match.index-80),match.index+match[0].length+80);
     return disclose.test(window)&&!/read (?:the |this )?(?:safety|instructions)|sent you|we (?:will )?send|we (?:will )?text/.test(window)
   })
 }

 function analyze(input,ctx={}){
  const raw=String(input??'').trim(), overflow=raw.length>4096;
  const t=fx.normalizeText(raw.slice(0,4096)),uri=t.match(/upi:\/\/(?:pay|mandate)\?[^\s]+/i)?.[0];
  let note='',amount='',action=ctx.action||'unknown';
  if(uri){
   const q=new URLSearchParams(uri.split('?')[1]);
   note=q.get('tn')||'';
   if(/^\d{1,8}(?:\.\d{1,2})?$/.test(q.get('am')||'')&&q.getAll('am').length===1)amount=q.get('am');
   action=uri.startsWith('upi://pay')?'pay':'mandate'
  }
  const base=t.replace(uri||'','')+' '+fx.normalizeText(note);
  const s=positive(credentials(base).replace(/never call and (?:ask you to )?|never ask you to /g,'never ').replace(/(?:send|forward|share) (?:you )?(?:the |a |my |your )?(?:receipt|invoice|screenshot of the bill)\b/g,'receipt').replace(/(?:फोन|कॉल) काट (?:दें|दो|दीजिए)/g,'hang up').replace(/(?:anydesk|teamviewer)\s+install\s+mat\s+\w+/g,' ')).replace(/स्क्रीन मत दिखा[^\s]*|(?:anydesk|teamviewer)\s+install\s+mat\s+\w+|स्क्रीन साझा नहीं करें/g," "), f=Object.fromEntries(Object.entries(rx).map(([k,r])=>[k,r.test(s)]));
  if(/\botp\b/.test(s)&&/(?:\bread\b.{0,30}\b(?:me|aloud|out)\b|\b(?:say|speak|relay|quote|recite|suna\w*|dena|bta\w*)\b|सुनाइ|सुना|पढ़कर|पढ़ कर|बताना|दीजिए)/.test(s))f.disclose=true;
  const score=fx.predict(fx.features(base),w);
  const debit=action==='pay'||action==='mandate',receive=ctx.intent==='receive';
  const reasons=[], add=(...keys)=>keys.forEach(k=>{if(k&&!reasons.includes(k))reasons.push(k)});
  let level='low',kind='low';
  function raise(l,k,...rs){
   if(level==='low'||(level==='check'&&l==='stop')){kind=k;level=l}
   add(...rs)
  }
  const stop=(...a)=>raise('stop',...a),check=(...a)=>raise('check',...a);
  if(!t&&!debit)return {level:'empty',kind:'empty',reasons:[],score:0,hold:true};
  if(debit&&(receive||f.reward))stop('direction','incoming',action==='mandate'?'mandate':'outgoing');
  if(f.pin&&f.disclose)stop('pin','credentials','sharing');
  if(f.reward&&(f.scan||f.approve||f.pin&&f.enter||f.request&&f.money))stop('refund','reward',f.scan&&'scan',f.approve&&'approval',f.pin&&'credentials',f.request&&'collect');
  if(f.remote||f.screen||f.install&&f.account&&f.link){
   if(f.install||f.account||f.money||f.reward||f.pin||f.time||/\.apk\b/.test(s))stop('access',f.screen?'screen':'install',f.account&&'authority',f.time&&'rush');
   else if(f.remote||f.secret)check('access',f.screen?'screen':'install')
  }
  if(f.divert&&f.money||f.secret&&f.money&&f.account)stop('pressure',f.divert?'divert':'payment',f.secret&&'isolate');
  if(f.threat&&(f.contact&&(!f.official||/this number|इस नंबर|\d{8}/.test(s))||f.link||f.money&&!f.official||f.pin))stop('threat','threat',f.time&&'rush',f.contact&&'contact',f.link&&'link',f.money&&'payment');
  if(kind!=='threat'&&(f.account&&f.link&&(!f.official||f.time)||f.account&&f.contact&&f.time&&!f.official))stop('verify','authority',f.time&&'rush',f.link?'link':'contact');
  const completed=/\b(?:received|credited|mil gaya|aa gaya)\b|मिल गए|जमा हो|मिल गय/.test(s)&&!/\b(?:pay|send|transfer|bhej\w*)\b|भेज|भुगतान करें|जमा कर/.test(s);
  if(!completed&&(f.bait||f.reward)&&f.advance&&f.money)stop('advance',f.bait?'job':'reward','fee');
  if(f.pin&&f.enter&&f.link)stop('pin','credentials','link');
  if(/gift cards?|vouchers?/.test(s)&&/codes?/.test(s)&&/send|share|forward|bhej|dena|buy|kharid/.test(s))stop('pressure','voucher','sharing');
  if(f.social&&f.money&&(f.secret||f.time))stop('pressure','identity','rush');
  if(!completed&&f.reward&&f.money&&/\b(?:pay|send|transfer|bhej\w*)\b|भेजें|भुगतान करें/.test(s))stop('advance','reward','payment');
  if(level==='low'&&numberedCode(base))check('digits','digits','sharing');
  if(level==='low'&&identityPressure(s))check('identity','identity','ask');
  if(f.reward&&f.link)check('verify','reward','link');
  if(f.threat&&f.account&&!f.official&&f.time&&!( /maintenance|मरम्मत|scheduled/.test(s)))check('threat','threat',f.time&&'rush');
  if(level==='low'&&(f.link&&(f.time||f.money)||f.money&&f.social||f.approve&&f.request||f.enter&&f.pin||f.bait&&f.advance||!completed&&f.reward&&f.money&&f.advance))
    check('verify',f.link?'link':f.social?'identity':f.pin?'credentials':f.bait?'job':'approval');
  if(action==='mandate'&&kind!=='direction')check('mandate','mandate');
  if(debit&&action!=='mandate'&&ctx.intent!=='send')check('outgoing','outgoing');
  if(receive&&(f.approve||f.scan||f.enter&&f.pin))stop('direction','incoming',f.approve?'approval':f.scan?'scan':'credentials');
  if(level==='low'&&score>=0.80&&!f.official&&!completed&&(f.time||f.link||f.install||f.approve||f.disclose||f.money&&!f.scan&&!f.pin||f.contact&&!/card|कार्ड/.test(s)))check('model','language');
  if(overflow||t.includes('upi://')&&!uri)check('invalid','invalid');
  return {level,kind,reasons,score,amount,action,hold:level!=='low'}
 }
 return {analyze,clues(input){const t=fx.normalizeText(String(input).slice(0,4096));return Object.fromEntries(Object.entries(rx).map(([k,re])=>[k, (re.exec(t)?.[0]||'').replace(/[0-9]/g,'•').slice(0,32)]))}}
})();
if(typeof module!=='undefined')module.exports=Shield;






