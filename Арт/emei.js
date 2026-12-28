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
// В обеих фигурах начало координат в центре головы. Локоть поднимается
// раньше ладони, рукав остаётся отвесным. При втором жесте ладонь у лба.
const {min,max,sin,cos,abs,PI}=Math
const clamp=(x,a,b)=>min(b,max(a,x))
function smooth(t){t=clamp(t,0,1);return t*t*(3-2*t)}
function pilgrim(g,arm,shield,step,shadow){
 const ink=shadow?'#302d46':'#442925',red=shadow?ink:'#a34226',light=shadow?ink:'#d57438'
 function shape(color,...pts){
  g.beginPath();g.moveTo(pts[0],pts[1])
  for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1])
  g.closePath();g.fillStyle=color;g.fill()
 }
 function bead(x,y,w,h,angle,color){
  g.beginPath();g.ellipse(x,y,w,h,angle,0,2*PI);g.fillStyle=color;g.fill()
 }
 if(!shadow){
  bead(-3,26,10,1.3,-.08,'#4e32274d')
  for(const s of [-1,1])bead((2.3+step*1.95)*s,25.9-.5*s*step,1.75,1,0,ink)
 }
 shape(ink,-2,2,2,2,2,5,5,6,6,13,7,23,4,24,3,25,-6.8,24,-5.7,14,-7.5,17,-8,14,-6,6,-2,4)
 shape(red,-3,4,2,4,5,5.5,4,13,6.2+step,23,1.6,24,-6,23,-4,12,-7,15,-5.7,6)
 shape(light,-1,5,2,4,5,6,4,12,5.5,22,2.4,23,0,13,-4,19,-3,12)
 bead(-.45,0,3.2,3.84,-.16,ink)
 bead(.15,-3.95,1.9,1.52,-.1,ink)
 if(!shadow){
  shape('#f6b963',-4,5,-1,3,3,4,4,5,1,5.8)
  shape('#603225',-4,12,4,10.5,4,12,0,13,-3.7,13.4)
  shape('#ffe0a2',2,-2,2.9,-1,2.8,1,1.3,2)
  shape('#9d3e2d',-3,6,1,9,4,7,4,8,-.4,10,-4,7)
 }
 // Плечо, предплечье и ладонь вращаются вокруг своих суставов.
 const a=1.22-1.68*arm+.18*shield,b=1.5-2.71*arm-1.03*shield
 const x=3.4+7.8*cos(a),y=6.9+7.8*sin(a)
 const u=x+8.8*cos(b),v=y+8.8*sin(b)
 shape(ink,1,5,x-.9,y-2.4,u-1.7,v-.7,u+1.6,v+.35,x+2.7,y+6.6,x-1.9,y+8.5,2,12)
 shape(light,2,5,x,y-1.7,u-1.1,v+.1,u+.9,v+1,x+1.9,y+5,x-1.1,y+7,2,10)
 shape(red,3,8,x+1,y+1,x-1.1,y+6,3,11)
 g.save();g.translate(u,v);g.rotate(b+arm*.14)
 bead(1,0,2.05,1.43,.05,shadow?ink:'#82472e')
 for(let j=0;j<4;j++)bead(2.6,.81*j-1.37,j===1?2.36:1.88,.34,(j-1.7)*.14,ink)
 bead(1.63,-1.42,1.43,.46,-.68,ink)
 g.restore()
}
function sheet(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h
 return c.getContext('2d')
}
// Единственный светлый лепесток в свободном пейзаже, у руки человека.
// После закрытия в облаках больше нет ни рисунка, ни области нажатия.
function beckon(g,t,arm){
 const a=1.22-1.68*arm,b=1.5-2.71*arm
 g.save()
 g.translate(3.4+7.8*cos(a)+12*cos(b),6.9+7.8*sin(a)+12*sin(b)-4-1.8*sin(t*1.7))
 const r=9+arm*6+1.6*sin(t*2)
 const bloom=g.createRadialGradient(0,0,0,0,0,r)
 bloom.addColorStop(0,'#fff6b8eb');bloom.addColorStop(.4,'#ffb84962');bloom.addColorStop(1,'#ffd57f00')
 g.fillStyle=bloom;g.fillRect(-r,-r,r*2,r*2)
 g.rotate(-.94+.54*sin(t*1.46));g.fillStyle='#fffee3'
 g.beginPath();g.moveTo(-4,0);g.bezierCurveTo(0,-3.3,4,-2.8,5,-1);g.quadraticCurveTo(3,3,-4,0);g.fill()
 g.restore()
}
// Свет собирается у нижней кромки в два ряда полупрозрачных лепестков.
// Сначала светятся прожилки, затем края расходятся над облаком.
function openLotus(g,u,alpha){
 g.save();g.globalAlpha*=alpha;g.translate(0,92)
 for(const [row,n] of [[0,7],[1,6]]){
  for(let i=0;i<n;i++){
   const j=i-(n-1)*.5,d=abs(j),f=smooth((u-.065*d-row*.14)/.65)
   if(!f)continue
   const h=(row?52:69)+d*7+3*sin(i*8),w=16+d*1.5
   g.save();g.globalAlpha*=f
   g.translate(j*6,-1);g.rotate(j*(.24+f*.23))
   g.scale(.5+.5*f,.38+.62*f)
   const ink=g.createLinearGradient(0,0,0,-h)
   ink.addColorStop(0,'#fff2ce00');ink.addColorStop(.39,row?'#ffda9670':'#f1bcac51')
   ink.addColorStop(.85,row?'#fff5bcbc':'#ffede5ba');ink.addColorStop(1,'#ffffecc2')
   g.fillStyle=ink
   g.beginPath();g.moveTo(0,0)
   g.bezierCurveTo(-w,-h*.29,-w*.82,-h*.62,1,-h)
   g.bezierCurveTo(w*.9,-.64*h,w,-h*.34,0,0);g.fill()
   g.lineWidth=1.15;g.strokeStyle='#fff9dca0';g.stroke()
   g.beginPath();g.moveTo(0,-7);g.quadraticCurveTo(-4,-.54*h,1,-h+2);g.stroke()
   g.restore()
  }
 }
 g.restore()
}
function glory(){
 // Узкая мягкая кайма с красным по внешнему краю и голубым внутри.
 // Градиент один на всю сцену. Дуги проявляются через просветы маски.
 const light=sheet(242,242),ring=light.createRadialGradient(121,121,0,121,121,121)
 for(const [r,c] of [[0,'#ffecb34d'],[49,'#fffada30'],[62,'#fff5d85e'],[70,'#cfb9ec93'],[74,'#80aee8ba'],[78,'#9bdfc09e'],[82,'#fffabecc'],[85,'#f9b06ac9'],[90,'#cd674699'],[95,'#ed937522'],[99,'#dfc3c83d'],[103,'#b7d6ef60'],[107,'#ffeda755'],[111,'#f3947538'],[120,'#ffe9b300']])ring.addColorStop(r/121,c)
 light.fillStyle=ring;light.fillRect(0,0,242,242)
 const veil=sheet(242,242),ghost=sheet(128,148),haze=sheet(128,148)
 // Круг проступает за светлым лепестком. Маску разрезаем в середине
 // пустого участка, чтобы на стыке углов не было резкой границы.
 const tau=2*PI,palm=-.51
 function halo(g,{lo,hi,lead,glow,echo,pulse,hover,style,previousStyle,previousReveal,reveal},t,shield){
  const length=clamp(hi-lo,0,1)
  veil.clearRect(0,0,242,242)
  veil.drawImage(light.canvas,0,0)
  veil.save();veil.translate(121,121)
  if(length<.999){
   veil.globalCompositeOperation='destination-in'
   const gap=(1-length)/2,tip=min(gap,.06)
   const mask=veil.createConicGradient(palm+(lo-gap)*tau,0,0)
   const edge='rgba(0,0,0,'+max(echo,smooth((.055-gap)/.055))+')'
   mask.addColorStop(0,edge)
   mask.addColorStop(gap-tip,edge)
   mask.addColorStop(gap+.02,'#000')
   mask.addColorStop(1-gap-.02,'#000')
   mask.addColorStop(1-gap+tip,edge)
   mask.addColorStop(1,edge)
   veil.fillStyle=mask;veil.fillRect(-121,-121,242,242)
  }
  veil.globalCompositeOperation='destination-out'
  // Неровные мягкие просветы, прозрачные в середине облака.
  for(let j=0;j<10;j++){
   const a=j*2.4+t*.027,r=76+14*sin(j*8+t*.37)
   veil.save();veil.translate(r*cos(a),r*sin(a));veil.scale(34+j*2,9+j)
   const gap=veil.createRadialGradient(0,0,0,0,0,1)
   gap.addColorStop(0,'#000c');gap.addColorStop(1,'#0000')
   veil.fillStyle=gap;veil.fillRect(-1,-1,2,2);veil.restore()
  }
  veil.restore()
  g.save();g.globalAlpha*=.35+.24*max(echo,length)+.08*hover
  g.drawImage(veil.canvas,-121,-121)
  const outer=style==='echo'?reveal:0,after=previousStyle==='echo'?echo*previousReveal:0
  if(outer||after){
   // Отражённая дуга расходится от первой. Разрывы у неё на другой стороне.
   g.save();g.rotate(PI*.86);g.globalAlpha*=.82*max(outer,after)
   const k=1+.38*(after?previousReveal:outer)
   g.scale(k,k);g.drawImage(veil.canvas,-121,-121);g.restore()
  }
  if(shield>0){
   g.globalCompositeOperation='screen';g.globalAlpha*=.67*shield
   g.rotate(-1.06+.1*shield)
   for(let i=0;i<5;i++){
    const beam=g.createLinearGradient(37,0,129,0)
    beam.addColorStop(0,'#ffd48400');beam.addColorStop(.32,'#fff3c9ce');beam.addColorStop(1,'#ffdf8a00')
    g.fillStyle=beam;g.beginPath();g.moveTo(37,0);g.lineTo(127,-3);g.lineTo(127,6);g.fill()
    g.rotate(.117)
   }
  }
  g.restore()
  // Лепесток лежит на ладони тени. В полёте два отстающих блика
  // подсказывают направление, в конце они уходят вверх на ветру.
  function flake(x,y,r,spin,alpha){
   if(alpha<.005)return
   g.save();g.translate(x,y);g.rotate(spin);g.globalAlpha*=alpha
   const mist=g.createRadialGradient(0,0,0,0,0,r*2.9)
   mist.addColorStop(0,'#fffada');mist.addColorStop(.32,'#ffde8a88');mist.addColorStop(1,'#ffcf7000')
   g.fillStyle=mist;g.fillRect(-3*r,-3*r,6*r,6*r)
   g.scale(r,r)
   g.fillStyle='#fffbda'
   g.beginPath();g.moveTo(-1,.35);g.bezierCurveTo(-.53,-.76,.31,-.7,.64,-.51)
   g.quadraticCurveTo(1,-.29,.89,-.14);g.quadraticCurveTo(1.02,.16,.53,.42)
   g.quadraticCurveTo(-.1,.72,-1,.35);g.fill()
   g.strokeStyle='#edb6659c';g.lineWidth=.11
   g.beginPath();g.moveTo(-.94,.37);g.quadraticCurveTo(-.15,.17,.35,-.12);g.stroke();g.restore()
  }
  if(previousStyle==='lotus'&&echo>0)openLotus(g,previousReveal,echo)
  if(style==='lotus'&&reveal>0)openLotus(g,reveal,1)
  const theta=palm+lead*tau
  for(let i=2;i>=0;i--){
   const r=86+2.6*sin(3.1*t+i),a=theta-i*.124*(lead<0?-1:1)
   flake(r*cos(a),r*sin(a),i?4.7-i:9.8+1.6*sin(3*t)+hover*2.5,a+t*1.35+i,(i?.7*min(1,abs(lead)*15):1)*glow)
  }
  if(pulse>0&&pulse<1&&style!=='lotus'){
   for(let i=0;i<8;i++){
    const u=clamp((pulse-.025*i)*1.24,0,1),a=palm-i*.82+u*(.74+.14*i)*(style==='echo'?-1:1)
    const r=84+((style==='echo'?64:28)+12*sin(i*8))*u
    flake(r*cos(a),r*sin(a)-50*u*u,3.8+(i%3)*1.65,a+5*u,.93*sin(PI*u))
   }
  }
 }
 // Оставляем фактуру бумажного неба внутри тени. Рендер силуэта и
 // растушёвка ограничены участком размером с ладонь, а не всей панорамой.
 return function cast(g,arm,shield,t,opacity,arc){
  ghost.clearRect(0,0,128,148)
  ghost.save();ghost.translate(48,57);ghost.scale(2.73,2.73)
  pilgrim(ghost,arm,shield,0,true)
  ghost.restore()
  haze.clearRect(0,0,128,148)
  haze.save()
  haze.filter='blur(1.38px)';haze.drawImage(ghost.canvas,0,0);haze.filter='none'
  haze.globalCompositeOperation='destination-in'
  const fade=haze.createLinearGradient(0,47,-8,135)
  fade.addColorStop(0,'#000');fade.addColorStop(.37,'#000e');fade.addColorStop(.71,'#0005');fade.addColorStop(1,'#0000')
  haze.fillStyle=fade;haze.fillRect(0,0,128,148)
  haze.globalCompositeOperation='destination-out'
  for(const [top,depth,speed] of [[78,4,.3],[97,9,.54],[112,7,.35]]){
   const f=top+3*sin(t*speed)
   const band=haze.createLinearGradient(0,f-depth,-1.7,f+depth)
   band.addColorStop(0,'#0000');band.addColorStop(.5,'#0007');band.addColorStop(1,'#0000')
   haze.fillStyle=band;haze.fillRect(0,0,128,148)
  }
  haze.restore()
  g.save();g.globalAlpha*=opacity
  g.save()
  g.globalCompositeOperation='multiply';g.globalAlpha*=.43+.06*arc.hover+.025*sin(t*1.2)
  g.drawImage(haze.canvas,-96,-114,256,296)
  g.restore()
  g.scale(1.11,1.11);halo(g,arc,t,shield)
  g.restore()
 }
}

