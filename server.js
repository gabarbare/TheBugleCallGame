const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const K=require('./public/cards.js');
const W=360,H=600,RY=300,BX=[90,270],DEF=['sol','demi','poppy','oscar','tireur','zoe','akira','garland'];
const hyp=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const okDeck=d=>Array.isArray(d)&&d.length===8&&new Set(d).size===8&&d.every(k=>K[k]&&!K[k].token&&(!K[k].needs||d.includes(K[k].needs)));
// Une seule Grande Spire par camp : le Saint-Royaume (Pontife) face à l'Empire d'Erin (Mikado)
function towers(){return[0,1].map(o=>({o,k:'k',x:180,y:o?H-520:520,hp:3500,max:3500,cd:0,dmg:60,rate:.9,range:140}))}
function newRoom(a,b){return{p:[],deck:[a.slice(),b.slice()],el:[5,5],u:[],tw:towers(),fx:[],sp:[],zn:[],time:150,id:1,win:null}}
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
    r.tw.filter(v=>v.o!==s.o&&Math.hypot(v.x-s.x,v.y-s.y)<=C.rad+30).forEach(v=>hurt(v,C.tdmg));return false});
  r.zn=r.zn.filter(z=>{z.t-=dt;
    if(z.k==='rain'){z.tick-=dt;if(z.tick<=0){const Z=K[z.C];z.tick=Z.tick;
      r.u.filter(v=>v.o!==z.o&&hyp(v,z)<=z.rad).forEach(v=>hurt(v,Z.dmg));
      r.tw.filter(v=>v.o!==z.o&&hyp(v,z)<=z.rad+20).forEach(v=>hurt(v,Z.tdmg));}}
    else r.u.forEach(v=>{if(v.o!==z.o&&v.hp>0&&v.im!==z.id&&!v.ret&&hyp(v,z)<=z.rad){v.ret=z.id;v.rt=3;v.zx=z.x;v.zy=z.y;v.zr=z.rad}});
    return z.t>0});
  const foes=o=>[...r.u.filter(v=>v.o!==o&&v.hp>0),...r.tw.filter(v=>v.o!==o&&v.hp>0)];
  for(const u of r.u){if(u.hp<=0)continue;
    if(u.tpc>0)u.tpc-=dt;
    if(u.ret){u.rt-=dt;u.y=Math.max(8,Math.min(H-8,u.y+(u.o?-90:90)*dt));
      if(side(u.y)===0){const b=Math.abs(u.x-BX[0])<Math.abs(u.x-BX[1])?BX[0]:BX[1];u.x=Math.max(b-20,Math.min(b+20,u.x))}
      if(Math.hypot(u.x-u.zx,u.y-u.zy)>u.zr||u.rt<=0){u.im=u.ret;u.ret=0}
      continue}
    const C=K[u.t];if(C.regen)u.hp=Math.min(C.hp,u.hp+C.regen*dt);
    const buff=r.u.some(v=>v.o===u.o&&v.t==='luca'&&v.hp>0&&Math.hypot(v.x-u.x,v.y-u.y)<=80)?1.3:1;
    if(C.xfer){u.hc-=dt;if(u.hc<=0){u.hc=C.xfer.every;let w=null,wd=0;
      for(const v of r.u)if(v.o===u.o&&v.hp>0&&v!==u){const m=K[v.t].hp-v.hp;if(m>wd&&Math.hypot(v.x-u.x,v.y-u.y)<=C.xfer.r){w=v;wd=m}}
      if(w){const a=Math.min(wd,C.xfer.heal);w.hp+=a;
        const os=r.u.find(v=>v.o===u.o&&v.t==='oscar'&&v.hp>0&&Math.hypot(v.x-u.x,v.y-u.y)<=C.xfer.r*1.3);
        if(os)os.hp=Math.max(1,os.hp-a/2);else u.hp-=a/3;}}}
    let sp=C.speed;if(C.guide&&!r.u.some(v=>v.o===u.o&&v.t==='luca'&&v.hp>0&&Math.hypot(v.x-u.x,v.y-u.y)<=120))sp*=.55;
    if(C.spawn){u.sc-=dt;if(u.sc<=0&&r.u.filter(v=>v.o===u.o&&v.t==='dup'&&v.hp>0).length<C.spawn.max){u.sc=C.spawn.every;
      r.u.push({id:r.id++,o:u.o,t:'dup',x:u.x+Math.random()*24-12,y:u.y+(u.o?14:-14),hp:K.dup.hp,sh:0,cd:.4,hc:1,tc:0,sc:0,pc:false})}}
    if(C.meteor){u.mc-=dt;if(u.mc<=0){const M=C.meteor;let pick=null,bs=0;
      for(const f of foes(u.o)){if(Math.hypot(f.x-u.x,f.y-u.y)>M.r)continue;
        const sc=(f.k==='k'?3:f.k?2:1)+r.u.filter(v=>v.o!==u.o&&v.hp>0&&v!==f&&Math.hypot(v.x-f.x,v.y-f.y)<=M.rad).length;
        if(sc>bs){bs=sc;pick=f}}
      if(pick){u.mc=M.every;r.sp.push({o:u.o,c:'meteor',x:pick.x,y:pick.y,t:M.delay})}else u.mc=.5}}
    let tg=null,best=1e9;
    for(const f of foes(u.o)){const dd=Math.hypot(f.x-u.x,f.y-u.y);if(dd<best&&(f.k||dd<=Math.max(110,C.range))){tg=f;best=dd}}
    if(!tg)continue;
    if(C.fall&&!(u.fl>0)){u.fc-=dt;if(u.fc<=0&&best>C.range+40&&best<=C.fall.r){u.fl=C.fall.dur;u.fc=C.fall.every;u.pc=true}}
    if(C.tele){u.tc-=dt;if(u.tc<=0&&best>C.range+40&&best<=C.tele.r){const dx=tg.x-u.x,dy=tg.y-u.y,d0=Math.hypot(dx,dy),q=(d0-(C.range+(tg.k==='k'?30:tg.k?18:8))+4)/d0;
      u.x+=dx*q;u.y+=dy*q;u.tc=C.tele.every;u.pc=true;r.fx.push({k:'b',x:u.x,y:u.y,r:22});best=Math.hypot(tg.x-u.x,tg.y-u.y)}}
    if(best<=C.range+(tg.k==='k'?30:tg.k?18:8)){u.cd-=dt*buff;if(u.cd<=0){u.cd=C.rate;hurt(tg,C.dmg*((u.pc?2:1)*(C.luck&&Math.random()<C.luck?2:1)));u.pc=false;if(C.leech)u.hp=Math.min(C.hp,u.hp+C.dmg*C.leech);r.fx.push({k:'l',x1:u.x,y1:u.y,x2:tg.x,y2:tg.y,m:C.range>40});
      if(C.splash)r.u.forEach(v=>{if(v!==tg&&v.o!==u.o&&Math.hypot(v.x-tg.x,v.y-tg.y)<=C.splash)hurt(v,C.dmg*.6)})}}
    else{if(u.fl>0){u.fl-=dt;move(u,tg,C.fall.speed*dt)}else move(u,tg,sp*dt)}}
  for(const t of r.tw){
    if(t.k==='b'){const B=K[t.c];t.life-=dt;if(t.life<=0)t.hp=0;
      if(B.shoot){t.cd-=dt;if(t.cd<=0){let tg=null,bd=B.shoot.range;for(const v of r.u)if(v.o!==t.o&&v.hp>0){const dd=hyp(t,v);if(dd<=bd){tg=v;bd=dd}}
        if(tg){t.cd=B.shoot.rate;hurt(tg,B.shoot.dmg);r.fx.push({k:'l',x1:t.x,y1:t.y,x2:tg.x,y2:tg.y,m:1})}}}
      if(B.spawn){t.sc-=dt;if(t.sc<=0){t.sc=B.spawn.every;spawn(r,t.o,B.spawn.unit,t.x,t.y+(t.o?24:-24),1)}}continue}
    t.cd-=dt;if(t.cd>0)continue;
    let tg=null,best=t.range;for(const v of r.u)if(v.o!==t.o&&v.hp>0){const dd=hyp(t,v);if(dd<=best){tg=v;best=dd}}
    if(tg){t.cd=t.rate;hurt(tg,t.dmg);r.fx.push({k:'l',x1:t.x,y1:t.y,x2:tg.x,y2:tg.y,m:1})}}
  r.u=r.u.filter(v=>v.hp>0);
  const k0=r.tw.some(t=>t.o===0&&t.k==='k'&&t.hp<=0),k1=r.tw.some(t=>t.o===1&&t.k==='k'&&t.hp<=0);
  r.tw.filter(t=>t.hp<=0&&t.k==='b'&&K[t.c].onDeath).forEach(t=>{spawn(r,t.o,K[t.c].onDeath,t.x,t.y,1);r.u[r.u.length-1].cd=0});
  r.tw=r.tw.filter(t=>t.hp>0);
  if(k0||k1)r.win=k0&&k1?2:k0?1:0;
  else if(r.time<=0){const c=o=>r.tw.filter(t=>t.o===o&&t.k==='k').length,h=o=>r.tw.filter(t=>t.o===o&&t.k==='k').reduce((a,t)=>a+t.hp,0);
    r.win=c(0)!==c(1)?(c(0)>c(1)?0:1):h(0)!==h(1)?(h(0)>h(1)?0:1):2;}
}
function play(r,i,m){
  const dk=r.deck[i],n=+m.i,x=+m.x,y=+m.y;
  if(r.win!==null||!(n>=0&&n<4)||!isFinite(x)||!isFinite(y))return'Action invalide';
  const key=dk[n],C=K[key];if(r.el[i]<C.cost)return'Pas assez de notes';
  const cx=Math.max(12,Math.min(W-12,x)),cy=Math.max(12,Math.min(H-12,y));
  const own=i===0?cy>=RY+24:cy<=RY-24;
  if(C.zone)r.zn.push({id:r.id++,k:C.zone,o:i,x:cx,y:cy,rad:C.rad,t:C.dur,tick:0,C:key});
  else if(C.spell)r.sp.push({o:i,c:key,x:cx,y:cy,t:.8});
  else if(C.building){
    if(C.mirror){if(r.tw.some(t=>t.k==='k'&&Math.hypot(t.x-cx,t.y-cy)<90))return"Trop près d'une Spire"}
    else if(!own)return'Place le bâtiment dans ton camp';
    r.tw.push({o:i,k:'b',c:key,x:cx,y:cy,hp:C.hp,max:C.hp,life:C.life,sc:C.spawn?C.spawn.every:0,cd:0,dmg:0,rate:9,range:0});
  }else{if(!own)return'Place ton unité dans ton camp';spawn(r,i,key,cx,cy);}
  r.el[i]-=C.cost;dk[n]=dk[4];dk.splice(4,1);dk.push(key);return null;
}
function spawn(r,o,key,x,y,cnt){const C=K[key],c=cnt||C.n||1;
  for(let j=0;j<c;j++)r.u.push({id:r.id++,o,t:key,x:x+(j-(c-1)/2)*14,y,hp:C.hp,sh:C.shield||0,cd:.4,hc:1,tc:2,sc:0,pc:!!C.charge,mc:C.meteor?C.meteor.first:0,fc:C.fall?2:0,fl:0,tpc:0,ret:0,rt:0,im:0});}
