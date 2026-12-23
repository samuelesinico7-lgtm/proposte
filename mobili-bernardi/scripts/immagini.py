# Fotografie del negozio, campioni di finitura e immagine per la condivisione.
import json,os,sys,glob
import numpy as np
from PIL import Image,ImageOps
S='/tmp/claude-0/s/296540807345/scratchpad/aziende/bernardi/'; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M={}
def salva(n,i,mx=1720,q=78):
    L=[w for w in(560,960,1440) if w<min(i.width,mx)*.9]+[min(i.width,mx)]
    for w in L: i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp',quality=q,method=6)
    M[n]=dict(w=L[-1],h=round(i.height*L[-1]/i.width),l=L)
F=open(S+'info.txt').read().split('\n')
for n,k,r in(('negozio-1',46,None),('negozio-2',62,None),('negozio-3',37,None),('negozio-4',38,None),('negozio-5',43,None),('negozio-6',54,None),('negozio-7',47,None),('negozio-8',61,None),('campioni',65,None),('facciata',84,None),('vetrine',82,None),('piallato',91,None),('fratino',9,None),('nero',70,None),('rovere',108,None),('targhetta',125,None),('lira',114,None)):
    i=ImageOps.exif_transpose(Image.open(S+'info/'+F[k])).convert('RGB'); salva(n,i)
# campioni: stessa venatura, colori delle finiture (gli stessi valori di src/scripts/tavolo.ts)
import re
t=open(Q+'/src/scripts/tavolo.ts').read(); g=np.asarray(Image.open(Q+'/public/img/legno-piano.webp').convert('L')).astype(float)/255
for k,b in enumerate(re.finditer(r"(\w+): \{ n: '([^']+)', c: (\[\[.*?\]\]),?( lacca: true)? \}",t)):
    c=np.array(json.loads(b.group(3)),float); z=np.clip((g-.15)/.65,0,1); z=.35+z*.65 if b.group(4) else z; z=z*3; i=np.minimum(z.astype(int),2); f=(z-i)[...,None]; a=(c[i]*(1-f)+c[i+1]*f).astype('uint8'); y=(k*97)%300; Image.fromarray(a[y:y+700,300:1500]).save(f'{Q}/public/img/campione-{b.group(1)}.webp',quality=74,method=6); print(b.group(1),b.group(2))
json.dump(dict(sorted(M.items())),open(Q+'/src/data/misure.json','w')); print(len(M))
i=Image.open(S+'info/'+F[62]).convert('RGB'); ImageOps.fit(i,(1200,630),Image.LANCZOS).save(Q+'/public/img/og.jpg',quality=84)
