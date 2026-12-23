# Contorno semplificato delle pietre della prima schermata (per la fisica) e misure delle miniature.
import sys,os,json,math
from PIL import Image
D=sys.argv[1]; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCELTE='155 212 280 154 182 203 161 210 139 201 199 252 254 532 527 529 283 509 281 505 527 411 196 211 213 208 534 193 517 160'.split()
def hull(P):
    P=sorted(set(P)); c=lambda o,a,b:(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]); H=[]
    for R in (P,P[::-1]):
        h=[]
        for p in R:
            while len(h)>1 and c(h[-2],h[-1],p)<=0: h.pop()
            h.append(p)
        H+=h[:-1]
    return H
O=[]
for i in dict.fromkeys(SCELTE):
    f=f'{Q}/public/img/p/{i}-240.webp'
    if not os.path.exists(f): print('manca',i); continue
    m=Image.open(f); a=m.getchannel('A').load(); P=[]
    for y in range(0,m.height,3):
        X=[x for x in range(m.width) if a[x,y]>130]
        if X: P+=[(X[0],y),(X[-1],y)]
    h=hull(P); n=14; k=[h[round(j*len(h)/n)%len(h)] for j in range(n)] if len(h)>n else h
    O.append(dict(i=i,w=m.width,h=m.height,v=[round(z,3) for p in hull(k) for z in (p[0]/m.width,p[1]/m.height)]))
json.dump(O,open(Q+'/src/data/sagome.json','w'),separators=(',',':'))
M={f[:-9]:Image.open(f'{Q}/public/img/p/{f}').size for f in os.listdir(Q+'/public/img/p') if f.endswith('-240.webp')}; json.dump(M,open(Q+'/src/data/pietremis.json','w'),separators=(',',':'))
