;(()=>{
const banks=[[[104,467,547,193,146,77,137,140,100],[119,460,548,188,146,78,144,139,95],[128,433,553,172,147,89,149,137,91],[150,430,555,179,152,89,153,144,96],[164,492,550,161,135,83,162,145,94],[186,480,545,165,139,85,175,148,89],[211,479,541,170,146,84,177,151,92],[227,480,539,170,148,89,175,146,88],[234,476,544,167,147,86,179,147,91],[249,479,482,167,145,87,170,148,91],[267,480,489,169,148,87,175,148,87]],[[412,257,310,193,151,90,202,153,83],[421,251,318,198,155,92,206,159,88],[439,238,317,201,161,98,209,161,97],[448,230,318,205,163,101,183,148,96],[458,221,367,213,168,106,214,164,96],[476,219,367,219,173,106,223,172,105],[493,214,318,219,171,103,221,169,103],[510,214,290,220,174,103,217,171,104],[530,214,283,227,180,109,220,172,101]],[[298,710,730,193,156,90,181,151,92],[344,730,755,192,156,93,205,157,91],[378,716,748,215,166,95,214,160,91],[398,699,736,218,162,94,196,158,100]],[[310,508,538,162,154,104,159,136,85],[350,527,553,185,156,90,166,145,85],[395,502,549,193,158,94,212,169,101]],[[219,468,555,164,146,85,162,143,90],[234,474,569,166,147,87,181,152,94],[249,466,644,165,145,88,187,151,88],[285,490,665,172,148,86,187,154,88],[308,507,699,162,153,103,192,152,90],[328,516,729,175,155,96,178,146,88],[361,528,742,181,153,89,210,161,92],[380,524,751,180,153,89,214,161,92]],[[309,363,455,190,153,82,181,156,100],[324,350,499,194,150,82,179,156,93],[344,329,534,200,155,84,176,151,83],[376,307,530,203,156,86,179,154,89],[395,300,464,205,154,84,200,160,86],[423,315,440,206,157,85,201,156,87],[445,316,378,185,145,89,210,159,92]],[[332,513,723,172,159,99,180,147,87],[362,554,631,172,152,92,205,155,96],[405,560,645,213,166,93,216,167,92],[435,550,632,201,156,90,148,128,80],[451,545,636,168,138,96,82,89,74]],[[398,323,467,205,158,90,201,161,89],[417,318,456,207,160,89,200,159,94],[450,361,454,211,161,93,219,168,97],[488,380,445,222,175,106,225,173,105],[507,374,451,222,172,107,203,164,101],[525,362,451,192,165,107,123,146,111]],[[450,572,639,203,153,95,82,89,74],[461,541,632,166,146,98,112,141,105],[478,540,633,126,167,126,112,157,118],[498,528,650,118,160,123,107,150,113],[532,534,650,115,143,99,113,155,120]],[[509,355,439,217,170,103,186,155,102],[525,347,445,207,169,106,123,145,110],[539,345,439,110,122,84,126,147,107],[571,343,441,123,153,113,120,151,103]]]
// Координаты внутри окна рисунка (960,962)–(1185,1147) с шагом в четверть пикселя.
// Когда птицы взлетают, на скале видны и места под лапами. Отдельно двигаются шея, голова
// и кроющие перья с маховыми. У каждой птицы своя точка опоры на груди.
const {sin,cos,min,max,hypot}=Math
const clamp=(v,a=0,b=1)=>max(a,min(v,b))
const mix=(a,b,u)=>a+(b-a)*u
function smooth(u){u=clamp(u);return u*u*(3-2*u)}
function feathers(art){
 const holes=[
  'M420 117L480 110Q510 97 536 126C554 149 536 177 526 203Q517 233 545 243L529 273Q483 250 493 202Q504 170 511 160L484 163L423 170Z',
  'M325 418L362 428C348 481 310 496 289 456L275 470L248 524L237 520L253 484L231 500L224 489L253 454C258 414 303 406 313 444L325 442Z',
  'M669 299Q718 312 723 398L661 400L631 356L620 331Z',
  'M460 322L481 322Q516 326 526 389L490 390L468 384L433 394L433 353Z',
  'M493 235Q493 211 521 228L542 237C612 231 656 261 694 316L689 380L574 353L536 323L514 278Z',
  'M326 438C311 370 366 308 465 322L486 370L436 412L425 439L389 430L353 442Z',
  'M573 333L615 341L630 400L624 458L603 459L608 402L577 455L591 396Z',
  'M382 415L424 399L447 447L428 517L414 522L423 453L418 454L397 524L378 528L405 453Z',
  'M583 455L601 454L592 484L606 457L625 452L633 502L584 522L586 501L542 511L540 492L575 479Z',
  'M377 519L403 516L396 534L416 512L439 509L434 552L354 572L354 548L377 539Z'
 ].map(d=>new Path2D(d))
 const points=[
  {head:[511,139],shape:'M436 134L482 132Q503 112 524 124Q537 129 535 149L521 154L509 150L489 151L484 145L436 145Z',
   wing:[548,271],cover:'M546 268Q562 243 606 262Q670 288 690 320Q711 337 710 364L702 355L711 385L701 368L695 393L685 371L681 393L664 362L663 377L627 333Q552 320 543 282Z'},
  {head:[285,440],shape:'M230 494L232 488L257 456Q265 419 291 424Q304 426 306 441L293 447L284 451L267 466L234 495Z',
   wing:[367,380],cover:'M356 391Q364 346 428 327Q495 326 512 351L496 347Q510 352 519 370L488 361L508 379Q476 362 449 379Q355 431 356 391Z'}
 ].map(o=>({...o,shape:new Path2D(o.shape),cover:new Path2D(o.cover)}))
 const beak=new Path2D('M267 457L261 467Q249 487 242 515L247 516Q257 491 272 464Z')
 const breasts=[
  'M510 256Q521 292 547 312L582 321L574 248Q553 241 534 237Z',
  'M328 397Q325 412 327 428Q348 432 362 423L388 419L373 393Z'
 ].map(d=>new Path2D(d))
 // Ближайшие мазки возвращают фактуру в просветах между перьями.
 // Граница заходит на подложку с обеих сторон, поэтому нет резкого
 // выреза при повороте. Этот слой рисуется один раз при подгонке кадра.
 function clear(g){
  const c=document.createElement('canvas')
  c.width=450;c.height=370
  const p=c.getContext('2d')
  p.scale(.5,.5)
  for(const [idx,rows] of banks.entries()){
   p.clearRect(0,0,900,740)
   p.fillStyle='#000';p.strokeStyle='#000';p.fill(holes[idx])
   for(let r=1;r<=5;r++){
    p.lineWidth=4*r;p.globalAlpha=.21;p.stroke(holes[idx])
   }
   p.globalAlpha=1;p.globalCompositeOperation='source-in'
   const [dx,dy]=[[90,-54],[-96,-78],[121,-29],[300,-34],[237,-96],[-199,-134],[-86,3],[-134,3],[57,112],[52,116]][idx]
   p.drawImage(art,960,962,225,185,-dx,-dy,900,740)
   p.globalCompositeOperation='source-atop'
   if(idx===0){
    // Продолжение вертикальных мазков скалы над головой.
    p.drawImage(art,960,962,225,26,0,72,900,104)
   }
   for(let j=1;j<rows.length;j++){
    const a=rows[j-1],b=rows[j]
    for(let y=a[0];y<b[0];y+=2){
     const u=(y-a[0])/(b[0]-a[0])
     const rgb=a.map((n,i)=>mix(n,b[i],u))
     const x=rgb[1],z=max(x+1,rgb[2])
     const wash=p.createLinearGradient(x,0,z,0)
     for(const side of [0,1]){
      wash.addColorStop(side,'rgb('+rgb.slice(3+3*side,6+3*side).map(v=>Math.round(v)).join(',')+')')
     }
     p.globalAlpha=idx===0?.55*smooth((y-105)/85):idx>=4?.79:.64
     p.fillStyle=wash;p.fillRect(210,y,530,2)
    }
   }
   p.globalCompositeOperation='source-over';p.globalAlpha=1
   g.drawImage(c,0,0,900,740)
  }
 }
 function joint(g,[cx,cy],path,x,y,a){
  g.save();g.translate(x,y);g.rotate(a);g.translate(-cx,-cy);g.clip(path)
  g.drawImage(art,960,962,225,185,0,0,900,740)
  g.restore()
 }
 // Плавно соединяем позвонки по касательным. Диаметр у плеча
 // больше, чёрная полоса на задней стороне шеи сходит на нет к груди.
 function neck(g,P,bird){
  const line=[]
  for(let i=0;i<P.length-1;i++){
   const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)]
   for(let k=0;k<6;k++){
    const t=k/6
    line.push(b.map((v,n)=>v+.5*t*(c[n]-a[n]+t*(2*a[n]-5*v+4*c[n]-d[n]+t*(3*(v-c[n])+d[n]-a[n])))))
   }
  }
  line.push(P.at(-1))
  const n=line.length-1
  const side=line.map(([x,y,r],i)=>{
   const [u,v]=line[max(0,i-1)],[f,h]=line[min(n,i+1)]
   const L=hypot(f-u,h-v)||1
   return [(v-h)/L*r,(f-u)/L*r]
  })
  function edge(i,d){
   g.lineTo(line[i][0]+side[i][0]*d,line[i][1]+side[i][1]*d)
  }
  function band(left,right,color){
   g.beginPath()
   for(let i=0;i<=n;i++)edge(i,left(i/n))
   for(let i=n;i>=0;i--)edge(i,right(i/n))
   g.closePath();g.fillStyle=color;g.fill()
  }
  band(()=>-1,()=>1,'#edc99d')
  band(()=>-.88,u=>-.51-.12*cos(u*9),'#bc8f5a66')
  band(()=>.21,u=>.71+.1*sin(u*13),'#ffe3bd78')
  band(()=>-.98,u=>-.98+(.8+.15*sin(u*5.7-2.95))*smooth((u-(bird?.28:.49))/.29),'#473726')
  for(const dir of [-1,1]){
   g.beginPath()
   for(let i=0;i<=n;i++)edge(i,dir*(.97+.026*sin(i*1.52)))
   g.strokeStyle='#583e28bf';g.lineWidth=3.9;g.lineCap='round';g.stroke()
  }
 }
 const trunks=[
  'M510 249Q525 232 553 245C608 244 638 270 665 304L682 312L692 369L670 355L691 386L661 374L645 358Q614 352 604 347L607 357L592 346L589 356L578 339Q567 329 550 321Q520 300 510 249Z',
  'M330 418Q321 373 375 340Q404 323 446 326L488 341L478 363L421 409L423 426L405 417L399 428L391 420L360 428L332 448Z'
 ].map(d=>new Path2D(d))
 const feet=[
  'M577 338L588 340L598 359L603 389L600 404L591 484L579 498L553 506L545 491L578 480L592 396ZM600 342L611 345L625 395L622 409L620 488L630 498L586 519L595 497L612 489L614 397Z',
  'M390 416L400 413L421 455L405 483L394 544L366 565L356 550L384 541L397 483L408 455ZM405 413L418 407L441 449L434 475L429 534L434 547L405 561L417 535L424 476L429 452Z'
 ].map(d=>new Path2D(d))
 function toes(g,i){joint(g,[0,0],feet[i],0,0,0)}
 function draw(g,bird,P,angle,lift,open){
  const ink=points[bird],tip=P.at(-1)
  g.save();g.lineJoin='round'
  joint(g,[0,0],trunks[bird],0,0,0)
  g.fillStyle='#edc99d';g.fill(breasts[bird])
  g.beginPath()
  if(bird){g.moveTo(330,396);g.quadraticCurveTo(328,405,328,420);g.moveTo(391,419);g.quadraticCurveTo(368,418,353,429)}
  else{g.moveTo(516,257);g.quadraticCurveTo(528,298,549,310);g.moveTo(539,242);g.quadraticCurveTo(560,245,584,247)}
  g.strokeStyle='#604927bd';g.lineWidth=3.55;g.stroke()
  neck(g,P,bird)
  if(bird){
   g.save();g.translate(tip[0],tip[1]);g.rotate(angle);g.translate(-ink.head[0],-ink.head[1])
   joint(g,[266,461],beak,266,461,.363*(1-open))
   g.restore()
  }
  joint(g,ink.head,ink.shape,tip[0],tip[1],angle)
  if(lift>.06){
   // Несколько дальних перьев становятся видны под приподнятым крылом.
   g.save();g.globalAlpha=smooth((lift-.06)/.3);g.translate(...ink.wing);g.rotate(-lift*.18)
   g.beginPath()
   if(!bird)g.moveTo(15,35),g.quadraticCurveTo(119,28,139,92),g.lineTo(68,58)
   else g.moveTo(42,8),g.quadraticCurveTo(112,-59,132,-20),g.lineTo(83,-15)
   g.fillStyle='#594634';g.fill();g.restore()
  }
  joint(g,ink.wing,ink.cover,...ink.wing,-lift*(bird?.27:.38))
  g.restore()
 }
 return {clear,draw,toes}
}

