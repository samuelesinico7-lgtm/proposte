# Ritaglia la valvola lungo un contorno tracciato a mano e ridisegna il marchio più grande. Uso: ritaglia.py <foto 1440px> <logo> <uscita>
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
f,lg,out=sys.argv[1:]
P=[(270,66),(340,46),(400,35),(455,30),(500,47),(560,77),(610,99),(690,102),(722,113),(760,94),(795,86),(823,97),(835,120),(838,182),(900,212),(950,247),(1000,302),(1050,352),(1090,407),(1130,452),(1158,502),(1172,560),(1170,610),(1160,655),(1200,717),(1235,767),(1280,812),(1326,850),(1344,897),(1385,922),(1425,932),(1438,950),(1436,966),(1310,1088),(1230,1158),(1150,1228),(1070,1298),(991,1361),(958,1322),(925,1272),(885,1228),(835,1185),(785,1150),(740,1172),(690,1201),(620,1231),(530,1244),(440,1230),(350,1183),(270,1108),(190,1008),(132,900),(82,780),(47,660),(27,560),(24,460),(42,340),(77,242),(122,167),(182,107),(230,80)]
q=np.array(P,float)
for _ in range(3): n=np.roll(q,-1,0); q=np.stack([.8*q+.2*n,.2*q+.8*n],1).reshape(-1,2)
m=Image.open(f).convert('RGB'); a=Image.new('L',(2880,2880)); ImageDraw.Draw(a).polygon([(x*2,y*2) for x,y in q],fill=255); a=a.resize((1440,1440),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.9))
r=m.convert('RGBA'); r.putalpha(a); b=a.getbbox(); print(b); r.crop(b).save(out+'/valvola.png')
L=Image.open(lg).convert('RGBA'); A=Image.new('L',(L.width+8,L.height+8)); A.paste(L.getchannel('A'),(4,4)); A=A.resize((A.width*6,A.height*6),Image.LANCZOS).filter(ImageFilter.GaussianBlur(3)).point(lambda v:max(0,min(255,int((v-105)*7)))); A=A.crop(A.getbbox()); g=Image.new('RGBA',A.size,(15,132,58,255)); g.putalpha(A); g.save(out+'/marchio.png')
