/* ===== CIDADE =====
 Cada nivel define as rúas por número de carrís: V=[[carrís cara ao norte, cara ao sur],…] e H=[[leste, oeste],…]
 cut=['N0','E1',…] brazos que non existen (cruces en T) · mx=1: carrís que mesturan xiro á esquerda con recto (cada rúa vai pola súa quenda)
 Dende o bordo do cruce cara a fóra: 1-7 paso de peóns, 8-16 frecha branca pintada, 17 liña de detención; os semáforos son paneis na beirarrúa, nunca sobre a calzada */
let W=188,H=320,K=2,TOP=24,G=null,bg,lit=[],lamps=[],light,lg;
const cv=$('cv'),ctx=cv.getContext('2d');
const STOP=17;
function sizeWorld(l,fix){const d=Math.min(window.devicePixelRatio||1,3),w=innerWidth*d,h=innerHeight*d,z=l.z||188;let s;cv.style.top=fix?'calc(50% + 24px)':'50%';
 if(fix){W=z;H=Math.round(z*1.42);TOP=0;s=Math.min(w/W,(h-48*d)/H)}
 else{s=Math.min(w/z,(h-48*d)/(z*1.3));W=Math.ceil(w/s);H=Math.ceil(h/s);TOP=Math.ceil(48*d/s)}
 K=Math.max(1,Math.ceil(s-.05));cv.width=W*K;cv.height=H*K;cv.style.width=W*s/d+'px';cv.style.height=H*s/d+'px';cv.style.imageRendering=K-s>.05?'auto':'pixelated'}
function fit(){const s=Math.min(innerWidth/parseFloat(cv.style.width),(innerHeight-(G&&G.daily?48:0))/parseFloat(cv.style.height));cv.style.transform='translate(-50%,-50%)'+(s<.98||s>1.02?` scale(${s})`:'')}

/* frechas de carril: 7×7, mirando ao norte; S recto, R dereita, L esquerda */
const GLY={S:'...#... ..###.. .#####. ...#... ...#... ...#... ...#...',R:'....#.. ....##. .######  .#..##. .#..#.. .#..... .#.....',L:'..#.... .##.... ######. .##..#. ..#..#. .....#. .....#.',
 SR:'..#.... .###... ..#..#. ..##### ..#..#. ..#.... ..#....',LS:'....#.. ...###. .#..#.. #####.. .#..#.. ....#.. ....#..',LR:'....... .#...#. ####### .#.#.#. ...#... ...#... ...#...',LSR:'...#... ..###.. .#.#.#. ####### .#.#.#. ...#... ...#...'};
const gc={};function gly(key,col,d){const id=key+col+d;if(gc[id])return gc[id];const[c,g]=mk(7,7),m=GLY[key].split(/ +/);g.fillStyle=col;for(let y=0;y<7;y++)for(let x=0;x<7;x++)if(m[y][x]==='#'){let a=x,b=y;for(let i=0;i<d;i++)[a,b]=[6-b,a];g.fillRect(a,b,1,1)}return gc[id]=c}
const keyOf=(mv,d)=>['L','S','R'].filter(k=>mv.includes((d+{L:3,S:0,R:1}[k])%4)).join('');

function lanesMv(n,L,S,R_,conf,mx,d){const l=(d+3)%4,s=d,r=(d+1)%4,o=[];
 if(n===1){if(mx||!conf)return[[...(L?[l]:[]),...(S?[s]:[]),...(R_?[r]:[])]];return[S||R_?[...(S?[s]:[]),...(R_?[r]:[])]:[l]]}
 const inn=!S?(L?[l]:[r]):L?(conf&&!mx?[l]:[l,s]):[s],out=!S?(R_?[r]:[l]):[s,...(R_?[r]:[])];
 if(n===2)return[inn,out];o.push(L&&S?[l]:inn);for(let i=0;i<n-2;i++)o.push(S?[s]:R_?[r]:[l]);o.push(out);return o}

