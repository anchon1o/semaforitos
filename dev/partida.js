/* ===== PARTIDA ===== */
function newGame(i,demo,dn){const l=dn?dailyLv(dn):demo?DEMO:LV[i],t0=l.t0||7,t1=l.t1||27;sizeWorld(l,dn);const c=buildCity(l,dn?dn+50:demo?5:i+101);
 G={i,l,demo,daily:dn||0,sch:dn?schedule(l,c.lanes,dn):null,si:0,...c,t0,t1,h:t0,ph:t0,pre:[],emOk:0,emBad:0,wave:0,time:0,chaos:0,maxChaos:0,score:0,out:0,pout:0,crashes:0,peds:[],fx:[],chs:[],run:true,said:{},ambs:[],pq:0,drops:[],shake:0,tut:0};
 if(!dn)G.ambs=urg(l,t0,t1,R);
 weigh();if(!demo){$('dayname').textContent=dn?t('daily')+' '+dn:t('level')+' '+(i+1);hudU()}else{G.h=12}}
const lw=L=>L.key==='L'?.6:1; // os carrís só de xiro levan menos tráfico
const weigh=()=>{for(const L of G.lanes)if(!L.a)L.w=(.4+R()*1.2)*lw(L)};
const toast=(k,s=3.2)=>{if(G.demo)return;$('toast').textContent=t(k);$('toast').hidden=false;G.toastT=s;G.toastK=k};
const once=(k,s)=>{if(!G.said[k]){G.said[k]=1;toast(k,s);return true}};

function at(p,s){if(!p.box)return[p.x0+DX[p.d]*s,p.y0+DY[p.d]*s];const n=p.ac.length-1;let k=1;while(k<n&&p.ac[k]<s)k++;const u=(s-p.ac[k-1])/((p.ac[k]-p.ac[k-1])||1);return[p.pt[k-1][0]+(p.pt[k][0]-p.pt[k-1][0])*u,p.pt[k-1][1]+(p.pt[k][1]-p.pt[k-1][1])*u]}
const pos=(c,o)=>{let s=c.s-o,p=c.p;if(s<0&&c.pp){s+=c.pp.len;p=c.pp;if(s<0&&c.ppp){s+=c.ppp.len;p=c.ppp}}return at(p,s)};
function place(c){const a=pos(c,0),b=pos(c,c.len);c.fx=a[0];c.fy=a[1];c.bx=b[0];c.by=b[1];c.x=(a[0]+b[0])/2;c.y=(a[1]+b[1])/2;const m=Math.hypot(a[0]-b[0],a[1]-b[1])||1;c.dx=(a[0]-b[0])/m;c.dy=(a[1]-b[1])/m}
/* cada coche elixe unha das saídas que permite a frecha do seu carril */
function choose(c,L){const w=L.mv.map(e=>e===L.d?(c.k==='bus'?8:3):1);let q=c.rnd()*w.reduce((a,b)=>a+b,0);for(let i=0;i<w.length;i++)if((q-=w[i])<=0)return L.mv[i];return L.mv[0]}
const route=(c,L)=>{c.e=!L.b?L.d:c.plan?c.plan.shift():choose(c,L)};
function spawn(L,k,sd){const rnd=sd===undefined?R:mul(sd);k=k||kind(G.l,R());const kd=K_[k];
 const c={k,rnd,pa:rnd()*5,len:kd.len,sp:SP[k][Math.floor(rnd()*SP[k].length)],p:L,s:kd.len*.5,v:28,w:0,tot:0,stops:0,vm:(k==='bus'?34:k==='moto'?46:k==='pol'?62:k==='fire'?46:k==='amb'?52:38+rnd()*6),n:null};
 if(G.l.lou&&!EM[k]&&k!=='bus'&&rnd()<G.l.lou){c.lou=1;c.pa=-14}
 if(EM[k]){let q=L,len=L.len,n=0;c.plan=[];while(q.b&&n<9){const e=q.mv.includes(q.d)?q.d:q.mv[Math.floor(rnd()*q.mv.length)];c.plan.push(e);const p=q.paths[e];len+=p.len+p.X.len;q=p.X;n++}c.em=len/(c.vm*.85)+2.5+n*3.4+(G.l.rain?2:0)}
 route(c,L);L.cars.push(c);place(c);return c}
