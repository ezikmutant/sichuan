;(()=>{
const riverParts={"grip":[0,0,70,119],"indigo":[74,0,150,100],"red":[228,0,150,82],"elder":[382,0,150,103],"ivory":[0,123,150,102],"ochre":[154,123,150,81],"jade":[308,123,150,104],"blue":[462,123,150,107],"grey":[0,234,150,106],"spirit":[0,344,496,320],"stone":[0,668,234,204]}
// Один след до отпускания. Считаем расстояния в экранных пикселях,
// чтобы плотность экрана и частота событий не меняли форму росчерка.
function lakeStroke(x,y){
 const points=[{x,y,d:0}]
 let step=3
 const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y)
 function z(end){
  const start=points[0],w=end.x-start.x,h=end.y-start.y
  if(Math.abs(w)<24||Math.abs(h)<20||w*h<0||h/w<.24||h/w>2)return false
  // Два противоположных угла по разные стороны диагонали от начала к концу.
  let b=start,c=start,high=0,low=0
  for(const p of points){
   const span=(p.x-start.x)/w-(p.y-start.y)/h
   if(span>high){high=span;b=p}
   if(span<low){low=span;c=p}
  }
  if(high<.58||low>-.58||b.d>=c.d)return false
  const first=(b.x-start.x)/w,last=(end.x-c.x)/w
  if(first<.6||first>1.65||last<.6||last>1.65)return false
  if((b.x-c.x)/w<.58||Math.abs((b.y-start.y)/h)>.3||Math.abs((end.y-c.y)/h)>.3)return false
  // Исключаем прямоугольные повороты и петли вместо соединительного штриха.
  const straight=(a,b)=>b.d-a.d<=distance(a,b)*1.13+2
  return straight(start,b)&&straight(b,c)&&straight(c,end)
 }
 function spiral(end){
  if(points.length<12)return false
  // Касательные через равные интервалы пути. Сравниваем, на сколько
  // поворачивает рука в первой и второй половине одной и той же дуги.
  let prev=points[0],j=1,heading,angle=0,variation=0,half=0
  const n=Math.min(32,Math.floor(end.d/6))
  for(let i=1;i<=n;i++){
   const at=end.d*i/n
   while(j<points.length-1&&points[j].d<at)j++
   const a=points[j-1],b=points[j],u=(at-a.d)/(b.d-a.d)
   const q={x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u}
   const dir=Math.atan2(q.y-prev.y,q.x-prev.x)
   if(i>1){
    const turn=Math.atan2(Math.sin(dir-heading),Math.cos(dir-heading))
    angle+=turn;variation+=Math.abs(turn)
    if(i<=n/2)half+=turn
   }
   heading=dir;prev=q
  }
  return Math.abs(angle)>2.24*Math.PI&&Math.abs(angle)>.64*variation&&
   Math.abs(half)>.45*Math.PI&&Math.abs(angle-half)>.45*Math.PI&&Math.abs(2*half-angle)>1.05
 }
 return (x,y)=>{
  const last=points.at(-1),delta=Math.hypot(x-last.x,y-last.y)
  if(delta<step)return
  const p={x,y,d:last.d+delta}
  points.push(p)
  if(points.length>=257){
   for(let i=1;i<=128;i++)points[i]=points[2*i]
   points.length=129;step*=2
  }
  if(p.d<85)return
  if(z(p))return 'shame'
  if(spiral(p))return 'greed'
 }
}

// Лэшань. У обеих картин одна сетка 480 × 240, но разные берега.
// С оригинала берём только лодки, фарватер следует акварели leshan-ink.
const riverBank=[[95,215],[162,197],[207,184],[244,173],[284,164],[321,155],[349,148],[374,142],[397,131],[397,111],[414,114],[436,119],[449,124],[456,128],[463,134]]
window.leshanBoats=function(canvas,art,signal){
 const {min,max,abs,hypot,sin,exp,PI,random}=Math
 const clamp=(n,a,b)=>max(a,min(b,n))
 const smooth=u=>(u=clamp(u,0,1),u*u*(3-2*u))
 const bank=riverBank
 const cape=[[360,240],[361,240],[361,201],[370,194],[386,188],[398,184],[410,174],[419,172],[434,166],[438,156],[452,149],[457,148],[463,134]]
 const farBank=[[335,96],[344,103],[351,107],[354,116],[370,120],[389,126],[397,131]]
 const bend=[[335,95],[351,94],[365,95],[365,105],[381,108],[395,110],[414,114]]
 const channelEnd=[[365,95],[388,94]],island=[[365,105],[373,101],[388,94]]
 const bottomEdge=[[361,240]]
 const nearBank=[[361,201],[381,206],[396,209],[397,212],[412,216],[425,219],[426,222],[445,228],[457,232],[472,240]]
 function edge(points,x){
  for(let i=1;i<points.length;i++){
   const [a,b]=points[i-1],[c,d]=points[i]
   if(x<=c)return b+(d-b)*clamp((x-a)/(c-a),0,1)
  }
  return points.at(-1)[1]
 }
 function cut(x,y,w,h,shape){
  const c=document.createElement('canvas')
  c.width=w*4;c.height=h*4
  const p=c.getContext('2d')
  p.scale(4,4);p.translate(-x,-y);p.clip(new Path2D(shape))
  p.drawImage(art,0,0,480,240)
  return c
 }
 const ships=[{small:false,depth:.66},{small:true,depth:.36}].map(b=>({...b,phase:'free',dir:b.small?1:-1,resume:0}))
 let v,ready=false,selected=ships[0],held=null,ripples=[],now=0,still=false
 // Время сцены останавливается вместе со свитком. За один визит без действий — один случай.
 const quietFor=7
 let quietAt=quietFor,quietUsed=false,strokes=0,threshold=3,lastAction=-Infinity,attack=null
 let watch=null,undertow=null,navigable
 function hush(){watch=undertow=null}
 function activity(){quietAt=now+quietFor}
 const free=b=>b.valid&&b.phase==='free'
 function prepare(){
  if(!art?.naturalWidth||art.complete===false)return false
  ships[0].ink=cut(406,185,20,11,'M406.8 192.4L410.5 192L410.5 189L419 187L420.5 188L421 185L421.8 189L425 187.8L423 191Q413 196 408 194Z')
  ships[1].ink=cut(435,137,11,7,'M435.5 141.5L437.5 140.6L438.5 139L440 139L442 137.5L443 139L445 138L444 140L439 142.5L436 142.4Z')
  for(const b of ships)b.reflection=mirror(b)
  return true
 }
 // У каждого столбца рисунка своя ватерлиния. Отражение начинается на
 // нижнем крае окрашенного борта. Берём сам рисунок даже при открытии
 // с диска, где браузер запрещает читать пиксели холста.
 function mirror({ink,small}){
  const c=document.createElement('canvas'),p=c.getContext('2d')
  const w=c.width=160,h=c.height=128
  const rim=!small?
   [[.04,.67],[.13,.804],[.25,.84],[.4,.829],[.55,.769],[.7,.67],[.85,.545],[.95,.255]]:
   [[.045,.64],[.145,.764],[.36,.786],[.57,.685],[.82,.429],[.91,.145]]
  // Наибольшая плотность у борта, дальше остаются только проблески.
  for(let i=0;i<w;i++){
   const u=(i+.5)/w
   if(u<rim[0][0]||u>rim.at(-1)[0])continue
   const y=edge(rim,u)*h
   p.save();p.beginPath();p.rect(i,y-2,1,h);p.clip()
   p.translate(0,y*1.52-2);p.scale(1,-.52)
   p.drawImage(ink,0,0,w,h)
   p.restore()
  }
  return c
 }
 // Правая четверть свитка в низком окне растянута по горизонтали.
 function sourceX(x){
  const cut=v.ox+360*v.k
  return v.short&&x>cut?360+120*(x-cut)/(v.W-cut):(x-v.ox)/v.k
 }
 // Место, где протока за скалой соединяется с основным руслом.
 function headland(){
  const [u,h]=farBank.at(-1),cut=v.ox+360*v.k
  return {x:v.short?cut+(u-360)*(v.W-cut)/120:v.ox+u*v.k,y:v.oy+h*v.k}
 }
 // За скалой речная петля, перед ней ещё одна струя. Один и тот же x может
 // пересекать несколько полос воды. Первая пара всегда принадлежит основному руслу,
 // если его видно. Координаты пар — экранные, в системе холста.
 function channels(x){
  if(!v||x<v.left||x>v.W)return []
  const u=sourceX(x),strips=[],limit=x>=v.miniLeft&&v.miniTop<v.H?v.miniTop:v.H
  function strip(a,z){
   const top=max(0,v.oy+v.k*edge(a,u)),bottom=min(limit,v.oy+v.k*edge(z,u))
   if(bottom>top)strips.push([top,bottom])
  }
  if(u>=95&&u<=463)strip(bank,cape)
  if(u>=335&&u<=397)strip(bend,farBank)
  if(u>365&&u<388)strip(channelEnd,island)
  if(u>361&&u<472)strip(nearBank,bottomEdge)
  return strips
 }
 function bounds(x,r=0,nearY){
  const list=channels(x)
  if(!list.length)return [v?.H||1,0]
  let best=list[0],distance=Infinity
  if(nearY!=null)for(const pair of list){
   const d=max(0,pair[0]-nearY,nearY-pair[1])
   if(d<distance){best=pair;distance=d}
  }
  return r?[best[0]+r*.53,best[1]-r*.48]:best
 }
 function water(x,y){
  return channels(x).some(([top,bottom])=>y>=top&&y<=bottom)
 }
 // На двух мысах берег обрывается почти вертикально. Фарватер огибает их
 // заранее, внутри воды. Для жестов оставляем точные границы всех проток.
 const fairTop=bank.filter(([x,y])=>x!==397||y===131).map(([x,y])=>[x,x===414?123:y])
 const fairBottom=[[295,240],...cape.slice(2)]
 function sailingBounds(x,r){
  const u=sourceX(x)
  const top=v.oy+v.k*edge(fairTop,u)+r*.53
  let bottom=min(v.H-(v.left?4:18),v.oy+v.k*edge(fairBottom,sourceX(x+r*.85)))
  if(v.miniTop<v.H)bottom=min(bottom,v.miniTop-8+max(0,v.miniLeft-14-x-r)*.78)
  return [top,bottom-r*.48]
 }
 function place(b,x,y){
  x=clamp(x,b.lo,b.hi)
  const [a,z]=sailingBounds(x,b.r)
  return {x,y:clamp(y,a,z)}
 }
 function fit(b){
  const r=b.r=b.small?clamp(v.k*10.2,15.5,32):clamp(v.k*15,21,46)
  // Один непрерывный проход, включая воду над врезкой, если её видно.
  const a=max(v.left+6+r,v.ox+v.k*124),z=min(v.W-4-r,v.ox+v.k*(v.short?356:437))
  let start,lo=0,hi=0
  for(let x=a;x<=z;x+=3){
   const [top,bottom]=sailingBounds(x,r)
   if(bottom<top){start=null;continue}
   if(start==null)start=x
   if(x-start>=hi-lo){lo=start;hi=x}
  }
  b.valid=hi>lo
  if(!b.valid)return
  b.home=(hi-lo)<190?(b.small?.82:.18):(b.small?.76:.23)
  const u=b.hi>b.lo?(b.x-b.lo)/(b.hi-b.lo):b.home
  b.lo=lo;b.hi=hi;b.x=lo+(hi-lo)*u
  b.speed=min((hi-lo)*.034,clamp((hi-lo)*(b.small?.016:.011),b.small?4.7:3.3,b.small?10:7))
  const [top,bottom]=sailingBounds(b.x,r)
  b.y=top+(bottom-top)*b.depth
  b.vx=b.vy=0;b.goal=null;b.trail=[]
 }
 function pick(x,y){
  let near,score=1
  if(ready)for(const b of ships){
   if(!free(b))continue
   const d=hypot((x-b.x)/max(24,b.r+6),(y-b.y)/22)
   if(d<=score){near=b;score=d}
  }
  return near
 }
 function splash(x,y){
  ripples.push({x,y,t:now})
  if(ripples.length>5)ripples.shift()
 }
 function down(x,y,otherDistance=Infinity){
  const target=pick(x,y)
  if(!target||hypot(x-target.x,y-target.y)>=otherDistance)return false
  held=target
  selected=held
  held.pressed=now
  held.fromX=held.x;held.fromY=held.y
  held.glide=0
  held.dx=held.x-x;held.dy=held.y-y;held.goal=null
  if(!still)watch={b:held,since:now,level:0}
  splash(held.x,held.y+held.r*.24)
  return true
 }
 function move(x,y){
  if(!held)return false
  held.goal=place(held,x+held.dx,y+held.dy)
  return true
 }
 function cancel(){if(held){held.goal=null;held.resume=now+1.6}held=null}
 function chase(b,d){
  b.resume=now+1.6
  const x=b===held?b.fromX:b.x
  if(abs(b.goal.x-x)>3)b.dir=Math.sign(b.goal.x-x)
  if(d<16||attack)return
  if(now-lastAction>12)strokes=0
  lastAction=now
  if(++strokes>=threshold)attack={b,at:now+.48}
  if(still)return
  undertow={b,t:now,level:undertow?.b===b?undertow.level:0}
 }
 function rowingSpeed(b){
  return (b.small?92:70)*clamp(v.W/620,.91,1)
 }
 function risk(b,swimmer){
  if(attack||now<(b.safeUntil||0)||random()>=.25)return
  attack={b,at:now+.48,face:swimmer?.index,bow:swimmer?swimmer.x>b.x:null}
 }
 // Палец попадает в широкую область вокруг лодки. Пловцу для захвата
 // нужно дойти до самого борта. Учитываем наклон корпуса на рисунке.
 function meet(s){
  if(attack||held||still)return false
  for(const b of ships){
   if(!free(b))continue
   const dx=s.x-b.x,dy=s.y-b.y+.33*dx-.07*b.r
   if(abs(dx)>.97*b.r+.07*s.w||abs(dy)>.24*b.r+.015*s.w)continue
   risk(b,s)
   return true
  }
  return false
 }
 function up(x,y,dragged){
  if(held){
   const b=held
   if(dragged){
    move(x,y)
    chase(b,hypot(b.goal.x-b.fromX,b.goal.y-b.fromY))
    // Короткое касание между кадрами успевает дать один гребок.
    // Если судно уже набрало ход, почти сразу отпускаем его на инерцию.
    const speed=hypot(b.vx,b.vy)
    b.goal.until=now+.34-.26*clamp(speed/rowingSpeed(b),0,1)
    b.glide=now+1.6
    held=null
   }else{
    cancel()
    // Решение принимаем один раз при отпускании. Удержание оставляем
    // для наблюдения за водой, гребки считают собственную серию.
    if(now-b.pressed<.56)risk(b)
   }
   return true
  }
  if(dragged||!water(x,y))return false
  if(!free(selected))selected=ships.find(free)||selected
  if(!free(selected))return false
  const prev=selected.goal||selected
  selected.goal=place(selected,x,y)
  selected.glide=0
  chase(selected,hypot(selected.goal.x-prev.x,selected.goal.y-prev.y))
  splash(x,y);return true
 }
 function step(b,dt){
  if(!free(b)||!dt)return
  const small=b.small,limit=rowingSpeed(b)
  // Далёкая точка остаётся целью только после явного выбора курса.
  // После жеста последний гребок заканчивается на расстоянии торможения.
  if(b.goal?.until!=null){
   const d=hypot(b.goal.x-b.x,b.goal.y-b.y)
   if(now-dt>=b.goal.until||d<=max(2,hypot(b.vx,b.vy)/(small?4.8:3.25)))b.goal=null
  }
  if(b.goal){
   const dx=b.goal.x-b.x,dy=b.goal.y-b.y,d=hypot(dx,dy)
   // Как в Чэнду, палец задаёт направление. Тяга и скорость ограничены
   // одинаково для касания и перетаскивания, на развороте ход гасится.
   const thrust=min(small?3.5:2.9,limit/max(1,d))
   const a=1-exp(-dt*(small?12:10))
   b.vx+=(dx*thrust-b.vx)*a
   b.vy+=(dy*thrust-b.vy)*a
   if(held!==b&&d<2)b.goal=null
  }else if(!still&&b!==held&&(now>=b.resume||now<b.glide)){
   // Идём своим курсом по всему руслу. Встречные суда проходят на разной
   // глубине, без пересчёта их направлений и расталкивания корпусов.
   const speed=b.speed,phase=now*(small?.39:.27)
   const margin=min((b.hi-b.lo)*.12,speed*1.9)
   if(b.x<=b.lo+margin)b.dir=1
   if(b.x>=b.hi-margin)b.dir=-1
   const [top,bottom]=sailingBounds(b.x,b.r)
   const depth=top+(bottom-top)*(b.depth+.035*sin(phase))
   const coasting=now<b.glide
   // В узком месте начинаем обычный плавный разворот до встречи.
   // Если по другую сторону уже берег, оставляем манёвр второму судну.
   const other=ships[small?0:1],dx=other.x-b.x
   if(!coasting&&other.valid&&other.phase!=='lost'&&dx*b.dir>0&&
      abs(dx)<(b.r+other.r)*.99+speed&&abs(other.y-b.y+.28*dx)<(b.r+other.r)*.54&&
      (b.dir>0?b.x-b.lo:b.hi-b.x)>margin*2)b.dir*=-1
   const turn=1-exp(-dt*(coasting?(small?4.8:3.25):1.24))
   const across=clamp((depth-b.y)*.45,-speed*.64,speed*.64)
   b.vx+=(b.dir*speed*(1+.08*sin(phase*1.3))-b.vx)*turn
   b.vy+=((coasting?0:across)-b.vy)*turn
  }else{
   const drag=exp(-dt*(small?5.8:2.9))
   b.vx*=drag;b.vy*=drag
  }
  // На повороте реки берег может сместить лодку ещё и по вертикали.
  // Ограничиваем длину всего шага, включая этот сдвиг.
  let p=place(b,b.x+b.vx*dt,b.y+b.vy*dt)
  const distance=hypot(p.x-b.x,p.y-b.y)
  if(distance>limit*dt){
   const f=limit*dt/distance
   p=place(b,b.x+(p.x-b.x)*f,b.y+(p.y-b.y)*f)
  }
  // Поправка вдоль берега не придаёт лодке импульса.
  if(p.x===b.lo||p.x===b.hi)b.vx=0
  if(abs(p.y-b.y-b.vy*dt)>.001)b.vy=0
  b.x=p.x;b.y=p.y
  trace(b)
 }
 function trace(b){
  const last=b.trail.at(-1)
  if(!last||hypot(b.x-last.x,b.y-last.y)>2)b.trail.push({x:b.x,y:b.y,t:now})
  while(b.trail.length>34||b.trail.length&&now-b.trail[0].t>1.3)b.trail.shift()
 }
 // Тушь под поверхностью. Узкий край плотнее широкого, концы расходятся
 // по струям. Слои остаются полупрозрачными даже под самой лодкой.
 function shade(g,x,y,w,alpha,side,phase){
  if(alpha<.005)return
  g.save();g.translate(x,y);g.scale(side*w,w);g.rotate(-.16*side)
  g.globalAlpha=alpha
  g.save();g.scale(.73,.24)
  const wash=g.createRadialGradient(0,0,.03,0,0,1.12)
  wash.addColorStop(0,'#1b424bbe');wash.addColorStop(.52,'#27575772');wash.addColorStop(1,'#30565500')
  g.fillStyle=wash;g.fillRect(-1.2,-1.2,2.4,2.4)
  g.restore()
  g.lineCap='round'
  for(let i=0;i<8;i++){
   const u=i/7-.5,off=sin(phase+i*.69)
   g.beginPath();g.moveTo(.3-.39*u*u,u*.14)
   g.bezierCurveTo(.12,u*.36+off*.035,-.38,u*.18-.05*off,-.64-.37*sin(i*3)**2,u*.37+.09*off)
   g.lineWidth=.029+.045*sin(i)**2;g.strokeStyle=i%3?'#1e404a36':'#3159554f';g.stroke()
  }
  g.restore()
 }
 function deepWake(g,dt){
  if(!watch&&!undertow)return
  if(still||attack?.b.phase==='grab'){hush();return}
  if(!navigable){
   navigable=new Path2D()
   for(let x=v.left;x<v.W;x+=3){
    const [a,z]=bounds(x+1.5)
    if(z>a)navigable.rect(x,a,3,z-a)
   }
  }
  g.save();g.clip(navigable)
  if(watch){
   const w=watch,{b}=w
   const moving=hypot(b.vx,b.vy)>8||b.goal||!free(b)
   if(moving)w.since=now
   const pause=now-w.since
   const target=smooth((pause-.38)/1.18)*(held===b?1:smooth((b.resume-now)/.59))
   w.level+=clamp(target-w.level,-dt*2,dt*1.5)
   if(w.level>0){
    const r=b.r
    for(const side of [-1,1]){
     const close=side<0?w.level:smooth((w.level-.28)/.72)
     const dx=side*r*(1.71-1.3*close+.14*sin(now*1.8))
     const dy=-.27*dx+r*(.42+.13*sin(now*2+side)+side*(1-close)*.36)
     shade(g,b.x+dx,b.y+dy,r*(side<0?.85:.58),close*.4,-side,now*2.7+side)
    }
   }
   if(!w.level&&b!==held&&(moving||now>=b.resume))watch=null
  }
  if(undertow){
   // Тёмная вода остаётся прямо под бортом. Отдельно по реке никто
   // не движется. Руки появляются только при настоящем захвате.
   const p=undertow,{b}=p,age=now-p.t
   const target=smooth(age/.44)*smooth((2.83-age)/.88)
   p.level+=clamp(target-p.level,-dt*1.85,dt*3.4)
   shade(g,b.x,b.y+b.r*.25,b.r*.89,p.level*.39,1,now*1.6)
   if(age>2.83||!free(b))undertow=null
  }
  g.restore()
 }
 function wake(g,b){
  const trail=b.trail
  g.save();g.lineWidth=1;g.lineCap='round'
  for(let i=1;i<trail.length;i++){
   const a=trail[i-1],z=trail[i],age=now-z.t
   const dx=z.x-a.x,dy=z.y-a.y,d=hypot(dx,dy)||1
   const s=(b.r*.23+age*8)/d
   for(const side of [-1,1]){
    g.strokeStyle='rgba(255,253,233,'+(.51*max(0,1-age/1.3))+')'
    g.beginPath();g.moveTo(a.x-dy*s*side,a.y+b.r*.24+dx*s*side*.57)
    g.lineTo(z.x-dy*s*side,z.y+b.r*.24+dx*s*side*.57);g.stroke()
   }
  }
  g.restore()
 }
 function reflection(g,b,f,h,strength=1){
  const {r,reflection:ink}=b
  g.save()
  const n=10
  for(let i=0;i<n;i++){
   const u=i/n,y=(i+1)/n
   const dx=.62*sin(f*1.8+i*2.7)+.4*sin(f*.57-i*5)
   g.globalAlpha=strength*(.26+.066*sin(f*.85+i*4.2))*(1-.5*u)*(1-smooth((u-.71)/.27))
   g.drawImage(ink,0,u*ink.height,ink.width,ink.height/n,-r+dx,(u-.5)*h,r*2,h*(y-u)+.16)
  }
  g.restore()
 }
 function boat(g,b){
  const r=b.r,h=r*(b.small?1.27:1.1),f=still?0:now*(b.small?2.45:1.84)
  g.save();g.translate(b.x,b.y+.6*sin(f))
  g.rotate(.015*sin(f*1.2)+clamp(b.vy*.00038,-.055,.055))
  reflection(g,b,f,h)
  g.drawImage(b.ink,-r,-h/2,2*r,h)
  g.restore()
 }
 // Обе ладони лежат рядом на планшире у одной скамьи.
 // Сначала поднимается ближняя рука, затем вторая. После хвата
 // кончики пальцев движутся вместе с деревом, даже когда нос уходит под воду.
 function reach(side,t,angle){
  const u=t-(side<0?.29:.56),lift=smooth(u/.48),reach=smooth((u-.39)/.39)
  const curl=smooth((u-.63)/.24),span=.61*side
  return {side,lift,curl,reach,x:span*Math.cos(angle)+side*.36*(1-reach),
   y:span*sin(angle)+(.72-1.17*lift)*(1-reach),angle:angle-side*.24*(1-reach)}
 }
 function forearm(g,h,cx,cy){
  const {side,x,y,reach,lift}=h
  if(!lift)return
  const ax=cx+side*.18,ay=cy+.36
  // Наружная дуга локтя распрямляется вместе с предплечьем.
  const ex=cx*.5+side*(.98-.43*reach),ey=(ay+y)*.5+.18-.28*reach
  g.save();g.lineCap='round';g.lineJoin='round'
  g.globalAlpha*=smooth(lift*2)
  function brush(color,width,offset){
   g.beginPath()
   g.moveTo(ax,ay+offset)
   g.quadraticCurveTo(ex,ey+offset,x-side*.045,y-.105+offset)
   g.strokeStyle=color;g.lineWidth=width;g.stroke()
  }
  brush('#354a48c9',.241,.013)
  brush('#5c7470',.188,0)
  brush('#8b9b8b',.071,-.048)
  g.setLineDash([.18,.025,.113,.11,.08,.14])
  brush('#c9ccae',.023,-.067)
  g.setLineDash([])
  brush('#33494cb8',.043,.051)
  for(let i=0;i<5;i++){
   const k=i*.042
   g.beginPath();g.moveTo(ax,ay+k)
   g.quadraticCurveTo(ex,ey+.36+k*.4,x-side*(.15+k),y-.09+k*.18)
   g.strokeStyle=i%2?'#4a675f61':'#4258519d'
   g.lineWidth=.039-i*.006;g.stroke()
  }
  g.restore()
 }
 // Открытая ладонь перекидывается через планширь. У пальцев разные
 // траектории и длина фаланг. Кончики постепенно подворачиваются к ладони.
 function hand(g,h){
  const {x,y,angle,lift,curl,reach,side}=h
  if(!lift)return
  g.save();g.translate(x,y);g.rotate(angle);g.scale(side*.012,.012)
  g.globalAlpha*=smooth(lift*2)*.96
  g.lineJoin='round';g.lineCap='round'
  const outline='#424942b5',light='#e5ddc1'
  // При подъёме видна ладонь, после перехвата — тыльная сторона.
  const bend=.68*(1-reach)
  g.rotate(-bend)
  g.beginPath()
  g.moveTo(-9,-17);g.bezierCurveTo(-15,-10,-20,-8,-19,0)
  g.quadraticCurveTo(-13,6,0,4);g.lineTo(17,3)
  g.quadraticCurveTo(20,-6,9,-18);g.closePath()
  const wash=g.createLinearGradient(-7,-17,0,5)
  wash.addColorStop(0,'#79867a');wash.addColorStop(.54,'#b4b59b');wash.addColorStop(1,light)
  g.strokeStyle=outline;g.lineWidth=2.2;g.stroke()
  g.fillStyle=wash;g.fill()
  // Большой палец запирает хват с обратной стороны.
  function finger(x0,y0,kx,ky,tx,ty,w){
   const d=w*.57
   g.beginPath();g.moveTo(x0-d,y0-1.2)
   g.quadraticCurveTo(x0-d+1.1,ky*.63,kx-d,ky)
   g.lineTo(tx-d*.68,ty);g.quadraticCurveTo(tx,ty+3,tx+d*.68,ty)
   g.lineTo(kx+d,ky);g.lineTo(x0+d,y0-1.2)
   g.strokeStyle=outline;g.lineWidth=2.3;g.stroke()
   g.fillStyle='#cec6a8';g.fill()
   g.beginPath();g.moveTo(x0-1,y0-3);g.lineTo(kx-1,ky);g.lineTo(tx-.6,ty)
   g.strokeStyle=light;g.lineWidth=w*.54;g.stroke()
   g.beginPath();g.moveTo(kx-1.2,ky);g.lineTo(kx+1,ky-.6)
   g.strokeStyle='#897966';g.lineWidth=1.4;g.stroke()
  }
  finger(-12,-7,-24+6*curl,-4,-27+12*curl,6-8*curl,6)
  for(let i=3;i>=0;i--){
   const f=i-1.5,m=f*8.6
   const c=clamp(curl*1.28-.085*i,0,1)
   const len=[22,26,21,14][i],splay=1-c
   const kx=m+f*(1+2*splay),ky=len*(.55-.09*c)
   finger(m,0,kx,ky,kx+f*2*splay-2*c,ky+len*(.49-.38*c),5.5-i*.45)
  }
  g.restore()
 }
 function pull(g,b,inks){
  const {x,y,r,small}=b,t=now-attack.start
  const rise=smooth((t-.05)/.84),tug=smooth((t-1.03)/.74)
  const heel=smooth((t-1.39)/1.31),sink=smooth((t-1.95)/.86)
  const foam=rise*(1-smooth((t-2.53)/1.31))
  const f=still?0:now*(small?2.45:1.84)
  const side=attack.bow?1:-1
  const roll=still?0:.015*sin(f*1.2)+side*(.08*tug+.55*heel)
  const drop=.6/r*sin(f)+.043*tug+.31*heel+1.07*sink
  // Положение рук вычисляется в системе координат корпуса. Рост человека
  // зависит от масштаба свитка и ограничен размером лодки на очень широких экранах.
  const scale=clamp(2.08*v.k/r,.15,small?.26:.19)/.75
  const seat=attack.bow?(small?.49:.59):(small?-.58:-.68),rim=(small?.04:.036)-seat*.26
  const px=seat*Math.cos(roll)-rim*sin(roll),py=drop+seat*sin(roll)+rim*Math.cos(roll)
  const line=.37
  if(t<1.6){
   g.save();g.translate(x,y+drop*r);g.rotate(roll)
   reflection(g,b,f,(small?1.27:1.1)*r,1-smooth((t-.18)/1.42))
   g.restore()
  }
  g.save();g.translate(x,y);g.scale(r,r)
  g.save();g.translate(side*.56*(1-heel),line);g.scale(.49+.51*heel,.12+.17*heel)
  const wash=g.createRadialGradient(0,0,.03,0,0,1.35)
  wash.addColorStop(0,'rgba(24,56,60,'+.37*foam+')');wash.addColorStop(1,'rgba(25,65,68,0)')
  g.fillStyle=wash;g.fillRect(-1.4,-1.4,2.8,2.8)
  g.restore()
  if(b.phase==='grab'){
   const approach=smooth((t-.58)/.89)
   const headX=side*(1.92-.83*approach),headY=(attack.bow?3.5:2.28)*(1-rise)+.29-.28*approach+.17*tug+.48*heel
   const brow=px+scale*headX,surface=line-.121*brow
   // Пока голова ещё за бортом, вода темнеет вокруг плеч. Пена уходит
   // к носу вслед за руками, затихая, когда лодка начинает крениться.
   const spread=rise*(1-heel)
   g.save();g.scale(1/r,1/r)
   riverFoam(g,brow*r,surface*r,r*.36,still?0:now,.73*spread)
   g.restore()
   g.save();g.beginPath();g.moveTo(-2,line);g.lineTo(-2,-2);g.lineTo(2,-2)
   for(let i=48;i>=0;i--)g.lineTo(i/12-2,line+.014*sin(i*.88+t*5)-.121*(i/12-2))
   g.closePath();g.clip()
   const arms=[reach(-1,t,roll-.27),reach(1,t,roll-.27)]
   for(const h of arms)h.x+=side*1.4*(1-h.reach)
   // Лицо сначала видно у края лодки. Кисти уже легли на дерево,
   // когда тело подтягивается к борту. Голову не поднимаем внутрь судна.
   g.save();g.translate(px,py);g.scale(scale,scale)
   for(const h of arms)forearm(g,h,headX,headY)
   if(attack.face<0){
    g.save();g.translate(headX,headY)
    g.beginPath();g.moveTo(-.12,.16);g.quadraticCurveTo(-.74,.22,-.78,1.65)
    g.lineTo(.79,1.65);g.quadraticCurveTo(.69,.22,.11,.16)
    const folds=g.createLinearGradient(-.26,.17,.14,1.27)
    folds.addColorStop(0,'#444a46');folds.addColorStop(.4,'#586b63');folds.addColorStop(.67,'#3e5a56');folds.addColorStop(1,'#47666055')
    g.fillStyle=folds;g.fill()
    g.restore()
   }
   if(attack.bow)g.scale(-1,1)
   inks.grip(g,attack.face,-abs(headX),headY,-.06+.05*sin(3.2*t)+.18*tug-.23*heel,attack.bow!=null)
   g.restore()
   g.save();g.translate(0,drop);g.rotate(roll)
   g.drawImage(b.ink,-1,small?-.635:-.55,2,small?1.27:1.1)
   g.restore()
   g.save();g.translate(px,py);g.scale(scale,scale)
   for(const h of arms)hand(g,h)
   g.restore();g.restore()
   g.save();g.globalAlpha=.73*spread
   g.strokeStyle='#fff9e2';g.lineWidth=.92/r
   g.beginPath();g.moveTo(brow-.18,surface+.01)
   g.quadraticCurveTo(brow-.036,surface+.024,brow+.12,surface-.014);g.stroke()
   g.restore()
   // Короткие блики следуют за местом, где вода перехлёстывает планширь.
   const run=smooth((t-1.26)/1.28)
   for(let j=0;j<12;j++){
    const u=j/11-.5,xx=seat-side*1.22*run+u*(.42+.42*run)
    const yy=line-.12*xx+.022*sin(j*4.3+t*4)
    g.lineWidth=(j%3?.84:1.15)/r
    g.globalAlpha=(.28+.5*sin(j*7+t*3)**2)*smooth((t-1.05)/.49)*(1-smooth((t-2.37)/.4))
    g.strokeStyle=j%4?'#faf5dc':'#436564'
    g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+.076,yy-.009);g.stroke()
   }
  }
  // Небольшие круги расходятся от рук. Волна пересекает борт
  // от первого погружённого края к тому, что скроется последним.
  for(const time of [.32,1.26,1.78,2.32,2.63]){
   const u=(t-time)/1.46
   if(u<0||u>=1||still)continue
   const near=time<1.6,at=near?seat:side*(time<2?.46:time<2.6?-.14:-.51)
   const d=(.13+u*(1.68-.45*u))*(near?.6:1)
   for(let j=0;j<12;j++){
    const a=PI*j/6+.19+(j%3)*.06
    g.globalAlpha=(near?.52:.7)*(1-u)*smooth(u*9)
    g.lineWidth=(.48+.38*(j%3))/r;g.strokeStyle=j%4?'#fff9e2':'#315d5e'
    g.beginPath();g.ellipse(at,line-.12*at,d,d*.205,-.085,a,a+.18+j%3*.065);g.stroke()
    if(near||u>.4)continue
    const s=.11+sin(j*3.48)**2*.23
    const xx=at+Math.cos(a)*u*1.24,yy=line-.12*at-s*sin(u*7.85)
    g.globalAlpha*=1-u/.4
    g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+.025*Math.cos(a),yy+.037);g.stroke()
   }
  }
  g.restore()
 }
 // На портретном телефоне вода пересекает левый край. В широком
 // кадре слева уже берег и статья — входим снизу вдоль течения.
 function arrival(b){
  const {lo,hi,r}=b,span=hi-lo
  const [a,z]=sailingBounds(0,r)
  const left=!v.left&&sourceX(0)>=95&&sourceX(0)<=355&&z>a
  const x0=left?-r-1:lo+min(span*.16,.51*r)
  // В низком окне скала и карта сужают проход для встречных лодок.
  const stride=left?.48:v.short&&b.small?2:3.26
  const x1=lo+min(span*.56,stride*r)
  const [top,bottom]=sailingBounds(x1,r)
  const y0=left?z-(z-a)*.22:v.H-(v.left?0:16)+r*.67+1
  const y1=left?min(bottom,max(top,y0-.22*(x1-x0))):max(top,bottom-.12*r)
  return {x0,y0,x1,y1}
 }
 function enter(b,t){
  const {x0,y0,x1,y1}=arrival(b)
  const length=hypot(x1-x0,y1-y0)
  if(!attack.duration)attack.duration=clamp(length/(b.r*.47+1),4.4,7.2)
  const duration=attack.duration,u=clamp(t/duration,0,1)
  // Замедляем гребок до скорости обычного дрейфа. Масштаб корпуса
  // с первого кадра постоянный, за кромкой сперва виден только нос.
  const coast=still?0:min(b.speed*duration/(x1-x0),1)
  const f=u+(1-coast)*u*u*(1-u)
  const k=1+(1-coast)*(2*u-3*u*u)
  b.x=x0+(x1-x0)*f
  b.y=y0+(y1-y0)*f
  b.vx=(x1-x0)*k/duration;b.vy=(y1-y0)*k/duration
  trace(b)
  if(u>=1){
   b.phase='free';b.resume=0;b.glide=0;b.safeUntil=now+3
   attack=null
  }
 }
 function advance(inks,waterBusy){
  // Один первый захват после паузы. Ждём отпускания лодки или окончания жеста на воде.
  if(!quietUsed&&!attack&&!held&&!waterBusy&&!still&&now>=quietAt&&ships.some(free)&&inks?.ready){
   attack={b:ships.find(free),at:now}
  }
  if(!attack)return
  const {b,at}=attack
  if(attack.start==null){
   if(now-at>3){attack=null;strokes=0;return}
   if(now<at||held||waterBusy||!inks?.ready||!free(b))return
   quietUsed=true;attack.start=now;attack.face??=inks.pick()
   // Большая лодка медленно уступает малой место у входа в русло.
   // Скорость меняется плавно, как на обычном развороте у берега.
   if(b.small&&ships[0].x<arrival(b).x1+b.r+ships[0].r+ships[0].speed*14)ships[0].dir=1
   b.phase='grab';b.goal=null;b.vx=b.vy=0
   strokes=0;threshold=3+Math.floor(random()*3)
  }
  const t=now-attack.start
  if(t<2.81)return
  if(b.phase==='grab'){
   b.phase='lost';b.trail=[]
  }
  if(t<4.21)return
  if(!b.valid)return
  if(b.phase!=='return'){b.phase='return';b.dir=1;b.trail=[]}
  enter(b,t-4.21)
 }
 function draw(g,t,dt,view,reduced,inks,waterBusy=false,beforeBoats){
  still=reduced
  if(signal?.aborted)return
  if(!ready&&!(ready=prepare()))return
  now=t
  if(!v||['W','H','k','ox','oy','left','miniTop','miniLeft'].some(key=>view[key]!==v[key])){
   v={...view};held=null;ripples=[];navigable=null;hush()
   for(const b of ships)fit(b)
  }
  dt=clamp(dt||0,0,.07)
  const arriving=attack?.b.phase==='return'?attack.b:null
  advance(inks,waterBusy)
  beforeBoats?.()
  for(const b of ships)if(b!==arriving)step(b,dt)
  const [a,b]=ships
  deepWake(g,dt)
  ripples=ripples.filter(r=>t-r.t<1.2)
  for(const r of ripples){
   const u=(t-r.t)/1.2
   g.save();g.strokeStyle='rgba(255,250,220,'+(.85*(1-u))+')';g.lineWidth=1.5
   g.beginPath();g.ellipse(r.x,r.y,5+u*24,2+u*8,0,0,Math.PI*2);g.stroke();g.restore()
  }
  for(const ship of ships)if(ship.valid)wake(g,ship)
  for(const ship of a.y<b.y?ships:[b,a])if(ship.valid){
   if(free(ship)||ship.phase==='return')boat(g,ship)
   else pull(g,ship,inks)
  }
 }
 return {water,bounds,channels,headland,draw,down,move,up,cancel,activity,hush,meet,
  get stirred(){return !!(watch||undertow)},
  get quietRemaining(){return !quietUsed&&!attack&&!held&&!still?quietAt-now:Infinity},
  get imminent(){return !!attack&&attack.start==null},get grabbing(){return attack?.b.phase==='grab'},get sinking(){return attack?.start!=null},
  hit:(x,y)=>!!pick(x,y),state:()=>ships.map(b=>({x:b.x,y:b.y,width:b.r*2,small:b.small,phase:b.phase,visible:!!b.valid&&b.phase!=='lost',held:b===held,vx:b.vx,vy:b.vy,
   face:attack?.b===b?attack.face:null,shadow:watch?.b===b?watch.level:0,chase:undertow?.b===b?undertow.level:0}))}
}