// Лепестки поднимаются по прежним траекториям. По обе стороны от руки
// воздушный след слегка расходится, затем ветром снова уносит их вверх.
function emeiPetals(){
 const petals=Array.from({length:19},(_,i)=>({
  x:0,y:0,dx:0,dy:0,vx:0,vy:0,drag:3.6+.7*sin(i*7),turn:cos(i*13.7)
 }))
 let W=0,H=0,span=0,prev=-1,from=-1,x0,y0,frozen=false,holding=false
 // Один порыв подхватывает ближайшие видимые лепестки. Выбор сохраняется
 // до отпускания, даже если за это время мимо пролетят другие.
 function gather(palm,t){
  const close=[]
  for(const p of petals){
   if(p.x<0||p.x>W||p.y<0||p.y>H||p.returned!=null)continue
   const y=p.y-palm.y
   const d=Math.hypot(p.x-palm.x,y*(y<0?1.38:.93))/span
   if(d<.45&&(!p.draft||p.draft.lift==null||t-p.draft.lift<.5))close.push({p,d})
  }
  const group=close.sort((a,b)=>a.d-b.d).slice(0,4).sort((a,b)=>a.p.x-b.p.x)
  group.forEach(({p,d},j)=>{
   p.draft={x:p.x,y:p.y,at:t,duration:.64+1.6*d,side:(j-(group.length-1)/2)*.62}
  })
 }
 function carry(p,i,t,halo){
  const f=p.draft,r=halo.r
  if(holding&&f.lift==null){
   const u=clamp((t-f.at)/f.duration,0,1),v=smooth(u),bow=u*(1-u)*(1-u)
   // Порыв слегка изгибает траекторию. У ладони
   // лепестки продолжают колебаться на разной высоте.
   const x=halo.palm.x+r*(f.side*.34+.09*sin(t*2.5+i))
   const y=halo.palm.y-r*(.16+.2*f.side+.16*cos(t*2+i*3))
   p.x=f.x+(x-f.x)*v+span*.16*bow*p.turn
   p.y=f.y+(y-f.y)*v-H*.14*bow
   return 1
  }
  const u=(t-f.lift)/(1.46+.18*p.turn)
  if(u>=1){
   p.draft=null;p.returned=t
   return 0
  }
  const v=1-Math.exp(-3.2*u)
  p.x=f.x+r*((f.side*1.08+.22)*v+.12*sin(7*u+i)*u)
  p.y=f.y-r*(v*(1.25+.35*p.turn)+u*.92)
  return 1-smooth((u-.35)/.65)
 }
 function wind(u,v,t){
  if(!span||frozen||u==null||v==null){from=-1;return}
  const x=u*W,y=v*H,dx=x-x0,dy=y-y0,gap=t-from
  from=t;x0=x;y0=y
  // Импульс зависит от пройденного пути, а не от частоты событий мыши.
  const distance=Math.hypot(dx,dy)
  if(gap>.22||gap<0||!distance||distance>span*.38)return
  const reach=span*.275
  for(const p of petals){
   const rx=(p.x-x+dx*.5)/reach,ry=(p.y-y+dy*.5)/reach
   const local=1-rx*rx-ry*ry
   if(local<=0)continue
   const drift=local*local*(1.55+p.drag*.12)
   const curl=(dx*ry-dy*rx)/distance+.22*p.turn
   p.vx+=drift*(dx-dy*curl)
   p.vy+=drift*(dy+dx*curl)
  }
 }
 function pearl(x,y,halo){
  if(!halo||halo.power<=0||!halo.r)return '#fff7d9de'
  const d=Math.hypot(x-halo.x,y-halo.y)/halo.r
  if(d<.46||d>1.45)return '#fff7d9de'
  const t=halo.power*smooth((d-.46)/.34)*smooth((1.45-d)/.4)
  const sky=smooth((1-d)/.27),rose=smooth((d-.91)/.31)
  return 'rgba('+Math.round(255-53*sky*t)+','+Math.round(247-(13*sky+30*rose)*t)+','+Math.round(217+38*(1-rose)*t)+',.87)'
 }
 function draw(g,t,w,h,still,halo){
  if(!w||!h)return
  const reset=still||W!==w||H!==h||t<prev
  if(reset)from=-1
  W=w;H=h;frozen=still
  span=Math.sqrt(w*h)
  const dt=reset?0:t-prev
  prev=t
  const lit=halo?.power>0&&halo.r>0
  const hold=!!(!still&&lit&&halo.hold&&halo.palm)
  if(!reset&&hold&&!holding)gather(halo.palm,t)
  holding=hold&&!reset
  for(let i=0;i<petals.length;i++){
   const p=petals[i]
   if(reset)p.draft=p.returned=null
   if(p.draft&&!lit){p.draft=null;p.returned=t}
   if(p.draft&&!holding&&p.draft.lift==null){
    // Веер начинается ровно там, где палец отпустил каждый лепесток.
    Object.assign(p.draft,{x:p.x,y:p.y,lift:t})
   }
   // Точное затухание при любом интервале кадров, без отскока.
   if(reset)p.dx=p.dy=p.vx=p.vy=0
   const k=p.drag,e=Math.exp(-k*dt)
   const mx=(p.vx+k*p.dx)*dt,my=(p.vy+k*p.dy)*dt
   p.dx=(p.dx+mx)*e;p.dy=(p.dy+my)*e
   p.vx=(p.vx-k*mx)*e;p.vy=(p.vy-k*my)*e
   const limit=span*.057,soft=1/Math.sqrt(1+(p.dx*p.dx+p.dy*p.dy)/(limit*limit))
   const dx=p.dx*soft,dy=p.dy*soft
   const u=(i*.618+t*(.07+.022*cos(i)))%1
   p.x=w*((i*.383)%1+.05*sin(t*.8+i))+dx
   p.y=h*(1.1-1.24*u)+dy
   let alpha=1
   if(p.draft)alpha=carry(p,i,t,halo)*smooth(halo.power/.32)
   if(p.returned!=null){
    alpha=smooth((t-p.returned)/.52)
    if(alpha>=1)p.returned=null
   }
   g.save();g.translate(p.x,p.y)
   if(alpha<1)g.globalAlpha*=alpha
   g.rotate(t*.85+i+(dx+.73*dy*p.turn)*.8/limit)
   const r=(.004+i%7*.0016)*h
   g.scale(1,.65+.3*sin(i+t*2))
   g.fillStyle=pearl(p.x,p.y,halo)
   for(let j=0;j<(i%5?1:5);j++){
    g.rotate(1.257);g.beginPath();g.ellipse(0,r*.58,r*.32,r*.65,0,0,PI*2);g.fill()
   }
   g.restore()
  }
 }
 return {wind,draw}
}

