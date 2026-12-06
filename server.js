const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const K=require('./public/cards.js');
const W=360,H=600,RY=300,BX=[90,270],DEF=['sol','demi','poppy','oscar','tireur','zoe','akira','garland'];
const hyp=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const okDeck=d=>Array.isArray(d)&&d.length===8&&new Set(d).size===8&&d.every(k=>K[k]&&!K[k].token);
function towers(){const t=[];for(const o of[0,1]){const f=y=>o?H-y:y;
  t.push({o,k:'s',x:90,y:f(470),hp:1400,max:1400,cd:0,dmg:45,rate:.8,range:125},{o,k:'s',x:270,y:f(470),hp:1400,max:1400,cd:0,dmg:45,rate:.8,range:125},
         {o,k:'k',x:180,y:f(545),hp:2400,max:2400,cd:0,dmg:55,rate:1,range:125});}return t}
function newRoom(a,b){return{p:[],deck:[a.slice(),b.slice()],el:[5,5],u:[],tw:towers(),fx:[],sp:[],time:120,id:1,win:null}}
const hurt=(v,d)=>{if(v.t&&K[v.t].luck&&Math.random()<K[v.t].luck*.8)return;if(v.sh>0){const a=Math.min(v.sh,d);v.sh-=a;d-=a}v.hp-=d};
const side=y=>y<RY-20?-1:y>RY+20?1:0;
function move(u,tg,s){
  let tx=tg.x,ty=tg.y;const su=side(u.y),st=side(ty);
  if(su!==0&&st!==0&&su!==st){tx=u.x<W/2?BX[0]:BX[1];ty=RY+su*16;} // aller au pont
  const dx=tx-u.x,dy=ty-u.y,d=Math.hypot(dx,dy);
  if(d>s){u.x+=dx/d*s;u.y+=dy/d*s}else{u.x=tx;u.y=ty}
  if(side(u.y)===0){const b=Math.abs(u.x-BX[0])<Math.abs(u.x-BX[1])?BX[0]:BX[1];u.x=Math.max(b-20,Math.min(b+20,u.x))}
  u.x=Math.max(8,Math.min(W-8,u.x));u.y=Math.max(8,Math.min(H-8,u.y));
}
function step(r,dt){
  for(const o of[0,1])r.el[o]=Math.min(10,r.el[o]+dt/2.8);
  r.time-=dt;
  r.sp=r.sp.filter(s=>{s.t-=dt;if(s.t>0)return true;const C=K[s.c];r.fx.push({k:'b',x:s.x,y:s.y,r:C.rad});
    r.u.filter(v=>v.o!==s.o&&Math.hypot(v.x-s.x,v.y-s.y)<=C.rad).forEach(v=>hurt(v,C.dmg));
    r.tw.filter(v=>v.o!==s.o&&Math.hypot(v.x-s.x,v.y-s.y)<=C.rad+24).forEach(v=>hurt(v,C.tdmg));return false});
  const foes=o=>[...r.u.filter(v=>v.o!==o&&v.hp>0),...r.tw.filter(v=>v.o!==o&&v.hp>0)];
  for(const u of r.u){if(u.hp<=0)continue;const C=K[u.t];if(C.regen)u.hp=Math.min(C.hp,u.hp+C.regen*dt);
    const buff=r.u.some(v=>v.o===u.o&&v.t==='luca'&&v.hp>0&&Math.hypot(v.x-u.x,v.y-u.y)<=80)?1.3:1;
    if(C.xfer){u.hc-=dt;if(u.hc<=0){u.hc=C.xfer.every;let w=null,wd=0;
      for(const v of r.u)if(v.o===u.o&&v.hp>0&&v!==u){const m=K[v.t].hp-v.hp;if(m>wd&&Math.hypot(v.x-u.x,v.y-u.y)<=C.xfer.r){w=v;wd=m}}
      if(w){const a=Math.min(wd,C.xfer.heal);w.hp+=a;
        const os=r.u.find(v=>v.o===u.o&&v.t==='oscar'&&v.hp>0&&Math.hypot(v.x-u.x,v.y-u.y)<=C.xfer.r*1.3);
        if(os)os.hp=Math.max(1,os.hp-a/2);else u.hp-=a/3;}}}
    let sp=C.speed;if(C.guide&&!r.u.some(v=>v.o===u.o&&v.t==='luca'&&v.hp>0&&Math.hypot(v.x-u.x,v.y-u.y)<=120))sp*=.55;
    if(C.spawn){u.sc-=dt;if(u.sc<=0&&r.u.filter(v=>v.o===u.o&&v.t==='dup'&&v.hp>0).length<C.spawn.max){u.sc=C.spawn.every;
      r.u.push({id:r.id++,o:u.o,t:'dup',x:u.x+Math.random()*24-12,y:u.y+(u.o?14:-14),hp:K.dup.hp,sh:0,cd:.4,hc:1,tc:0,sc:0,pc:false})}}
    let tg=null,best=1e9;
    for(const f of foes(u.o)){const dd=Math.hypot(f.x-u.x,f.y-u.y);if(dd<best&&(f.k||dd<=Math.max(110,C.range))){tg=f;best=dd}}
    if(!tg)continue;
    if(C.tele){u.tc-=dt;if(u.tc<=0&&best>C.range+40&&best<=C.tele.r){const dx=tg.x-u.x,dy=tg.y-u.y,d0=Math.hypot(dx,dy),q=(d0-(C.range+(tg.k?22:8))+4)/d0;
      u.x+=dx*q;u.y+=dy*q;u.tc=C.tele.every;u.pc=true;r.fx.push({k:'b',x:u.x,y:u.y,r:22});best=Math.hypot(tg.x-u.x,tg.y-u.y)}}
    if(best<=C.range+(tg.k?22:8)){u.cd-=dt*buff;if(u.cd<=0){u.cd=C.rate;hurt(tg,C.dmg*((u.pc?2:1)*(C.luck&&Math.random()<C.luck?2:1)));u.pc=false;if(C.leech)u.hp=Math.min(C.hp,u.hp+C.dmg*C.leech);r.fx.push({k:'l',x1:u.x,y1:u.y,x2:tg.x,y2:tg.y,m:C.range>40});
      if(C.splash)r.u.forEach(v=>{if(v!==tg&&v.o!==u.o&&Math.hypot(v.x-tg.x,v.y-tg.y)<=C.splash)hurt(v,C.dmg*.6)})}}
    else move(u,tg,sp*dt);}
  for(const t of r.tw){t.cd-=dt;if(t.cd>0)continue;
    let tg=null,best=t.range;for(const v of r.u)if(v.o!==t.o&&v.hp>0){const dd=hyp(t,v);if(dd<=best){tg=v;best=dd}}
    if(tg){t.cd=t.rate;hurt(tg,t.dmg);r.fx.push({k:'l',x1:t.x,y1:t.y,x2:tg.x,y2:tg.y,m:1})}}
  r.u=r.u.filter(v=>v.hp>0);
  const k0=r.tw.some(t=>t.o===0&&t.k==='k'&&t.hp<=0),k1=r.tw.some(t=>t.o===1&&t.k==='k'&&t.hp<=0);
  r.tw=r.tw.filter(t=>t.hp>0);
  if(k0||k1)r.win=k0&&k1?2:k0?1:0;
  else if(r.time<=0){const c=o=>r.tw.filter(t=>t.o===o).length,h=o=>r.tw.filter(t=>t.o===o).reduce((a,t)=>a+t.hp,0);
    r.win=c(0)!==c(1)?(c(0)>c(1)?0:1):h(0)!==h(1)?(h(0)>h(1)?0:1):2;}
}
function play(r,i,m){
  const dk=r.deck[i],n=+m.i,x=+m.x,y=+m.y;
  if(r.win!==null||!(n>=0&&n<4)||!isFinite(x)||!isFinite(y))return'Action invalide';
  const key=dk[n],C=K[key];if(r.el[i]<C.cost)return'Pas assez de notes';
  const cx=Math.max(12,Math.min(W-12,x)),cy=Math.max(12,Math.min(H-12,y));
  if(C.spell)r.sp.push({o:i,c:key,x:cx,y:cy,t:.8});
  else{if(i===0?cy<RY+24:cy>RY-24)return'Place ton unité dans ton camp';
    const c=C.n||1;for(let j=0;j<c;j++)r.u.push({id:r.id++,o:i,t:key,x:cx+(j-(c-1)/2)*14,y:cy,hp:C.hp,sh:C.shield||0,cd:.4,hc:1,tc:2,sc:0,pc:!!C.charge});}
  r.el[i]-=C.cost;dk[n]=dk[4];dk.splice(4,1);dk.push(key);return null;
}
const snap=(r,i)=>({t:'s',you:i,time:Math.max(0,Math.ceil(r.time)),el:r.el[i],hand:r.deck[i].slice(0,4),next:r.deck[i][4],
  u:r.u.map(v=>[v.id,v.o,v.t,Math.round(v.x),Math.round(v.y),Math.round(v.hp),Math.round(v.sh)]),
  tw:r.tw.map(t=>[t.o,t.k,t.x,t.y,Math.round(t.hp),t.max]),fx:r.fx,sp:r.sp.map(s=>[s.x,s.y,K[s.c].rad]),win:r.win});