// Развилка, конец веточки, запас вокруг хвои. Координаты на нижнем листе.
function qingPines(){
 const parts=[]
 function fit(still,ox,oy,k){
  parts.length=0
  function sprig(x,y,u,v,r,left=ox,s=k){
   const px=left+x*s,py=oy+y*k,dx=(u-x)*s,dy=(v-y)*k
   const len=hypot(dx,dy),cx=px+dx*.53,cy=py+dy*.53
   const a=len*.74,b=r*k
   const w=Math.ceil(hypot(a*dx,b*dy)/len)+1,h=Math.ceil(hypot(a*dy,b*dx)/len)+1
   const l=Math.floor(cx)-w,t=Math.floor(cy)-h
   if(l>=still.width||t>=still.height||l+2*w<=0||t+2*h<=0)return
   // Берём фрагмент уже подогнанного кадра один раз. Под хвоей он
   // целиком перекрывает старый рисунок, по краям сходит на нет.
   const leaf=document.createElement('canvas')
   leaf.width=w*2;leaf.height=h*2
   const c=leaf.getContext('2d')
   c.drawImage(still,-l,-t)
   c.translate(cx-l,cy-t);c.rotate(Math.atan2(dy,dx));c.scale(a,b)
   const wash=c.createRadialGradient(0,0,.76,0,0,1)
   wash.addColorStop(0,'black');wash.addColorStop(1,'transparent')
   c.globalCompositeOperation='destination-in';c.fillStyle=wash
   c.fillRect(-2,-2,4,4)
   parts.push({leaf,px,py,x:l-px,y:t-py,phase:u*.015+v*.008,bend:min(.027,1.75*k/len)})
  }
  sprig(792,35,733,60,24)
  sprig(695,151,605,185,24)
  sprig(739,157,814,185,22)
  sprig(581,223,496,285,28)
  sprig(572,258,529,325,19)
  sprig(889,376,853,410,13)
  sprig(1166,53,1091,96,23)
  sprig(881,443,821,456,18)
  // На широком экране справа продолжение пейзажа с другой части листа.
  const edge=ox+1254*k
  if(edge<still.width-1){
   const unit=1254*k/480,s=(still.width-edge+53*unit)/(161*1254/480)
   const left=edge-53*unit-15*1254/480*s
   sprig(381,303,290,351,26,left,s)
   sprig(411,345,333,398,21,left,s)
  }else{
   sprig(381,303,290,351,26)
   sprig(411,345,333,398,21)
  }
 }
 function draw(g,t){
  const breeze=(.77+.23*sin(t*.71))*smooth(t)
  for(const p of parts){
   const u=t*1.48-p.phase
   const angle=p.bend*breeze*(sin(u)+.27*sin(u*1.84+.4))
   g.save();g.translate(p.px,p.py);g.rotate(angle)
   g.drawImage(p.leaf,p.x,p.y);g.restore()
  }
 }
 return {fit,draw}
}

