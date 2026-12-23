# Toglie il fondo bianco alle presse (isnet + bordo esterno) → si-<t>-<larghezza>.webp trasparenti. Uso: ritaglia.py <modello.onnx> <parte> <parti>
import sys,os,glob,numpy as np,onnxruntime as ort
from PIL import Image,ImageFilter,ImageDraw
O=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/public/img/'; k,n=int(sys.argv[2]),int(sys.argv[3])
so=ort.SessionOptions(); so.intra_op_num_threads=1; s=ort.InferenceSession(sys.argv[1],so,providers=['CPUExecutionProvider'])
for t in [50,80,100,130,180,230,280,350,450,550,680,850,1000][k::n]:
    im=Image.open(f'{O}si-{t}-1500.webp').convert('RGB'); w,h=im.size; q=Image.new('RGB',(w+120,w+120),'white'); q.paste(im,(60,60))
    x=np.asarray(q.resize((1024,1024),Image.LANCZOS)).astype('f4')/255-.5; y=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0][0,0]; y=(y-y.min())/(y.max()-y.min())
    m=np.asarray(Image.fromarray((y*255).astype('u1')).resize(q.size,Image.LANCZOS).crop((60,60,60+w,60+h))).astype('f4')/255
    # Bianco collegato al bordo e lontano dalla macchina = fondo certo; tutto ciò che è colorato = macchina certa.
    g=np.asarray(im.convert('L')).astype('f4'); f=Image.fromarray(((g>250)*255).astype('u1')); f2=Image.new('L',(w+2,h+2),255); f2.paste(f,(1,1)); ImageDraw.floodfill(f2,(0,0),128); fondo=np.asarray(f2)[1:-1,1:-1]==128
    a=np.where(fondo,np.where(m>.5,1,0),1.); a=np.where((g>236)&(m<.3)&fondo,0,a)
    A=Image.fromarray((a*255).astype('u1')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(.8)); o=im.convert('RGBA'); o.putalpha(A)
    for l in (480,900,1500): o.resize((l,round(h*l/w)),Image.LANCZOS).save(f'{O}si-{t}-{l}.webp',quality=86,alpha_quality=95)
# Gli spazi vuoti dentro la macchina (bianco puro, più di 350 punti) diventano trasparenti.
from scipy import ndimage as N
for t in [50,80,100,130,180,230,280,350,450,550,680,850,1000][k::n]:
    m=Image.open(f'{O}si-{t}-1500.webp'); a=np.asarray(m).copy(); v=(a[...,:3].min(2)>=253)&(a[...,3]>200); L,c=N.label(N.binary_opening(v,iterations=2)); s=N.sum(L>0,L,range(1,c+1)); z=np.isin(L,[i+1 for i,q in enumerate(s) if q>350]); z=N.binary_dilation(z,iterations=3)&(a[...,:3].min(2)>=225)
    A=Image.fromarray(np.where(z,0,a[...,3]).astype('u1')).filter(ImageFilter.GaussianBlur(.7)); m=Image.fromarray(a); m.putalpha(A)
    for l in (480,900,1500): m.resize((l,round(m.height*l/m.width)),Image.LANCZOS).save(f'{O}si-{t}-{l}.webp',quality=86,alpha_quality=95)
