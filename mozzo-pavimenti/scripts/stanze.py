# Rese 3D -> immagini per il web + geometria della camera. uso: stanze.py <cartella out>
import numpy as np, json, sys, os
from PIL import Image
O = sys.argv[1]; Q = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); os.makedirs(Q + '/public/stanze', exist_ok=True); G = {}
for n in ('soggiorno', 'ingresso', 'portico'):
    if not os.path.exists(f'{O}/{n}.json'): print('manca', n); continue
    G[n] = {k: v for k, v in json.load(open(f'{O}/{n}.json')).items() if k != 'est'}
    for k in 'LRM':
        a = np.load(f'{O}/{n}-{k}.npy').astype(np.float32); a = np.clip(a, 0, 1) if k == 'M' else np.sqrt(np.clip(a / 3, 0, 1)); i = Image.fromarray((a * 255 + .5).astype('uint8')); f = f'{Q}/public/stanze/{n}-{k}.webp'
        (i.convert('L') if k == 'M' else i).save(f, quality=90 if k == 'L' else 84, method=6); print(n, k, i.size, os.path.getsize(f) // 1024, 'KB')
def tm(x): return np.clip(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0, 1) ** (1 / 2.2)
for n, g in G.items():
    L, R, M = [(lambda a: a[(np.arange(300) * a.shape[0]) // 300][:, (np.arange(480) * a.shape[1]) // 480])(np.load(f'{O}/{n}-{k}.npy').astype(np.float32)) for k in 'LRM']; m = M[..., :1]; F = L * (np.array([.3, .3, .28]) if n == 'portico' else np.array([.62, .5, .4])) * 2 + R * (.3 if n == 'portico' else 1)
    Image.fromarray((tm((L * (1 - m) + F * m) * g['esp'] * .75) * 255).astype('uint8')).resize((480, 300), Image.LANCZOS).save(f'{Q}/public/stanze/{n}-mini.webp', quality=80)
json.dump(G, open(Q + '/src/data/stanze.json', 'w'))