// Свет на золотой вершине. Контуры проходят по штрихам исходного листа.
// Координаты отсчитываются от участка с венцом, слонами и карнизом.
function emeiLights(art){
 const X=1195,Y=349,tau=2*PI
 const dark=new Path2D()
 dark.rect(-2000,-1900,6000,4800)
 const skyline=new Path2D(`M534 71 L538 122 544 141 543 147 559 149 550 165 548 182 542 185 550 197 573 196 561 221 556 238 549 241 555 257 564 259 585 254 570 275 563 297 555 305 557 310 Q583 311 587 334 L592 356 617 332 624 339 607 363 596 371 594 400 Q632 403 619 430 Q636 441 616 470 L606 476 664 485 Q678 487 679 505 Q685 508 677 521 L681 538 Q692 551 705 553 C714 549 715 557 707 560 Q696 564 681 559 C678 579 675 586 666 599 Q703 610 712 679 L710 844 83 884 86 728 Q111 758 184 739 L179 709 Q137 705 130 660 Q147 682 216 677 L241 584 253 586 263 604 380 608 Q382 601 394 599 Q396 593 405 593 Q405 589 409 586 C400 573 397 565 396 549 Q383 554 368 549 C362 546 364 541 370 543 Q391 543 398 513 Q394 499 399 498 Q399 481 414 480 L471 472 450 456 450 431 460 430 Q454 402 480 402 L484 385 480 366 486 355 Q485 315 517 308 L505 297 504 279 487 254 508 261 520 251 518 239 509 228 495 195 516 194 523 186 518 164 508 148 523 146 529 128 Z`)
 // Облака видны между хоботами и передними ногами. Два замкнутых
 // контура внутри силуэта возвращают эти просветы в область света.
 skyline.addPath(new Path2D(`M414 537 L417 540 Q420 539 423 531
  C423 547 435 547 440 531 Q447 538 442 545
  C435 556 422 558 427 578 L420 583 Q410 571 414 537 Z
  M634 547 L637 548 L642 543 Q644 556 649 548 L651 539 Q660 544 662 552
  C665 567 663 581 657 592 L647 588 Q654 581 650 569 Z`))
 dark.addPath(skyline,{a:2/3,b:0,c:0,d:2/3,e:840,f:150})
 function wash(g,x,y,w,h,tint,soft){
  g.save();g.translate(x,y);g.scale(w,h)
  const a=g.createRadialGradient(0,0,0,0,0,1)
  a.addColorStop(0,tint);a.addColorStop(.4,soft);a.addColorStop(1,'#ffb35200')
  g.fillStyle=a;g.fillRect(-1,-1,2,2);g.restore()
 }
 function bead(g,x,y,w,h,color){
  g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fillStyle=color;g.fill()
 }
 function stroke(g,d,c,w){
  g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D(d))
 }
 // Тонкая позолота с двумя рядами лепестков. Неподвижные линии и
 // пробелы между ними готовятся один раз при первом касании.
 let lace
 function gold(){
  const p=sheet(840,840)
  p.translate(420,420);p.scale(1.5,1.5)
  let seed=2179
  function rnd(){seed=(seed*48271)%2147483647;return seed/2147483647}
  p.lineCap='round'
  const ink=p.createRadialGradient(0,0,0,0,0,258)
  for(const [r,c] of [[0,'#fff9bfff'],[69,'#ffe385e0'],[99,'#ee9d4380'],[131,'#8e462328'],[153,'#f8c46b68'],[184,'#fae09c8b'],[192,'#fb825950'],[201,'#ad758835'],[213,'#9ccddd40'],[225,'#d7e8b722'],[238,'#fedb8819'],[258,'#f9935000']])ink.addColorStop(r/258,c)
  p.fillStyle=ink;p.fillRect(-260,-260,520,520)
  for(let i=0;i<470;i++){
   const angle=tau*(i+rnd())/470,start=40+rnd()*63,len=114+rnd()**3*155
   p.save();p.rotate(angle)
   p.globalAlpha=.13+rnd()*.54
   p.fillStyle='#ffefb5'
   p.beginPath();p.moveTo(-.25,-start);p.lineTo(.5+rnd(),-start);p.lineTo(.4,-len);p.fill()
   p.restore()
  }
  for(const [r,w] of [[74,2.1],[78,.7],[98,1.1],[153,.8],[158,1.7],[164,.62],[184,1.3],[188,.65],[218,.62]]){
   for(let i=0;i<29;i++){
    p.beginPath();p.arc(0,0,r+.23*rnd(),i*tau/29,(i+1.01)*tau/29)
    p.lineWidth=w*(.59+rnd()*.63);p.strokeStyle='#fff5ba';p.globalAlpha=.42+rnd()*.58;p.stroke()
   }
  }
  p.globalAlpha=1
  const colors=p.createLinearGradient(0,-82,0,-184)
  colors.addColorStop(0,'#ffdc8100');colors.addColorStop(.63,'#fed78324');colors.addColorStop(1,'#fff2adad')
  for(let i=0;i<24;i++){
   p.save();p.rotate(tau*i/24)
   const leaf=new Path2D('M0 -79 C-5 -107 -22 -121 -16 -146 Q-13 -158 0 -181 Q13 -158 16 -146 C22 -121 5 -107 0 -79')
   p.fillStyle=colors;p.fill(leaf);p.strokeStyle='#fff3c9b9';p.lineWidth=.92;p.stroke(leaf)
   for(const s of [-1,1]){
    p.save();p.scale(s,1)
    stroke(p,'M0 -173 C-3 -155 -19 -148 -10 -134 C-5 -125 -1 -136 -6 -139 Q-11 -141 -9 -135','#fff2bfd9',1.09)
    stroke(p,'M-3 -146 Q-1 -154 0 -160 M-9 -118 C-3 -115 0 -106 0 -101','#fff4c995',.91)
    p.restore()
   }
   bead(p,0,-142,1.75,4,'#ffffcd')
   p.rotate(tau/48)
   stroke(p,'M-10 -160 Q-2 -164 0 -181 Q2 -164 10 -160 M-3 -171 Q0 -167 3 -171','#fff5cdcc',1.2)
   for(let j=0;j<5;j++)bead(p,0,-190-j*4.8,1.6-.23*j,1.6-.23*j,'#fff5bccc')
   p.restore()
  }
  for(let i=0;i<1400;i++){
   const a=tau*rnd(),r=81+164*rnd(),l=.3+rnd()**2*1.65
   p.globalAlpha=.16+rnd()*.84
   p.fillStyle=i%4?'#fff9ce':'#ffb451'
   p.fillRect(r*cos(a),r*sin(a),l,l*.81)
  }
  return p.canvas
 }
 // Берём только светлые гребни облаков с исходного свитка. Чёрные
 // промежутки не меняют цвет неба при сложении света через screen.
 let tops
 function cloudLight(){
  const p=sheet(1184,335)
  p.drawImage(art,590,216,1184,335,0,0,1184,335)
  p.globalCompositeOperation='saturation';p.fillStyle='#777';p.fillRect(0,0,1184,335)
  p.globalCompositeOperation='multiply'
  for(let i=0;i<3;i++)p.drawImage(p.canvas,0,0)
  p.fillStyle='#ffc15d';p.fillRect(0,0,1184,335)
  p.globalCompositeOperation='destination-in'
  const f=p.createLinearGradient(0,0,0,335)
  f.addColorStop(0,'#0000');f.addColorStop(.15,'#000');f.addColorStop(.68,'#000');f.addColorStop(1,'#0000')
  p.fillStyle=f;p.fillRect(0,0,1184,335)
  const e=p.createLinearGradient(0,0,1184,0)
  e.addColorStop(0,'#0000');e.addColorStop(.17,'#000');e.addColorStop(.86,'#000');e.addColorStop(1,'#0000')
  p.fillStyle=e;p.fillRect(0,0,1184,335)
  return p.canvas
 }
 function banks(g,t,level){
  if(!tops)tops=cloudLight()
  const wave=smooth((t-.3)/3.45)
  g.save();g.globalAlpha*=level
  for(const side of [-1,1]){
   const x=X+side*wave*536
   wash(g,x,340,330,190,'#ffc46072','#ffbc5930')
  }
  g.globalAlpha*=.71+.12*sin(1.7*t)
  g.drawImage(tops,590,216)
  g.restore()
 }
 function crown(g,t,v,sunY){
  if(!lace)lace=gold()
  const bloom=smooth(t/1.94),breath=sin((t-2)*1.44)
  g.save()
  g.clip(dark,'evenodd')
  g.globalCompositeOperation='multiply';g.globalAlpha=v*.62
  const dusk=g.createLinearGradient(0,68,0,693)
  dusk.addColorStop(0,'#744469');dusk.addColorStop(.42,'#664066');dusk.addColorStop(.75,'#45476c');dusk.addColorStop(1,'#9d829a00')
  g.fillStyle=dusk;g.fillRect(-1000,-1000,4000,2300)
  g.globalAlpha=v;g.globalCompositeOperation='screen'
  banks(g,t,bloom)
  wash(g,1453,sunY,110,101,'#ffcd8393','#ff99314d')
  g.save();g.translate(X,Y)
  const a=.27+.73*(1-(1-bloom)**2)
  g.scale(a,a)
  wash(g,0,-6,314,285,'#fff3ac','#ffb03eb9')
  // Большие лучи расходятся за фигурой. Ветер чуть смещает только блики.
  for(let i=0;i<32;i++){
   g.save();g.rotate(i*2.4+.045*sin(i+.68*t))
   const r=304+91*cos(i*24),w=7+13*(.5+.5*cos(i*61))
   g.globalAlpha*=.4+.22*sin(t*1.8+i*2)
   wash(g,r*.58,0,r*.58,w,'#fff5bdaa','#ffd68a50')
   g.restore()
  }
  g.restore()
  g.save();g.translate(X,Y)
  g.globalCompositeOperation='source-over'
  g.globalAlpha*=smooth((t-.14)/1.52)*(.94+.05*breath)
  const r=280*(.55+.45*smooth((t-.08)/1.97))
  g.drawImage(lace,-r,-r,r*2,r*2)
  g.restore()
  const u=smooth((t-.7)/3.4)
  g.globalAlpha*=sin(u*PI)*.92
  const ring=g.createRadialGradient(X,Y,0,X,Y,510)
  const edge=.16+.72*u
  ring.addColorStop(edge-.16,'#ffeab000');ring.addColorStop(edge-.046,'#ffe38b5d')
  ring.addColorStop(edge,'#fff5afa1');ring.addColorStop(edge+.093,'#f0854600')
  g.fillStyle=ring;g.fillRect(X-510,Y-510,1020,1020)
  g.restore()
  g.save();g.globalAlpha=v
  g.globalCompositeOperation='overlay'
  wash(g,X,364,118,261,'#ffefaadb','#ffbc61b3')
  g.globalCompositeOperation='screen'
  const y=470-smooth(t/1.3)*224
  wash(g,X,y,95,95,'#fff395aa','#ffd26357')
  wash(g,X,411,58,32,'#fff4c399','#fcb94e63')
  // Крупинки золота уносит от поднявшегося света.
  for(let i=0;i<79;i++){
   const q=(i*.382+.19*t)%1,k=sin(q*PI)
   const a=i*2.4+.11*sin(t*.71+i*7)
   const d=(56+q*(116+75*sin(i*7)+106))*bloom
   const x=X+cos(a)*d,y=397+sin(a)*d*.55-139*q
   g.globalAlpha=v*bloom*k*(.68+.29*sin(t*2.6+i))
   const m=1.5+cos(i*13.7)
   if(i%3===0)wash(g,x,y,m*5,m*5,'#fff4b6ce','#ffa83561')
   bead(g,x,y,.81*m,1.4*m,'#fff2c5')
  }
  g.restore()
 }

 // Окна точно на простенках. Два ряда огней загораются изнутри,
 // вслед за ними свет добегает до загнутых концов обеих крыш.
 function windows(g,t,v,sunY,extra){
  g.save()
  g.globalCompositeOperation='multiply'
  g.globalAlpha=v*.85
  const sky=g.createLinearGradient(0,90,0,800)
  sky.addColorStop(0,'#383555');sky.addColorStop(.21,'#77506b')
  sky.addColorStop(.48,'#556682');sky.addColorStop(.88,'#24365c')
  sky.addColorStop(1,'#363e6c')
  g.fillStyle=sky;g.fillRect(-1100,-820,4100,2400)
  g.globalCompositeOperation='screen';g.globalAlpha=v
  wash(g,1453,sunY,131,99,'#ffb87189','#ff812936')
  wash(g,1070,687,284,135,'#fd8c37a0','#ec713548')
  wash(g,931,730,139,49,'#ff901857','#ef78372b')
  g.save();g.translate(840,150);g.scale(2/3,2/3)
  // На открытом свитке низ фасада растягивается вместе с передним склоном.
  g.save();g.translate(0,1.5*extra*(42/228)**2)
  for(const [x,w,y] of [[244,43,807],[297,66,807],[374,49,808],[191,31,808],[441,31,810]]){
   const f=smooth((t-.05-abs(x-298)*.009)/.55)
   g.globalAlpha=v*f*(.85+.11*sin(t*3+x))*(x===191||x===441?.35:1)
   wash(g,x+w/2,y+13,1.35*w,55,'#ffb537ed','#f58b27b2')
   for(let j=0;j<w-2;j+=10){
    g.save();g.globalAlpha*=.76+.18*sin(j*14+x)
    g.fillStyle='#ffc15d';g.fillRect(x+j,y,7,8)
    g.fillStyle='#ffe78b';g.fillRect(x+j,y+11,7,13)
    g.restore()
   }
  }
  g.restore()
  for(const [x,y] of [[211,722],[270,723],[336,724],[403,725],[460,724],[513,713]]){
   g.globalAlpha=v*smooth((t-.56-.005*abs(x-320))/.62)
   wash(g,x,y,69,34,'#ffa947d6','#ff751575')
   g.fillStyle='#ffcf6a9c'
   for(let j=0;j<5;j++)g.fillRect(x-16+j*7,y,5,7)
  }
  g.lineCap='round'
  for(const [i,d] of ['M87 735 Q115 787 195 780 L477 782 Q526 788 547 750 Q607 742 625 706','M132 670 Q155 717 233 712 L456 714 Q501 712 518 682 M497 613 Q480 658 469 673','M184 733 Q198 740 478 741 L546 714 M251 607 L472 614'].entries()){
   g.globalAlpha=v*smooth((t-.64-.29*i)/1.07)*(i===2?.37:.56)
   stroke(g,d,'#ff782134',13);stroke(g,d,'#ffb34294',4)
   g.setLineDash([17,5,44,2,9,13,28,5]);stroke(g,d,'#ffe79d',1.45);g.setLineDash([])
  }
  for(const [i,[x,y]] of [[335,788],[231,788],[435,789],[150,781],[517,791],[127,775],[549,775],[198,707],[483,710],[520,692],[573,673],[611,735],[142,694],[99,758]].entries()){
   const f=smooth((t-.5-i*.132)/.42)
   g.globalAlpha=v*f
   const m=1+.09*sin(t*3+i*8)
   wash(g,x,y+11,33*m,46*m,'#ffb137','#ff66176f')
   bead(g,x,y+11,4.4,6.6,'#ff9130');bead(g,x,y+10,2.1,4.5,'#fffbd4')
  }
  g.restore()
  // Поток отражений огней вплетается в летящие мимо лепестки.
  for(let i=0;i<36;i++){
   const h=t-1.42-.089*i
   if(h<=0||h>=5.2)continue
   const q=h/5.2,s=(i%2?1:-1),x=1066+138*sin(i*7)+q*s*230+17*sin(i+q*7)
   const y=657-q*(258+77*sin(i*89))-24*sin(q*PI)
   g.globalAlpha=v*sin(q*PI)*(.77+.21*cos(i+t*2))
   const r=1.84+.89*sin(i*15)
   wash(g,x,y,r*6,r*7,'#ffb536e7','#f577144d')
   bead(g,x,y,r*.79,r*1.14,'#fff3b3')
  }
  g.restore()
 }
 function glimpse(g,t){
  const u=t%12
  const glint=smooth((u-3.1)/.9)*smooth((6.4-u)/1.5)
  if(!glint)return
  g.save();g.globalCompositeOperation='screen';g.globalAlpha=.7*glint
  wash(g,1061,697,61,24,'#ffdc72ee','#ff7c2964')
  g.fillStyle='#ffe3a2';g.fillRect(1053,689,18,11);g.restore()
 }
 return {crown,windows,glimpse}
}

