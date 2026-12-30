const paths={
 scan:'M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3M4 12h16',
 flask:'M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
 layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',
 down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',arrow:'M5 12h14m-6-6 6 6-6 6',up:'M6 18 18 6M7 6h11v11',
 life:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M5 5l4 4m6 0 4-4m-4 10 4 4M9 15l-4 4',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6m0-10v.2',
 trash:'M3 6h18M9 6V3h6v3M5.5 6l1 15h11l1-15M10 10v7m4-7v7',
 chat:'M3 6q0-3 3-3h12q3 0 3 3v9q0 3-3 3H9l-6 4zM8 9h8m-8 4h5',
 wa:'M3 21l1.4-5A9.4 9.4 0 1 1 8 20zM8 8l1-1 2 3-1 1q1 2 3 3l1-1 3 2-1 1q-2 2-6-2T8 8',
 rupee:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8.5 7h7m-7 3h7M9 7c6 0 6 6 0 6l5 5',
 paste:'M8 5H5v16h14V5h-3M8 3h8v4H8zM9 12h6m-6 4h4',
 lock:'M5 11h14v10H5zM8 11V7a4 4 0 1 1 8 0v4M12 15v2',
 shield:'M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5zM8 12l3 3 5-6',
 bolt:'M13.5 2 4 14h7l-1 8 10-12h-8z',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
 phone:'M4 3h4l2 5-2.5 2.5q1.5 4 6 6L16 14l5 2v4q0 2-3 1Q5 18 3 6q-.5-3 1-3Z',
 alert:'M10.3 4Q12 1 13.7 4l8.1 14q1.3 2.5-1.7 2.5H3.9q-3 0-1.7-2.5zM12 9v4m0 3v.2',
 user:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21q0-6 8-6 3 0 4 1m2-5 2 2 4-5',
 screen:'M2 4h20v13H2zM12 17v4m-4 0h8M9 11l3-3 3 3m-3-3v6',
 qr:'M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v3h4v3m-6-1v1m6-7v1',
 receipt:'M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2zM9 9h6m-6 4h4',
 bank:'M2 9l10-6 10 6H2ZM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
 x:'m6 6 12 12M6 18 18 6',play:'M6 3v18l15-9z',print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z',
 link:'M10 14a4 4 0 0 0 6 0l4-4a4 4 0 1 0-6-6l-2 2m2 4a4 4 0 0 0-6 0l-4 4a4 4 0 1 0 6 6l2-2',
 check:'m5 12 4 4 10-10',bag:'M3 7h18v13H3zM8 7V4h8v3M3 12q9 3 18 0',gift:'M4 10h16v11H4zM2 6h20v4H2zM12 6v15M12 6Q7-2 6 4q0 2 6 2 6 0 6-2-1-6-6 2'
};
function ic(n){return '<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'}
function art(l){
 const [a,b,c]={stop:['#ff9780','#fa484c','#cb172f'],low:['#67e9c8','#0cbd91','#00765e'],empty:['#97c7ff','#4778ff','#144bc4'],check:['#ffda7f','#ffa01b','#ce6803']}[l];
 const shape='M90 15C105 26 118 30 137 34L137 65C137 97 121 118 90 133C59 118 43 97 43 65V34C62 30 75 26 90 15Z';
 return '<svg aria-hidden="true" class="art" viewBox="0 0 180 150"><defs><linearGradient id="front" x2=".48" y2="1"><stop stop-color="'+a+'"/><stop offset=".64" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient><linearGradient id="shine" x2=".2" y2="1"><stop stop-color="white" stop-opacity=".94"/><stop offset=".64" stop-color="white" stop-opacity=".14"/><stop offset="1" stop-color="white" stop-opacity=".72"/></linearGradient></defs><g fill="none" stroke="'+b+'" opacity=".19"><circle cx="90" cy="75" r="68"/><circle cx="90" cy="75" r="83" stroke-dasharray="3 5"/></g><g fill="'+b+'"><circle cx="26" cy="51" r="3"/><circle cx="149" cy="108" r="3.5"/><circle cx="155" cy="32" r="2.5"/><circle cx="43" cy="125" r="2"/></g><g transform="translate(9 7) scale(.9)" stroke-linejoin="round"><path d="'+shape+'" fill="'+c+'" stroke="'+c+'" stroke-width="6" transform="translate(1 4)"/><path d="'+shape+'" stroke="url(#front)" stroke-width="8" fill="url(#front)"/><path d="'+shape+'" stroke="url(#shine)" stroke-width="2" fill="none"/><path d="M90 22V125Q48 105 49 65V39Q70 35 90 22" fill="white" opacity=".11"/>'+(l==='low'||l==='empty'?'<path d="m67 72 16 16 30-35" stroke="white" fill="none" stroke-linecap="round" stroke-width="10"/>':'<path d="M83 51a7 7 0 0 1 14 0l-2 29a5 5 0 0 1-10 0z" fill="white"/><circle cx="90" cy="99" r="7" fill="white"/>')+'</g></svg>'
}
