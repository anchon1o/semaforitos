/* percorrido dunha urxencia ata saír do mapa: lista de [tramo, dende] */
function segsOf(c){const o=[],pl=c.plan?[...c.plan]:[];let p=c.p,s=c.s;if(p.box){o.push([p,s]);p=p.X;s=0}else{o.push([p,s]);if(!p.b)return o;p=p.paths[c.e];o.push([p,0]);p=p.X}
 for(let i=0;i<9;i++){o.push([p,0]);if(!p.b||!pl.length)break;const q=p.paths[pl.shift()];if(!q)break;o.push([q,0]);p=q.X}return o}
const chev=(x,y,dx,dy,c)=>{const v=Math.abs(dy)>Math.abs(dx),sx=Math.sign(dx),sy=Math.sign(dy);for(let j=0;j<3;j++)v?rc(sn(x-j),sn(y-sy*j),1+2*j,1,c):rc(sn(x-sx*j),sn(y-j),1,1+2*j,c)};
function brackets(n,ok,k0){const e=ok?0:Math.round(Math.abs(Math.sin(G.time*7))*3),k=ok?'#52ea74':k0,qx=n.bw+9+e,qy=n.bh+9+e;for(const a of[-1,1])for(const b of[-1,1]){const X=n.x+a*qx,Y=n.y+b*qy;rc(a<0?X-1:X-9,Y-1,11,4,P.ink);rc(a<0?X-1:X-2,b<0?Y-1:Y-9,4,11,P.ink);rc(a<0?X:X-8,b<0?Y:Y,9,2,k);rc(a<0?X:X-1,b<0?Y:Y-7,2,9,k)}}
function route2(c){const S=segsOf(c);let u=8+(G.time*26)%9;for(const[p,s0]of S){const L=p.len-s0;while(u<L){const a=at(p,s0+u),b=at(p,Math.max(0,s0+u-2));if(a[0]>-4&&a[0]<W+4&&a[1]>TOP&&a[1]<H+4)chev(a[0],a[1],a[0]-b[0],a[1]-b[1],'#5cc8ff');u+=9}u-=L}
 const nx=S.find(([p])=>!p.box&&p.b);if(nx){const L=nx[0],n=L.b;L.need=G.time;brackets(n,!n.crash&&!n.tr&&n.ph[n.phase].set.has(L),'#5cc8ff')}}
function route3(C){const len=(C.d%2?W:H-TOP)+20,s=Math.max(0,C.s);for(let u=s+8+(G.time*40)%9;u<len;u+=9){const[x,y]=chPos(C,u);chev(x,y,DX[C.d],DY[C.d],'#ff5a55')}
 const v=chNodes(C).map(n=>[C.d===1?n.x+10:C.d===3?W+10-n.x:C.d===2?n.y-TOP+10:H+10-n.y,n]).filter(a=>a[0]>C.s-10).sort((a,b)=>a[0]-b[0]);for(const[,n]of v.slice(0,C.t>0?9:2))brackets(n,!n.crash&&clearFor(n,C.d),'#ff5a55')}
/* distintivo dunha urxencia: icona + segundos */
function badge(k,x,y,sec){const w=sec===undefined?13:sec>9?23:19,red=sec!==undefined&&sec<5,bl=Math.floor(G.time*(red?8:4))%2,bg=sec===0?'#9a94a8':red&&bl?'#ffb3ad':bl?'#ffffff':'#cfeeff';x=sn(Math.max(2,Math.min(W-w-2,x-w/2)));y=sn(Math.max(TOP+2,Math.min(H-16,y)));
 rc(x-1,y,w+2,13,P.ink);rc(x,y-1,w,15,P.ink);rc(x,y,w,13,bg);
 if(k==='amb'){rc(x+5,y+2,3,9,'#e5484d');rc(x+2,y+5,9,3,'#e5484d')}
 else if(k==='fire'){rc(x+5,y+1,2,2,'#f0662a');rc(x+4,y+3,4,3,'#f0662a');rc(x+3,y+5,7,5,'#f0662a');rc(x+4,y+10,5,1,'#f0662a');rc(x+5,y+7,3,4,'#ffd84a')}
 else if(k==='thief'){rc(x+1,y+4,11,4,P.ink);rc(x+2,y+3,9,6,P.ink);rc(x+3,y+5,2,2,'#fff');rc(x+8,y+5,2,2,'#fff')}
 else{rc(x+2,y+2,9,5,'#2f5fb8');rc(x+3,y+7,7,2,'#2f5fb8');rc(x+4,y+9,5,1,'#2f5fb8');rc(x+5,y+10,3,1,'#2f5fb8');rc(x+6,y+3,1,5,'#ffd84a');rc(x+4,y+4,5,2,'#ffd84a')}
 if(sec!==undefined)num2(sec,x+13,y+4)}
