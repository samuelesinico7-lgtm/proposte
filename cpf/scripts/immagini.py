# Fotografie ingrandite → public/img/<nome>-<larghezza>.webp. Uso: immagini.py <cartella foto grandi>
import sys,os,json
from PIL import Image
D=sys.argv[1]; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O=Q+'/public/img/'; os.makedirs(O,exist_ok=True); M={}
N={'1':'lavorazione','2':'flange','20':'telaio','21':'forgiato','22':'mandrino','3':'attrezzaggio','4':'sfera','5':'fronte','6':'serie','8':'montaggio','valvola':'valvola','marchio':'marchio'}
for p,n in N.items():
    m=Image.open(f'{D}/{p}.png'); m=m if n in('valvola','marchio') else m.convert('RGB').resize((1200,1200),Image.LANCZOS)
    L=[w for w in (300,600,900) if w<m.width*.9]+[m.width]
    for w in L: m.resize((w,round(m.height*w/m.width)),Image.LANCZOS).save(f'{O}{n}-{w}.webp',quality=82,method=5)
    M[n]={'w':m.width,'h':m.height,'l':L}
json.dump(M,open(Q+'/src/data/misure.json','w'),separators=(',',':'))
Image.open(f'{D}/2.png').convert('RGB').resize((1200,1200)).crop((0,120,1200,750)).save(O+'og.jpg',quality=86); print(M['valvola'],M['marchio'])
