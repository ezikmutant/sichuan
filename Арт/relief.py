"""Generate cartographic albedo directly from Terrarium elevation samples and Natural Earth vectors."""
from pathlib import Path
import math,json,base64
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
out=Path(__file__).resolve().parent
src=out.parents[1]/'Источники'
S=3072
rng=np.random.default_rng(907)
def project(lon,lat,*_):
 return ((lon/360*256+128-197)*S/9,(128*(1-math.asinh(math.tan(math.radians(lat)))/math.pi)-101)*S/9)
def line(pts):return [project(*p) for p in pts]
def norm(a):return np.asarray(a,np.float32)/255
def clip(v):return np.clip(v,0,1)
def noise(n,m=None):return norm(Image.fromarray(rng.integers(0,256,(m or n,n),dtype='uint8')).resize((S,S),Image.Resampling.BICUBIC))-.5
z=np.empty((4608,4608),np.float32)
for y in range(18):
 for x in range(18):
  a=np.asarray(Image.open(src/f'dem9/{x+394}-{y+202}.png'),dtype=np.float32)
  z[y*256:y*256+256,x*256:x*256+256]=a[:,:,0]*256+a[:,:,1]+a[:,:,2]/256-32768
H=Image.fromarray(np.uint8(np.clip(z/30,0,255))).resize((S,S));del z
def smooth(r):return norm(H.filter(ImageFilter.GaussianBlur(r)))*7650
b=next(f for f in json.load(open(src/'admin.json'))['features'] if f['properties']['name']=='Sichuan')['geometry']['coordinates'][0]
mask=Image.new('L',(S,S));ImageDraw.Draw(mask).polygon(line(b),255)
m=norm(mask)
h=smooth(2);h2=smooth(8);h3=smooth(32)
grain=noise(2410);brush=noise(450,780);patch=noise(48);mist=noise(14,59)
# Positive curvature, independent of solar azimuth. Broken crest strokes and ink dots.
ridge=clip((h-h2-65+brush*42)/155)
crease=clip((h2-h3-40)/390)
ink=clip((ridge*.56+crease*.27+clip((smooth(.65)-h-20)/80)*.32)*(1+grain*.36+brush*.5))
band=clip((h+patch*480-440)/1750)*clip((5050-h+patch*800)/1600)
pool=clip(.43+patch*.65+mist*.6+brush*.23)
forest=clip((pool+brush*.4+grain*.29-.64)*6)*band
d=(.04+ink*.84+band*(.12+pool*.23+forest*.18)+clip((h-3100)/2400)*.13)*(.86+.24*mist)
d*=1-clip((h3-h2)/430+mist*.74)*.69
d*=.075+.925*m
jade=band*pool*m
rgb=np.empty((S,S,3),np.uint8)
for i,(paper,depth,pig) in enumerate([(250,215,34),(245,210,8),(232,194,5)]):
 rgb[:,:,i]=np.clip(paper-depth*d-pig*jade+grain*10+brush*4+patch*6+mist*6,0,255)
art=Image.fromarray(rgb)
p=ImageDraw.Draw(art,'RGBA')
for f in json.load(open(src/'rivers.json'))['features']:
 g=f['geometry']
 for seg in ([g['coordinates']] if g['type']=='LineString' else g['coordinates']):
  if not any(97<p[0]<110 and 24<p[1]<36 for p in seg):continue
  pts=line(seg);w=5 if f['properties']['scalerank']<4 else 3
  p.line(pts,(124,174,157,90),w+5,joint='curve');p.line(pts,(35,94,96,215),w,joint='curve')
p.line(line(b),(96,65,41,95),7,joint='curve');p.line(line(b),(57,44,37,235),3,joint='curve')
path=out/'карта-2026-12-09.webp'
for q in [92,86,80,74]:
 art.save(path,quality=q,method=5)
 if path.stat().st_size<2000000:break
assert path.stat().st_size<2000000
(out/'paint-inline.js').write_text('const painting="data:image/webp;base64,'+base64.b64encode(path.read_bytes()).decode()+'"')
print(path,path.stat().st_size)