function warn(e,L){G.pre.push({e,L,t:2.2});toast(e.k,2.6);sfx('siren')}
function breakN(x){const v=G.nodes.filter(n=>!n.broken&&!n.crash);if(!v.length)return;const n=v[x*v.length|0];n.broken=5;n.brT=0;toast('fail',3.4);sfx('fail')}
/* persecución: dúas motos cruzan a cidade polo medio dunha rúa sen respectar nada */
function chase(x){const o=[],c=G.l.V.length,r=G.l.H.length;for(let i=0;i<c;i++){const a=G.nodes[i],b=G.nodes[(r-1)*c+i];if(a.arms[0]&&b.arms[2])for(const d of[0,2])if(a.cnt[d])o.push([d,a.cnt[2-d]?a.dx:a.dx+(d?-1:1)*(a.cnt[d]>1?10:1)])}
 for(let j=0;j<r;j++){const a=G.nodes[j*c],b=G.nodes[j*c+c-1];if(a.arms[3]&&b.arms[1])for(const d of[1,3])if(a.cnt[d])o.push([d,a.cnt[4-d]?a.dy:a.dy+(d===1?1:-1)*(a.cnt[d]>1?10:1)])}
 if(!o.length)return;const[d,q]=o[x*o.length|0];G.chs.push({d,q,t:3.2,s:0,m:[{o:0},{o:-32}],ok:1});toast('chase',3.6);sfx('siren')}
const chPos=(C,s)=>C.d%2?[C.d===1?s-10:W+10-s,C.q]:[C.q,C.d===2?TOP-10+s:H+10-s];
const chNodes=C=>G.nodes.filter(n=>C.d%2?Math.abs(n.y-C.q)<=n.bh:Math.abs(n.x-C.q)<=n.bw);
const clearFor=(n,d)=>!n.tr&&![...n.ph[n.phase].set].some(L=>L.d%2!==d%2||L.key==='L');

function setPhase(n,p){if(n.broken)return;if(n.tr){n.next=p;return}if(p===n.phase)return;n.next=p;n.tr=1;n.tt=.85}
const curP=n=>n.tr?n.next:n.phase;
const queue=(n,p)=>{let w=0;for(const L of n.ph[p].set)for(const c of L.cars)if(c.v<12)w+=1+c.w*.12+(c.em>0?14:0);return w};
const pedV=(n,p)=>{let w=0;for(let a=0;a<4;a++)if(n.ph[p].walk[a])w+=n.aw[a];return w};
function fixN(n){if(n.crash){if(!n.crash.crane){n.crash.crane=2.6;sfx('crane')}return true}
 if(n.broken){n.broken--;n.hit=.15;sfx(n.broken?'fix':'fixed');if(!n.broken){puff(n.x,n.y,8);G.score+=20;pop(n.x-6,n.y-24,'+20',1)}return true}}
/* tocar o centro pasa á seguinte quenda; tocar unha rúa ábrea (e, se ten dúas quendas, alterna) */
function tapNode(n,x,y){if(fixN(n))return;const c=curP(n),N=n.ph.length;let p=(c+1)%N;
 if(N>2&&x!==undefined){const dx=x-n.x,dy=y-n.y;if(Math.abs(dx)>n.bw+4||Math.abs(dy)>n.bh+4){const a=Math.abs(dx)/n.bw>Math.abs(dy)/n.bh?(dx>0?1:3):(dy>0?2:0),I=n.inL[(a+2)%4],v=n.ph.map((f,i)=>i).filter(i=>I.some(L=>n.ph[i].set.has(L)));
   if(v.length){const j=v.indexOf(c);p=j>=0?(v.length>1?v[(j+1)%v.length]:p):v.sort((a,b)=>queue(n,b)-queue(n,a))[0]}}}
 setPhase(n,p);sfx('tap');if(G.tut===1){G.tut=2;S.seen.t1=1;save();$('toast').hidden=true}}
function pedNode(n){if(fixN(n))return;const c=curP(n);let b=c,m=pedV(n,c);n.ph.forEach((f,i)=>{const v=pedV(n,i);if(v>m){m=v;b=i}});setPhase(n,b);sfx('ped');if(G.toastK==='t2')$('toast').hidden=true;S.seen.globo=1;save()}

