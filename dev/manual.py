# Captura as escenas do manual co propio xogo -> manual_img.json (despois, volver executar build.sh)
import base64,io,json
from playwright.sync_api import sync_playwright
from s6 import ctx
from PIL import Image
# nivel, condición, centro (nodo n ou expresión), desprazamento vertical
E=[(1,"g.nodes[0].tr===0&&g.nodes[0].inL.flat().filter(L=>L.cars.length).length>2&&g.nodes[0].box.length>1&&!g.nodes[0].wait",0),
(15,"g.nodes[0].tr===0&&g.nodes[0].ph[g.nodes[0].phase].left&&g.nodes[0].box.length>1",0),
(7,"(n=>n.wait>=2&&n.pw>9&&n.tr===0&&n.box.length)(g.nodes[0])",-20),
(67,"g.nodes.some(n=>{const q=n.inL.flat().flatMap(L=>L.cars).filter(c=>Math.abs(c.x-n.x)<50&&Math.abs(c.y-n.y)<26);return q.filter(c=>c.m===2).length>0&&q.filter(c=>c.m===1).length>0&&q.some(c=>c.lou)&&!n.crash&&!n.broken&&(N=n)})",-4),
(6,"g.nodes.some(n=>!n.tr&&n.inL.flat().some(L=>L.d%2&&L.cars.some(c=>c.em>0&&c.k==='amb'&&L.len-c.s<13&&L.len-c.s>2&&n.ph[n.phase].set.has(L)))&&(N=n))",-8),
(72,"g.chs.some(C=>C.t<=0&&C.m[1].x!==undefined&&g.nodes.some(n=>Math.hypot(n.x-C.m[0].x,n.y-C.m[0].y)<16&&(N=n)))",0)]
o=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=ctx(b).new_page(); pg.goto('file:///home/claude/atasco/index.html'); pg.wait_for_timeout(400)
    for i,c,dy in E:
        u=pg.evaluate("""([i,c,dy])=>{const T=__t,f=eval('(g=>{let N=null;const r=('+c+');return r?(N||g.nodes[0]):null})');T.S.seen.t1=T.S.seen.globo=1;
         for(let v=0;v<30;v++){T.pause(false);T.setSel(i-1);T.start();const g=T.G;T.pause(true);g.tut=2;
          for(let k=0;k<4000&&g.run;k++){T.update(1/30);g.chaos=Math.min(g.chaos,70);if(k%(i===67?260:i===15?70:30)===0)T.bot();const n=k>200&&f(g);if(n){document.getElementById('toast').hidden=true;T.draw();
            const K=cv.width/T.W,w=130,h=78,x=Math.max(0,Math.min(T.W-w,Math.round(n.x-w/2))),y=Math.round(n.y-h/2+dy),d=document.createElement('canvas');d.width=w*2;d.height=h*2;const q=d.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(cv,x*K,y*K,w*K,h*K,0,0,w*2,h*2);return d.toDataURL()}}}return null}""",[i,c,dy])
        if not u: print('sen escena',i,c[:50]); o.append(None); continue
        im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').quantize(96,dither=0); f=io.BytesIO(); im.save(f,'PNG',optimize=True); o.append('data:image/png;base64,'+base64.b64encode(f.getvalue()).decode())
    b.close()
json.dump(o,open('manual_img.json','w')); print([len(x or '') for x in o])
q=Image.new('RGB',(1600,980))
for k,x in enumerate(o):
    if x: q.paste(Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGB').resize((780,468),0),((k%2)*800,k//2*480) if k<4 else ((k%2)*800,0)) if 0 else q.paste(Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGB').resize((520,312),0),((k%3)*530,k//3*320))
q.crop((0,0,1600,640)).save('A.png')