/* SEMÁFOROS: caixa negra con bordo claro e tres luces. st 0 vermello, 1 ámbar, 2 verde, -1 apagado */
const LUZ=[['#ff4b45','#5a2230'],['#ffc531','#574620'],['#46f07a','#1c4a36']];
const cxs={};
function caixa(x,y,hz,st,blue){const id=hz+'|'+st+'|'+!!blue;let c=cxs[id];if(!c){let g;[c,g]=mk(24,24);cxs[id]=c;pintaCaixa((a,b,w,h,k)=>{g.fillStyle=k;g.fillRect(a,b,w,h)},g,4,4,hz,st,blue)}ctx.drawImage(c,Math.round(x)-4,Math.round(y)-4)}
function pintaCaixa(rc,ctx,x,y,hz,st,blue){const w=hz?14:8,h=hz?8:14;rc(x-1,y,w+2,h,P.ink);rc(x,y-1,w,h+2,P.ink);rc(x,y,w,h,blue?'#5cc8ff':'#e9e3d2');rc(x+1,y+1,w-2,h-2,'#1b1726');
 for(let i=0;i<3;i++){const X=hz?x+1+i*4:x+2,Y=hz?y+2:y+1+i*4;rc(X,Y,4,4,LUZ[i][i===st?0:1])}
 if(st>=0){const X=hz?x+1+st*4:x+2,Y=hz?y+2:y+1+st*4;ctx.globalAlpha=.3;rc(X-2,Y-1,8,6,LUZ[st][0]);rc(X-1,Y-2,6,8,LUZ[st][0]);ctx.globalAlpha=1;rc(X,Y,4,4,LUZ[st][0]);rc(X,Y,2,1,'#ffffff')}}