function tp(r,o){ // la Miroitante se téléporte vers un de ses miroirs
  if(r.win!==null)return'Partie terminée';
  const u=r.u.find(v=>v.o===o&&v.t==='miroir'&&v.hp>0);if(!u)return'Pas de Miroitante sur le terrain';
  const ms=r.tw.filter(t=>t.o===o&&t.c==='miroirpose'&&t.hp>0);if(!ms.length)return'Pas de miroir posé';
  if(u.tpc>0)return'La Miroitante se recharge';
  const en=r.tw.find(t=>t.o!==o&&t.k==='k');let m=ms[0];if(en)for(const t of ms)if(hyp(t,en)<hyp(m,en))m=t;
  u.x=m.x;u.y=Math.max(8,Math.min(H-8,m.y+(o?16:-16)));u.tpc=4;u.tc=K.miroir.tele.every;u.pc=true;r.fx.push({k:'b',x:u.x,y:u.y,r:22});return null;
}
const snap=(r,i)=>({t:'s',you:i,time:Math.max(0,Math.ceil(r.time)),el:r.el[i],hand:r.deck[i].slice(0,4),next:r.deck[i][4],
  u:r.u.map(v=>[v.id,v.o,v.t,Math.round(v.x),Math.round(v.y),Math.round(v.hp),Math.round(v.sh)]),
  tw:r.tw.map(t=>[t.o,t.k,t.x,t.y,Math.round(t.hp),t.max,t.c||'']),fx:r.fx,sp:r.sp.map(s=>[s.x,s.y,K[s.c].rad,+s.t.toFixed(2)]),zn:r.zn.map(z=>[z.k,z.o,z.x,z.y,z.rad,+z.t.toFixed(1)]),win:r.win});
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
    if(m.t==='play'&&ws.r){const e=play(ws.r,ws.i,m);if(e)send(ws,{t:'err',msg:e})}
    if(m.t==='tp'&&ws.r){const e=tp(ws.r,ws.i);if(e)send(ws,{t:'err',msg:e})}});
  ws.on('close',()=>{if(wait===ws)wait=null;const r=ws.r;if(r&&r.win===null){r.win=1-ws.i;push(r)}});
});
srv.listen(process.env.PORT||3000,()=>console.log('Bugle Royale sur http://localhost:'+(process.env.PORT||3000)));
