import json,sys,os
from playwright.sync_api import sync_playwright
import niveis
part=int(sys.argv[1]); mode=sys.argv[2]
L=niveis.base() if mode=='tune' else json.load(open('lv_t.json')); n=len(L)
JS='''(a)=>{const T=__t;T.pause(true);T.LV.length=0;a.L.forEach(l=>T.LV.push(l));
 const need=n=>{if(n.crash)return n.crash.crane?0:30;if(n.broken)return 14;if(n.tr)return 0;const[u]=T.think(n);return n.since<2.5&&u<14?u*.3:u};
 const run=(i,k,step)=>{const res=[];for(let r=0;r<k;r++){T.newGame(i);const g=T.G;g.tut=2;let f=0;while(g.run&&f<9000){T.update(1/30);if(++f%step===0){let b=null,m=1.2;for(const n of g.nodes){const v=need(n);if(v>m){m=v;b=n}}if(b){if(b.crash||b.broken)T.tapNode(b);else T.setPhase(b,T.think(b)[1])}}}
   res.push([g.chaos>=100?100+(g.t1-g.h)/(g.t1-g.t0)*60:g.maxChaos,g.wave,g.pout,g.out,g.crashes,g.emBad,g.emOk,g.chaos<100?1:0])}return res};
 return a.idx.map((i,q)=>run(i,a.k,a.steps[q]))}'''
med=lambda v:sorted(v)[len(v)//2]
idx=list(range(part,n,2)); step=lambda i:round(38-14*i/(n-1))
# obxectivo: medra ao longo da campaña e dentro de cada capítulo
tgt=lambda i:6+50*(i/(n-1))+ (i%10-4.5)*1.6
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=b.new_page(viewport={'width':375,'height':600},device_scale_factor=1); E=[]; pg.on('pageerror',lambda e:E.append(str(e)[:300]))
    pg.goto('file:///home/claude/atasco/index.html',wait_until='domcontentloaded'); pg.wait_for_timeout(300)
    ev=lambda ids,k,f=1:pg.evaluate(JS,dict(L=L,idx=ids,k=k,steps=[max(8,round(step(i)*f)) for i in ids]))
    if mode=='tune':
        lo={i:.35 for i in idx}; hi={i:4. for i in idx}; R=[l['rate'] for l in L]; P=[l['ped'] for l in L]
        for it in range(6):
            for i in idx: m=(lo[i]*hi[i])**.5; L[i]['rate']=R[i]*m; L[i]['ped']=P[i]*m**.5
            for i,x in zip(idx,ev(idx,5)):
                m=(lo[i]*hi[i])**.5
                if med([a[0] for a in x])>tgt(i): hi[i]=m
                else: lo[i]=m
        for i in idx:
            m=lo[i]*(.68+.22*i/(n-1)); L[i]['rate']=round(R[i]*m,3); L[i]['ped']=round(P[i]*m**.5,2)
        json.dump({i:[L[i]['rate'],L[i]['ped']] for i in idx},open(f'part{part}.json','w'))
    else:
        A=ev(idx,12); S=ev(idx,6,1.7); o={}
        for i,x,s in zip(idx,A,S):
            w=sorted(a[1] for a in x); q=sorted(a[2] for a in x); m=L[i]['m']
            if m[0]=='wave': m[1]=max(4,round(w[7]*.85))
            if m[0]=='ped': m[1]=max(3,round(q[5]*.93))
            o[i]=dict(m=m,ok=sum(a[7] for a in x),mx=round(med([a[0] for a in x])),lento=sum(a[7] for a in s),out=med([a[3] for a in x]),cr=sum(a[4] for a in x),eb=sum(a[5] for a in x),em=sum(a[5]+a[6] for a in x),rate=L[i]['rate'],ped=L[i]['ped'])
        json.dump(o,open(f'eval{part}.json','w'))
    print(E); b.close()
