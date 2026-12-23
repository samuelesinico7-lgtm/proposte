# Fotografie del sito attuale di Villa Ciardi -> public/img. uso: immagini.py <cartella foto>
import sys,json,os,numpy as np; from PIL import Image,ImageOps
D=sys.argv[1]; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L={'rotonda-letto':('ec2342_ef3e1a9.jpg',None),'rotonda-ampia':('ec2342_58d1d27.jpg',None),'rotonda-panorama':('ec2342_7b16239.jpg',None),'rotonda-vetro':('ec2342_8c1df46.jpg',None),'baldacchino':('ec2342_38f2b5b.jpg',None),'bagno':('ec2342_c46f58b.jpg',None),'spa':('ec2342_d3739a7.jpeg',None),'tavola':('ec2342_e10a6dd.jpg',(0,0,1,.86)),'terrazza':('ec2342_966453f.jpg',(.175,.585,.90,1)),'torre':('ec2342_966453f.jpg',(.40,0,.66,.55)),'altopiano':('ec2342_966453f.jpg',(0,.015,.435,.345)),'por':('ec2342_f061315.png',None),'psr':('ec2342_040339f.jpg',None)}
M={}
for n,(f,r) in L.items():
    i=ImageOps.exif_transpose(Image.open(f'{D}/{f}')).convert('RGB'); W,H=i.size
    if r: i=i.crop((round(r[0]*W),round(r[1]*H),round(r[2]*W),round(r[3]*H))); W,H=i.size
    X=3600 if 'panorama' in n else 2200; l=sorted({x for x in (480,800,1280,1920,2600) if x<min(W,X)*.92}|{min(W,X)}); M[n]={'w':W,'h':H,'l':l}
    for w in l: i.resize((w,round(w*H/W)),Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp',quality=82)
M['villa']={'w':2725,'h':1832,'l':[1280,2000,2725]}
# il disegno del melo e' una ripresa della scena in home (estate)
if os.path.exists(f'{Q}/public/img/melo-1600.webp'): M['melo']={'w':1600,'h':1000,'l':[800,1280,1600]}
json.dump(dict(sorted(M.items())),open(Q+'/src/data/misure.json','w'))
c=np.asarray(Image.open(D+'/ec2342_c339ec3.jpg').convert('L')).astype(float); a=np.clip((235-c)/120,0,1); o=np.zeros(c.shape+(4,),'uint8'); o[...,3]=a*255; m=Image.fromarray(o); b=m.getchannel('A').getbbox(); m.crop(b).resize((420,round(420*(b[3]-b[1])/(b[2]-b[0]))),Image.LANCZOS).save(Q+'/public/img/stemma.webp',quality=90); print(len(M),b)
