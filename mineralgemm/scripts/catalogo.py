# Dal catalogo del sito attuale a src/data/pietre.json: nomi puliti, provenienza, misure. Uso: catalogo.py <catalogo.json>
import json,re,sys,unicodedata,os
L=json.load(open(sys.argv[1])); Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAT={'minerali':('minerali',''),'fossili':('fossili',''),'gemme':('gemme',''),'pietre-burattate-lavorate--tumbled-stones':('pietre-burattate',''),'sfere-in-pietra-dura':('oggetti','Sfera'),'oggettistica-in-pietra-dura':('oggetti',''),'vetrine':('oggetti',''),'bracciali-in-pietra-dura':('bracciali','Bracciale'),'collane':('collane','Collana'),'pendenti-in-pietra-dura':('pendenti','Pendente'),'pendolini-in-pietra-dura':('pendolini','Pendolino'),'orecchini':('orecchini','Orecchini'),'anelli':('anelli','Anello')}
VIA={'579','414','399b','440','344','313','336','545','264','293'}
SOLO={'277':'minerali','535':'minerali','438':'oggetti','437':'oggetti','436':'oggetti','425':'oggetti','294':'oggetti','424':'oggetti'}
N={'552':'Anello con pietra di luna','316':'Anello con due cuori in topazio azzurro','317':'Anello trilogy in ametista','337':'Anello in topazio azzurro con zirconi','338':'Anello con due ametiste e zirconi','405':'Anello in ametista con zirconi',
'571':'Bracciale in amazzonite','557':'Bracciale in ossidiana nera e argento','125':'Bracciale in ambra','345':'Coppia di bracciali You and Me','352':'Bracciale in quarzo tormalinato','137':'Bracciale in agata di fuoco','380':'Bracciale in agata di fuoco','128':'Bracciale in prehnite','238':'Bracciale in dumortierite','265':'Bracciale con perle e ametista','266':'Bracciale con perle e lapislazzuli','236':'Bracciale in diaspro dalmata','233':'Bracciale in lapislazzuli','450':'Bracciale in pietra paesina','306':'Bracciale in neolite','351':'Bracciale in acquamarina e morganite','462':'Bracciale in euchlorite','464':'Bracciale in agata corniola',
'550':'Collana di perle di fiume','549':'Collana di perle di fiume e calcedonio','503':'Collana con cuore in quarzo rosa','502':'Collana con cuore in diaspro rosso','248':'Collana in morganite e acquamarina','272':'Collana in onice nero',
'354':'Dente di megalodonte','521':'Dente di mosasauro','533':'Bivalve fossile','275':'Grande ammonite','432':'Ammonite iridescente','433':'Ammonite tagliata in coppia',
'512':'Tormalina policroma, coppia','507':'Cianite blu','506':'Diaspro riolite','283':'Celestina','280':'Pirite','288':'Apofillite con stilbite rosa','286':'Fluorite','371':'Epidoto, esemplare grande','254':'Amazzonite con epidoto','277':'Quarzo cristallo di rocca','149':'Ambra grezza','535':'Sfere Moqui, coppia','534':'Rosetta di calcedonio','530':'Shungite grezza Élite','524':'Barite','158':'Granato grezzo','424':'Diaspro desertico, forma libera','436':'Sfera in quarzo rosa','437':'Sfera in diaspro riolite','438':'Sfera in diaspro desertico',
'578':'Quadro in madreperla','580':'Ametista su base in agata','523':'Cuore in ossidiana arcobaleno','501':'Delfino in fluorite','294':'Sfera in shungite, 15 cm','431':'Tartaruga in ossidiana e madreperla','430':'Geode di agata con presepe','429':'Prisma in fluorite','428':'Obelisco in lapislazzuli','425':'Sfera in celestina','314':'Leone in lapislazzuli','335':'Scatola con 24 minerali del Madagascar','160':'Labradorite tonda','245':'Agata a sfera','225':'Orecchio scolpito in agata','311':'Fascia in giada e quarzo','228':'Piramide in quarzo','144':'Piramide in quarzo rosa','422':'Sfera in corniola','411':'Sfera in ametista','410':'Sfera in shungite','562':'Mobile vetrina con cassetto','282':'Mobile in legno vintage','561':'Vetrina portatile con faro',
'427':'Orecchini in madreperla','426':'Orecchini in ambra','167':'Orecchini in corallo','271':'Orecchini in madreperla e argento','164':'Orecchini in ambra e argento','471':'Orecchini in rubino','470':'Orecchini in zaffiro blu',
'585':'Pendente in labradorite','584':'Pendente in petersite','583':'Pendente in ametista grezza','582':'Pendente in labradorite a forma di ammonite','560':'Pendente in apatite blu','555':'Pendente in opale nobile','548':'Pendente in shungite, punta in alto','547':'Pendente in shungite, punta in basso','546':'Pendente in shungite, tondo','544':'Pendente in madreperla e foglia d\'argento','542':'Pendente in septaria','540':'Cuore in occhio di bue','538':'Cuore in ametista','537':'Cuore in neolite','447':'Pendente in ambra','446':'Pendente in ambra grezza','445':'Cuore in malachite','444':'Cornetto in corallo','443':'Pendente in agata, fetta','435':'Stella in agata corniola','413':'Pendente in quarzo rosa','134':'Fiore in madreperla','347':'Pendente in occhio di tigre','207':'Pendente in pietra del sole','416':'Pendente in fluorite',
'131':'Pendolino in lapislazzuli','197':'Pendolino in ossidiana nera','397':'Pendolino in cristallo di rocca','399':'Pendolino in pietra del sole',
'500':'Pietra di luna, tonalità calda','498':'Cianite blu','482':'Zoisite con rubino','476':'Zoisite con rubino, piatta','481':'Quarzo rutilato','473':'Diaspro rosso, fetta','475':'Agata corniola, piatta','202':'Ossidiana nobile','204':'Diaspro oceanico','208':'Iolite','281':'Azzurrite e malachite','291':'Acquamarina','161':'Labradorite con foro','198':'Agata con quarzo','201':'Ferro tigre, piatto','258':'Ossidiana nera, piatta','212':'Apatite, piatta','478':'Fluorite, 4 cm','477':'Agata di fuoco, piatta','483':'Quarzo con ossido nero','486':'Mangano calcite'}
MIS={'557':'pietra da 27,8 mm','354':'6 × 9 cm, spessore 2 cm','521':'8 × 3 cm','429':'base 4 cm, altezza 12 cm','428':'base 2 × 2 cm, altezza 10 cm','314':'10 × 3 × 4 cm','294':'diametro 15 cm','378':'35 × 22 mm','379':'35 × 22 mm','346':'4,6 cm','291':'da 20 a 30 mm'}
POSTI=[('Madagascar','Madagascar'),('Per[uù]|Per\\?','Perù'),('Brasile','Brasile'),('Marocco','Marocco'),('India\\b|india\\b','India'),('Pakistan','Pakistan'),('Sud Africa','Sudafrica'),('Me[xs]+s?ico|mexico|Chiapas','Messico'),('Karelia|Russia','Russia'),('Australia','Australia'),('Etiopia','Etiopia'),('Mali\\b','Mali'),('Cina\\b','Cina'),('Colu?ombia|Columbia','Colombia'),('Spagna','Spagna'),('Sardegna|nord Italia','Italia'),('Argentina','Argentina'),('Botswana','Botswana'),('Mal(a|)wi','Malawi'),('Bolivia','Bolivia'),('Mar Baltico|mar Baltico','Mar Baltico'),('California','Stati Uniti'),('Tanzania','Tanzania')]
def slug(s): return re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode()).strip('-')
def nome(p,t):
    if p['id'] in N: return N[p['id']]
    n=re.sub(r'#|\(.*?\)|loc\..*|provi?e?n[de]*.*$','',p['nome'],flags=re.I); n=re.sub(r'^(braccial[ei]|collana|collane|orecchin[oi]|pend[ea]n[et]+e?|pendent[ei]|pendolin[oi]|sfera)\b\s*(in\b|i\b)?\s*','',n.strip(),flags=re.I).strip(' ,.')
    for a,b in (('ditigre','di tigre'),('delsole','del sole'),('Ameteista','ametista'),('Blù','blu'),('blù','blu'),('Fumè|fumé','fumé'),('D\'Orata','dorata'),('EMATITE','ematite'),('Localit.*','')): n=re.sub(a,b,n)
    n=n.lower(); n=re.sub('mongolia','Mongolia',n); n=re.sub('botswana','Botswana',n); n=re.sub('canada','Canada',n)
    r=f"{t} in {n}" if t else n; return r[0].upper()+r[1:]
