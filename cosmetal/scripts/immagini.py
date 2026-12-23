# Prepara le immagini 3D per il web. uso: python immagini.py <cartella con gli originali>
import json, os, sys
from PIL import Image

F = sys.argv[1]
Q = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = {}
for n in ('casa', 'cancello', 'ringhiera', 'serramenti', 'basculante', 'grata'):
    i = Image.open(f'{F}/{n}.png').convert('RGB')
    L = [w for w in (640, 1200, 1800) if w < i.width - 100] + [i.width]
    for w in L:
        i.resize((w, round(i.height * w / i.width)), Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp', quality=82, method=5)
    M[n] = dict(w=i.width, h=i.height, l=L)
json.dump(M, open(Q + '/src/data/misure.json', 'w'), indent=1)
i = Image.open(f'{F}/casa.png').convert('RGB')
i.crop((0, 140, 2400, 1400)).resize((1200, 630), Image.LANCZOS).save(Q + '/public/img/og.jpg', quality=85)
