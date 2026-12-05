
const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const C=require('./public/chars.js');
const N=8,d=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const SLOTS=[[4,0],[2,0],[1,1],[3,1],[5,1]];
function okSquad(s){
  if(!Array.isArray(s)||s.length<1||s.length>5)return false;
  const seen=new Set();
  for(const t of s){if(!C[t]||t==='luca'||(t!=='sol'&&seen.has(t)))return false;seen.add(t);}
  return true;
}
function newGame(sq0,sq1){
  const u=[];let id=0;
  [sq0,sq1].forEach((sq,o)=>[['luca',3,0],...sq.map((t,i)=>[t,...SLOTS[i]])].forEach(([t,x,r])=>
    u.push({id:id++,o,t,x,y:o?r:N-1-r,hp:C[t].hp,moved:false,acted:false,rb:0,guard:false})));
  return{u,turn:0,note:[null,null],last:[null,null],streak:[0,0],played:false,win:null};
}
const pw=(g,o)=>g.streak[o]>=3?2:1;
const near=(g,x)=>{const l=g.u.find(v=>v.o===x.o&&v.t==='luca');return !!l&&d(l,x)<=2};
function reach(g,u){
  const m=C[u.t].mov+(near(g,u)&&g.note[u.o]==='mob'?pw(g,u.o):0);
  const occ=new Set(g.u.map(v=>v.x+','+v.y)),seen=new Map([[u.x+','+u.y,0]]),q=[[u.x,u.y]];
  while(q.length){const[x,y]=q.shift(),s=seen.get(x+','+y);if(s>=m)continue;
    for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b,k=nx+','+ny;
      if(nx<0||ny<0||nx>=N||ny>=N||seen.has(k)||occ.has(k))continue;seen.set(k,s+1);q.push([nx,ny]);}}
  return seen;
}
function hit(g,o,u,v,base){
  const dmg=base+(near(g,u)&&g.note[o]==='off'?pw(g,o):0)-(near(g,v)&&g.note[v.o]==='def'?pw(g,v.o):0)-(v.guard?2:0);
  v.hp-=Math.max(1,dmg);
  if(v.hp<=0){g.u=g.u.filter(w=>w!==v);if(v.t==='luca')g.win=o;}
}
function skill(g,o,u,m){
  const k=C[u.t].skill,foe=()=>g.u.find(w=>w.id===m.tid&&w.o!==o),ally=()=>g.u.find(w=>w.id===m.tid&&w.o===o);
  switch(k.kind){
    case'note':
      if(!['off','def','mob'].includes(m.n))return'Note invalide';
      g.streak[o]=g.last[o]===m.n?g.streak[o]+1:1;g.last[o]=g.note[o]=m.n;g.played=true;break;
    case'guard':u.guard=true;break;
    case'wardall':g.u.forEach(v=>{if(v.o===o&&d(u,v)<=2)v.guard=true});break;
    case'buffrng':g.u.forEach(v=>{if(v.o===o&&d(u,v)<=2)v.rb=1});break;
    case'aoe':{const ts=g.u.filter(v=>v.o!==o&&d(u,v)===1);if(!ts.length)return'Aucun ennemi adjacent';ts.forEach(v=>hit(g,o,u,v,k.dmg));break;}
    case'heal':{const v=ally();if(!v||d(u,v)>k.r)return'Cible invalide ou trop loin';v.hp=Math.min(C[v.t].hp,v.hp+k.v);break;}
    case'snipe':{const v=foe();if(!v||d(u,v)>k.r)return'Cible invalide ou trop loin';hit(g,o,u,v,k.dmg);break;}
    case'meteor':{const c=foe();if(!c||d(u,c)>k.r)return'Cible invalide ou trop loin';
      g.u.filter(v=>v.o!==o&&d(c,v)<=1).forEach(v=>hit(g,o,u,v,k.dmg));break;}
  }
  u.acted=true;return null;
}
function act(g,o,m){
  if(g.win!==null)return'Partie terminée';
  if(g.turn!==o)return"Ce n'est pas ton tour";
  if(m.t==='end'){
    if(!g.played){g.streak[o]=0;g.last[o]=null}
    g.turn=1-o;g.played=false;g.note[1-o]=null;
    g.u.forEach(v=>{v.moved=v.acted=false;v.rb=0;if(v.o===1-o)v.guard=false});return null;
  }
  const u=g.u.find(v=>v.id===m.id&&v.o===o);if(!u)return'Unité invalide';
  if(m.t==='skill'){if(u.acted)return'Cette unité a déjà agi';return skill(g,o,u,m);}
  if(m.t==='move'){
    if(u.moved||u.acted)return'Cette unité a déjà agi';
    if(!reach(g,u).has(m.x+','+m.y))return'Case hors de portée';
    u.x=m.x;u.y=m.y;u.moved=true;return null;
  }
  if(m.t==='attack'){
    const v=g.u.find(w=>w.id===m.tid&&w.o!==o);
    if(!v||u.acted)return'Cible invalide';
    if(d(u,v)>C[u.t].rng+(u.rb||0))return'Cible trop loin';
    hit(g,o,u,v,C[u.t].atk);u.acted=u.moved=true;return null;
  }
  return'Action inconnue';
}
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8'};
const srv=http.createServer((q,r)=>{
  const f=path.basename(q.url.split('?')[0])||'index.html';
  fs.readFile(path.join(__dirname,'public',f),(e,b)=>{
    r.writeHead(e?404:200,{'Content-Type':MIME[path.extname(f)]||'text/plain'});r.end(e?'Introuvable':b);});});
const wss=new WebSocketServer({server:srv});let wait=null;
const send=(w,o)=>w.readyState===1&&w.send(JSON.stringify(o));
function push(r,msg){r.p.forEach((w,i)=>{const g=r.g;
  const mv=g.turn===i&&g.win===null?Object.fromEntries(g.u.filter(v=>v.o===i&&!v.moved&&!v.acted).map(v=>[v.id,[...reach(g,v).keys()]])):{};
  send(w,{t:'state',you:i,g,mv,msg});});}
wss.on('connection',ws=>{
  ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch{return}
    if(m.t==='join'){
      if(ws.r||ws===wait)return;
      ws.squad=okSquad(m.squad)?m.squad:['demi','sol','sol','sol','sol'];
      if(wait&&wait.readyState===1){const r={p:[wait,ws],g:newGame(wait.squad,ws.squad)};wait.r=ws.r=r;wait.i=0;ws.i=1;wait=null;push(r,'Adversaire trouvé');}
      else{wait=ws;send(ws,{t:'wait'});}
      return;}
    const r=ws.r;if(!r)return;const e=act(r.g,ws.i,m);if(e)send(ws,{t:'err',msg:e});else push(r,'');});
  ws.on('close',()=>{if(wait===ws)wait=null;const r=ws.r;
    if(r&&r.g.win===null){r.g.win=1-ws.i;push(r,'Adversaire déconnecté');}});
});
srv.listen(process.env.PORT||3000,()=>console.log('Maestro sur http://localhost:'+(process.env.PORT||3000)));
