# Prepara le fotografie per il web. uso: python immagini.py <cartella con gli originali>
import json, os, sys
from PIL import Image

F = sys.argv[1]
Q = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N = {
    'testata-dettaglio': 'nuova-tecnorettifica-rettifica-motori.jpg',
    'pistone': 'nuova-tecnorettifica-chi-siamo.jpg',
    'albero-motore': 'nuova-tecnorettifica-ricambi-in-offerta.jpg',
    'crociera': 'nuova-tecnorettifica-contatti.jpg',
    'testata-bmw': '66ad9c-img_5951_1.jpg',
    'motore-ruggerini': 'bfa039-img_5961_1.jpg',
}
M = {}
for n, k in N.items():
    i = Image.open(os.path.join(F, k)).convert('RGB')
    L = [w for w in (640, 1080) if w < i.width] + [i.width]
    for w in L:
        i.resize((w, round(i.height * w / i.width)), Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp', quality=82, method=5)
    M[n] = dict(w=i.width, h=i.height, l=L)
json.dump(M, open(Q + '/src/data/misure.json', 'w'), indent=1)

# Il marchio originale, solo ritagliato e in formato leggero.
g = Image.open(os.path.join(F, 'ntr-logo.png')).convert('RGBA')
g = g.crop(g.getchannel('A').point(lambda a: 255 if a > 12 else 0).getbbox())
g.save(Q + '/public/img/marchio.webp', lossless=True, method=6)
print(g.size)

# Immagine per le condivisioni.
o = Image.open(os.path.join(F, N['testata-dettaglio'])).convert('RGB').resize((1200, 675), Image.LANCZOS).crop((0, 22, 1200, 652))
o.save(Q + '/public/img/og.jpg', quality=84)
