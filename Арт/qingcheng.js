;(()=>{
const banks=[[[104,467,547,193,146,77,137,140,100],[119,460,548,188,146,78,144,139,95],[128,433,553,172,147,89,149,137,91],[150,430,555,179,152,89,153,144,96],[164,492,550,161,135,83,162,145,94],[186,480,545,165,139,85,175,148,89],[211,479,541,170,146,84,177,151,92],[227,480,539,170,148,89,175,146,88],[234,476,544,167,147,86,179,147,91],[249,479,482,167,145,87,170,148,91],[267,480,489,169,148,87,175,148,87]],[[412,257,310,193,151,90,202,153,83],[421,251,318,198,155,92,206,159,88],[439,238,317,201,161,98,209,161,97],[448,230,318,205,163,101,183,148,96],[458,221,367,213,168,106,214,164,96],[476,219,367,219,173,106,223,172,105],[493,214,318,219,171,103,221,169,103],[510,214,290,220,174,103,217,171,104],[530,214,283,227,180,109,220,172,101]],[[298,710,730,193,156,90,181,151,92],[344,730,755,192,156,93,205,157,91],[378,716,748,215,166,95,214,160,91],[398,699,736,218,162,94,196,158,100]],[[310,508,538,162,154,104,159,136,85],[350,527,553,185,156,90,166,145,85],[395,502,549,193,158,94,212,169,101]]]
// Координаты внутри окна рисунка (960,962)–(1185,1147) с шагом в четверть пикселя.
// У неподвижного слоя остаются пальцы, ноги и корпус. Двигаются шея, голова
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
  'M460 322L481 322Q516 326 526 389L490 390L468 384L433 394L433 353Z'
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
   const [dx,dy]=[[90,-54],[-96,-78],[121,-29],[300,-34]][idx]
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
     p.globalAlpha=idx===0?.55*smooth((y-105)/85):.64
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
 function draw(g,bird,P,angle,lift,open){
  const ink=points[bird],tip=P.at(-1)
  g.save();g.lineJoin='round'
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
 return {clear,draw}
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
 let geo,origin,now=0,start=null,over=null,watch=[0,0],at=[-100,-100],last=-100,timer,look=[0,0],poses=[]
 const mobile=()=>document.body.hasAttribute('data-sheet')
 const birds=['Стоящий журавль','Журавль у камней'].map((name,i)=>{
  const b=document.createElement('button')
  b.type='button';b.dataset.act=i?'near':'far'
  b.style.cssText='position:fixed;display:block;padding:0;margin:0;border:none;background:none;box-shadow:none;outline-offset:1px;outline-color:#913127;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent;touch-action:none'
  b.setAttribute('aria-label',name)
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
  const r=box.getBoundingClientRect(),scale=k/(4*dpr)
  origin={x,y,k:k/4}
  geo={x:r.left+x/dpr,y:r.top+y/dpr,s:scale}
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
  if(!reduce.matches&&now-last<.45)return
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
   pair.draw(g,i,P,angle,lift,open)
   poses[i]={x:P[6][0],y:P[6][1],angle,lift,open,attention:watch[i],answer}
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