const ACE='#9aa1b8',ACE2='#5d6378';
/* sombras dos semáforos: van no chan, antes dos coches */
function sombras(n){n.inL.forEach((I,d)=>{if(I.length<2)return;const L=I[0],M=I[I.length-1];d%2?rc(L.x1-DX[d]*4+3,Math.min(L.y1,M.y1)-1,3,Math.abs(M.y1-L.y1)+14,'#1d1a3040'):rc(Math.min(L.x1,M.x1)-1,L.y1-DY[d]*4+5,Math.abs(M.x1-L.x1)+14,3,'#1d1a3040')})}
function semaforos(n){const f=n.ph[n.phase],bl=Math.floor(G.time*3)%2;n.inL.forEach((I,d)=>{if(!I.length)return;
  const st=L=>{const o=f.set.has(L);return n.crash?0:n.broken?(bl?1:-1):o&&n.tr===0?2:o&&n.tr===1?1:0},bu=L=>L.need>G.time-.1&&st(L)<2&&Math.floor(G.time*6)%2,L=I[0],M=I[I.length-1];
  if(I.length===1){ // poste na beirarrúa, á dereita de quen chega
   const x=d===0?n.x+n.bw+3:d===2?n.x-n.bw-11:d===1?L.x1-7:L.x1-1,y=d===0?L.y1-4:d===2?L.y1-15:d===1?n.y+n.bh-5:n.y-n.bh-25,p=d===1?3:7;
   rc(x+3,y+14,3,p+1,P.ink);rc(x+3,y+14,2,p,ACE);rc(x+2,y+14+p,5,2,P.ink);caixa(x,y,0,st(L),bu(L));return}
  if(d%2){const xa=L.x1-DX[d]*4,e=d===1?n.y+n.bh+5:n.y-n.bh-5,a=Math.min(e,L.y1),b=Math.max(e,L.y1);rc(xa-2,a-1,4,b-a+2,P.ink);rc(xa-1,a,2,b-a,ACE);const py=d===1?e:e-3;rc(xa-3,py,6,5,P.ink);rc(xa-2,py+1,4,3,ACE2);for(const q of I)caixa(xa-7,q.y1-4,1,st(q),bu(q))}
  else{const yt=d===0?L.y1-3:L.y1-11,e=d===0?n.x+n.bw+5:n.x-n.bw-5,a=Math.min(e,L.x1),b=Math.max(e,L.x1);rc(e-2,yt-1,4,20,P.ink);rc(e-1,yt,2,18,ACE);rc(e-3,yt+18,6,3,P.ink);rc(e-2,yt+18,4,2,ACE2);rc(a-1,yt-1,b-a+2,4,P.ink);rc(a,yt,b-a,2,ACE);for(const q of I)caixa(q.x1-4,yt,0,st(q),bu(q))}})
 // semáforo de peóns: un en cada paso
 for(let a=0;a<4;a++)if(n.arms[a]){const on=!n.tr&&!n.crash&&!n.broken&&f.walk[a],x=Math.round(a%2?(a===1?n.x+n.bw+9:n.x-n.bw-14):n.x-n.bw-7),y=Math.round(a%2?n.y-n.bh-13:a===0?n.y-n.bh-21:n.y+n.bh+3);
  rc(x+2,y+8,1,5,P.ink);rc(x,y,5,9,P.ink);rc(x+1,y+1,3,3,on?'#5a2230':'#ff4b45');rc(x+1,y+5,3,3,on?'#46f07a':'#1c4a36')}}
