python3 p6.py >/dev/null && python3 - <<'P'
import json,os,niveis
L=json.load(open('lv100.json')) if os.path.exists('lv100.json') else niveis.base()
def f(l): return '{'+','.join('%s:%s'%(k,json.dumps(v,separators=(',',':'))) for k,v in l.items())+'}'
for l in L: l['rate']=round(l['rate'],3); l['ped']=round(l['ped'],2)
s=open('index.html').read(); s=s.replace("/*LV*/[]/*FIN*/","[\n "+",\n ".join(map(f,L))+"]"); open('index.html','w').write(s)
P
