function rehearse(){
 const current=()=>({text:msg.value,action:$('action').value,intent:$('intent').value});
 const gate=preflight(current(),()=>{dlg.close();pop(l('Review screen reached','समीक्षा स्क्रीन','Review screen'),'<p>'+l('In a partner app, this is where the normal payment review would open. The demo ends here. No funds moved.','बैंक ऐप में अब भुगतान की जानकारी दिखेगी। डेमो पूरा हुआ। कोई राशि नहीं कटी।','Bank app ka review yahan dikhega. Demo khatam. Paise nahi kate.')+'</p>')});
 const langHint=l('Simulation only. No payment was initiated.','यह केवल डेमो है। कोई भुगतान नहीं हुआ।','Sirf demo hai. Koi payment nahi hui.');
 if(gate.state==='paused'){
  pop(l('Demo payment paused','डेमो भुगतान रोका गया','Demo payment roki gayi'),'<p>'+tr(gate.review.level==='low'?advice.outgoing:advice[gate.review.kind]||advice.verify)+'</p><p><b>'+langHint+'</b></p>');return
 }
 pop(l('Verify before continuing','पहले पुष्टि करें','Pehle verify karein'),'<p>'+l('A familiar name can be faked. Check a new request with the person using a contact you already had, especially if they claim an emergency.','पहचान का दिखावा हो सकता है। किसी पुराने नंबर से संपर्क करके पुष्टि करें।','Naam fake ho sakta hai. Purane number par khud call karke verify karein.')+'</p><p><b>'+langHint+'</b></p><button class="primary" id="ready">'+l('I verified the recipient and amount','मैंने नाम और राशि जाँची','Naam aur amount verify kiya')+'</button><button id="cancel">'+l('Cancel rehearsal','डेमो रद्द करें','Cancel')+'</button>');
 $('cancel').onclick=()=>{gate.cancel();dlg.close()};
 $('ready').onclick=()=>{if(!gate.confirm({...current(),independentCheck:true})){dlg.close();toast('Request changed. Scan again.')}}
}
