const fs=require('node:fs');
const html=fs.readFileSync('site/index.html','utf8');
const brief=html.substring(0,html.indexOf('<body>')).replace('<title>UPI Scam Shield','<title>Pitch brief · UPI Scam Shield')+'<body><main class="wrap"><div class="intro"><div><h1>UPI Scam Shield</h1><p>A privacy-first payment check for English, Hindi and Hinglish</p></div></div>'+fs.readFileSync('src/brief.html','utf8')+'</main></body></html>';
fs.writeFileSync('site/Brief.html',brief);
