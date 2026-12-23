# Fotografie ufficiali di Fonderie Pavinato, più i due termogrammi ritagliati dal loro report.
import json,os,glob,sys
from PIL import Image,ImageOps,ImageFilter
F=sys.argv[1]; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N=dict(oms='5cb8d6',haas='f89eaa',forno='fc9458',sede='d6f259',sede2='097162',camion='924a39',camion2='a8a496',graniglia='658401',graniglia2='9a577f',graniglia3='d789d3',graniglia4='1a4b1b',pressa='033d0d',robot='77591a',isole='81787a',isole2='86b82f',magazzino='660853',tetto='f66a16',tetto2='ee903c',tetto3='af978d',metallo='c44989',trance='703cc9',cnc='07d2bb',cnc2='d99e83',dea='a26444',utensili='9a92b0',storica='32e996',vecchia='5f4869',spedizioni='8e2dea',autotreno='47492c',tabellone='4b272c')
def ap(k): return ImageOps.exif_transpose(Image.open(max(glob.glob(F+'/'+k+'*'),key=os.path.getsize))).convert('RGB')
def sal(n,i):
    L=[w for w in(560,) if w<i.width*.8]+[i.width]
    for w in L: i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp',quality=84,method=5)
    return dict(w=i.width,h=i.height,l=L)
M={}
for n,k in N.items():
    i=ap(k)
    if i.width<1300: i=i.resize((round(i.width*1.6),round(i.height*1.6)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6,60,2))
    M[n]=sal(n,i)
t=ap('30a842')
for n,b in(('calda',(396,1069,746,1534)),('fredda',(396,381,746,846))): i=t.crop(b); M[n]=sal(n,i.resize((i.width*3,i.height*3),Image.BICUBIC))
json.dump(M,open(Q+'/src/data/misure.json','w')); ImageOps.fit(ap('77591a'),(1200,630)).save(Q+'/public/img/og.jpg',quality=84); print(len(M))
