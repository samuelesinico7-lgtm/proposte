# Prepara i cassetti 3D per il web. uso: python immagini.py <cartella con gli originali>
import json, os, sys
from PIL import Image

F = sys.argv[1]
Q = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = {}
for n in ('utensileria', 'abrasivi', 'antinfortunistica', 'viteria', 'arredamento', 'ferramenta'):
    i = Image.open(f'{F}/{n}.png')
    i = i.crop(i.getchannel('A').point(lambda v: 255 if v > 200 else 0).getbbox())
    i = i.crop((3, 3, i.width - 3, i.height - 3))
    L = [w for w in (640, 1100) if w < i.width - 60] + [i.width]
    for w in L:
        i.resize((w, round(i.height * w / i.width)), Image.LANCZOS).save(f'{Q}/public/img/{n}-{w}.webp', quality=84, method=5)
    M[n] = dict(w=i.width, h=i.height, l=L)
json.dump(M, open(Q + '/src/data/misure.json', 'w'), indent=1)
o = Image.new('RGB', (1200, 630), '#dfe6f2')
i = Image.open(f'{F}/utensileria.png')
i = i.resize((960, round(i.height * 960 / i.width)), Image.LANCZOS)
o.paste(i, (120, -5), i)
o.save(Q + '/public/img/og.jpg', quality=85)