const {min,max,sin,cos,PI,hypot}=Math,TAU=PI*2
const limit=(v,a=0,b=1)=>max(a,min(v,b)),ease=t=>(t=limit(t),t*t*(3-2*t))
const mix=(a,b,t)=>a+(b-a)*t

// Вода откликается сразу, не ждём отпускания. Рисунок спирали
// продолжаем узнавать и за берегом, если жест начался на воде.
function riverStroke(depth,time){
 let press=null
 function begin(x,y){
  press={x,y,px:x,py:y,track:lakeStroke(x,y),stone:false}
  depth.touch(x,y,time())
 }
 function move(x,y){
  const p=press
  if(!p||p.stone)return
  if(p.track(x,y)==='greed'){
   depth.uncover(p.x,p.y,time())
   p.stone=true
   return
  }
  if(hypot(p.px-x,p.py-y)<1||!depth.flow(x,y,time()))return
  p.px=x;p.py=y
 }
 function end(x,y){
  move(x,y)
  if(press&&!press.stone)depth.release(time())
  press=null
 }
 return {begin,move,end,cancel(){if(press)depth.cancel(time());press=null}}
}

// Малые воронки дрейфуют в толще воды. Несколько коротких разрывов пены
// и более тёмная обратная сторона волны вместо сплошных белых колец.
function riverFoam(g,x,y,w,t,weight,swirl=false){
 if(weight<=.005)return
 g.save();g.translate(x,y);g.rotate(-.16);g.scale(w,w*.32)
 const pool=g.createRadialGradient(0,0,0,0,0,1.15)
 pool.addColorStop(0,'#21474bb0');pool.addColorStop(.52,'#345e6146');pool.addColorStop(1,'#33596100')
 g.globalAlpha=weight;g.fillStyle=pool;g.fillRect(-1.16,-1.16,2.32,2.32)
 for(let j=0;j<(swirl?23:12);j++){
  const phase=t*(swirl?1.38:.48)+j*2.39
  const dist=.29+.89*(.754*j%1)+.08*cos(phase)
  g.lineWidth=(j%3===0?2.8:1.55)/w
  g.strokeStyle=j%4?'#fffced':'#2f5052'
  g.globalAlpha=weight*(.27+.6*sin(j*7.7+t)**2)
  g.beginPath()
  for(let i=0;i<8;i++){
   const a=phase+i*(.025+.13*(.31*j%1))
   const d=dist*(swirl?1-i*.034:1)+sin(a*3+phase)*.034
   g.lineTo(cos(a)*d,sin(a)*d)
  }
  g.stroke()
 }
 g.restore()
}

