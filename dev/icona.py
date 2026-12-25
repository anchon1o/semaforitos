# Identidade de Semaforitos: un cruce do propio xogo (mesmos sprites), 64x64 píxeles do mundo, cos paneis achegados á esquina.
import base64,io,sys
from playwright.sync_api import sync_playwright
from s6 import ctx
from PIL import Image
s=open('index.html').read()
def r(a,b):
    global s; assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r("d===1?n.x-n.bw-13-w:n.x+n.bw+13,y:d===0?n.y+n.bh+13:d===2?n.y-n.bh-17-h","d===1?n.x-n.bw-2-w:n.x+n.bw+2,y:d===0?n.y+n.bh+3:d===2?n.y-n.bh-3-h")
r("for(let a=0;a<4;a++)if(n.arms[a]){const on=","for(let a=0;a<0;a++)if(n.arms[a]){const on=")
r(':.6;ctx.drawImage',':0;ctx.drawImage')
s=s.replace("lamps.push(","[].push(")
open('/tmp/ic.html','w').write(s)
o=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=ctx(b).new_page(); e=[]; pg.on('pageerror',lambda x:e.append(str(x)[:300])); pg.goto('file:///tmp/ic.html'); pg.wait_for_timeout(400)
    for l in (1,1,1,1,1,1):
        o+=pg.evaluate("""(l)=>{const T=__t,o=[];T.S.seen.t1=T.S.seen.globo=1;T.pause(false);T.setSel(l-1);T.start();const g=T.G;T.pause(true);g.tut=2;let last=-99;
         for(let k=0;k<5000&&o.length<8&&g.run;k++){T.update(1/30);g.chaos=0;if(k%150===0)T.bot();
          if(k-last<12)continue;const n=g.nodes.find(n=>{if(!(n.bw<14&&n.bh<14&&n.inL.every(I=>I.length)&&!n.tr&&!n.wait&&!n.crash&&!n.broken))return false;const w=[0,2].map(d=>n.inL[d][0].cars[0]),L=n.inL.map(I=>I[0]);return n.ph[n.phase].set.has(L[1])&&n.ph[n.phase].set.has(L[3])&&w.every((c,i)=>c&&c.k!=='moto'&&L[i*2].len-c.s<6&&!c.m)&&n.box.length===2&&n.box.every(c=>c.k!=="moto"&&c.k!=="bus")&&!n.crossing});
          if(!n)continue;last=k;T.draw();const K=cv.width/T.W,d=document.createElement('canvas');d.width=d.height=384;const q=d.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(cv,(n.x-48)*K,(n.y-48)*K,96*K,96*K,0,0,384,384);o.push(d.toDataURL())}return o}""",l)
    print(len(o),e); b.close()

def crop(im,x,y,n): return im.crop(((48+x)*4,(48+y)*4,(48+x+n)*4,(48+y+n)*4))
q=Image.new('RGB',(9*200,2*200+70),'#888')
for k,x in enumerate(o):
    im=Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGB'); im.save(f'/tmp/ic{k}.png')
    if k<9:
        for j,c in enumerate((crop(im,-15,-10,48),crop(im,-18,-24,60))): q.paste(c.resize((192,192),Image.LANCZOS),(k*200,j*200)); q.paste(c.resize((60,60),Image.LANCZOS),(k*200+j*70,402))
q.save('A.png')
# escolla final (toma gardada en cruce384.png): recorte 48x48 co semáforo no centro e as tres luces acesas
im=Image.open('cruce384.png').convert('RGB').crop((38*4,38*4,86*4,86*4)); px=im.load(); n=0
for y in range(192):
    for x in range(192):
        if px[x,y]==(0x4b,0x4a,0x63) and 84<x<122: px[x,y]=(0xff,0xc5,0x31) if y<144 else (0x3f,0xe8,0x73); n+=1
print('luces',n)
im.resize((768,768),0).save('semaforitos.png'); im.resize((768,768),0).save('web/semaforitos.png'); im.save('web/icon-192.png'); im.save('logo192.webp',lossless=True)
