;(()=>{
function scrollHand(g,x,y,k,alpha){
 g.save();g.translate(x,y);g.rotate(.72);g.scale(k*.97,k*.97)
 g.lineCap='round';g.lineJoin='round';g.globalAlpha=alpha
 const ink='#872d32',paper='#fbf4df'
 function path(d,fill,stroke=ink,w=1){
  const shape=new Path2D(d)
  if(fill){g.fillStyle=fill;g.fill(shape)}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(shape)}
 }
  // Упрощённое вертикальное изображение руки, белые прорези на красном.
  path('M7 27 C4 23 2 17 2 13 L0 3 Q0 -3 4 0 L9 12 Q9 8 13 10 Q16 8 18 12 Q23 10 24 16 Q28 20 24 27 L26 32 13 36 Z',ink,paper,1.8)
  path('M9 12 L12 18 M14 11 L16 16 M19 13 L20 16 M4 17 Q8 17 12 23 M9 31 L25 26',null,paper,1.25)
  path('M12 32 L26 27 28 31 14 36 Z',ink,paper,1.25)
  path('M-3 -4 L-6 -7 M2 -5 L3 -9 M-6 2 L-10 3',null,ink,1.2)
 g.restore()
}
function yadingPen(g,x,y,w,angle){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(w/123,w/123)
  const shape=(d,c)=>{g.fillStyle=c;g.fill(new Path2D(d))}
  shape('M0 0Q7 1 11-2Q19-5 25-2L25 3Q15 7 0 0','#3d2321')
  shape('M0 0Q9 1 14-2L11 2Z','#bd3a30')
  shape('M6 .1Q19-4 23-2L19-1Z','#f3d9b8aa')
  shape('M22-4L113-2.7Q118 0 113 2.7L22 4Z','#44281b')
  shape('M30-3L108-2 108 1.7 30 2.5Z','#b9854a')
  shape('M31-2.6L106-1.6 86-.6 32-1.2Z','#f3d393')
  for(const z of [25,28,32,63,64,105,110]){g.fillStyle='#372821af';g.fillRect(z,-3,.72,6)}
  shape('M109-2L114-1 114 2 109 1.5Z','#a22c21')
  g.beginPath();g.moveTo(115,0);g.bezierCurveTo(127,-7,127,7,115,0)
  g.strokeStyle='#4a3428';g.lineWidth=.85;g.stroke()
  g.restore()
 }
 
// Лён на камне. Складки и нити остаются на своих местах при каждом движении.
const yadingCloth=(()=>{
 const shapes=new Map()
 function path(d){
  if(!shapes.has(d))shapes.set(d,new Path2D(d))
  return shapes.get(d)
 }
 return function(g,x,y,angle,press){
  const p=Math.max(0,Math.min(1,press||0))
  g.save();g.translate(x,y);g.rotate(angle||0)
  g.scale(1+.057*p,1-.115*p)
  g.lineJoin=g.lineCap='round'
  const wash=(d,c)=>{g.fillStyle=c;g.fill(path(d))}
  const thread=(d,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(path(d))}
  const hem='M-47 8Q-45 3-37-4C-32-12-34-17-23-18Q-12-16-3-21C8-27 18-21 27-25Q36-27 38-18C39-11 45-10 42-1Q46 4 47 10C46 13 38 12 35 17C27 26 18 21 9 23Q3 26-9 22C-17 19-25 26-31 20Q-34 16-42 15Q-49 14-47 8Z'
  g.save();g.translate(1,4-2.8*p)
  thread(hem,'#1c1b1b2b',5-3*p);wash(hem,'#1816197c');g.restore()
  wash(hem,'#b4b1a6')
  wash('M-46 9Q-41 0-33-10L-24-11L-6 10L32 10L44 5L47 10Q41 11 34 15Q27 22 17 20L6 23Q-6 17-17 21Q-32 23-32 16Q-43 15-46 9','#ddd2bb')
  wash('M-43 6Q-35-9-31-10L-6 10Q18 19 43 4Q38 15 22 16L7 21C-6 13-27 24-35 12Z','#495159a1')
  const top='M-43 6Q-36 1-32-13C-30-19-24-18-18-18Q-9-17-2-22C7-27 18-21 27-25Q36-28 37-18C38-10 44-10 42-1Q41 7 34 8C27 10 24 16 15 15Q3 14-4 18C-12 21-19 13-27 16Q-35 17-37 12Q-44 12-43 6Z'
  const linen=g.createLinearGradient(-5,-21,4,19)
  linen.addColorStop(0,'#e1d4bb');linen.addColorStop(.4,'#f1e7d2')
  linen.addColorStop(.78,'#d7cdbb');linen.addColorStop(1,'#a4a59e')
  wash(top,linen)
  g.save();g.clip(path(top))
  wash('M-40 12Q-22-12-28-19L-5-23Q-20-18-21-9Q-21-5-40 12 M-19 17C-7 12 10 1 11-11Q11 4 5 7L-7 17Z M23-23C18-6 33-5 36 7L43-2L33-9Z','#74848c57')
  wash('M-35 10Q-13-2-9-14Q-9-6-12-4L-24 6L-16 4Z M-11 16Q3 10 10-1L11 3L5 9Z M12-20Q13-13 25-6L28 1Q21-4 18-11Z','#fff8e9ae')
  wash('M-42 2Q-34-3-25 2L-29 5Q-11 2-17 10C-22 11-17 15-8 17L-19 20L-45 18Z','#6e777c65')
  wash('M-45 10C-37 12-35 4-28 7Q-34 11-25 13L-23 19L-45 16Z M-20 1Q-16-3-14 1Q-14 4-20 1','#8d473939')
  thread('M27-28C25-15 30-12 30-8Q30-1 35 8L38 13','#9b392dd6',3.3)
  thread('M22-27C20-17 26-12 26-7Q25-1 31 9L34 16','#a34536db',1.45)
  thread('M33-25C33-15 38-13 37-8Q37-3 42 5','#77645b7e',.86)
  // Две редкие системы волокон, без покадрового шума.
  for(let i=0;i<27;i++){
   const k=i*1.72-23
   g.beginPath();g.moveTo(-44,k+5);g.bezierCurveTo(-14,k-3,-7,k+9,45,k-10)
   g.strokeStyle=i%3?'#fff5d945':'#61595235';g.lineWidth=.55;g.stroke()
  }
  for(let i=0;i<31;i++){
   const k=i*2.88-44
   g.beginPath();g.moveTo(k,-25);g.quadraticCurveTo(k-3,-6,k+6,21)
   g.strokeStyle=i%3?'#8177672a':'#fff9e963';g.lineWidth=.55;g.stroke()
  }
  g.restore()
  thread('M-43 7Q-39 14-35 11Q-29 17-22 14C-8 13-13 22 4 14Q18 13 21 12L37 5','#fff5dcad',1.05)
  thread('M-43 11Q-51 9-48 18M-41 13Q-45 17-52 15M-36 15Q-42 16-42 20M-29 20Q-27 24-32 24M34 16Q37 21 32 23M37 14Q44 15 41 18','#ddd1b8',1.05)
  thread('M-40 12Q-44 15-48 14M-38 14Q-42 19-46 18M40 11Q47 15 46 12','#fff2da',.73)
  g.restore()
 }
})();

// Первый кадр и жесты лежат на полосе первого вида 1536 × 336.
const {min,max,sin,cos,PI,abs}=Math
const clip01=t=>min(1,max(0,t))
function ease(t){t=clip01(t);return t*t*(3-2*t)}
function fade(t,a,b){return ease((t-a)/(b-a))}
function yadingLayout(w,h,compact){
 const unit=max(h,w*.375)
 const span=min(3.55*h,unit*(2.6+1.01*fade(w/h,.5,1.72)))
 const center=compact?.546:.676
 const top=min(h*.31,compact?65:82)
 const horizon=max(top,h*.51-span*.11)-unit*.003
 const s=span/1536,x=w*center-.5*span,y=horizon+unit*.022
 return {unit,span,center,top,horizon,x,y,s}
}
function yadingFrame(w,h,dpr,compact){
 const {x,y,s}=yadingLayout(w/dpr,h/dpr,compact)
 return {sw:w/dpr/s,sx:-x/s,sy:-y/s}
}

// Три вида образуют замкнутый свиток. Поворот измеряем долей круга.
function yadingWalk(land,pines){
 const turn=x=>x-Math.floor(x+.5)
 const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
 const {sheets,mist}=prepare()
 function prepare(){
   const strip=(y,h)=>{
    const g=make(1536,h)
    g.drawImage(land,0,y,1536,h,0,0,1536,h)
    // Избавляемся от прямого обреза ткани между долинами.
    g.globalCompositeOperation='destination-in'
    let mask=g.createLinearGradient(0,0,1536,0)
    for(const [u,a] of [[0,0],[.055,.3],[.117,.92],[.16,1],[.84,1],[.9,.9],[.955,.26],[1,0]])mask.addColorStop(u,'rgba(0,0,0,'+a+')')
    g.fillStyle=mask;g.fillRect(0,0,1536,h)
    mask=g.createLinearGradient(0,0,0,h)
    for(const [u,a] of [[0,0],[.011,.75],[.035,1],[.855,1],[.94,.76],[1,0]])mask.addColorStop(u,'rgba(0,0,0,'+a+')')
    g.fillStyle=mask;g.fillRect(0,0,1536,h)
    return g.canvas
   }
   const sheets={far:[strip(1,336),strip(344,335),strip(688,335)],pines}
   // Многослойная акварельная дымка с незамкнутым контуром.
   const m=make(620,140)
   let seed=341
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
   for(let i=0;i<180;i++){
    const u=rand(),r=(13+rand()*55)*sin(u*PI),x=70+480*u,y=70+sin(u*10)*10+(rand()-.5)*53
    const a=m.createRadialGradient(x,y,0,x,y,r)
    a.addColorStop(0,'#fffaeb48');a.addColorStop(1,'#fffaeb00')
    m.fillStyle=a;m.fillRect(x-r,y-r,2*r,2*r)
   }
   return {sheets,mist:m.canvas}
 }
 // У каждого мыса своя пара откосов, сходящихся внутри скалы.
 const pieces=[[21,10,743,498],[880,4,635,504],[23,543,735,448],[770,540,737,451]]
 function promontory(g,x,base,s,id,mirror){
  const shapes=[[3,0,.86],[1,2,.85],[3,0,.67],[1,2,.71]]
  const [a,b,k]=shapes[id],A=pieces[a],B=pieces[b]
  g.save();g.translate(x,base);g.scale(s*(mirror?-1:1),s)
  const l=A[2]*k,overlap=a===1?73:34
  function crop(p,x,y,width,height,edge){
   g.save()
   const profile=new Path2D(edge)
   g.clip(profile)
   g.drawImage(sheets.pines,...p,x,y,width,height)
   g.restore()
  }
  crop(A,overlap-l,-A[3]*k,l,A[3]*k,a===1?
   'M-800 -560H-46L-40 -412 -17 -402 -5 -388 -1 -363 11 -357 15 -339 30 -308 39 -271 64 -210 64 0H-800Z':
   'M-800 -560H-35L-26 -197 -21 -124 -8 -117 2 -104 14 -75 32 -62 32 0H-800Z')
  crop(B,-42,-B[3],B[2],B[3],b===2?
   'M800 -560H43L24 -414 14 -394 4 -381 -7 -353 -13 -349 -21 -309 -33 -304 -39 -238 -39 0H800Z':
   'M800 -560H-48L-34 -245 -12 -130 -7 -107 -14 -98 -27 -80 -32 -60 -32 0H800Z')
  g.restore()
 }
 function paint(g,w,h,travel,t,layout){
  const phi=turn(travel),cycle=PI*2*phi
  const warm=fade(abs(turn(phi-.602)),.245,0)
  const cool=fade(abs(turn(phi-.822)),.194,.036)
  const dawn=fade(abs(phi),.16,0)
  const layer=(paint,alpha=1,blend='source-over')=>{
   if(alpha<=0)return
   g.globalCompositeOperation=blend;g.globalAlpha=alpha
   g.fillStyle=paint;g.fillRect(0,0,w,h);g.globalAlpha=1;g.globalCompositeOperation='source-over'
  }
  const tone=(...colors)=>{
   const a=g.createLinearGradient(0,0,0,h);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a
  }
  const glow=(x,y,r,a,b)=>{
   const color=g.createRadialGradient(x,y,0,x,y,r)
   color.addColorStop(0,a);color.addColorStop(1,b);return color
  }
  g.save()
  // Заполняем весь шёлк до полупрозрачных слоёв, в том числе при возврате на рассвет.
  g.fillStyle='#f4ecde';g.fillRect(0,0,w,h)
  const {unit,span,center,top}=layout,pitch=span*.71
  const horizon=layout.horizon+unit*.012*sin(cycle*3)
  const sky=g.createLinearGradient(0,0,0,horizon+unit*.035)
  sky.addColorStop(0,'#c8d4d7ba');sky.addColorStop(.52,'#f1e7dbb8');sky.addColorStop(.91,'#f5ece1ee');sky.addColorStop(1,'#f5ece1')
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  layer(tone('#e7eee700','#f7efdf33','#f8ead100','#86bdb741','#f5e6ca55'))
  const pass=(u,v)=>w*center+turn(u-phi)*v
  const clouds=(n,depth,y,s,alpha)=>{
   for(let i=0;i<n;i++){
    const x=pass(i/n+.014*sin(i*8)+.004*sin(t*.21+i),pitch*depth)
    const ww=s*unit*(1+.2*sin(i*143))
    if(x<-ww*.5||x>w+ww*.5)continue
    g.globalAlpha=alpha*(.8+.19*cos(i*13+t*.37))
    g.drawImage(mist,x-ww*.5,h*y+unit*(.039*sin(7*i)+.009*cos(t*.27+i)),ww,ww*(.10+.016*sin(i)))
   }
   g.globalAlpha=1
  }
  clouds(10,2.4,.02,1.08,.44)
  // Дальний план идёт сплошной лентой, без затемнений при переходе через шов.
  for(let i=0;i<3;i++){
   const sheet=sheets.far[i],x=pass(i/3,3*pitch)-span*.5
   if(x>w||x+span<0)continue
   const y=horizon+unit*[.022,0,.016][i],bh=span*sheet.height/sheet.width
   if(i===0){
    // Тихий отблеск озера продолжается за краем листа.
    const pool=g.createRadialGradient(x+span*.49,y+bh,1,x+span*.49,y+bh,span*.255)
    pool.addColorStop(0,'#65b4ae');pool.addColorStop(.51,'#96c9beab');pool.addColorStop(1,'#b5ccc400')
    g.fillStyle=pool;g.fillRect(x+span*.225,y+bh*.66,span*.55,h)
   }
   g.drawImage(sheet,x,y,span,bh)
   if(i===0){
    for(const [x0,x1,y0,y1] of [[.405,.407,.635,.773],[.601,.597,.664,.799],[.649,.643,.604,.829],[.654,.65,.59,.831]]){
     const u=x+x1*span,v=y+y1*bh
     if(u<-.06*w||u>1.06*w)continue
     // Отдельные струи вдоль написанных на скале водопадов.
     g.strokeStyle='#fffef2';g.fillStyle='#fffbec'
     for(let q=1;q<=16;q++){
      const d=(t*(.65+.14*sin(q))+.618*q)%1
      const xx=x+span*(x0+(x1-x0)*(1-(1-d)**2)+.0011*sin(q*2.7))
      const yy=y+bh*(y0+(y1-y0)*d)
      g.globalAlpha=sin(d*PI)*.57;g.fillRect(xx,yy,max(.6,unit*.001),bh*.029*d)
      g.globalAlpha=(.42+.26*cos(q+t*3))*.75
      g.beginPath();g.ellipse(u+q*.0015*unit*cos(q*2),v+unit*.004*sin(t*3+q),unit*.005,unit*.002,0,0,PI*2);g.fill()
     }
    }
    for(let n=0;n<96;n++){
     let f=n*2.39996,u=.49+.119*sin(f*.35)+.003*cos(t*.25+f),v=.88+.236*(n%29)/29
     g.globalAlpha=.13+.12*sin(f*2+t*1.6);g.fillStyle='#fff9d6'
     g.fillRect(x+u*span,y+v*bh,unit*(.01+.046*sin(f)**2),max(.55,h/1080))
    }
    g.globalAlpha=1
   }
  }
  clouds(13,3.54,.315,.92,.3)
  clouds(12,3.76,.532,1.12,.47)
  // Вершины, свет и вода меняются в одном и том же месте пути при движении назад.
  const sunX=w*(center+min(.275,(1-center)*.73)*cos(cycle+2.36)),sunY=max(top*.63,h*(.05+.122*warm+.084*dawn+.055*fade(w/h,1.27,.45)))
  const r=min(w,h)*.039
  const light=clip01(.9*warm+.68*dawn+.17-cool)
  layer(glow(sunX,sunY,.54*unit,'#ffbf6a','#ffdfb000'),.49*light)
  layer(tone('#f2aa6d','#ffc983','#ffebc5','#f5c99c','#e99862'),warm*.72,'multiply')
  layer(tone('#ed9a6322','#ffbb6299','#b03c1600','#77283622'),warm*.5,'soft-light')
  layer(glow(sunX,sunY,.35*unit,'#fff9c9','#ffb03f00'),warm*.75+.18*dawn,'screen')
  g.globalAlpha=light;g.fillStyle='#fffbe4';g.beginPath();g.arc(sunX,sunY,r,0,2*PI);g.fill();g.globalAlpha=1
  // Проекция на касательную к пути. У ближних сосен заметнее изменение
  // масштаба и перекрытие, их основания всегда остаются за нижним краем.
  function bank(u,width,high,id,mirror,depth){
   const angle=turn(u-phi)*2*PI
   if(abs(angle)>1.24)return
   const z=.69+.31*cos(angle),x=w*center+sin(angle)*pitch*depth/(2*PI*z)
   const s=unit*high/500/z
   if(x<-s*770||x>w+s*770)return
   promontory(g,x,h+unit*width,s,id,mirror)
  }
  const edge=w*min(1-center,.45)/(pitch*4.74)
  for(const [u,k,id,m] of [[.103,.286,2,1],[.33,.29,3,1],[.464,.302,3,0],[.747,.352,3,1],[.896,.25,3,1]]){
   bank(u,.055,k,id,m,3.87)
  }
  clouds(12,4.8,.735,1.51,.7)
  layer(tone('#faf4de00','#fff2dd00','#fff1d127','#faead86b'))
  const scallop=.04+.013*cos(cycle*4),near=.67+.33*fade(w/h,.5,1.55)
  for(const [u,k,id,m] of [[-edge-.022,.512,0,0],[edge+.039,.384,3,1],[.234,.538,1,0],[.414,.46,2,1],[.592,.372,3,1],[.802,.467,1,0]]){
   bank(u,scallop,k*near,id,m,4.74)
  }
  layer(tone('#f7dabb00','#fcc68100','#eaa36549','#9d4d3e99'),warm,'multiply')
  layer(tone('#394770','#687d9f','#829fbc','#455676','#243e60'),cool*.9,'multiply')
  layer(tone('#496589','#bbb8cd','#769299','#325477'),cool*.19)
  layer(tone('#513e2517','#f7eed100','#fff9de00','#5e502731'),1,'multiply')
  g.restore()
 }
 return {paint}
}

// Линии на мокрой бумаге становятся гребнями и складками скал.
// Холсты и засечки пера существуют только во время этой сцены.
function yadingManuscript(art){
 const {sin,cos,PI,min,max,abs,pow,floor,sqrt,exp}=Math
 const clamp=t=>max(0,min(t,1)),mix=(a,b,t)=>a+(b-a)*t
 function smooth(a,b,t){t=clamp((t-a)/(b-a));return t*t*(3-2*t)}
 function surface(w,h){
  const c=document.createElement('canvas')
  c.width=Math.round(w);c.height=Math.round(h)
  return c
 }
 let state
 function clear(){state=null}
 function prepare(strokes,width,height){
  clear()
  const w=width,h=height,s=min(1.86,max(1,window.devicePixelRatio||1),sqrt(1260000/(w*h)))
  const page=surface(w*s,h*s),ctx=page.getContext('2d')
  // Относительные координаты нужны, чтобы размер пера менялся вместе с листом.
  const H=min(1230,max(730,625*pow(h/w,.55)+361)),W=w/h*H,m=H/900
  ctx.scale(page.width/W,page.height/H)
  const texture=Array.from({length:256},(_,i)=>sin((i+144.75)*583.204)*439.71%1)
  function noise(x){
   const i=floor(x),u=x-i
   return mix(texture[i&255],texture[i+1&255],u*u*(3-2*u))
  }
  function fold(x){
   return noise(x)+noise(x*2.7)*.53+noise(x*6.2)*.31+noise(x*17.1)*.16+noise(x*42.6)*.08
  }
  let seed=34120957
  const hash=v=>{seed=Math.imul(seed^Math.round(v),16777619)>>>0}
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const r=(a,b)=>a+(b-a)*random(),side=()=>random()<.5?-1:1
  const points=[]
  let x0=1,y0=1,x1=0,y1=0
  for(const line of strokes){
   hash(line.length)
   let prev=null
   for(const p of line){
    const x=p.x/w,y=p.y/h
    hash(x*384);hash(y*384)
    x0=min(x0,x);y0=min(y0,y);x1=max(x1,x);y1=max(y1,y)
    const n=prev?min(144,1+floor(Math.hypot((x-prev.x)*W,(y-prev.y)*H)/2)):1
    for(let i=1;i<=n;i++)points.push(prev?[mix(prev.x,x,i/n),mix(prev.y,y,i/n)]:[x,y])
    prev={x,y}
   }
  }
  if(!points.length){points.push([.5,.5]);x0=y0=x1=y1=.5}
  // Шаг сетки совпадает с шагом контура в range. Штрихи остаются
  // на своих местах до последнего кадра, включая просветы между ними.
  const lake=min(H*.984,max(H*.659,y1*H+min(H*.087,H*(1-y1)*.52)))
  const N=Math.ceil(W/1.26),step=W/N
  const ridge=new Float32Array(N+1).fill(lake),written=new Uint8Array(N+1)
  let main=points[0][0]*W,highest=H
  for(const [x,y] of points){
   const j=Math.round(clamp(x)*N)
   if(y*H<highest){highest=y*H;main=x*W}
   ridge[j]=min(ridge[j],y*H)
   written[j]=1
  }
  // Достраиваем склон только там, где кисть не проходила. Одиночная
  // точка даёт более пологую гору, длинная вертикаль — отвесную стену.
  const span=(x1-x0)*W
  const slope=span<18&&H*(y1-y0)<18?1.26:2.42
  for(const dir of [1,-1]){
   for(let j=dir>0?1:N-1;j>=0&&j<=N;j+=dir){
    const x=j*step
    ridge[j]=min(ridge[j],ridge[j-dir]+step*(written[j]?3.78:slope)*max(.23,1+.74*fold(.045*x)+.58*noise(.183*x)))
   }
  }
  const sample=x=>ridge[Math.round(clamp(x/W)*N)]
  const pineSide=(x0+x1>1.025||x0+x1>.975&&main>W/2)?1:-1
  // Выбираем самое открытое место в небе для красного солнца.
  const sunR=min(H*.04,W*.049)
  let sunX=0,sunY=0,best=-Infinity
  for(let i=0;i<34;i++){
   const x=r(.115,.885)*W,y=r(.135,.282)*H
   let space=H
   for(let j=-2;j<=2;j++)space=min(space,sample(x+j*sunR*.62)-y)
   const score=min(space,4*sunR)+sunR*abs(x-main)/W
   if(score>best){best=score;sunX=x;sunY=y}
  }
  const variation=random()
  const fir='#182c30',iron='#3c4845',cream='#f2e9db'
  const [lakeColor,rock,hill,shadow,haze]=variation<.39
   ?['#83b1a2','#376862','#679892','#557068','#e1b284']
   :variation<.75?['#7babb2','#315f66','#699198','#4c6676','#d19987']
   :['#79aca4','#405d5a','#818e79','#5a7575','#deb97f']
  function grad(y,b,...colors){
   const a=ctx.createLinearGradient(0,y,0,b)
   colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v))
   return a
  }
  function stain(x,y,X,Y,color,a){
   ctx.save();ctx.translate(x,y);ctx.scale(X,Y)
   const z=ctx.createRadialGradient(0,0,0,0,0,1)
   z.addColorStop(0,color);z.addColorStop(.65,color+'80');z.addColorStop(1,color+'00')
   ctx.fillStyle=z;ctx.globalAlpha=a;ctx.fillRect(-1,-1,2,2);ctx.restore()
  }
  function fleck(x,y,X,Y,color,a,angle=0){
   ctx.globalAlpha=a;ctx.fillStyle=color;ctx.beginPath()
   ctx.ellipse(x,y,X,Y,angle,0,2*PI);ctx.fill()
  }
  function hair(x,y,u,v,size,color,a){
   ctx.strokeStyle=color;ctx.globalAlpha=a;ctx.lineWidth=size
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
  }
  function run(pts,width,color,a){
   ctx.globalAlpha=a;ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath()
   for(const [x,y] of pts)ctx.lineTo(x,y)
   ctx.stroke()
  }
  ctx.fillStyle=grad(0,lake,'#ebe6d9','#f7f1e4','#fbf7f0')
  ctx.fillRect(0,0,W,H)
  stain(sunX,sunY,306*m,154*m,haze,.48)
  for(let i=0;i<32;i++)stain(r(0,W),r(-30,lake*.73),r(106,570),r(3,56),random()<.7?'#d5c9b9':'#abc6c5',r(.06,.27))
  // Неглазурованная киноварь, с сухими белыми просветами.
  fleck(sunX,sunY,sunR,sunR,grad(sunY-sunR,sunY+sunR,'#b94b32','#d76543','#e79464'),.92)
  for(let i=0;i<35;i++)hair(sunX-sunR*r(.5,3),sunY+sunR*(i/25-.6),sunX+sunR*r(.3,4),sunY+sunR*(i/25-.64),r(.09,3),cream,r(.05,.46))
  for(let i=0;i<12;i++)stain(sunX+r(-68,68),sunY+sunR+r(-10,36),r(70,200),r(2,27),cream,r(.08,.38))
  function fray(y,spread,amount){
   for(let i=0;i<amount;i++)stain(r(-50,W+50),y+r(-spread,spread),r(80,540),r(3,43),random()<.78?'#f7f2e9':'#fffaf1',r(.16,.71))
  }
  // Нисходящие сухие штрихи повторяют слом скалы. Зерно не движется между кадрами.
  function range(yOf,yEnd,colors,ink,weight,style,left=0,right=W){
   left=max(0,left);right=min(W,right)
   const count=Math.ceil(W/1.26),p=Array.from({length:count+3},(_,i)=>{
    const x=W*(i-1)/count
    return [x,yOf(x)]
   })
   const at=x=>p[max(0,min(p.length-1,Math.round(x*count/W)+1))][1]
   const topY=Math.min(...p.map(a=>a[1]))
   ctx.save();ctx.beginPath();ctx.moveTo(-2,yEnd)
   for(const [x,y] of p)ctx.lineTo(x,y)
   ctx.lineTo(W+2,yEnd);ctx.closePath()
   ctx.globalAlpha=1;ctx.fillStyle=grad(topY,yEnd,...colors);ctx.fill();ctx.clip()
   const n=style===0?0:Math.round((right-left)/(style===1?5.4:2.6))
   const shift=r(1,192),snow=style===2
   for(let i=0;i<n;i++){
    const x=r(left-14,right+14),y=at(x),height=yEnd-y
    const light=at(x+18)-at(x-18)<-3
    const lean=fold(x*.006+shift)*.52+noise(x*.032+shift)*.39
    const high=height*r(.23,1.14),off=r(-3,.26*height)
    const dark=light?.3:.92
    const a=weight*(snow?dark*.68:.64)
    const col=random()<.25?(snow?'#46576c':'#857057'):ink
    const white=snow&&light&&random()<.42
    const path=[]
    const slope=r(.32,snow?1.56:1)
    for(let j=0;j<=14;j++){
     const v=j/14,dy=v*high
     path.push([x+lean*dy+fold(x*.031+dy*.018+shift)*slope*(4+24*v)+r(-1,1),y+off+dy])
    }
    const thick=r(2,17)
    run(path,thick,white?'#fffbef':col,r(.033,.26)*a)
    if(i%2===0)run(path.slice(0,9),r(.5,2.4),col,r(.12,.48)*a)
    for(let j=0;j<(snow?10:5);j++){
     const k=floor(r(0,12)),pt=path[k],end=path[k+1]
     const q=r(-thick,thick)
     hair(pt[0]+q,pt[1],end[0]+q+r(-2,2),end[1],r(.4,2),col,r(.07,.53)*a)
     if(snow&&!light&&j<7){
      const d=r(0,.8),z=mix(pt[0],end[0],d)+q,b=mix(pt[1],end[1],d)
      fleck(z,b,r(.6,3),r(.3,1.3),col,r(.12,.83)*a,r(-1.5,1.5))
     }
    }
   }
   for(let i=0;i<22;i++)stain(r(0,W),r(topY,yEnd),r(25,190),r(16,123),random()<.56?'#f6efe0':ink,weight*r(.02,.19))
   ctx.restore()
   run(p,1.21,ink,weight*.66)
   for(let i=0;i<p.length-8;i+=5){
    const u=p[i]
    if(random()<.63)run(p.slice(i,i+7),r(.5,2.3),ink,r(.08,.56)*weight)
    if(style===3&&random()<.68){
     for(let j=0;j<7;j++)fleck(u[0]+r(-9,9),u[1]+r(-4,7),r(.4,2.6),r(.5,1.8),fir,r(.16,.7))
    }
   }
   return at
  }
  function rough(x){
   return 18*fold(x*.024+variation)+5*noise(x*.11)+2*noise(x*.23)
  }
  const horizon=lake-min(H*.109,64+.05*H)
  for(let i=0;i<2;i++){
   const off=r(4,110)
   range(x=>min(lake-4,horizon+H*(i*.053+.034*fold(x/W*3.4+off))+.4*rough(x+i*34)),lake+1,
    [i?'#a1bdb5':'#c6ccc4','#e0e1d6','#f6f1e6'],'#49636c',i?.28:.17,i)
   fray(horizon+H*(.025+i*.046),26,14)
  }
  const contour=x=>sample(x)+3.6*fold(x*.075+variation)+1.5*noise(x*.38)
  ctx.lineCap=ctx.lineJoin='round'
  const crest=range(contour,lake+6,['#f9f4e3','#c3d2c8',hill,'#c7d7c6','#f3eee1'],'#253e4a',.91,2)
  // Промывка от каждого проведённого штриха. Уплотняем тушь с одной
  // стороны излома, оставляем узкий просвет с другой.
  ctx.save()
  ctx.beginPath();ctx.moveTo(0,lake)
  for(let j=0;j<=N;j++)ctx.lineTo(j*step,contour(j*step)-.5)
  ctx.lineTo(W,lake);ctx.closePath();ctx.clip()
  for(let i=0;i<points.length;i+=3){
   const x=points[i][0]*W,y=points[i][1]*H
   const dy=min(lake-y,H*.174)*r(.24,1.04)
   if(dy<3)continue
   const lean=fold(x*.007+y*.004+variation)*.46,dx=dy*lean
   const side=crest(x+11)>crest(x-11)
   const a=side?.82:.5
   const path=[[x,y],[x+dx*.22+r(-3,3),y+dy*.34],[x+dx*.75+noise(x*.022)*6,y+dy*.68],[x+dx,y+dy]]
   run(path,r(3,14),side?shadow:rock,a*r(.043,.22))
   run(path.slice(0,3),r(.51,1.9),side?fir:cream,a*r(.15,.43))
  }
  // Белила цепляются за неровности гребня. Длинные языки снега
  // ложатся по уклону, между ними просвечивает голубоватая порода.
  const relief=max(12,lake-highest),snowLine=highest+.38*relief
  for(let i=0;i<N;i+=2){
   const x=i*step,y=crest(x)+2
   const depth=min((lake-y)*.57,snowLine-y+relief*(.081*fold(x*.022)+.019*fold(x*.083)))
   if(depth<2)continue
   const slope=(crest(x+10)-crest(x-10))/20
   const lean=Math.atan(slope)*.61+fold(x*.024)*.36
   const shade=slope>.13
   const pigment=shade?'#cedbe4':'#fffdf5'
   const l=depth*r(.45,1.05),mid=x+lean*l*.34,far=x+lean*l
   const path=[[x,y],[mid+3*noise(x*.047),y+.28*l],[mid+3*fold(.053*x)+l*lean*.23,y+.47*l],
    [mix(mid,far,.68)+r(-6,6),y+.79*l],[far+7*noise(x*.102),y+l]]
   run(path,r(3.2,9),pigment,r(.28,.62))
   run(path.slice(0,3),r(2.5,6.1),'#fffdf3',shade?.45:.76)
   if(random()<.54){
    const dark=random()<.36
    run(path.slice(1),r(.7,2.4),dark?'#475d71':'#fffefa',dark?r(.17,.55):r(.4,.96))
    for(let n=0;n<6;n++)fleck(far+r(-5,5),y+l+r(-4,10),r(.5,2.4),r(.46,2),pigment,r(.22,.96),lean)
   }
  }
  ctx.restore()
  fray(lake-24,22,10)
  for(let i=0;i<W*.39;i++){
   const x=r(0,W),y=crest(x),size=r(1,13)*pow(random(),1.7)
   if(size<1.6||y>lake-6||(y<(horizon+highest)*.5&&random()<.94)||abs(crest(x-3)-crest(x+3))>9||fold(.059*x)<-.26)continue
   hair(x,y+3,x,y-size,.7,fir,.57)
   for(let j=0;j<4;j++)fleck(x+r(-1.6,1.6),y-size+j*size*.195,r(.25,.36*size+.7),r(.64,1.7),fir,r(.11,.45))
  }
  // Смещённые друг относительно друга уступы с соснами и осенней листвой.
  // Они идут по нижней части нарисованного массива, до отражения в озере.
  const trunks=[]
  function grove(x,y,size){
   pine(x,y+.4,size,side(),r(.75,.97))
   for(let j=0;j<13;j++){
    const dx=r(-1,1)*size*105,dy=abs(dx)*.08
    fleck(x+dx,y+dy,r(.4,4),r(.33,2),j%3?iron:'#6c7359',r(.25,.68),r(-.6,.6))
   }
  }
  for(let i=0;i<Math.round(W/82);i++){
   const x=r(5,W-5),top=crest(x),h=lake-top
   if(h<34||abs(crest(x-9)-crest(x+9))>112)continue
   const y=max(snowLine+3,top+r(.42,.89)*h)
   if(y>lake-14)continue
   trunks.push({x,y,s:r(.084,.174)})
  }
  for(const {x,y,s} of trunks){
   const span=s*288
   const path=[]
   for(let j=-13;j<=13;j++){
    const u=j/13
    path.push([x+u*span,y+abs(u)*span*.17+noise(u*6+x)*1.5])
   }
   stain(x,y+span*.43,span*1.41,span*.81,rock,.45)
   for(let j=2;j<24;j++){
    const [u,v]=path[j]
    const len=span*sin(PI*j/26)*r(.36,1.56)
    run([[u,v],[u+2*noise(u*.31),v+len*.28],[u+len*.18+4*noise(u*.21),v+len]],r(1,6),fir,r(.08,.31))
    fleck(u,v+.65,r(1,4.2),r(.6,2.5),j%4?'#5e6946':'#9e5632',.64)
   }
   run(path,1.15,fir,.61)
   for(let i=0;i<12;i++){
    const a=path[floor(r(1,25))]
    hair(...a,a[0]+r(-4,5),a[1]+r(4,23),r(.4,2.1),fir,r(.16,.42))
   }
   for(let i=0;i<3;i++){
    const a=path[floor(r(4,23))]
    grove(...a,s*r(.49,.85))
   }
   grove(x,y,s)
  }
  // Дальний берег оставляет просветы, чтобы глаз мог проследить линию.
  for(const dir of [-1,1]){
   const edge=dir<0?W:0
   const span=min(W*r(.213,.362),H*.473)
   const top=t=>lake-2-(1-t)*(H*.069+29*fold(4*t+variation+dir)+8*fold(17*t))
   const bank=[]
   for(let i=0;i<=98;i++){
    const t=i/98,x=edge+dir*t*span,y=top(t)
    bank.push([x,y])
    hair(x,y,x,lake,r(2.1,8.2),random()<.63?rock:'#698567',r(.13,.41))
   }
   ctx.save();ctx.beginPath()
   ctx.moveTo(edge,lake)
   for(const p of bank)ctx.lineTo(...p)
   ctx.lineTo(edge+dir*span,lake);ctx.closePath()
   ctx.fillStyle=grad(lake-.09*H,lake,'#365954','#618376','#95b2a1')
   ctx.globalAlpha=.73;ctx.fill();ctx.restore()
   run(bank,1.24,shadow,.65)
   for(let i=0;i<29;i++){
    const [x,y]=bank[floor(r(0,91))]
    const s=r(.042,.146)
    if(i%3===0)grove(x,y,s)
    else{
     const rad=r(3,14),a=random()<.31
     const c=a?(i%2?'#b4502e':'#c5823d'):(i%4?'#446255':'#788752')
     hair(x,y+1,x,y-rad,1,iron,.81)
     for(let j=0;j<39;j++){
      const u=r(-1,1),v=r(-1,1)
      fleck(x+rad*u,y-rad*(.83+.58*v-.4*u*u),r(.6,3),r(.57,2.6),j%4?c:iron,r(.2,.82))
     }
    }
   }
  }
  fray(lake-4,9,6)
  // Перо высыхает прямо в породе. Вторая кромка подчеркнёт петли
  // и пересечения, которые не попали на линию неба.
  for(const line of strokes){
   for(let j=0;j<line.length;j++){
    const p=line[j],q=line[j-1]||p,x=p.x*W/w,y=p.y*H/h,u=q.x*W/w,v=q.y*H/h
    const size=max(1.37,min(13,(p.r+q.r)*.52*H/h)),shade=noise(x*.035+y*.011)
    const thickness=.51+.20*shade+.13*noise(y*.17+x*.07)
    hair(u,v+size*.87,x,y+size*.87,size*1.76,rock,.13+shade*.084)
    if(shade<.38)hair(u,v+size*.72,x,y+size*.72,size*.32,cream,.28-shade*.23)
    hair(u,v,x,y,max(1.2,size*thickness),fir,.7+shade*.22)
    if(random()<.44){
     const n=r(-1.6,2.4),l=r(.1,.76)
     fleck(x+size*r(-.75,.65),y+size*n,r(.34,2.74),r(.3,1.77),random()<.8?fir:cream,l,r(-1.5,1.5))
    }
    if(random()<.66)hair(u,v+size*r(1,2.4),x+r(-2,3),y+size*r(1,3.8),r(.36,1.4),fir,r(.2,.52))
   }
  }
  ctx.globalAlpha=1
  ctx.fillStyle=grad(lake,H,'#d7ded0',lakeColor,'#94bfba','#dadfcb')
  ctx.fillRect(0,lake,W,H-lake)
  ctx.save();ctx.translate(0,lake);ctx.scale(1,-.77)
  // В отражении тушь распадается на короткие полосы.
  const scale=page.height/H,depth=min(lake,(H-lake)/.77)
  const water=surface(page.width,Math.ceil(depth*scale))
  water.getContext('2d').drawImage(page,0,-(lake-depth)*scale)
  for(let y=0;y<depth;y+=1.46){
   const spread=y/H
   const x=(noise(y*.123)*2+noise(y*.46)*4+noise(y*.027)*4)*(.28+spread*1.76)
   ctx.globalAlpha=(.428-.5*spread)*r(.62,1)
   ctx.drawImage(water,0,(depth-y-1.6)*scale,page.width,1.65*scale,x,-y-1.65,W,1.65)
  }
  ctx.restore()
  for(let i=0;i<W*1.1;i++){
   const x=r(0,W),y=r(lake,H)
   hair(x,y,x+r(3,107),y+.38,r(.16,1.5),random()<.66?'#fff5de':rock,r(.035,.41))
   if(i%5===0){
    const u=sunX+r(-1,1)*((y-lake)*.22+8)
    hair(u,y,u+r(1,19),y,r(.3,1.8),'#f4cb9c',.46)
   }
  }

  // Ветви разного возраста у одной сосны. Кроны состоят из вееров хвои,
  // ветки вырастают из изломов ствола с поднутрением, кора ложится по волокну.
  function pine(x,y,size,dir,tint){
   ctx.save();ctx.translate(x,y);ctx.scale(size*dir,size)
   if(size<.14){
    const trunk=[[0,0],[6,-61],[38,-85],[34,-105],[68,-122]]
    run(trunk,9,fir,tint)
    for(let k=1;k<5;k++){
     const [a,b]=trunk[k]
     for(const d of [-1,1]){
      const wide=r(27,74)
      run([[a,b],[a+d*wide*.52,b+4],[a+d*wide,b-18]],5,fir,tint)
      for(let j=0;j<4;j++)fleck(a+d*r(15,wide+12),b-r(16,28),r(8,21),r(4,12),fir,tint*r(.54,.91))
     }
    }
    ctx.restore();return
   }
   function bough(path,width){
    run(path,width*1.35,iron,.45*tint)
    run(path,width,'#162a2e',.92*tint)
    if(size<.19||width<1.6)return
    for(let i=1;i<path.length;i++){
     const a=path[i-1],b=path[i]
     for(let k=0;k<8;k++){
      const d=r(-.6,.6)*width,u=r(0,.35),v=r(.46,1.1)
      hair(mix(a[0],b[0],u)+d,mix(a[1],b[1],u),mix(a[0],b[0],v)+d*.74,mix(a[1],b[1],v),
       r(.3,1.1),k%2?fir:'#c8ab7a',r(.11,.56)*tint)
     }
    }
   }
   function fan(X,Y,s){
    for(let j=0;j<(size>.3?9:4);j++){
     const cx=X+r(-18,18)*s,cy=Y+r(-6,4)*s
     fleck(cx,cy,r(5,16)*s,r(3,8)*s,j%2?'#31423c':'#183431',r(.32,.68)*tint,r(-.14,.11))
     if(size>.22)for(let k=0;k<15;k++){
      const ang=r(-3.21,.16),R=r(3,12)*s
      hair(cx,cy+3,cx+cos(ang)*R,cy+sin(ang)*R,r(.26,1.1),k%5?fir:'#908450',r(.23,.94)*tint)
     }
    }
   }
   const arm=[[0,0],[r(-8,8),-25],[r(-8,16),-42],[r(16,34),-62],[r(24,43),-77],[r(17,34),-87],[r(25,41),-103],[r(47,64),-111],[r(55,74),-129]]
   for(let j=0;j<arm.length-1;j++){
    const a=arm[j],b=arm[j+1]
    bough([a,[mix(a[0],b[0],.46)+r(-3,4),mix(a[1],b[1],.46)+r(-3,4)],b],11-j*1.25)
   }
   for(let j=2;j<arm.length;j++){
    const [X,Y]=arm[j],d=j%2===0?1:-1,l=r(30,67)*(j===2?1.32:1)
    const endpoint=[X+l*d,Y+r(-18,9)]
    const limb=[[X,Y],[X+l*.3*d,Y+6],[X+l*.52*d,Y+2],[X+l*.62*d,Y-4],endpoint]
    bough(limb,j<5?3.2:1.55)
    for(let k=1;k<5;k++){
     const [a,b]=limb[k],c=a+r(1,21)*d,e=b-r(8,19)
     bough([[a,b],[a+3*d,e+6],[c,e]],1.37)
     fan(c,e,r(.37,.96))
    }
   }
   fan(67,-133,1.4)
   for(let i=0;i<6;i++)bough([[0,-8],[r(-9,12),2],[r(-35,36),7]],r(.74,3))
   ctx.restore()
  }
  ctx.lineCap=ctx.lineJoin='round'
  // Сосна занимает свободную сторону берега. Когда рисунок идёт до
  // самого низа, обойдёмся одним отражением без передней скалы.
  const tip=pineSide===1?W*r(.082,.156):W*r(.84,.91)
  if(lake<H*.866){
  const ledge=lake+(H-lake)*.58
  const flank=x=>(x-tip)*pineSide/W
  const cliff=range(x=>ledge+H*min(.44,1.78*max(0,flank(x)-.025)+min(0,flank(x))*.56)+
   12*fold(x*.019+8)+6*noise(x*.087),
   H+55,['#767959','#306567','#264355','#202c36'],'#253e44',1,3,
   pineSide===1?0:W*.56,pineSide===1?W*.44:W)
  for(let i=0;i<190;i++){
   const x=tip+r(-.32,.19)*W*pineSide,y=cliff(x)
   if(x<0||x>W||y>H)continue
   const c=random()>.4?fir:random()>.87?'#9c4a34':'#887d55'
   for(let k=0;k<5;k++)fleck(x+r(-11,11),y+r(-5,9),r(.3,5.7),r(.32,2.52),c,r(.3,.84),r(-1,1))
  }
  const tree=min(W*.00177,H*.00147,max(.06,(cliff(tip)-lake+8)/191))
  for(let i=0;i<6;i++){
   const x=tip+r(-.17,.155)*W*pineSide,y=cliff(x)
   if(y<H)pine(x,y+5,tree*r(.15,.43),side(),.84)
  }
  pine(tip,cliff(tip)+5,tree,pineSide,1)
  }
  // Мягкая фактура листа и сухая пыль туши.
  ctx.globalAlpha=.084;ctx.globalCompositeOperation='multiply'
  if(art?.naturalWidth){
   const tile=surface(284,162)
   const t=tile.getContext('2d')
   for(const a of [-1,1])for(const b of [-1,1]){
    t.setTransform(a,0,0,b,a<0?284:0,b<0?162:0)
    t.drawImage(art,3,2,92,36,0,0,142,81)
   }
   ctx.fillStyle=ctx.createPattern(tile,'repeat');ctx.fillRect(0,0,W,H)
  }
  const grains=surface(192,192),gc=grains.getContext('2d')
  const paper=gc.createImageData(192,192)
  for(let i=0;i<paper.data.length;i+=4){
   paper.data[i]=paper.data[i+1]=paper.data[i+2]=random()<.53?255:24
   paper.data[i+3]=r(0,230)
  }
  gc.putImageData(paper,0,0)
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.074
  ctx.fillStyle=ctx.createPattern(grains,'repeat');ctx.fillRect(0,0,W,H)
  // Впитывание. Пишем карту расстояний в уменьшенном разрешении.
  const q=min(.62,350/max(w,h)),gw=Math.ceil(w*q),gh=Math.ceil(h*q)
  const mask=surface(gw,gh),mc=mask.getContext('2d')
  const im=mc.createImageData(gw,gh),field=new Float32Array(gw*gh)
  field.fill(1e4)
  for(const [x,y] of points){
   const j=min(gw-1,max(0,floor(x*gw))),i=min(gh-1,max(0,floor(y*gh)))
   field[i*gw+j]=0
  }
  for(const direction of [1,-1]){
   for(let k=0;k<field.length;k++){
    const i=direction===1?k:field.length-1-k,prev=i-direction*gw,col=i%gw
    if(col-direction>=0&&col-direction<gw)field[i]=min(field[i],field[i-direction]+1)
    if(prev>=0&&prev<field.length){
     field[i]=min(field[i],field[prev]+1.6)
     if(col>0&&col<gw-1)field[i]=min(field[i],min(field[prev-1],field[prev+1])+1.9)
    }
   }
  }
  let far=0
  for(let i=0;i<field.length;i++){
   const x=i%gw,y=floor(i/gw)
   const n=.1*fold(x*.044+y*.018)+.12*fold(y*.057)+.08*noise(x*.12+y*.11)+.041*noise(y*.58+x*.42)+r(-.028,.028)
   field[i]=pow(field[i]/min(gw,gh),.74)*(1+n)
   far=max(far,field[i])
   im.data[4*i]=im.data[4*i+1]=im.data[4*i+2]=255
  }
  for(let i=0;i<field.length;i++)field[i]=min(1,field[i]/max(.001,far)*1.25)
  // На ранней стадии по каждой черте растекаются три прожилки.
  // Расстояние между ними зависит от нажима. Высыхая, они ложатся на гребень.
  const veins=[]
  for(const line of strokes){
   if(line.length<2)continue
   const vein=[]
   for(let i=0;i<line.length;i++){
    const p=line[i],before=line[max(0,i-1)],after=line[min(line.length-1,i+1)]
    const dx=after.x-before.x,dy=after.y-before.y
    const size=min(12,p.r||3)*H/h/max(.1,Math.hypot(dx,dy))
    const a=W*p.x/w,b=H*p.y/h
    vein.push([a,b,-dy*size,dx*size,r(.65,1.3)])
   }
   veins.push(vein)
  }
  const stamp=surface(page.width,page.height),buf=stamp.getContext('2d')
  const ripples=Array.from({length:170},()=>[r(.25,.78)*W,r(lake+4,lake+(H-lake)*.93),r(.6,12),r(0,7)])
  // Каждая прядь тумана имеет собственный рваный край и медленный ход.
  const fog=Array.from({length:3},()=>{
   const tile=surface(478,94),c=tile.getContext('2d')
   for(let i=0;i<220;i++){
    const z=r(0,1),q=sin(z*PI),x=54+z*370,y=47+5*sin(z*11)+r(-17,17)*q
    const radius=r(6,23)*q+2
    c.save();c.translate(x,y);c.scale(2.25,1)
    const a=c.createRadialGradient(0,0,0,0,0,radius)
    a.addColorStop(0,'#fffced4f');a.addColorStop(.58,'#fcf9f11c');a.addColorStop(1,'#fcf9f100')
    c.fillStyle=a;c.fillRect(-radius,-radius,2*radius,2*radius);c.restore()
   }
   return tile
  })
  const mist=Array.from({length:13},(_,i)=>[r(-.05,1.05),lake-relief*r(.025,i%3?.29:.48),
   r(.29,.64)*max(W,H*.68),r(.045,.147)*H,r(.028,.1),fog[i%3]])
  const snow=[]
  for(let j=0;j<min(480,W*.72);j++){
   const x=r(0,W),y=crest(x)
   if(y>highest+relief*.54)continue
   snow.push([x,y,r(.5,1.95),random(),r(.052,.15),r(0,2*PI)])
  }
  state={w,h,W,H,lake,main,sunX,sunY,page,stamp,buf,field,im,mask,mc,ripples,pineSide,tip,veins,mist,snow,relief}
 }
 function draw(g,age,still){
  if(!state)return
  const {w,h,W,H,lake,main,sunX,sunY,page,stamp,buf,field,im,mask,mc,ripples,pineSide,tip,veins,mist,snow,relief}=state
  if(still)age=8
  if(age<0)return
  const growing=age<6.9
  if(growing){
   const travel=age/6.9*1.26
   for(let i=0;i<field.length;i++){
    const a=clamp((travel-field[i])/.255)
    im.data[i*4+3]=255*a*a*(3-2*a)
   }
   mc.putImageData(im,0,0)
   buf.globalCompositeOperation='copy';buf.drawImage(page,0,0)
   buf.globalCompositeOperation='destination-in';buf.drawImage(mask,0,0,stamp.width,stamp.height)
  }
  g.save()
  g.drawImage(growing?stamp:page,0,0,w,h)
  g.scale(w/W,h/H)
  if(age<2.8){
   g.lineCap=g.lineJoin='round'
   for(const strand of [-1,1,0]){
    g.globalAlpha=smooth(.03,.46,age)*(1-smooth(1.07,2.8,age))*(strand?.38:.63)
    g.lineWidth=strand?.83:1.75
    g.strokeStyle=strand?'#26595a':'#143a3d'
    g.beginPath()
    for(const vein of veins){
     for(let i=0;i<vein.length;i++){
      const [x,y,a,b,k]=vein[i],t=smooth(.44,2.13+(x/W)*.65,age)
      const d=strand*k*smooth(.06,.93,age)*(1.26+sin(x*.019+age*.64))*(1-t)
      const X=x+d*a,Y=y+d*b
      if(i)g.lineTo(X,Y);else g.moveTo(X,Y)
     }
    }
    g.stroke()
   }
  }
  const live=smooth(3.9,6.6,age)
  if(live>0){
   for(const [x,y,width,height,v,tile] of mist){
    const wave=sin(age*v*1.67+x*16)
    const cx=x*W+wave*min(99,W*.12),cy=y+8*cos(age*v*1.91+x*6)
    g.globalAlpha=(.36+.127*cos(age*v*2+x*32))*live
    g.drawImage(tile,cx-width/2,cy-height/2,width,height*(.92+.19*wave))
   }
   // Короткие пути снежинок начинаются и растворяются над верхними склонами.
   g.fillStyle='#fffcf2'
   for(const [x,y,size,phase,speed,a] of snow){
    const v=(phase+age*speed)%1
    const py=y+relief*(v*.51-.13),px=x+26*v+9*sin(a+v*5)
    if(py>=lake)continue
    g.globalAlpha=.92*live*sin(PI*v)
    g.beginPath();g.ellipse(px,py,size,size*1.3,-.48,0,PI*2);g.fill()
   }
   for(const [x,y,len,b] of ripples){
    const shift=sin(age*.82+b)
    const reach=clamp((y-lake)/(H*.19))
    const dx=(x-tip)*pineSide
    if(dx<W*reach*.4||dx>W*.63)continue
    g.fillStyle=b>2?'#fff5ce':'#2e7176'
    g.globalAlpha=(.16+.45*shift**4)*live
    g.fillRect(x+len*shift,y,len*(.8+.7*shift),.6+reach)
   }
   // Птицы вдали. Ближнее крыло чуть опережает дальнее.
   const glide=(age-4.1)/24
   for(let i=0;i<6;i++){
    const x=sunX+(main-sunX)*glide*1.8-29*pineSide*i
    const y=sunY+56+i*8+23*sin(i*13.53)+14*cos(3*glide+i)
    const a=age*(3.46+i*.062)+i*1.38,d=4+3*sin(i*.69)
    g.lineWidth=1.36;g.strokeStyle='#253d3b';g.globalAlpha=.77*live
    g.beginPath();g.moveTo(x-d,y-d*sin(a))
    g.quadraticCurveTo(x-d*.48,y-d*(.54+.34*sin(a)),x,y+1)
    g.quadraticCurveTo(x+d*.36,y-d*(.57+.32*sin(a+.16)),x+d,y-d*sin(a+.17));g.stroke()
   }
  }
  g.restore()
 }
 return {prepare,draw,clear}
}