const rooms=new Set(),send=(w,o)=>w.readyState===1&&w.send(JSON.stringify(o));
function push(r){r.p.forEach((w,i)=>send(w,snap(r,i)));r.fx=[]}
setInterval(()=>{for(const r of rooms){step(r,.05);push(r);if(r.win!==null)rooms.delete(r)}},50);
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8'};
const srv=http.createServer((q,res)=>{const f=path.basename(q.url.split('?')[0])||'index.html';
  fs.readFile(path.join(__dirname,'public',f),(e,b)=>{res.writeHead(e?404:200,{'Content-Type':MIME[path.extname(f)]||'text/plain'});res.end(e?'Introuvable':b)})});
const wss=new WebSocketServer({server:srv});let wait=null;
wss.on('connection',ws=>{
  ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch{return}
    if(m.t==='join'){if(ws.r||ws===wait)return;ws.deck=okDeck(m.deck)?m.deck:DEF;
      if(wait&&wait.readyState===1){const r=newRoom(wait.deck,ws.deck);r.p=[wait,ws];wait.r=ws.r=r;wait.i=0;ws.i=1;wait=null;rooms.add(r);}
      else{wait=ws;send(ws,{t:'wait'})}return}
    if(m.t==='play'&&ws.r){const e=play(ws.r,ws.i,m);if(e)send(ws,{t:'err',msg:e})}});
  ws.on('close',()=>{if(wait===ws)wait=null;const r=ws.r;if(r&&r.win===null){r.win=1-ws.i;push(r)}});
});
srv.listen(process.env.PORT||3000,()=>console.log('Bugle Royale sur http://localhost:'+(process.env.PORT||3000)));
