# Maschere per cambiare luce alla fotografia aerea: cielo, finestre, alone delle finestre, distanza. uso: villa.py <cartella foto>
import sys,json,numpy as np; from PIL import Image,ImageDraw,ImageFilter
D=sys.argv[1]; Q=__file__.rsplit('/',2)[0]; a=Image.open(D+'/ec2342_966453f.jpg').convert('RGB'); W,H=a.size; k=W/1800; w,h=1400,round(1400*H/W); q=w/1800
s=np.asarray(a.resize((w,h),Image.LANCZOS)).astype(np.float32)/255; lum=s@np.array([.3,.59,.11],np.float32); yy,xx=np.mgrid[0:h,0:w]
# cielo: riempimento dall'alto delle zone chiare
c=(lum>.60)&(yy<.12*h); sky=np.zeros_like(c); sky[0]=c[0]
for y in range(1,int(.12*h)):
    r=sky[y-1]&c[y]
    for _ in range(40): r|=c[y]&(np.roll(r,1)|np.roll(r,-1))
    sky[y]=r
cr=np.interp(xx[0]/q,[0,120,340,420,500,600,700,790,1060,1150,1250,1400,1560,1700,1800],[57,66,72,60,50,59,61,69,72,50,30,24,24,32,40]); sky&=yy/q<cr[None,:]+3
T=[(793,30),(870,8),(1070,12),(1078,85),(1100,88),(1060,102),(1052,280),(1110,262),(1215,180),(1235,262),(1765,495),(1700,540),(1650,900),(1800,1020),(1800,1210),(340,1210),(318,860),(350,790),(720,730),(765,600),(705,440),(785,400),(790,95),(762,92)]
vi=Image.new('L',(w,h)); ImageDraw.Draw(vi).polygon([(x*q,y*q) for x,y in T],fill=255); v=np.asarray(vi.filter(ImageFilter.GaussianBlur(1.5))).astype(np.float32)/255
sky=np.asarray(Image.fromarray((sky*255).astype('uint8')).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.6))).astype(np.float32)/255*(1-v)
# finestre: riquadri letti sulla fotografia, pesati dove il vetro è scuro
R=[(831,148,851,272),(948,148,998,274),(824,478,848,572),(822,652,844,780),(1026,572,1054,682),(1125,602,1159,728),(1345,626,1393,745),(1550,585,1592,692),(1014,756,1046,868),(1117,806,1151,916),(1333,836,1384,938),(1534,774,1584,868),(1486,1092,1532,1196),(1222,1140,1282,1210),(1040,1166,1146,1210),(900,1196,972,1210),(396,1006,482,1200),(637,496,668,536),(702,491,723,531),(1398,402,1470,450),(1240,336,1306,378),(1620,362,1662,440),(1718,388,1800,498)]
gi=Image.new('L',(w,h)); d=ImageDraw.Draw(gi)
for r in R: d.rectangle([x*q for x in r],fill=255)
g=np.asarray(gi.filter(ImageFilter.GaussianBlur(.8))).astype(np.float32)/255*np.clip((.72-lum)/.3,0,1); g[:, :]*=1
for r,f in (((1398,402,1470,450),.07),((1240,336,1306,378),.09),((1620,362,1662,440),.1),((1718,388,1800,498),.03),((396,1006,482,1200),.75)): x0,y0,x1,y1=[int(x*q) for x in r]; g[y0-2:y1+2,x0-2:x1+2]*=f
# le case lontane: qualche luce
cas=[(62,300),(105,330),(140,318),(215,300),(262,335),(300,322),(380,330),(395,240),(655,240),(735,240),(765,235),(580,117),(1470,222),(238,214),(430,186),(690,192)]
gc=Image.new('L',(w,h)); d=ImageDraw.Draw(gc)
for x,y in cas: d.rectangle([x*q-1.4,y*q-1.6,x*q+1.4,y*q+1.6],fill=230)
g=np.maximum(g,np.asarray(gc.filter(ImageFilter.GaussianBlur(.6))).astype(np.float32)/255)
G=Image.fromarray((np.clip(g,0,1)*255).astype('uint8')); al=sum(np.asarray(G.filter(ImageFilter.GaussianBlur(r))).astype(np.float32)*f for r,f in ((9,1.2),(28,1.8),(70,2.2)))/255
yq=yy/q; dist=np.interp(yq.ravel(),[0,110,230,380,560,700],[1,.95,.6,.4,.16,0]).reshape(yy.shape)*(1-v)
Image.fromarray((np.dstack([sky,g,np.clip(al,0,1)])*255).astype('uint8')).save(Q+'/public/img/villa-m.webp',quality=88); # ogni finestra ha il suo momento: un numero per riquadro
ii=Image.new('L',(w,h),128); d=ImageDraw.Draw(ii)
for n,r in enumerate(R): d.rectangle([(r[0]-14)*q,(r[1]-14)*q,(r[2]+14)*q,(r[3]+14)*q],fill=(n*97)%256)
idf=np.asarray(ii).astype(np.float32)/255
Image.fromarray((np.dstack([dist,v,idf])*255).astype('uint8')).save(Q+'/public/img/villa-d.webp',quality=80)
for l in (1280,2000,W): a.resize((l,round(l*H/W)),Image.LANCZOS).save(f'{Q}/public/img/villa-{l}.webp',quality=82)
Image.fromarray((np.hstack([np.dstack([sky,g,np.clip(al,0,1)]),np.dstack([dist,v,lum])])*255).astype('uint8')).resize((2000,round(1000*H/W))).save('/tmp/claude-0/s/296540807345/scratchpad/sh/ma.jpg') if len(sys.argv)>2 else None
