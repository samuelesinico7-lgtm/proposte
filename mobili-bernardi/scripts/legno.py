# Venatura di noce ricavata da un tronco virtuale tagliato in tavole (toni di grigio: il colore lo dà la finitura nel browser).
import numpy as np,sys,os
from PIL import Image,ImageFilter
Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); rn=np.random.default_rng(7)
def rum(h,w,sy,sx,ott=4):
    o=np.zeros((h,w)); a=1; t=0
    for k in range(ott):
        n=rn.random((max(2,int(sy*2**k))+2,max(2,int(sx*2**k))+2)); im=np.asarray(Image.fromarray((n*255).astype('uint8')).resize((w,h),Image.BICUBIC)).astype(float)/255; o+=a*im; t+=a; a*=.5
    return o/t
def tavola(h,w,cent,forza):   # h,w in px, 800 px/m ; asse lungo = x
    y=(np.arange(h)[:,None]/h-.5)*1.0; x=np.arange(w)[None]/w
    prof=.10+.34*(rum(h,w,1,3,2)-.5)+.12*np.sin(x*3.1+cent*9)     # quota del taglio rispetto al midollo
    r=np.sqrt((y-cent*.6)**2*1.5+prof**2+.004)+.030*(rum(h,w,3,5,4)-.5)
    an=r*17+.7*rum(h,w,4,7,3); f=an%1; vena=np.where(f<.80,f/.80,(1-f)/.20)**1.5
    fig=rum(h,w,2,5,3); fib=rum(h,w,h/5,w/150,2); por=(rum(h,w,h/2.4,w/46,1)>.76)*rum(h,w,6,9,2)
    return .60-.24*vena*forza-.22*(fig-.5)*2*.6+.12*(fib-.5)*2-.16*por
def piano(W,H,larg):
    o=np.zeros((H,W)); y=0; i=0
    while y<H:
        h=min(H-y,int(larg*(.82+.4*rn.random()))); h=H-y if H-y-h<larg*.45 else h
        t=tavola(h,W,(rn.random()-.5)*.9,.75+.5*rn.random())+(rn.random()-.5)*.13; t=t[:,::-1] if i%2 else t; t[:2]-=.10; o[y:y+h]=t; y+=h; i+=1
    return o
def salva(a,n,q=82): a=np.clip(a,0,1); m=Image.fromarray((a*255).astype('uint8')); m.save(f'{Q}/public/img/{n}.webp',quality=q,method=6); print(n,m.size,os.path.getsize(f'{Q}/public/img/{n}.webp')//1024,'KB',a.mean().round(2),a.std().round(3))
salva(piano(2048,1024,170),'legno-piano'); salva(tavola(512,1024,.95,.55),'legno-gamba')
g=np.asarray(Image.open(f'{Q}/public/img/legno-piano.webp').convert('L')).astype(float)/255; c=[(40,18,9),(96,48,22),(150,84,42),(190,122,70)]; k=np.array(c); z=np.clip((g-.15)/.65,0,1)*3; i=np.minimum(z.astype(int),2); f=(z-i)[...,None]; Image.fromarray((k[i]*(1-f)+k[i+1]*f).astype('uint8')).save('/tmp/claude-0/s/296540807345/scratchpad/sh/l.jpg',quality=90)
