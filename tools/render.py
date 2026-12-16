"""Run from the project root with Python 3, Pillow, DejaVu Sans and FFmpeg."""
from PIL import Image,ImageDraw,ImageFont
from functools import lru_cache
import subprocess,json,textwrap,math
from pathlib import Path
scripts=json.load(open('src/script.json'))
mint='#7ef0ce'; gold='#ffbf7a'; light='#edf5ff'; dim='#a5b9d7'; dark='#101a30'
@lru_cache(None)
def font(n,b):
 return ImageFont.truetype('DejaVuSans'+('-Bold' if b else '')+'.ttf',n)
def label(x,y,t,n=32,c=light,b=False):
 d.text((x,y),str(t),font=font(n,b),fill=c,anchor='mm')
def box(x,y,t,w=148,c=mint):
 d.rounded_rectangle((x-w/2,y-40,x+w/2,y+40),16,fill='#1b3049',outline=c,width=3)
 label(x,y,t,32,c,True)
def move(a,b,t):return a+(b-a)*t
def draw(k,j,p):
 t=min(1,p*2);t=t*t*(3-2*t)
 if k==0:
  if j==0:
   for a,v in enumerate(['I','like','tea']):box(310+170*a,233+22*max(0,1-t*2+a*.45),v)
   label(480,355,'1   +   1   +   1   =   3 tokens',34,gold)
  else:
   d.line((100,278,860,278),dim,3)
   for a,v in enumerate(['−0.5','−0.4','−0.3','−0.2','−0.1','0']):
    x=100+a*152;d.line((x,264,x,296),light,3);label(x,324,v,25)
   x=move(860,297.6,t) if j==1 else move(297.6,252,t) if j==2 else 252
   d.ellipse((x-10,268,x+10,288),fill=gold)
   label(x if j!=1 else min(x,845),212,'−0.37' if j==1 else '−0.4',32,gold,True)
   if j==3:
    d.line((252,260,252+46*t,260),mint,6);label(480,388,'| −0.37 − (−0.4) | = 0.03',31,mint)
 elif k==1:
  for a in range(1+(j>0)):
   x=355+250*a;d.ellipse((x-179,134,x+179,370),outline=[mint,gold][a],width=4);label(x,167,'AB'[a],24)
  label(300,245,'red',31,dim if j>=2 else light);label(301,318,'gold',31,dim if j>=2 else light)
  if j:label(664,279,'green',31,dim if j>=2 else light)
  box(move(410,480,t) if j==0 else 480,275,'blue',100)
  if j>=2:label(480,403,'A ∩ B = {blue}',26,mint)
 elif k==2:
  values=[2,4,5] if j<3 else [2,3,6]
  for a,x in enumerate([165,480,795]):
   if a<2:
    d.line((x+74,282,x+241,282),dim,3)
    label(x+158,222,(['× 2','+ 1'] if j<3 else ['+ 1','× 2'])[a],32,gold)
   if a<=j or j==3:box(x,282,values[a])
  u=min(2,j+t) if j<2 else 2*t if j==3 else 2
  if j!=2 and 0<t<1:d.ellipse((155+315*u,272,175+315*u,292),fill=gold)
  label(480,393,['Start with 2','Double first','(2 × 2) + 1 = 5','(2 + 1) × 2 = 6'][j],30)
 elif k==3:
  for a,v in enumerate([2,3,4]):
   box(250+a*230,235,v if j<3 else ['½','½','½'][a],120,gold if a==int(t*2) else mint)
   if a<2 and j:label(365+a*230,235,'+' if j==1 else '×',42)
  label(480,365,['Three contributions','Σ   →   2 + 3 + 4 = 9','Π   →   2 × 3 × 4 = 24','½ × ½ × ½ = ⅛'][j],39,gold)
 elif k==4:
  for a,x in enumerate([340,620]):
   label(x,152,'j = '+str(a+1),23,dim)
   box(x,208,[2,3][a],98);box(x,303,[4,5][a],98,gold)
   if j:label(move(x,418+a*124,t if j>=2 else 0),385,[8,15][a],38,mint,True)
  label(206,208,'Query',25);label(206,303,'Key',25)
  if j>=2:label(480,385,'+',35)
  if j==3:label(758,385,'= 23',35,gold)
  if j==0:label(480,385,'Match the columns',29)
  if j==1:label(480,255,'multiply',23)
 else:
  w=640*t
  d.rounded_rectangle((160,210,800,293),14,fill='#243955')
  d.rectangle((160,210,160+w*.4,293),fill=mint);d.rectangle((160+w*.4,210,160+w,293),fill=gold)
  if t>.9:
   label(288,250,['2','2/5','w₁ / S','0.4'][j],30,dark,True);label(608,250,['3','3/5','w₂ / S','0.6'][j],30,dark,True)
  label(480,367,['2 + 3 = 5','0.4 + 0.6 = 1','S = sum of all weights','Σ (wᵢ / S) = S / S = 1'][j],35)
Path('public/films').mkdir(parents=True,exist_ok=True)
for k,(title,*lines) in enumerate(scripts):
 proc=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','960x540','-r','20','-i','-','-threads','3','-c:v','libx264','-preset','veryfast','-crf','22','-pix_fmt','yuv420p','-movflags','+faststart',f'public/films/{k+1}.mp4'],stdin=subprocess.PIPE)
 for j,line in enumerate(lines):
  for f in range(160):
   if f<=80:
    im=Image.new('RGB',(960,540),dark);d=ImageDraw.Draw(im)
    label(480,42,f'FOUNDATIONS     /     0{k+1}                                      {j+1}  OF  4',20,mint,True)
    label(480,96,title,40,light,True)
    draw(k,j,f/160)
    for a,part in enumerate(textwrap.wrap(line,72)):label(480,444+a*32,part,23)
    raw=im.tobytes()
   proc.stdin.write(raw)
 proc.stdin.close();assert proc.wait()==0
