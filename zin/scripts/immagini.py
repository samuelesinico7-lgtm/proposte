# Immagini 3D e marchio → public/img/<nome>-<larghezza>.webp. Uso: immagini.py <cartella 3D> <gif del marchio>
import sys,os,json
import numpy as np
from PIL import Image,ImageFilter
D,G=sys.argv[1:]; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O=Q+'/public/img/'; os.makedirs(O,exist_ok=True); M={}
def salva(m,n,W,q=84):
    L=[w for w in W if w<m.width*.92]+[m.width]
    for w in L: m.resize((w,round(m.height*w/m.width)),Image.LANCZOS).save(f'{O}{n}-{w}.webp',quality=q,method=5)
    M[n]={'w':m.width,'h':m.height,'l':L}
for n in('bar','stand','scala'): salva(Image.open(f'{D}/{n}.png').convert('RGB'),n,(560,1000))
for n in('rovere','noce'): Image.open(f'{D}/{n}.png').convert('RGB').resize((600,750),Image.LANCZOS).save(f'{O}{n}.webp',quality=80)
a=np.asarray(Image.open(G).convert('RGB')).astype(int); r=Image.fromarray(((a[...,0]>110)&(a[...,1]<95)).astype('uint8')*255); r=r.resize((r.width*5,r.height*5),Image.LANCZOS).filter(ImageFilter.GaussianBlur(5)).point(lambda v:max(0,min(255,(v-108)*7))); r=r.crop(r.getbbox())
g=Image.new('RGBA',r.size,(205,25,16,255)); g.putalpha(r); salva(g,'marchio',(200,500),90); g=Image.new('RGBA',r.size,(255,255,255,255)); g.putalpha(r); salva(g,'marchio-bianco',(200,500),90)
json.dump(M,open(Q+'/src/data/misure.json','w'),separators=(',',':')); Image.open(D+'/bar.png').convert('RGB').resize((1200,750)).crop((0,60,1200,690)).save(O+'og.jpg',quality=86); print(M['marchio'])