// Свободная кисть. Штрихи хранятся только в открытом листе.
function yadingStage(art,reduce,returnToDay){
 let mode='day',strokes=[],dismiss,ready=false
 function open(){
  if(mode!=='day')return
  const dialog=document.createElement('dialog')
  dialog.className='yading-stage'
  dialog.setAttribute('aria-label','Даочэн-Ядин. Письмо тушью')
  dialog.innerHTML=`
<style>
html body dialog.yading-stage{
 position:fixed;inset:0;box-sizing:border-box;max-width:none;max-height:none;width:100vw;height:100%;height:100dvh;
 background:#f6eddb;color:#4f392e;padding:0;border:0;margin:0;overflow:hidden;touch-action:none;overscroll-behavior:contain;
 font:normal 18px/1.26 var(--serif,Georgia);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;
 --top:max(12px,env(safe-area-inset-top));--edge:max(12px,env(safe-area-inset-right));--bottom:max(15px,env(safe-area-inset-bottom))
}
.yading-stage::backdrop{background:#f5edda}
.yading-stage [hidden]{display:none!important}
.yading-surface{display:block;position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:default}
.yading-stage[data-mode=write] .yading-surface{cursor:crosshair}
.yading-stage[data-mode=write] .yading-surface:active{cursor:none}
.yading-stage .y-info{position:absolute;pointer-events:none;left:5%;right:5%;text-align:center;top:50%;transform:translateY(-50%);color:#4b4539;font:normal clamp(22px,3vw,34px)/1.3 var(--serif,Georgia)}
html body .yading-stage button[data-y]{
 position:absolute;bottom:var(--bottom);left:50%;transform:translateX(-50%);margin:0;padding:9px 23px;
 font:normal 18px/1.22 var(--serif,Georgia);white-space:nowrap;box-sizing:border-box;min-height:44px;
 background:#811e2c;color:#fff4dc;border:0;border-radius:0;cursor:pointer;box-shadow:none;
 touch-action:manipulation;-webkit-tap-highlight-color:transparent;
 clip-path:polygon(0 1%,22% 2%,72% 0,100% 2%,99% 38%,100% 83%,99.5% 100%,56% 98%,0 100%,.8% 52%)
}
html body .yading-stage button[data-y=clear]{
 left:max(env(safe-area-inset-left),min(4vw,36px));width:clamp(72px,21vw,112px);height:clamp(48px,13vw,68px);
 background:transparent;padding:0;transform:none;clip-path:none;cursor:grab;color:#632829;touch-action:none
}
html body .yading-stage button[data-y=clear]:active{cursor:grabbing}
html body .yading-stage button[data-y]:hover{filter:brightness(.94)}
html body .yading-stage button[data-y]:focus-visible{clip-path:none;outline:2px solid currentColor;outline-offset:-4px}
@media(max-width:600px),(max-height:500px){
 html body .yading-stage button[data-y]{font-size:16px;padding:8px 14px}
}
</style>
<canvas class="yading-surface"></canvas>
<button type="button" class="panorama-exit">← К панораме</button>
<div class="y-info" role="status">Напишите что-нибудь</div>
<button type="button" data-y="clear" aria-label="Протереть весь лист. Перетащите тряпку, чтобы стереть часть рисунка" hidden></button>
<button type="button" data-y="release" hidden>Оживить</button>
<button type="button" data-y="again" hidden>Написать снова</button>`
  const find=s=>dialog.querySelector(s),button=id=>find('[data-y='+id+']')
  const paper=find('canvas'),g=paper.getContext('2d',{alpha:false}),message=find('.y-info')
  const cloth=button('clear'),release=button('release'),again=button('again')
  const ink=yadingManuscript(art)
  const controller=new AbortController(),signal=controller.signal
  const tile=document.createElement('canvas'),brush=document.createElement('canvas')
  tile.width=438;tile.height=158
  const grain=tile.getContext('2d'),pen=brush.getContext('2d')
  for(const a of [-1,1])for(const b of [-1,1]){
   grain.setTransform(a,0,0,b,a<0?438:0,b<0?158:0);grain.drawImage(art,3,2,110,38,0,0,219,79)
  }
  grain.setTransform(1,0,0,1,0,0)
  grain.fillStyle='#fffbf6ba';grain.fillRect(0,0,438,158)
  const trace=document.createElement('canvas')
  trace.width=1254;trace.height=604
  const faint=trace.getContext('2d')
  faint.drawImage(art,412,1,698,335,0,0,1254,604)
  faint.globalCompositeOperation='destination-in'
  const veil=faint.createLinearGradient(0,0,0,200)
  veil.addColorStop(0,'#0000');veil.addColorStop(.33,'#0001');veil.addColorStop(1,'#000')
  faint.fillStyle=veil;faint.fillRect(0,0,1254,604)
  const silk=g.createPattern(tile,'repeat')
  let w=0,h=0,hold=null,raf=0,previous=0,age=0
  let rest=null,rag=null,auto=null,home=null,scale=1
  const current=()=>strokes.map(line=>line.map(({x,y,r})=>({x,y,r})))
  function reset(){
   hold=auto=home=rag=null;strokes=[];ink.clear();age=0;pen.clearRect(0,0,w,h)
  }
  function status(){
   dialog.dataset.mode=mode
   const writing=mode==='write',blank=!strokes.length
   message.hidden=!writing||!blank||!!hold||!!home
   release.hidden=!writing||blank||!!auto
   again.hidden=writing
   cloth.hidden=!writing||blank&&!hold&&!home
   if(!cloth.hidden){
    const rect=cloth.getBoundingClientRect()
    rest={x:rect.left+rect.width/2,y:rect.top+rect.height/2}
    scale=rect.width/106
   }
   paper.setAttribute('aria-label',writing?'Лист для письма кистью':'Пейзаж из ваших штрихов')
   ready=!auto;request()
  }
  function blankSheet(){
   reset();mode='write';status()
  }
  function mark(a,b){
   const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),n=max(1,Math.ceil(d/max(.8,(a.r+b.r)*.21)))
   pen.save();pen.fillStyle='#192e2a'
   for(let i=1;i<=n;i++){
    const u=i/n,x=a.x+dx*u,y=a.y+dy*u,r=a.r+(b.r-a.r)*u
    pen.globalAlpha=.47+.12*cos(x*.17+y*.44)
    pen.beginPath();pen.ellipse(x,y,r*.7,r*1.31,.68,0,PI*2);pen.fill()
    pen.globalAlpha=.24
    for(let j=0;j<4;j++){
     const v=j*2.15+.01*x,s=r*(1.03+.16*sin(.7*x+.46*y+j))
     pen.fillRect(x+cos(v)*s,y+sin(v)*s,.9,1.4)
    }
   }
   pen.restore()
  }
  function repaint(){
   pen.clearRect(0,0,w,h)
   for(const line of strokes)for(let i=0;i<line.length;i++)mark(line[i-1]||line[i],line[i])
  }
  function fit(){
   const W=paper.clientWidth,H=paper.clientHeight
   if(!W||!H||(W===w&&H===h))return
   if(auto)reset()
   if(w&&h)for(const line of strokes)for(const p of line){p.x*=W/w;p.y*=H/h;p.r*=min(W,H)/min(w,h)}
   w=W;h=H;hold=home=rag=null
   const px=min(devicePixelRatio||1,2.25,Math.sqrt(2350000/(w*h)))
   paper.width=brush.width=Math.round(w*px);paper.height=brush.height=Math.round(h*px)
   for(const ctx of [g,pen])ctx.setTransform(paper.width/w,0,0,paper.height/h,0,0)
   repaint()
   if(mode==='bloom')ink.prepare(current(),w,h)
   status()
  }

  // Проверяем весь путь ткани с предыдущего события, в том числе при быстром свайпе.
  // Разрыв разделяет штрих навсегда — ни поворот экрана, ни проявление гор его не склеят.
  function rub(p){
   const a=rag||rest
   rag=p
   const rx=43*scale,ry=21*scale,vx=(p.x-a.x)/rx,vy=(p.y-a.y)/ry,len=vx*vx+vy*vy
   const out=[]
   let dirty=false
   for(const line of strokes){
    let part=null
    for(const q of line){
     const x=(q.x-a.x)/rx,y=(q.y-a.y)/ry,u=len?clip01((x*vx+y*vy)/len):0
     if((x-u*vx)**2+(y-u*vy)**2<=1){
      part=null;dirty=true
     }else{
      if(!part)out.push(part=[])
      part.push(q)
     }
    }
   }
   if(dirty){strokes=out;repaint()}
   request()
  }
  function putBack(){
   if(rag&&!reduce.matches)home={...rag,time:0}
   rag=null;status()
  }
  // По касанию ткань проходит только по занятой чернилами части листа.
  function wash(){
   if(mode!=='write'||!strokes.length||hold||auto)return
   if(reduce.matches){blankSheet();return}
   let x1=w,y1=h,x2=0,y2=0
   for(const line of strokes)for(const p of line){
    x1=min(x1,p.x-p.r*1.6);y1=min(y1,p.y-p.r*1.6)
    x2=max(x2,p.x+p.r*1.6);y2=max(y2,p.y+p.r*1.6)
   }
   const rows=min(5,max(1,Math.ceil((y2-y1)/(42*scale))))
   auto={x1:x1-10,x2:x2+10,y2,row:(y2-y1)/rows,rows,time:0}
   home=null;previous=0;status()
  }
  function wipe(dt){
   const t=auto
   t.time+=dt
   const y=t.y2-t.row*.5
   if(t.time<.18){
    const u=ease(t.time/.18)
    rag={x:rest.x+(t.x1-rest.x)*u,y:rest.y+(y-rest.y)*u}
   }else{
    const z=(t.time-.18)/(.135+.14/t.rows),i=Math.floor(z),k=z-i
    if(i>=t.rows){
     pen.clearRect(0,0,w,h);strokes=[];auto=null;putBack()
     return
    }
    const distance=(t.x2-t.x1)*ease(k/.91)
    const x=i%2?t.x2-distance:t.x1+distance
    rag={x,y:y-t.row*(i+(i+1<t.rows?ease((k-.84)/.16):0))+scale*sin(PI*k)*4}
    const bottom=t.y2-i*t.row
    // Стираем уже пройденные ряды и след до текущего положения ткани.
    pen.clearRect(0,bottom,w,h)
    pen.clearRect(i%2?x-8:0,bottom-t.row-2,i%2?w:x+8,t.row+4)
   }
  }
  function request(){
   if(!raf&&dialog.open&&!document.hidden)raf=requestAnimationFrame(frame)
  }
  function frame(now){
   raf=0
   const dt=previous?min(.07,(now-previous)/1000):0
   previous=now
   if(!w||!h||!dialog.open)return
   const still=reduce.matches,bloom=mode==='bloom'
   if(auto){if(still)blankSheet();else wipe(dt)}
   if(bloom)age=still?8:age+dt
   g.globalAlpha=1;g.fillStyle=silk;g.fillRect(0,0,w,h)
   g.fillStyle='#fff9ea66';g.fillRect(0,0,w,h)
   g.save()
   if(!bloom||age<1.6){
    const tw=max(w,h*1.38)
    g.globalAlpha=bloom?.12*fade(age,1.6,0):strokes.length?.12:.29
    g.drawImage(trace,(w-tw)/2,h-tw*.31,tw,tw*.482)
   }
   g.globalAlpha=bloom?.9*fade(age,3.8,.5)+.1*fade(age,5,3.8):1
   if(g.globalAlpha>0)g.drawImage(brush,0,0,w,h)
   g.restore()
   if(bloom){ink.draw(g,age,still);if(!still)request();return}
   if(!cloth.hidden){
    let p=rag||rest,pressure=rag?1:0
    if(home){
     home.time+=dt
     const u=still?1:ease(home.time/.27)
     p={x:home.x+(rest.x-home.x)*u,y:home.y+(rest.y-home.y)*u}
     pressure=1-u
     if(u===1){home=null;status()}
    }
    g.save();g.translate(p.x,p.y);g.scale(scale,scale)
    yadingCloth(g,0,0,.1-.23*pressure,pressure);g.restore()
    if(auto||home)request()
   }
   if(hold&&!hold.cloth){
    const tip=strokes[strokes.length-1].at(-1)
    yadingPen(g,tip.x,tip.y,max(80,min(152,min(w,h)*.26)),-.91)
   }
  }
  function append(e,last=false){
   const line=strokes[strokes.length-1],prev=line[line.length-1]
   const x=e.clientX,y=e.clientY
   const d=prev?Math.hypot(x-prev.x,y-prev.y):0
   if(prev&&d<.65)return
   const v=d/max(4,e.timeStamp-hold.stamp),base=max(4.8,min(10,min(w,h)*.014))
   const r=base*(e.pointerType==='pen'?(.24+1.33*e.pressure):.22+1.24/(1+v*2.05))
   const p={x,y,r:last?.22*base:prev?prev.r*.56+r*.44:r*.58}
   // Подвыборка по длине нужна для точного стирания даже между редкими событиями.
   const n=Math.ceil(d/2.5)
   for(let i=1;i<n;i++)line.push({x:prev.x+(x-prev.x)*i/n,y:prev.y+(y-prev.y)*i/n,r:prev.r+(p.r-prev.r)*i/n})
   line.push(p);hold.stamp=e.timeStamp;mark(prev||p,p)
   request()
  }
  paper.onpointerdown=e=>{
   if(hold||e.button!==0||!e.isPrimary||mode!=='write')return
   if(auto)blankSheet()
   hold={id:e.pointerId,stamp:e.timeStamp}
   paper.setPointerCapture(e.pointerId)
   strokes.push([]);append(e);status()
  }
  paper.onpointermove=e=>{
   if(hold?.id!==e.pointerId||hold.cloth)return
   const points=e.getCoalescedEvents?.()
   if(points?.length)for(const p of points)append(p)
   else append(e)
  }
  paper.onpointerup=e=>{
   if(hold?.id!==e.pointerId)return
   append(e,true);hold=null;request()
  }
  cloth.onpointerdown=e=>{
   if(hold||e.button!==0||!e.isPrimary||auto||mode!=='write')return
   home=null;hold={id:e.pointerId,x:e.clientX,y:e.clientY,cloth:true}
   cloth.setPointerCapture(e.pointerId)
  }
  cloth.onpointermove=e=>{
   if(hold?.id!==e.pointerId||!hold.cloth)return
   const x=e.clientX,y=e.clientY
   if(!rag&&Math.hypot(x-hold.x,y-hold.y)<5)return
   rub({x,y})
  }
  cloth.onpointerup=e=>{
   if(hold?.id!==e.pointerId)return
   cloth.onpointermove(e)
   hold=null
   if(rag)putBack()
   else wash()
  }
  cloth.onclick=e=>{if(e.detail===0&&!e.pointerType)wash()}
  function cancel(e){
   if(!hold||(e.pointerId!=null&&hold.id!==e.pointerId))return
   hold=null
   if(rag)putBack()
   else request()
  }
  paper.onpointercancel=paper.onlostpointercapture=cloth.onpointercancel=cloth.onlostpointercapture=cancel
  dialog.onkeydown=e=>e.stopPropagation()
  again.onclick=blankSheet
  release.onclick=()=>{
   if(!strokes.length||hold||auto||mode!=='write')return
   home=null;ink.prepare(current(),w,h);mode='bloom';age=0;previous=0;status()
  }
  function pause(e){previous=0;cancel(e);request()}
  reduce.addEventListener('change',pause,{signal})
  document.addEventListener('visibilitychange',pause,{signal})
  window.addEventListener('blur',pause,{signal})
  const observer=new ResizeObserver(fit)
  dismiss=()=>{
   if(mode==='day')return
   mode='day';ready=false
   observer.disconnect();controller.abort();cancelAnimationFrame(raf)
   reset();paper.width=brush.width=1
   dialog.close();dialog.remove();dismiss=null;returnToDay()
  }
  dialog.oncancel=e=>{e.preventDefault();dismiss?.()}
  find('.panorama-exit').onclick=dismiss
  document.body.append(dialog);dialog.showModal();observer.observe(paper);blankSheet();fit()
 }
 return {get mode(){return mode},open,close:()=>dismiss?.(),state:()=>({ready,strokes:strokes.length})}
}

