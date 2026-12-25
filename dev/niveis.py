# 100 niveis: 10 capítulos de 10. V/H = carrís por rúa.
import random,json
P=(1,1);B=(2,2);T3=(3,3);U=(1,0);D=(0,1);U2=(2,0);D2=(0,2);A=(2,1);A2=(1,2)
def L(ch,V,H,t0,t1,sec,m,**x):
    d=dict(ch=ch,V=[list(v) for v in V],H=[list(v) for v in H],t0=t0,t1=t1,h=round(sec/(t1-t0),2)); d.update(x)
    w=lambda R:sum(sum(r)*10+72 for r in R)
    z=max(188,w(V),round(w(H)/1.32)); 
    if z>188: d['z']=min(z,300)
    n=len(V)*len(H); d['rate']=.2/(n**.45); d['ped']=.22*n**.55; d['m']=[m,1]; return d
def base():
    o=[]
    a=lambda *p,**k:o.append(L(*p,**k))
    # 1 O cruce
    a(0,[P],[P],10,14,55,'wave',ped0=1); a(0,[P],[P],10,15,60,'ped'); a(0,[P],[P],7,11,65,'cr0',bus=1); a(0,[P],[P],11,16,65,'wave',cut=['N0'],f='tee'); a(0,[P],[P],17,23,70,'ped',cut=['E0'],bus=1)
    a(0,[P],[P],9,14,70,'em',bus=1,amb=3); a(0,[P],[P],10,15,70,'ped',mx=1,f='mix'); a(0,[P],[P],7,12,75,'calm',mx=1,rain=1,bus=1); a(0,[P],[P],19,27,75,'ped',party=1,bus=1,amb=1); a(0,[P],[P],7,27,110,'cr0',bus=1,amb=3,mx=1)
    # 2 Carril de xiro
    a(1,[B],[P],10,14,60,'wave',f='left'); a(1,[B],[P],7,11,70,'ped',bus=1); a(1,[A],[A2],10,15,70,'cr0',bus=1); a(1,[P],[B],12,18,75,'ped',cut=['N0'],bus=1); a(1,[B],[B],10,15,80,'wave',bus=1)
    a(1,[B],[B],18,25,80,'em',bus=1,amb=3); a(1,[T3],[P],7,12,80,'cr0',bus=1); a(1,[B],[B],13,19,80,'ped',mx=1,bus=1); a(1,[T3],[B],7,12,85,'em',rain=1,bus=1,amb=3); a(1,[T3],[T3],7,27,120,'calm',bus=1,amb=3)
    # 3 Sentido único
    a(2,[P],[U2],10,14,60,'wave',f='one'); a(2,[U2],[D2],7,11,65,'ped',bus=1); a(2,[P],[U,D],10,15,70,'wave',bus=1); a(2,[U2],[P,D2],12,18,75,'cr0',bus=1); a(2,[(0,3)],[P,U2],7,12,80,'ped',bus=1)
    a(2,[P],[U2,D2],18,25,80,'em',bus=1,amb=3); a(2,[B],[U2,D2],10,16,85,'wave',bus=1); a(2,[U,D],[P],7,12,80,'cr0',rain=1,bus=1); a(2,[U2,D2],[U2],14,21,90,'em',bus=1,amb=3); a(2,[U2,D2],[U2,D2],7,27,120,'calm',bus=1,amb=4)
    # 4 A avenida
    a(3,[B],[P,P],10,15,70,'wave',bus=1); a(3,[B],[P,P],7,12,80,'ped',bus=1,amb=2); a(3,[B],[P,P],17,24,80,'cr0',bus=1,cut=['E0','W1']); a(3,[T3],[P,P],10,16,85,'em',bus=1,amb=3); a(3,[B],[B,P],12,19,85,'ped',bus=1,match=1)
    a(3,[T3],[P,U2],7,12,85,'wave',bus=1,amb=2); a(3,[P],[B,B],13,20,85,'em',bus=1,amb=3,rain=1); a(3,[B],[P,P],18,27,90,'ped',mx=1,bus=1,party=1); a(3,[T3],[B,P],7,13,95,'cr0',bus=1,amb=3); a(3,[T3],[B,B],7,27,125,'em',bus=1,amb=5)
    R=random.Random(7)
    pools={4:([P,P,U,D,B],[P,P,U,D,A]),5:([T3,B,P],[P,U2,D2,B]),6:([P,P,B,U2],[P,P,U2,D2,A]),7:([P,B,A2],[P,P,D2,U]),8:([P,P,U,D,A,A2,B],[P,P,P,U2,D2,A]),9:([P,P,U,D,A,B],[P,P,P,P,U,D])}
    grid={4:[(2,2)]*10,5:[(1,3)]*4+[(2,2)]*6,6:[(2,3)]*10,7:[(2,3)]*10,8:[(3,3)]*10,9:[(3,4)]*10}
    slot=[(10,16),(7,12),(17,24),(12,18),(7,13),(15,22),(9,15),(19,27),(13,20),(7,27)]
    for ch in range(4,10):
        ms=['wave','ped','cr0','em','ped','em','wave','ped','cr0','em']
        for k in range(10):
            c,r=grid[ch][k]; pv,ph=pools[ch]
            for _ in range(500):
                V=[R.choice(pv) for _ in range(c)]; H=[R.choice(ph) for _ in range(r)]
                if ch>=8 and k<2: V=[P]*c; H=[P]*r
                if ch==4 and k==0: V=[P,P]; H=[P,P]
                wide=sum(sum(x) for x in V)
                if any(x in (U,U2,D,D2) for x in V) and all(sum(1 for y in V if y[i])==0 for i in (0,1)): continue
                if c>1 and (sum(v[0] for v in V)==0 or sum(v[1] for v in V)==0): continue
                if r>1 and (sum(v[0] for v in H)==0 or sum(v[1] for v in H)==0): continue
                if ch==5 and T3 not in V: continue
                w=lambda Q:sum(sum(q)*10+72 for q in Q)
                if max(w(V),w(H)/1.32)>(300 if ch<9 else 292): continue
                break
            t0,t1=slot[k]; sec=[85,90,90,95,95,100,95,95,105,130][k]+(ch-4)*2; x=dict(bus=1)
            u=ch-4+k/10
            x['amb']=1+int(R.random()*2+u*.4)
            if ch>=5: x['fire']=1+(k>5)+(ch>8)
            if ch>=7 and k%3==1 or ch>=8: x['pol']=1+(k>6)
            if (ch==4 and k>=2 and k%2==0) or (ch>4 and k%3!=0): x['fail']=2+int(u/2)
            if ch==6 and k>=1 or ch>6 and k%2==1: x['lou']=round(.06+.015*(ch-6)+.004*k,3)
            if ch==7 or ch>7 and k%2==0: x['cha']=1+(k>2)+(k==9)
            if k in(4,) or R.random()<.18: x['rain']=1
            if t1>=23 and t0>=17: x['party']=1
            if k in (5,8) or k==9 and ch>5: x['match']=1
            if (ch==5 and k in (3,7)) or (ch==6 and k in(4,8)): x['mx']=1
            cuts=[]
            if k in (3,6,8) :
                cand=[f'N{i}' for i in range(c) if min(V[i])>0]+[f'E{j}' for j in range(r) if min(H[j])>0]
                cand=[q for q in cand if not(q=='N%d'%(c-1)) and q!='E0' or r>1 and q!='E0']
                if cand: cuts.append(R.choice(cand))
            if cuts: x['cut']=cuts
            if ch==7 and k==0: x['cha']=1; x['amb']=1
            m=ms[k] if ch!=7 or k else 'em'
            a(ch,V,H,t0,t1,sec,m,**x)
    assert len(o)==100,len(o)
    for l in o:
        if l.pop('ped0',0): l['ped']=0
        if l['m'][0]=='calm': l['m']=['calmx',30]
    return o
if __name__=='__main__':
    for i,l in enumerate(base()): print(i+1,l)
