# Fotografie del sito attuale de La Baitina -> public/img. uso: immagini.py <cartella foto>
import sys,json,os,numpy as np; from PIL import Image,ImageOps,ImageDraw,ImageFilter
D=sys.argv[1]; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# nome: [file, ritaglio in frazioni, apertura delle ombre]
L={'panorama':('7270a2_3ec5622.jpg',None,0),'terrazza':('55ea92_0763b15.jpeg',None,0),'sera':('55ea92_90df151.jpg',None,.12),'botte':('55ea92_9f3ca23.jpg',None,.2),'polenta':('7270a2_2569036.jpg',None,.05),'camera-cuori':('55ea92_58a8705.jpg',None,.28),'camera-verde':('55ea92_d6d8cc9.jpg',None,.34),'camera-letto-castello':('55ea92_d29fe74.jpg',None,.42),'bagno':('55ea92_f695f7b.jpg',None,.15),'bar':('55ea92_b892c1e.jpg',None,.3),'piano':('55ea92_a82ac6d.jpg',None,.22),'giochi':('55ea92_010ace3.jpg',None,.4),'congressi':('55ea92_c8181f6.jpg',None,.2),'finestra-foto':('55ea92_d812d0d.jpg',None,.25)}
M={}
def apri(i,q):
    if not q: return i
    a=np.asarray(i).astype(np.float32)/255; l=(a@np.array([.3,.59,.11],np.float32))[...,None]; g=np.clip(l,.002,1); n=g**(1-q*(1-g)**1.6); a=np.clip(a*(n/g)**.94,0,1); return Image.fromarray((a*255).astype('uint8'))
def salva(n,i,X=2400,**k):
    W,H=i.size; l=sorted({x for x in (480,800,1280,1920) if x<min(W,X)*.92}|{min(W,X)}); M[n]={'w':W,'h':H,'l':l}
    for w in l: i.resize((w,round(w*H/W)),Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp',quality=k.get('q',82))
for n,(f,r,q) in L.items():
    i=ImageOps.exif_transpose(Image.open(f'{D}/{f}')).convert('RGB'); i.thumbnail((3000,3000),Image.LANCZOS); W,H=i.size
    if r: i=i.crop((round(r[0]*W),round(r[1]*H),round(r[2]*W),round(r[3]*H)))
    salva(n,apri(i,q),2998 if n=='panorama' else 2400)
# piatti scontornati
for n,f,cx,cy,r,ry in (('piatto-1','7270a2_4cb13a9.jpeg',.515,.433,.482,.482),('piatto-2','7270a2_bbc4fb8.jpeg',.5167,.4965,.470,.4485)): # il secondo e' ripreso di sbieco: ovale -> tondo
    i=Image.open(f'{D}/{f}').convert('RGB'); W,H=i.size; R=r*W; Y=ry*W; i=i.crop((round(cx*W-R),round(cy*H-Y),round(cx*W+R),round(cy*H+Y))).resize((round(2*R),)*2,Image.LANCZOS)
    m=Image.new('L',(i.width*2,)*2); ImageDraw.Draw(m).ellipse([2,2,i.width*2-3,i.width*2-3],fill=255); i.putalpha(m.resize(i.size,Image.LANCZOS)); salva(n,i,1200,q=86)
# finestra con il vetro centrale trasparente
i=Image.open(D+'/55ea92_d812d0d.jpg').convert('RGB').resize((2000,1333),Image.LANCZOS); i=apri(i,.30); m=Image.new('L',(4000,2666),255); ImageDraw.Draw(m).polygon([(1172,540),(2880,512),(2884,1702),(1182,1694)],fill=0); m=np.asarray(m.resize((2000,1333),Image.LANCZOS)).astype(np.float32)/255
yy,xx=np.mgrid[0:1333,0:2000]; b=np.clip(np.minimum(np.minimum(xx,1999-xx)/160,np.minimum(yy,1332-yy)/160),0,1); a=np.asarray(i).astype(np.float32)*(b*b*(3-2*b))[...,None]; Image.fromarray(np.dstack([a,m*255]).astype('uint8')).save(Q+'/public/img/finestra.webp',quality=84)
json.dump(dict(sorted(M.items())),open(Q+'/src/data/misure.json','w')); print(len(M))