// Взлёт, дальний поворот и заход на уступ. Точки заданы в долях
// свободного пространства от груди птицы до края рисунка.
const landing=7.65
const hips=[[594,300],[406,386]]
const track=[
 [0,0,0,1],[.32,.006,-.022,1],[.69,-.077,.113,1],[1.55,-.49,.47,.86],
 [2.83,-1,.86,.625],[3.58,-.773,1,.49],[4.58,-.23,.86,.475],
 [5.82,.226,.59,.69],[6.42,.177,.366,.856],[7.09,.049,.119,.97],
 [7.39,0,0,1],[7.49,0,-.018,1],[landing,0,0,1]
]
function pathAt(t,axis){
 const j=track.findIndex(a=>a[0]>t)
 if(j<1)return track.at(-1)[axis]
 const a=track[j-1],b=track[j],dt=b[0]-a[0],u=(t-a[0])/dt
 function slope(i){
  if(i<1||i>=track.length-1)return 0
  const p=track[i-1],q=track[i],r=track[i+1]
  if((r[axis]-q[axis])*(q[axis]-p[axis])<=0)return 0
  return (r[axis]-p[axis])/(r[0]-p[0])
 }
 return mix(a[axis],b[axis],smooth(u))+dt*u*(1-u)*((1-u)*slope(j-1)-u*slope(j))
}
function soar(t,i,geo){
 const [x,y]=hips[i],s=geo.s
 // Высота и размах вписываются в кадр, даже когда шторка поднята.
 const span=min(1180,(geo.x+x*s-geo.left)/s-232)
 const ceiling=max(245,min((geo.y+y*s-geo.top)/s-156,1000))
 // Когда статья свёрнута, даже над местом посадки иногда не хватает
 // места для вытянутых ног. Заканчиваем разворот левее самого уступа.
 const clearance=(geo.right-geo.x)/s-x-245
 const width=clamp(clearance/max(1,span*.226))
 const f=pathAt(t,1),h=pathAt(t,2),z=pathAt(t,3)
 const stretch=pulse(t,.12,.87,6.65,7.53)
 const wing=pulse(t,.09,.58,7.04,7.64)
 // При наборе высоты два быстрых взмаха, на дальней дуге планирование.
 const beat=t*7.75+1.12*sin(t*1.6)+.27*i
 const flap=1-.91*pulse(t,1.48,2.38,3.55,4.52)-.76*pulse(t,4.35,4.87,5.48,6.12)
 const yaw=Math.PI*(smooth((t-2.37)/.95)-smooth((t-5.22)/1.07))
 // При встрече у храма ближний журавль проходит ниже. На обратном
 // пути ему нужен более тесный вираж к своему краю уступа.
 const dx=f*span*(f<0?1:width*(i?.18:1))+min(0,clearance)*pulse(t,3.8,5.1,6.52,7.39)
 const dy=-h*ceiling*(i?.84-.13*pulse(t,1.3,2.7,3.8,5.1):1)
 return {t,x:x+dx,y:y+dy+stretch*flap*10*cos(beat+.35),z,stretch,wing,beat,flap,
  yaw,face:cos(yaw),tilt:stretch*((i?.35:-.5)+.1*cos(beat-.35)*flap+.17*pulse(t,.17,.76,1,1.56)-.11*pulse(t,5.5,6.6,6.84,7.35))}
}
// Выступы маховых на конце крыла раскрываются веером. Конец крыла
// переходит на обратный ход чуть позже локтевого сгиба.
function pinion(g,a,side){
 const {wing,beat,flap,yaw,face}=a
 if(wing<.01)return
 const front=side*face>=0
 const swing=flap*cos(beat-3.13)+(1-flap)*.14
 const tip=flap*cos(beat-3.93)+(1-flap)*.18
 const bank=sin(yaw)*side
 const elbow=[(24*face+side*(sin(yaw)-.28*face)*83)*wing,
  (-18-(swing*67+bank*18)*wing)+side*11]
 const wrist=[elbow[0]+(-39*face+side*(sin(yaw)-.48*face)*75)*wing,
  elbow[1]-(swing*58+tip*24+bank*13)*wing+side*7]
 // В верхней точке кисть опережает локоть, на обратном взмахе складывается.
 const fx=wrist[0]+(16*face+side*(sin(yaw)-.61*face)*82)*wing
 const fy=wrist[1]-(tip*104+bank*24)*wing+side*8
 const [x,y]=elbow,[u,v]=wrist
 const spread=face*(front?1:.86)+sin(yaw)*.25
 const ink=front?'#524131':'#726047'
 g.save();g.translate(-25*face,-14)
 g.globalAlpha=smooth(wing/.39)
 g.lineJoin='round';g.lineCap='round'
 // Венчик чёрных первостепенных перьев.
 for(let j=8;j>=0;j--){
  const w=j/8
  const xx=fx+(w*131-8)*spread*wing
  const yy=fy+(12+46*w*w)*(tip+.17)*wing
  const n=u+(w*61-4)*spread*wing,m=v+12*w
  g.beginPath();g.moveTo(n-8,m+5)
  g.quadraticCurveTo(mix(n,xx,.6)-6,mix(m,yy,.6)-5,xx,yy)
  g.quadraticCurveTo(mix(n,xx,.69)+13,mix(m,yy,.69),n+12,m+5)
  g.closePath()
  g.fillStyle=j%3===0?'#544538':j%3===1?'#514133':'#403732'
  g.fill();g.strokeStyle='#493726bf';g.lineWidth=1.7;g.stroke()
 }
 // Кроющие перья перекрываются от локтя к кисти.
 const wash=g.createLinearGradient(0,-16,fx||1,fy||1)
 wash.addColorStop(0,front?'#f8d7a8':'#d5af83')
 wash.addColorStop(.59,front?'#f4ce98':'#e6bf8c')
 wash.addColorStop(1,front?'#ce9e6d':'#bb8d63')
 g.fillStyle=wash;g.strokeStyle=ink;g.lineWidth=3.3
 g.beginPath();g.moveTo(-26*face,5)
 g.quadraticCurveTo(x-15*face,y-8,u,v)
 g.lineTo(mix(u,fx,.28),mix(v,fy,.28))
 for(let i=0;i<8;i++){
  const p=i/8,w=(i+1)/8
  g.quadraticCurveTo(mix(u,fx,.37)+90*w*spread,mix(v,fy,.37)+10*p,
   mix(u,fx,.28)+90*w*spread,mix(v,fy,.28)+10*w)
 }
 g.quadraticCurveTo(x+112*spread,y+17,62*face,19)
 g.quadraticCurveTo(6*face,49,-26*face,5);g.fill();g.stroke()
 for(let j=1;j<=6;j++){
  const n=j/7
  g.beginPath();g.moveTo(20*n*face,6)
  g.quadraticCurveTo(x+87*n*spread,y+4,u+81*n*spread,v+8*n)
  g.strokeStyle=j%2?'#96683959':'#fff2bf88';g.lineWidth=j%2?2:4;g.stroke()
 }
 g.restore()
}
// За птицей в полёте тянутся обе ноги. Перед касанием камня
// раскрываются пальцы, затем цевка сгибается под тяжестью тела.
function flightFeet(g,a,i){
 const [cx,cy]=hips[i]
 const limbs=i?[[395,416,414,455,387,543],[411,411,436,448,424,537]]:
  [[581,337,597,397,584,485],[603,341,619,393,616,493]]
 const {face,t}=a
 g.save();g.lineCap='round'
 for(let j=0;j<2;j++){
  const [hx,hy,kx,ky,ax,ay]=limbs[j],lag=j*.085
  const lift=pulse(t,.3+lag,1.25+lag,6.35-lag,7.39-lag)
  const dx=hx-cx,dy=hy-cy
  const x=(dx*cos(a.tilt)-dy*sin(a.tilt))*face,y=dy*cos(a.tilt)+dx*sin(a.tilt)
  const bend=lift*1.56
  const kneeX=x+face*((kx-hx)*cos(bend)+(ky-hy)*sin(bend))
  const kneeY=y+(ky-hy)*cos(bend)-(kx-hx)*sin(bend)+lift*7*j
  const footX=kneeX+face*((ax-kx)*cos(bend)+(ay-ky)*sin(bend))
  const footY=kneeY+(ay-ky)*cos(bend)-(ax-kx)*sin(bend)-lift*22+lift*j*5
  g.strokeStyle=j?'#4b382bed':'#685138';g.lineWidth=j?6:5
  g.beginPath();g.moveTo(x,y);g.lineTo(kneeX,kneeY);g.lineTo(footX,footY);g.stroke()
  g.lineWidth=4
  for(let f=0;f<3;f++){
   g.beginPath();g.moveTo(footX,footY)
   g.lineTo(footX+face*mix(-32+f*10,26+f*2,lift),footY+mix(6+f*5,2+f*2,lift));g.stroke()
  }
 }
 g.restore()
}
function fly(g,pair,i,P,angle,lift,open,a){
 const {stretch,face,x,y,tilt,z,wing,t}=a
 const [cx,cy]=hips[i]
 const tx=P[0][0],ty=P[0][1]
 const pitch=-tilt-.04
 const neck=P.map(([px,py,r],j)=>{
  const d=j/6
  return [mix(px,tx-d*159*cos(pitch),stretch),mix(py,ty-d*159*sin(pitch)-20*sin(d*Math.PI),stretch),r]
 })
 const ground=smooth((t-.1)/.24)*smooth((landing-t)/.24)
 g.save();g.globalAlpha=1-ground;pair.toes(g,i);g.restore()
 g.save();g.translate(x,y);g.scale(z,z)
 const near=face>0?1:-1
 pinion(g,a,-near)
 if(ground>0){g.save();g.globalAlpha=ground;flightFeet(g,a,i);g.restore()}
 // При развороте видим спину или грудь в торец. Ширина корпуса
 // сохраняется, даже когда шея и ноги направлены вдоль взгляда.
 if(Math.abs(face)<.65){
  g.save();g.globalAlpha=smooth(1-Math.abs(face)/.65)
  g.beginPath();g.ellipse(0,-8,45,51,0,0,2*Math.PI)
  g.fillStyle='#edc998';g.fill();g.lineWidth=3.5;g.strokeStyle='#594634';g.stroke()
  g.beginPath();g.ellipse(6,-2,37,42,-.22,0,2*Math.PI)
  g.fillStyle='#c9976166';g.fill()
  g.restore()
 }
 g.save();g.scale(face,1);g.rotate(tilt);g.translate(-cx,-cy)
 pair.draw(g,i,neck,mix(angle,(i?.87:0)-tilt,stretch),lift*(1-wing),open*(1-stretch))
 g.restore()
 pinion(g,a,near)
 g.restore()
}

