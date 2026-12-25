import json,re
s=open('v05.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]); s=s.replace(a,b)
def cut(a,b,new):
    global s
    i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
# ---- textos
cap={'gl':['O cruce','Carril de xiro','Sentido único','A avenida','O barrio','A ronda','O centro','A fuga','A gran cidade','A metrópole'],
'ca':["L'encreuament",'Carril de gir','Sentit únic',"L'avinguda",'El barri','La ronda','El centre','La fuga','La gran ciutat','La metròpolis'],
'eu':['Bidegurutzea','Biratzeko erreia','Norabide bakarra','Etorbidea','Auzoa','Ingurabidea','Erdigunea','Ihesaldia','Hiri handia','Metropolia'],
'es':['El cruce','Carril de giro','Sentido único','La avenida','El barrio','La ronda','El centro','La fuga','La gran ciudad','La metrópolis']}
N={'gl':dict(chase='Persecución! Que non cruce ninguén a ruta vermella',chok='Atrapado! Boa xestión',chc='persecucións',louc='temerarios',
 left='O carril da esquerda ten a súa quenda. Toca a rúa que queiras abrir',mix='Aquí cada rúa pasa na súa quenda. Toca a que queiras abrir',one='Rúas dun só sentido: fíxate nas frechas',tee='Cruce en T: unha das rúas remata aquí',louf='Ollo aos temerarios (en violeta): sáltanse o vermello'),
'ca':dict(chase='Persecució! Que ningú creui la ruta vermella',chok='Atrapat! Bona gestió',chc='persecucions',louc='temeraris',
 left="El carril de l'esquerra té el seu torn. Toca el carrer que vulguis obrir",mix='Aquí cada carrer passa al seu torn. Toca el que vulguis obrir',one="Carrers d'un sol sentit: fixa't en les fletxes",tee='Encreuament en T: un dels carrers acaba aquí',louf='Compte amb els temeraris (en violeta): se salten el vermell'),
'eu':dict(chase='Jazarpena! Ez dadila inor bide gorritik gurutzatu',chok='Harrapatuta! Lan ona',chc='jazarpenak',louc='gidari arriskutsuak',
 left='Ezkerreko erreiak bere txanda du. Ukitu ireki nahi duzun kalea',mix='Hemen kale bakoitzak bere txanda du. Ukitu ireki nahi duzuna',one='Norabide bakarreko kaleak: begiratu geziei',tee='T itxurako bidegurutzea: kale bat hemen amaitzen da',louf='Kontuz gidari arriskutsuekin (morez): gorria pasatzen dute'),
'es':dict(chase='¡Persecución! Que nadie cruce la ruta roja',chok='¡Atrapado! Buena gestión',chc='persecuciones',louc='temerarios',
 left='El carril izquierdo tiene su turno. Toca la calle que quieras abrir',mix='Aquí cada calle pasa en su turno. Toca la que quieras abrir',one='Calles de un solo sentido: fíjate en las flechas',tee='Cruce en T: una de las calles termina aquí',louf='Ojo a los temerarios (en violeta): se saltan el rojo')}
for k in cap:
    i=s.index("\n%s:{"%k); a=s.index("cap:[",i); b=s.index("]",a)+1
    s=s[:a]+"cap:"+json.dumps(cap[k],ensure_ascii=False)+","+','.join('%s:%s'%(x,json.dumps(y,ensure_ascii=False)) for x,y in N[k].items())+s[b:]
H={'gl':('Hai xente agardando: toca o globo co número e cruzan','A xente cruza soa cando a súa rúa está en vermello. Se tarda, toca o globo','Toca o cruce: cambia o semáforo. Toca o globo co número: pasan os peóns.','Toca o cruce para cambiar de quenda, ou unha rúa para abrila. Os peóns cruzan cando a súa rúa está en vermello; toca o globo para darlles paso.'),
'ca':('Hi ha gent esperant: toca el globus amb el número i creuen','La gent creua sola quan el seu carrer està en vermell. Si triga, toca el globus','Toca l’encreuament: canvia el semàfor. Toca el globus amb el número: passen els vianants.','Toca l’encreuament per canviar de torn, o un carrer per obrir-lo. Els vianants creuen quan el seu carrer està en vermell; toca el globus per donar-los pas.'),
'eu':('Jendea zain dago: ukitu zenbakidun bunbuiloa eta gurutzatuko dute','Jendeak bere kalea gorriz dagoenean gurutzatzen du. Luzatzen bada, ukitu bunbuiloa','Ukitu bidegurutzea: semaforoa aldatu. Ukitu zenbakidun bunbuiloa: oinezkoak pasatu.','Ukitu bidegurutzea txanda aldatzeko, edo kale bat irekitzeko. Oinezkoek beren kalea gorriz dagoenean gurutzatzen dute; ukitu bunbuiloa pasatzen uzteko.'),
'es':('Hay gente esperando: toca el globo con el número y cruzan','La gente cruza sola cuando su calle está en rojo. Si tarda, toca el globo','Toca el cruce: cambia el semáforo. Toca el globo con el número: pasan los peatones.','Toca el cruce para cambiar de turno, o una calle para abrirla. Los peatones cruzan cuando su calle está en rojo; toca el globo para darles paso.')}
for k,(a,b,c,d) in H.items(): r(a,b); r(c,d)
# ---- campaña
cut("/* ===== CAMPAÑA =====","const CU=[[7","""/* ===== CAMPAÑA =====
 100 niveis en 10 capítulos (niveis.py os xera; o tráfico está axustado con partidas simuladas)
 ch capítulo · V/H carrís de cada rúa · cut brazos pechados · mx carrís mesturados · t0-t1 horas · h segundos por hora · rate/ped tráfico
 amb/fire/pol urxencias · fail avarías · cha persecucións · lou proporción de temerarios · f aviso de novidade · m misión da 3ª estrela [tipo, cantidade] */
const LV=/*LV*/[]/*FIN*/;
const DEMO={V:[[1,1],[2,2]],H:[[1,1],[1,1]],h:5,rate:.16,ped:.42,bus:1,z:200};
""")
cut("const dailyLv=n=>{","const kind=(l,q)","""/* cada día colle o plano dun nivel medio (capítulos 4 a 8) e cámbialle cidade, tráfico e urxencias */
const dailyLv=n=>{const q=mul(n*7331+99),b=LV[30+Math.floor(q()*50)];return{...b,z:b.z||188,f:0,rate:b.rate*(.78+q()*.12),ped:b.ped*.92,rain:q()<.3?1:0,fail:Math.floor(q()*3),amb:1+Math.floor(q()*3),cha:q()<.35?1:0}};
""")
r("for(let i=0;i<(l.fail||0);i++)o.push({h:a+(b-a)*.1+(i+q()*.7)*d/l.fail,f:q()});","for(const[k,x]of[['fail','f'],['cha','ch']])for(let i=0;i<(l[k]||0);i++)o.push({h:a+(b-a)*(k==='cha'?.14:.1)+(i+q()*.7)*d/l[k],[x]:q()});")
cut("function schedule(l,lanes,n){","const DX=[0,1,0,-1]","""function schedule(l,lanes,n){const q=mul(n*104729+7),ev=[],b=lanes.map((L,i)=>L.a?-1:i).filter(i=>i>=0),st=b.map(()=>({x:q()*4,w:1})),W=[l.t0,8,13.6,18.6];let wi=0,pq=0;
 for(let h=l.t0;h<l.t1;h+=.02){if(wi<4&&h>=W[wi]){wi++;st.forEach((s,i)=>s.w=(.4+q()*1.2)*lw(lanes[b[i]]))}const dt=.02*l.h;
  b.forEach((L,i)=>{const s=st[i];s.x-=dt*l.rate*curve(h)*s.w;if(s.x<=0){s.x+=-Math.log(1-q()*.93);ev.push({h,L,k:kind(l,q()),sd:q()*1e9|0})}});
  pq+=pedRate(l,h)*dt;while(pq>1){pq--;ev.push({h,p:1,sd:q()*1e9|0})}}
 for(const e of urg(l,l.t0,l.t1,q))ev.push(e.k?{h:e.h,L:b[e.x*b.length|0],k:e.k,sd:q()*1e9|0}:e);
 return ev.sort((a,b)=>a.h-b.h)}
""")
r("/* ===== PEÓNS ===== */","const MOTO={thief:veh(K_.moto,['#1c1828','#4a2f6b','#b45cff']),cop:veh(K_.moto,['#2f5fb8','#f1f1f4','#8fc0ff'])};\n/* ===== PEÓNS ===== */")
cut("/* ===== CIDADE =====","function lots(g,r,",open('cidade.js').read())
cut("/* ===== PARTIDA =====","/* ===== DEBUXO =====",open('partida.js').read())
cut("function route2(","function num2(",open('debuxo.js').read())
# ---- interface
cut("const news=l=>","/* estrelas:","""const news=l=>[l.cha&&t('chc'),l.lou&&t('louc'),l.fail&&t('failc'),l.pol&&t('polc'),l.fire&&t('firec'),l.amb&&t('ambs'),l.rain&&t('rain'),l.match&&t('mch'),l.party&&t('pty')].filter(Boolean);
const crs=l=>{const n=l.V.length*l.H.length;return n+' '+t(n>1?'crs':'cr1')};
const mods=l=>[crs(l),...news(l)].slice(0,3).join(', ');
""")
r("t(l.m[0]).replace('{n}',l.m[1])];","t(l.m[0]==='calmx'?'calmg':l.m[0]).replace('{n}',l.m[1])];")
r("const mOk=(m,G)=>","const mOk=(m,G)=>m[0]==='calmx'?G.maxChaos<=m[1]:")
s=s.replace("S.cam","S.c100"); r("if(!S.c100)S.c100={};","if(!S.c100){S.c100={};delete S.cam}")
r("const opened=i=>i===0||S.open||!!(S.c100[i-1]&&S.c100[i-1].b&1)||!!S.c100[i];","const done=i=>!!(S.c100[i]&&S.c100[i].b&1);\nconst opened=i=>i<2||S.open||done(i-1)||done(i-2)||done(i); // se te atascas nun, podes seguir polo seguinte")
r("<small>${crs(LV[ids[0]])} · ${tot}","<small>${chv+1}/${nc+1} · ${tot}")
r("$('dsub').textContent=`${hm(L.t0)}–${hm(L.t1)}`+(news(L).length?' · '+news(L).join(', '):'');","$('dsub').textContent=`${crs(L)} · ${hm(L.t0)}–${hm(L.t1)}`+(news(L).length?' · '+news(L).slice(0,4).join(', '):'');")
r("#lvs{display:flex;justify-content:center;gap:5px}#lvs button{flex:0 1 19%;","#lvs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}#lvs button{")
r("#lvs button{min-height:44px;font-size:25px}","#lvs{gap:4px}#lvs button{min-height:40px;font-size:22px;padding:1px 0 5px}#lvs span{margin-top:2px}")
r("else if(S.seen.t1&&sel){$('toast').textContent=goals(LV[sel])[2];$('toast').hidden=false;G.toastT=3;G.toastK='m';G.tut=2}","else{const l=LV[sel],f=l.f&&!S.seen[l.f]?l.f:l.lou&&!S.seen.louf?'louf':0;if(S.seen.t1&&sel)G.tut=2;if(f){S.seen[f]=1;save();toast(f,6);G.tut=2}else if(S.seen.t1&&sel){$('toast').textContent=goals(l)[2];$('toast').hidden=false;G.toastT=3;G.toastK='m'}}")
r("newGame(sel,false,dn);if(dn)","newGame(sel,false,dn);if(dn)")
cut("/* toque: curto","addEventListener('keydown'","""/* toque: globo = peóns; centro = seguinte quenda; rúa = abrir esa rúa */
cv.addEventListener('pointerdown',e=>{if(!G||G.demo||!G.run||paused)return;e.preventDefault();ac();const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;
 for(const n of G.nodes)if(n.wait){const q=globo(n);if(x>q.x-4&&x<q.x+q.w+4&&y>q.y-4&&y<q.y+q.h+5)return pedNode(n)}
 let b=null,m=1e9;for(const n of G.nodes){const d=Math.hypot(Math.max(0,Math.abs(n.x-x)-n.bw),Math.max(0,Math.abs(n.y-y)-n.bh));if(d<m){m=d;b=n}}if(b&&m<80)e.button===2?pedNode(b):tapNode(b,x,y)});
addEventListener('contextmenu',e=>{if(e.target.tagName!=='INPUT')e.preventDefault()});
""")
r("if(G&&G.demo){sizeWorld();home()}else fit()","if(G&&G.demo)home();else fit()")
r("\n for(const[id,h]of hold){const u=(n-h.t)/1000/HOLD;h.n.press=u>.35?Math.min(1,u):0;if(u>=1){hold.delete(id);h.n.press=0;if(G.run&&!paused)pedNode(h.n)}}","")
r("24 niveis en seis barrios, de un a doce cruces,","100 niveis en dez capítulos, de un a doce cruces, con carrís de xiro, rúas dun só sentido, persecucións,")
r("LV,EM,opened","LV,think,queue2:queue,tapNode,EM,opened")
r("for(let i=0;i<LV.length;i++)if(opened(i))sel=i;if(S.open)sel=0;","sel=LV.findIndex((l,i)=>!done(i));if(sel<0)sel=0;")
r("sel=o.length?o[o.length-1]:v[0];texts()","sel=o.find(i=>!done(i))??(o.length?o[o.length-1]:v[0]);texts()")
r("<title>Semaforitos</title>","""<title>Semaforitos</title>
<link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png"><link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#2b2438">
<meta name="description" content="Ti mandas nos semáforos da cidade. 100 niveis e un reto cada día."><meta property="og:type" content="website"><meta property="og:title" content="Semaforitos"><meta property="og:description" content="Ti mandas nos semáforos da cidade. 100 niveis e un reto cada día."><meta property="og:url" content="https://semaforitos.vercel.app/"><meta property="og:image" content="https://semaforitos.vercel.app/og.png"><meta name="twitter:card" content="summary_large_image">""")
# ---- manual (textos en manual.json; escenas reais capturadas con manual.py)
import os
M=json.load(open('manual.json')); IM=json.load(open('manual_img.json')) if os.path.exists('manual_img.json') else []
r("const FL={gl:","const MAN=%s,MIMG=%s;for(const k in MAN)T[k].how=MAN[k].how;\nconst FL={gl:"%(json.dumps(M,ensure_ascii=False,separators=(',',':')),json.dumps(IM)))
r('<div id="top"><button id="snd"','<div id="top"><button id="bman">?</button><button id="snd"')
r('<button id="ob3" data-i="menu"></button></div></div></div>','<button id="ob3" data-i="menu"></button></div><button id="ob4" data-i="how"></button></div></div>')
r('<div id="rk" class="scr" hidden>',"""<style>
#man{background:#1a1730e6;z-index:4}#man .box{gap:8px;max-height:100%}#man h2{margin:0;font-size:36px;line-height:1;font-weight:400;color:var(--sun)}#man small{font-size:19px;color:#c9bda6;line-height:1}
#mimg{width:100%;aspect-ratio:130/78;max-height:36vh;object-fit:cover;border:3px solid var(--cream);display:block;image-rendering:pixelated}
#mtx{display:grid;gap:7px;text-align:left;font-size:21px;line-height:1.02;margin:0;padding:0;list-style:none}#mtx li{padding-left:17px;position:relative}#mtx li::before{content:'';position:absolute;left:1px;top:7px;width:8px;height:8px;background:var(--sun)}
#man .row button:first-child{flex:0 0 58px}#man .row button:last-child{flex:0 0 auto}#mp,#mx{font-size:34px;line-height:.7;padding-bottom:9px}#man .row button:disabled{opacity:.25}
@media(max-height:570px){#mtx{font-size:19px;gap:5px}#man h2{font-size:30px}#mimg{max-height:31vh}}
#bman{font-size:32px;line-height:.8}#bman.novo{background:var(--sun)}
</style>
<div id="man" class="scr" hidden><div class="box"><small id="mn"></small><h2 id="mt"></h2><img id="mimg" alt=""><ul id="mtx"></ul><div class="row"><button id="mp" aria-label="‹">‹</button><button id="mx" class="go"></button><button id="mc" data-i="close"></button></div></div></div>
<div id="rk" class="scr" hidden>""")
r("function start(e,dn){","""let mi=0;function manual(i){mi=i;const p=MAN[S.lang].p,q=p[i];$('man').hidden=false;$('mn').textContent=`${t('how')} · ${i+1}/${p.length}`;$('mt').textContent=q[0];$('mimg').hidden=!MIMG[i];if(MIMG[i])$('mimg').src=MIMG[i];$('mtx').innerHTML=q[1].map(x=>`<li>${x}</li>`).join('');$('mp').disabled=!i;const u=i===p.length-1;$('mx').textContent=u?t('close'):'›';$('mc').hidden=u;S.seen.man=1;save();$('bman').classList.remove('novo')}
$('mx').onclick=()=>mi<MAN[S.lang].p.length-1?manual(mi+1):$('man').hidden=true;$('mp').onclick=()=>manual(mi-1);$('mc').onclick=()=>$('man').hidden=true;$('bman').onclick=()=>manual(0);$('ob4').onclick=()=>manual(0);
function start(e,dn){""")
r("$('omsg').textContent=off1?t('qh'):t('help');","$('omsg').textContent=off1?t('qh'):'';$('ob4').hidden=false;")
r("const o1=$('ob1');$('ob2').hidden=false;","const o1=$('ob1');$('ob4').hidden=true;$('ob2').hidden=false;")
r("function texts(){","function texts(){$('bman').setAttribute('aria-label',t('how'));$('bman').classList.toggle('novo',!S.seen.man);")
i=s.index("window.__t={"); print(s[i:i+330])
open('index.html','w').write(s)