function draw(){if(!G)return;const n0=G.dark||0;ctx.setTransform(K,0,0,K,0,0);ctx.imageSmoothingEnabled=false;
 if(G.shake>0){const s=G.shake*G.shake*3;ctx.translate(sn(Math.sin(G.time*47)*s),sn(Math.sin(G.time*39+1)*s))}
 ctx.drawImage(bg,0,0);
 for(const n of G.nodes){const p=n.ph[curP(n)];if(!n.crash){ctx.globalAlpha=n.tr?.3+.25*Math.sin(G.time*14):.42;ctx.drawImage(n.tr?p.ca:p.cv,n.x-n.bw-8,n.y-n.bh-8);ctx.globalAlpha=1}
  sombras(n)}
 const cars=[];for(const L of G.lanes)for(const c of L.cars)cars.push(c);for(const n of G.nodes)for(const c of n.box)if(c.p.box)cars.push(c);
 for(const c of cars)if(c.em>0)route2(c);for(const C of G.chs)if(!C.hit)route3(C);
 // vehículos
 const ai=c=>c.ai=((Math.round(Math.atan2(c.dx,-c.dy)/(Math.PI*2)*ANG)%ANG)+ANG)%ANG;
 for(const c of cars)ctx.drawImage(c.sp[ai(c)][1],sn(c.x-14+1.5),sn(c.y-14+2));
 for(const p of G.peds)rc(sn(p.x-2),sn(p.y-1),6,2,'#1d1a3055');
 const bk=Math.floor(G.time*3.2)%2;
 for(const c of cars){const cr=c.dead&&c.n&&c.n.crash,up=cr&&cr.crane&&cr.crane<1.2?(1.2-cr.crane)*16:0;ctx.drawImage(c.sp[c.ai][0],sn(c.x-14),sn(c.y-14-up));
  if(EM[c.k]){const b=Math.floor(G.time*6)%2;rc(sn(c.x-c.dy*2-1),sn(c.y+c.dx*2-1),2,2,b?'#4aa8ff':'#ff4a4a');rc(sn(c.x+c.dy*2-1),sn(c.y-c.dx*2-1),2,2,b?'#ff4a4a':'#4aa8ff')}
  // intermitentes: anuncian o xiro
  if(bk&&!c.dead){const d=c.p.d,e=c.p.box?c.p.e:c.p.b&&c.p.len-c.s<70?c.e:d,q=(e-d+4)%4;if(q===1||q===3){const s=q===1?3.5:-3.5;for(const[x,y]of[[c.fx-c.dx,c.fy-c.dy],[c.bx+c.dx,c.by+c.dy]])rc(sn(x-c.dy*s-1),sn(y+c.dx*s-1),2,2,'#ffb020')}}}
 for(const C of G.chs)C.m.forEach((m,i)=>{if(m.x===undefined||m.gone)return;const sp=i?MOTO.cop:MOTO.thief,a=C.d*8,w=Math.sin(G.time*9+i)*1.2,x=m.x+(C.d%2?0:w),y=m.y+(C.d%2?w:0);ctx.drawImage(sp[a][1],sn(x-13),sn(y-12));ctx.drawImage(sp[a][0],sn(x-14),sn(y-14));if(i){const b=Math.floor(G.time*8)%2;rc(sn(x-1),sn(y-1),2,2,b?'#4aa8ff':'#ff4a4a')}});
 const ps=[...G.peds].sort((a,b)=>a.y-b.y);for(const p of ps){const f=p.st===1?1:Math.floor(p.f)%4;ctx.drawImage(p.sp[f],sn(p.x-4),sn(p.y-11))}
 // noite
 const dusk=G.h>18.8&&G.h<21.6?1-Math.abs(G.h-20.2)/1.4:0;if(dusk>0)rc(0,0,W,H,`rgba(255,120,60,${.17*dusk})`);if(G.l.rain)rc(0,0,W,H,'rgba(60,80,120,.18)');
 if(n0>0){lg.globalCompositeOperation='source-over';lg.clearRect(0,0,W,H);lg.fillStyle=`rgba(20,20,66,${.66*n0})`;lg.fillRect(0,0,W,H);lg.globalCompositeOperation='destination-out';
  for(const[x,y]of lamps)lg.drawImage(GL,x-17,y-17);
  for(const c of cars)for(let k=0;k<3;k++)lg.drawImage(GS,Math.round(c.fx+c.dx*(4+k*7)-9),Math.round(c.fy+c.dy*(4+k*7)-9));
  for(const n of G.nodes){lg.drawImage(GL,n.x-n.bw-12,n.y-n.bh-12,n.bw*2+24,n.bh*2+24);for(const I of n.inL)for(const L of I)lg.drawImage(GS,Math.round(L.x1+DX[L.d]*5-9),Math.round(L.y1+DY[L.d]*5-9))}
  ctx.drawImage(light,0,0);
  for(const w of lit)if(G.h>w[6]&&G.h<w[5])rc(w[0],w[1],w[2],w[3],w[4]);
  for(const[x,y]of lamps)rc(x-1,y-10,3,2,'#fff2b0');
  if(n0>.4)for(const c of cars){const px=c.dy*2.5,py=-c.dx*2.5;rc(sn(c.fx-c.dx+px-.5),sn(c.fy-c.dy+py-.5),1,1,'#fffbe0');rc(sn(c.fx-c.dx-px-.5),sn(c.fy-c.dy-py-.5),1,1,'#fffbe0');const k=c.v<6?'#ff4a3d':'#c23a3a';rc(sn(c.bx+c.dx+px-.5),sn(c.by+c.dy+py-.5),1,1,k);rc(sn(c.bx+c.dx-px-.5),sn(c.by+c.dy-py-.5),1,1,k)}}
 if(G.l.rain)for(const d of G.drops)rc(Math.round(d[0]),Math.round(d[1]),1,4,'#cfe4ff88');
 for(const n of G.nodes)semaforos(n);
 // globos e avisos
 for(const n of G.nodes){
  if(n.wait||n.crossing){const q=globo(n),x=q.x,w=q.w,go=!n.wait||(n.tr&&pedV(n,n.next)>0),y=q.y+(!go&&n.pw>17?Math.round(Math.sin(G.time*12)):0),k=go?'#52ea74':n.pw>17?'#ff5a55':n.pw>9?'#ffc93c':'#fff3d6',c=n.wait||n.crossing;
   rc(x-1,y,w+2,17,P.ink);rc(x,y-1,w,19,P.ink);rc(x,y,w,17,k);rc(x,y+15,w,2,'#0000002e');rc(x+1,y,w-2,1,'#ffffff80');rc(x+2,y+17,4,3,P.ink);rc(x+3,y+16,2,3,k);
   const f=go?Math.floor(G.time*7)%2:0;rc(x+5,y+2,3,3,P.ink);rc(x+3,y+6,7,1,P.ink);rc(x+5,y+5,3,5,P.ink);if(f){rc(x+5,y+10,3,4,P.ink)}else{rc(x+4,y+10,2,4,P.ink);rc(x+7,y+10,2,4,P.ink)}
   ctx.save();ctx.translate(x+13,y+3);ctx.scale(2,2);num2(c,0,0);ctx.restore()}
  if(n.crash){const x=n.x-6,y=n.y-26+Math.round(Math.sin(G.time*8)*1.5);if(!n.crash.crane){rc(x,y,12,12,P.ink);rc(x+1,y+1,10,10,'#ff5a55');rc(x+5,y+2,2,5,'#fff');rc(x+5,y+8,2,2,'#fff')}else{rc(n.x-11,n.y-24,22,5,P.ink);rc(n.x-10,n.y-23,20*(1-n.crash.crane/2.6),3,'#ffc93c')}}
  if(n.broken){const x=n.x-8,y=n.y-9+(n.hit>0?2:0),b=Math.floor(G.time*4)%2;rc(x-1,y,19,17,P.ink);rc(x,y-1,17,19,P.ink);rc(x,y,17,17,b?'#ffc93c':'#ff9f3c');
   rc(x+3,y+2,3,2,P.ink);rc(x+8,y+2,3,2,P.ink);rc(x+3,y+4,8,3,P.ink);rc(x+6,y+7,3,5,P.ink);for(let i=0;i<5;i++)rc(x+1+i*3,y+13,2,3,i<5-n.broken?'#2f9a4a':'#7a4a1c')}}
 // humor; en violeta, condutores temerarios
 for(const c of cars)if((c.m||c.lou)&&!c.dead){const x=sn(c.x+2),y=sn(c.y-15),k=c.lou?'#b45cff':c.m===2?'#ff5a55':'#ffc93c';rc(x,y,7,8,P.ink);rc(x+1,y+1,5,6,k);if(c.lou||c.m===2){rc(x+3,y+2,1,3,'#fff');rc(x+3,y+6,1,1,'#fff')}else{rc(x+2,y+4,1,1,P.ink);rc(x+4,y+4,1,1,P.ink)}}
 for(const c of cars)if(EM[c.k])badge(c.k,c.x,c.y-24,Math.ceil(c.em));
 const edge=(d,x0,y0,k,sec,col)=>{const q=9,x=d===1?q:d===3?W-q:x0,y=d===2?TOP+q:d===0?H-q-14:y0,u=Math.floor(G.time*5)%3;chev(x+DX[d]*(13+u*3),y+DY[d]*(13+u*3),DX[d],DY[d],col);badge(k,x,y-7,sec)};
 for(const w of G.pre)edge(w.L.d,w.L.x0,w.L.y0,w.e.k,undefined,'#5cc8ff');
 for(const C of G.chs){if(C.t>0)edge(C.d,C.q,C.q,'thief',Math.ceil(C.t),'#ff5a55');else if(!C.hit&&C.m[0].x!==undefined)badge('thief',C.m[0].x,C.m[0].y-24)}
 for(const f of G.fx){const u=f.t/f.l;if(f.k==='txt')num(f.s,sn(f.x),sn(f.y),f.c);else{const s=u<.3?3:u<.7?4:2;ctx.globalAlpha=1-u*.6;rc(sn(f.x-s/2),sn(f.y-s/2),s,s,u<.35?'#fff3d6':'#b9b2b8');ctx.globalAlpha=1}}}
