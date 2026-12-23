# Fotografie del sito attuale → public/img/<nome>-<larghezza>.webp. Uso: immagini.py <cartella foto>
import sys,os,glob,json
from PIL import Image,ImageChops
Image.MAX_IMAGE_PIXELS=None
D=sys.argv[1]; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O=Q+'/public/img/'
N={'e6413f':'si-50','43ec2f':'si-80','5b887c':'si-100','26db9b':'si-130','365c04':'si-180','f574db':'si-230','a4fe32':'si-280','da15db':'si-350','08cdd2':'si-450','a564a5':'si-550','0a1f79':'si-680','4b0ed3':'si-850','9fc567':'si-1000',
'06640e':'star-1','89dde6':'star-2','a1b8ac':'star-3','e05f74':'star-4','d98cf4':'star-5','09e713':'star-isola',
'e5cad6':'euro-1','9eafcc':'euro-2','8e481b':'euro-3','880e66':'euro-4','4891a5':'euro-5','2196d2':'euro-6','880f61':'euro-7','a74bf3':'euro-8',
'1be750':'vis-1','20c965':'vis-2','a39407':'vis-3','a4febf':'vis-4','73941c':'vis-5','dec337':'vis-6','381839':'vis-7','e483aa':'vis-8',
'0bf179':'magic-1','760d01':'magic-2','ab68a4':'magic-3','fa3e43':'magic-4','a2bb8a':'magic-5','50090f':'magic-6',
'6185bb':'mass-1','6842be':'mass-2','1b231c':'mass-3','dae14e':'mass-4','53ba32':'mass-5','31c8f4':'mass-6',
'88793c':'bau-1','c1b5fc':'bau-2','b39e2c':'bau-3','bae997':'bau-4','6b9d4e':'bau-5','096051':'bau-6','5d2130':'granuli','2bf103':'granuli-2','287c7c':'epoche',
'd294fe':'l-toyo','cefcf1':'l-star','905a6a':'l-euro','540a47':'l-vismec','3a8f2e':'l-magic','01ef41':'l-mass','3f56a1':'l-bausano','a6e34e':'marchio'}
M={}
for p,n in N.items():
    m=Image.open(glob.glob(f'{D}/{p}*')[0])
    if m.mode in('RGBA','LA','P'):
        m=m.convert('RGBA'); 
        if n!='marchio': b=Image.new('RGBA',m.size,'white'); b.alpha_composite(m); m=b.convert('RGB')
    else: m=m.convert('RGB')
    if m.width>3200: m=m.resize((3200,round(m.height*3200/m.width)),Image.LANCZOS)
    if n=='marchio': m=m.crop(m.getchannel('A').getbbox())
    else:
        g=m.convert('L').point(lambda v:255 if v<244 else 0); b=g.getbbox()
        if b and m.getpixel((3,3))[0]>248 and n!='epoche': q=round(m.width*.008); m=m.crop((max(0,b[0]-q),max(0,b[1]-q),min(m.width,b[2]+q),min(m.height,b[3]+q)))
    L=[w for w in (480,900,1500,2200) if w<m.width*.92]+([m.width] if m.width<=2400 else [2400]); L=[w for w in L if w<=(1500 if n.startswith('si-') else 2400)]
    for w in L: m.resize((w,round(m.height*w/m.width)),Image.LANCZOS).save(f'{O}{n}-{w}.webp',quality=84,method=5)
    M[n]={'w':m.width,'h':m.height,'l':L}
json.dump(M,open(Q+'/src/data/misure.json','w'),separators=(',',':'))
b=Image.open(O+'epoche-2400.webp').convert('RGB'); b.resize((1512,630),Image.LANCZOS).crop((156,0,1356,630)).save(O+'og.jpg',quality=86); print(len(M))