// Водный дух с первого листа Лэшаня. Привязка слоёв в координатах
// исходника, лицо над водой у (156, 262). Холсты создаются на первый жест.
function riverSpirit(inks,reduce){
 let parts,body,ctx
 function prepare(){
  const blank=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
  const picture=blank(620,400)
  inks.draw(picture.getContext('2d'),'spirit',310,200,620,1)
  function piece(x,y,w,h,edge){
   const part=blank(w,h),p=part.getContext('2d')
   p.translate(-x,-y);p.clip(new Path2D(edge))
   p.drawImage(picture,0,120)
   return {part,x,y}
  }
  parts={
   // Два рукава, лента в волосах, верх платья и шея перекрываются в суставах.
   reach:piece(0,200,182,155,'M0 200H116L170 272L180 309L164 321L127 301L109 333L99 349L15 344Z'),
   sleeve:piece(25,297,321,157,'M31 315L93 313L110 308L149 325L205 370L298 369L346 414L250 453H25Z'),
   skirt:piece(221,185,399,325,'M222 344L261 307L277 290L404 276L488 189H618V510H338L261 389Z'),
   locks:piece(177,127,431,178,'M180 217L231 185L607 128V219L523 213L411 276L289 284L218 304L188 272Z'),
   chest:piece(138,246,150,131,'M139 276L164 250L195 252L198 271L220 276L260 311L287 357L261 377L197 344L157 312Z'),
   face:piece(115,155,134,129,'M115 155H249V225L207 249L190 268L188 284L163 274L143 269L115 259Z'),
   arm:piece(190,270,223,115,'M190 273Q216 264 244 292L270 310L296 321L322 340L365 353L408 348L385 379L292 358L262 358L222 327L203 325Z')
  }
  body=blank(680,466);ctx=body.getContext('2d')
 }
 function joint(layer,x,y,angle){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle)
  ctx.drawImage(layer.part,layer.x-x,layer.y-y)
  ctx.restore()
 }
 // Отдельные концы шёлка запаздывают относительно поворота плеч.
 // Промежутки между ними пропускают цвет воды.
 function fabric(p,phase,turn,speed){
  p.lineCap='round';p.lineJoin='round'
  for(let i=0;i<11;i++){
   const top=i<5,tint=i===7||i===2
   const x0=top?198:256,y0=top?246+4*i:345+(i-7)*6
   const span=255+(i*53)%213
   const at=f=>{
    const a=phase-f*6.4+i*.74
    const dy=(top?31:43)*sin(a)+16*cos(f*8-phase*.71+i*.32)
    return [x0+f*span, y0+f*(dy+turn*62+(top?-23:19)-speed*17)]
   }
   for(let j=0;j<8;j++){
    const u=j/8
    p.beginPath();p.moveTo(...at(u))
    for(let k=1;k<=5;k++)p.lineTo(...at(u+k/40))
    p.globalAlpha=(1-u*.77)*(top?.65:.68)
    p.strokeStyle=tint?'#aa5541':top?(i%2?'#293b38':'#564638'):(i%2?'#287d75':'#659689')
    p.lineWidth=(top?2.45:tint?6:9)*(1-u*.94)
    p.stroke()
    if(!top){
     p.globalAlpha*=.85;p.lineWidth=1.3;p.strokeStyle='#ffedbd';p.stroke()
    }
   }
  }
  p.globalAlpha=1
 }
 function pose(s,phase,up,speed){
  const turn=limit(-s.vy/135,-1,1),lift=s.lift||0
  ctx.setTransform(1,0,0,1,18,-83);ctx.clearRect(-18,83,680,466)
  fabric(ctx,phase,turn,speed)
  joint(parts.skirt,253,327,.071*sin(phase-.9)+.12*turn)
  joint(parts.locks,202,243,.094*sin(phase-1.6)+.11*turn)
  joint(parts.sleeve,114,315,lift*.26+.086*sin(phase-1.3)+.076*turn)
  joint(parts.reach,161,290,lift*.48+.14*sin(phase+.3)+.08*speed-.12*(1-up))
  joint(parts.chest,197,304,.014*sin(phase))
  joint(parts.face,174,265,lift*.26+.083*sin(phase-.37)+.15*up-.16)
  joint(parts.arm,214,297,.17*sin(phase-1.2)-.075*speed)
 }
 function crest(g,s,w,phase,rise,force){
  // Гребень у плеча дробится за спиной.
  const span=w*(.29+force*.06)
  g.save();g.translate(s.x,s.y);g.scale(-s.dir,1)
  g.lineCap='round'
  for(let j=0;j<28;j++){
   const f=(j*.618033+phase*.074)%1
   const side=j%3===0?-1:1
   const x=(f*2.9-.94)*span
   const y=side*span*(.07+.22*f)+span*.036*sin(phase*1.6+j)+span*f*.12
   const d=(.12+.31*f)*span*(.55+.45*sin(j*6.17+phase)**2)
   g.globalAlpha=rise*sin(PI*f)**.57*(.23+.63*sin(j*1.83+phase)**2)
   g.lineWidth=j%3===1?1.22:.73;g.strokeStyle=j%4?'#fffdf0':'#34706b'
   g.beginPath();g.moveTo(x,y)
   g.quadraticCurveTo(x+.34*d,y-side*d*.17,x+d,y+.03*d);g.stroke()
  }
  g.restore()
 }
 return function paint(g,s,t){
  if(!parts)prepare()
  const {x,y,w,dir}=s
  const still=reduce.matches
  const up=s.level
  if(up<.002)return
  const speed=still?0:limit(hypot(s.vx,s.vy)/210)
  const phase=still?0:s.beat
  const k=w/620,flash=ease(up*2.8)
  const drop=(1-up)*164+6*sin(phase)-21*(s.lift||0)
  pose(s,phase,up,speed)
  riverFoam(g,x-dir*w*.11,y+w*.036,w*.38,t,flash*.55)
  g.save();g.translate(x,y);g.scale(-dir*k,k)
  // Свободная поверхность разрезает ткань. Над ней остаются лицо,
  // протянутая кисть и плечо. Ниже идут преломление и блики.
  const line=35+sin(phase)*6
  const X=-174,Y=-179+drop
  g.save();g.beginPath();g.moveTo(-182,-185);g.lineTo(510,-185)
  for(let i=510;i>=-182;i-=6)g.lineTo(i,line+4*sin(phase*2+i*.056)+2*sin(i*.153-phase))
  g.closePath();g.clip();g.globalAlpha=flash
  g.drawImage(body,X,Y)
  g.restore()
  // Под водой шёлк смещается течением. Высота полосы не меньше
  // физического пикселя даже на узком экране.
  const m=1/g.getTransform().d,base=line-6
  const stride=Math.ceil(4/m)*m
  for(let i=0;i<44;i++){
   const dy=stride*i
   const yy=base+dy,src=yy-Y
   if(yy>226)break
   const shift=sin(dy*.146+phase*2)*(2+dy*.057)+sin(dy*.071-phase)*4
   g.globalAlpha=flash*(.71-.55*limit(dy/151))
   g.drawImage(body,0,src,680,stride,X+shift,yy,680,stride+.2)
   if(i%3===1||src<dy*2)continue
   g.globalAlpha=flash*.21*(1-limit(dy/134))
   g.drawImage(body,0,src-dy*2,680,stride,X+shift*1.7,yy,680,stride)
  }
  g.restore()
  crest(g,s,w,phase,flash,speed)
 }
}

