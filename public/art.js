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
<ellipse cx="41" cy="47" rx="4.4" ry="6" fill="#1b1330"/><ellipse cx="59" cy="47" rx="4.4" ry="6" fill="#1b1330"/>
<circle cx="42.6" cy="44.6" r="1.8" fill="#fff"/><circle cx="60.6" cy="44.6" r="1.8" fill="#fff"/>
<path d="M44 57 Q50 62 56 57" fill="none" stroke="#1b1330" stroke-width="2.6" stroke-linecap="round"/>
${p.hair||''}${p.hat||''}${p.branch?BR:''}${p.extra||''}</svg>`;
}
const P={
 luca:{cloth:'#3f7fd6',body:`<path d="M38 68 L50 80 L62 68Z" fill="#fff" ${ol()}/>`,hair:bang('#8a5a34'),branch:1,
  extra:`<path d="M62 86 L90 74 L90 94Z" fill="#e8b830" ${ol()}/><circle cx="62" cy="86" r="5" fill="#c9951c" ${ol()}/>`},
 sol:{cloth:'#8b95a8',hat:helm('#b8c0d0')+`<rect x="46" y="12" width="8" height="14" rx="3" fill="#c9a24b" ${ol()}/>`,
  extra:`<path d="M4 70 L28 70 L28 88 Q16 99 4 88Z" fill="#3a63b8" ${ol()}/><path d="M16 74 V93" stroke="#f2ead3" stroke-width="3"/>`},
 demi:{cloth:'#2f9e8f',back:`<path d="M68 40 Q96 44 88 76 Q76 64 68 56Z" fill="#3fbf6a" ${ol()}/>`,hair:bang('#3fbf6a'),branch:1,
  hat:`<rect x="30" y="33" width="40" height="10" rx="5" fill="#f2c94c" ${ol()}/><circle cx="40" cy="38" r="3.6" fill="#9fe3ff"/><circle cx="60" cy="38" r="3.6" fill="#9fe3ff"/>`},
 moine:{cloth:'#f2ead3',body:`<path d="M50 68 V98" stroke="#c9a24b" stroke-width="5"/>`,hat:hood('#e8dfc4'),
  extra:`<ellipse cx="50" cy="8" rx="16" ry="4.5" fill="none" stroke="#ffd34d" stroke-width="3.5"/><path d="M88 62 V98" stroke="#8a5a34" stroke-width="5" stroke-linecap="round"/><circle cx="88" cy="58" r="6" fill="#ffd34d" ${ol()}/>`},
 lancier:{cloth:'#c0392b',hat:helm('#9aa3b5')+`<path d="M50 16 Q42 2 60 4 Q54 10 58 18Z" fill="#e0453a" ${ol()}/>`,
  extra:`<path d="M90 98 V30" stroke="#8a5a34" stroke-width="4.5" stroke-linecap="round"/><path d="M90 12 L96 32 L84 32Z" fill="#dfe6f0" ${ol()}/>`},
 tireur:{cloth:'#3b6b3a',hat:hood('#2f5d34'),
  extra:`<path d="M84 50 Q99 76 84 100" fill="none" stroke="#8a5a34" stroke-width="4.5" stroke-linecap="round"/><path d="M84 50 V100" stroke="#f2ead3" stroke-width="1.6"/>`},
 zoe:{cloth:'#e0b13a',back:`<path d="M24 44 Q12 90 30 98 L70 98 Q88 90 76 44Z" fill="#f4a6c8" ${ol()}/>`,hair:bang('#f4a6c8'),branch:1,
  extra:`<path d="M84 22 L92 22 L92 72 L88 78 L84 72Z" fill="#dfe6f0" ${ol()}/><rect x="80" y="72" width="16" height="5" rx="2" fill="#c9a24b" ${ol()}/>`},
 miroir:{cloth:'#7fb7c9',skin:'#f3e0d2',back:`<path d="M6 42 L18 12 L30 42Z" fill="#bfe9f5" ${ol()}/><path d="M70 42 L82 12 L94 42Z" fill="#bfe9f5" ${ol()}/>`,hair:bang('#d9e4ee'),branch:1,
  extra:`<circle cx="84" cy="82" r="12" fill="#d7f3fb" ${ol()}/><path d="M77 78 L85 73" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`},
 garland:{cloth:'#5b2a86',back:`<path d="M24 44 Q14 84 32 96 L68 96 Q86 84 76 44Z" fill="#2a1a4a" ${ol()}/>`,hair:bang('#2a1a4a'),branch:1,
  hat:flo(30,28,'#ff6fa8')+flo(44,21,'#ffd34d')+flo(70,28,'#ffd34d'),
  extra:`<path d="M96 60 L82 76" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"/><circle cx="82" cy="82" r="11" fill="#ff7a2b" ${ol()}/>`},
 akira:{cloth:'#2c2f3a',body:`<path d="M32 68 Q50 78 68 68 L68 77 Q50 87 32 77Z" fill="#d6303a" ${ol()}/>`,branch:1,
  hair:`<path d="M26 44 L22 24 L36 30 L40 14 L50 26 L60 14 L64 30 L78 24 L74 44 Q66 32 50 32 Q34 32 26 44Z" fill="#1f1f2b" ${ol()}/>`,
  extra:`<path d="M10 96 L26 62" stroke="#dfe6f0" stroke-width="4.5" stroke-linecap="round"/><path d="M8 99 L13 92" stroke="#1b1330" stroke-width="6" stroke-linecap="round"/>`}
};
const ART=id=>art(P[id]);
const IMGS={};
function loadSprites(){Object.keys(P).forEach(k=>{const im=new Image();im.onload=()=>{if(typeof st!=='undefined'&&st)draw()};
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ART(k));IMGS[k]=im;});}
