import json,sys,glob,os
from PIL import Image
D=sys.argv[1]; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); m=Image.open(glob.glob(D+'/foto/*9.jpeg')[0]).convert('RGB'); L=[700,1400,2400]
for w in L: m.resize((w,round(m.height*w/m.width)),Image.LANCZOS).save(f'{Q}/public/img/ingresso-{w}.webp',quality=82)
P=m.crop((760,0,2390,754)); LP=[600,1100,1630]
for w in LP: P.resize((w,round(P.height*w/P.width)),Image.LANCZOS).save(f'{Q}/public/img/porta-{w}.webp',quality=82)
json.dump({'ingresso':{'w':2400,'h':round(754*2400/2500),'l':L},'porta':{'w':1630,'h':754,'l':LP}},open(Q+'/src/data/misure.json','w'))
o=Image.new('RGB',(1200,630),'#e5e0ee'); X=[(155,60,60,330),(280,430,90,340),(532,820,60,320),(212,60,380,230),(154,330,400,210),(203,560,410,210),(182,790,390,210),(201,1000,400,190)]
for i,x,y,s in X:
    p=Image.open(f'{Q}/public/img/p/{i}-480.webp').convert('RGBA'); p.thumbnail((s,s)); o.paste(p,(x,y),p)
o.save(Q+'/public/img/og.jpg',quality=86)