// Геометрия взята в долях длины пловца. Лицо смотрит влево, ближняя
// рука проходит над кромкой воды, дальняя гребёт в противофазе.
const swimmers=[
 ['indigo','#475662',.10],['red','#905b48',.12],['elder','#5b6052',.104],
 ['ivory','#b2a689',.075],['ochre','#8f744c',.135],['jade','#374f48',.12],
 ['blue','#425864',.11],['grey','#5e5b55',.085]
]
function riverFigure(inks){
 const layer=document.createElement('canvas'),p=layer.getContext('2d')
 layer.width=336;layer.height=208
 function stroke(color,width,x,y,cx,cy,ex,ey){
  p.beginPath();p.moveTo(x,y);p.quadraticCurveTo(cx,cy,ex,ey)
  p.strokeStyle=color;p.lineWidth=width;p.stroke()
 }
 function arm(phase,far,color,sy){
  const u=(phase/TAU+2)%1
  // Локоть ведёт кисть вперёд. Раскрытая ладонь встречает воду,
  // загребает под себя и только потом догоняет плечо.
  const forward=ease(u/.51)-ease((u-.55)/.44)
  const lift=sin(PI*limit(u/.55)),pull=sin(PI*limit((u-.51)/.49))
  const sx=far?-9:-1,ey=sy+10-15*lift+8*pull+(far?2:6)
  const ex=sx+19-44*(ease((u+.08)/.53)-ease((u-.48)/.54))
  const wx=sx+10-69*forward,wy=sy+13-11*lift+11*pull+(far?2:5)+6*sin(u*TAU*1.25)
  const cx=(ex+wx)*.5,cy=(ey+wy)*.5+4-4*lift
  stroke('#303d39',10.8,ex,ey,cx,cy,wx,wy)
  stroke('#b1ad98',8.5,ex,ey,cx,cy,wx,wy)
  stroke('#d8cdb2',2.7,ex,ey-2.5,cx,cy-2,wx,wy-2.5)
  stroke('#787869',1.8,ex,ey+2,cx,cy+3,wx,wy+2)
  p.save();p.translate(wx,wy);p.rotate(-.41+.34*forward-.48*pull-.36*lift)
  stroke('#4b5147',9,0,0,-4,1,-7,0)
  stroke('#c7bea3',7,0,0,-4,1,-7,0)
  for(let i=0;i<4;i++){
   const j=i-1.5,x=-15+Math.abs(j)*1.6,y=j*(1.15+forward)+2-3*lift
   stroke('#504e43',2.1,-6,j*1.6,-10,j*1.8,x,y)
   stroke('#dfd1b3',1.34,-6,j*1.6,-10,j*1.8,x,y-.3)
  }
  stroke('#b7af94',2,-4,-1,-7,-6,-10,-6)
  p.restore()
  p.beginPath()
  p.moveTo(sx-8,sy+3);p.quadraticCurveTo(sx-7,sy-9,ex,ey-6)
  p.lineTo(ex-3,ey+7);p.quadraticCurveTo(sx+22,sy+24,sx,sy+14)
  p.strokeStyle='#363e39';p.lineWidth=1.5;p.stroke();p.fillStyle=color;p.fill()
  stroke('#d9c8a07d',2.3,sx-5,sy+2,sx-3,sy-4,ex-1,ey-5)
  stroke('#2c35368a',2.6,sx+3,sy+6,ex+3,ey+6,ex,ey+6)
 }
 function figure(g,s,w,progress,phase){
  const [kind,color,neck]=swimmers[s.index]
  const sy=-neck*100+2.6*sin(phase)+1.4*sin(2*phase)
  p.setTransform(2,0,0,2,190,108)
  p.clearRect(-95,-54,168,104);p.lineJoin='round';p.lineCap='round'
  arm(phase+PI,true,color,sy)
  // Мокрые пряди и свободные концы одежды отстают от плеча на повороте.
  for(let i=0;i<7;i++){
   const y=sy+i*2+4*sin(phase-.54*i)
   stroke(i%2?color:'#353d3bc4',1.2+i*.43,9,y-7,44,sy+14*sin(phase*.6-i),56+11*sin(5*i+phase*.6),y+6)
  }
  inks.draw(p,kind,0,sy,100,1,-.035+.041*cos(phase)+.055*sin(phase*2))
  arm(phase,false,color,sy+5)
  // Перекрытие идёт снизу по волнам. Под поверхностью остаются обрывки
  // рукава и отражения головы, смещённые разными струями.
  g.save();g.translate(s.x-s.dir*w*.29,s.y);g.scale(-s.dir*w/100,w/100)
  const drop=(1-progress)*52
  g.save();g.beginPath();g.moveTo(-96,-56);g.lineTo(74,-56)
  for(let x=74;x>=-96;x-=2)g.lineTo(x,-x*.047+1.52*sin(x*.21+phase*2)+sin(x*.55-phase))
  g.closePath();g.clip()
  g.globalAlpha=ease(progress*3)
  g.drawImage(layer,-95,-54+drop,168,104);g.restore()
  for(let i=0;i<11;i++){
   const h=i*2.35,shift=sin(i*1.53+phase*2)*(1+i*.36)
   g.globalAlpha=(.51-h*.016)*progress
   g.drawImage(layer,0,108+2*(h-drop),336,4.7,-95+shift,h,168,2.4)
   if(i%3===0)continue
   g.globalAlpha=.135*(1-i/11)*progress
   g.drawImage(layer,0,103-2*(h+drop),336,3,-95-shift,h,168,1.52)
  }
  g.globalAlpha=progress
  for(let i=0;i<20;i++){
   const x=-70+(i*49.7)%114,y=sin(x*.2+phase*2)*2.1+(i%4)*1.86-x*.047
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+2,y-1,x+6+4*sin(phase+i),y+.2)
   g.lineWidth=i%3?1.09:1.75;g.strokeStyle=i%4?'#faf8dfd9':'#364d50b3';g.stroke()
  }
  g.restore()
 }
 return figure
}

