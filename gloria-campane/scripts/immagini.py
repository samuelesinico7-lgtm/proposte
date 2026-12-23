# Fotografie di Gloria Campane e parti del campanile in 3D (illustrazione). uso: immagini.py [torre|foto]
import json,os,sys,glob
from concurrent.futures import ThreadPoolExecutor as T
from PIL import Image,ImageOps
R='/tmp/claude-0/s/296540807345/scratchpad/'; F=R+'aziende/gloria/foto/'; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M={}
def torre():
    for n in('cima','cima-dietro','orologio','finestra','parete','porta'):
        i=Image.open(f'{R}gl/r/{n}.png')
        if i.width<2000: i=i.resize((2000,round(i.height*2000/i.width)),Image.LANCZOS)
        for w in(1000,1800): i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(f'{Q}/public/torre/{n}-{w}.webp',quality=82,method=4)
    for n in('campana','battaglio'):
        i=Image.open(f'{R}gl/r/{n}.png'); i=i.resize((round(i.width*1200/i.height),1200),Image.LANCZOS); i.save(f'{Q}/public/torre/{n}.webp',quality=86,method=4)
    print('torre', sum(os.path.getsize(f) for f in glob.glob(Q+'/public/torre/*'))//1024,'KB')
N=dict(battaglio='618f867ffb',labbro='2d4899361d',gru='233d69dbf0',fila='6beee57c99',telaio='0a19292899',campanile='1f1028cb1c',lancette='41c9dbd568',quadrante='7e995d4dad',quadrante2='b9568bdad6',ingranaggi='6968e30734',crepa='341993a697',rotta='5a5fe4e202',fonderia='1bad9ab10c',seppia='2cf34a08fb',programmatore='65863e1e4b',app='80a813acbf',analisi='1455df27fd',legno='dc5fefa7ae',legno2='f8a9e40f4e',motori='c8d3e6fc4e',cella='df73ca77ef',trento='7b383ab833',incastellatura='d8552c138a',ferro='c92ccf5bea',ferro2='50b18dada9',frecce='f07191d0a3',insieme='d53fa7d104',angelo='cfcf59cf4c',roventi='ed078ae3c0',concerto='eebc4ac8ce',notte='cb7e586f3c',torrelegno='c28fa74186',gru2='f2cd6e4dba',autogru='a353c13ac0',carillon='e60c4d037f',alberocarillon='021ce13643',arco='d5113ddd13',antip='1a1953a8cf',antip2='137e0206f7',antip3='c9b513366b',antip4='62b27406f9',oroesterno='ce263eac46',orocampana='efc7f9e893',vecchioprog='e3bf1c9f8b',motorevecchio='e20d1946d5',maniglie='f91c668873',ricondizionata='f1064c4ba3',calotta='65189ec6b1',grata='eb76123f66',cono='dc2b97309f',parziali='79aa829b79',appesa='cfff414e10',cella2='fdc3d3f5f6',citta='c59695a36e',officina='7c8ac8dd2d',x1='88c5cefa2b',x2='464b7129c3',x3='442e1f83f9',x4='875f9f7598',x5='39b9708ae2',x6='a7e6b6a5a9',x7='b2549fbbe9',x8='5cb24ea5bf',x9='4c076d8e8a',y1='9fa8b0c1fd',y2='5b781240f8',y3='823f3592d6',y4='1162ceb044',y5='012abfcad7',y6='a9c7d193af')
def foto():
    def f(a):
        n,k=a; i=ImageOps.exif_transpose(Image.open(glob.glob(F+k+'*')[0])).convert('RGB'); i.thumbnail((2200,2200),Image.LANCZOS); L=[w for w in(560,960,1440) if w<i.width*.9]+[min(i.width,2000)]
        for w in L: i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp',quality=77,method=5)
        return n,dict(w=L[-1],h=round(i.height*L[-1]/i.width),l=L)
    with T(4) as t: M.update(dict(t.map(f,N.items())))
    json.dump(dict(sorted(M.items())),open(Q+'/src/data/misure.json','w')); print(len(M),'foto')
    o=Image.open(glob.glob(F+'233d69dbf0*')[0]).convert('RGB'); ImageOps.fit(o,(1200,630),Image.LANCZOS).save(Q+'/public/img/og.jpg',quality=84)
{'torre':torre,'foto':foto}[sys.argv[1]]()
