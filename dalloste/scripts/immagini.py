# Prepara le immagini 3D per il web. uso: python immagini.py <cartella con gli originali>
import json, os, sys
from PIL import Image, ImageOps, ImageEnhance

F = sys.argv[1]
Q = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = {}

def salva(n, i, q=80):
    L = [w for w in (640, 1200) if w < i.width] + [i.width]
    for w in L:
        i.resize((w, round(i.height * w / i.width)), Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp', quality=q, method=5)
    M[n] = dict(w=i.width, h=i.height, l=L)

apri = lambda n: Image.open(f'{F}/{n}.png')
f = apri('facciata').convert('RGB')
salva('facciata', f, 84)
f.crop((40, 40, 940, 940)).save(f'{Q}/public/img/intonaco.webp', quality=78)
for n in ('stanza0', 'stanza1', 'stanza2', 'porta', 'portoncino'):
    salva(n, apri(n).convert('RGB'))
a = apri('angolo')
salva('angolo', a.crop(a.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()), 88)
for n in ('scuro', 'retro'):
    i = apri(n)
    i = i.crop(i.getchannel('A').point(lambda v: 255 if v > 200 else 0).getbbox())
    salva(n, i, 86)

# Campioni di colore, ricavati dalla stessa tavola.
c = apri('campione').convert('L')
c = ImageOps.autocontrast(c, 1)
for n, a, b, m in (('naturale', '#8a5427', '#d9a566', '#b87c42'), ('noce', '#2f1a10', '#7d4f31', '#55331f'), ('verde', '#123d2c', '#215f47', '#1a4f3a'), ('bianco', '#d9d9d3', '#fbfbf8', '#efefea')):
    ImageOps.colorize(c, a, b, m).resize((450, 600), Image.LANCZOS).save(f'{Q}/public/img/tinta-{n}.webp', quality=82)

json.dump(M, open(Q + '/src/data/misure.json', 'w'), indent=1)
f.crop((560, 180, 2400, 1146)).resize((1200, 630), Image.LANCZOS).save(Q + '/public/img/og.jpg', quality=84)