// Один небольшой лист на всю сцену.
function riverInks(){
 const source=new Image()
 let ready=false
 source.onload=()=>{ready=true}
 function load(){
  if(ready||source.src&&!source.complete)return
  source.src='Арт/слои/leshan-deep.webp?v=faces1'
 }
 function draw(g,name,x,y,w,alpha,tilt=0,mirror=1){
  if(!ready||alpha<=.002||!w)return
  const [sx,sy,sw,sh]=riverParts[name],h=w*sh/sw
  g.save();g.translate(x,y);g.rotate(tilt);g.scale(mirror,1)
  g.globalAlpha*=limit(alpha)
  g.drawImage(source,sx,sy,sw,sh,-w/2,-h/2,w,h)
  g.restore()
 }
 // Один перемешанный набор на визит. Не повторяем последнего
 // встреченного даже при переходе к следующему набору.
 const pool=[]
 let last
 function pick(){
  if(!pool.length){
   pool.push(-1,...swimmers.keys())
   for(let i=pool.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[pool[i],pool[j]]=[pool[j],pool[i]]
   }
   if(pool.at(-1)===last)pool.push(pool.shift())
  }
  return last=pool.pop()
 }
 function grip(g,index,x,y,tilt,fromRiver){
  if(index<0&&fromRiver){
   // Этот же профиль написан на большом свитке. Сохраняем его у борта.
   const [sx,sy,sw,sh]=riverParts.spirit
   g.save();g.translate(x,y);g.rotate(tilt);g.scale(-1,1)
   g.drawImage(source,sx+sw*115/620,sy+sh*35/400,sw*134/620,sh*129/400,-.38,-.4,.78,.75)
   g.restore();return
  }
  if(index<0)return draw(g,'grip',x,y,.75,.93,tilt)
  // Лицо повернуто к борту, плечи и одежда уходят под линию волны.
  g.save();g.translate(x,y);g.rotate(tilt)
  draw(g,swimmers[index][0],-.67,.64,2.95,.98,-.77,-1)
  g.restore()
 }
 return {load,draw,pick,grip,get ready(){return ready},get failed(){return !!source.src&&source.complete&&!source.naturalWidth},dispose(){source.onload=null;source.removeAttribute('src');ready=false}}
}

