;(()=>{
const clamp=(v,min=0,max=1)=>Math.min(max,Math.max(min,v))
function ease(v){v=clamp(v);return v*v*(3-2*v)}
function surface(w,h){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 return c.getContext('2d')
}

// Координаты верхней картины water.webp. Края пара обведены по цвету бумаги.
// За ним продолжаются тот же зелёный склон и вертикальные штрихи соседнего обрыва.
function slope(art){
 const g=surface(304,192)
 g.translate(-790,-370)
 g.drawImage(art,758,414,64,88,803,379,128,153)
 const right=surface(304,192)
 right.translate(-790,-370)
 right.drawImage(art,954,361,78,94,866,373,184,158)
 right.globalCompositeOperation='destination-in'
 const seam=right.createLinearGradient(869,455,922,465)
 seam.addColorStop(0,'transparent');seam.addColorStop(1,'black')
 right.fillStyle=seam;right.fillRect(790,370,304,192)
 g.drawImage(right.canvas,790,370)
 const top=surface(302,189)
 top.translate(-790,-370)
 top.drawImage(art,792,378,102,31,788,370,191,83)
 top.globalCompositeOperation='destination-in'
 const edge=top.createLinearGradient(884,397,906,446)
 edge.addColorStop(0,'black');edge.addColorStop(1,'transparent')
 top.fillStyle=edge;top.fillRect(790,370,302,189)
 g.drawImage(top.canvas,790,370)
 // Стык у самой воды закрыт дальними камнями. Не трогаем крыши, деревья и кромку купален.
 g.drawImage(art,877,513,31,35,811,513,63,35)
 g.drawImage(art,872,518,45,36,916,518,49,36)
 const steam=new Path2D(
 'M831 548 Q824 543 830 531 Q819 502 826 512 Q810 495 843 484 Q842 477 857 472 Q834 456 869 430 Q874 407 892 410 Q897 397 919 396 Q927 379 947 387 L953 397 L945 421 Q976 433 946 448 L937 449 Q934 470 908 467 Q905 480 886 480 Q893 499 874 507 Q884 520 860 529 L852 548 H847 L848 525 Q860 520 849 507 L844 511 Q850 525 839 535 L834 548Z '+
 'M927 555 Q920 545 925 534 Q916 522 939 511 Q916 494 938 486 Q935 476 962 470 Q981 451 997 456 Q1018 445 1041 462 Q1040 474 1015 478 Q1002 490 976 490 Q983 499 960 512 Q958 535 936 536 L931 555Z')
 // Мягкая граница, одинаковая в Safari и Chromium без canvas.filter.
 const mask=surface(304,192)
 mask.translate(-790,-370);mask.lineJoin='round'
 for(const [w,a] of [[14,.12],[9,.28],[6,.48],[3,.7]]){
  mask.globalAlpha=a;mask.lineWidth=w;mask.stroke(steam)
 }
 mask.globalAlpha=.98;mask.fill(steam)
 g.globalCompositeOperation='destination-in';g.drawImage(mask.canvas,790,370)
 return g.canvas
}

// Неровная кромка влажного мазка. Сначала рассчитываем прозрачность на чистом
// холсте, затем переносим на него фактуру из светлой середины нарисованного пара.
function clouds(art){
 let seed=7834
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const grid=Float32Array.from({length:16384},()=>random()-.5)
 function noise(x,y){
  const u=Math.floor(x),v=Math.floor(y),a=ease(x-u),b=ease(y-v)
  const at=(i,j)=>grid[(i&127)+128*(j&127)]
  return (1-b)*((1-a)*at(u,v)+a*at(u+1,v))+b*((1-a)*at(u,v+1)+a*at(u+1,v+1))
 }
 const w=148,h=96
 function brush(i){
  const g=surface(w,h),img=g.createImageData(w,h)
  const soft=i>2
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=2*x/w-1,v=2*y/h-1,X=x/33+17*i,Y=y/23
   const n=noise(X,Y)+.51*noise(2*X,2*Y)+.26*noise(4*X,4*Y)+.14*noise(8*X,8*Y)
   const d=Math.hypot(u,v+.115*Math.sin(5*u+i))+.31*n
   const a=soft?ease((1.01-d)*1.23)*(.71+n*.4):ease((.88-d)*3.9)*(.84+n*.22)
   img.data[(y*w+x)*4+3]=255*clamp(a)*ease((1-Math.max(Math.abs(u),Math.abs(v)))*7)
  }
  g.putImageData(img,0,0)
  g.globalCompositeOperation='source-in';g.drawImage(art,876,433,50,22,0,0,w,h)
  g.globalCompositeOperation='source-atop'
  g.fillStyle=soft?'#bcc0ac65':'#f0ce8b24';g.fillRect(0,0,w,h)
  return g.canvas
 }
 return Array.from({length:6},(_,i)=>brush(i))
}

// Ближние гряды перекрывают течение с ледника. При спуске по долине облака
// сначала уходят за лес, а ниже подхватывают тёплый воздух над купальнями.
const pass=new Path2D('M360 0 H1254 V170 L1162 196 1114 226 1082 279 1025 285 975 307 928 314 885 342 824 363 794 391 750 419 706 448 655 435 590 412 480 411 360 425Z')
const spur=new Path2D('M360 0 H1254 V372 L1164 404 1098 418 1030 473 985 499 955 520 931 563 850 582 807 571 781 531 730 496 709 462 652 448 577 427 499 451 411 501 360 511Z')
function dab(g,brush,x,y,w,h,angle,alpha){
 if(alpha<.006||w<1||h<1)return
 g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha=clamp(alpha)
 g.drawImage(brush,-w/2,-h/2,w,h);g.restore()
}

// Все координаты в пикселях листа 960 × 590. Свет и мазки проходят
// через ту же маску, что и город. Рисунок под ними остаётся неподвижен.
function cityDetails(g){
 const bridge=[[344,388],[397,380],[451,375],[510,378],[567,386],[589,393]]
 const stalls=[[511,481],[552,476],[561,477],[614,458],[656,393],[677,393],[690,396]]
 const shops=[[152,346],[161,344],[169,343],[177,341],[186,340],[193,338],[203,309],[211,309],[219,308],[226,307],[248,298],[256,298],[264,298],[273,298],[282,295]]
 const blossom=[[443,120],[470,127],[513,90],[566,136],[601,132],[627,106]]
 const grove=[[803,277],[780,291],[829,308],[859,319]]
 // Одна мягкая точка туши для рассеянного света и одна для пара.
 function dabLight(color){
  const brush=surface(48,48),wash=brush.createRadialGradient(24,24,0,24,24,24)
  for(const [at,a] of [[0,1],[.3,.68],[.73,.11],[1,0]])wash.addColorStop(at,'rgba('+color+','+a+')')
  brush.fillStyle=wash;brush.fillRect(0,0,48,48)
  return brush.canvas
 }
 const white=dabLight('255,253,240'),warm=dabLight('255,139,71'),cool=dabLight('194,224,222')
 function glow(brush,x,y,r,alpha){
  g.globalAlpha=alpha
  g.drawImage(brush,x-r,y-r,r*2,r*2)
 }
 function lights(row,time){
  for(let i=0;i<row.length;i++){
   const [x,y]=row[i],u=.5+.5*Math.cos(time*1.94-i*.69)
   const f=u*u*(.93+.07*Math.sin(time*7.6+i))
   // Фонарик тускнеет до красной бумаги, затем сквозь неё видно пламя.
   g.globalAlpha=.72-.56*f
   g.fillStyle='#be4023'
   g.beginPath();g.ellipse(x,y,3.8,4.7,0,0,Math.PI*2);g.fill()
   glow(warm,x,y,17,.67*f)
   glow(white,x,y,5,.95*f)
  }
 }
 function petals(t,trees){
  for(let i=0;i<trees.length*2;i++){
   const [x,y]=trees[i%trees.length],u=(t*(.22+.023*(i%4))+i*.381)%1
   const drift=u*7+i*4
   g.globalAlpha=.92*ease(u*8)*ease((1-u)*3)
   g.fillStyle=i%3?'#fff5de':'#cd5049'
   g.beginPath()
   g.ellipse(x-51*u+10*Math.sin(drift),y+67*u*u+20*u+4*Math.sin(drift*2),
    3.8,.46+1.6*Math.abs(Math.cos(drift*1.6)),.68*Math.sin(drift)+i,0,Math.PI*2)
   g.fill()
  }
 }
 function fish(t){
  // Несколько разных по размеру пузырьков с бликом у верхней кромки.
  for(let i=0;i<3;i++){
   const u=(t/3.3+i*.19)%1,x=358-36*u-6*Math.sin(7*u+i*.3),y=321-63*u*u-6*u
   const r=(i===1?6.2:3.9)*(.47+u),f=ease(u*8)*ease((1-u)*3.1)
   g.globalAlpha=f*.65;g.lineWidth=.85;g.strokeStyle='#664038'
   g.beginPath();g.arc(x,y,r,.5,2.7);g.stroke()
   g.globalAlpha=f;g.lineWidth=1.35;g.strokeStyle='#fffbea'
   g.beginPath();g.arc(x,y,r,3.3,5.9);g.stroke()
   glow(white,x-r*.4,y-r*.68,2.2,f)
  }
  // Косая полоса света бежит по чешуе под седлом.
  const gleam=(t*.32%1)*202+365
  for(let i=0;i<15;i++){
   const x=411+8*i,y=i<6?313+i*1.6:331-1.6*Math.max(0,i-10)
   const v=ease(1-Math.abs(gleam-x)/32)
   if(!v)continue
   glow(white,x,y,10,v*.35)
   g.strokeStyle='#ffedb9';g.globalAlpha=v*.87;g.lineWidth=1.38
   g.beginPath();g.arc(x-4,y,5,-.87,.91);g.stroke()
  }
 }
 function fox(t){
  // Выдох собирается у носа, огибает фонарь и растворяется выше лавки.
  for(let i=0;i<15;i++){
   const u=(t/3.15+1-i*.023)%1
   const x=638-52*u+u*9*Math.sin(10*u+t*1.4)
   const y=478-37*u*u-14*u+6*u*Math.sin(12*u-t*1.6)
   const f=ease(u*10)*ease((1-u)*1.6)
   glow(white,x,y,3.8+u*16,.14*f)
   glow(cool,x+u*8,y+u*7,4+u*21,.078*f)
  }
  // Шёлковые кончики у двух верхних хвостов колышутся на сквозняке.
  for(let i=0;i<2;i++){
   const x=i?778:797,y=i?438:465
   const a=Math.sin(t*2.7+i),b=Math.sin(t*2.7+i-1.6)
   g.fillStyle='#fff9e8';g.globalAlpha=.83
   g.beginPath();g.moveTo(x-7,y-10)
   g.bezierCurveTo(x+7,y-4,x+2,y+9+a*6,x+16,y+5+a*6)
   g.quadraticCurveTo(x+23,y+2+a*5,x+31,y-6+b*10)
   g.quadraticCurveTo(x+24,y+6+a*4,x+16,y+7+a*6)
   g.bezierCurveTo(x+1,y+11+a*6,x+2,y-2,x-7,y-7)
   g.fill()
  }
  // Две пряди света стекают с хвостов. Они изгибаются вслед за
  // нарисованным мехом, в воздухе отрываются и уходят вверх по склону.
  for(let j=0;j<2;j++){
   const u=(t/3.65+j*.48)%1
   for(let i=0;i<14;i++){
    const v=u-i*.008
    if(v<=0)break
    const x=698+178*v-60*v*v+5*v*Math.sin(v*13+t)
    const y=482-(j?32:-4)*Math.sin(v*3.6)-(j?29:7)*v-83*v**5+6*Math.sin(12*v+j*3)
    const f=ease(v*5)*ease((1-v)*3)*(1-i/14)
    if(i===0)glow(cool,x,y,10,f*.94)
    glow(white,x,y,2.3,f*.82)
   }
  }
 }
 return function draw(t,weights,low,drag){
  g.save()
  g.globalCompositeOperation='source-over'
  // При ведении пальца в поле зрения может попасть соседний квартал.
  if(drag||weights[0]>.01){lights(bridge,t);fish(t)}
  if(drag||weights[1]>.01){lights(stalls,t+.8);fox(t)}
  if(drag||weights[2]>.01){
   if(drag||!low)petals(t,blossom)
   if(drag||low)petals(t,grove)
  }
  if(drag||weights[3]>.01)lights(shops,t+1.6)
  g.restore()
 }
}

// Сквозной поток между уступами. Ветер в ячейках в секунду, тушь на более
// частой сетке. Картину не читаем обратно с холста, в том числе при file://.
// Маски склона одинаковы для всех визитов. Считаем их один раз короткими
// порциями между кадрами, пока читатель листает соседние панорамы.
// Ветер и след пальца каждый раз начинаются с чистого поля.
 const ox=296,oy=-44,step=8,w=129,h=91,n=w*h
 const scale=3,W=(w-1)*scale,H=(h-1)*scale,N=W*H
 function sample(f,stride,x,y){
  const i=x|0,j=y|0,k=j*stride+i,s=x-i,t=y-j
  return (f[k]*(1-s)+f[k+1]*s)*(1-t)+(f[k+stride]*(1-s)+f[k+stride+1]*s)*t
 }
const [grain,shore,bridge,market,garden,street,edges,rose,jade,terrace]=Array.from({length:10},()=>new Float32Array(N))
function* slopeRows(){
 // Мелкая фактура вплетается в завихрения, крупные складки повторяют долину.
 let seed=407
 const knots=Float32Array.from({length:128*128},()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648-1))
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  if(!x&&y%12===0)yield
  const i=x+y*W
  const X=x+11*Math.sin(.07*y),Y=y+8*Math.sin(.046*x+1.6)+4*Math.cos(.11*x+.036*y)
  const hill=(sx,sy,s)=>sample(knots,128,X/sx+6+s,Y/sy+9+s)
  grain[i]=.69*hill(47,20,0)+.41*hill(21,9,17)+.25*hill(10,5,34)+.14*hill(4,3,7)
  const edge=ease(Math.min(x,W-1-x,y*2,(H-y-1)*2)/37)
  const water=ease((y-158)/78)
  shore[i]=edge*(1-.82*water*water)
 }
 // Четыре окна в один город. Линии проходят по уступам самой картины.
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  if(!i&&j%8===0)yield
  const k=j*W+i,x=ox+i*step/scale,y=oy+j*step/scale
  const bank=(cx,cy,dx,dy,slope=0)=>{
   const u=(x-cx)/dx,v=(y-cy-(x-cx)*slope)/dy
   return clamp(1-u*u-v*v)
  }
  // Карп и крытый мост, рынок у лисы, верхние сады, лавки под черепахой.
  bridge[k]=Math.max(bank(849,275,166,75,-.06),bank(799,326,136,42,-.07))
  market[k]=Math.max(bank(1005,388,128,73,-.17),bank(899,403,94,49,-.17))
  garden[k]=Math.max(bank(907,117,129,90,.16),bank(843,153,96,59,-.34))
  street[k]=Math.max(bank(660,235,126,91,-.32),bank(607,190,92,54,.03))
  // При повороте телефона верхний ярус оказывается под меню. Выбираем нижний сад.
  terrace[k]=Math.max(bank(1057,236,107,81,-.44),bank(1002,282,88,49,-.32))
  // Мягкий край внутри обреза. Дома проступают сквозь лес, купальни остаются на месте.
  edges[k]=ease(Math.min((x-464)/47,(1214-x)/54,(y-25)/49,(483-y)/57))
  rose[k]=bank(946,396,270,146,-.28)+.72*bank(706,235,132,110,-.49)
  jade[k]=bank(620,337,260,261,-.43)+bank(1110,237,189,153,-.26)
 }
}
const rows=slopeRows()
function prepareSlope(idle){
 const until=performance.now()+4
 do{if(rows.next().done)return}
 while(idle.timeRemaining()>1&&performance.now()<until)
 requestIdleCallback(prepareSlope)
}
if(typeof requestIdleCallback==='function')requestIdleCallback(prepareSlope)

