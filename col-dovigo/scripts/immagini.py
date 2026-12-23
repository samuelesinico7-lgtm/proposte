# Fotografie e bottiglie di Col Dovigo; grappoli e calice in 3D (illustrazione). uso: immagini.py foto|pezzi
import json,os,sys,glob
from concurrent.futures import ThreadPoolExecutor as T
from PIL import Image,ImageOps
R='/tmp/claude-0/s/296540807345/scratchpad/'; F=R+'aziende/coldovigo/foto/'; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M={}
def pezzi():
    for v in range(3):
        for s in range(6):
            p=[f'{R}cd/r/uva-{a}-{b}.png' for a,b in((v,s),(v,s+1),(v,s-1),(0,s),(0,3),(0,2))]; i=Image.open(next(x for x in p if os.path.exists(x))).convert('RGBA'); i.resize((520,round(i.height*520/i.width)),Image.LANCZOS).save(f'{Q}/public/uva/{v}-{s}.webp',quality=82,method=4)
    C=sorted(glob.glob(R+'cd/r/calice-*.png')); K=[int(c[-6:-4]) for c in C]
    for n in range(14):
        i=Image.open(C[min(range(len(K)),key=lambda k:abs(K[k]-n))]).convert('RGBA'); i.resize((760,round(i.height*760/i.width)),Image.LANCZOS).save(f'{Q}/public/calice/{n:02d}.webp',quality=84,method=4)
    print('pezzi',sum(os.path.getsize(f) for d in('uva','calice') for f in glob.glob(f'{Q}/public/{d}/*'))//1024,'KB')
N=dict(botti='7e2c6b5b3d',botti2='389b9850d5',famiglia='a9e284cf66',tre='7908a572f7',gemma='5d811d4dc0',fiore='d2bf0eb468',verde='55e5c551c5',verde2='d69baac4c9',colline='4ca126bedd',vespaiola='b60808035b',groppello='4c1d2ec32c',vendemmia='ad42a1058b',mosto='446522b057',autunno='823a172aaf',autunno2='56663f43b7',filare='47d5f0e1bf',inverno='19f89c7b4f',appassita='fee4d21733',terra='d65aa02177',acciaio='97a506a806',tino='2fc2669adc',sala='e18cf272a0',tavola='107d1035bb',calici='9211555f2b',tutte='93b9fa5d37',mappa='14db14525a',barrique='198bf493da',torresano='11d333e757',bacala='9f167c674b',pergola='f4a8c89651')
V=dict(brut='cb2f2377e8',extradry='57bcec4361',vespaiolo='8c1d4d59fe',superiore='a7765f3e42',rivole='318c5460bc',santivan='2b08fe81d4',groppello='33e1263951',cabernet='32a6575bf8',paezza='470126305d',bragetti='4564a8b996',suam='77f79bca0f',torcolato='9cede8460b')
def foto():
    def f(a):
        n,k=a; i=ImageOps.exif_transpose(Image.open(glob.glob(F+k+'*')[0])).convert('RGB'); i.thumbnail((2400,2400),Image.LANCZOS); L=[w for w in(560,960,1440) if w<i.width*.9]+[min(i.width,2200)]
        for w in L: i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp',quality=78,method=4)
        return n,dict(w=L[-1],h=round(i.height*L[-1]/i.width),l=L)
    with T(4) as t: M.update(dict(t.map(f,N.items())))
    json.dump(dict(sorted(M.items())),open(Q+'/src/data/misure.json','w')); D={}
    for n,k in V.items():
        i=Image.open(glob.glob(F+k+'*')[0]).convert('RGBA'); a=i.getchannel('A').point(lambda x:255 if x>200 else 0); b=a.getbbox(); i=i.crop((max(0,b[0]-6),max(0,b[1]-6),min(i.width,b[2]+6),min(i.height,b[3]+10)))
        h=1300; i=i.resize((round(i.width*h/i.height),h),Image.LANCZOS); i.save(f'{Q}/public/vini/{n}.webp',quality=86,method=4); D[n]=i.width
    json.dump(D,open(Q+'/src/data/bottiglie.json','w')); print(len(M),'foto',D)
    l=Image.open(glob.glob(F+'b5173fa4ce*')[0]).convert('RGBA'); l=l.crop(l.getbbox()); print(l.size); l.thumbnail((700,700),Image.LANCZOS); l.save(Q+'/public/img/logo.webp',quality=90); l.crop((0,0,1,1))
    o=Image.open(glob.glob(F+'93b9fa5d37*')[0]).convert('RGB'); ImageOps.fit(o,(1200,630),Image.LANCZOS).save(Q+'/public/img/og.jpg',quality=84)
{'pezzi':pezzi,'foto':foto}[sys.argv[1]]()
