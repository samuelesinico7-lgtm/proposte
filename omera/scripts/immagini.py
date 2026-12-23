# Fotografie ufficiali Omera: tagli e misure per il web; salone = i render delle macchine cuciti in un'unica sala; prove = disegni prima/dopo.
import json,os,glob
from concurrent.futures import ThreadPoolExecutor as T
from PIL import Image,ImageOps
import numpy as np
F='/tmp/claude-0/s/296540807345/scratchpad/aziende/omera/foto/'; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M={}
def apri(k): return ImageOps.exif_transpose(Image.open(glob.glob(F+k+'*')[0])).convert('RGB')
N=dict(bordo='327348',stampato='7ff5eb',robot='b51681',linea1='756f5f',linea2='accce0',linea3='304dc0',sede='c8c4ce',sede2='48c3c8',atrio='c1c4b7',brindisi='8a62f3',sala75='75532a',palco75='7d11e7',gigant='77f91a',gigant2='56d860',riunione='40a186',r400='a82dca',orizzontale='71914e',stand='f9ca96',scale='2732fa',r1600='de68ef',dita='bab992',opi200='f84dd2')
N.update({'r-rifil':'e6d012','r-idr':'cec901','r-idr-dm':'211bce','r-idr-cdc':'a89b36','r-mec':'c012e9','r-mec-dm':'413786','r-mec-cdc':'51b2e6','r-lin':'fb9a72'})
def f(a):
    n,k=a; i=apri(k); i.thumbnail((2400,2400),Image.LANCZOS); L=[w for w in(560,960,1440) if w<i.width*.9]+[min(i.width,2200)]
    for w in L: i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp',quality=80,method=4)
    return n,dict(w=L[-1],h=round(i.height*L[-1]/i.width),l=L)
def salone():
    P=[('e6d012',20,1130),('cec901',130,1130),('c012e9',30,1290),('39fa47',1180,2150),('9df666',590,2150)]; SO=170; X=[]; x=0; pz=[]
    for k,a,b in P: X.append(x); x+=b-a-SO
    W=x+SO; o=np.zeros((900,W,3)); p=np.zeros((1,W,1))
    for (k,a,b),x0 in zip(P,X):
        i=np.asarray(apri(k).resize((2150,900)).crop((a,0,b,900)),float); w=np.ones(b-a); r=.5-.5*np.cos(np.linspace(0,np.pi,SO))
        if x0: w[:SO]=r
        if x0!=X[-1]: w[-SO:]=r[::-1]
        w=w[None,:,None]; o[:,x0:x0+b-a]+=i*w; p[:,x0:x0+b-a]+=w; pz.append((round(100*(x0+(SO/2 if x0 else 0))/W,2),round(100*(b-a-SO)/W,2)))
    m=Image.fromarray((o/p).clip(0,255).astype('uint8')); m.save(Q+'/public/img/salone.webp',quality=84,method=5); m.resize((W*560//900,560),Image.LANCZOS).save(Q+'/public/img/salone-m.webp',quality=80,method=5); print('salone',W,pz)
def prove():
    D=json.load(open('/tmp/claude-0/s/296540807345/scratchpad/aziende/omera/esempi.json')); os.makedirs(Q+'/public/prove',exist_ok=True); no=0
    J=json.load(open('/tmp/claude-0/s/296540807345/scratchpad/aziende/omera/foto.json')); per={u.split('/')[-1]:p for u,p in J.items()}; S=[]
    CH={'Pezzo da lavorare:':'pezzo','Materiale:':'mat','Lavorazioni eseguite:':'lav','Ciclo di lavoro:':'ciclo'}
    for slug,L in D:
        k=next(i for i,x in enumerate(L) if x=='Pezzo da lavorare:'); j=max(i for i in range(k) if L[i]=='.'); L=L[j+1:]; e=next((i for i,x in enumerate(L) if x.startswith('IMG') and not __import__('re').search(r'[A-Z]-\d',x)),len(L)); L=L[:e]
        pz=[]; cur=None; var=None; i=0
        while i<len(L):
            x=L[i]
            if x in CH:
                if CH[x] in var: var=dict(t=''); cur['v'].append(var)
                if i+1<len(L) and L[i+1] not in CH and not L[i+1].startswith('IMG'): var[CH[x]]=L[i+1]; i+=1
            elif x.startswith('IMG'):
                n=x[4:]; p=per.get(n); 
                if p is None: p=next((q for u,q in J.items() if n.split('.')[0]+'.' in u),None)
                if p:
                    d=n.split('.')[0]; Image.open(p).convert('RGB').save(f'{Q}/public/prove/{d}.webp',quality=86,method=5)
                    if d not in cur['img']: cur['img'].append(d)
                else: no+=1
            elif i+1<len(L) and L[i+1].startswith('Produzion') or (i+1<len(L) and L[i+1].startswith(('Preparazione','Assemblaggio')) and not x.isupper()): cur=dict(n=x,d=L[i+1],v=[],img=[]); pz.append(cur); var=dict(t=''); cur['v'].append(var); i+=1
            elif cur is not None and x not in('.',) :
                if var and len(var)>1: var=dict(t=x); cur['v'].append(var)
                else: var['t']=(var['t']+' '+x).strip()
            i+=1
        S.append(dict(id=slug,pezzi=pz))
    json.dump(S,open(Q+'/src/data/esempi.json','w'),ensure_ascii=False,indent=0); print('prove',[(s['id'],len(s['pezzi']),sum(len(p['img']) for p in s['pezzi'])) for s in S],'mancano',no)
os.makedirs(Q+'/public/img',exist_ok=True)
with T(4) as t: M.update(dict(t.map(f,N.items())))
json.dump(dict(sorted(M.items())),open(Q+'/src/data/misure.json','w')); salone(); prove(); print(len(M),{k:(v['w'],v['h']) for k,v in M.items()})
o=apri('327348'); ImageOps.fit(o,(1200,630),Image.LANCZOS).save(Q+'/public/img/og.jpg',quality=84)
