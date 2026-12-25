rm -f lv100.json; bash build.sh
(python3 tune100.py 0 tune & python3 tune100.py 1 tune & wait) 2>&1 | grep '^\['
python3 -c "
import json,niveis
L=niveis.base()
for p in (0,1):
    for i,(r,q) in json.load(open(f'part{p}.json')).items(): L[int(i)]['rate']=r; L[int(i)]['ped']=q
json.dump(L,open('lv_t.json','w'))"
(python3 tune100.py 0 eval & python3 tune100.py 1 eval & wait) 2>&1 | grep '^\['
python3 -c "
import json
L=json.load(open('lv_t.json')); e={}
for p in (0,1): e.update({int(k):v for k,v in json.load(open(f'eval{p}.json')).items()})
for i,l in enumerate(L):
    x=e[i]; l['m']=x['m']; n=len(l['V'])*len(l['H'])
    print(i+1,n,'rate',x['rate'],'ped',x['ped'],'| ok',x['ok'],'/12 mx',x['mx'],'lento',x['lento'],'/6 veh',x['out'],'acc',x['cr'],'urx',x['eb'],'/',x['em'],x['m'])
json.dump(L,open('lv100.json','w'))"
bash build.sh
