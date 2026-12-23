# Prepara per il web le fotografie del sito attuale. uso: python immagini.py <cartella delle foto>
import glob, json, os, shutil, sys
from PIL import Image, ImageOps

F = sys.argv[1]
Q = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N = {
    'cilindri-iso': '938b26', 'filtri': '2f4dff', 'riduttori': '9de430', 'precisione': '449ea7', 'manometri': '39f715', 'moltiplicatori': '54ace9', 'essiccatori': '9c3343', 'avviamento': '3469e3', 'chiller': '933b8f',
    'ev-singole': '83239c', 'ev-modulari': '3a06b8', 'ev-frequenza': 'd283c7', 'v-manuali': 'b5f218', 'v-meccaniche': '3d20b9', 'v-pneumatiche': 'f63e24', 'v-ritegno': 'cbeffd', 'v-sicurezza': '1d1d04',
    'cilindri-brevi': '1d4cfa', 'cilindri-guidati': '74412c', 'cilindri-gemelli': '674702', 'cilindri-blocco': 'd4b6da', 'cilindri-disegno': '1d24cf', 'pneumoidraulica': 'feff15',
    'r-rapidi': '480781', 'r-standard': '6a491e', 'r-calzamento': '71eafa', 'r-ogiva': 'c06e75', 'tubi': 'bce112',
    'elettrico': '8fea34', 'pressa': 'a1a5ea', 'espositori': '1864dc', 'profili': '6d8afc', 'magazzino': '5d1318', 'ingresso-magazzino': '1630c9', 'banco': '491737', 'sede': '17087d', 'padova': '0d4333', 'steli': '9a3dac',
    'giostra-hopper': 'fd7d5d', 'giostra-otto': '7c0a56', 'giostra-bianca': '5bcd42', 'giostra-blu': 'a67c9f', 'treno': 'ccf5e3', 'macchina': '0a194a', 'torre': '705090', 'telescopico': '2fe108', 'telescopico-chiuso': '0d843d',
    'quadro': 'fb7593', 'quadri-serbatoi': '2641b0', 'quadri-verdi': '66d725', 'pannello': '5c62a6', 'pannello-prova': 'f1c972', 'armadi': '18237a', 'valvole-fila': '15b476',
}
M = {}
for n, k in N.items():
    g = glob.glob(f'{F}/*{k}*')
    if not g:
        print('MANCA', n, k)
        continue
    i = ImageOps.exif_transpose(Image.open(g[0])).convert('RGB')
    L = [w for w in (520,) if w < i.width - 60] + [i.width]
    for w in L:
        i.resize((w, round(i.height * w / i.width)), Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp', quality=84, method=5)
    M[n] = dict(w=i.width, h=i.height, l=L)
json.dump(M, open(Q + '/src/data/misure.json', 'w'), indent=1)
shutil.copy(glob.glob(f'{F}/518b48*')[0], Q + '/public/img/marchio.png')
ImageOps.fit(Image.open(glob.glob(f'{F}/a67c9f*')[0]).convert('RGB'), (1200, 630)).save(Q + '/public/img/og.jpg', quality=85)