function riverDepth(inks,reduce,fleet){
 const silk=riverSpirit(inks,reduce),swimmer=riverFigure(inks)
 function paintSpirit(g,s,t){
  if(s.index<0)return silk(g,s,t)
  if(s.level<.002)return
  const w=s.w*.54,beat=reduce.matches?0:s.beat
  riverFoam(g,s.x,s.y+w*.018,w*.57,t,.38*s.level)
  swimmer(g,s,w,s.level,beat)
 }
 let visitor=null,pools=[],stone=null,waves=[],view,channel,held=false,now=0
 function reset(){
  visitor=stone=null;waves=[];held=false
 }
 function layout(v){
  reset();view=v
  // Кончики волн не заходят на камни у дальнего изгиба.
  channel=new Path2D()
  for(let x=v.left;x<v.W;x+=2){
   for(const [a,b] of fleet.channels(x+1))channel.rect(x,a,2,b-a)
  }
  const places=[],step=max(3,Math.floor(v.W/220))
  for(let x=v.left+12;x<v.W-10;x+=step){
   const [a,b]=fleet.bounds(x)
   if(b-a>max(20,9*v.k))places.push({x,a,b})
  }
  pools=[]
  if(!places.length)return
  const n=limit(Math.floor(places.length*step/127),3,5)
  for(let i=0;i<n;i++){
   const {x,a,b}=places[Math.floor(places.length*(i+.48)/n)]
   const y=mix(a,b,[.38,.61,.47,.29,.59][i])
   pools.push({x,y,r:min(limit(10*v.k,14,39),.34*(b-a))})
  }
 }
 function wake(x,y,t,drag=false,answer=false){
  if(!fleet.water(x,y))return
  const size=limit(8*view.k,13,28)
  const prev=waves.at(-1)
  if(drag&&prev&&t-prev.t<.2&&hypot(prev.x-x,prev.y-y)<size*.42)return
  waves.push({x,y,t,w:size*(drag?.72:answer?1.5:.93),spin:sin(.14*x+.08*y),drag,answer,
   life:answer?1.75:drag?1.22:1.21})
  if(waves.length>7)waves.shift()
 }
 // Свободное место нужно главным образом за спиной, для шёлка.
 function scaleAt(x,y){
  const [a,b]=fleet.bounds(x,0,y)
  const near=limit(((y-view.oy)/view.k-98)/101)
  return min(limit(view.k*26,57,84)*(.63+.37*near),max(36,(b-a)*1.83))
 }
 function direction(x,y,w){
  function space(sign){
   let total=0
   for(let i=1;i<=8;i++){
    const [a,b]=fleet.bounds(x+sign*w*.08*i,0,y)
    if(a>=b||y<a-w*.16||y>b+w*.16)break
    total+=limit((b-a)/(w*.4))
   }
   return total
  }
  const left=space(-1),right=space(1)
  if(left<3||right<3)return left<right?1:-1
  return right>=left?-1:1
 }
 function hush(t=now){
  held=false
  if(visitor){visitor.nextPool=null;visitor.end=min(visitor.end,t+.45);visitor.forced=true}
 }
 // Удалённое касание меняет место встречи только под водой.
 // При длинном росчерке направление задаёт рука, темп остаётся у реки.
 function rise(x,y,t){
  const w=scaleAt(x,y),[a,b]=fleet.bounds(x,0,y)
  const pad=min(w*.18,(b-a)*.49)
  return {x,index:inks.pick(),y:limit(y,a+pad,b-pad*.65),dir:direction(x,y,w),w,level:0,
   born:t,vx:0,vy:0,beat:0,phase:'rise',turn:0,turned:-1,last:t,
   targetX:x,targetY:y,end:Infinity}
 }
 function touch(x,y,t){
  held=true
  wake(x,y,t,false,true)
  if(stone||fleet.imminent||fleet.grabbing||inks.failed)return
  if(!visitor)visitor=rise(x,y,t)
  const s=visitor
  if(s.nextPool||hypot(x-s.x,y-s.y)>s.w*1.22){
   if(!s.nextPool){s.sinkAt=t;s.sinkFrom=s.level}
   s.nextPool={x,y}
  }else if(s.end-t<1.04)s.born=t-.62*s.level
  s.end=Infinity;s.forced=false
  steer(x,y,t)
 }
 function steer(x,y,t){
  const s=visitor
  if(!s||stone||fleet.grabbing||fleet.imminent)return
  s.targetX=x;s.targetY=y;s.last=t
  const dx=x-(s.nextPool?.x??s.x)
  if(Math.abs(dx)>s.w*.14)s.want=Math.sign(dx)
 }
 function flow(x,y,t){
  if(!fleet.water(x,y))return false
  wake(x,y,t,true);steer(x,y,t)
  return true
 }
 function release(t){
  held=false
  if(visitor){
   visitor.last=t
   visitor.end=min(visitor.end,t+(reduce.matches?2.45:4.85))
  }
 }
 function uncover(x,y,t){
  hush(t)
  if(!stone)stone={x,y,t,w:limit(view.k*34,64,116)}
 }
 function swim(g,s,t,dt){
  if(inks.failed){visitor=null;return}
  if(!inks.ready){s.born=t;return}
  if(fleet.imminent)hush(t)
  if(fleet.grabbing||t>=s.end){visitor=null;return}
  const still=reduce.matches
  if(s.nextPool){
   if(s.level>0){
    s.level=s.sinkFrom*(1-ease((t-s.sinkAt)/(still?.16:.52)))
    s.phase='dive';s.beat+=dt*2;s.lift*=Math.exp(-dt*5)
    paintSpirit(g,s,still?0:t)
    return
   }
   const {x,y}=s.nextPool
   const next=rise(x,y,t)
   next.end=s.end;next.last=s.last
   next.targetX=s.targetX;next.targetY=s.targetY
   if(Math.abs(next.targetX-x)>next.w*.14)next.want=Math.sign(next.targetX-x)
   visitor=next;s=next
  }
  const age=t-s.born,remaining=s.end-t,lag=t-s.last
  s.w+=limit(scaleAt(s.x,s.y)-s.w,-20*dt,20*dt)
  const dir=s.want||s.dir
  // При смене курса дух уходит под волну. Перекладываем плечи
  // только под поверхностью, сохраняя скорость и точку поворота.
  if(!still&&!s.turn&&dir!==s.dir&&t-s.turned>.35&&remaining>1.3){
   if(age<.17)s.dir=dir
   else{s.turn=t;s.next=dir}
  }
  let turning=1
  if(s.turn){
   const u=(t-s.turn)/.57
   turning=ease(Math.abs(u-.44)/.41)
   if(u>.44&&s.dir!==s.next){
    s.dir=s.next;s.turned=t;wake(s.x,s.y,t,true)
   }
   if(u>=1)s.turn=0
  }
  // Вода отвечает за всю длину жеста. Пловец делает один неторопливый
  // гребок и продолжает дрейфовать в эту сторону, не догоняя указатель.
  const dx=s.targetX-s.x,dy=s.targetY-s.y
  const pace=still?0:min(42,s.w*.61)
  const rate=held?min(3.2,pace/max(1,hypot(dx,dy))):0
  const coast=still||held||s.forced?0:s.dir*s.w*(.093+.20*Math.exp(-lag*1.12))
  const pull=1-Math.exp(-dt*(held?6.2:3.3))
  s.vx=mix(s.vx,dx*rate+coast,pull)
  s.vy=mix(s.vy,dy*rate-.16*coast,pull)
  // Остаёмся в текущей протоке. У камней и края врезки затихаем,
  // не перескакивая на соседнюю полосу воды.
  const nx=s.x+s.vx*dt,ny=s.y+s.vy*dt
  const [a,b]=fleet.bounds(nx,0,s.y)
  const room=min((b-a)*.49,s.w*.174)
  const safe=limit(ny,a+room,b-room*.65)
  const freeY=b>a&&Math.abs(safe-s.y)<=Math.abs(ny-s.y)+.001
  if(freeY){
   s.x=nx;s.y=safe
   if(Math.abs(ny-safe)>.001)s.vy=0
  }else{
   s.vx=s.vy=0
   if(!held&&lag>1.3)s.end=min(s.end,t+1.04)
  }
  const level=ease((age+.055)/(still?.2:.62))*ease(remaining/(s.forced?.45:1.04))
  s.level=level*turning
  const effort=limit(hypot(s.vx,s.vy)/42)
  s.beat+=dt*(1.71+1.07*effort)
  s.lift=still?0:s.level*(.15+.35*effort)*(.5+.5*sin(s.beat-.74))
  s.phase=remaining<1.04||s.forced?'dive':age<.62?'rise':'swim'
  // Одна встреча — одна попытка. Пока палец ведёт воду, не прерываем
  // росчерк, в том числе спираль вокруг каменной головы.
  if(!held&&!s.brushed&&!s.turn&&s.phase==='swim')s.brushed=fleet.meet(s)
  paintSpirit(g,s,still?0:t)
 }
 function rock(g,t){
  const {x,y,w}=stone,u=t-stone.t
  const r=ease(u/1.6)*ease((5.72-u)/1.8)
  // Веки на неподвижном лице скалы. Координаты в исходной сетке 480 × 240.
  const closed=ease((u-.39)/.93)*ease((5.52-u)/.86)
  g.save();g.translate(view.ox,view.oy);g.scale(view.k,view.k)
  g.globalAlpha=closed;g.lineCap='round'
  for(const [cx,cy] of [[239.17,108.21],[242.6,108.22]]){
   g.beginPath();g.moveTo(cx-1,cy-.34);g.quadraticCurveTo(cx,cy-.58,cx+1,cy-.34)
   g.quadraticCurveTo(cx,cy+.97,cx-1,cy-.34)
   g.fillStyle='#edc7a6';g.fill()
   g.beginPath();g.moveTo(cx-.91,cy-.25+.51*closed)
   g.quadraticCurveTo(cx,cy+.13+.73*closed,cx+.93,cy-.23+.48*closed)
   g.strokeStyle='#553e35';g.lineWidth=.31;g.stroke()
  }
  g.restore()
  riverFoam(g,x,y,w*.55,t,.69*r,true)
  g.save();g.translate(x,y)
  g.beginPath();g.moveTo(-w,-w);g.lineTo(w,-w)
  for(let i=30;i>=-30;i--)g.lineTo(i*w/60,1.8*sin(i*.68+t*4)-i*w/545)
  g.clip()
  inks.draw(g,'stone',0,w*(.48-.72*r),w,.94)
  g.restore()
  if(u>=5.72)stone=null
 }
 function ripple(g,p,t){
  const u=(t-p.t)/p.life,w=p.w,still=reduce.matches
  const spread=still?.78:.19+1.42*(1-(1-u)**2)
  // Под пальцем темнеет вода. Пена остаётся позади и редеет.
  if(p.drag){
   const f=still?0:u,strength=1-ease((u-.34)/.66)
   const drift=w*f*.5
   const weight=p===waves.at(-1)?.75:.37
   riverFoam(g,p.x+drift,p.y-drift*.16,w*(.96+.61*f),p.spin*17+f*2,strength*weight)
   return
  }
  const power=(p.answer?1:.75)*(1-u)**1.39
  g.save();g.translate(p.x,p.y);g.rotate(-.16)
  g.lineCap='round'
  if(p.answer){
   const f=still?.28:limit((t-p.t)/.49)
   riverFoam(g,0,0,w*(.3+.39*f),f*3.1,power,true)
   // Под пальцем вода вспухает
   // изнутри, струйки взлетают по дуге, падают и расходятся кругами.
   if(!still&&f<1){
    for(let i=0;i<17;i++){
     const a=i*2.39996+p.spin
     const phase=limit((f-.028*(i%6))*(1.17+.54*sin(i*7.31)**2))
     if(phase<=0||phase>=1)continue
     const dx=cos(a)*(.34+.51*cos(i*7)**2)*w,dy=sin(a)*w*.19
     const height=(.09+.33*sin(i*3.84+p.spin)**4)*w
     const x=dx*(.11+phase),y=dy*(.16+phase)-4*phase*(1-phase)*height
     const r=(.009+.018*cos(i*2.7)**2)*w
     g.globalAlpha=power*sin(PI*phase)*.71
     g.beginPath();g.ellipse(x,y+r*.49,r*1.1,r*1.58,a*.31,0,TAU)
     g.fillStyle='#336567';g.fill()
     g.globalAlpha=power*ease((1-phase)*3)
     g.beginPath();g.moveTo(x,y-r*.64)
     g.lineTo(x-dx*.053,y-r*.64+(4*(1-2*phase)*height-dy)*.053)
     g.strokeStyle=i%3?'#fffef3':'#eff3d6';g.lineWidth=r*1.42;g.stroke()
    }
   }
  }
  for(let j=0;j<(p.answer?6:3);j++){
   const off=j*2.08+p.spin+(still?0:u*.65)
   const r=w*spread*(j>=3?.67:1)
   g.beginPath()
   for(let i=0;i<=30;i++){
    const f=i/30,a=off+f*(p.answer?1.26+.54*cos(j*2.1)**2:1.75),d=r*(.91+.058*f+.033*sin(a*3+(still?0:u*5))+.014*cos(8*a+p.spin))
    g.lineTo(cos(a)*d,sin(a)*d*.26)
   }
   g.globalAlpha=power*(p.answer?.29+.12*sin(j*4.1):.34)
   g.lineWidth=p.answer?2.08:1.75;g.strokeStyle=p.answer?'#25595b':'#508d8d';g.stroke()
   g.translate(0,-1.05)
   g.globalAlpha=power
   g.lineWidth=.67+.56*sin(j+(still?0:u))**2;g.strokeStyle=j===1?'#fff5cd':'#fffff8';g.stroke()
   g.translate(0,1.05)
  }
  g.restore()
 }
 function paint(g,v,t,dt){
  if(v!==view)layout(v)
  now=t
  const clock=reduce.matches?0:t
  if(!inks.ready&&stone){
   if(inks.failed)stone=null
   else stone.t+=dt
  }
  for(const [i,p] of pools.entries()){
   const f=clock*.51+i*3.97
   const x=p.x+sin(f*.65)*p.r*.42,y=p.y-cos(f)*p.r*.126
   const weight=(visitor||stone||fleet.grabbing) ? .06 : .23
   riverFoam(g,x,y,p.r*(.81+.16*sin(f)),clock+i,(.15+.72*(.5+.5*sin(f))**2)*weight,true)
  }
  waves=waves.filter(p=>t-p.t<p.life)
  if(visitor||waves.length){
   g.save();g.clip(channel)
   for(const p of waves)ripple(g,p,t)
   if(visitor)swim(g,visitor,t,dt)
   g.restore()
  }
  if(inks.ready&&stone)rock(g,t)
 }
 return {touch,flow,release,cancel:hush,hush,uncover,paint,reset,
  get pools(){return pools},get busy(){return !!stone||!!visitor||waves.length>0},
  state:()=>({pools,people:visitor?[{x:visitor.x,y:visitor.y,width:visitor.w,kind:'spirit',portrait:visitor.index<0?'spirit':swimmers[visitor.index][0],phase:visitor.phase,
   level:visitor.level,dir:visitor.dir,water:fleet.water(visitor.x,visitor.y-visitor.w*.13),targetX:visitor.targetX,targetY:visitor.targetY}]:[],stone:!!stone,wakes:waves.length})}
}