function pedNear(c){let m=1e9;for(const p of G.peds)if(p.st===2){const rx=p.x-c.fx,ry=p.y-c.fy,f=rx*c.dx+ry*c.dy,la=Math.abs(rx*c.dy-ry*c.dx);if(f>-1&&f<14&&la<6.5)m=Math.min(m,f-4)}return m}
function carsNear(c,n){let m=1e9;for(const o of n.box){if(o===c||(o.p===c.p&&o.s<c.s))continue;if((o.run||c.run||c.gh)&&!o.dead&&o.p!==c.p)continue;
  for(const[x,y]of[[o.bx,o.by],[o.x,o.y],[o.fx,o.fy]]){const rx=x-c.fx,ry=y-c.fy,f=rx*c.dx+ry*c.dy,la=Math.abs(rx*c.dy-ry*c.dx);if(f>-1&&f<13&&la<5.2)m=Math.min(m,f-4)}}return m}
function canGo(c,n,L,dist){ // semáforo do carril + saída libre + peóns
 if(n.crash)return false;const g=n.ph[n.phase].set.has(L),d=L.d;
 if(!(n.tr===0&&g)&&!(n.tr===1&&g&&dist<7))return false;
 for(const o of n.box)if(o.p.box&&((o.p.L===L&&o.s-o.len<2)||(o.jam>.8&&(o.p.L===L||o.p.d%2!==d%2))))return false;
 const X=L.paths[c.e].X;
 if(X.b){let u=c.len+4;for(const o of X.cars)u+=o.len+4;for(const o of n.box)if(o.p.X===X)u+=o.len+4;if(u>X.len){c.blk=(c.blk||0)+.016;if(c.blk>1.6&&!c.plan&&L.mv.length>1){c.blk=0;const v=L.mv.filter(e=>e!==c.e);c.e=v[Math.floor(c.rnd()*v.length)]}return false}}
 for(const p of G.peds)if(p.st===2&&p.n===n){if(p.arm===(d+2)%4&&Math.abs(d%2?p.y-L.y1:p.x-L.x1)<11)return false;if(p.arm===c.e){const q=c.e%2?X.y0-p.y:X.x0-p.x,v=c.e%2?p.ty-p.y:p.tx-p.x;if(Math.abs(q)<8||(q*v>0&&Math.abs(q)<19))return false}}
 return true}
function moveCar(c,dt,gap){if(c.em>0&&(c.em-=dt)<=0&&!G.demo){c.em=0;G.emBad++;G.chaos+=13;G.shake=.7;toast('late',2.6);sfx('late')}
 const vm=c.vm*G.vf,a=G.l.rain?42:58;const tv=Math.min(vm,Math.sqrt(2*70*Math.max(0,gap-.6)));
 c.v=tv>c.v?Math.min(tv,c.v+a*dt):Math.max(tv,c.v-190*dt);const m=Math.min(c.v*dt,Math.max(0,gap));c.s+=m;
 if(c.v<4){c.w+=dt;c.tot+=dt;if(!c.st){c.st=1;c.stops++}}else{c.st=0;if(c.v>15)c.w=Math.max(0,c.w-dt*2)}}
function crash(n,a,b){a.dead=1;a.v=0;if(b){b.dead=1;b.v=0}n.crash={t:0,crane:0};G.crashes++;G.chaos+=11;G.shake=1;sfx('crash');puff(a.x,a.y,16);toast('t3',G.crashes>1?4:6)}
function event(e){if(e.f!==undefined)breakN(e.f);else if(e.ch!==undefined)chase(e.ch);else return false;return true}