function eddies(){
 while(!rows.next().done){}
 const field=()=>new Float32Array(n)
 const u=field(),v=field(),a=field(),b=field()
 const curl=field(),div=field(),p=field(),q=field()
 let ink=new Float32Array(N),nextInk=new Float32Array(N)
 let air=grain.slice(),nextAir=new Float32Array(N)
 const haze=surface(W,H),mist=haze.createImageData(W,H)
 const reveal=surface(W,H),alpha=reveal.createImageData(W,H)
 const windX=new Float32Array(H),windY=new Float32Array(W)
 // Импульс раскручивает края следа в разные стороны. По центру тянется
 // более прозрачная жилка. Величина зависит от пути, не от частоты событий.
 function jet(x,y,dx,dy,r,strength,twist,dye){
  x=(x-ox)/step;y=(y-oy)/step;r/=step
  const l=Math.max(1,Math.floor(x-r*2)),t=Math.max(1,Math.floor(y-r*2))
  const right=Math.min(w-2,x+r*2),bottom=Math.min(h-2,y+r*2)
  for(let j=t;j<=bottom;j++)for(let i=l;i<=right;i++){
   const X=(i-x)/r,Y=(j-y)/r,d=X*X+Y*Y,k=i+w*j
   if(d>4)continue
   const f=strength*Math.exp(-1.6*d)
   u[k]+=f*(dx-Y*twist);v[k]+=f*(dy+X*twist)
  }
  if(!dye)return
  const length=Math.max(1,Math.hypot(dx,dy))
  for(let j=t*scale;j<bottom*scale;j++)for(let i=l*scale;i<right*scale;i++){
   const X=(i/scale-x)/r,Y=(j/scale-y)/r,d=X*X+Y*Y,k=i+W*j
   if(d>3)continue
   const f=dye*Math.exp(-1.85*d)*(.92+.26*grain[k])
   // Узкая прорезь поперёк струи становится спиралью после закрутки.
   const cross=(Y*dx-X*dy)/length
   const stripe=clamp(1-4*Math.abs(cross+.13+.14*X))
   ink[k]+=f*(1.11-1.29*stripe-ink[k])
   air[k]+=f*(.4+.66*grain[k]-2.13*stripe-air[k])
  }
 }
 function velocity(dt){
  const drag=Math.exp(-.67*dt)
  for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
   const k=i+j*w,x=clamp(i-dt*u[k],0,w-1.001),y=clamp(j-dt*v[k],0,h-1.001)
   a[k]=sample(u,w,x,y)*drag;b[k]=sample(v,w,x,y)*drag
  }
  for(let k=w+1;k<n-w-1;k++)curl[k]=(b[k+1]-b[k-1]-a[k+w]+a[k-w])*.5
  for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
   const k=i+j*w
   const x=Math.abs(curl[k+1])-Math.abs(curl[k-1]),y=Math.abs(curl[k+w])-Math.abs(curl[k-w])
   const spin=dt*7.6*curl[k]/Math.sqrt(.01+x*x+y*y)
   a[k]+=spin*y;b[k]-=spin*x
  }
  // Вычитаем градиент давления, чтобы туман обтекал палец и сворачивался за ним.
  for(let k=w;k<n-w;k++)div[k]=-.5*(a[k+1]-a[k-1]+b[k+w]-b[k-w])
  p.fill(0)
  for(let pass=0;pass<6;pass++){
   const src=pass%2?q:p,dst=pass%2?p:q
   for(let j=1;j<h-1;j++)for(let k=j*w+1;k<(j+1)*w-1;k++)
    dst[k]=.25*(div[k]+src[k-1]+src[k+1]+src[k-w]+src[k+w])
  }
  for(let j=1;j<h-1;j++)for(let k=j*w+1;k<(j+1)*w-1;k++){
   u[k]=clamp(a[k]-.5*(p[k+1]-p[k-1]),-81,81)
   v[k]=clamp(b[k]-.5*(p[k+w]-p[k-w]),-81,81)
  }
 }
 function advance(t,dt){
  if(dt<=0)return
  velocity(dt)
  const decay=Math.exp(-dt*.37),mix=1-Math.exp(-dt*.23)
  for(let x=0;x<W;x++)windY[x]=.8*Math.sin(.055*x-t*.48)+.62*Math.sin(.096*x+t*.37)
  for(let y=0;y<H;y++)windX[y]=-1.32+1.5*Math.cos(y*.105+t*.43)+1.08*Math.sin(y*.049-t*.64)
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const k=x+y*W
   const X=clamp(x-dt*scale*(sample(u,w,x/scale,y/scale)+windX[y]),0,W-1.001)
   const Y=clamp(y-dt*scale*(sample(v,w,x/scale,y/scale)+windY[x]),0,H-1.001)
   nextInk[k]=sample(ink,W,X,Y)*decay
   nextAir[k]=sample(air,W,X,Y)*(1-mix)+grain[k]*mix
  }
  const old=air;air=nextAir;nextAir=old
  const dye=ink;ink=nextInk;nextInk=dye
 }

 // Рисунок неподвижен. Воздух плотнее на границе проступающего квартала,
 // а в середине разрыв достаточно долгий, чтобы прочитать мелкие фигуры.
 function paint(g,density,light,cx,cy,still,phase,weights,t,drag,low){
  const fog=mist.data,mask=alpha.data
  const [a,b,c,d]=weights,gardens=low?terrace:garden
  const tide=.36*Math.sin(t*.51),turn=.25*Math.sin(t*.31+1.6)
  for(let y=0;y<H;y++){
   const Y=(oy+y*step/scale-cy)/71
   for(let x=0;x<W;x++){
    const i=x+y*W,k=4*i,X=(ox+x*step/scale-cx)/117
    const cloud=air[i]+.095*grain[i],body=still?0:ink[i]
    const path=ease(1.11-X*X-Y*Y+.24*cloud)
    const district=a*bridge[i]+b*market[i]+c*gardens[i]+d*street[i]
    const shape=clamp(district*(1-.82*drag)+drag*path*(.93+.26*body))
    const core=light*shape
    const stream=body+core*(.44+.5*cloud)
    const lip=stream+.69*cloud
    const dye=clamp(body*3)
    const silk=ease(1-8*Math.abs(lip-.36))*dye
    const thread=ease(1-18*Math.abs(lip-.46))*dye
    const shade=ease(1-4*Math.abs(lip-.16))*dye
    const wash=clamp(.51+cloud*.98+stream*.29)
    const bank=density*(.065+.9*wash)
    // У густого пара цвет бумаги. В полупрозрачных прядях чуть виднее
    // рефлексы от льда, деревьев и цветущего склона.
    const pink=ease(rose[i]+.48*cloud+.29*body+turn)
    const green=ease(jade[i]+.35*cloud-.37*body-turn-.13)*(1-.68*pink)
    const violet=ease(.37-.81*cloud+tide+.43*body)*(1-.58*green)
    const paper=wash*wash
    const pearl=202+40*paper-22*shade+13*silk+6*thread
    const tint=.21*(1-.83*paper)
    fog[k]=pearl-3+(-31+65*pink-27*green+35*violet)*tint
    fog[k+1]=pearl+1+(9-33*pink+16*green-30*violet)*tint
    fog[k+2]=pearl+1+(32-38*pink-27*green+4*violet)*tint
    let opening=0,hem=0
    if(light&&edges[i]&&shape){
     const fold=.22*cloud+.13*grain[i]+.052*phase*clamp(X+.58*Y,-1,1)
     const border=shape+fold*ease(shape*4)
     const clear=ease((border-.04)/.63)
     const veil=still?.96:1-.26*silk-.1*thread-.09*shade
     opening=light*edges[i]*clear*veil
     hem=light*edges[i]*ease(1-2.85*Math.abs(border-.35))
    }
    const fogAlpha=clamp(bank+dye*(.13+.25*silk+.09*thread+.11*shade),0,.84)
    fog[k+3]=255*shore[i]*(fogAlpha+(.78-fogAlpha)*hem*.34)*(1-.88*opening)
    mask[k+3]=255*opening
   }
  }
  haze.putImageData(mist,0,0)
  g.drawImage(haze.canvas,ox,oy,W*step/scale,H*step/scale)
  if(!light)return
  reveal.putImageData(alpha,0,0)
 }
 return {jet,advance,paint,mask:reveal.canvas}
}