function buildCity(l,sd){seed=sd*7919+13;const V=l.V,Hh=l.H,c=V.length,r=Hh.length,cut=l.cut||[];
 const spread=(ws,a,b)=>{const g=(b-a-ws.reduce((x,y)=>x+y,0))/ws.length,o=[];let p=a+g/2;for(const w of ws){o.push(Math.round(p+w/2));p+=w+g}return o};
 const xs=spread(V.map(a=>(a[0]+a[1])*10),0,W),ys=spread(Hh.map(a=>(a[0]+a[1])*10),TOP,H);
 const nodes=[],lanes=[],OFF=46;
 ys.forEach((y,j)=>xs.forEach((x,i)=>{const v=V[i],h=Hh[j];nodes.push({x,y,i,j,bw:(v[0]+v[1])*5,bh:(h[0]+h[1])*5,dx:x+(v[1]-v[0])*5,dy:y+(h[1]-h[0])*5,cnt:[v[0],h[0],v[1],h[1]],
  arms:[!(j===0&&cut.includes('N'+i)),!(i===c-1&&cut.includes('E'+j)),!(j===r-1&&cut.includes('S'+i)),!(i===0&&cut.includes('W'+j))],
  phase:0,next:0,tr:0,tt:0,since:0,box:[],inL:[[],[],[],[]],outL:[[],[],[],[]],crossing:0,wait:0,aw:[0,0,0,0],ac:[0,0,0,0],crash:null})}));
 const nat=(i,j)=>i<0||j<0||i>=c||j>=r?null:nodes[j*c+i];
 const lx=(n,d,k)=>d===0?n.dx+5+10*k:n.dx-5-10*k,ly=(n,d,k)=>d===1?n.dy+5+10*k:n.dy-5-10*k;
 const add=(a,b,d,k)=>{const n=a||b;let x0,y0,x1,y1;if(d%2){y0=y1=ly(n,d,k);x0=a?a.x+DX[d]*(a.bw+STOP):d===1?-OFF:W+OFF;x1=b?b.x-DX[d]*(b.bw+STOP):d===1?W+OFF:-OFF}
  else{x0=x1=lx(n,d,k);y0=a?a.y+DY[d]*(a.bh+STOP):d===0?H+OFF:TOP-OFF;y1=b?b.y-DY[d]*(b.bh+STOP):d===2?H+OFF:TOP-OFF}
  const L={a,b,d,k,x0,y0,x1,y1,len:Math.abs(x1-x0)+Math.abs(y1-y0),cars:[],q:[],back:0,next:R()*4,w:1,mv:[],paths:{}};lanes.push(L);if(a)a.outL[d][k]=L;if(b)b.inL[d][k]=L};
 for(const n of nodes)for(let a=0;a<4;a++)if(n.arms[a]){const m=nat(n.i+DX[a],n.j+DY[a]),o=(a+2)%4;for(let k=0;k<n.cnt[a];k++)add(n,m,a,k);if(!m)for(let k=0;k<n.cnt[o];k++)add(null,n,o,k)}
 for(const n of nodes){
  const has=e=>n.outL[e].length>0,conf=d=>{const o=(d+2)%4;return n.inL[o].length>0&&(has(o)||has((o+1)%4))};n.ph=[];
  for(let d=0;d<4;d++){const I=n.inL[d];if(!I.length)continue;const mv=lanesMv(I.length,has((d+3)%4),has(d),has((d+1)%4),conf(d),l.mx,d);
   I.forEach((L,k)=>{L.mv=mv[k];L.cl=conf(d)&&L.mv.includes((d+3)%4);L.key=keyOf(L.mv,d);for(const e of L.mv){const O=n.outL[e],m=O.length,X=O[(e===(d+1)%4)?Math.max(0,m-I.length+k):Math.min(k,m-1)];L.paths[e]=mkPath(n,L,X,d,e)}})}
  // fases sen conflitos
  for(const ax of[0,1]){const A=[...n.inL[ax],...n.inL[ax+2]];if(!A.length)continue;
   if(A.some(L=>L.cl&&L.mv.length>1)){for(const d of[ax,ax+2])if(n.inL[d].length)n.ph.push({set:new Set(n.inL[d])})}
   else{const th=A.filter(L=>!L.cl),lf=A.filter(L=>L.cl);if(th.length)n.ph.push({set:new Set(th)});if(lf.length)n.ph.push({set:new Set(lf),left:1})}}
  if(n.ph.length<2)n.ph.push({set:new Set()});
  for(const f of n.ph){const S=[...f.set];f.walk=n.arms.map((on,a)=>on&&!f.left&&!S.some(L=>L.d===(a+2)%4||(L.d===a&&L.mv.includes(a))))}
  n.arms.forEach((on,a)=>{if(on&&!n.ph.some(f=>f.walk[a]))for(const f of n.ph)if(![...f.set].some(L=>L.d===(a+2)%4))f.walk[a]=true});
  n.phase=(n.i+n.j)%n.ph.length;for(const f of n.ph){f.cv=flow(n,f,'#fff3d6');f.ca=f.cv}}
 drawBG(xs,ys,nodes,l);return{nodes,lanes}}