function update(dt){for(const n of G.nodes){if(n.hit>0)n.hit-=dt;if(n.broken)n.brT+=dt}
 G.time+=dt;if(!G.demo)G.h+=dt/G.l.h;const h=G.h,l=G.l;G.dark=dark(h);G.vf=(1+.3*G.dark)*(l.rain?.86:1);
 // eventos
 if(!G.demo){
  const at=x=>G.ph<x&&h>=x;if(at(7.9)||at(13.6)||at(18.6)){weigh();toast('rush')}
  if(at(21))toast('night');if(l.party&&at(23))toast('party');if(l.match&&(at(17.2)||at(20.9)))toast('match');G.ph=h;
  if(G.tut===0&&G.time>1.2){G.tut=S.seen.t1&&G.i?2:1;if(G.tut===1)toast('t1',99)}
  if(G.tut===2&&!S.seen.globo&&$('toast').hidden&&G.nodes.some(n=>n.wait&&n.pw>4))toast('t2',99);
  if(G.toastT>0&&(G.toastT-=dt)<=0)$('toast').hidden=true}
 // vehículos novos
 const lam=l.rate*curve(h);
 if(G.sch)while(G.si<G.sch.length&&G.sch[G.si].h<=h){const e=G.sch[G.si++];if(event(e))continue;if(e.p)newPed(e.sd);else{const L=G.lanes[e.L];if(EM[e.k])warn(e,L);else if(L.q.length<9)L.q.push(e)}}
 for(const L of G.lanes)if(!L.a){if(!G.sch){L.next-=dt*lam*L.w;if(L.next<=0){L.next+=-Math.log(1-R()*.93);if(L.q.length<6)L.q.push({})}}
  if(L.q.length){const q=L.cars[L.cars.length-1];if(!q||q.s-q.len>16){const e=L.q.shift();spawn(L,e.k,e.sd)}}L.back=L.q.length}
 while(G.ambs.length&&h>=G.ambs[0].h){const e=G.ambs.shift();if(!event(e)){const b=G.lanes.filter(L=>!L.a);warn({k:e.k},b[e.x*b.length|0])}}
 for(const w of G.pre)if((w.t-=dt)<=0)w.L.q.unshift(w.e);G.pre=G.pre.filter(w=>w.t>0);
 // peóns novos
 if(!G.sch){G.pq+=pedRate(l,h)*dt;while(G.pq>1){G.pq--;newPed()}}
 // cruces
 for(const n of G.nodes){n.since+=dt;
  if(n.tr===1&&(n.tt-=dt)<=0){n.tr=2;n.tt=.2}
  else if(n.tr===2&&(n.tt-=dt)<=0){const w=n.ph[n.next].walk;if(!n.ac.some((k,a)=>k&&!w[a])&&(n.tt<-4||!n.box.some(c=>!c.dead))){n.phase=n.next;n.tr=0;n.since=0}}
  if(n.crash){n.crash.t+=dt;if(n.crash.crane&&(n.crash.crane-=dt)<=0){n.box=n.box.filter(c=>!c.dead);n.crash=null;puff(n.x,n.y,10);if(G.toastK==='t3')$('toast').hidden=true}else if(R()<dt*7)G.fx.push({k:'smk',x:n.x+R()*8-4,y:n.y-3,vx:4+R()*4,vy:-10-R()*6,t:0,l:1.3})}}
 // vehículos
 let bad=0;
 for(const L of G.lanes){let prev=null;for(let i=0;i<L.cars.length;i++){const c=L.cars[i];let gap=1e9;if(prev)gap=prev.s-prev.len-3-c.s;
   else if(L.b){const D=L.len-c.s;if(D<34&&!c.run){if(!canGo(c,L.b,L,D))gap=D-1.5;else c.blk=0}
    // impaciencia: sáltase o vermello
    if(!c.run&&D<4&&c.w>22+c.pa&&c.k!=='bus'&&!EM[c.k]&&!L.b.crash&&!L.b.crossing){c.run=1;if(L.mv.includes(L.d))c.e=L.d;sfx('horn')}}
   gap=Math.min(gap,pedNear(c));if(L.a&&c.s<c.len+8)gap=Math.min(gap,carsNear(c,L.a));
   moveCar(c,dt,gap);
   if(c.n&&c.s-c.len>0){c.n.box.splice(c.n.box.indexOf(c),1);c.n=null}
   place(c);prev=c;bad+=mood(c,dt)}
  const f=L.cars[0];if(f){if(L.b){if(f.s>=L.len-.7&&((f.run&&!L.b.box.some(o=>o.p.box&&o.p.L===L&&o.s-o.len<2))||canGo(f,L.b,L,0))){if(f.n){f.n.box.splice(f.n.box.indexOf(f),1)}L.cars.shift();f.ppp=f.pp;f.pp=L;f.p=L.paths[f.e];f.s-=L.len;f.n=L.b;f.jam=0;L.b.box.push(f)}}
   else if(f.s-f.len>L.len-20||off(f)){L.cars.shift();leave(f)}}
  bad+=L.back*.12}
 for(const n of G.nodes){for(const c of[...n.box]){if(!c.p.box||c.dead)continue;const X=c.p.X;let gap=1e9;const q=X.cars[X.cars.length-1];if(q)gap=c.p.len-c.s+q.s-q.len-3;
   gap=Math.min(gap,pedNear(c));if(c.jam>1.4)c.gh=1;gap=Math.min(gap,carsNear(c,n));moveCar(c,dt,gap);c.jam=c.v<3?c.jam+dt:0;
   if(c.s>=c.p.len){c.s-=c.p.len;c.ppp=c.pp;c.pp=c.p;c.p=X;c.run=c.gh=0;X.cars.push(c);route(c,X)}place(c);bad+=mood(c,dt)*.5}
  if(!n.crash)for(const c of n.box)if(c.run&&c.p.box){const o=n.box.find(o=>o!==c&&o.p.box&&o.p.d!==c.p.d&&Math.hypot(o.x-c.x,o.y-c.y)<8);if(o){crash(n,c,o);break}}}
 // persecucións
 for(const C of G.chs){if((C.t-=dt)>0)continue;C.s+=74*dt;const L=C.d%2?W+30:H-TOP+30;C.m.forEach((m,i)=>{if(m.x===undefined&&C.s+m.o<0)return;[m.x,m.y]=chPos(C,C.s+m.o);if(m.gone||C.hit)return;
   for(const n of chNodes(C))if(!n.crash){const o=n.box.find(o=>o.p.box&&!o.dead&&(o.p.d%2!==C.d%2||o.p.e!==o.p.d)&&Math.hypot(o.x-m.x,o.y-m.y)<8);if(o){crash(n,o);C.hit=1;m.gone=1;G.emBad++;break}}});
  if(C.s-32>L){C.end=1;if(!C.hit){G.emOk++;G.score+=100;G.chaos=Math.max(0,G.chaos-10);sfx('ok');toast('chok',2.4)}}}
 G.chs=G.chs.filter(C=>!C.end);
 // peóns: cruzan soas cando a súa rúa está en vermello e ninguén vai recto por ela
 for(const n of G.nodes){n.crossing=0;n.wait=0;n.pw=0;n.aw.fill(0);n.ac.fill(0)}
 for(const p of G.peds){const n=p.n;
  if(p.st===0||p.st===3){const m=Math.hypot(p.tx-p.x,p.ty-p.y),v=p.v*dt;if(m<=v){p.x=p.tx;p.y=p.ty;if(p.st===3)p.gone=1;else p.st=1}else{p.x+=(p.tx-p.x)/m*v;p.y+=(p.ty-p.y)/m*v;p.f+=dt*8}}
  else if(p.st===1){p.w+=dt;if(!n.crash&&((n.tr===0&&n.ph[n.phase].walk[p.arm])||(p.w>30+p.pa&&!n.box.length))){p.st=2;p.tx=n.x+p.c2[0]*(n.bw+4)+p.jx;p.ty=n.y+p.c2[1]*(n.bh+4)+p.jy}
   else{n.wait++;n.aw[p.arm]++;n.pw=Math.max(n.pw,p.w);if(p.w>17)bad+=.16*(p.w>25?1.6:1)}}
  if(p.st===2){n.crossing++;n.ac[p.arm]++;const m=Math.hypot(p.tx-p.x,p.ty-p.y),v=p.v*((p.arm%2?n.bh:n.bw)>12?1.75:1.35)*dt;if(m<=v){p.x=p.tx;p.y=p.ty;p.st=3;G.pout++;G.score+=5;pop(p.x,p.y-10,'+5');const s=p.c2;if(p.arm%2){p.tx=Math.round(n.x+s[0]*(n.bw+4));p.ty=n.y+s[1]*(n.bh+24+R()*18)}else{p.tx=Math.round(n.x+s[0]*(n.bw+24+R()*18));p.ty=n.y+s[1]*(n.bh+4)}}
   else{p.x+=(p.tx-p.x)/m*v;p.y+=(p.ty-p.y)/m*v;p.f+=dt*10}}}
 G.peds=G.peds.filter(p=>!p.gone);
 // caos
 if(G.demo)G.chaos=0;else{G.chaos=Math.max(0,Math.min(100,G.chaos+dt*(bad*1.15-1.5)));G.maxChaos=Math.max(G.maxChaos,G.chaos);if(G.chaos>=100)end(false);else if(h>=G.t1)end(true)}
 if(G.l.rain){while(G.drops.length<70)G.drops.push([R()*W,R()*H,R()]);for(const d of G.drops){d[0]-=60*dt;d[1]+=230*dt;d[2]+=dt;if(d[1]>H||d[0]<0){d[0]=R()*W*1.3;d[1]=R()*H-20}}}
 for(const f of G.fx){f.t+=dt;f.x+=(f.vx||0)*dt;f.y+=(f.vy||0)*dt}G.fx=G.fx.filter(f=>f.t<f.l);G.shake=Math.max(0,G.shake-dt*2.2)}