function apparitions(repaint){
 const field=eddies(),panel=surface(960,590),city=new Image()
 const details=cityDetails(panel)
 const anchors=[[849,275],[1005,388],[907,117],[660,235]]
 const weights=[0,0,0,0]
 let loaded=Infinity
 city.decoding='async'
 city.onload=()=>{loaded=clock;repaint()}
 city.src='Арт/слои/hailuo-city.webp'
 let index=-1,last=-99,start=-99,auto=false,light=0,from=0
 let cx=833,cy=302,x=cx,y=cy,targetX=x,targetY=y,hand=false
 let direction=1,cycle=-1,upper=190,clock=0,travel=0,drag=0
 let left=560,right=1104,lower=429,low=false
 function fit(top,height,short,x0,x1){
  low=short
  upper=clamp(top+height*(short?.35:.19),116,364)
  lower=Math.max(upper,438)
  left=clamp(x0+68,535,810)
  right=clamp(x1-68,left,1136)
  aim(x,y);cy=clamp(cy,upper,lower);cx=clamp(cx,left,right)
 }
 function aim(px,py){
  targetX=clamp(px,left,right)
  targetY=clamp(py-12-85*ease((py-365)/162),upper,lower)
 }
 function bloom(px,py,t,idle=false){
  auto=idle;aim(px,py)
  if(!light){cx=targetX;cy=targetY}
  x=px;y=py;last=start=t
  from=light;travel=0
  index=(index+1)%anchors.length
  drag=0
  direction=-direction
  const k=idle?.81:1
  field.jet(x,y,9*direction,py>400?-32:11,87,k,149*direction,.2*k)
  field.jet(targetX-73*direction,targetY+32,-26*direction,-11,65,k,-124*direction,.16*k)
  field.jet(targetX+66*direction,targetY-49,19*direction,14,58,k,-115*direction,.18*k)
 }
 function touch(px,py,held){
  hand=held
  if(held){x=px;y=py;aim(x,y)}
 }
 function sweep(x,y,dx,dy,power){
  const d=Math.hypot(dx,dy)
  if(!d)return
  if(power<1&&clock-last>6.8){
   travel+=Math.min(50,d)
   if(travel>143)bloom(x,y,clock,true)
  }
  if(power===1)drag=clamp(drag+d/86)
  const k=power===1?1:.5
  field.jet(x,y,dx*2.08,dy*2.08,42,k,0,k*Math.min(.49,d*.028))
 }
 function draw(g,time,dt,still,land){
  clock=time;travel*=Math.exp(-dt*1.35)
  const t=still?0:time
  const wave=(t+1.4*Math.sin(t*.29)-.35)*Math.PI*2/17
  const density=still?.51:.19+.79*ease(.61+.51*Math.sin(wave)+.13*Math.sin(t*.81))
  const round=Math.floor(wave/(Math.PI*2))
  if(!still&&!hand&&round!==cycle&&Math.sin(wave)>.77){
   cycle=round
   if(t-last>9){
    const next=(index+1)%anchors.length
    const [u,v]=low&&next===2?[1057,236]:anchors[next]
    bloom(u,Math.max(v,upper),t,true)
   }
  }
  if(hand)last=time
  const age=time-start,rest=time-last
  const peak=auto?.88:.98
  const rise=from+(peak-from)*ease(age/(auto?2.45:1.52))
  light=still?(index>=0?1:0):rise*ease(((auto?10.2:8.4)-rest)/3.76)
  const follow=still?1:1-Math.exp(-dt*1.12)
  cx+=(targetX-cx)*follow;cy+=(targetY-cy)*follow
  if(!still){
   // Поперечные струйки спускаются с ледника даже в затишье.
   field.jet(1030+86*Math.sin(t*.38),190+56*Math.sin(t*.57),-29,16,101,dt,51,0)
   field.jet(678+49*Math.cos(t*.42),321+41*Math.sin(t*.39),-26,-8,91,dt,-46,0)
   const push=dt*clamp(1-age/2.7)
   if(push>0||hand){
    const spin=direction*(auto?.82:1)
    const beat=age*3.3
    field.jet(x+32*Math.sin(beat),y+23*Math.cos(beat),0,y>410?-68:9,77,
     push+(hand?dt*.68:0),138*spin,dt*(hand?1.63:.78))
    field.jet(cx+93*Math.cos(beat)*direction,cy+63*Math.sin(beat),
     -43*direction*Math.sin(beat),38*Math.cos(beat),45,push*1.8,-112*spin,push*1.45)
   }
   // Узкие языки холодного воздуха перечёркивают видение, затем скручиваются.
   if(light>.02){
    const phi=age*1.87
    const radius=109+34*Math.sin(phi*.5)
    field.jet(cx+direction*radius*Math.sin(phi),cy+78*Math.cos(phi),
     86*direction*Math.cos(phi),-59*Math.sin(phi),60,dt*.89,-181*direction,dt*light*3.4)
   }
   field.advance(t,dt)
  }
  // На каждое касание один фрагмент. Старый просвет затягивается за время,
  // которое требуется следующему, чтобы проступить сквозь дымку.
  const blend=still||!from?1:1-Math.exp(-dt*2.7)
  for(let j=0;j<weights.length;j++){
   const k=j===index?1:0
   weights[j]+=(k-weights[j])*blend
  }
  if(!hand&&!still)drag*=Math.exp(-dt*.83)
  const phase=still?0:direction*(1-2*ease(age/6.4))
  const visible=city.naturalWidth?light*(still?1:ease((time-loaded)/.92)):0
  field.paint(g,density,visible,cx,cy,still,phase,weights,t,drag,low)
  if(!visible)return
  // Лист лежит в координатах water под тем же фильтром шёлка, что и горы.
  // Передний туман проходит поверх обоих. Чтения пикселей с file:// нет.
  panel.globalCompositeOperation='copy'
  panel.drawImage(city,0,0,960,590,0,0,960,590)
  if(!still)details(t,weights,low,drag>.02)
  panel.globalCompositeOperation='destination-in'
  const q=field.mask.width/1024
  panel.drawImage(field.mask,(464-296)*q,(25+44)*q,750*q,460.9375*q,0,0,960,590)
  land.drawImage(panel.canvas,464,25,750,460.9375)
 }
 function dispose(){city.onload=null}
 return {draw,fit,bloom,sweep,touch,dispose}
}

