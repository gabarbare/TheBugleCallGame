// Portraits dessinés en SVG (style cartoon épais, contours sombres). Client uniquement.
const ol=(w=3.5)=>`stroke="#1b1330" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const BR=`<path d="M50 21 Q54 10 62 6" fill="none" stroke="#6b4423" stroke-width="4" stroke-linecap="round"/><path d="M58 9 Q68 6 70 14 Q60 16 58 9Z" fill="#6fcf4a" ${ol(2)}/><path d="M53 15 Q45 9 38 13 Q43 21 53 15Z" fill="#6fcf4a" ${ol(2)}/>`;
const bang=c=>`<path d="M26 44 Q24 20 50 20 Q76 20 74 44 Q66 32 50 32 Q34 32 26 44Z" fill="${c}" ${ol()}/>`;
const hood=c=>`<path d="M24 50 Q20 14 50 14 Q80 14 76 50 Q70 30 50 30 Q30 30 24 50Z" fill="${c}" ${ol()}/>`;
const helm=c=>`<path d="M25 44 Q25 16 50 16 Q75 16 75 44 L68 40 Q50 34 32 40Z" fill="${c}" ${ol()}/>`;
const flo=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}" ${ol(2.5)}/>`;
function art(p){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${p.back||''}
<path d="M22 98 Q22 66 50 66 Q78 66 78 98Z" fill="${p.cloth}" ${ol()}/><path d="M22 98 Q22 84 30 78 L30 98Z" fill="#000" opacity=".14"/>${p.body||''}
<circle cx="50" cy="46" r="24" fill="${p.skin||'#ffd7b0'}" ${ol()}/>
<ellipse cx="38" cy="54" rx="5" ry="3.2" fill="#ff8f8f" opacity=".55"/><ellipse cx="62" cy="54" rx="5" ry="3.2" fill="#ff8f8f" opacity=".55"/>
<ellipse cx="41" cy="47" rx="4.6" ry="6.2" fill="${p.eye||'#1b1330'}"/><ellipse cx="59" cy="47" rx="4.6" ry="6.2" fill="${p.eye||'#1b1330'}"/>${p.eye?'<ellipse cx="41" cy="47.5" rx="2.4" ry="3.6" fill="#1b1330"/><ellipse cx="59" cy="47.5" rx="2.4" ry="3.6" fill="#1b1330"/>':''}
<circle cx="42.6" cy="44.6" r="1.8" fill="#fff"/><circle cx="60.6" cy="44.6" r="1.8" fill="#fff"/>
${p.mouth||'<path d="M44 57 Q50 62 56 57" fill="none" stroke="#1b1330" stroke-width="2.6" stroke-linecap="round"/>'}
${p.hair||''}${p.hat||''}${p.branch?(typeof p.branch==='string'?p.branch:BR):''}${p.extra||''}</svg>`;
}
const P={
 luca:{cloth:'#b8323d',skin:'#fde3c8',eye:'#3fbf6a',
  back:`<path d="M66 30 Q98 28 92 66 Q82 52 70 46Z" fill="#f2c94c" ${ol()}/>`,
  body:`<path d="M30 66 Q50 77 70 66 L72 77 Q50 89 28 77Z" fill="#e9e6df" ${ol()}/>`,
  hair:`<path d="M26 46 Q22 18 50 18 Q78 18 74 46 Q70 34 62 34 L52 24 Q48 36 40 36 Q30 36 26 46Z" fill="#f2c94c" ${ol()}/><circle cx="70" cy="32" r="3.4" fill="#c9a24b" ${ol(2)}/>`,
  branch:`<path d="M60 24 Q70 14 77 5 M69 14 Q73 17 78 14" fill="none" stroke="#1b1330" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 24 Q70 14 77 5 M69 14 Q73 17 78 14" fill="none" stroke="#8a5a34" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  extra:`<path d="M62 86 L90 74 L90 94Z" fill="#e8b830" ${ol()}/><circle cx="62" cy="86" r="5" fill="#c9951c" ${ol()}/>`},
 sol:{cloth:'#8b95a8',hat:helm('#b8c0d0')+`<rect x="46" y="12" width="8" height="14" rx="3" fill="#c9a24b" ${ol()}/>`,
  extra:`<path d="M4 70 L28 70 L28 88 Q16 99 4 88Z" fill="#3a63b8" ${ol()}/><path d="M16 74 V93" stroke="#f2ead3" stroke-width="3"/>`},
 demi:{cloth:'#2f9e8f',back:`<path d="M68 40 Q96 44 88 76 Q76 64 68 56Z" fill="#3fbf6a" ${ol()}/>`,hair:bang('#3fbf6a'),branch:1,
  hat:`<rect x="30" y="33" width="40" height="10" rx="5" fill="#f2c94c" ${ol()}/><circle cx="40" cy="38" r="3.6" fill="#9fe3ff"/><circle cx="60" cy="38" r="3.6" fill="#9fe3ff"/>`},
 oscar:{cloth:'#7a4b3a',skin:'#f0c8a0',back:`<path d="M20 98 L30 74 L40 98Z" fill="#5a2f2f" ${ol()}/>`,
  body:`<path d="M30 80 L36 90 L28 92Z" fill="#f0c8a0" opacity=".9"/><path d="M62 84 L70 92 L60 94Z" fill="#f0c8a0" opacity=".9"/>`,
  hair:`<path d="M26 44 Q20 24 32 20 L38 28 L44 16 L52 26 L62 16 L66 28 L74 24 Q80 34 74 44 Q66 32 50 32 Q34 32 26 44Z" fill="#2b2230" ${ol()}/>`,
  hat:`<circle cx="57" cy="59.5" r="1.4" fill="#1b1330"/><path d="M33 27 Q42 13 56 17" fill="none" stroke="#6b4423" stroke-width="4" stroke-linecap="round"/><path d="M52 12 Q62 9 63 17 Q55 19 52 12Z" fill="#6fcf4a" ${ol(2)}/>`,
  extra:`<path d="M5 38 L15 38 L15 84 L10 92 L5 84Z" fill="#dfe6f0" ${ol()}/><rect x="1" y="82" width="18" height="5" rx="2" fill="#c9a24b" ${ol()}/>`},
 odo:{cloth:'#4a3a3a',back:`<path d="M20 98 Q16 70 34 66 L66 66 Q84 70 80 98Z" fill="#a8232f" ${ol()}/>`,hair:bang('#7a2e2e'),branch:1,
  hat:`<path d="M58 40 L66 54" stroke="#b5654a" stroke-width="2.4" stroke-linecap="round"/>`,
  extra:`<path d="M86 66 Q81 72 86 75 Q91 72 86 66Z" fill="#e0453a" ${ol(2)}/><circle cx="86" cy="86" r="10" fill="#c01f2f" ${ol()}/><path d="M81 82 Q84 79 88 80" stroke="#ff9aa4" stroke-width="2.4" fill="none" stroke-linecap="round"/>`},
 cora:{cloth:'#e8f1f2',body:`<path d="M46 76 H54 M50 72 V80" stroke="#d6303a" stroke-width="4.5" stroke-linecap="round"/>`,back:`<path d="M26 44 Q16 84 30 96 L40 70Z" fill="#c0394f" ${ol()}/>`,hair:bang('#c0394f'),branch:1,
  hat:`<path d="M34 40 L46 44 M66 40 L54 44" stroke="#1b1330" stroke-width="2.6" stroke-linecap="round"/>`,
  extra:`<path d="M88 98 V58" stroke="#bfc8d6" stroke-width="3.5" stroke-linecap="round"/><path d="M83 58 L93 58 L88 44Z" fill="#9aa5b8" ${ol(2.5)}/>`},
 poppy:{cloth:'#6a7a99',back:`<path d="M20 62 Q20 22 50 20 Q80 22 80 62Z" fill="#55627f" ${ol()}/>`,hair:bang('#6b4fa0'),branch:1,
  hat:`<path d="M72 36 Q76 42 72 46 Q68 42 72 36Z" fill="#9fe3ff" ${ol(1.6)}/>`,
  extra:`<path d="M86 46 Q101 74 86 100" fill="none" stroke="#f2ead3" stroke-width="4.5" stroke-linecap="round"/><path d="M6 56 L26 56 M8 72 L24 72" stroke="#ff9ad5" stroke-width="3" stroke-linecap="round"/><path d="M26 52 L32 56 L26 60Z M24 68 L30 72 L24 76Z" fill="#ff9ad5"/>`},
 tireur:{cloth:'#3b6b3a',hat:hood('#2f5d34'),
  extra:`<path d="M84 50 Q99 76 84 100" fill="none" stroke="#8a5a34" stroke-width="4.5" stroke-linecap="round"/><path d="M84 50 V100" stroke="#f2ead3" stroke-width="1.6"/>`},
 zoe:{cloth:'#7a1f2b',skin:'#f6e6d8',eye:'#9aa3b5',mouth:`<path d="M45 58 H55" stroke="#1b1330" stroke-width="2.6" stroke-linecap="round"/>`,
  back:`<path d="M12 98 Q12 66 34 62 L42 98Z" fill="#f4f1ea" ${ol()}/><path d="M24 44 Q16 72 28 78 L34 56Z M76 44 Q84 72 72 78 L66 56Z" fill="#eceaf0" ${ol()}/>`,
  body:`<path d="M36 68 L64 68 L62 98 L38 98Z" fill="#d9b277" ${ol()}/><path d="M43 74 L57 92 M57 74 L43 92" stroke="#8a6a3a" stroke-width="1.6"/><path d="M36 70 L62 96" stroke="#1b1330" stroke-width="5" stroke-linecap="round"/><rect x="40" y="63" width="20" height="7" rx="3" fill="#f4f1ea" ${ol(2.5)}/><path d="M70 84 Q78 78 73 72 Q66 74 68 81" fill="none" stroke="#c0586a" stroke-width="2"/>`,
  hair:`<path d="M25 46 Q22 17 50 17 Q78 17 75 46 Q70 35 62 37 L55 52 Q51 36 44 36 Q32 34 25 46Z" fill="#26232d" ${ol()}/><path d="M38 30 Q36 46 43 54 Q48 42 49 32Z" fill="#26232d" ${ol(2.5)}/>`,
  branch:`<path d="M60 24 Q70 14 77 5 M69 14 Q73 17 78 14" fill="none" stroke="#1b1330" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 24 Q70 14 77 5 M69 14 Q73 17 78 14" fill="none" stroke="#d9c8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  extra:`<path d="M84 24 L92 24 L92 74 L88 80 L84 74Z" fill="#dfe6f0" ${ol()}/><rect x="80" y="74" width="16" height="5" rx="2" fill="#c9a24b" ${ol()}/>`},
 miroir:{cloth:'#7fb7c9',skin:'#f3e0d2',back:`<path d="M6 42 L18 12 L30 42Z" fill="#bfe9f5" ${ol()}/><path d="M70 42 L82 12 L94 42Z" fill="#bfe9f5" ${ol()}/>`,hair:bang('#d9e4ee'),branch:1,
  extra:`<g transform="rotate(18 88 70)"><path d="M84 14 L92 14 L92 66 L88 74 L84 66Z" fill="#d7f3fb" ${ol()}/><path d="M87 20 V58" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><rect x="80" y="64" width="16" height="5" rx="2" fill="#9aa5b8" ${ol()}/></g>`},
 garland:{cloth:'#5b2a86',back:`<path d="M24 44 Q14 84 32 96 L68 96 Q86 84 76 44Z" fill="#2a1a4a" ${ol()}/>`,hair:bang('#2a1a4a'),branch:1,
  hat:flo(30,28,'#ff6fa8')+flo(44,21,'#ffd34d')+flo(70,28,'#ffd34d'),
  extra:`<path d="M96 60 L82 76" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"/><circle cx="82" cy="82" r="11" fill="#ff7a2b" ${ol()}/>`},
 zahid:{cloth:'#4a7f6a',skin:'#d9a066',hair:bang('#2b2230')+`<path d="M26 44 Q22 56 28 62 L32 46Z M74 44 Q78 56 72 62 L68 46Z" fill="#2b2230" ${ol(2.5)}/>`,branch:1,
  body:`<path d="M30 68 Q50 80 70 68 L72 78 Q50 90 28 78Z" fill="#e0b13a" ${ol()}/><path d="M36 71 L34 80 M46 75 L45 85 M56 75 L56 85 M66 71 L66 80" stroke="#c0392b" stroke-width="3"/><path d="M64 80 L74 98 L60 98Z" fill="#e0b13a" ${ol(2.5)}/>`,
  extra:`<rect x="74" y="74" width="18" height="18" rx="4" fill="#fff" ${ol(3)}/><circle cx="80" cy="80" r="1.9" fill="#1b1330"/><circle cx="86" cy="86" r="1.9" fill="#1b1330"/><circle cx="86" cy="80" r="1.9" fill="#1b1330"/><circle cx="80" cy="86" r="1.9" fill="#1b1330"/>`},
 miura:{cloth:'#e8e2cc',back:`<path d="M22 98 Q20 66 40 64 L60 64 Q80 66 78 98Z" fill="#8a6a4a" ${ol()}/>`,hair:bang('#a07848'),branch:1,
  hat:`<path d="M44 22 Q36 10 28 12" fill="none" stroke="#6b4423" stroke-width="3.5" stroke-linecap="round"/><path d="M27 8 Q18 9 18 16 Q27 18 27 8Z" fill="#6fcf4a" ${ol(2)}/>`,
  extra:`<path d="M2 60 H22 M0 72 H18 M4 84 H24" stroke="#f2ead3" stroke-width="3" stroke-linecap="round" opacity=".75"/>`},
 karl:{cloth:'#2f3d6b',body:`<rect x="18" y="70" width="16" height="7" rx="3" fill="#e0b13a" ${ol(2.5)}/><rect x="66" y="70" width="16" height="7" rx="3" fill="#e0b13a" ${ol(2.5)}/>`,
  hair:`<path d="M26 44 Q22 18 50 18 Q78 18 74 44 Q68 30 50 30 Q32 30 26 44Z" fill="#c8ccd8" ${ol()}/>`,branch:1,
  hat:`<path d="M33 40 L46 44 M67 40 L54 44" stroke="#1b1330" stroke-width="3" stroke-linecap="round"/>`,
  extra:`<path d="M86 12 L92 12 L92 64 L89 70 L86 64Z" fill="#dfe6f0" ${ol()}/><path d="M76 36 L83 26 L81 40 L90 32 M96 50 L88 46 L94 40" stroke="#7fd4ff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`},
 theodore:{cloth:'#3b2a5e',back:`<path d="M22 44 Q10 90 28 98 L72 98 Q90 90 78 44Z" fill="#e6e2f0" ${ol()}/>`,hair:bang('#e6e2f0'),branch:1,
  body:`<path d="M38 68 L50 84 L62 68Z" fill="#e0b13a" ${ol()}/>`,
  hat:`<path d="M34 28 L40 21 L46 28 L50 19 L54 28 L60 21 L66 28" fill="none" stroke="#e0b13a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`,
  extra:`<g opacity=".6"><circle cx="86" cy="74" r="9" fill="#cfd8e8" ${ol(2.5)}/><path d="M76 98 Q76 85 86 85 Q96 85 96 98Z" fill="#8a8fa8" ${ol(2.5)}/></g>`},
 dup:{cloth:'#8a8fa8',skin:'#cfd8e8',hair:bang('#e6e2f0')},
 akira:{cloth:'#2c2f3a',body:`<path d="M32 68 Q50 78 68 68 L68 77 Q50 87 32 77Z" fill="#d6303a" ${ol()}/>`,branch:1,
  hair:`<path d="M26 44 L22 24 L36 30 L40 14 L50 26 L60 14 L64 30 L78 24 L74 44 Q66 32 50 32 Q34 32 26 44Z" fill="#1f1f2b" ${ol()}/>`,
  extra:`<path d="M10 96 L26 62" stroke="#dfe6f0" stroke-width="4.5" stroke-linecap="round"/><path d="M8 99 L13 92" stroke="#1b1330" stroke-width="6" stroke-linecap="round"/>`}
};
const ART=id=>art(P[id]);
const IMGS={};
function loadSprites(){Object.keys(P).forEach(k=>{const im=new Image();im.onload=()=>{if(typeof st!=='undefined'&&st)draw()};
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ART(k));IMGS[k]=im;});}
