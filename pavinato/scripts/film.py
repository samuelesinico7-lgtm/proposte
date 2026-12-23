# Fotogrammi 3D -> public/film/{d,m}. Se un fotogramma non c'è ancora usa il più vicino. uso: film.py <cartella sorgente> <N>
import sys,os,glob
from concurrent.futures import ProcessPoolExecutor as T
from PIL import Image
Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D,N=sys.argv[1],int(sys.argv[2]); E=sorted(int(os.path.basename(f)[:3]) for f in glob.glob(D+'/*.png'))
def f(n):
    k=min(E,key=lambda e:abs(e-n)); i=Image.open(f'{D}/{k:03d}.png').convert('RGBA')
    for c,w,q in(('d',1200,80),('m',720,74)):
        p=f'{Q}/public/film/{c}/{n:03d}.webp'; (i if w==i.width else i.resize((w,w),Image.LANCZOS)).save(p,quality=q,alpha_quality=88,method=4)
if __name__=='__main__':
    [os.makedirs(f'{Q}/public/film/{c}',exist_ok=True) for c in 'dm']
    with T(3) as t: list(t.map(f,range(N)))
    print(len(E),'veri su',N,{c:sum(os.path.getsize(x) for x in glob.glob(f'{Q}/public/film/{c}/*'))//1024 for c in 'dm'},'KB')