function vapour(art,repaint,front){
 const fog=apparitions(repaint)
 const paper=clouds(art)
 const vents=[[831,548,1],[852,548,.89],[928,555,.74]]
 const layers=[[],[],[]]
 // У каждого клубка пара своя скорость и инерция. Движение пальца передаётся
 // только проходящим рядом клубкам. При смене направления остаётся завихрение.
 function stream(layer,n,source){
  for(let i=0;i<n;i++)layers[layer].push({
   source,i,n,x:0,y:0,dx:0,dy:0,vx:0,vy:0,spin:0,phase:0
  })
 }
 stream(0,17,0);stream(0,14,1)
 stream(1,20,2)
 for(let j=0;j<3;j++)stream(2,41,j)
 let heat=-99,chill=-99,last,hand=null,breeze=0,level=0
 const life=(t,duration,attack=.3)=>ease(t/attack)*ease((duration-t)/(duration*.51))
 function pulse(kind,t,x,y){
  fog.bloom(x,y,t)
  if(kind==='spring'){
   heat=t
   breeze=clamp((x-875)/94,-1,1)
  }else{
   chill=t
   level=clamp((1190-x)/600,.06,.93)
  }
 }
 function touch(x,y,held){
  fog.touch(x,y,held)
  hand=held?{x,y}:null
 }
 function sweep(x,y,dx,dy,power){
  fog.sweep(x,y,dx,dy,power)
  const reach=power===1?101:61
  const length=Math.hypot(dx,dy)
  if(length<.1)return
  const gain=power*Math.min(1,68/length)
  for(const band of layers)for(const p of band){
   const u=p.x+p.dx-x,v=p.y+p.dy-y
   const r=(u*u+v*v)/(reach*reach)
   if(r>2.65)continue
   const f=Math.exp(-1.35*r)*gain,turn=clamp((dx*v-dy*u)/(reach*length),-1,1)
   p.dx+=dx*f*.72;p.dy+=dy*f*.72
   p.vx=clamp(p.vx+f*(dx*3.1-v*.68*turn),-133,133)
   p.vy=clamp(p.vy+f*(dy*3.1+u*.68*turn),-112,112)
   p.spin=clamp(p.spin+turn*f*length*.045,-1.23,1.23)
  }
 }
 function drift(p,dt,u,x,y,root){
  if(u<p.phase){p.dx=p.dy=p.vx=p.vy=p.spin=0}
  p.phase=u;p.x=x;p.y=y
  const dx=p.dx,dy=p.dy
  if(hand){
   const a=x+dx-hand.x,b=y+dy-hand.y,r2=a*a+b*b
   const influence=Math.exp(-r2/15000),out=9.7*Math.exp(-r2/1700)-2.5
   p.vx+=(a*out-b*1.1)*influence*dt
   p.vy+=(b*out+a*1.1)*influence*dt
  }
  const fade=Math.exp(-dt*1.97)
  p.vx=(p.vx-dx*dt*1.45)*fade
  p.vy=(p.vy-dy*dt*1.65)*fade
  p.dx=clamp(dx+p.vx*dt,-167,167)
  p.dy=clamp(dy+p.vy*dt,-145,145)
  p.spin*=Math.exp(-dt*1.6)
  // Привязка у самой воды не даёт ветру оторвать основание струи от берега.
  if(root&&u<.21){
   const m=1-ease(u/.21)
   const hold=Math.exp(-m*dt*22)
   p.dx*=hold;p.dy*=hold
  }
 }
 function draw(g,time,still){
  const dt=last==null?0:clamp(time-last,0,.088)
  last=time
  const t=still?0:time,ht=still&&heat>=0?2.45:time-heat,ct=still&&chill>=0?2.8:time-chill
  // Дальний план. Тонкие размывы спускаются по излому льда и пропадают за соснами.
  g.save();g.clip(pass)
  for(const p of layers[0]){
   const j=p.source,i=p.i
   const u=(i/p.n+t*(j?.024:.033)+.29*j)%1
   const tongue=life(ct-Math.abs(level-u)*2.8,6,.66)
   const r=Math.sin(u*11+1.6)+.38*Math.cos(u*22)
   const x=1190-u*600+29*r-56*tongue+26*j
   const y=95+u*331+9*r+Math.sin(i*12.7+t*.39)*13-j*48+tongue*(21+9*Math.sin(10*u-ct))
   drift(p,dt,u,x,y,false)
   const alpha=ease(u*8)*ease((1-u)*7)*(.225-.084*j+.34*tongue)
   const swell=1+.31*Math.sin(i*26.7+t*.57)+tongue*.29
   dab(g,paper[3+i%3],x+p.dx,y+p.dy,(170+j*53)*swell,(26+tongue*32)*swell,-.27+.15*r+p.spin,alpha)
  }
  g.restore()
  // Горизонтальные полосы в среднем ущелье. Порыв сползает ниже первого уступа.
  g.save();g.clip(spur)
  const fall=life(ct-1.05,6.6,1.1)
  for(const p of layers[1]){
   const i=p.i,u=(i/p.n+t*.018)%1
   const wave=Math.sin(i*3.2+t*.27)
   const x=1095-u*656+15*wave-36*fall
   const y=313+127*u+wave*30+18*Math.sin(10*u)+fall*(69+21*wave)
   drift(p,dt,u,x,y,false)
   const alpha=ease(u*6)*ease((1-u)*8)*(.26+.28*fall)
   dab(g,paper[3+i%3],x+p.dx,y+p.dy,220+36*wave,41+19*wave+23*fall,-.095+.12*wave+p.spin,alpha)
  }
  g.restore()
  const detail=front.canvas.width/1024
  front.setTransform(detail,0,0,detail,-296*detail,44*detail)
  front.clearRect(296,-44,1024,720)
  fog.draw(front,time,dt,still,g)
  // Струи различаются высотой и ритмом. Сначала пар идёт вертикально,
  // потом его подхватывает сквозной ветер над источниками.
  for(const p of layers[2]){
   const j=p.source,i=p.i,[x0,y0,height]=vents[j]
   const u=(i/p.n+t*(.113+.014*j)+j*.377)%1
   const lift=life(ht-u*1.84,5.75,.46)
   const hot=lift*(1+.34*Math.cos(u*8-ht)),cold=fall*ease(u*2)
   const curl=Math.sin(u*22.3-1.52*t+j*1.81)
   const side=Math.sin(u*11.4-t*.66+j*.79)
   const wind=39*Math.cos(t*.32-u*1.8)+18*Math.sin(t*.73-u*3.2)
   const x=x0+Math.sqrt(u)*ease(u*8)*(8.3*curl+14*side)+u*u*(94+wind)
    +hot*u*(72*breeze-75+27*side)-cold*43
   const y=y0-height*u*(153+u*26+10*side+8*curl+63*hot)+cold*46
   drift(p,dt,u,x,y,true)
   const root=ease(u*5.7)
   const px=x+p.dx*root,py=Math.min(y0,y+p.dy*root)
   const a=ease(u*29)*ease((1-u)*3.3)
   const size=(10+u*26+u*u*44)*(1+.2*Math.sin(i*7.7+t*.88)+.18*lift)
   const angle=-.41+.38*side+.14*curl+p.spin
   // Отдельно рисуем размытый край и плотное, с видимой кромкой, ядро.
   dab(g,paper[3+(i+j)%3],px,py,size*1.85,size*1.46,angle,a*.107)
   dab(g,paper[(i+j)%3],px,py,size*.96,size*(1.15-.53*u),angle,a*(.68-.537*u+.03*lift))
  }
  // Низкий туман вдоль воды. Тонкие просветы видны даже в покое.
  const roll=life(ht,5,.3)
  for(let i=0;i<8;i++){
   const u=(i/8+t*.034)%1,y=536+6*Math.sin(i*2.7+t*.63)
   dab(g,paper[3+i%3],753+260*u,y-roll*16,134+roll*63,24+roll*31,-.06,.38*Math.sin(Math.PI*u))
  }
  for(const [x,y,size] of vents){
   for(let j=0;j<3;j++){
    const u=(j/3+t*.32)%1
    g.strokeStyle='#ffde9e';g.lineWidth=.85;g.globalAlpha=(.36+.5*roll)*Math.sin(Math.PI*u)
    g.beginPath();g.ellipse(x,y+6,3+u*17*size,.75+u*2.2,0,j*.57+.3,j*.57+4.3);g.stroke()
   }
  }
  g.globalAlpha=1
 }
 return {draw,pulse,sweep,touch,fit:fog.fit,dispose:fog.dispose}
}

