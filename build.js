const fs=require('node:fs'),read=file=>fs.readFileSync(file,'utf8');
const js='const datasets='+JSON.stringify(['audit','fresh','challenge','numbered'].map(k=>read('data/'+k+'.txt')))+',uci='+read('data/uci.json')+';\n'+['icons','features','model','engine','gate','payment','metrics','copy','app'].map(n=>read('src/'+n+'.js')).join('\n');
new Function(js);
const html=read('src/index.html').replace('/*CSS*/',()=>read('src/style.css').replace('FONTDATA',fs.readFileSync('src/inter.woff2').toString('base64'))).replace('<div id="brief"></div>',()=>'<div id="brief">'+read('src/brief.html')+'</div>').replace('/*JS*/',()=>js).replace('</html>',()=>'<!-- Inter font license\n'+read('src/LICENSE.txt')+'\n--></html>');
fs.mkdirSync('site',{recursive:true});fs.writeFileSync('site/index.html',html);
console.log('Built site/index.html',Buffer.byteLength(html),'bytes');