const off=f=>f.p.d%2?(f.x<-14||f.x>W+14):(f.y>H+14||f.y<TOP-18);
function leave(c){G.out++;let s=c.k==='bus'?30:EM[c.k]?60:10;if(!c.stops)G.wave++;if(EM[c.k]){if(c.em>0){G.emOk++;G.chaos=Math.max(0,G.chaos-10);sfx('ok')}else s=10}else if(!c.stops)s*=2;G.score+=s;pop(Math.max(10,Math.min(W-14,c.x)),Math.max(TOP+8,Math.min(H-8,c.y)),'+'+s,!c.stops)}
function mood(c,dt){c.m=c.w>14?2:c.w>8?1:0;if(EM[c.k])return c.w>3?.7:0;if(c.m===2&&R()<dt*.05)sfx('horn');return c.m===2?.36*(c.k==='bus'?2:1):c.m?.1:0}
const pop=(x,y,s,g)=>G.fx.push({k:'txt',x,y,s,c:g?'#8dff9e':'#fff3d6',vy:-9,t:0,l:.9});
const puff=(x,y,n)=>{for(let i=0;i<n;i++)G.fx.push({k:'smk',x,y,vx:R()*50-25,vy:R()*50-32,t:0,l:.5+R()*.5})};
function newPed(sd){const R=sd===undefined?Math.random:mul(sd),pick=a=>a[Math.floor(R()*a.length)];const n=pick(G.nodes),arm=pick([0,1,2,3].filter(a=>n.arms[a])),s=R()<.5?1:-1;let c1,c2;
 if(arm%2){const x=arm===1?1:-1;c1=[x,s];c2=[x,-s]}else{const y=arm===0?-1:1;c1=[s,y];c2=[-s,y]}
 const jx=R()*5-2.5,jy=R()*5-2.5,far=24+R()*20;
 const p={pa:R()*8,n,arm,c1,c2,jx,jy,sp:pick(PSP),v:13+R()*5,f:R()*4,w:0,st:0,tx:n.x+c1[0]*(n.bw+4)+jx,ty:n.y+c1[1]*(n.bh+4)+jy};
 if(arm%2){p.x=n.x+c1[0]*(n.bw+4);p.y=n.y+c1[1]*(n.bh+far)}else{p.x=n.x+c1[0]*(n.bw+far);p.y=n.y+c1[1]*(n.bh+4)}G.peds.push(p)}
const globo=n=>{const w=(n.wait||n.crossing)>9?29:21;return{x:Math.min(W-w-2,n.x+n.bw+5),y:Math.max(TOP+2,n.y-n.bh-38),w,h:17}};
function think(n){ // xogador automático: devolve [urxencia, fase]
 let b=curP(n),m=-1;const v=n.ph.map((f,i)=>queue(n,i)+pedV(n,i)*.7+(n.pw>12&&pedV(n,i)?3:0));for(const C of G.chs)if(!C.hit&&chNodes(C).includes(n)){const q=n.ph.findIndex(f=>![...f.set].some(L=>L.d%2!==C.d%2||L.key==='L'));if(q>=0)v[q]+=40}
 v.forEach((x,i)=>{if(x>m){m=x;b=i}});return[m-v[curP(n)]*1,b,m]}
function bot(){for(const n of G.nodes){if(n.crash){if(!n.crash.crane)n.crash.crane=3;continue}if(n.broken){fixN(n);continue}if(n.tr)continue;const[u,b]=think(n);if(b!==n.phase&&(u>12||(n.since>3&&u>.8)))setPhase(n,b)}}