window.mountHailuo=function(box,art,reduce,repaint){
 const ui=document.createElement('div')
 ui.className='hailuo-scene'
 ui.style.cssText='position:fixed;z-index:2;overflow:hidden;pointer-events:none'
 function target(name,label){
  const button=document.createElement('button')
  button.type='button';button.dataset.act=name;button.setAttribute('aria-label',label)
  button.style.cssText='position:absolute;margin:0;padding:0;border:0;border-radius:8%;background:transparent;box-shadow:none;outline-color:#933329;pointer-events:auto;cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent'
  ui.append(button)
  return button
 }
 const spring=target('spring','Поднять пар над горячими источниками')
 const ice=target('ice','Спустить туман с ледника')
 // Редкие цветные мазки остаются вне фильтра льда. На больших экранах
 // сохраняем сухую кромку кисти, не увеличивая сетку переноса тумана.
 const detail=matchMedia('(min-width:1000px)').matches?1.5:1
 const front=surface(1024*detail,720*detail)
 front.canvas.style.cssText='position:absolute;pointer-events:none'
 front.canvas.setAttribute('aria-hidden','true')
 ui.prepend(front.canvas)
 document.body.append(ui)
 const pointer=box.style.pointerEvents
 box.style.pointerEvents='auto'
 const cliff=slope(art),flow=vapour(art,repaint,front)
 // На широком телефоне продолжаем справа туман и горы со второй половины свитка.
 // Сохраняем рисунок гряды, край прячем в растушёвке.
 let marginArt
 function outerRidge(){
  if(!marginArt){
   const ctx=surface(560,625)
   ctx.translate(560,0);ctx.scale(-1,1)
   ctx.drawImage(art,159,628,611,622,0,0,560,625)
   const edge=ctx.createLinearGradient(560,0,433,0)
   edge.addColorStop(0,'transparent');edge.addColorStop(1,'black')
   ctx.globalCompositeOperation='destination-in';ctx.fillStyle=edge
   ctx.fillRect(0,0,560,625);marginArt=ctx.canvas
  }
  return marginArt
 }
 const ax=480/art.width,ay=240/(art.height/2-2)
 let geo,t=0,last=-99,finger=null,hover=null
 function frame(w,h,ratio){
  const W=w/ratio,H=h/ratio,mobile=document.body.hasAttribute('data-sheet')
  const map=document.getElementById('view').getBoundingClientRect()
  const low=mobile&&H<260
  const k=Math.max(W/(low?619:510),H/(low?223:238)),sw=W/k,sh=H/k
  // Оставляем место под свиток статьи и под неподвижную карту.
  const goal=Math.min(W*(mobile?(H>W?.465:.604):.614),map.left>0?map.left-(mobile?74:58):W*.61)
  const left=low?320-Math.min(goal,W*(W<680?.49:.545))/k:clamp(320-goal/k,-70,Math.max(-30,536-sw))
  const scale=art.width/480
  return {sw:sw*scale,sx:left*scale,sy:((low?226:238)-sh)*scale}
 }
 function background(g,ox,oy,unit){
  const b=art.height/2-2,W=g.canvas.width
  g.save();g.translate(ox,oy);g.scale(unit,unit)
  g.drawImage(art,0,0,art.width,b,0,0,480,240)
  g.drawImage(cliff,790*ax,370*ay,cliff.width*ax,cliff.height*ay)
  if(ox>0){
   g.save();g.scale(-1,1);g.drawImage(art,0,0,172,b,-.5,0,ox/unit+1,240);g.restore()
  }
  if((W-ox)/unit>480){
   const margin=(W-ox)/unit-480
   if(margin>32)g.drawImage(outerRidge(),480-126*ax,0,560*ax,240)
   else{
    g.translate(480,0);g.scale(-1,1)
    g.drawImage(art,art.width-137,0,137,b,-margin-1,0,margin+1.5,240)
   }
  }
  g.restore()
 }
 function fit(ox,oy,unit,dpr){
  const {left,top,width:w,height:h}=box.getBoundingClientRect(),X=ox/dpr,Y=oy/dpr,k=unit/dpr
  Object.assign(ui.style,{left:left+'px',top:top+'px',width:w+'px',height:h+'px'})
  geo={left,top,X,Y,k,dpr}
  Object.assign(front.canvas.style,{left:(X+296*k*ax)+'px',top:(Y-44*k*ay)+'px',
   width:(1024*k*ax)+'px',height:(720*k*ay)+'px'})
  // На низком экране у правого края рисунка оставляем воздух до мини-карты.
  const map=document.getElementById('view').getBoundingClientRect()
  const edge=h<260&&map.width&&map.left>left+w*.55?map.left-left-9:w
  flow.fit(-Y/(k*ay),h/(k*ay),h<260,-X/(k*ax),(edge-X)/(k*ax))
  hover=null
  if(finger)end({pointerId:finger.id})
  // Вне источников и ледника остаётся свободный свайп по атласу.
  // Учитываем, что сенсорный браузер захватывает ближайшую кнопку за её краем.
  const margin=38
  const stop=clamp(Y+151*k,Math.min(h*.5,64)+23,h-63)
  function place(b,cx,a,z,wide){
   const width=Math.min(w-2*margin,Math.max(44,wide*k)),height=Math.max(44,z-a)
   Object.assign(b.style,{left:clamp(X+cx*k-width/2,margin,w-width-margin)+'px',top:clamp(a,0,h-height)+'px',
    width:width+'px',height:height+'px'})
  }
  place(spring,330,stop,Math.min(h-15,Y+225*k),154)
  place(ice,315,Math.min(stop-44,Math.max(54,Y+34*k)),stop,197)
  ui.hidden=h<135
 }
 function local(e){
  return {x:(e.clientX-geo.left-geo.X)/(geo.k*ax),y:(e.clientY-geo.top-geo.Y)/(geo.k*ay)}
 }
 function pulse(name,p){
  ui.dataset.flow=name;last=t
  flow.pulse(name,t,p.x,p.y);repaint()
 }
 function begin(e){
  if(!geo||finger||!e.isPrimary||e.button!==0)return
  const node=e.currentTarget,p=local(e)
  if(node===box&&(e.pointerType!=='mouse'||e.target.tagName!=='CANVAS'))return
  const name=node.dataset.act||(p.y<390?'ice':'spring')
  finger={id:e.pointerId,node,p};hover=null
  node.setPointerCapture(e.pointerId)
  node.style.cursor='grabbing'
  flow.touch(p.x,p.y,true)
  pulse(name,p)
 }
 function move(e){
  if(!geo)return
  const p=local(e)
  if(!finger){
   if(e.pointerType!=='mouse'||reduce.matches||e.buttons)return
   if(hover&&Math.hypot(p.x-hover.x,p.y-hover.y)<76)
    flow.sweep(p.x,p.y,p.x-hover.x,p.y-hover.y,.36)
   hover=p;return
  }
  if(e.pointerId!==finger.id)return
  const old=finger.p,dx=p.x-old.x,dy=p.y-old.y
  const n=clamp(Math.ceil(Math.hypot(dx,dy)/14),1,15)
  for(let i=1;i<=n;i++)flow.sweep(old.x+dx*i/n,old.y+dy*i/n,dx/n,dy/n,1)
  finger.p=p;flow.touch(p.x,p.y,true);last=t
  if(reduce.matches)repaint()
 }
 function end(e){
  if(e.pointerId!==finger?.id)return
  finger.node.style.cursor=finger.node===box?'':'grab'
  flow.touch(0,0,false);finger=null;hover=null;last=t
 }
 const events={pointerdown:begin,pointermove:move,pointerup:end,pointercancel:end,lostpointercapture:end}
 for(const node of [spring,ice,box]){
  for(const name in events)node.addEventListener(name,events[name])
 }
 spring.onclick=e=>{if(!e.detail)pulse('spring',{x:842,y:535})}
 ice.onclick=e=>{if(!e.detail)pulse('ice',{x:840,y:294})}
 function draw(g,time){
  if(!geo)return
  t=time
  if(!finger&&!reduce.matches&&t-last>8.4&&ui.dataset.flow)delete ui.dataset.flow
  const {dpr,k,X,Y}=geo
  g.save();g.translate(X*dpr,Y*dpr);g.scale(k*dpr*ax,k*dpr*ay)
  flow.draw(g,t,reduce.matches);g.restore()
 }
 function dispose(){
  for(const node of [spring,ice,box]){
   for(const name in events)node.removeEventListener(name,events[name])
  }
  flow.dispose();box.style.pointerEvents=pointer;box.style.cursor='';ui.remove()
 }
 return {frame,fit,background,draw,dispose}
}

})()