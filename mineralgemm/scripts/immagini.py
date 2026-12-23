# Pietre scontornate → public/img/p/<id>-{240,480}.webp e colore prevalente. Uso: immagini.py <cartella aziende/mineralgemm> <parte> <parti>
import sys,os,json,colorsys,numpy as np
from PIL import Image,ImageFilter
D,k,n=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O=Q+'/public/img/p'; os.makedirs(O,exist_ok=True); os.makedirs(D+'/col',exist_ok=True)
sys.path[:0]=[]; import torch; from spandrel import ModelLoader; torch.set_num_threads(1)
M=ModelLoader().load_from_file('/tmp/claude-0/s/296540807345/scratchpad/up/realesr-general-x4v3.pth').model.eval()
R=[r['id'] for r in json.load(open(Q+'/src/data/pietre.json'))]
def colore(a):
    px=a[a[...,3]>200][:,:3]/255.; px=px[::max(1,len(px)//1500)]; C={}
    for r,g,b in px:
        h,s,v=colorsys.rgb_to_hsv(r,g,b); h*=360
        if v>.93 and s<.12 and True: c,w='bianco',.5
        elif v<.2: c,w='nero',.7
        elif s<.16: c,w=('bianco' if v>.55 else 'nero' if v<.32 else 'grigio'),.7
        elif h<14 or h>=345: c,w=('rosa' if v>.6 and s<.45 else 'rosso' if s>.5 else 'marrone'),1+s
        elif h<44: c,w=('arancio' if s>.6 and v>.55 else 'marrone' if v<.62 else 'bianco' if s<.3 else 'arancio' if s>.5 else 'marrone'),.8+s*.6
        elif h<68: c,w=('giallo' if s>.35 and v>.4 else 'marrone' if v<.4 else 'bianco'),.8+s
        elif h<165: c,w='verde',1+s
        elif h<200: c,w='azzurro',1+s
        elif h<248: c,w=('blu' if v<.62 or s>.45 else 'azzurro'),1+s
        elif h<305: c,w='viola',1+s
        else: c,w='rosa',1+s
        C[c]=C.get(c,0)+w
    return max(C,key=C.get)
for i in R[k::n]:
    f=f'{D}/t/{i}.png'
    if not os.path.exists(f): print('manca',i); continue
    if os.path.exists(f'{O}/{i}-480.webp') and os.path.exists(f'{D}/col/{i}'): continue
    im=Image.open(f); al=im.getchannel('A'); b=al.point(lambda v:255*(v>90)).getbbox(); b=(max(0,b[0]-3),max(0,b[1]-3),min(im.width,b[2]+3),min(im.height,b[3]+3)); im=im.crop(b); al=im.getchannel('A')
    x=torch.from_numpy(np.asarray(im.convert('RGB')).copy()).permute(2,0,1)[None].float()/255; x=torch.nn.functional.pad(x,(8,8,8,8),'replicate')
    with torch.no_grad(): y=M(x)[0,:,32:-32,32:-32].clamp(0,1).permute(1,2,0).numpy()
    up=Image.fromarray((y*255).astype('u1')); la=im.convert('RGB').resize(up.size,Image.LANCZOS); up=Image.blend(la,up,.7)
    a=np.asarray(al.resize(up.size,Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.6))).astype('f4')/255; a=np.clip((a-.5)/.38,0,1); r=np.dstack([np.asarray(up),(a*255).astype('u1')]); o=Image.fromarray(r,'RGBA')
    open(f'{D}/col/{i}','w').write(colore(np.asarray(im)))
    for L in (480,240):
        q=min(1,L/max(o.size)); m=o.resize((max(1,round(o.width*q)),max(1,round(o.height*q))),Image.LANCZOS); m.save(f'{O}/{i}-{L}.webp',quality=82,method=5)
