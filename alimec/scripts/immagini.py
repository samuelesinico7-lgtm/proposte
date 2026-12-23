# Fotografie ufficiali Alimec. img = foto; dolci = prodotti ritagliati (raddoppiati, erano piccoli); macchine = impianti scontornati.
import json,os,glob,re
from concurrent.futures import ThreadPoolExecutor as T
from PIL import Image,ImageOps,ImageFilter
F='/tmp/claude-0/s/296540807345/scratchpad/aziende/alimec/foto/'; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N=dict(pirottini='6a3981',spirot='092290',spirot2='ff35ca',spirot3='a8553c',viola='e9d161',viola2='ef5688',lampone='5429e6',verde='9444f4',caldi='769aba',muffin='23b982',pizze='2bd428',pizze2='f29c65',distrib='3a6def',distrib2='65943d',pomodoro='115be8',biscotti='52a2de',biscotti2='2998d8',stampi='22c054',estrusore='5575be',tart='0b7e1b',robot='dbdc3e',robot2='44397f',robot3='860920',smod='8c9c29',smod2='e6b805',tappeto='584726',tappeto2='f988aa',tappeto3='cbfffd',orizz='296eab',orizz2='23bd4d',orizz3='5a7bfd',affett='1ec4c7',dosa='11661d',dosa2='964a0a',sede='708e50',pramecc='597c8f',fiera='7eb150',fiera2='761ccc',lama='1782ad',
 d_raffredda='5f7f5c',d_teglie='6555fb',d_siringa='da8b36',d_quadro='4ad7e7',d_sovra='b5404b',d_piatto='1eb7d6',d_collettore='c2c204',d_robot1='75d6df',d_robot2='c47c54',d_robot3='6af413',d_smod='e2ee03',d_rib='d1b89b',d_doppio='c93dad',d_testata='12d08d',d_piastra='807b7a',d_teglia1='977f65',d_teglia2='c20ce5',d_teglia3='f36f11',d_oriz='33313e',d_oriz2='002213',d_bis1='b96792',d_bis2='7bcf05',d_bis3='670797',d_rul1='b905c7',d_rul2='5e504b',d_tart1='effb15',d_tart2='b1a2b0',d_tart3='7e6c08',d_piz1='80d49e',d_piz2='f2f303',d_piz3='576f12',d_dis1='9c37d5',d_dis2='33aa89',d_aff1='2866e7',d_aff2='e2ca6c',d_aff3='593c90')
D=dict(cioccolato='d4500d',lampone='9528a1',viola='e5e5e2',mirtillo='867141',plum='a81655',orso='9575e2',leone='cd4235',brownie='9ee4fc',nocciola='a439c5',cupcake='3d10fc',marmo='28d957',rotolo='9adff3',caramello='092e25',vassoio='724b63',ripieno='085677',lamponato='4f977d',ciambella='43c86d',donut='d944cd',colomba='d23463',krapfen='ecd98e',cornetto='e3ad13',cornetto2='8ce00e',pandoro='2b5c4b',crostatina='94d67f',ganache='ba4e30',crostata='1f394f',gocce='c7d96f',cuore='ba8412',cuore2='6b558d',marmellata='7a69fc',zucchero='1eda5d',margherita='0ceb09',salame='68c8cc',prosciutto='3c86c4',verdure='937c77',bufala='a1a83b',sfoglia='7802f7',pir_viola='e7e0f1',pir_marrone='840e22',pir_bianco='637440',pir_verde='f2e64e',pir_oro='025a61',pir_tondo='25d5f9')
K=dict(automatica='cd5008',semi='3c8188',spirot='9778f5',robot='ede87c',smod='37925a',tappeto='922e06',teglia='1b89b3',orizzontale='15f61e',biscotti='a4d9dc',rulli='7ef24b',crostate='1f91eb',pizze='0dadd4',distributore='dd3dc1',affettatrice='3c5bcb')
def apri(k): return Image.open(glob.glob(F+k+'*')[0])
def f(a):
    n,k=a; i=ImageOps.exif_transpose(apri(k)).convert('RGB'); L=[w for w in(560,) if w<i.width*.8]+[i.width]
    for w in L: i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp',quality=82,method=4)
    return n,dict(w=L[-1],h=round(i.height*L[-1]/i.width),l=L)
def d(a):
    n,k=a; i=apri(k).convert('RGBA'); n=='crostata' and i.putalpha(i.getchannel('A').point(lambda v:0 if v<215 else min(255,(v-215)*7))); b=i.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox(); i=i.crop(b); i=i.resize((i.width*2,i.height*2),Image.LANCZOS); al=i.getchannel('A'); i=i.convert('RGB').filter(ImageFilter.UnsharpMask(1.6,70,2)); i.putalpha(al); i.save(f'{Q}/public/dolci/{n}.webp',quality=86,method=5); return n,[i.width,i.height]
def m(a):
    n,k=a; i=apri(k).convert('RGBA'); i=i.crop(i.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox()); i.save(f'{Q}/public/macchine/{n}.webp',quality=88,method=5); return n,[i.width,i.height]
for c in('img','dolci','macchine'): os.makedirs(f'{Q}/public/{c}',exist_ok=True)
with T(3) as t: json.dump(dict(t.map(f,N.items())),open(Q+'/src/data/misure.json','w')); json.dump(dict(dolci=dict(t.map(d,D.items())),macchine=dict(t.map(m,K.items()))),open(Q+'/src/data/ritagli.json','w'))
i=ImageOps.fit(apri('e9d161').convert('RGB'),(1200,630)); i.save(Q+'/public/img/og.jpg',quality=84); print(len(N),len(D),len(K))
