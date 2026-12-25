# Imaxe de identidade de Semaforitos: un semáforo-axente dirixindo o tráfico. Grella 96x96, luz arriba-esquerda, paleta do xogo.
from PIL import Image,ImageDraw
S=96; im=Image.new('RGB',(S,S),'#ffd05a'); d=ImageDraw.Draw(im); INK='#2b2438'
R=lambda x,y,w,h,c:d.rectangle([x,y,x+w-1,y+h-1],fill=c)
def E(cx,cy,r,c):  # disco limpo, centro en medio píxel
    for y in range(S):
        for x in range(S):
            if (x+.5-cx)**2+(y+.5-cy)**2<=r*r: im.putpixel((x,y),tuple(int(c[i:i+2],16) for i in(1,3,5)))
# ---- ceo e cidade ao fondo (dous planos, sen contorno)
E(76,16,9,'#ffe9a0')
for x,y,w in((0,40,13),(12,32,12),(23,45,10),(63,42,10),(72,30,13),(84,38,12)): R(x,y,w,40,'#f3a955')
for x,y,w,c,s in((-2,50,16,'#dd7350','#c04e3d'),(14,56,16,'#f3e2b8','#d9bf8b'),(66,60,14,'#a9cfcf','#7fb0b5'),(80,54,18,'#5f9ea8','#477f8b')):
    R(x,y,w,26,c); R(x+w-2,y,2,26,s); R(x,y,w,2,s)
    for q in range(y+5,70,6):
        for p in range(x+3,x+w-4,5): R(p,q,3,3,'#3d465f'); R(p,q,2,1,'#8fc3dc')
# ---- beirarrúa, estrada e paso de peóns
R(0,70,S,3,'#d3c6a8'); R(0,73,S,1,'#8f8470'); R(0,74,S,22,'#50546a')
for x,y in((4,77),(20,92),(70,93),(88,90),(12,87),(76,76)): R(x,y,4,1,'#5b6078')
for k,x in enumerate(range(26,72,8)): R(x,76,4,20,'#f3e9cf')
# ---- coches de perfil (mirando ao centro)
def car(x,y,c,flip):
    s=Image.new('RGBA',(36,22),(0,0,0,0)); q=ImageDraw.Draw(s); r=lambda x,y,w,h,k:q.rectangle([x,y,x+w-1,y+h-1],fill=k)
    r(7,0,17,10,INK); r(5,2,21,8,INK); r(3,5,24,4,INK); r(0,8,34,10,INK); r(1,8,33,9,INK); r(34,10,1,7,INK)
    r(8,2,15,7,c[1]); r(6,4,19,5,c[1]); r(8,2,15,1,c[2])
    r(8,4,7,5,'#2f3d57'); r(17,4,6,5,'#2f3d57'); r(8,4,4,2,'#8fc3dc'); r(17,4,3,2,'#8fc3dc')
    r(2,9,31,7,c[1]); r(2,9,31,1,c[2]); r(2,14,31,2,c[0]); r(15,10,1,5,c[0]); r(31,10,2,3,'#fff6c8'); r(2,10,1,3,'#ff5a4d')
    for w in(5,23): r(w+1,13,6,8,INK); r(w,14,8,6,INK); r(w+2,15,4,4,'#9aa1b8'); r(w+2,15,2,2,'#dcdde6')
    if flip:
        s=s.transpose(Image.FLIP_LEFT_RIGHT)
    im.paste((58,60,80),(x+2,y+20,x+34,y+22)); im.paste(s,(x,y),s)
car(-9,70,['#a62f3c','#e0474c','#ff8a7a'],0); car(69,70,['#2f5f9e','#4487cf','#8cc4f2'],1)
# ---- pernas e botas
R(38,80,7,9,INK);R(51,80,7,9,INK);R(39,80,3,8,'#6a7190');R(52,80,3,8,'#6a7190')
R(34,87,12,6,INK);R(35,86,10,1,INK);R(51,87,12,6,INK);R(52,86,10,1,INK);R(36,88,5,1,'#6a7190');R(53,88,5,1,'#6a7190')
# ---- brazos: o esquerdo manda parar, o dereito dá paso
def seg(p,w,c):
    d.line(p,fill=c,width=w)
    for x,y in p: E(x+.5,y+.5,w/2,c)
