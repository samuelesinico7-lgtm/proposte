# immagini.py <nome=file[@x0,y0,x1,y1]>... : immagini -> public/img/<nome>-<larghezza>.webp, misure.json; la prima diventa anche og.jpg
import sys,os,json
from PIL import Image,ImageOps
Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O=Q+'/public/img/'; os.makedirs(O,exist_ok=True); M={}
for k,a in enumerate(sys.argv[1:]):
    n,f=a.split('='); f,_,t=f.partition('@'); m=ImageOps.exif_transpose(Image.open(f)); m=m.convert('RGBA') if m.mode=='RGBA' and m.getchannel('A').getextrema()[0]<255 else m.convert('RGB')
    if t: x0,y0,x1,y1=(float(v) for v in t.split(',')); m=m.crop((int(x0*m.width),int(y0*m.height),int(x1*m.width),int(y1*m.height)))
    mx=min(m.width,2400); L=[w for w in (560,1000,1400,1900) if w<mx*.92]+[mx]
    for w in L: m.resize((w,round(m.height*w/m.width)),Image.LANCZOS).save(f'{O}{n}-{w}.webp',quality=84,method=5)
    M[n]={'w':mx,'h':round(m.height*mx/m.width),'l':L}
    if k==0:
        w=m.width; h=round(w*630/1200); y=max(0,(m.height-h)//2); m.convert('RGB').crop((0,y,w,min(m.height,y+h))).resize((1200,630),Image.LANCZOS).save(O+'og.jpg',quality=86)
json.dump(M,open(Q+'/src/data/misure.json','w'),separators=(',',':')); print(M)