def misura(d):
    d=d.replace('°','').replace(' * ','*'); m=re.search(r'(\d+[.,]?\d*)\s*(?:[xX*/]|cm x)\s*(?:H\s*)?(\d+[.,]?\d*)(?:\s*[xX]?\s*(?:H\s*)?(\d+[.,]?\d*))?\s*(mm|cm|xcm)',d)
    if m:
        a=[x.replace('.',',') for x in m.groups()[:3] if x]; s='/' if re.search(r'\d/\d',m[0]) else ' × '; return (f"da {a[0]} a {a[1]} " if s=='/' else s.join(a)+' ')+m[4].replace('xcm','cm')
    m=re.search(r'(\d+[.,]?\d*)\s*(mm|cm)\b',d); return f"{m[1].replace('.',',')} {m[2]}" if m else ''
R=[]; visti=set(); usati=set()
for p in L:
    i=p['id']
    if i in VIA or i in visti: continue
    c,t=CAT[p['cat']]; c=SOLO.get(i,c); visti.add(i); d=re.sub(r'\s+',' ',p['desc']); tt=p['nome']+' '+d
    o=next((b for a,b in POSTI if re.search(a,tt)),'')
    if i=='554': o='Tanzania'
    if i=='322': o='Canada'
    if i in('582',): o='Madagascar'
    if i=='535': o='Messico'
    n=nome(p,t); m=misura(d); nota=[]
    if re.search('restaurato',d): nota.append('Restaurato')
    if re.search(r'argento|arg\.|argeento',d,re.I): nota.append(('Chiusura in argento' if 'chiusura' in d else 'Montatura in argento') if 'mista' not in d else 'Montatura in argento e metallo')
    elif re.search('acciaio',d): nota.append('Montatura in acciaio')
    if re.search('elastico',d) : nota.append('Su elastico')
    k=re.search(r'dito \D*(\d+)|misura di (\d+)',d)
    if c=='anelli' and k: nota.append(f'Misura {k[1] or k[2]}'); m=''
    if re.search('ritiro a mano',d): nota.append('Ritiro in negozio')
    if re.search('spedizione e? ?da concordare',d): nota.append('Spedizione da concordare')
    if re.search('per collezionisti',d): nota.append('Raro, per collezionisti')
    if re.search('trattat',tt) : nota.append('Pietra trattata')
    if re.search('produzione',d): nota.append('Di nostra produzione')
    m=MIS.get(i,m)
    if (c=='bracciali' and i not in MIS or i in ('550','272','142','551','339')) and m and re.search('pall?in|8 mm',d,re.I) : m='sfere '+('' if m.startswith('da') else 'da ')+m
    s=slug(n); 
    if s in usati: s+='-'+i
    usati.add(s); R.append(dict(id=i,s=s,n=n,c=c,o=o,m=m,p=round(p['prezzo'],2),k=nota))
json.dump(R,open(Q+'/src/data/pietre.json','w'),ensure_ascii=False,separators=(',',':'))
from collections import Counter; print(len(R),Counter(r['c'] for r in R)); print(Counter(r['o'] for r in R))
for r in R: print(r['id'],r['n'],'|',r['o'],'|',r['m'],'|',r['p'],'|',', '.join(r['k']))
