# Fotografie del sito attuale → public/img/<nome>-<larghezza>.webp. Uso: immagini.py <cartella foto>
import sys,os,glob,json
from PIL import Image
D=sys.argv[1]; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O=Q+'/public/img/'; os.makedirs(O,exist_ok=True)
N={'366767':'linea','41e734':'mani','72a40a':'punte','79ced2':'sede','afd83b':'ventaglio','becf75':'dosaggio','c11d48':'capsule','e39aad':'mazzo','90384f':'gancio','d9bc20':'marchio'}
M={}
for p,n in N.items():
    m=Image.open(glob.glob(f'{D}/{p}*')[0]); m=m.convert('RGBA') if n=='marchio' else m.convert('RGB')
    if n=='marchio': m=m.crop(m.getchannel('A').getbbox())
    L=[w for w in (480,900,1500) if w<m.width*.92]+[m.width]
    for w in L: m.resize((w,round(m.height*w/m.width)),Image.LANCZOS).save(f'{O}{n}-{w}.webp',quality=84,method=5)
    M[n]={'w':m.width,'h':m.height,'l':L}
json.dump(M,open(Q+'/src/data/misure.json','w'),separators=(',',':'))
b=Image.open(glob.glob(D+'/afd83b*')[0]).convert('RGB'); b.resize((1200,800)).crop((0,60,1200,690)).save(O+'og.jpg',quality=86); print(M['marchio'])