// Обход живёт на том же полотне, что и статья. Для письма нужен чистый лист.
window.mountYading=function(box,art,reduce,repaint,canvas,{pines,desk}){
 const events=new AbortController(),signal=events.signal
 const qa=new URLSearchParams(location.search).has('yadingQA')
 const prior=canvas.style.pointerEvents,oldTouch=canvas.style.touchAction
 box.removeAttribute('aria-hidden')
 canvas.style.pointerEvents='auto';canvas.style.touchAction='none'
 function button(name,title){
  const el=document.createElement('button')
  el.type='button';el.className='yading-'+name
  el.style.cssText='position:absolute;display:block;padding:0;margin:0;border:0;background:none;pointer-events:auto;cursor:pointer;touch-action:none;box-shadow:none;outline-offset:1px;outline-color:#ab5141;-webkit-tap-highlight-color:transparent'
  el.setAttribute('aria-label',title);box.append(el)
  return el
 }
 const stage=yadingStage(art,reduce,()=>{if(!signal.aborted){idle=0;sync();repaint()}})
 const tour=yadingWalk(art,pines)
 const peak=button('peak','Обойти гору')
 const brush=button('brush','Написать что-нибудь кистью')
 brush.setAttribute('aria-haspopup','dialog')
 const targets=new Map([[peak,'peak'],[brush,'brush']])
 let epoch,now=0,seen=false,hint=false,press=null,geo,origin
 let travel=0,walking=false,manual=false,returning=null,last=0,drift=0,age=0
 let autoPending=true,idle=0
 function sync(){
  peak.setAttribute('aria-pressed',String(walking))
  brush.setAttribute('aria-expanded',String(stage.mode!=='day'))
  peak.setAttribute('aria-label',walking?'Вернуться к исходному виду':'Обойти гору')
 }
 function finish(immediate=false){
  // Шов замкнутого обхода не требует перехода. При досрочном возврате
  // ненадолго оставляем текущий ракурс поверх начального.
  if(walking&&!immediate&&!reduce.matches&&abs(travel-Math.round(travel))>.001){
   const view=document.createElement('canvas')
   view.width=canvas.width;view.height=canvas.height
   view.getContext('2d').drawImage(canvas,0,0)
   returning={view,time:now}
  }else returning=null
  autoPending=false;walking=false;manual=false;drift=0;press=null;travel=0
  sync()
 }
 function begin(){
  autoPending=false;walking=true;travel=age=drift=0;manual=false;sync()
  returning=null
  if(reduce.matches)repaint()
 }
 function tap(key){
  if(key==='brush'){
   // Кисть прерывает обход, но не отменяет его. Явную остановку сохраняем.
   seen=true
   if(walking){finish(true);autoPending=true}
   returning=null;stage.open();sync();repaint();return
  }
  if(walking){finish();repaint();return}
  if(key==='peak')begin()
 }
 function fit(ox,oy,unit,dpr,ctx){
  const r=box.getBoundingClientRect(),w=r.width,h=r.height
  const compact=w<innerWidth-1||h<innerHeight-1,short=h<260
  const layout=yadingLayout(w,h,compact),{x,y,s}=layout
  const map=document.querySelector('#view')?.getBoundingClientRect()
  const edge=map?.width?map.left-r.left:w*.72
  // Край скалы уходит под нижний обрез. На узком листе он входит слева.
  const size=compact?min(219,max(143,min(h*.36,edge*.94))):min(312,max(176,min(w*.191,h*.344)))
  const bx=compact?min(edge*.43,size*.47):min(edge-size*.49,w*.50)
  const by=h-size*.495
  origin={dpr,w,h,layout,short,size,bx,by};geo={x:r.left+x,y:r.top+y,s}
  returning=null
  const spot=(el,x1,x2,y1,y2)=>{
   const a=max(0,x+x1*s),b=min(w,x+x2*s),u=max(0,y+y1*s),v=min(h,y+y2*s)
   Object.assign(el.style,{left:a+'px',top:u+'px',width:max(0,b-a)+'px',height:max(0,v-u)+'px'})
  }
  spot(peak,475,983,-32,145)
  const a=size*.43,b=max(23,size*.145),cy=by+size*.225
  Object.assign(brush.style,{left:bx-a+'px',top:cy-b+'px',width:2*a+'px',height:2*b+'px'})
  press=null
 }
 box.addEventListener('pointerdown',e=>{
  if(!geo||!e.isPrimary||e.button!==0||press)return
  let key=targets.get(e.target)||null
  // На телефоне браузер расширяет цель тапа до ближайшей кнопки.
  // Свайп, начатый в долине под вершиной, должен перелистнуть атлас.
  if(key==='peak'&&e.clientY>geo.y+145*geo.s)key=null
  press={id:e.pointerId,x:e.clientX,y:e.clientY,key,moved:false,pan:false,start:travel}
  if(e.isTrusted)e.target.setPointerCapture(e.pointerId)
 },{signal})
 box.addEventListener('pointermove',e=>{
  if(press?.id!==e.pointerId)return
  if(Math.hypot(e.clientX-press.x,e.clientY-press.y)>8)press.moved=true
  if(press.key==='peak'&&(press.pan||abs(e.clientX-press.x)>8)){
   if(!walking)begin()
   press.pan=true
   manual=true
   travel=press.start+(press.x-e.clientX)/origin.w*min(.175,.115*origin.w/origin.h)
   if(reduce.matches)repaint()
  }
 },{signal})
 box.addEventListener('pointerup',e=>{
  if(press?.id!==e.pointerId)return
  const a=press;press=null
  const dx=e.clientX-a.x,dy=e.clientY-a.y
  if(a.pan){
   e.stopPropagation()
   drift=2.3
   return
  }
  if(!a.moved&&Math.hypot(dx,dy)<12)tap(a.key)
 },{signal})
 function cancel(){press=null;if(manual)drift=.45}
 box.addEventListener('pointercancel',cancel,{signal})
 window.addEventListener('blur',cancel,{signal})
 document.addEventListener('visibilitychange',cancel,{signal})
 for(const [el,id] of targets){
  el.onclick=e=>{
   if(e.detail!==0||e.pointerType)return
   if(stage.mode==='day')tap(id)
  }
  el.onkeydown=e=>{
   if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&walking){
    e.preventDefault();e.stopPropagation()
    travel+=e.key==='ArrowRight'?.038:-.038;manual=true;drift=2.3;repaint();return
   }
   if(e.key!==' '&&e.key!=='Enter')return
   e.stopPropagation();e.preventDefault()
   if(!e.repeat&&!press)tap(id)
  }
 }
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&(walking||stage.mode!=='day')){
   e.stopImmediatePropagation();e.preventDefault();cancel()
   if(stage.mode!=='day')stage.close()
   else{finish(true);repaint()}
  }
 },{capture:true,signal})
 reduce.addEventListener('change',()=>{cancel();idle=0;if(walking)finish(true);repaint()},{signal})
 // Кисть с тушечницей лежит на неподвижном камне перед путником.
 function tools(g,time,still){
  const {bx,by,dpr,size,short}=origin
  g.save();g.scale(dpr,dpr)
  g.drawImage(desk,bx-size*.5,by,size,size*.5)
  if(hint){
   g.translate(bx+size*.021,by+size*.249)
   g.rotate(-1.11)
   scrollHand(g,0,2*sin(time*3),short?.77:min(1.02,size/186),still?.86:.91*fade(time,6.65,5.85))
  }
  g.restore()
 }
 function walk(g,t,dt,still){
  const {w,h,dpr,layout}=origin
  if(walking){
   if(manual&&!press&&!still){
    drift-=dt
    if(drift<=0){manual=false;age=0;travel-=Math.floor(travel)}
   }
   if(!manual&&!press&&!still){
    // На узком экране свиток длиннее относительно окна. Жест остаётся прямым.
    const secondsPerTurn=129+36*fade(w/h,1.35,.49)
    age+=dt
    const speed=ease(age/2)*min(1,.038+max(0,1-travel)*42)
    travel+=dt*speed/secondsPerTurn
    if(travel>=1){travel=1;finish()}
   }
  }
  g.save();g.scale(dpr,dpr)
  tour.paint(g,w,h,walking?travel:0,still?0:t,layout)
  g.restore()
  if(returning){
   const f=fade(now-returning.time,0,.7)
   if(f>=1)returning=null
   else{
    g.save();g.globalAlpha=1-f;g.drawImage(returning.view,0,0);g.restore()
   }
  }
 }
 function draw(g,elapsed){
  if(!origin)return
  // У карты и панорамы общие часы, при возвращении отсчитываем паузу заново.
  epoch??=elapsed
  const time=elapsed-epoch
  const still=reduce.matches
  const dt=min(.12,max(0,time-last));last=now=time
  if(stage.mode!=='day'){hint=false;return}
  // Считаем только время видимого пейзажа. Под листом и в фоновой вкладке часы стоят.
  if(autoPending&&!still&&!press){
   idle+=dt
   if(idle>=2)begin()
  }
  walk(g,time,dt,still)
  hint=!seen&&(still||time<6.65)
  tools(g,still?0:time,still)
 }
 function dispose(){
  events.abort();stage.close()
  for(const b of targets.keys())b.remove()
  box.setAttribute('aria-hidden','true')
  canvas.style.pointerEvents=prior;canvas.style.touchAction=oldTouch
  if(qa)delete window.yadingState
 }
 if(qa)window.yadingState=()=>({geo,mode:stage.mode!=='day'?stage.mode:walking?'walk':'day',...stage.state(),travel,ready:walking||stage.state().ready,hint})
 sync()
 return {playing:()=>true,frame:yadingFrame,background(){},fit,draw,dispose}
}

})()