window.mountLeshan=function(canvas,art,boats,riverFrame){
 const box=canvas.parentElement,body=document.body,ctx=canvas.getContext('2d')
 const controller=new AbortController(),signal=controller.signal
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),inks=riverInks()
 const fleet=window.leshanBoats(canvas,boats,signal)
 const depth=riverDepth(inks,reduce,fleet)
 let active=false,disposed=false,raf=0,t=0,last=0,stamp='',pending=null,v,selected=0
 let used=false,played=false,courseUntil=-1
 const stroke=riverStroke(depth,()=>t)
 box.removeAttribute('aria-hidden')
 canvas.style.pointerEvents='auto';canvas.style.touchAction='none';canvas.tabIndex=0
 canvas.setAttribute('role','application');canvas.setAttribute('aria-label','Лэшань. Потяните за лодку или проведите по воде.')
 canvas.setAttribute('aria-description','Коснитесь воды, чтобы увидеть духа. Проведите по реке, чтобы задать ему направление. Клавиши 1 и 2 выбирают лодку, Shift со стрелками задаёт ей курс. Enter и пробел тревожат воду. Escape возвращает спокойную воду.')
 const blocked=()=>!active||disposed||document.hidden||body.hasAttribute('data-page')||body.dataset.sheet==='full'
 function frame(){
  if(!active||disposed)return
  const scene=riverFrame()
  const {W,H,left,miniLeft,miniTop}=scene
  if(!W||!H)return
  const dpr=min(devicePixelRatio||1,2,1920/W,Math.sqrt(1760000/(W*H)))
  const key=[W,H,left,miniLeft,miniTop,dpr].join()
  if(stamp!==key){
   stamp=key;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)
   v=scene
   ctx.setTransform(dpr,0,0,dpr,0,0)
  }
  draw(0)
 }
 function point(){
  const pools=depth.pools
  const clear=pools.filter(p=>!fleet.hit(p.x,p.y))
  return clear[Math.floor(clear.length/2)]||pools[0]
 }
 function draw(dt){
  if(!v)return
  const {k,ox,oy}=v
  v.draw(ctx)
  const now=reduce.matches?0:t
  ctx.save()
  for(let i=0;i<82;i++){
   const x=(i*.618%1)*166+177,y=231-((i*.734)%1)*min(56,24+(x-177)*.29)
   ctx.strokeStyle=i%4?'#fffef1':'#507375'
   ctx.globalAlpha=.12+.16*sin(now*1.6+i*7)**2
   ctx.beginPath();const xx=ox+(x+sin(now+i)*1.5)*k,yy=oy+y*k
   ctx.moveTo(xx,yy);ctx.quadraticCurveTo(xx+3*k,yy-1,xx+k*(3+3*cos(i)**2),yy+.45);ctx.stroke()
  }
  ctx.restore()
  fleet.draw(ctx,t,dt,v,reduce.matches,inks,!!pending,()=>depth.paint(ctx,v,t,dt))
 }
 function update(ms){
  raf=0
  if(blocked())return
  const dt=last?min(.083,(ms-last)/1000):0
  if(!last||dt>=(pending||depth.busy||fleet.sinking||fleet.stirred?1/45:1/25)){
   last=ms;t+=dt;draw(dt)
  }
  raf=requestAnimationFrame(update)
 }
 function resume(){
  cancelAnimationFrame(raf);last=0
  if(!blocked())raf=requestAnimationFrame(update)
 }
 const events=new MutationObserver(()=>{frame();resume()})
 events.observe(body,{attributes:true,attributeFilter:['data-sheet','data-mini-hidden','data-page']})
 function local(e){const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
 canvas.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||pending||blocked())return
  fleet.activity()
  const [x,y]=local(e),boat=fleet.down(x,y),water=!boat&&fleet.water(x,y)
  const course=water&&t<=courseUntil
  courseUntil=-1
  if(!water&&!boat)return
  pending={id:e.pointerId,x,y,boat,water,course,drag:false}
  e.stopPropagation();e.preventDefault();canvas.setPointerCapture(e.pointerId)
  canvas.focus({preventScroll:true})
  if(boat){used=true;depth.hush(t);return}
  if(!course){played=true;inks.load();stroke.begin(x,y)}
 },{signal})
 canvas.addEventListener('pointermove',e=>{
  const [x,y]=local(e)
  if(!pending){canvas.style.cursor=fleet.hit(x,y)?'grab':fleet.water(x,y)?'pointer':'auto';return}
  if(pending.id!==e.pointerId)return
  if(hypot(pending.x-x,pending.y-y)>6)pending.drag=true
  if(pending.water||pending.boat)canvas.style.cursor='grabbing'
  if(pending.course&&pending.drag){
   pending.course=false;played=true;stroke.begin(pending.x,pending.y)
  }
  if(pending.water&&!pending.course)stroke.move(x,y)
  else if(pending.boat&&pending.drag)fleet.move(x,y)
 },{signal})
 canvas.addEventListener('pointerup',e=>{
  if(!pending||e.pointerId!==pending.id)return
  fleet.activity()
  const [x,y]=local(e),p=pending;pending=null
  canvas.style.cursor='auto'
  // Быстрый бросок может прийти без промежуточного pointermove.
  const drag=p.drag||hypot(p.x-x,p.y-y)>6
  if(p.course&&drag){p.course=false;played=true;stroke.begin(p.x,p.y)}
  if(p.water&&!p.course){stroke.end(x,y);return}
  if(fleet.up(x,y,drag))used=true
  if(p.boat&&!drag&&!fleet.imminent)courseUntil=t+3.5
 },{signal})
 const cancel=()=>{
  if(pending)fleet.activity()
  if(pending?.water)stroke.cancel()
  pending=null;fleet.cancel();canvas.style.cursor='auto'
 }
 for(const type of ['pointercancel','lostpointercapture'])canvas.addEventListener(type,cancel,{signal})
 canvas.addEventListener('contextmenu',e=>{if(pending?.water||pending?.boat)e.preventDefault()},{signal})
 canvas.addEventListener('keydown',e=>{
  if(blocked())return
  fleet.activity()
  if(e.code==='Escape'&&(depth.busy||pending||fleet.stirred)){
   e.preventDefault();e.stopPropagation();cancel();courseUntil=-1;depth.reset();fleet.hush?.();return
  }
  if(e.code==='Enter'||e.code==='Space'){e.preventDefault();if(!e.repeat){
   const p=point()
   if(p&&!pending){played=true;stroke.begin(p.x,p.y);stroke.end(p.x,p.y)}
  }return}
  const move={ArrowRight:[44,0],ArrowLeft:[-44,0],ArrowUp:[0,-22],ArrowDown:[0,22]}[e.key]
  if(move&&!e.shiftKey)return
  if(!move&&!['Digit1','Digit2'].includes(e.code))return
  e.preventDefault();e.stopPropagation()
  if(!move)selected=Number(e.key)-1
  const b=fleet.state()[selected]
  if(!b?.visible||!fleet.down(b.x,b.y))return
  depth.hush(t)
  fleet.up(b.x+(move?.[0]||0),b.y+(move?.[1]||0),!!move);used=true
 },{signal})
 const debug=()=>({t,boats:fleet.state(),...depth.state(),used,played,ready:inks.ready})
 if(new URLSearchParams(location.search).has('leshanQA'))window.leshanState=debug
 return {frame,switchMode(on){
  if(disposed)return
  active=on
  if(on){frame();inks.load()}
  else{cancel();courseUntil=-1;depth.reset();fleet.hush?.()}
  resume()
 },dispose(){
  disposed=true;cancelAnimationFrame(raf);cancel();controller.abort();events.disconnect();inks.dispose()
  if(window.leshanState===debug)delete window.leshanState
 }}
}

})()