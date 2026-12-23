# Dalle schede del sito attuale a src/data/catalogo.json e alle foto in public/cat. uso: catalogo.py dati | foto
import json,re,sys,os,io,urllib.request as R,urllib.parse as U,unicodedata
from concurrent.futures import ThreadPoolExecutor as T
S='/tmp/claude-0/s/296540807345/scratchpad/aziende/bernardi/'; Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAT={'Tavoli':'tavoli','Sedie-poltroncine-divanetti':'sedie','Credenze':'credenze','Vetrine':'credenze','Dispense':'credenze','Como-e-comodini':'notte','Settimanali-e-cassettiere':'notte','Letti':'notte','Armadi':'notte','Camere-complete':'notte','Scrivanie-e-scrittoi':'studio','Librerie':'studio','Porta-TV':'soggiorno','Tavolini':'soggiorno','Mobili-da-entrata':'soggiorno','Armadietti':'soggiorno','Mobili-in-svendita':'sconto','Mobili-vecchi':'antichi'}
def slug(x): return re.sub(r'-+','-',re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFKD',x.lower()).encode('ascii','ignore').decode())).strip('-')
def dati():
    L=json.load(open(S+'schede.json')); O=[]; vis=set(); fuori=0
    for r in L:
        tt=r['tit']; dd=r['des']
        if re.search(r'\bvendut[oaie]\b',tt,re.I) or re.search(r'^.{0,60}\bvendut[oaie]\b',dd,re.I): fuori+=1; continue
        pr=re.search(r'[Ee]uro\s*(\d[\d.]*)(?:,\d\d)?|€\s*(\d[\d.]*)',tt+' '+dd); pr=int((pr.group(1) or pr.group(2)).replace('.','')) if pr else None
        tit=re.sub(r'\s*-?\s*[Ee]uro\s*[\d.,]+.*$','',tt).strip(' -'); cod=re.sub(r'\s+',' ',r['cod']).strip(); inp='uro' in cod; cod=re.sub(r'\s*-?\s*[Ee]uro.*$','',cod).strip(' -')
        dd=re.sub(r'\(?\s*(?:[Vv]edi|cfr\.?)[^.()]*?(?:in questa(?: stessa)? pagina|ad inizio pagina|qui sopra|qui sotto|sopra|sotto)[^.()]*\)?','',dd); dd=re.sub(r'(?:Possibili ambientazioni|Foto di|Alcune foto|Nelle foto).{0,160}?:\s*$','',dd).strip(); dd=re.sub(r'\s+([.,;:])',r'\1',re.sub(r'\s+',' ',dd))
        fr=re.split(r'(?<=[a-zà-ù)\d]\.)\s+(?=[A-ZÈ])',dd); corto=''
        for f in fr:
            if re.search(r'elaborazion|in questa pagina|qui sotto|clicca|vedi ',f,re.I): continue
            if len(corto)+len(f)>620 and corto: break
            corto+=(' ' if corto else '')+f
        corto=corto[:900]; tx=(tit+' '+dd[:500]).lower()
        le=[n for n,k in (('noce',r'\bnoce\b'),('ciliegio','ciliegio'),('rovere','rovere'),('ulivo','ulivo'),('olmo','olmo'),('laccato','laccat')) if re.search(k,tit.lower())] or [n for n,k in (('noce',r'\bnoce\b'),('ciliegio','ciliegio'),('rovere','rovere'),('ulivo','ulivo'),('olmo','olmo'),('laccato','laccat')) if re.search(k,tx)][:2]
        mi=re.search(r'(\d{2,3}(?:,\d)?)\s*[x×]\s*(\d{2,3}(?:,\d)?)(?:\s*[x×]\s*(\d{2,3}(?:,\d)?)\s*h?)?',tit+' | '+dd); mi=' × '.join(g for g in mi.groups() if g)+' cm' if mi else None
        c=CAT.get(r['cat']); s=slug((cod+' ' if cod else '')+tit)[:80].strip('-')
        if s in vis: continue
        vis.add(s); foto=[(u,int(w or 0),int(h or 0)) for u,w,h in r['foto']]
        O.append(dict(s=s,c=c,sub=r['cat'],k=cod,t=tit,d=corto,l=le,m=mi,p=pr if c in('sconto','antichi') or inp or re.search('[Ee]uro',tt) else None,a=bool(re.search(r'allungabil|apribil|allungh|prolungh',tx)) and c in('tavoli','sconto'),f=foto[:4]))
    print(len(O),'articoli, esclusi venduti',fuori); json.dump(O,open(S+'scelti.json','w'),ensure_ascii=False)
def foto():
    from PIL import Image,ImageOps
    O=json.load(open(S+'scelti.json')); os.makedirs(S+'orig',exist_ok=True); D=Q+'/public/cat/'
    def f(a):
        s,i,u=a; g=f'{S}orig/{s}-{i}.jpg'
        try:
            if not os.path.exists(g): b=R.urlopen(R.Request(U.quote(u,safe=':/%'),headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read(); open(g,'wb').write(b)
            m=ImageOps.exif_transpose(Image.open(g)).convert('RGB'); k=m.copy(); k.thumbnail((1100,1100),Image.LANCZOS); k.save(f'{D}{s}-{i}.webp',quality=70,method=5); r=(s,i,k.width,k.height)
            if i==0: m.thumbnail((520,520),Image.LANCZOS); m.save(f'{D}{s}-p.webp',quality=68,method=5)
            return r
        except Exception as e: return (s,i,0,0,str(e))
    with T(8) as t: X=list(t.map(f,[(r['s'],i,x[0]) for r in O for i,x in enumerate(r['f'])]))
    M={(x[0],x[1]):x[2:4] for x in X if x[2]}; print(len(M),'foto, errori',[x for x in X if not x[2]][:5])
    for r in O: r['f']=[[i,*M[(r['s'],i)]] for i in range(len(r['f'])) if (r['s'],i) in M]
    json.dump([r for r in O if r['f'] and r['f'][0][0]==0],open(Q+'/src/data/catalogo.json','w'),ensure_ascii=False,separators=(',',':'))
{'dati':dati,'foto':foto}[sys.argv[1]]()
