from PIL import Image,ImageDraw
import random
S=64; im=Image.new('RGB',(S,S),'#50546a'); d=ImageDraw.Draw(im)
R=lambda x,y,w,h,c:d.rectangle([x,y,x+w-1,y+h-1],fill=c)
INK='#2b2438'; random.seed(4)
for _ in range(60): R(random.randrange(S),random.randrange(S),2,1,random.choice(['#5b6078','#474a5e']))
# catro esquinas: parque e tellados
a,b=20,44
for (x,y,w,h) in ((0,0,a,a),(b,0,S-b,a),(0,b,a,S-b),(b,b,S-b,S-b)):
    R(x,y,w,h,'#8f8470'); R(x+(x>0),y+(y>0),w-1,h-1,'#d3c6a8')
def tree(x,y):
    R(x+2,y,8,11,'#3f7540');R(x,y+2,12,7,'#3f7540');R(x+1,y+3,10,5,'#5c9a47');R(x+3,y+1,6,9,'#5c9a47');R(x+2,y+2,6,4,'#7dbb52');R(x+3,y+1,4,2,'#7dbb52');R(x+3,y+2,3,2,'#a3d65f')
def roof(x,y,w,h,c):
    R(x,y,w,h,INK);R(x+1,y+1,w-2,h-2,c[1]);R(x+1,y+1,w-2,h//2-1,c[2]);R(x+1,y+h//2,w-2,1,c[3])
    for q in range(y+3,y+h-1,3): R(x+1,q,w-2,1,c[0] if q>y+h//2 else c[1])
RED=['#8f3434','#c04e3d','#dd7350','#ee9a6a'];BLU=['#3d465f','#59678a','#7687a6','#9cabc2']
R(0,0,16,16,'#3f7540');R(0,0,15,15,'#7dbb52');tree(2,2)
roof(48,-4,20,20,RED); roof(-4,48,20,20,BLU); R(48,48,16,16,'#3f7540');R(49,49,15,15,'#7dbb52');tree(51,51)
# liñas
for k in range(0,S,6):
    R(31,k,2,3,'#f3e9cf'); R(k,31,3,2,'#f3e9cf')
C=dict(r=['#a62f3c','#e0474c','#f5766a'],b=['#2f5f9e','#4487cf','#74b2ea'],y=['#c98a1e','#f2b632','#ffd866'],w=['#9fa3b5','#dcdde6','#ffffff'],g=['#2f7d5b','#46a877','#7fd29b'],p=['#6b4a96','#9468c2','#b993de'],o=['#b5562a','#e97f3c','#ffa968'])
def car(x,y,k,dr):  # dr 0 N,1 L,2 S,3 O; 9x14
    c=C[k]; s=Image.new('RGBA',(9,14),(0,0,0,0)); q=ImageDraw.Draw(s); r=lambda x,y,w,h,k:q.rectangle([x,y,x+w-1,y+h-1],fill=k)
    r(1,0,7,14,INK);r(0,1,9,12,INK);r(1,1,7,12,c[1]);r(7,2,1,10,c[0]);r(1,2,1,10,c[2]);r(1,1,2,1,'#fff6c8');r(6,1,2,1,'#fff6c8');r(1,12,2,1,'#ff5a4d');r(6,12,2,1,'#ff5a4d')
    r(1,4,7,2,'#2f3d57');r(2,4,2,1,'#8fc3dc');r(2,6,5,3,c[2]);r(1,9,7,1,'#2f3d57')
    s=s.rotate(-90*dr,expand=True); sh=Image.new('RGBA',s.size,(0,0,0,0)); sh.paste((29,26,48,90),mask=s.split()[3]); im.paste(sh,(x+1,y+2),sh); im.paste(s,(x,y),s)
car(33,48,'r',0);car(33,62,'y',0);car(22,-6,'p',2);car(33,-9,'g',0);car(22,54,'w',2)
car(-1,33,'b',1);car(-8,21,'o',3);car(49,21,'y',3);car(48,33,'g',1);car(62,21,'r',3)
# semáforo de frechas
X,Y,Wd,Hd=22,5,20,54
sh=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(sh).rectangle([X+3,Y+4,X+Wd+2,Y+Hd+3],fill=(29,26,48,110)); im.paste(sh,(0,0),sh); d=ImageDraw.Draw(im)
R(X+1,Y-1,Wd-2,Hd+2,INK);R(X-1,Y+1,Wd+2,Hd-2,INK);R(X,Y,Wd,Hd,INK)
R(X+1,Y+1,Wd-2,Hd-2,'#ffc93c');R(X+1,Y+1,Wd-2,2,'#fff0a8');R(X+1,Y+1,2,Hd-2,'#ffe07a');R(X+Wd-3,Y+2,2,Hd-3,'#d9952a');R(X+2,Y+Hd-3,Wd-3,2,'#d9952a')
G={'L':['...#...','..##...','.######','#######','.######','..##...','...#...'],'U':['...#...','..###..','.#####.','#######','..###..','..###..','..###..']}
G['R']=[r[::-1] for r in G['L']]
def lamp(cy,base,lt,dk,g):
    x,y=X+3,cy; R(x+3,y,8,14,INK);R(x+1,y+1,12,12,INK);R(x,y+3,14,8,INK)
    R(x+3,y+1,8,12,base);R(x+2,y+2,10,10,base);R(x+1,y+4,12,6,base);R(x+3,y+11,8,2,dk);R(x+11,y+4,2,6,dk);R(x+3,y+2,4,1,lt);R(x+2,y+3,1,4,lt)
    for j,row in enumerate(G[g]):
        for i,ch in enumerate(row):
            if ch=='#': R(x+3+i+(1 if g=='R' else 0),y+4+j-0,1,1,INK)
lamp(Y+4,'#ff5050','#ffb0a4','#c42f3c','L'); lamp(Y+20,'#ff9f2e','#ffe0a0','#cf6f1c','U'); lamp(Y+36,'#52ea74','#d0ffd2','#2ea653','R')
im.resize((512,512),0).save('web/semaforitos.png'); im.resize((192,192),0).save('web/icon-192.png'); im.resize((192,192),0).save('web/logo192.webp',lossless=True)
p=Image.new('RGB',(750,560),'#F5D23A'); p.paste(im.resize((512,512),0),(20,24))
for s,y in ((96,24),(64,140),(40,224)): p.paste(im.resize((s,s),Image.LANCZOS),(560,y))
p.save('B.png')
