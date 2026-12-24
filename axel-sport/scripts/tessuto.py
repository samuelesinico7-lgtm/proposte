# Trama delle cinture: tela di cotone con otto cuciture, attorno al grigio medio (si fonde con qualsiasi colore).
import numpy as np, os
from PIL import Image
W,H=1600,220; r=np.random.default_rng(7); y,x=np.mgrid[0:H,0:W].astype(float)
t=128+9*np.sin(x*2*np.pi/5)*np.sin(y*2*np.pi/5)+r.normal(0,5,(H,W))
t+=np.repeat(r.normal(0,3,(H//2,1)),2,0)+np.tile(r.normal(0,2.4,(1,W)),(H,1))
v=np.linspace(-1,1,H)[:,None]; t+=-46*np.abs(v)**7+13*np.exp(-((v+.55)/.42)**2)-11*np.exp(-((v-.6)/.4)**2)
for k in range(8):
    c=H*(k+1)/9; d=y-c; s=np.exp(-(d/2.1)**2); p=.5+.5*np.sin(x*2*np.pi/16+k*1.9); t+=-24*np.exp(-(d/5.2)**2)+s*(34*p**.6-8); t+=6*np.exp(-((np.abs(d)-7)/4)**2)
Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); Image.fromarray(t.clip(0,255).astype('uint8')).save(Q+'/public/cintura.webp',quality=74,method=6)
