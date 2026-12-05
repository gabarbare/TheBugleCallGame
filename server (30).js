const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const N=8,d=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
// Stats = propositions de game design inspirées du manga, à équilibrer
const T={luca:{hp:10,atk:2,rng:1,mov:3},zoe:{hp:12,atk:5,rng:1,mov:3},demi:{hp:6,atk:2,rng:3,mov:3},sol:{hp:4,atk:2,rng:1,mov:2}};
function newGame(){
  const u=[];let id=0;
  const lay=[['luca',3,0],['zoe',4,0],['demi',2,0],['sol',1,1],['sol',3,1],['sol',5,1]];
  for(const o of[0,1])for(const[t,x,r]of lay)u.push({id:id++,o,t,x,y:o?r:N-1-r,hp:T[t].hp,moved:false,acted:false});
  return{u,turn:0,note:[null,null],last:[null,null],streak:[0,0],chosen:false,win:null};
}
const pw=(g,o)=>g.streak[o]>=3?2:1; // Crescendo : même note 3 tours de suite
const near=(g,x)=>{const l=g.u.find(v=>v.o===x.o&&v.t==='luca');return !!l&&d(l,x)<=2};
function reach(g,u){
  const m=T[u.t].mov+(near(g,u)&&g.note[u.o]==='mob'?pw(g,u.o):0);
  const occ=new Set(g.u.map(v=>v.x+','+v.y)),seen=new Map([[u.x+','+u.y,0]]),q=[[u.x,u.y]];
  while(q.length){const[x,y]=q.shift(),s=seen.get(x+','+y);if(s>=m)continue;
    for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b,k=nx+','+ny;
      if(nx<0||ny<0||nx>=N||ny>=N||seen.has(k)||occ.has(k))continue;seen.set(k,s+1);q.push([nx,ny]);}}
  return seen;
}
function act(g,o,m){
  if(g.win!==null)return'Partie terminée';
  if(g.turn!==o)return"Ce n'est pas ton tour";
  if(m.t==='note'){
    if(g.chosen||!['off','def','mob'].includes(m.n))return'Note invalide';
    g.streak[o]=g.last[o]===m.n?g.streak[o]+1:1;g.last[o]=g.note[o]=m.n;g.chosen=true;return null;
  }
  if(!g.chosen)return"Choisis d'abord une note";
  if(m.t==='end'){g.turn=1-o;g.chosen=false;g.u.forEach(v=>v.moved=v.acted=false);return null;}
  const u=g.u.find(v=>v.id===m.id&&v.o===o);if(!u)return'Unité invalide';
  if(m.t==='move'){
    if(u.moved||u.acted)return'Cette unité a déjà agi';
    if(!reach(g,u).has(m.x+','+m.y))return'Case hors de portée';
    u.x=m.x;u.y=m.y;u.moved=true;return null;
  }
  if(m.t==='attack'){
    const v=g.u.find(w=>w.id===m.tid&&w.o!==o);
    if(!v||u.acted)return'Cible invalide';
    if(d(u,v)>T[u.t].rng)return'Cible trop loin';
    const dmg=T[u.t].atk+(near(g,u)&&g.note[o]==='off'?pw(g,o):0)-(near(g,v)&&g.note[v.o]==='def'?pw(g,v.o):0);
    v.hp-=Math.max(1,dmg);u.acted=u.moved=true;
    if(v.hp<=0){g.u=g.u.filter(w=>w!==v);if(v.t==='luca')g.win=o;}
    return null;
  }
  return'Action inconnue';
}
const srv=http.createServer((q,r)=>fs.readFile(path.join(__dirname,'public','index.html'),(e,b)=>{
  r.writeHead(e?500:200,{'Content-Type':'text/html; charset=utf-8'});r.end(e?'Erreur':b);}));
const wss=new WebSocketServer({server:srv});let wait=null;
const send=(w,o)=>w.readyState===1&&w.send(JSON.stringify(o));
function push(r,msg){r.p.forEach((w,i)=>{const g=r.g;
  const mv=g.turn===i&&g.chosen&&g.win===null?Object.fromEntries(g.u.filter(v=>v.o===i&&!v.moved&&!v.acted).map(v=>[v.id,[...reach(g,v).keys()]])):{};
  send(w,{t:'state',you:i,g,mv,rng:Object.fromEntries(Object.entries(T).map(([k,v])=>[k,v.rng])),msg});});}
wss.on('connection',ws=>{
  if(wait&&wait.readyState===1){const r={p:[wait,ws],g:newGame()};wait.r=ws.r=r;wait.i=0;ws.i=1;wait=null;push(r,'Adversaire trouvé');}
  else{wait=ws;send(ws,{t:'wait'});}
  ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch{return}
    const r=ws.r;if(!r)return;const e=act(r.g,ws.i,m);if(e)send(ws,{t:'err',msg:e});else push(r,'');});
  ws.on('close',()=>{if(wait===ws)wait=null;const r=ws.r;
    if(r&&r.g.win===null){r.g.win=1-ws.i;push(r,'Adversaire déconnecté');}});
});
srv.listen(process.env.PORT||3000,()=>console.log('Maestro sur http://localhost:'+(process.env.PORT||3000)));