function mkPath(n,L,X,d,e){const pt=[],A=[L.x1,L.y1],B=[X.x0,X.y0];if(e===d)for(let k=0;k<=24;k++)pt.push([A[0]+(B[0]-A[0])*k/24,A[1]+(B[1]-A[1])*k/24]);
 else{const C=d%2?[B[0],A[1]]:[A[0],B[1]],r=e===(d+1)%4,q=r?STOP-4:0,a=[A[0]+DX[d]*q,A[1]+DY[d]*q],b=[B[0]-DX[e]*q,B[1]-DY[e]*q];if(r)pt.push(A);
  for(let k=0;k<=22;k++){const u=k/22;pt.push([(1-u)*(1-u)*a[0]+2*u*(1-u)*C[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*u*(1-u)*C[1]+u*u*b[1]])}if(r)pt.push(B)}
 const ac=[0];for(let k=1;k<pt.length;k++)ac.push(ac[k-1]+Math.hypot(pt[k][0]-pt[k-1][0],pt[k][1]-pt[k-1][1]));return{box:1,pt,ac,len:ac[ac.length-1],n,d,e,L,X}}
/* debuxo dos movementos abertos nunha fase */
function flow(n,f,col){const hw=n.bw+8,hh=n.bh+8,[c,g]=mk(hw*2,hh*2);g.fillStyle=col;const o=(x,y)=>g.fillRect(Math.round(x-n.x+hw-.5),Math.round(y-n.y+hh-.5),1,1);
 for(const L of f.set)for(const e of L.mv){const p=L.paths[e];for(let s=10;s<p.len-10;s+=1){const[x,y]=at(p,s);if((s/2|0)%3<2)o(x,y)}const[x,y]=at(p,p.len-9);for(let k=0;k<4;k++)for(let j=-k;j<=k;j++)o(x-DX[e]*k+(e%2?0:j),y-DY[e]*k+(e%2?j:0))}return c}

function drawBG(xs,ys,nodes,l){let g;[bg,g]=mk(W,H);[light,lg]=mk(W,H);lit=[];lamps=[];const c=xs.length,rw=ys.length,cut=l.cut||[],nd=(i,j)=>nodes[j*c+i];
 const r=(x,y,w,h,k)=>{if(w>0&&h>0){g.fillStyle=k;g.fillRect(x,y,w,h)}};
 r(0,0,W,H,P.asf);for(let i=0;i<W*H/90;i++)r(ri(0,W),ri(0,H),ri(1,3),1,pk([P.asf2,P.asf3]));
 // liñas dos carrís, tramo a tramo
 const marks=(vert,ctr,a,b,np,nn)=>{if(b-a<4)return;const ln=(o,dash)=>{for(let p=a;p<b;p+=dash?8:b-a){const q=dash?Math.min(4,b-p):b-a;vert?r(ctr+o,p,1,q,P.line):r(p,ctr+o,q,1,P.line)}};
  if(np&&nn){ln(0);if(np+nn>2)ln(-2)}for(let k=1;k<np;k++)ln(10*k,1);for(let k=1;k<nn;k++)ln(-10*k,1)};
 xs.forEach((x,i)=>{for(let j=0;j<=rw;j++){const A=j?nd(i,j-1):null,B=j<rw?nd(i,j):null,n=A||B;marks(true,n.dx,A?A.y+A.bh+8:0,B?B.y-B.bh-8:H,n.cnt[0],n.cnt[2])}});
 ys.forEach((y,j)=>{for(let i=0;i<=c;i++){const A=i?nd(i-1,j):null,B=i<c?nd(i,j):null,n=A||B;marks(false,n.dy,A?A.x+A.bw+8:0,B?B.x-B.bw-8:W,n.cnt[1],n.cnt[3])}});
 for(const n of nodes){r(n.x-n.bw,n.y-n.bh,n.bw*2,n.bh*2,P.asf);
  n.arms.forEach((on,a)=>{if(!on)return;const m=a%2?n.bh:n.bw;for(let k=-m+1;k<m;k+=4){if(a%2)r(a===1?n.x+n.bw+1:n.x-n.bw-7,n.y+k,6,2,P.line);else r(n.x+k,a===2?n.y+n.bh+1:n.y-n.bh-7,2,6,P.line)}});
  for(const I of n.inL)for(const L of I){if(L.d%2)r(L.x1-1,L.y1-5,2,10,P.line);else r(L.x1-5,L.y1-1,10,2,P.line);g.drawImage(gly(L.key,P.line,L.d),Math.round(L.x1+DX[L.d]*5-3.5),Math.round(L.y1+DY[L.d]*5-3.5))}
  for(const I of n.inL)for(const L of I)if(L.len>66){const q=L.len-26;g.globalAlpha=.6;g.drawImage(gly(L.key,P.line,L.d),L.x0+DX[L.d]*q-3.5|0,L.y0+DY[L.d]*q-3.5|0);g.globalAlpha=1}}
 const bxs=[-30],bys=[Math.min(-10,TOP-50)];xs.forEach((x,i)=>{const b=nd(i,0).bw;bxs.push(x-b,x+b)});ys.forEach((y,j)=>{const b=nd(0,j).bh;bys.push(y-b,y+b)});bxs.push(W+30);bys.push(H+30);
 const block=(x,y,w,h,gapA)=>{r(x,y,w,h,P.curb);r(x+1,y+1,w-2,h-2,P.side);for(let a=x+6;a<x+w-2;a+=6)r(a,y+1,1,h-2,P.side2);for(let b=y+6;b<y+h-2;b+=6)r(x+1,b,w-2,1,P.side2)};
 for(let j=0;j<bys.length;j+=2)for(let i=0;i<bxs.length;i+=2){const x=bxs[i],y=bys[j],w=bxs[i+1]-x,h=bys[j+1]-y;block(x,y,w,h);for(const[a,b]of[[x,y],[x+w-1,y],[x,y+h-1],[x+w-1,y+h-1]])r(a,b,1,1,P.asf);lots(g,r,x+11,y+11,w-22,h-21)}
 // brazos pechados: praza peonil con árbores
 for(const n of nodes)n.arms.forEach((on,a)=>{if(on)return;let x,y,w,h;if(a%2){y=n.y-n.bh;h=n.bh*2;x=a===1?n.x+n.bw:-30;w=a===1?W+30-x:n.x-n.bw+30}else{x=n.x-n.bw;w=n.bw*2;y=a===2?n.y+n.bh:bys[0];h=a===2?H+30-y:n.y-n.bh-y}
  r(x-1,y-1,w+2,h+2,P.side);for(let q=x+3;q<x+w;q+=6)r(q,y,1,h,P.side2);for(let q=y+3;q<y+h;q+=6)r(x,q,w,1,P.side2);
  if(a===0)r(x,y+h-1,w,1,P.curb);if(a===2)r(x,y,w,1,P.curb);if(a===1)r(x,y,1,h,P.curb);if(a===3)r(x+w-1,y,1,h,P.curb);
  if(a%2)for(let q=(a===1?x+16:x+w-28);q>-14&&q<W;q+=a===1?22:-22)tree(r,q,n.y-8);else for(let q=(a===2?y+16:y+h-30);q>-14&&q<H;q+=a===2?26:-26)tree(r,n.x-6,q)});
 for(const n of nodes)for(const[a,b]of[[-1,-1],[1,1]]){lamps.push([n.x+a*(n.bw+3),n.y+b*(n.bh+34)]);lamps.push([n.x+a*(n.bw+36),b>0?n.y-n.bh-3:n.y+n.bh+11])}
 for(const[x,y]of lamps){r(x,y-9,1,9,P.ink);r(x-1,y-10,3,2,P.ink);r(x,y-9,1,1,'#fff2b0');r(x-1,y,3,1,'#6b6152')}
}
