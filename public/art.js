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
const horn=(x,y,c='#3a2f2a',f=1)=>`<path d="M${x} ${y} Q${x+10*f} ${y-4} ${x+8*f} ${y-16} Q${x+3*f} ${y-8} ${x-4*f} ${y-6}Z" fill="${c}" ${ol(2.5)}/>`;
const moon=(x,y)=>`<circle cx="${x}" cy="${y}" r="4.2" fill="#f2ead3"/><circle cx="${x+1.8}" cy="${y-.6}" r="3.6" fill="#232838"/>`;
const spark=(x,y)=>`<path d="M${x} ${y-4} L${x+1.2} ${y-1.2} L${x+4} ${y} L${x+1.2} ${y+1.2} L${x} ${y+4} L${x-1.2} ${y+1.2} L${x-4} ${y} L${x-1.2} ${y-1.2}Z" fill="#f2ead3"/>`;
const tri=(x,y)=>[[0,-2.4],[-2.2,1.4],[2.2,1.4]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="2" fill="none" stroke="#f2ead3" stroke-width="1.2"/>`).join('');
const clv=(x,y)=>[[-2.3,0],[2.3,0],[0,-2.3],[0,2.3]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="2" fill="#f2ead3"/>`).join('');
const lids=`<path d="M35 43 H47 M53 43 H65" stroke="#1b1330" stroke-width="3.4" stroke-linecap="round"/>`;
const P={
 luca:{cloth:'#b8323d',skin:'#fde3c8',eye:'#3fbf6a',
  back:`<path d="M66 30 Q98 28 92 66 Q82 52 70 46Z" fill="#f2c94c" ${ol()}/>`,
  body:`<path d="M30 66 Q50 77 70 66 L72 77 Q50 89 28 77Z" fill="#e9e6df" ${ol()}/>`,
  hair:`<path d="M26 46 Q22 18 50 18 Q78 18 74 46 Q70 34 62 34 L52 24 Q48 36 40 36 Q30 36 26 46Z" fill="#f2c94c" ${ol()}/><circle cx="70" cy="32" r="3.4" fill="#c9a24b" ${ol(2)}/>`,
  branch:`<path d="M60 24 Q70 14 77 5 M69 14 Q73 17 78 14" fill="none" stroke="#1b1330" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 24 Q70 14 77 5 M69 14 Q73 17 78 14" fill="none" stroke="#8a5a34" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  extra:`<path d="M62 86 L90 74 L90 94Z" fill="#e8b830" ${ol()}/><circle cx="62" cy="86" r="5" fill="#c9951c" ${ol()}/>`},
 sol:{cloth:'#8b95a8',hat:helm('#b8c0d0')+`<rect x="46" y="12" width="8" height="14" rx="3" fill="#c9a24b" ${ol()}/>`,
  extra:`<path d="M4 70 L28 70 L28 88 Q16 99 4 88Z" fill="#3a63b8" ${ol()}/><path d="M16 74 V93" stroke="#f2ead3" stroke-width="3"/>`},
 demi:{cloth:'#232838',back:`<path d="M27 54 Q8 62 12 82 Q24 72 31 62Z M73 54 Q92 62 88 82 Q76 72 69 62Z" fill="#1c1a22" ${ol()}/>`,
  body:`<path d="M42 66 L50 80 L58 66Z" fill="#cfc8b4" ${ol(2.5)}/>`+moon(30,86)+moon(70,86)+moon(39,95)+moon(61,95),
  hair:bang('#1c1a22')+`<path d="M38 24 L34 37 M52 22 L50 35 M64 26 L67 37" stroke="#1c1a22" stroke-width="3.4" stroke-linecap="round"/>`,
  hat:lids,mouth:`<ellipse cx="50" cy="58.5" rx="3" ry="2.4" fill="#7a1f2b" ${ol(2)}/>`,
  branch:`<path d="M68 36 Q84 30 82 46" fill="none" stroke="#1b1330" stroke-width="8" stroke-linecap="round"/><path d="M68 36 Q84 30 82 46" fill="none" stroke="#bfae8a" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 2.2"/>`},
 poppy:{cloth:'#25283a',hair:bang('#f2dfa0')+`<path d="M26 40 L24 64 L33 64 L33 44Z M74 40 L76 64 L67 64 L67 44Z" fill="#f2dfa0" ${ol(2.5)}/>`,
  body:spark(30,84)+spark(70,86)+spark(39,95)+spark(61,94),
  hat:`<circle cx="36" cy="52" r="1" fill="#c98a5a"/><circle cx="40" cy="55" r="1" fill="#c98a5a"/><circle cx="60" cy="55" r="1" fill="#c98a5a"/><circle cx="64" cy="52" r="1" fill="#c98a5a"/><path d="M72 34 Q76 40 72 44 Q68 40 72 34Z" fill="#9fe3ff" ${ol(1.6)}/>`,
  mouth:`<path d="M43 59 Q46 56 49 59 Q52 62 57 58" fill="none" stroke="#1b1330" stroke-width="2.6" stroke-linecap="round"/>`,
  branch:horn(36,26,'#3a2f2a',-1),
  extra:`<path d="M86 46 Q101 74 86 100" fill="none" stroke="#f2ead3" stroke-width="4.5" stroke-linecap="round"/><path d="M6 56 L26 56 M8 72 L24 72" stroke="#ff9ad5" stroke-width="3" stroke-linecap="round"/><path d="M26 52 L32 56 L26 60Z M24 68 L30 72 L24 76Z" fill="#ff9ad5"/>`},
 oscar:{cloth:'#1d1b24',skin:'#f0c8a0',mouth:`<path d="M45 58 H55" stroke="#1b1330" stroke-width="2.6" stroke-linecap="round"/>`,
  body:`<path d="M34 68 L66 68 L64 98 L36 98Z" fill="#e8e2cc" ${ol()}/><path d="M38 76 H62 M37 84 H63 M36 92 H64 M44 68 V98 M50 68 V98 M56 68 V98" stroke="#a89f86" stroke-width="1.4"/><path d="M43 66 L50 84 L57 66" fill="none" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/>`,
  hair:`<path d="M24 44 Q18 22 30 16 Q34 10 42 14 Q50 8 58 14 Q68 10 72 18 Q82 24 76 44 Q70 32 50 32 Q30 32 24 44Z" fill="#17151c" ${ol()}/>`,
  hat:lids+`<circle cx="57" cy="60" r="1.4" fill="#1b1330"/><path d="M33 27 Q42 13 56 17" fill="none" stroke="#6b4423" stroke-width="4" stroke-linecap="round"/><path d="M52 12 Q62 9 63 17 Q55 19 52 12Z" fill="#6fcf4a" ${ol(2)}/>`,
  extra:`<path d="M5 38 L15 38 L15 84 L10 92 L5 84Z" fill="#dfe6f0" ${ol()}/><rect x="1" y="82" width="18" height="5" rx="2" fill="#c9a24b" ${ol()}/>`},
 odo:{cloth:'#2a2a30',skin:'#f0cfa8',back:`<path d="M22 98 Q20 70 34 66 L40 98Z" fill="#4a4540" ${ol()}/>`,
  body:`<path d="M34 68 L66 68 L64 98 L36 98Z" fill="#7d7466" ${ol()}/><rect x="34" y="88" width="32" height="6" fill="#3a2f2a" ${ol(2.5)}/><circle cx="50" cy="91" r="3.2" fill="#c9a24b" ${ol(1.6)}/><path d="M26 67 Q50 78 74 65 L72 75 Q50 87 28 77Z" fill="#cbbfa8" ${ol()}/><circle cx="44" cy="79" r="1.8" fill="#3a2f2a"/><circle cx="56" cy="79" r="1.8" fill="#3a2f2a"/>`,
  hair:`<path d="M25 46 Q18 22 34 16 Q42 8 52 14 Q64 8 72 20 Q82 28 75 46 Q70 34 62 36 Q56 30 48 36 Q34 34 25 46Z" fill="#17151c" ${ol()}/>`,
  mouth:`<path d="M44 56 Q50 65 56 56Z" fill="#7a1f2b" ${ol(2)}/>`,branch:horn(66,28,'#3a2f2a',1),
  extra:`<path d="M86 68 Q81 74 86 77 Q91 74 86 68Z" fill="#e0453a" ${ol(2)}/><circle cx="86" cy="88" r="9" fill="#c01f2f" ${ol()}/><path d="M81 84 Q84 81 88 82" stroke="#ff9aa4" stroke-width="2.2" fill="none" stroke-linecap="round"/>`},
 cora:{cloth:'#232838',back:`<path d="M24 44 Q18 64 28 68 L32 50Z M76 44 Q82 64 72 68 L68 50Z" fill="#f2e6a8" ${ol()}/>`,
  body:`<path d="M40 66 L60 66 L58 98 L42 98Z" fill="#cfc8b4" ${ol()}/><path d="M43 74 L57 90 M57 74 L43 90" stroke="#a89f86" stroke-width="1.4"/>`+tri(29,84)+tri(71,84)+tri(31,95)+tri(69,95),
  hair:bang('#f2e6a8')+`<path d="M36 22 L40 34 M50 20 L52 33 M62 22 L58 34" stroke="#f2e6a8" stroke-width="3.2" stroke-linecap="round"/>`,eye:'#ffffff',
  mouth:`<path d="M42 56 Q50 67 58 56Z" fill="#7a1f2b" ${ol(2)}/>`,branch:horn(64,26,'#3a2f2a',1),
  extra:`<path d="M88 98 V58" stroke="#bfc8d6" stroke-width="3.5" stroke-linecap="round"/><path d="M83 58 L93 58 L88 44Z" fill="#9aa5b8" ${ol(2.5)}/>`},
 tireur:{cloth:'#3b6b3a',hat:hood('#2f5d34'),
  extra:`<path d="M84 50 Q99 76 84 100" fill="none" stroke="#8a5a34" stroke-width="4.5" stroke-linecap="round"/><path d="M84 50 V100" stroke="#f2ead3" stroke-width="1.6"/>`},
 zoe:{cloth:'#7a1f2b',skin:'#f6e6d8',eye:'#9aa3b5',mouth:`<path d="M45 58 H55" stroke="#1b1330" stroke-width="2.6" stroke-linecap="round"/>`,
  back:`<path d="M12 98 Q12 66 34 62 L42 98Z" fill="#f4f1ea" ${ol()}/><path d="M24 44 Q16 72 28 78 L34 56Z M76 44 Q84 72 72 78 L66 56Z" fill="#eceaf0" ${ol()}/>`,
  body:`<path d="M36 68 L64 68 L62 98 L38 98Z" fill="#d9b277" ${ol()}/><path d="M43 74 L57 92 M57 74 L43 92" stroke="#8a6a3a" stroke-width="1.6"/><path d="M36 70 L62 96" stroke="#1b1330" stroke-width="5" stroke-linecap="round"/><rect x="40" y="63" width="20" height="7" rx="3" fill="#f4f1ea" ${ol(2.5)}/><path d="M70 84 Q78 78 73 72 Q66 74 68 81" fill="none" stroke="#c0586a" stroke-width="2"/>`,
  hair:`<path d="M25 46 Q22 17 50 17 Q78 17 75 46 Q70 35 62 37 L55 52 Q51 36 44 36 Q32 34 25 46Z" fill="#26232d" ${ol()}/><path d="M38 30 Q36 46 43 54 Q48 42 49 32Z" fill="#26232d" ${ol(2.5)}/>`,
  branch:`<path d="M60 24 Q70 14 77 5 M69 14 Q73 17 78 14" fill="none" stroke="#1b1330" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 24 Q70 14 77 5 M69 14 Q73 17 78 14" fill="none" stroke="#d9c8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  extra:`<path d="M84 24 L92 24 L92 74 L88 80 L84 74Z" fill="#dfe6f0" ${ol()}/><rect x="80" y="74" width="16" height="5" rx="2" fill="#c9a24b" ${ol()}/>`},
 miroir:{cloth:'#2f4a3a',skin:'#f3e0d2',eye:'#e0c050',
  back:`<circle cx="12" cy="34" r="12" fill="#d7f3fb" ${ol()}/><circle cx="88" cy="34" r="12" fill="#d7f3fb" ${ol()}/><path d="M24 44 Q8 70 22 92 Q32 80 30 60Z M76 44 Q92 70 78 92 Q68 80 70 60Z" fill="#d9b86a" ${ol()}/>`,
  body:`<path d="M14 98 Q12 78 30 70 L34 98Z M86 98 Q88 78 70 70 L66 98Z" fill="#2f4a3a" ${ol()}/><path d="M43 67 L50 86 L57 67" fill="none" stroke="#bfae8a" stroke-width="2.4" stroke-linecap="round"/>`,
  hair:`<path d="M25 46 Q20 18 50 18 Q80 18 75 46 Q72 34 62 32 Q54 40 46 30 Q34 34 25 46Z" fill="#d9b86a" ${ol()}/>`,
  mouth:`<path d="M45 58 H55" stroke="#1b1330" stroke-width="2.6" stroke-linecap="round"/>`,
  branch:`<path d="M34 24 Q28 14 34 9 Q38 15 41 22Z M66 24 Q72 14 66 9 Q62 15 59 22Z" fill="#3a2f2a" ${ol(2.5)}/>`,
  extra:`<path d="M4 62 Q10 82 4 98" fill="none" stroke="#8a93a6" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="5 3"/>`},
 zahid:{cloth:'#1d1b24',skin:'#f0cfa8',hair:`<path d="M25 46 Q20 20 46 18 Q74 16 76 46 Q70 32 60 34 Q52 28 44 36 Q32 34 25 46Z" fill="#17151c" ${ol()}/>`,
  body:`<path d="M26 67 Q50 79 74 65 L76 78 Q50 90 24 79Z" fill="#f2ead3" ${ol()}/><path d="M34 71 L32 82 M44 76 L43 86 M56 76 L57 86 M66 70 L68 81" stroke="#8a8f9e" stroke-width="2"/>`+clv(28,92)+clv(70,92),
  mouth:`<path d="M42 55 Q50 66 58 55Z" fill="#7a1f2b" ${ol(2)}/>`,branch:1,
  extra:`<rect x="72" y="68" width="18" height="22" rx="3" fill="#c9954a" ${ol()}/><path d="M73 74 H89 M73 84 H89" stroke="#7a5a2a" stroke-width="2"/><path d="M90 72 Q98 74 96 82 Q94 86 90 85" fill="none" stroke="#1b1330" stroke-width="3"/><path d="M73 68 Q76 62 81 65 Q86 61 89 68Z" fill="#fff" ${ol(2)}/>`},
 miura:{cloth:'#2f3d5a',hair:`<path d="M25 46 Q20 20 44 16 L48 26 L56 14 L64 24 L76 22 Q80 34 75 46 Q68 32 50 32 Q34 32 25 46Z" fill="#f2d27a" ${ol()}/>`,branch:1,
  body:`<path d="M34 68 L66 68 L64 98 L36 98Z" fill="#c9a06a" ${ol()}/><path d="M38 76 L62 94 M62 76 L38 94 M44 68 L54 98 M56 68 L46 98" stroke="#8a6a3a" stroke-width="1.5"/>`,
  mouth:`<ellipse cx="50" cy="58.5" rx="3.4" ry="3.2" fill="#7a1f2b" ${ol(2)}/>`,
  extra:`<path d="M2 60 H22 M0 72 H18 M4 84 H24" stroke="#f2ead3" stroke-width="3" stroke-linecap="round" opacity=".75"/>`},
 karl:{cloth:'#4a4f5a',skin:'#f0cfa8',
  body:`<path d="M32 68 L68 68 L66 98 L34 98Z" fill="#d5dae4" ${ol()}/><path d="M40 78 H60 M40 88 H60" stroke="#a7aebc" stroke-width="1.6"/><path d="M24 65 Q50 82 76 63 L78 76 Q50 94 22 78Z" fill="#2a2a30" ${ol()}/>`,
  hair:`<path d="M25 46 Q20 18 40 16 L46 24 L56 14 L64 24 L76 24 Q80 36 75 46 Q68 32 50 32 Q34 32 25 46Z" fill="#17151c" ${ol()}/>`,
  hat:`<path d="M34 41 L47 44 M66 41 L53 44" stroke="#1b1330" stroke-width="3.2" stroke-linecap="round"/><path d="M43 66 Q50 74 57 66 L55 62 Q50 67 45 62Z" fill="#17151c"/>`,
  mouth:`<path d="M44 58 Q52 61 58 55" fill="none" stroke="#1b1330" stroke-width="2.6" stroke-linecap="round"/>`,
  branch:`<path d="M46 21 Q43 10 48 4" fill="none" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/><path d="M46 8 Q54 5 55 12 Q48 13 46 8Z" fill="#6fcf4a" ${ol(2)}/>`,
  extra:`<path d="M86 12 L92 12 L92 64 L89 70 L86 64Z" fill="#dfe6f0" ${ol()}/><path d="M76 36 L83 26 L81 40 L90 32 M96 50 L88 46 L94 40" stroke="#7fd4ff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`},
 theodore:{cloth:'#3b2a5e',back:`<path d="M22 44 Q10 90 28 98 L72 98 Q90 90 78 44Z" fill="#e6e2f0" ${ol()}/>`,hair:bang('#e6e2f0'),branch:1,
  body:`<path d="M38 68 L50 84 L62 68Z" fill="#e0b13a" ${ol()}/>`,
  hat:`<path d="M34 28 L40 21 L46 28 L50 19 L54 28 L60 21 L66 28" fill="none" stroke="#e0b13a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`,
  extra:`<g opacity=".6"><circle cx="86" cy="74" r="9" fill="#cfd8e8" ${ol(2.5)}/><path d="M76 98 Q76 85 86 85 Q96 85 96 98Z" fill="#8a8fa8" ${ol(2.5)}/></g>`},
 skyfall:{cloth:'#5a6a8a',skin:'#ecc9a0',eye:'#bfe9f5',branch:1,
  back:`<path d="M24 46 Q14 36 24 24 L34 38Z M76 46 Q86 36 76 24 L66 38Z" fill="#e8e6ee" ${ol()}/>`,
  hair:`<path d="M34 24 Q50 14 66 24" fill="none" stroke="#e8e6ee" stroke-width="3.4" stroke-linecap="round"/>`,
  mouth:`<ellipse cx="50" cy="60" rx="2.6" ry="3" fill="#7a1f2b" ${ol(1.8)}/>`,
  hat:`<path d="M37 34 H47 M53 34 H63" stroke="#c98a5a" stroke-width="2" stroke-linecap="round"/><path d="M33 62 Q50 94 67 62 Q50 70 33 62Z" fill="#e8e6ee" ${ol(2.5)}/><path d="M73 36 Q77 42 73 46 Q69 42 73 36Z" fill="#9fe3ff" ${ol(1.6)}/>`,
  extra:`<path d="M8 14 V44 M92 8 V38 M14 58 V86 M86 62 V90" stroke="#bfe9f5" stroke-width="3" stroke-linecap="round" opacity=".85"/>`},
 archer:{cloth:'#6b5a3a',hat:hood('#6b7a3a'),
  extra:`<path d="M84 50 Q99 76 84 100" fill="none" stroke="#8a5a34" stroke-width="4.5" stroke-linecap="round"/><path d="M84 50 V100" stroke="#f2ead3" stroke-width="1.6"/>`},
 dup:{cloth:'#8a8fa8',skin:'#cfd8e8',hair:bang('#e6e2f0')},
 akira:{cloth:'#1d1b24',skin:'#f2d8c0',eye:'#9aa3b5',
  back:`<path d="M20 98 Q18 70 34 66 L66 66 Q82 70 80 98Z" fill="#2a2833" ${ol()}/>`,
  body:`<rect x="40" y="62" width="20" height="9" rx="3" fill="#2a2833" ${ol(2.5)}/><path d="M42 74 L50 82 L58 74 M42 80 L50 88 L58 80" fill="none" stroke="#4a4a58" stroke-width="2.4"/><rect x="30" y="86" width="40" height="7" fill="#4a4a58" ${ol(2.5)}/>`,
  hair:`<path d="M26 44 L22 24 L36 30 L38 14 L48 26 L58 12 L64 28 L78 22 L74 44 Q66 32 50 32 Q34 32 26 44Z" fill="#e8e6ee" ${ol()}/>`,
  hat:lids+`<circle cx="26.5" cy="52" r="3" fill="none" stroke="#c9a24b" stroke-width="2"/><circle cx="73.5" cy="52" r="3" fill="none" stroke="#c9a24b" stroke-width="2"/>`,
  mouth:`<path d="M45 58 H55" stroke="#1b1330" stroke-width="2.6" stroke-linecap="round"/>`,
  extra:`<rect x="74" y="74" width="18" height="16" rx="4" fill="#9aa5b8" ${ol()}/><circle cx="80" cy="80" r="1.6" fill="#1b1330"/><circle cx="86" cy="80" r="1.6" fill="#1b1330"/><circle cx="80" cy="86" r="1.6" fill="#1b1330"/><circle cx="86" cy="86" r="1.6" fill="#1b1330"/><path d="M10 96 L26 62" stroke="#dfe6f0" stroke-width="4.5" stroke-linecap="round"/>`},
 garland:{cloth:'#1f6f6a',skin:'#fde3c8',eye:'#6fd6e8',
  back:`<path d="M18 44 Q2 82 22 98 L78 98 Q98 82 82 44Z" fill="#f3eddc" ${ol()}/>`,
  hair:bang('#f3eddc'),
  hat:`<ellipse cx="41" cy="54" rx="6" ry="2.4" fill="#6b5a8a" opacity=".45"/><ellipse cx="59" cy="54" rx="6" ry="2.4" fill="#6b5a8a" opacity=".45"/>`,
  mouth:`<path d="M44 59 Q50 55 56 59" fill="none" stroke="#1b1330" stroke-width="2.6" stroke-linecap="round"/>`,
  branch:`<path d="M26 30 Q50 14 74 30" fill="none" stroke="#1b1330" stroke-width="7" stroke-linecap="round"/><path d="M26 30 Q50 14 74 30" fill="none" stroke="#c9a24b" stroke-width="3.4" stroke-linecap="round"/><path d="M33 25 L30 16 L39 22 M45 20 L45 10 L52 19 M57 20 L62 10 L63 21 M67 24 L74 17 L73 28" fill="none" stroke="#c9a24b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`}
};
const arrow=(x,y)=>`<path d="M${x} ${y} L${x+6} ${y+38}" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/><path d="M${x+6} ${y+48} L${x+1} ${y+35} L${x+12} ${y+36}Z" fill="#dfe6f0" ${ol(2)}/><path d="M${x} ${y} L${x-7} ${y-5} M${x+1} ${y+7} L${x-6} ${y+2}" stroke="#f2ead3" stroke-width="3" stroke-linecap="round"/>`;
const ICON={
 pluie:`<ellipse cx="50" cy="84" rx="38" ry="10" fill="#3aa0e8" opacity=".55" ${ol(2.5)}/>`+arrow(24,14)+arrow(46,6)+arrow(68,16),
 retrait:`<circle cx="50" cy="50" r="38" fill="#b36bff" opacity=".4" ${ol(3.5)}/><path d="M50 24 V72 M30 54 L50 76 L70 54" fill="none" stroke="#1b1330" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 24 V72 M30 54 L50 76 L70 54" fill="none" stroke="#f2ead3" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
 meteore:`<path d="M90 8 L42 52" stroke="#ffd34d" stroke-width="11" stroke-linecap="round"/><circle cx="34" cy="62" r="24" fill="#ff7a2b" ${ol()}/><circle cx="27" cy="55" r="9" fill="#ffd34d" opacity=".85"/>`,
 camp:`<path d="M10 86 L50 28 L90 86Z" fill="#c9a06a" ${ol()}/><path d="M38 86 L50 58 L62 86Z" fill="#3a2f2a" ${ol(2.5)}/><path d="M50 28 V8" stroke="#1b1330" stroke-width="4" stroke-linecap="round"/><path d="M50 8 L72 15 L50 22Z" fill="#2f7de0" ${ol(2.5)}/>`,
 miroirpose:`<path d="M34 90 L50 74 L66 90" fill="none" stroke="#6b4423" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="50" cy="44" rx="27" ry="35" fill="#d7f3fb" ${ol(4)}/><ellipse cx="50" cy="44" rx="21" ry="29" fill="none" stroke="#c9a24b" stroke-width="3"/><path d="M38 28 Q42 22 50 20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`
};
ICON.tourarcher=`<path d="M22 92 L26 36 L74 36 L78 92Z" fill="#9aa3b5" ${ol()}/><path d="M20 36 V24 H30 V30 H40 V24 H60 V30 H70 V24 H80 V36Z" fill="#b8c0d0" ${ol()}/><path d="M42 92 V70 Q50 60 58 70 V92Z" fill="#3a2f2a" ${ol(2.5)}/><circle cx="50" cy="16" r="9" fill="#ffd7b0" ${ol(2.5)}/><path d="M42 12 Q50 2 58 12 L58 14 L42 14Z" fill="#6b7a3a" ${ol(2)}/><path d="M72 4 Q86 18 72 32" fill="none" stroke="#8a5a34" stroke-width="3.5" stroke-linecap="round"/>`;
const icon=id=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${ICON[id]}</svg>`;
const ART=id=>P[id]?art(P[id]):icon(id);
const IMGS={};
function loadSprites(){Object.keys(P).concat(Object.keys(ICON)).forEach(k=>{const im=new Image();im.onload=()=>{if(typeof st!=='undefined'&&st)draw()};
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ART(k));IMGS[k]=im;});}