// Память живёт в открытом атласе. Перелистывание меняет подсказку,
// а повторное открытие страницы начинает знакомство с храма.
const emeiTried=new Set()
let emeiNext='temple'
window.mountEmei=function(box,art,reduce,repaint){
 const cast=glory(),petals=emeiPetals(),left=1249,right=1422,start=1340
 const lights=emeiLights(art)
 const events=new AbortController(),signal=events.signal
 let geo,origin,drag,now=0,last=-1,x=start,goal=start,step=0,pose,bounds
 let shadowX,shadowY,hover=0,over=false
 let fade=null,lastArc=null,style='sun',turns=0,lastTurn=null
 let previous=0,hand=0,invited=false
 let arm=0,startArm=0,startOpacity=0,previousStyle='sun',previousReveal=0
 const tau=PI*2
 // Человек и тень управляют одним и тем же светом. Дуга помнит уже
 // пройденные участки, в том числе если провести пальцем обратно.
 let began=null,closed=null,dir=-1,lead=0,target=null,lo=0,hi=0
 function button(name,label,description){
  const b=document.createElement('button')
  b.type='button';b.className=name
  b.setAttribute('aria-label',label);b.setAttribute('aria-description',description)
  b.style.cssText='position:fixed;display:block;z-index:2;padding:0;margin:0;border:none;background:none;box-shadow:none;outline-offset:1px;outline-color:#913127;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent;touch-action:none'
  document.body.append(b)
  return b
 }
 // Храм и статуя принимают только короткое касание. Они в том же слое,
 // что и холст, так что свайп, начатый на них, листает панорамы.
 box.removeAttribute('aria-hidden')
 const canvas=box.querySelector('canvas'),prior=canvas.style.pointerEvents
 canvas.style.pointerEvents='auto'
 let sky=null
 box.addEventListener('pointerdown',e=>{
  sky=e.isPrimary&&e.button===0&&!e.target.closest('button')?{x:e.clientX,y:e.clientY,id:e.pointerId}:null
 },{signal})
 box.addEventListener('pointerup',e=>{
  if(sky?.id!==e.pointerId)return
  const touch=sky;sky=null
  if(!e.target.closest('button')&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)<10)reset()
 },{signal})
 box.addEventListener('pointercancel',()=>{sky=null},{signal})
 const prompt=[emeiNext,'temple','statue'].find(id=>!emeiTried.has(id))
 let seen=false,shown=false
 const sources={}
 function source(id,label){
  const b=button('emei-'+id,label,'Коснитесь ещё раз, чтобы вернуть свет рассвета.')
  box.append(b)
  b.style.position='absolute'
  b.style.borderRadius='40%'
  b.setAttribute('aria-pressed','false')
  const item=sources[id]={b,start:null,end:null}
  let down=null
  b.onpointerdown=e=>{
   down=e.isPrimary&&e.button===0?[e.clientX,e.clientY]:null
  }
  b.onpointercancel=()=>{down=null}
  b.onclick=e=>{
   stop(e)
   if(e.detail&&(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>12))return
   down=null
   const reopen=item.start===null||item.end!==null
   reset(false)
   if(reopen){
    item.start=now;item.end=null
    b.setAttribute('aria-pressed','true')
    emeiTried.add(id);seen=true
   }
   repaint()
  }
  b.onkeydown=e=>{if(e.key===' '||e.key==='Enter')e.stopPropagation()}
  return b
 }
 const statue=source('statue','Золотая статуя. Свет в облаках')
 const temple=source('temple','Храм. Зажечь огни')
 function dim(item){
  if(item.start===null||item.end!==null)return
  item.b.setAttribute('aria-pressed','false')
  if(reduce.matches)item.start=null
  else item.end=now
 }
 function level(item,t,still){
  if(item.start===null)return 0
  if(still){if(item.end===null)return 1;item.start=null;return 0}
  const age=t-item.start,fall=item.end===null?1:1-smooth((t-item.end)/.58)
  if(age>=9.3||!fall){item.b.setAttribute('aria-pressed','false');item.start=item.end=null;return 0}
  const rise=item.end===null?age:item.end-item.start
  return smooth(rise/.68)*(1-smooth((age-6.5)/2.8))*fall
 }
 const terrace=button('emei-scene','Паломник у перил. Показать тень','Стрелками пройдите вдоль перил. Нажмите ещё раз или нажмите Escape, чтобы скрыть тень.')
 const cloud=button('emei-shadow','Тень паломника','Проведите вокруг головы тени или задержите палец у ладони. Короткое касание скрывает тень.')
 cloud.style.borderRadius='50%'
 function controls(on){
  if(!on&&document.activeElement===cloud)terrace.focus({preventScroll:true})
  terrace.setAttribute('aria-pressed',String(on))
  terrace.setAttribute('aria-label','Паломник у перил. '+(on?'Убрать тень':'Показать тень'))
  cloud.hidden=!on
  if(origin)align()
 }
 function align(){
  const cx=geo.x+shadowX*geo.s,cy=geo.y+shadowY*geo.s
  cloud.style.left=cx+'px';cloud.style.top=cy+'px'
  const hide=cloud.hidden||bounds.height<105||cy>bounds.bottom||cy<bounds.top
  cloud.style.display=hide?'none':'block'
 }
 controls(false)
 function frame(w,h,dpr,compact){
  let k=clamp(h/881,w/1774,w/658)
  const r=box.getBoundingClientRect(),map=document.querySelector('#view').getBoundingClientRect()
  const above=(map.top-r.top-25)*dpr
  if(compact){
   // Отводим место венцу под вкладками и окнам над кромкой статьи.
   const tabs=document.querySelector('.vision-tools.atlasModes')?.getBoundingClientRect()
   const head=((tabs?.bottom??r.top+50)+3-r.top)*dpr
   if(w>h*1.95){
    const scale=min(k,max(w/3160,(h-head-20*dpr)/606))
    const shift=min(.56*w,(map.left-r.left-55)*dpr-229*scale)
    if(scale<w/1774)return {sw:w/scale,sx:1195-shift/scale,sy:116-head/scale}
   }
   if(w<h&&w/dpr<=420)k=min(k,max(w/990,(above-head)/461))
  }
  const sw=w/k,sh=h/k
  // На узком экране удерживаем в кадре и просвет, и конец перил.
  const shift=624-above/k>127?right-(map.left-r.left-53)*dpr/k:0
  const sx=max(shift,clamp(1206-sw*(compact?.53:.645),0,1774-sw))
  let sy=max(3,3+(881-sh)*.42,624-above/k)
  sy=min(sy,max(115,672-sh))
  if(sh>881)sy-=min(112,(sh-881)*.34)
  return {sw,sx,sy}
 }
 function background(ctx,ox,oy,unit){
  const k=unit*480/1774,w=ctx.canvas.width,h=ctx.canvas.height,sy=-oy/k
  const extra=h-(884-sy)*k,edge=ox+1774*k
  // Когда статья свёрнута, оставляем в кадре весь диск солнца и ореол.
  if(oy>0)ctx.drawImage(art,0,0,1774,122,ox,0,1774*k,oy+122*k)
  if(ox>0){
   ctx.save();ctx.translate(ox+1,oy);ctx.scale(-1,1)
   ctx.drawImage(art,0,0,196,887,0,0,ox+1,887*k)
   if(oy>0)ctx.drawImage(art,0,0,196,122,0,-oy,ox+1,oy+122*k)
   ctx.restore()
  }
  if(edge<w-1){
   // На широком телефоне продолжаем справа полосу неба и дальние облака.
   ctx.save();ctx.translate(edge-1,oy);ctx.scale(-1,1)
   ctx.drawImage(art,1505,0,269,887,-w+edge-1,0,w-edge+1,887*k)
   if(oy>0)ctx.drawImage(art,1505,0,269,122,-w+edge-1,-oy,w-edge+1,oy+122*k)
   ctx.restore()
  }
  const top=oy>0?121:0
  if(extra<=0){
   ctx.drawImage(art,0,top,1774,887-top,ox,oy+top*k,1774*k,(887-top)*k)
   return
  }
  // Недостающую высоту под врезкой добираем постепенно ниже перил.
  const bottom=v=>(656+228*v-sy)*k+extra*v*v
  ctx.drawImage(art,0,top,1774,657-top,ox,oy+top*k,1774*k,(657-top)*k)
  for(let i=0;i<16;i++){
   const a=i/16,b=(i+1)/16
   ctx.drawImage(art,0,656+228*a,1774,228*(b-a)+1,ox,bottom(a),1774*k,bottom(b)-bottom(a)+k)
  }
 }
 function fit(ox,oy,unit,dpr,ctx){
  const r=box.getBoundingClientRect(),k=unit*480/1774,s=k/dpr
  origin={x:ox,y:oy,k,extra:max(0,(ctx.canvas.height-oy)/k-884)}
  geo={x:r.left+ox/dpr,y:r.top+oy/dpr,s}
  // В альбомном кадре верхняя дуга должна проходить под переключателем.
  // Вписываем просвет между его нижним краем и крышей павильона.
  const tabs=document.querySelector('.vision-tools.atlasModes')?.getBoundingClientRect()
  const top=tabs&&tabs.right>geo.x+830*s&&tabs.left<geo.x+1160*s?(tabs.bottom+5-geo.y)/s:0
  origin.scale=clamp((483-top)/232,.55,1)
  origin.center=max(366,top+116*origin.scale)
  const x1=geo.x+left*s-10,x2=geo.x+right*s+10,cy=geo.y+607*s
  const height=max(44,s*46)
  Object.assign(terrace.style,{left:x1+'px',top:cy-height/2+'px',width:x2-x1+'px',height:height+'px',display:r.height<105||cy>r.bottom||cy<r.top?'none':'block'})
  bounds=r
  const diameter=max(52,s*origin.scale*238)
  cloud.style.width=cloud.style.height=diameter+'px'
  cloud.style.transform='translate(-50%,-50%)'
  function spot(b,X,Y,w,h){
   const u=geo.x-r.left+X*s,v=geo.y-r.top+Y*s
   const y1=max(0,v-h/2),y2=min(r.height,v+h/2)
   Object.assign(b.style,{left:(u-w/2)+'px',top:y1+'px',width:w+'px',height:max(0,y2-y1)+'px',display:r.height<105||y2-y1<30?'none':'block'})
  }
  // Включаем запястье в область касания, пока видна подсказка.
  origin.mark=hint=>{
   origin.hint=hint
   const gold=hint&&prompt==='statue',roof=hint&&prompt==='temple'
   spot(statue,gold?1210:1195,382,gold?max(min(105,442*s),185*s):max(44,176*s),max(55,290*s))
   spot(temple,roof?1048:1064,630,max(roof?94:55,roof?302*s:270*s),max(roof?66:48,170*s))
  }
  drag=null;target=null;petals.wind(null,null,now)
  position()
 }
 function position(){
  const X=max(977+(x-1300)*.53,(bounds.left-geo.x)/geo.s+147*origin.scale)
  const Y=origin.center+5*sin((x-1300)*.03)
  if(shadowX!==X||shadowY!==Y||!origin.placed){
   shadowX=X;shadowY=Y
   align();origin.placed=true
  }
 }
 function wind(e){
  if(!bounds||!e.isPrimary||reduce.matches)return
  const u=(e.clientX-bounds.left)/bounds.width,v=(e.clientY-bounds.top)/bounds.height
  if(u<0||u>1||v<0||v>1||document.body.hasAttribute('data-page')||e.target.closest?.('aside,#view,.atlasModes,nav'))return endWind()
  petals.wind(u,v,now)
 }
 function endWind(){petals.wind(null,null,now)}
 for(const type of ['pointermove','pointerdown'])document.addEventListener(type,wind,{capture:true,passive:true,signal})
 for(const type of ['pointerup','pointercancel','pointerleave'])document.addEventListener(type,endWind,{capture:true,passive:true,signal})
 function stop(e){e.stopPropagation();e.preventDefault()}
 function enter(){
  seen=true
  dim(sources.statue);dim(sources.temple)
  if(began===null||closed!==null){
   // При повторном росчерке оставляем руку и тень в текущем положении.
   startArm=arm;startOpacity=lastArc?.opacity??0;invited=true
   previousStyle=style;previousReveal=lastArc?.arc.reveal??0
   previous=closed===null?0:1-smooth((now-closed-5.8)/3.2)
   began=now;closed=null;dir=-1;lead=hi=lo=0;target=null
   style='sun';turns=0;lastTurn=null;fade=null
   controls(true)
  }
  if(reduce.matches){closed=now;repaint()}
 }
 function point(e){
  if(drag.rail){
   goal=clamp((e.clientX-geo.x)/geo.s,left,right)
  }else if(closed===null||reduce.matches){
   const dx=e.clientX-geo.x-shadowX*geo.s,dy=e.clientY-geo.y-shadowY*geo.s
   if(Math.hypot(dx,dy)<max(7,28*geo.s*origin.scale))return
   let turn=(Math.atan2(dy,dx)+.51)/tau
   const prev=target??lead
   turn+=Math.round(prev-turn)
   // Для рисунка важен путь самого пальца, а не сторона, с которой
   // лепесток автоматически подошёл к месту касания.
   if(lastTurn!==null){
    const d=turn-lastTurn
    turns+=d-Math.round(d)
    if(abs(turns)>.18)style=turns>0?'lotus':'echo'
   }
   lastTurn=turn
   if(abs(turn-prev)>.003)dir=turn<prev?-1:1
   target=clamp(turn,hi-1,lo+1)
  }
  if(reduce.matches)repaint()
 }
 function reset(redraw=true){
  dim(sources.statue);dim(sources.temple)
  if(began===null){if(redraw)repaint();return}
  // Уходящий свет остаётся на месте, пока паломник возвращается к перилам.
  fade=reduce.matches||!lastArc?null:{...lastArc,t:now,from:x}
  began=closed=target=drag=lastArc=null
  previous=hand=lead=hi=lo=step=hover=turns=0;goal=start;over=false;style='sun'
  if(!fade)x=start
  controls(false)
  if(redraw)repaint()
 }
 function toggle(){if(began===null)enter();else reset()}
 function hold(){
  if(!drag||drag.moved||drag.holding||now-drag.t<.4)return
  drag.holding=true
  if(closed!==null)enter()
 }
 for(const b of [cloud,terrace]){
  b.onpointerenter=()=>{over=true}
  b.onpointerleave=()=>{over=false}
  b.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||!geo||drag)return
   stop(e);b.setPointerCapture(e.pointerId)
   const rail=b===terrace,active=began!==null
   const near=abs(e.clientX-geo.x-x*geo.s)<max(20,21*geo.s)
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:now,rail,close:active&&(!rail||near),moved:false,holding:false}
   if(!drag.close){
    enter()
    if(rail)point(e)
   }
  }
  b.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return
   if(!drag.moved){
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<(e.pointerType==='touch'?8:4))return
    drag.moved=true;drag.holding=false
    enter()
    if(!drag.rail){
     lastTurn=null;turns=0
     point({clientX:drag.x,clientY:drag.y})
    }
   }
   stop(e);point(e)
  }
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
   if(drag?.id!==e.pointerId)return
   const end=e.type==='pointerup'
   if(end)hold()
   const hide=end&&drag.close&&!drag.moved&&!drag.holding
   if(!end)target=null
   drag=null;e.stopPropagation()
   if(hide)reset()
   else if(reduce.matches)repaint()
  }
  b.oncontextmenu=e=>{if(drag)stop(e)}
  b.onclick=e=>{if(!e.detail)toggle();stop(e)}
  b.onkeydown=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    stop(e);goal=clamp(goal+(e.key==='ArrowLeft'?-1:1)*12,left,right);enter()
   }else if(e.key==='Enter'||e.key===' ')e.stopPropagation()
  }
 }
 // Диалоги атласа имеют приоритет.
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||(began===null&&!fade&&sources.statue.start===null&&sources.temple.start===null)||e.defaultPrevented||
   document.body.hasAttribute('data-page')||document.querySelector('dialog[open],#inkFilm[open]'))return
  stop(e);if(!e.repeat)reset()
 },{capture:true,signal})
 function draw(g,t){
  if(!origin)return
  const dt=last<0?0:clamp(t-last,0,.1)
  last=now=t
  const still=reduce.matches,motion=still?0:t
  if(!still&&!drag&&closed!==null&&t-closed>8.3)reset(false)
  const lit=level(sources.statue,t,still),warm=level(sources.temple,t,still)
  const returnHome=fade&&!still?1-smooth((t-fade.t)/.62):0
  if(!returnHome)fade=null
  const dx=fade?start+(fade.from-start)*returnHome-x:
   still?goal-x:clamp((goal-x)*(1-Math.exp(-dt*9)),-dt*121,dt*121)
  x+=dx;step+=dx*.47
  if(abs(x-goal)<.01)x=goal
  position()
  hover=still?0:hover+((over?1:0)-hover)*(1-Math.exp(-dt*6))
  hold()
  const holding=!!drag?.holding
  if(began!==null&&closed===null&&!holding){
   if(still)closed=t
   else{
    // Когда отпустили лепесток, он доходит до пальца и завершает круг.
    if(!drag&&target!==null&&abs(target-lead)<.015)target=null
    const delta=target===null?dir*dt*(.12+.25*smooth((t-began)/.7)):
     clamp((target-lead)*(1-Math.exp(-dt*18)),-dt*1.65,dt*1.65)
    lead+=delta;lo=min(lo,lead);hi=max(hi,lead)
    if(hi-lo>=.996){closed=t;target=null}
   }
  }
  const elapsed=closed===null?-1:t-closed
  const age=began===null?-1:t-began
  const active=age<0?0:still?1:smooth(age/.55)
  const settle=still||elapsed<0?0:smooth((elapsed-5.8)/3.2)
  const echo=age<0||still?0:previous*(1-smooth(age/.83))
  const visible=fade?fade.opacity*returnHome:age<0?0:(startOpacity+(1-startOpacity)*active)*(1-.37*settle)
  const shade=closed===null?0:still?1:smooth(elapsed/.77)*smooth((3.1-elapsed)/1.1)
  hand=fade?fade.hand*returnHome:still?shade:max(shade,hand*Math.exp(-dt*5.7))
  const invitation=still||invited?0:smooth((t-.8)/.85)*smooth((4.8-t)/1.2)
  const idle=age<0&&!fade?max(invitation,hover):0
  arm=fade?fade.arm*returnHome:age<0?idle:startArm+(1-startArm)*active
  const glow=closed===null?1:still?0:1-smooth(elapsed/.72)+settle
  const pulse=closed===null||still?0:clamp(elapsed/2.1,0,1)
  const seed=.115+.024*sin(motion*1.9)+hover*.035
  const arc=fade?fade.arc:{lo:closed!==null?-1+(1-seed)*settle:min(lo,-seed),hi:closed!==null?0:hi,
   lead:settle>0?0:lead,glow:glow*arm,echo,pulse,hover,style,previousStyle,previousReveal,
   reveal:closed===null?0:still?1:smooth(elapsed/1.1)*(1-settle)}
  const X=fade?fade.x:shadowX,Y=fade?fade.y:shadowY
  g.save();g.translate(origin.x,origin.y);g.scale(origin.k,origin.k)
  const sunY=(45+(still?0:22*Math.exp(-t*.21)))*1774/480
  if(lit>0)lights.crown(g,still?3.7:t-sources.statue.start,lit,sunY)
  if(warm>0)lights.windows(g,still?4:t-sources.temple.start,warm,sunY,origin.extra)
  if(!still&&!lit&&!warm&&age<0&&!fade)lights.glimpse(g,t)
  if(visible>.001){
   g.save();g.translate(X,Y);g.scale(origin.scale,origin.scale)
   cast(g,arm,hand,motion,visible,arc)
   g.restore()
  }
  if(began!==null)lastArc={x:X,y:Y,opacity:visible,arc,arm,hand}
  g.save();g.translate(x,598);g.scale(1.13,1.12)
  pilgrim(g,arm,hand,still?0:sin(step)*min(1,abs(goal-x)/5),false)
  if(age<0&&!fade)beckon(g,motion,idle)
  g.restore();g.restore()
  const radius=origin.scale*100
  const cx=origin.x+X*origin.k,cy=origin.y+Y*origin.k,r=radius*origin.k
  petals.draw(g,motion,g.canvas.width,g.canvas.height,still,{x:cx,y:cy,r,power:visible,
   palm:{x:cx+.84*r,y:cy-.49*r},hold:holding})
  const beat=motion,hint=!!prompt&&!seen&&(still||beat<7.2)
  if(hint!==origin.hint)origin.mark(hint)
  if(hint){
   if(!shown){
    shown=true
    emeiNext=prompt==='temple'?'statue':'temple'
   }
   const roof=prompt==='temple'
   const z=origin.k/geo.s*clamp(bounds.width/1150,roof&&geo.s<.26?.68:.83,1.05)
   const bounce=still?0:3*sin(beat*3)
   g.save()
   if(roof){
    g.translate(origin.x+1018*origin.k-bounce*z,origin.y+601*origin.k+bounce*z)
    g.rotate(.41)
   }else{
    g.translate(origin.x+1236*origin.k+(2+bounce)*z,origin.y+382*origin.k+bounce*z)
    g.rotate(-1.26)
   }
   scrollHand(g,0,0,z,still?.87:.93*smooth((7.2-beat)/.8))
   g.restore()
  }
  const effect=began!==null?'pilgrim':sources.statue.start!==null&&sources.statue.end===null?'statue':
   sources.temple.start!==null&&sources.temple.end===null?'temple':null
  if(qa)pose={effect,statue:lit,temple:warm,hint,hintTarget:hint?prompt:null,x,goal,arm,shade,head:[X,Y],radius,now,active:age>=0,visible,
   light:visible===0?0:arc.hi-arc.lo,lead,steering:target!==null,inLight:closed!==null,style,holding}
 }
 const qa=new URLSearchParams(location.search).has('emeiQA')
 if(qa)window.emeiState=()=>({geo,...pose})
 function dispose(){
  events.abort();terrace.remove();cloud.remove();statue.remove();temple.remove()
  canvas.style.pointerEvents=prior;box.setAttribute('aria-hidden','true')
  if(qa)delete window.emeiState
 }
 return {draw,frame,background,fit,dispose}
}

})()