A=[(34,50),(23,52),(17,41)]; B=[(62,50),(72,54),(80,48)]
for P in(A,B): seg(P,7,INK)
for P in(A,B): seg(P,4,'#4a5478')
for P in(A,B): d.line([(x-0,y-1) for x,y in P],fill='#7583ad',width=1)
def glove(o,x,y):
    m=[list(r) for r in o]
    for j,row in enumerate(m):
        for i,ch in enumerate(row):
            if ch!='.': R(x+i,y+j,1,1,{'#':INK,'w':'#ffffff','s':'#c9cede'}[ch])
glove(['...##.##.....','..#ww#ww##...','..#ww#ww#w#..','..#ww#ww#w#..','..#ww#ww#w#..','..#wwwwwww#..','###wwwwwww#..','#w#wwwwwww#..','#wwwwwwwws#..','.#wwwwwwss#..','..#wwwwss#...','...######....','..#wwwsss#...','...######....'],10,24)
glove(['..########...','.#wwwwwwww##.','#wwwwwwwwwww#','#wwwwww######','#wwwwwwww#...','#sswwww##....','.#sssww#.....','..#####......'],77,41)
# ---- corpo
R(33,22,30,60,INK);R(31,24,34,56,INK)
R(33,24,30,56,'#4d4a72');R(33,24,2,56,'#7a77a6');R(60,26,3,54,'#3a3759');R(33,77,30,3,'#3a3759')
def lamp(cy,r,c,lt,dk):
    E(48,cy,r+1.75,INK); E(48,cy,r,dk); E(47.4,cy-.8,r-.9,c)
    if lt: R(43,int(cy-r+3),4,1,lt);R(42,int(cy-r+4),2,3,lt)
lamp(31,5.7,'#b83f4c',0,'#872f42'); lamp(45,5.7,'#c08a34',0,'#8f6228')
# luz verde acesa = cara
lamp(64,11.5,'#52ea74','#d8ffd9','#2ea653')
for x in(42,50): R(x,59,4,7,INK);R(x+1,58,2,9,INK);R(x+1,60,2,2,'#ffffff')
R(43,69,10,1,INK);R(44,70,8,2,INK);R(45,72,6,1,INK);R(46,71,4,1,'#ff7a6a')
R(39,66,2,2,'#ff9d8a');R(56,66,2,2,'#ff9d8a')
# ---- gorra de axente
R(32,9,32,9,INK);R(35,7,26,3,INK);R(30,11,36,5,INK);R(33,16,30,6,INK);R(29,20,38,5,INK);R(31,24,34,2,INK)
R(32,11,32,5,'#3f63b5');R(35,9,26,3,'#3f63b5');R(36,9,16,1,'#7fa0e6');R(33,11,5,1,'#7fa0e6');R(35,16,26,3,'#2f4a8e');R(35,17,26,2,'#f3e9cf')
R(31,21,34,2,'#4a4363');R(33,21,14,1,'#8179a3')
R(44,10,8,8,INK);R(45,11,6,6,'#ffc93c');R(45,11,6,1,'#fff0a8');R(47,12,2,1,'#e0474c');R(47,13,2,1,'#ffffff');R(47,15,2,1,'#2ea653')
im.resize((768,768),0).save('web/semaforitos.png'); im.resize((192,192),0).save('web/icon-192.png'); im.resize((192,192),0).save('logo192.webp',lossless=True)
p=Image.new('RGB',(1010,790),'#F5D23A'); p.paste(im.resize((768,768),0),(10,10))
for s,y in((192,10),(96,220),(64,330),(40,410)): p.paste(im.resize((s,s),Image.LANCZOS),(800,y))
p.save('B.png')