// Координаты позвонков от плеча до основания клюва. Третья координата — полуширина.
// Вытягивая шею, журавль постепенно расправляет второй изгиб.
const high=[
 [[533,264,16],[514,239,12],[509,211,9.7],[517,189,8],[525,165,7.9],[522,148,8.5],[511,139,9]],
 [[533,264,16],[506,241,12],[493,221,10],[485,201,8.5],[472,184,8],[455,179,8],[440,180,9]],
 [[533,264,16],[505,257,12],[484,249,10],[460,236,8.4],[438,235,8.2],[420,243,8.3],[407,251,9]]
]
const low=[
 [[345,411,15],[341,440,11.3],[324,460,9.4],[308,462,8],[299,448,7.8],[294,438,8.5],[285,440,9]],
 [[345,411,15],[330,442,11],[310,465,9],[296,478,8],[284,479,8],[274,477,8],[264,477,9]],
 [[345,411,15],[331,427,11.5],[308,438,10],[288,429,8.7],[279,405,8.2],[271,395,8.1],[258,394,9]],
 [[345,411,15],[323,411,11.7],[301,396,9.7],[296,374,8.4],[297,354,8.1],[291,338,8.1],[277,333,9]]
]
function pose(points,level){
 const p=clamp(level,0,points.length-1)
 const i=min(points.length-2,Math.floor(p))
 return points[i].map((row,j)=>row.map((v,k)=>mix(v,points[i+1][j][k],p-i)))
}
const pulse=(t,a,b,c,d)=>smooth((t-a)/(b-a))*smooth((d-t)/(d-c))
window.mountQingcheng=function(box,art,reduce,repaint){
 const pair=feathers(art),ui=document.createElement('div')
 ui.className='qing-scene'
 ui.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2'
 document.body.append(ui)
 const controls=new AbortController(),signal=controls.signal
 const old=box.style.pointerEvents
 box.style.pointerEvents='auto'
 const motion=[null,null]
 const pine=qingPines()
 let stage
 let geo,origin,now=0,start=null,over=null,watch=[0,0],at=[-100,-100],last=-100,timer,look=[0,0],poses=[]
 const mobile=()=>document.body.hasAttribute('data-sheet')
 const birds=['Стоящий журавль','Журавль у камней'].map((name,i)=>{
  const b=document.createElement('button')
  b.type='button';b.dataset.act=i?'near':'far'
  b.style.cssText='position:fixed;display:block;padding:0;margin:0;border:none;background:none;box-shadow:none;outline-offset:1px;outline-color:#913127;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent;touch-action:none'
  b.setAttribute('aria-label',name)
  b.setAttribute('aria-description','По нажатию журавли сделают круг и вернутся на скалу.')
  ui.append(b);b.onclick=()=>greet(i)
  return b
 })
 function frame(w,h,dpr,compact){
  if(!compact)return null
  const S=max(w/1254,h/621),sw=w/S
  const sx=clamp(max(1254*.74-sw*.48,1145+9*dpr/S-sw),0,1254-sw)
  if(w/h>=1254/621)return {sw,sx,sy:max(3,476-(h-28*dpr)/S)}
  const r=box.getBoundingClientRect(),map=document.querySelector('#view').getBoundingClientRect()
  const above=(map.top-r.top-11)*dpr
  return {sw,sx,sy:clamp(476-above/S,3,121)}
 }
 function fit(ox,oy,unit,dpr,ctx){
  const k=unit*480/1254
  const x=ox+960*k,y=oy+335*k
  ctx.save();ctx.translate(x,y);ctx.scale(k/4,k/4);pair.clear(ctx);ctx.restore()
  pine.fit(ctx.canvas,ox,oy,k)
  const r=box.getBoundingClientRect(),scale=k/(4*dpr)
  origin={x,y,k:k/4}
  geo={x:r.left+x/dpr,y:r.top+y/dpr,s:scale}
  stage={...geo,left:compactLeft(),right:r.right-8,top:r.top+min(78,r.height*.19)}
  function compactLeft(){return mobile()?r.left:document.querySelector('#panel')?.getBoundingClientRect().right||r.left}
  const split=geo.x+497*scale
  for(const [i,b] of birds.entries()){
   const w=max(44,(i?291:254)*scale),h=max(44,(i?208:373)*scale)
   const left=split+(i?-w:0)
   const top=geo.y+(i?427:307)*scale-h/2
   Object.assign(b.style,{left:left+'px',top:top+'px',width:w+'px',height:h+'px',pointerEvents:mobile()?'none':'auto'})
   b.hidden=r.height<105||top<r.top-10||top+h>r.bottom+10
   b.style.display=b.hidden?'none':'block'
  }
  over=null;start=null
 }
 function local(e){return [(e.clientX-geo.x)/geo.s,(e.clientY-geo.y)/geo.s]}
 function nearest(p){
  // Клюв при поклоне выходит за рамку неподвижного корпуса.
  const head=i=>poses[i]?hypot(p[0]-poses[i].x,p[1]-poses[i].y)*1.3:Infinity
  const a=min(head(0),hypot(p[0]-586,(p[1]-287)*.71))
  const b=min(head(1),hypot((p[0]-377)*.83,p[1]-422))
  return a<b?[0,a]:[1,b]
 }
 function greet(i){
  if(!geo||birds[i].hidden)return
  if(!reduce.matches&&now-last<landing+.62)return
  last=now;at[i]=now;at[1-i]=now+.62
  first=i;over=null
  if(reduce.matches){
   repaint();clearTimeout(timer)
   timer=setTimeout(()=>{at=[-100,-100];repaint()},1450)
  }
 }
 let first=0
 function move(e){
  if(!geo||!e.isPrimary||reduce.matches)return
  const p=local(e)
  over={p,t:now}
 }
 // На телефоне прозрачная кнопка не забирает горизонтальный свайп атласа.
 box.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||!geo||e.button!==0)return
  const [i,d]=nearest(local(e))
  if(d<max(149,26/geo.s))start={x:e.clientX,y:e.clientY,id:e.pointerId,i}
 },{signal})
 box.addEventListener('pointerup',e=>{
  if(!start||start.id!==e.pointerId)return
  const {x,y,i}=start;start=null
  if(hypot(x-e.clientX,y-e.clientY)<12)greet(i)
 },{signal})
 box.addEventListener('pointercancel',()=>{start=null;over=null},{signal})
 for(const node of [box,...birds])node.addEventListener('pointermove',move,{signal})
 function draw(g,t){
  if(!geo)return
  const dt=clamp(t-now,0,.1)
  now=t
  const still=reduce.matches
  const clock=still?0:t
  const {s}=geo
  if(!still)pine.draw(g,t)
  g.save();g.translate(origin.x,origin.y);g.scale(origin.k,origin.k)
  for(const i of [0,1]){
   const u=still?at[i]>-50?1.15:50:t-at[i]
   const answer=pulse(u,0,i?.62:.87,i?1.68:1.55,3.05)
   const touch=answer*(i===first?1:.72)
   const rustle=pulse(u,.16,.71,.83,1.63)*(i===first?.89:.36)*(1+.095*sin(u*19))
   const idle=clamp((t-last-3.1)/2)*(still?0:1)
   let weight=0,aim=0
   if(over&&!still){
    const p=over.p,d=hypot(p[0]-(i?375:590),p[1]-(i?418:261))
    weight=smooth((max(475,116/s)-d)/263)*smooth((over.t+2.55-t)/1.44)
    aim=clamp((p[1]-(i?403:174))/239,-1,1)
   }
   watch[i]=still?0:mix(watch[i],weight,1-Math.exp(-dt*3.1))
   look[i]=still?0:mix(look[i],aim*weight,1-Math.exp(-dt*4.3))
   const f=clock+(i?1.17:0)
   let P,angle,wing,open=0
   if(!i){
    const scan=pulse(f%13.7,1.3,3.1,4.0,6.35)+.41*pulse(f%13.7,9.28,10.08,10.46,11.52)
    const lean=max(.82*scan*idle,watch[i]*(.88+.67*look[i]),1.92*touch)
    P=pose(high,lean)
    angle=-.31*lean-.21*look[i]-.10*sin(f*1.72)-.14*pulse(f%8.5,4.32,4.6,4.97,5.43)
    wing=.42*pulse(f%17.3,7.21,7.85,8.15,9.04)
   }else{
    const peck=pulse(f%8.8,.12,1.03,1.17,1.81)+.91*pulse(f%8.8,1.95,2.4,2.53,3.47)
    const up=max(.68*pulse(f%14.4,5.05,6.88,8.42,10.2)*idle,.86*watch[i],touch)
    const bend=peck*idle*(1-smooth(up*4))
    P=pose(low,bend)
    if(up>0){
     const raised=pose(low,2+smooth((up-.45)/.55)),u=smooth(up/.52)
     P=P.map((a,j)=>a.map((v,k)=>mix(v,raised[j][k],u)))
    }
    open=smooth((bend-.39)/.53)
    angle=1.03*up-.27*bend-.22*look[i]+.073*sin(f*2.7)
    wing=.57*pulse(f%16,10.2,10.85,11.12,12.28)
   }
   // Чуть заметные поправки равновесия живут в верхней части шеи.
   for(let j=1;j<P.length;j++){
    const a=j/6
    P[j][0]+=a*4.8*sin(f*1.31)
    P[j][1]+=a*3.6*sin(f*1.72)
   }
   let lift=still?0:max(rustle,wing*idle,.034+.032*sin(f*2.5))
   // Если коснулись в середине поклона, продолжить с текущей позы.
   const prev=motion[i]
   if(!still&&prev){
    const u=1-Math.exp(-dt*9)
    P=P.map((row,j)=>row.map((v,k)=>mix(prev.P[j][k],v,u)))
    angle=mix(prev.angle,angle,u)
    open=mix(prev.open,open,u)
    lift=mix(prev.lift,lift,u)
   }
   motion[i]={P,angle,lift,open}
   const flying=!still&&u>=0&&u<landing
   const flight=flying?soar(u,i,stage):null
   if(flying)fly(g,pair,i,P,angle,lift,open,flight)
   else{
    pair.toes(g,i)
    pair.draw(g,i,P,angle,lift,open)
   }
   if(!!poses[i]?.flight!==flying){
    birds[i].style.pointerEvents=flying||mobile()?'none':'auto'
    birds[i].setAttribute('aria-disabled',String(flying))
   }
   poses[i]={flight,x:P[6][0],y:P[6][1],angle,lift,open,attention:watch[i],answer}
  }
  g.restore()
 }
 const state=()=>({poses,at,last,now,geo})
 if(new URLSearchParams(location.search).has('qingQA'))window.qingState=state
 return {frame,fit,draw,dispose(){
  controls.abort();clearTimeout(timer);box.style.pointerEvents=old
  if(window.qingState===state)delete window.qingState
  ui.remove()
 }}
}

})()