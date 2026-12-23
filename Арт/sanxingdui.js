window.mountMounds=(()=>{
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

const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(v,h))
const ease=v=>{v=clamp(v);return v*v*(3-2*v)}
const mix=(a,b,u)=>a+(b-a)*u
const TAU=Math.PI*2
// Мать стоит у кромки косы. Ладони сходятся над водой.
// Одна опора для огонька, области касания и рисунка при любом положении шторки.
function riverMeeting(f){
 const x=1102,y=694,left=-f.x/f.k
 const size=clamp(68/f.k,94,166)
 // На узком экране оставляем место всей группе в кадре.
 const shift=Math.max(0,left+size*.85+3-x)
 return {x:x+shift,y,size}
}
// Координаты нужны для тумана, клавиатуры и композиции. У картинки нет видимых меток.
function encounters(f){
 const L=-f.x/f.k,R=(f.W-f.x)/f.k
 const edge=(x,pad)=>clamp(x,L+pad,R-pad)
 const bottom=(f.H-f.y)/f.k
 const {x,y,size}=riverMeeting(f),boat=edge(1177,67)
 return {
  grove:[1268,521,151,87,'Бронзовое дерево с птицами вырастает из рощи'],
  home:[x-.27*size,y-.38*size,117,72,'Мать поднимает фонарь. Ребёнок тянется к отцу, проступившему над водой'],
  ranks:[edge(1034,60),449,128,73,'За чёрно-белым холмом видны знамёна мёртвого войска'],
  deer:[edge(1546,56),471,136,82,'На склоне олени. Дальние сосны становятся рогами огромного оленя'],
  face:[edge(1134,95),239,198,103,'На горном хребте открываются глаза бронзовой маски'],
  crane:[edge(1480,63),210,136,90,'Над стаей из облаков выступает огромная птица'],
  village:[edge(1415,74),365,152,69,'За деревней проступают крыши древнего города, взлетает стая'],
  march:[edge(1267,54),622,102,57,'По берегу из отражений поднимаются люди со знамёнами'],
  bridge:[edge(915,101),608,99,51,'Мост исчезает под ногами двух путников, в воде остаётся его отражение'],
  ferry:[boat,715,104,53,'Под лодкой рыбака скользит отражение другой лодки с белыми зонтами'],
  carp:[edge(947,94),Math.min(756,bottom-38),119,48,'Из реки поднимаются золотые рыбы. Над водой они оборачиваются птицами'],
  dragon:[edge(1462,60),682,129,79,'Среди прибрежных деревьев извивается речной дракон']
 }
}
// На одном плане следующий сюжет проступает сквозь предыдущий.
// Между далью, склонами и рекой туман оставляет несколько секунд общего времени.
const plane={face:0,crane:0,deer:0,ranks:1,grove:1,village:1,home:2,march:2,bridge:2,ferry:2,carp:2,dragon:2}
function veil(){
 const s={time:0,last:-90,first:-90,active:false,down:false,hover:false,x:1268,y:519,tx:1268,ty:519,
  trail:[],wind:0,stir:0,depth:0,hints:0,focus:'',since:0,restX:0,restY:0,visible:['','',''],chosenAt:[-90,-90,-90],found:new Set(),spots:{},scenes:{},flock:-90,ink:Array(6).fill(0)}
 function fit(f){
  s.spots=encounters(f)
  for(const key in s.spots)s.scenes[key]??={v:0,start:-90,last:-90}
 }
 function reveal(key,passing){
  const t=s.time,p=plane[key],v=s.scenes[key],previous=s.scenes[s.visible[p]]
  // Быстрые движения вдоль берега дают рассмотреть одну встречу.
  // Остановка у следующей и отдельное касание меняют её без ожидания.
  // Оставляем время для сближения рук, даже если туман уже пошёл дальше.
  const pause=s.visible[p]==='home'?3.25:1.65
  if(passing&&previous&&previous!==v&&t-s.chosenAt[p]<pause)return
  if(previous!==v||!v.v&&t>v.last)s.chosenAt[p]=t
  if(v.last<0||!v.v&&t>v.last||t-v.last>4.5){
   v.start=t
   if(key==='village'||key==='crane')s.flock=t
  }
  s.visible[p]=key;v.last=t
 }
 function sweep(x,y){
  // Даже если телефон пропустил кадр, учитываем всю линию жеста между двумя событиями.
  // В это время видимый туман может ещё догонять палец.
  const hits=[]
  for(const key in s.spots){
   const [cx,cy,w,h]=s.spots[key]
   const u=(cx-s.tx)/w,v=(cy-s.ty)/h,dx=(x-s.tx)/w,dy=(y-s.ty)/h
   const at=clamp((u*dx+v*dy)/(dx*dx+dy*dy))
   const d=(u-at*dx)**2+(v-at*dy)**2
   if(d<.82**2)hits.push({key,at,d})
  }
  hits.sort((a,b)=>a.at-b.at||a.d-b.d)
  for(const hit of hits)reveal(hit.key,true)
 }
 function aim(x,y,drag=false){
  if(drag===true&&s.active&&(s.tx!==x||s.ty!==y))sweep(x,y)
  if(!s.active){
   s.x=x;s.y=y;s.wind=0;s.stir=0;s.active=true;s.trail.length=0
   if(s.hints===0)s.first=s.time
  }
  s.last=s.time;s.tx=x;s.ty=y
 }
 function clear(instant){
  s.active=false;s.down=false;s.hover=false;s.wind=0;s.stir=0;s.last=-90;s.trail.length=0;s.focus='';s.visible.fill('')
  for(const v of Object.values(s.scenes)){v.last=-90;if(instant)v.v=0}
  if(instant)s.depth=0
 }
 function update(dt,instant){
  s.time+=dt
  const t=s.time,idle=s.down?0:t-s.last
  if(s.down)s.last=t
  if(idle>12.5&&s.active){s.active=false;s.hover=false}
  const steering=s.down||s.hover&&idle<.18
  const move=instant?1:1-Math.exp(-dt*13)
  if(instant){s.trail.length=0;s.wind=0;s.stir=0}
  const dx=s.tx-s.x,dy=s.ty-s.y
  s.stir=mix(s.stir,steering?clamp(Math.hypot(dx,dy)/57):0,1-Math.exp(-dt*5.7))
  s.wind=mix(s.wind,steering?clamp(dx*13,-710,710):0,1-Math.exp(-dt*5.2))
  const last=s.trail.at(-1)
  if(!instant&&steering&&s.active&&(!last||t-last.t>.12&&Math.hypot(s.x-last.x,s.y-last.y)>39)){
   if(s.trail.length===6)s.trail.shift()
   s.trail.push({x:s.x,y:s.y,t,phase:t*2.7,vx:s.wind*.14,
    slope:clamp(dy/Math.max(72,Math.abs(dx)),-.36,.36)*Math.sign(dx)})
  }
  s.x=mix(s.x,s.tx,move);s.y=mix(s.y,s.ty,move)
  const approach=(v,d,sec)=>instant?d:v+clamp(d-v,-dt/sec,dt/sec)
  s.depth=approach(s.depth,+s.active,s.active?.52:1.75)
  const dist=(x,y,w,h)=>Math.hypot((s.tx-x)/w,(s.ty-y)/h)
  let near='',best=1.12
  for(const key in s.spots){
   const d=dist(...s.spots[key])
   if(d<best){best=d;near=key}
  }
  if(!s.active||idle>=9.5)near=''
  // Долгий проход через широкую область ещё не означает остановку.
  // Допускаем небольшое дрожание пальца в пределах места, где он замедлился.
  if(near!==s.focus||(s.down||s.hover)&&Math.hypot(s.tx-s.restX,s.ty-s.restY)>22){
   s.focus=near;s.since=t;s.restX=s.tx;s.restY=s.ty
  }
  if(near&&(instant||t-s.since>=(s.down||s.hover?.28:.08)))reveal(near,false)
  for(const [key,v] of Object.entries(s.scenes)){
   const local=s.visible[plane[key]]===key
   const goal=local&&t-v.last<(key==='home'?3.4:2.45)?1:0
   v.v=approach(v.v,goal,goal?.74:local?2.3:.62)
   if(instant&&key!==near)v.v=0
   // Отмечаем только успевшие проступить сцены, а не все касания.
   if(local&&v.v>=.7&&!s.found.has(key)){
    s.found.add(key)
    if(!s.hints){s.first=t;s.hints=1}
    if(plane[key]===2||s.found.size>1)s.hints=2
   }
  }
  const m=s.scenes.march
  s.crossing=m.start
  for(let i=0;i<6;i++)s.ink[i]=instant?m.v:ease((t-m.start-.36-i*.17)/1.07)*m.v
  return s.active?near:''
 }
 return {s,aim,fit,clear,update}
}

// Знамёна.riv · Silk 1.y, Silk 2.y, Silk 3.y, Silk 4.y, Silk 5.y, Silk 6.y · 20 кадров/с
const shuBannerPose=(()=>{
 const frames=[[-22,30,177,880,-734,594],[-50,46,123,934,-541,437],[-81,63,62,994,-324,262],[-105,71,24,1000,-124,73],[-125,65,10,896,158,-252],[-146,59,-3,792,441,-577],[-142,33,7,651,674,-724],[-127,-8,32,452,950,-827],[-113,-46,54,276,1195,-918],[-84,-105,82,191,1268,-676],[-51,-171,112,96,1350,-405],[-25,-221,126,37,1358,-155],[3,-264,116,16,1217,198],[30,-307,105,-5,1076,551],[43,-301,60,11,884,843],[52,-268,-15,50,615,1187],[59,-239,-82,85,374,1494],[44,-177,-188,127,259,1585],[26,-108,-307,175,131,1688],[7,-52,-395,197,50,1698],[-25,6,-473,180,22,1521],[-58,64,-550,164,-7,1344],[-72,90,-538,93,15,1105],[-83,109,-480,-23,68,768],[-92,125,-428,-127,115,468],[-68,92,-317,-293,173,324],[-41,55,-193,-478,237,163],[-16,15,-94,-616,267,62],[20,-53,10,-737,245,27],[55,-122,114,-857,222,-8],[84,-153,162,-839,126,19],[119,-175,195,-749,-32,85],[149,-194,224,-668,-173,144],[159,-143,165,-495,-397,216],[169,-86,99,-301,-649,296],[170,-33,28,-146,-837,334],[152,42,-95,16,-1001,306],[134,116,-218,178,-1165,278],[111,178,-274,252,-1140,158],[77,251,-312,304,-1017,-40],[47,315,-347,350,-907,-216],[32,335,-256,258,-672,-497],[16,356,-153,154,-408,-812],[6,358,-59,43,-199,-1046],[3,321,75,-148,22,-1251],[-1,284,208,-340,242,-1456],[2,233,318,-426,342,-1425],[9,162,448,-487,413,-1271],[14,99,564,-541,475,-1134],[22,68,599,-398,350,-840],[30,34,638,-239,209,-511],[33,13,641,-91,58,-248],[31,6,575,117,-202,27],[28,-2,508,325,-461,302],[16,4,418,496,-579,428],[-4,18,290,699,-661,516],[-22,30,177,880,-734,594]]
 return seconds=>{
  const cycle=seconds/2.8
  const u=(cycle-Math.floor(cycle))*(frames.length-1),i=Math.floor(u)
  return frames[i].map((v,n)=>(v+(frames[i+1][n]-v)*(u-i))*.01)
 }
})()

// Между шестью узлами Rive восстанавливаем плавный изгиб полотна.
// Смежные полосы делят одну и ту же кромку. Ступенек на изломе нет.
function bendSilk(g,img,sx,sy,sw,sh,x,y,w,h,seconds,amplitude,wind,reverse=false){
 const offsets=shuBannerPose(seconds)
 const direction=reverse?-1:1
 const pull=Math.min(1,Math.max(-1,(wind||0)*direction/710))
 const strength=amplitude*(1+.24*pull)
 const at=i=>i<0?0:offsets[Math.min(i,5)]
 function bend(u){
  const k=Math.max(0,Math.min(6,u*6)),i=Math.min(5,Math.floor(k)),r=k-i
  const p=at(i-2),q=at(i-1),a=at(i),b=at(i+1)
  const dy=q+.5*r*(a-p+r*(2*p-5*q+4*a-b+r*(3*(q-a)+b-p)))
  return strength*dy-4.1*amplitude*pull*u*u
 }
 g.save()
 const columns=24
 let dx=0,lo=bend(reverse?1:0)
 for(let j=1;j<=columns;j++){
  const right=Math.round(j*w/columns),size=right-dx
  const hi=bend(reverse?1-right/w:right/w)
  g.setTransform(1,(hi-lo)/size,0,1,x+dx,y+lo)
  g.drawImage(img,sx+sw*(dx/w),sy,sw*(size/w),sh,0,0,size,h)
  dx=right;lo=hi
 }
 g.restore()
}
const bannerPaper=new WeakMap()
function drawBannerArmy(lg,people,q,t,wind){
 // У левого края рваной ткани видны кончики копий и ещё одно древко.
 // Сохраняем их положение и отделяем от лент на разных уровнях.
 const fixed=(x,y,w,h)=>lg.drawImage(people,(853+x)*q,(30+y)*q,w*q,h*q,x,y,w,h)
 fixed(0,0,182,99);fixed(298,0,125,99)
 fixed(182,85,40,14);fixed(222,77,22,22)
 // Движение идёт от правого древка к левым кистям.
 let src=bannerPaper.get(people)
 if(!src){
  src=document.createElement('canvas')
  src.width=116;src.height=99
  const g=src.getContext('2d')
  g.drawImage(people,(853+182)*q,30*q,116*q,99*q,0,0,116,99)
  g.clearRect(0,85,40,14);g.clearRect(40,77,22,22)
  bannerPaper.set(people,src)
 }
 bendSilk(lg,src,0,0,116,99,182,0,116,99,t*1.04,.98,wind,true)
}
function drawBannerMarch(group,roll,strip,t,wind){
 // Обе ленты развёрнуты вправо. Конец дальней догоняет порыв позднее.
 for(const [x0,pole,tip,time,gain] of [[253,281,452,t*.96+.74,.79],[731,758,989,t*1.07,.87]]){
  const left=Math.round((x0-45)*strip),x=Math.round((pole-45)*strip)
  group.drawImage(roll,x0,0,pole-x0,94,left,0,x-left,68)
  bendSilk(group,roll,pole,0,tip-pole,94,x,0,Math.round((tip-45)*strip)-x,68,time,gain,wind)
 }
}

// Аист.riv · 1,20 с, 30 отсчётов/с. Подъём корпуса в пикселях, углы в радианах.
// Корпус по вертикали, наклон, плечо, кисть, маховые перья, шея, ноги.
const storkPose=(()=>{
 const frames=[[35256,10,-10123,-10080,-9306,157,-418],[35119,55,-9898,-10433,-10164,80,-365],[34282,99,-9436,-10569,-10849,-2,-308],[32745,144,-8738,-10489,-11361,-87,-244],[30055,187,-7567,-9916,-11439,-171,-173],[26906,226,-6193,-9088,-11261,-250,-98],[23298,263,-4615,-8004,-10829,-325,-20],[18966,291,-2762,-6457,-9851,-381,61],[14349,311,-863,-4735,-8611,-426,143],[9447,324,1082,-2841,-7111,-458,224],[4116,321,2913,-778,-5190,-464,301],[-1345,308,4592,1260,-3144,-456,372],[-6935,286,6119,3274,-974,-435,438],[-12545,247,7201,5028,1224,-391,487],[-17999,201,8026,6566,3319,-338,524],[-23298,147,8592,7889,5311,-278,549],[-27873,85,8643,8679,6896,-207,547],[-31859,21,8463,9190,8209,-136,530],[-35256,-44,8054,9423,9251,-63,498],[-37052,-104,7277,9141,9696,6,439],[-37889,-160,6365,8645,9856,72,367],[-37768,-210,5320,7936,9729,134,284],[-35596,-247,4103,6906,9110,187,186],[-32447,-276,2840,5769,8301,234,85],[-28321,-297,1529,4524,7301,278,-20],[-22574,-302,186,3154,6035,311,-121],[-16282,-300,-1149,1756,4686,340,-216],[-9447,-291,-2478,332,3256,364,-305],[-2182,-271,-3753,-1093,1744,378,-374],[4953,-248,-4982,-2496,224,386,-432],[11958,-220,-6164,-3877,-1305,388,-478],[18086,-187,-7203,-5174,-2803,375,-500],[23540,-151,-8141,-6404,-4263,354,-510],[28321,-114,-8978,-7568,-5686,325,-509],[31480,-74,-9537,-8539,-6984,277,-487],[33792,-32,-9919,-9376,-8191,222,-457],[35256,10,-10123,-10080,-9306,157,-418]]
 return cycle=>{
  const u=(cycle-Math.floor(cycle))*(frames.length-1),i=Math.floor(u)
  return frames[i].map((v,n)=>(v+(frames[i+1][n]-v)*(u-i))*.0001)
 }
})()

// Полёт над долиной. Кисти и концы перьев идут по своей дуге даже при смене ракурса.
// Центр координат — крепление ближнего крыла на листе «Переправа».
function inkStork(water){
 const {sin,cos,PI}=Math
 const page=document.createElement('canvas'),p=page.getContext('2d')
 page.width=570;page.height=590
 const head=new Path2D('M40 181H181L191 252 211 263 240 263 234 306 160 296 38 257Z')
 const body=new Path2D('M191 268 Q228 264 265 252 Q318 265 349 271 L431 299 425 314 401 314 392 317 382 324 390 335 324 333 186 319Z')
 const feet=new Path2D('M384 314 L414 318 538 332 539 369 440 359 379 327Z')
 function detail(path,x,y,a){
  p.save();p.translate(x,y);p.rotate(a);p.translate(-x,-y);p.clip(path)
  p.drawImage(water,0,0,water.naturalWidth*547/1774,water.naturalWidth*385/1774,0,0,547,385)
  p.restore()
 }
 // Отдельное маховое перо с тёмным стержнем и размытым краем.
 function plume(x,y,sx,sy,r,col,dry){
  const len=Math.max(1,Math.hypot(sx,sy)),nx=-sy/len*r,ny=sx/len*r
  p.beginPath()
  p.moveTo(x,y)
  p.bezierCurveTo(x+.34*sx-nx,y+.34*sy-ny,x+.75*sx-.62*nx,y+.75*sy-.62*ny,x+sx,y+sy)
  p.bezierCurveTo(x+.79*sx+.82*nx,y+.79*sy+.82*ny,x+.36*sx+nx,y+.36*sy+ny,x,y)
  p.fillStyle=col;p.fill()
  p.lineWidth=1.1;p.strokeStyle='rgba(50,45,38,.22)';p.stroke()
  p.beginPath();p.moveTo(x+.18*sx,y+.18*sy)
  p.quadraticCurveTo(x+.56*sx+.08*nx,y+.56*sy+.08*ny,x+.96*sx,y+.96*sy)
  p.strokeStyle=dry?'rgba(246,239,216,.35)':'rgba(112,97,72,.25)';p.stroke()
 }
 function wing(side,arm,hand,tip,bank,fold){
  const near=side>0
  const proj=(near?.46:.39)*side
  const point=(x,y,n,a,sweep)=>[x+n*proj*cos(a)+sweep,y+n*(sin(a)+side*bank*cos(a))+.15*sweep]
  const x=near?227:235,y=near?278:269
  const [ex,ey]=point(x,y,78,arm,19)
  const [wx,wy]=point(ex,ey,72,hand,-22+33*fold)
  const [tx,ty]=point(wx,wy,104-17*fold,tip,16+18*fold)
  const spread=clamp(Math.abs(ty-y)/193+.23,.28,1)
  const chord=98-20*fold,quill=14*spread
  const c=near?['#48484a','#5a5956','#616059','#49484a']:['#76736c','#65635e','#595957','#73736d']
  // Второстепенные маховые перья идут от локтя к запястью.
  const rail=t=>[mix(mix(x,ex,t),mix(ex,wx,t),t),mix(mix(y,ey,t),mix(ey,wy,t),t)]
  for(let i=0;i<11;i++){
   const u=i/11,[px,py]=rail(u)
   plume(px,py,chord*(.89+.06*sin(i*7)+.09*u),17+(ty-y)*(.066+.15*u),quill+6,c[i%4],true)
  }
  // Разведённые концы первостепенных перьев складываются на возвратном ходе.
  for(let i=9;i>=0;i--){
   const u=i/9,l=1-.57*u*u-.055*cos(5.2*u)+.022*sin(7*i)
   const fx=(tx-wx)*l+u*chord+(u-.46)*(24-13*fold)+4*sin(5*i+2)
   const fy=(ty-wy)*l+16*u+sin(u*3.1)*(ty-wy)*.07
   plume(wx+u*28,wy+5*u,fx-u*17,fy,9+5*u,c[i%4],true)
  }
  p.beginPath();p.moveTo(x,y)
  p.quadraticCurveTo(ex-13,ey,wx,wy)
  p.lineTo(wx+(tx-wx)*.36,wy+(ty-wy)*.36)
  p.quadraticCurveTo(wx+65,wy+(ty-wy)*.36+10,wx+68,wy+12)
  p.quadraticCurveTo(ex+70,ey+8,x+79,y+18)
  p.closePath()
  p.fillStyle=near?'#ded7c9':'#b0a99b';p.fill()
  p.lineWidth=1.6;p.strokeStyle='rgba(79,66,50,.44)';p.stroke()
  const wash=near?['#d7cfc0','#ebe4d6','#e1dace','#c9c2b5']:['#aaa499','#bab4a9','#a8a397','#cac5ba']
  for(let i=0;i<13;i++){
   const u=i/12,[px,py]=rail(u)
   plume(px,py,78-21*u+7*cos(i+4),12+(ty-y)*(.04+.084*u),19*spread+4,wash[i%4])
  }
  for(let i=6;i>=0;i--){
   const u=i/6
   plume(wx,wy,(tx-wx)*(.52-.23*u)+u*65,(ty-wy)*(.5-.18*u)+12*u,13,wash[i%4])
  }
  for(let i=0;i<13;i++){
   const u=i/13,[px,py]=rail(u)
   plume(px-2,py,40+11*sin(i*4),(ty-y)*.06+7,9*spread+3,wash[(i+2)%4])
  }
 }
 return function fly(g,x,y,w,a,time){
  if(a<.003)return
  const cycle=time/1.2,beat=(cycle+.22)%4.4
  const glide=ease((beat-2.25)/.46)*ease((4.4-beat)/.44)
  const [h,tilt,arm,hand,tip,neck,legs]=storkPose(beat-.22)
  const bank=.18+.104*sin(.93*time)
  const upper=mix(arm,-.18,glide),outer=mix(hand,-.21,glide),end=mix(tip,-.13,glide)
  const fold=(1-glide)*clamp((hand-arm)*1.44)
  p.resetTransform();p.clearRect(0,0,page.width,page.height);p.translate(14,12)
  wing(-1,upper,outer,end,bank,fold)
  detail(feet,389,321,legs*(1-glide))
  detail(body,0,0,0)
  detail(head,211,278,neck*(1-glide))
  wing(1,upper,outer,end,bank,fold)
  // Фактура крыла с того же листа смягчает графику маховых перьев.
  p.save();p.globalCompositeOperation='source-atop';p.globalAlpha=.31
  p.drawImage(water,137,28,92,134,85,62,317,438);p.restore()
  g.save();g.globalAlpha=clamp(a);g.translate(x,y+h*(1-glide)*w/275)
  g.rotate(-.166+tilt*(1-glide)+.035*sin(.82*time))
  g.scale(w/478,w/478);g.drawImage(page,-272,-289);g.restore()
 }
}

// Координаты исходника mounds, без привязки к ориентации устройства.
function valleyFrame(W,H,phone,compact){
 const k=Math.min(Math.max(W/1774,H/881),H/687)
 const x=W>1774*k?W-1774*k:clamp(W*(compact?.48:W<H?.5:.715)-1774*.69*k,W-1774*k,0)
 const y=-(3*k+(881*k-H)*.42)
 // В самом узком портретном кадре обе границы игры остаются в пределах касания.
 const width=Math.min(322,W*.73/k),center=clamp(1276,(22-x)/k+width/2,(W-22-x)/k-width/2)
 const left=center-width/2,shore=u=>650+.136*(left+u*width-1120)
 const top=Math.max(40,((phone?46:32)-y)/k)
 const high=clamp(427-top,236,383),broad=Math.min(high*2.15,W*1.35/k)
 return {W,H,k,x,y,phone,left,width,center,shore,high,top,broad}
}
// Полупрозрачная кромка тумана. Текстура строится один раз, срезами разной ширины.
function mistPaper(broad=false){
 const cloud=document.createElement('canvas'),w=cloud.width=420,h=cloud.height=92
 const p=cloud.getContext('2d'),im=p.createImageData(w,h)
 let seed=381
 const values=Float32Array.from({length:256*64},()=>((seed=seed*16807%2147483647)/2147483647))
 function n(a,b){
  const u=Math.floor(a),v=Math.floor(b),f=ease(a-u),g=ease(b-v),i=v*256+u
  return mix(mix(values[i],values[i+1],f),mix(values[i+256],values[i+257],f),g)
 }
 for(let y=0,d=0;y<h;y++)for(let x=0;x<w;x++,d+=4){
  const q=n(x/73,y/20)*.50+n(x/34,y/10)*.29+n(x/18,y/4)*.14+n(x/5,y/2)*.07
  const a=(x/w-.5)*2,b=(y/h-.5)*2+.18*Math.sin(a*4)+.31*(q-.5)
  const edge=ease((1-a*a-b*b)*1.32)
  const mist=broad?(.46+.49*q):.81*ease((q-.17)*1.72)
  im.data.set([246,246,246,Math.round(238*edge*mist)],d)
 }
 p.putImageData(im,0,0)
 return cloud
}
// Сухие полупрозрачные прожилки по краю тумана. Одну текстуру создаём при открытии.
// В каждом кадре сдвигаются только слои. Полноэкранного фильтра нет.
function mistSilk(){
 const cloud=document.createElement('canvas'),w=cloud.width=544,h=cloud.height=112
 const p=cloud.getContext('2d'),im=p.createImageData(w,h)
 let seed=7447
 const grid=Float32Array.from({length:128*128},()=>((seed=seed*16807%2147483647)/2147483647)-.5)
 function noise(x,y){
  const u=Math.floor(x),v=Math.floor(y),f=ease(x-u),g=ease(y-v),i=v*128+u
  return mix(mix(grid[i],grid[i+1],f),mix(grid[i+128],grid[i+129],f),g)
 }
 for(let x=0;x<w;x++){
  const u=x/w
  const edge=ease(u*4)*ease((1-u)*3.2)
  const curl=.19*Math.sin(u*8.6)+.14*Math.sin(u*13.8+1.5)+.28*noise(7*u,1)
  for(let y=0;y<h;y++){
   // Слои неоднородны вдоль потока и собираются в тонкие нити поперёк.
   const v=y/h*2-1,py=v+curl
   const warp=.39*noise(u*7,py*2+10)+.17*noise(u*15,py*4+21)+.051*noise(43*u,9*v+36)
   const z=py+warp
   const r=noise(u*6+z,z*3+12),b=noise(u*11+3*r,z*7+25)
   const c=noise(19*u+2,z*17+48),silk=noise(53*u,clamp(z*44+72,1,125))
   const grain=noise(107*u,51*v+57)
   const fade=edge*ease((1-v*v)*2.1)*ease((.88-z*z)*1.67)
   const density=ease(.53-.55*z*z+.86*r+.56*b+.39*c+.19*silk+.09*grain)
   const light=clamp(.65-z*.51+.33*r+.23*b)
   const i=(y*w+x)*4
   im.data[i]=192+62*light;im.data[i+1]=199+55*light;im.data[i+2]=202+50*light
   im.data[i+3]=255*fade*density
  }
 }
 p.putImageData(im,0,0)
 return cloud
}
function painting(g,stag,roll,people,water,reduce){
 const silk=mistSilk()
 const {sin,cos}=Math,fog=mistPaper()
 const troupe=document.createElement('canvas')
 troupe.width=740;troupe.height=128
 const group=troupe.getContext('2d')
 const wash=mistPaper(true)
 const painted=img=>img.complete&&img.naturalWidth>0
 function haze(x,y,w,h,a,paper=fog){
  if(a<.003)return
  g.globalAlpha=clamp(a);g.drawImage(paper,x-w/2,y-h/2,w,h);g.globalAlpha=1
 }
 function pin(x,y,scale,a){
  if(a<=.01)return
  g.save();g.translate(x,y);g.scale(scale,scale);g.globalAlpha=clamp(a)
  g.fillStyle='#fffae5';g.beginPath();g.moveTo(-5.3,0)
  g.bezierCurveTo(-.5,-.4,-.54,-1,0,-8);g.bezierCurveTo(.6,-1,.6,-.4,5.3,0)
  g.bezierCurveTo(.6,.4,.6,1,0,8);g.bezierCurveTo(-.6,1,-.6,.4,-5.3,0);g.fill();g.restore()
 }
 function mountains(f,t,p,sky,stage){
  if(!painted(stag)||sky<.001)return
  const {broad:w,high:h}=f
  const x=1190-w*.411,y=410-h+(1-ease(p))*18
  // Кончики рогов остаются частью хребта, низ шеи уходит в естественный туман.
  const a=(.92*p+.08*sky)*stage
  haze(x+w*.485,y+h*.57,w*1.16,h*.96,a*.57,wash)
  haze(x+w*.41,y+h*.61,w*.52,h*.79,a*.63,wash)
  g.save()
  const bob=sin(t*.72)*1.34
  g.translate(x,y+bob);g.globalAlpha=clamp(a*1.24)
  g.drawImage(stag,0,0,w,h)
  g.restore()
  // Просветы в облаках движутся и за рогами, и перед грудью.
  haze(x+w*.64+55*sin(t*.17),y+h*.78,w*.88,h*.28,.69*sky)
  haze(x+w*.43+80*cos(t*.13),y+h*.875,w*.87,h*.18,.87*sky)
  haze(x+w*.33+79*sin(t*.22),y+h*.395,w*.72,51,.24*sky)
  haze(x+w*.18+56*sin(t*.19),y+h*.661,w*.54,43,.26*sky)
  if(p>.45){
   const eyeX=x+w*.411,eyeY=y+h*.572+bob
   const glint=(.48+.38*sin(t*.79))*(p-.45)*1.65
   pin(eyeX,eyeY,h/483,glint)
  }
 }
 function town(t,d){
  if(d<.003||!painted(roll))return
  const dx=970,dy=316
  haze(1244,367,624,114,d*.62,wash)
  g.globalAlpha=.91*d
  g.drawImage(roll,0,208,1136,165,dx,dy,655,98)
  g.globalAlpha=1
  haze(1276+54*sin(t*.24),393,550,74,.62*d)
  for(const [i,x,y] of [[1,1186,375],[2,1299,371],[3,1310,372],[4,1375,380]]){
   g.globalAlpha=d*(.62+.25*sin(2*t+i));g.fillStyle='#fff0c3'
   g.fillRect(x,y+dy-318,2.4,2.7)
  }
  g.globalAlpha=1
 }
 function wave(x,y,r,a){
  if(a<.01)return
  g.save();g.translate(x,y);g.scale(1,.17)
  g.globalAlpha=a;g.strokeStyle='#fffcf0';g.lineWidth=2
  g.beginPath();g.ellipse(0,0,r,r,0,.24,5.94);g.stroke()
  g.globalAlpha=a*.56;g.strokeStyle='#6c8184';g.lineWidth=1.6
  g.beginPath();g.ellipse(0,1,r*.84,r*.84,0,2.96,5.61);g.stroke()
  g.restore()
 }
 function procession(f,t,s,d){
  if(d<.003||!painted(roll))return
  const {left,width:w,shore}=f
  const h=w*.16
  // Общая кромка воды для фигур и их отражений. Одна непрерывная полоса, без стыков.
  group.clearRect(0,0,740,128)
  // Ветер передаётся от древка к концу полотнища, люди идут с разным шагом.
  const cuts=[45,218,263,338,430,512,589,684,743,822,927,1091]
  const strip=740/1046
  for(let i=1;i<cuts.length;i++){
   const x=cuts[i-1],len=cuts[i]-x
   const dy=1.35*sin(t*3.47+i*3.4)
   group.drawImage(roll,x,94,len,87,(x-45)*strip,66+dy,len*strip,61.6)
  }
  drawBannerMarch(group,roll,strip,t,s.wind)
  const drift=reduce.matches?0:9-19*Math.tanh((s.time-s.crossing)/8)
  g.save();g.translate(left+drift,shore(0)-7);g.transform(1,.136,0,1,0,0)
  g.globalAlpha=d*.76
  // Неровный водяной оттиск читается раньше шествия на берегу.
  const dy=h*.86/128
  for(let i=0;i<128;i+=4){
   const y=128-i,u=y/128
   const dx=(.9*sin(2*t+i*.88)+1.4*cos(t*1.8+i*.23)+1.65*sin(t*1.53+i*.06))*u
   g.globalAlpha=d*(.87-.4*u)*(.81+.16*sin(.7*i+t))
   g.drawImage(troupe,0,i,740,4,dx,1+(y-4)*dy,w,dy*4+.54)
  }
  g.globalAlpha=1
  if(s.ink.some(v=>v>0)){
   const a=group.createLinearGradient(0,0,740,0)
   s.ink.forEach((v,i)=>a.addColorStop((i+.5)/6,'rgba(0,0,0,'+ease(v)+')'))
   group.globalCompositeOperation='destination-in';group.fillStyle=a
   group.fillRect(0,0,740,128);group.globalCompositeOperation='source-over'
   for(let i=0;i<6;i++)haze((i+.5)*w/6,-h*.36,w*.46,h*1.34,.32*s.ink[i]*d,wash)
   g.globalAlpha=d
   g.drawImage(troupe,0,-h,w,h)
   g.globalAlpha=1
   haze(w*(.48+.21*sin(.4*t)),-5,w*1.1,28,.32*d)
  }
  g.restore()
 }
 function flock(f,t,s,d){
  const age=reduce.matches?4:s.time-s.flock
  if(!painted(roll)||age<0||age>14||d<=.01)return
  const birds=[[1020,842,142,93],[1165,907,110,57],[1224,844,126,60]]
  for(let i=0;i<8;i++){
   const u=(age-i*.18)/11
   if(u<=0||u>=1)continue
   const phase=u*TAU*(11+.8*(i%3))+i*.89
   const [sx,sy,sw,sh]=birds[sin(phase)>.29?0:sin(phase)<-.29?2:1]
   const x=1393+21*sin(i*8)-435*u,y=380-(110+i*8)*sin(u*2.2)+cos(u*5+i)*12
   const w=(23-i*.86)*(1-.32*u)
   g.save();g.translate(x,y);g.rotate(.15*cos(phase)+.17-.38*u)
   g.globalAlpha=d*.77*ease(u*12)*ease((1-u)*7)
   g.drawImage(roll,sx/2,sy/2,sw/2,sh/2,-w*.5,-w*.6*sh/sw,w,w*sh/sw);g.restore()
  }
 }
 // Снимки туши. Координаты кадрирования заданы до сжатия, в масштабе исходного листа.
 function stamp(src,crop,x,y,w,a){
  if(a<.004)return
  const [u,v,cw,ch]=crop,q=src.naturalWidth/1774,h=w*ch/cw
  g.globalAlpha=clamp(a);g.drawImage(src,u*q,v*q,cw*q,ch*q,x,y,w,h);g.globalAlpha=1
 }
 function reflect(src,crop,x,y,w,h,a,t){
  const [u,v,cw,ch]=crop,q=src.naturalWidth?src.naturalWidth/1774:1
  if(a<.003)return
  // Единая отражённая поверхность. Внутри каждой полосы строки тоже идут в обратном порядке.
  const bands=20
  g.save();g.translate(x,y);g.scale(1,-1)
  for(let i=0;i<bands;i++){
   const j=i/bands,z=(.29+.97*j)*(sin(t*1.6+i*.8)+.39*sin(i*4.8-t*.8))
   g.globalAlpha=a*(1-j*.36)*(.94+.06*cos(i*24+t))
   g.drawImage(src,u*q,(v+ch*(1-j-1/bands))*q,cw*q,ch/bands*q,z,-(i+1)*h/bands,w,h/bands+.33)
  }
  g.restore()
  g.globalAlpha=1
 }
 // Мягкая граница рисуется поверх той же бумаги. В центре теней цвет убирается полностью.
 const stain=document.createElement('canvas'),sw=stain.width=300,sh=stain.height=160
 const sg=stain.getContext('2d')
 sg.scale(sw/2,sh/2)
 const rim=sg.createRadialGradient(1,1,0,1,1,1)
 for(const [p,c] of [[0,'#777'],[.56,'#777'],[.69,'#777777eb'],[.9,'#77777742'],[1,'#77777700']])rim.addColorStop(p,c)
 sg.fillStyle=rim;sg.fillRect(0,0,2,2)
 function shade(x,y,w,h,a,colour,blend='multiply'){
  if(a<.004)return
  g.save();g.translate(x,y);g.scale(w/2,h/2)
  const l=g.createRadialGradient(0,0,.24,0,0,1)
  l.addColorStop(0,colour);l.addColorStop(.58,colour+'af');l.addColorStop(1,colour+'00')
  g.globalCompositeOperation=blend;g.globalAlpha=clamp(a);g.fillStyle=l;g.fillRect(-1,-1,2,2)
  g.restore()
 }
 function ash(x,y,w,h,a){
  if(a<.004)return
  g.save();g.globalCompositeOperation='color'
  g.globalAlpha=clamp(a);g.drawImage(stain,x-w/2,y-h/2,w,h);g.restore()
 }
 function light(x,y,r,a){
  shade(x,y,r*3.4,r*3.4,a*.54,'#ec902b','screen')
  shade(x,y,r*1.56,r*1.56,a,'#ffd472','screen')
  g.globalAlpha=clamp(a);g.fillStyle='#ffedb9';g.beginPath();g.ellipse(x,y,r*.2,r*.27,0,0,TAU);g.fill();g.globalAlpha=1
 }
 // На берегу отец в человеческом облике. В воде из тех же рукавов тянутся
 // руки мертвеца, а вместо колен остаётся шлейф расходящейся по воде туши.
 let spirit
 function riverSpirit(man){
  if(spirit)return spirit
  const c=document.createElement('canvas'),p=c.getContext('2d')
  c.width=220;c.height=162;p.scale(2,2)
  const ink=(path,colour,alpha=1)=>{
   p.globalAlpha=alpha;p.fillStyle=colour;p.fill(new Path2D(path))
  }
  const mist=p.createLinearGradient(0,20,0,81)
  mist.addColorStop(0,'#191919');mist.addColorStop(.51,'#313131bd');mist.addColorStop(1,'#64646400')
  ink('M32 22 Q29 2 47 1 C61 1 57 16 70 23 Q86 33 104 27 Q98 34 79 32 C84 43 107 45 110 38 Q108 54 88 47 C69 41 83 63 108 69 Q79 67 72 56 C62 54 69 75 84 80 Q57 77 50 53 Q51 69 35 76 Q49 54 32 48 L25 58 Q27 44 17 36 L14 27 Q29 27 32 22',mist)
  // Сохраняем складки исходной акварели в тёмном силуэте.
  const [u,v,w,h]=man,q=people.naturalWidth/1774
  p.globalCompositeOperation='source-atop';p.globalAlpha=.93
  p.drawImage(people,u*q,v*q,w*q,h*q,0,0,110,81)
  p.globalAlpha=.45;p.drawImage(silk,-26,14,183,45);p.drawImage(silk,-13,28,141,52)
  p.globalCompositeOperation='source-over'
  ink('M39 24 C50 39 61 24 74 42 Q55 30 47 46 Q45 37 39 24 M54 10 C66 18 77 19 89 14 Q69 26 54 10 M31 37 Q37 53 24 68 Q32 57 31 37',mist,.7)
  ink('M41 10 C52 5 66 29 81 20 Q73 30 53 16 M12 35 Q24 32 30 62 Q23 35 12 35 M53 25 C78 29 47 61 88 72 C47 68 75 37 53 25 M47 30 Q82 43 90 61 Q72 42 47 30 M46 31 Q60 62 32 79 Q61 58 46 31',mist,.65)
  p.globalCompositeOperation='destination-out';p.globalAlpha=.43
  p.drawImage(silk,-24,36,167,42);p.drawImage(silk,-14,9,147,25)
  p.globalCompositeOperation='source-over'
  ink('M18 28 L10 27 L6 24 L7 28 L1 29 L6 30 L2 32 Q10 33 18 31 M22 36 L13 35 L9 33 L11 36 L6 38 Q13 39 21 38',mist)
  // Светлый профиль черепа выглядывает из-под капюшона.
  ink('M31 13 Q31 0 46 3 C58 5 54 18 48 18 L45 21 L43 20 L41 26 L33 25 L33 21 L30 19 Z','#faf9f2')
  ink('M30 12 Q36 10 34 15 Q32 19 30 18 M37 13 C48 7 48 18 43 18 Q38 19 37 13 M35 16 L37 21 L33 20 M41 21 L47 19 L44 24 L40 25 Z M35 23 L35 26 L36 26 M38 23 L38 26 L39 26','#191919')
  spirit=c
  return c
 }
 function family(f,t,a,cue,age){
  if(a+cue<.002)return
  const {x,y,size}=riverMeeting(f)
  const mother=[63,27,395,355],man=[689,58,443,326]
  g.save();g.translate(x,y);g.scale(size/100,size/100)
  const reach=ease((age-.48)/1.34),glow=9.6+.58*sin(2.4*t)
  // За силуэтами остаётся узкая светлая полоса речного тумана.
  haze(5,-40,324,134,a*.76,wash)
  haze(26+10*sin(t*.4),-46,219,66,.64*a)
  // Мать и ребёнок держатся за руки. Ноги остаются на косе.
  shade(-50,-4,84,5,.51*a,'#504535')
  g.save()
  g.translate(-34,-4);g.rotate(.017*reach+.009*sin(t*1.35));g.translate(34,4)
  stamp(people,mother,-99,-94,100,a)
  stamp(people,mother,-99,-94,100,.56*a*a)
  light(-30,-78,glow,Math.max(a,cue*.8)*.92)
  g.restore()
  if(a>.003){
   // Отражение приходит первым и на миг остаётся, когда отец исчезает.
   const reflection=a*ease((age-.05)/.64)
   const ink=ease((age-.36)/.72)*ease((a-.29)/.71)
   const lean=reach*ease(a),u=1-lean
   const knee=61+14*u
   // У кромки воды руки расходятся. В отражении ребёнок делает ещё полшага.
   const touch=ease((age-1.42)/.76)
   const h=Math.min(56,8400/size)
   const step=5*touch
   const near=reflection*(.62+.38*touch)
   haze(-3,h*.48,256,h*1.35,reflection*.77,wash)
   reflect(people,mother,-99+step,5,100,h,near*.84,t)
   if(near>.003)reflect(riverSpirit(man),[0,0,220,162],knee-58-10*touch,6,110,h*.88,near*.9,t)
   const pool=age-1.97
   if(pool>0&&pool<2.1)wave(0,h*.5+4,4+31*pool,reflection*ease(pool/.25)*ease(1-pool/2.1))
   // Отец опирается на колено и склоняется к ладони ребёнка.
   // Между пальцами остаётся полоска света.
   g.save();g.translate(knee,4);g.rotate(.046-.115*lean+.006*sin(t*1.47))
   stamp(people,man,-60,-81,110,ink*.97)
   stamp(people,man,-60,-81,110,ink*ink*.47)
   g.restore()
   const ripple=(age*.47+.19)%1
   haze(knee+13*cos(t*.62),3,156,32,reflection*.92)
   haze(knee-16+23*sin(t*.67),-8,157,24,(1-ink)*reflection*.94)
   wave(knee-17,8,13+ripple*45,reflection*(1-ripple)*.96)
   wave(18,4,8+27*reach,reflection*.64)
   ash(knee-3,-20,148,174,Math.min(1,reflection*1.65))
  }
  g.restore()
 }
 // Маска в координатах самой акварели. Линия кромки идёт по кронам и дороге под склоном.
 const hill=document.createElement('canvas'),hg=hill.getContext('2d')
 hill.width=428;hill.height=136
 const ridge=new Path2D('M838 496 Q879 484 917 461 L917 450 931 449 940 433 954 431 965 443 982 439 987 423 998 423 1004 412 1014 411 1021 421 1029 416 1035 407 1046 406 1053 418 1060 415 1067 427 1076 417 1088 429 1093 436 1101 429 1111 436 1111 446 Q1158 461 1163 465 L1173 463 1185 472 1219 489 Q1169 513 1016 509 Q880 508 838 496Z')
 hg.fillStyle='#777'
 for(const [dy,w] of [[-5,.12],[-3,.25],[-1,.35],[1,.65],[3,1]]){
  hg.setTransform(1,0,0,1,-812,dy-385)
  hg.globalAlpha=w;hg.fill(ridge)
 }
 function deadHill(a){
  if(a<.003)return
  g.save();g.globalCompositeOperation='color';g.globalAlpha=a;g.drawImage(hill,812,385);g.restore()
 }
 // Знамя над гребнем колышется у свободного края. Основание древка неподвижно.
 const line=document.createElement('canvas'),lg=line.getContext('2d')
 line.width=426;line.height=262
 function army(t,a,wind){
  if(a<.003)return
  const x=858,y=329,w=266,k=w/423,q=people.naturalWidth/1276
  lg.setTransform(1,0,0,1,0,0);lg.clearRect(0,0,426,262)
  const part=(u,v,b,h,z=0)=>lg.drawImage(people,(853+u)*q,(30+v)*q,b*q,h*q,u,v+z,b,h-z)
  part(0,99,423,160)
  drawBannerArmy(lg,people,q,t,wind)
  lg.globalCompositeOperation='destination-out'
  lg.drawImage(hill,(812-x)/k,(385-y)/k,428/k,136/k)
  lg.globalCompositeOperation='source-over'
  g.globalAlpha=a;g.drawImage(line,x,y,line.width*k,line.height*k);g.globalAlpha=1
  haze(993+32*cos(.28*t),411,378,39,a*.54)
  haze(959+40*sin(.42*t),448,277,36,a*.46)
  ash(986,403,502,323,Math.min(1,a*1.65))
 }
 function bronze(x,t,a,age){
  if(a<.003)return
  const ascent=ease(age/2.1),w=144+20*ascent
  haze(x,413,306,257,a*.72,wash)
  // Нижняя часть ствола пропадает в кроне. Из бронзовой кроны уходят птицы.
  const top=526-w*456/312+28*(1-ascent)
  g.save();g.beginPath();g.rect(x-100,160,200,348);g.clip()
  stamp(people,[131,419,312,456],x-w/2,top,w,a)
  g.restore()
  haze(x+cos(t*.45)*34,489,272,42,a*.8)
  for(let i=0;i<4;i++){
   const v=(age-.55-i*.37)%7/7
   if(v<=0)continue
   const dir=i%2?1:-1
   const bx=x+dir*((i<2?49:29)+171*v),by=top+(i<2?102:43)-140*Math.sin(v*1.7)
   bird(bx,by,19+3*cos(i),t*6.2+i,a*ease(v*12)*ease((1-v)*4),dir)
  }
 }
 function bird(x,y,w,phase,a,dir){
  const [u,v,c,h]=sin(phase)>.12?[510,421,71,47]:sin(phase)<-.21?[612,422,63,30]:[584,454,53,28]
  g.save();g.translate(x,y);g.scale(-dir,1);g.rotate(.16*sin(phase*.33))
  g.globalAlpha=clamp(a)
  g.drawImage(roll,u,v,c,h,-w/2,-w*h/c/2,w,w*h/c);g.restore()
 }
 function sacredHerd(f,t,a,age){
  if(a<.003)return
  const x=f.herd
  const v=a*ease((age-.43)/1.51)
  mountains(f,t,v,v,1)
  haze(x,500,164,50,a*.47,wash)
  stamp(people,[1230,447,517,414],x-40,461,79,a)
  haze(x+24*cos(.41*t),515,177,23,a*.53)
 }
 function mask(x,t,a,age){
  if(a<.003)return
  // Бронза остаётся в породе. Пелену над глазами раздвигает ветер.
  const y=139
  haze(x,226,523,230,a*.55,wash)
  stamp(people,[492,500,716,330],x-325,y,580,a*.98)
  haze(x+sin(.39*t)*72,y+180,713,102,a*.92)
  haze(x-70*sin(.28*t),y+99,568,59,a*(.34+.31*cos(.98*t)))
 }
 const fly=inkStork(water)
 function crane(f,x,t,a,age){
  if(a<.003)return
  // Птица проходит за хребет даже при оставленном на одном месте курсоре.
  const sec=reduce.matches?1.57:age,u=clamp(sec/8.1)
  const opacity=a*ease((1-u)*5)
  if(opacity<.003)return
  const w=Math.min(226,f.W*.36/f.k)*(1-.26*u)
  const bx=Math.min(x+141,(f.W-f.x)/f.k-.31*w)-u*706
  const by=Math.max(227,f.top+.47*w)+35*sin(u*4.9)-31*u
  gust(bx+56,by+9,431,119,opacity*.76,true)
  fly(g,bx,by,w,opacity*.85,sec)
  gust(bx+171*sin(t*.4),by+45,402,69,opacity*.57,false)
 }
 function crossing(x,t,a,age){
  if(a<.003)return
  const bridge=[2,524,583,275],w=198
  const u=reduce.matches?1:ease((age-.04)/.94)*ease((3.42-age)/1.52)
  // Один устой на ближнем берегу, другой на дальней косе. Отражение уходит под склон.
  g.save();g.translate(x,638);g.transform(1,-.114,0,1,0,0)
  reflect(water,bridge,-w/2,1,w,44,a*.94,t)
  stamp(water,bridge,-w/2,-91,w,u*a)
  haze(29*sin(t*.4),4,282,22,.58*a)
  g.restore()
  ash(x,608,408,276,Math.min(1,a*1.65))
 }
 function ferry(x,t,d,age){
  if(d<.003)return
  const bx=x+9*sin(t*.36)-17*Math.tanh(age/4),by=699+1.6*sin(.4*t)
  const v=ease((age-.36)/1.28)*d,boat=[1200,556,568,215]
  const shadow=bx-95-7*ease(age/5)
  wave(bx-39,by+2,43+12*sin(2*t),d*.69)
  reflect(water,boat,shadow,by+3,190,68,v,t)
  ash(x,by+35,405,112,Math.min(1,v*1.65))
  g.save();g.translate(bx,by+sin(1.47*t)*1.1);g.rotate(sin(t*1.13)*.013)
  g.globalAlpha=d
  g.drawImage(roll,80,411,383,149,-75,-44,150,58.4)
  g.restore()
 }
 function fishes(x,t,a,age,y){
  if(a<.003)return
  for(let i=0;i<3;i++){
   const z=age-.53*i
   if(z<0)continue
   const u=z%6/6,b=a*ease(u*8)*ease((1-u)*7)
   const xx=x+34-141*u+24*i,yy=y-5+7*i-31*Math.sin(Math.min(1,u*2.15)*Math.PI)-95*Math.max(0,u-.38)
   const lift=ease((u-.29)/.14)
   g.save();g.translate(xx,yy);g.rotate(.07+.64*ease((u-.21)/.25))
   stamp(water,[1234,128,518,225],-46,-19,94,b*(1-lift)*.92)
   g.restore()
   if(lift>0){
    const flight=lift*(u-.29)
    bird(xx,yy-173*flight,45-25*flight,t*7+i,b*lift,-1)
    wave(x-12+i*24,y-5+i*7,9+84*flight,b*(1-lift*.56))
   }
  }
 }
 function dragon(x,t,d,age){
  if(d<.003)return
  const v=ease(age/2.5),bx=x-185+49*(1-v),by=530+55*(1-v)+4*cos(t*.76)
  haze(bx+120,by+92,258,94,d*.58,wash)
  haze(bx+244,by+129,311,67,d*.5,wash)
  stamp(water,[598,500,587,319],bx,by,391,d)
  haze(x+46*cos(.5*t),699,423,67,d*.62)
  haze(x-46*sin(.31*t),640,380,43,d*.44)
 }
 // Три плана движутся с разной скоростью. У подошвы холмов струи
 // проскальзывают по низине, вблизи расходятся по сторонам от руки.
 function gust(x,y,w,h,alpha,flip,tilt=0){
  if(alpha<.005)return
  g.save();g.translate(x,y)
  g.transform(flip?-1:1,flip?-tilt:tilt,0,1,0,0)
  g.globalAlpha=clamp(alpha);g.drawImage(silk,-w*.5,-h*.5,w,h);g.restore()
 }
 function valleyFog(t,d,tail,s){
  // Медленный дальний перевал, низины за рощами, излучина реки.
  // Каждая гряда рождается на месте, тянется под ветром и сходит на нет.
  const bands=tail?[
   [978,505,465,43,.43,17,1],[1479,552,545,47,.48,18,3],
   [1150,623,482,39,.32,13,6],[1290,729,442,41,.37,15,2]
  ]:[
   [1103,285,731,87,.43,28,5],[1487,321,710,78,.39,29,6],
   [1134,403,650,55,.52,23,4],[1432,456,525,59,.44,20,7],
   [1132,563,570,62,.42,18,8],[1484,607,472,42,.35,18,4]
  ]
  for(const [x,y,w,h,a,period,i] of bands){
   for(let j=0;j<2;j++){
    const u=(t/period+i*.143+j*.5)%1
    const light=sin(Math.PI*u)**2
    const flow=(u-.5)*w*(tail?1.31:.87),lift=sin(u*6.28+i)*h*.14
    const distance=(s.y-y-lift)/165
    const force=d*ease(1-distance*distance)*ease(1-Math.abs(x+flow-s.x)/(.84*w))
    const pull=force*(s.wind*.13+18*sin(t+i))
    const rise=force*(35+25*s.stir)*Math.tanh(distance*5)
    gust(x+flow+pull,y+lift-rise,w*(.86+.25*u+.2*force),h*(1+.18*sin(6.28*u)+force*.38),
         a*light*(1+.42*d+.33*force),!!j,.021*sin(i)-rise*.0011)
   }
  }
 }
 function movingFog(f,s,t,depth){
  const a=s.demo||0,still=reduce.matches
  const idle=still?10:s.down?0:s.time-s.last
  const v=Math.max(depth*(still?.25:.14+.86*ease(1-idle/2.5)),a*.91)
  if(v<.002)return
  const x=depth?s.x:1268-86*a,y=depth?s.y:515+50*a
  const w=clamp(185/f.k,231,350),speed=clamp(Math.abs(s.wind)/480)
  const side=Math.tanh(s.wind/120)
  const slip=clamp(s.wind/4,-92,92)
  // При взмахе воздух стекает с пройденных точек. Отдельные пряди
  // по инерции расправляются и оседают вдоль земли.
  if(depth>.01){
   for(const p of s.trail){
    const u=(s.time-p.t)/2.05
    if(u<1){
     const x0=p.x+p.vx*(1-(1-u)**3)+48*u
     const y0=p.y+13*sin(3*u+p.phase)+34*u*u
     gust(x0,y0,w*(.66+.78*u),72-33*u,depth*.53*(1-ease(u)),p.vx>0,p.slope*(1-u)**3)
    }
   }
  }
  const drift=16*sin(.72*t)+Math.min(idle,3)*21
  haze(x+drift-slip*.36,y,w*1.35,128,v*.30,wash)
  for(let j=0;j<2;j++){
   const k=j?1:-1,b=t*.71+2.9*j
   // По обе стороны остаётся небольшая лакуна в точке касания.
   const offset=(k*48+38*sin(b)-slip*.45)
   gust(x+offset+drift,y+k*(35+10*cos(b)+11*s.stir),w*(1.31+.35*speed),68+23*sin(.85*b),v*.89,!!j,-.057*cos(b))
   gust(x-offset+drift-slip,y+k*(25+9*sin(b*1.36)),w*.97,42+11*cos(b),v*.61,!j,.039*sin(b))
  }
  gust(x+side*55+drift-slip*.37,y+7*sin(t),w*1.28,41,.21*v,false)
 }
 return function paint(f,s){
  const still=reduce.matches,t=still?0:s.time,d=ease(s.depth)
  const v=key=>ease(s.scenes[key].v)
  const age=key=>still?2.55:Math.max(0,s.time-s.scenes[key].start)
  const X=key=>s.spots[key][0]
  const meet=v('home'),ranks=v('ranks'),deer=v('deer'),tree=v('grove'),towns=v('village')

  const cue=still||!s.active||s.visible[2]&&s.visible[2]!=='home'?0:s.hints===1&&s.time-s.first<9?ease((s.time-s.first-.54)/.87)*ease((9-s.time+s.first)/1.45):0
  // Вне чёрно-белых видений сохраняем собственные краски свитка.
  const wind=sin(t*.42)
  valleyFog(t,d,false,s)
  movingFog(f,s,t,d)
  deadHill(ranks)
  f.herd=X('deer')
  mask(X('face'),t,v('face'),age('face'))
  sacredHerd(f,t,deer,age('deer'))
  town(t,towns)
  army(t,ranks,s.wind)
  bronze(X('grove'),t,tree,age('grove'))
  flock(f,t,s,Math.max(towns,v('crane')))
  const glimpse=towns*ease((age('village')-1.6)/1.8)*.46*(1-Math.max(deer,v('face')))
  crane(f,X('crane'),t,Math.max(v('crane'),glimpse),v('crane')?age('crane'):Math.max(0,age('village')-1.6))
  crossing(X('bridge'),t,v('bridge'),age('bridge'))
  dragon(X('dragon'),t,v('dragon'),age('dragon'))
  const march=v('march')
  if(march>.002){
   procession(f,t,s,march)
   ash(f.center,648,f.width*1.98,236,Math.min(1,march*1.65))
  }
  fishes(X('carp'),t,v('carp'),age('carp'),s.spots.carp[1])
  ferry(X('ferry'),t,v('ferry'),age('ferry'))
  valleyFog(t,d,true,s)
  family(f,t,meet,cue,age('home'))
  // Медленные сигналы вокруг открытой области. Каждый знак совпадает с жестом находки.
  if(d>.003&&!still){
   const q=t%13
   if(!s.found.has('ferry')&&q<2.8)wave(X('ferry'),715,9+q*18,d*Math.sin(Math.PI*q/2.8))
   if(!s.found.has('village')&&q>2.8&&q<6.8)light(X('village')+24,378,8,d*Math.sin((q-2.8)*Math.PI/4))
   if(!s.found.has('ranks')&&q>7&&q<10.5)haze(X('ranks')+24*wind,430-(q-7)*24,345,57,d*Math.sin((q-7)*Math.PI/3.5))
  }
 }
}

function mountMounds(canvas,art,reduce){
 const host=canvas.parentElement,body=document.body,g=canvas.getContext('2d')
 const model=veil(),s=model.s,atlas=document.createElement('canvas'),paper=atlas.getContext('2d')
 const calm=(navigator.hardwareConcurrency||6)<=4||navigator.deviceMemory<=4||navigator.connection?.saveData
 const layers=['Роща','Берега','Возвращение','Переправа'].map(name=>{
  const img=new Image();img.decoding='async';img.src='Арт/'+name+'.webp?v=shue4bf5cc370';return img
 })
 const paint=painting(g,...layers,reduce)
 let on=false,gone=false,f,ratio=1,last=0,raf=0,pointer=null,quiet=false,ready=false,guideAt=0
 const visible=()=>on&&!gone&&!document.hidden&&body.dataset.sheet!=='full'&&!body.hasAttribute('data-page')
 const style=document.createElement('style')
 style.textContent=`
 body[data-shu-water][data-layout=moon] #view,body[data-shu-water][data-layout=moon]::after,body[data-shu-water][data-layout=moon] #miniToggle{opacity:0!important;visibility:hidden!important;pointer-events:none!important}
 @media(prefers-reduced-motion:no-preference){body[data-layout=moon]:has(.shu-spot):not(:has(aside.settling)) :is(#view,#miniToggle),body[data-layout=moon]:has(.shu-spot):not(:has(aside.settling))::after{transition:opacity .42s,visibility .42s}}
 .painted-scroll button.shu-spot{display:block;position:absolute;box-sizing:border-box;padding:0;pointer-events:none;background:none;border:0;box-shadow:none;border-radius:49%;user-select:none}
 .painted-scroll button.shu-spot[hidden]{display:none}
 .painted-scroll button.shu-spot:focus-visible{outline:2px solid #783230;outline-offset:1px}
 .painted-scroll canvas.shu-fog{pointer-events:auto;cursor:default;touch-action:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
 `
 const live=document.createElement('span')
 live.setAttribute('role','status')
 live.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);pointer-events:none'
 host.append(style,live)
 canvas.setAttribute('aria-hidden','true')
 const buttons={}
 function controls(){
  // Врезка остаётся доступной при простом проходе мыши к ней.
  const exploring=!s.hover||s.time-s.first>.5&&s.hints&&s.time-s.last<3.6
  const hide=!!(visible()&&f.overlap&&(exploring&&(s.active||s.depth>.16)||f.cover))
  if(quiet!==hide){quiet=hide;body.toggleAttribute('data-shu-water',hide)}
 }
 let settle
 function settleStill(){
  clearTimeout(settle)
  if(!reduce.matches||!s.active||pointer||!visible())return
  settle=setTimeout(()=>{
   if(!gone&&!pointer&&visible()&&reduce.matches){model.clear(true);live.textContent='';draw()}
  },12500)
 }
 function show(key){
  if(!ready||!visible()||pointer)return
  const [x,y,,,message]=s.spots[key]
  s.hover=false;model.aim(x,y);model.update(0,reduce.matches);live.textContent=message
  settleStill();draw()
 }
 function place(key,X,Y,w,h,message){
  let b=buttons[key]
  if(!b){
   b=buttons[key]=document.createElement('button')
   b.type='button';b.className='shu-spot shu-'+key
   b.setAttribute('aria-label',message)
   b.onclick=()=>show(key)
   host.append(b)
  }
  const {W,H,x,y,k}=f
  const width=clamp(w*k,46,W),height=clamp(h*k,46,H)
  b.hidden=!ready||x+X*k<0||x+X*k>W||y+Y*k<0||y+Y*k>H
  b.style.width=width+'px';b.style.height=height+'px'
  b.style.left=clamp(x+X*k-width/2,0,W-width)+'px';b.style.top=clamp(y+Y*k-height/2,0,H-height)+'px'
 }
 function fit(){
  if(!visible())return
  const {clientWidth:W,clientHeight:H}=host
  if(!W||!H)return
  const phone=body.hasAttribute('data-sheet')
  const compact=W<innerWidth-1||H<innerHeight-1
  const v=valleyFrame(W,H,phone,compact)
  if(f&&['W','H','x','y','k','phone'].every(key=>f[key]===v[key])&&f.loaded===ready)return
  f=v;f.loaded=ready;model.fit(f)
  ratio=Math.min(devicePixelRatio,calm?1.38:1.75,Math.sqrt((calm?820000:1610000)/(W*H)),1960/W)
  const {x,y,k}=f
  atlas.width=canvas.width=Math.round(W*ratio);atlas.height=canvas.height=Math.round(H*ratio)
  paper.setTransform(ratio,0,0,ratio,0,0)
  if(x>0){
   const edge=x+384*k
   paper.drawImage(art,0,0,385,887,0,y,edge+k,887*k)
   paper.drawImage(art,384,0,1390,887,edge,y,1390*k,887*k)
  }else paper.drawImage(art,x,y,1774*k,887*k)
  for(const key in s.spots)place(key,...s.spots[key])
  const view=document.querySelector('#view')?.getBoundingClientRect(),b=host.getBoundingClientRect()
  const covers=(u,v)=>view&&view.width&&view.left-b.left<x+u*k&&view.top-b.top<y+v*k
  f.overlap=phone||covers(1580,799)
  f.cover=ready&&covers(1293,539)
  draw()
 }
 function point(e){
  const r=canvas.getBoundingClientRect()
  return [clamp((e.clientX-r.left-f.x)/f.k,655,1774),clamp((e.clientY-r.top-f.y)/f.k,0,886)]
 }
 function claim(e){
  const [x,y]=point(e)
  const moved=!pointer.held&&(e.clientX!==pointer.x||e.clientY!==pointer.y)
  if(moved&&!reduce.matches)model.aim(...point({clientX:pointer.x,clientY:pointer.y}))
  const drag=(pointer.held||moved)&&!reduce.matches
  pointer.held=true;s.down=true;model.aim(x,y,drag)
  if(reduce.matches){model.update(0,true);draw()}
 }
 canvas.onpointerdown=e=>{
  if(!ready||!visible()||!e.isPrimary||e.button!==0||pointer)return
  const [x,y]=point(e)
  s.hover=false
  const fog=Math.hypot((x-s.x)/178,(y-s.y)/109)<1
  // Туман захватывается сразу. На свободном месте быстрый поперечный свайп листает атлас.
  const held=e.pointerType==='mouse'||!f.phone||fog
  pointer={id:e.pointerId,x:e.clientX,y:e.clientY,start:performance.now(),held:false}
  canvas.setPointerCapture(e.pointerId)
  if(held){e.stopPropagation();claim(e)}
 }
 function leave(){
  if(!s.hover||pointer)return
  s.hover=false;s.active=false;s.focus='';s.last=-90
  if(reduce.matches){model.clear(true);draw()}
 }
 canvas.onpointerleave=leave
 canvas.onpointermove=e=>{
  if(!pointer&&e.pointerType==='mouse'&&e.buttons===0&&ready&&visible()&&f){
   const [x,y]=point(e)
   if(s.hover&&s.tx===x&&s.ty===y)return
   const flow=s.hover&&s.time-s.last<.46&&!reduce.matches
   s.hover=true
   model.aim(x,y,flow)
   if(reduce.matches){model.update(0,true);draw();settleStill()}
   return
  }
  if(!pointer||e.pointerId!==pointer.id)return
  if(!pointer.held){
   const dx=Math.abs(e.clientX-pointer.x),dy=Math.abs(e.clientY-pointer.y)
   if(dx>Math.max(12,1.5*dy)&&performance.now()-pointer.start<160)pointer.swipe=true
   if(pointer.swipe||Math.max(dx,dy)<6)return
  }
  claim(e)
 }
 function release(e,cancel=false){
  if(!pointer||e&&pointer.id!==e.pointerId)return
  if(!cancel&&!pointer.swipe){
   claim(e);e.stopPropagation()
   model.update(0,reduce.matches)
  }
  const id=pointer.id
  s.down=false;pointer=null
  if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id)
  settleStill();if(!cancel)draw()
 }
 canvas.onpointerup=e=>release(e)
 canvas.onpointercancel=canvas.onlostpointercapture=e=>release(e,true)
 canvas.oncontextmenu=e=>{if(pointer)e.preventDefault()}
 function guide(){
  s.demo=0
  if(s.down||pointer||s.active||s.depth>.02||s.hints)return
  const t=reduce.matches?1.6:(s.time-guideAt-(f.phone?0:.32))%16
  if(t<0||t>4.5)return
  const a=reduce.matches?1:ease((t+.06)/.39)*ease((4.5-t)/.86)
  const u=ease((t-.85)/2.28),x=1268-86*u,y=518+50*u
  if(!reduce.matches)s.demo=(.43+.57*u)*a
  return {x,y,a,z:clamp(f.W/1030,.87,1.32)*(1-.12*Math.sin(Math.PI*u))}
 }
 function draw(){
  if(!visible()||!f)return
  g.setTransform(1,0,0,1,0,0);g.drawImage(atlas,0,0)
  if(!ready)return
  g.setTransform(ratio*f.k,0,0,ratio*f.k,ratio*f.x,ratio*f.y)
  const hand=guide()
  paint(f,s)
  controls()
  if(hand){
   g.save();g.setTransform(ratio,0,0,ratio,0,0)
   scrollHand(g,f.x+hand.x*f.k,f.y+hand.y*f.k,hand.z,hand.a*.95)
   g.restore()
  }
 }
 function tick(now){
  if(!visible())return
  const gap=s.down||s.time-s.last<1.6?31:s.depth>.01?46:68
  if(!last||now-last>=Math.max(gap,calm?50:0)){
   const dt=last?Math.min(.135,(now-last)/1000):0
   last=now
   if(pointer&&!pointer.held&&!pointer.swipe&&performance.now()-pointer.start>180){
    pointer.held=true;s.down=true
    model.aim(...point({clientX:pointer.x,clientY:pointer.y}))
   }
   model.update(dt,false);draw()
  }
  raf=requestAnimationFrame(tick)
 }
 function resume(){
  cancelAnimationFrame(raf);clearTimeout(settle);raf=0;last=0
  host.setAttribute('aria-hidden',String(!visible()))
  if(!visible()){
   if(quiet){body.removeAttribute('data-shu-water');quiet=false}
   release(null,true);leave();return
  }
  fit()
  if(reduce.matches&&f){model.update(0,true);settleStill()}
  draw()
  if(!reduce.matches&&ready)raf=requestAnimationFrame(tick)
 }
 const watch=new MutationObserver(resume)
 watch.observe(body,{attributes:true,attributeFilter:['data-sheet','data-page']})
 Promise.all(layers.map(img=>img.decode())).then(()=>{
  if(gone)return
  ready=true;guideAt=s.time;canvas.classList.add('shu-fog');resume()
 }).catch(()=>{if(!gone)resume()})
 function back(e){
  if(!ready||!visible()||pointer||!s.active||e.key!=='Escape'||e.defaultPrevented||document.querySelector('dialog[open]'))return
  e.preventDefault();e.stopPropagation()
  model.clear(reduce.matches);live.textContent='';draw()
 }
 document.addEventListener('keydown',back,true)
 const cancel=()=>{release(null,true);leave()}
 window.addEventListener('blur',cancel)
 reduce.addEventListener('change',resume)
 return {frame:fit,switchMode:enabled=>{on=enabled;resume()},dispose(){
  gone=true;clearTimeout(settle);watch.disconnect();cancelAnimationFrame(raf);release(null,true)
  document.removeEventListener('keydown',back,true)
  canvas.onpointerleave=canvas.oncontextmenu=canvas.onpointerup=canvas.onpointerdown=canvas.onpointermove=canvas.onpointercancel=canvas.onlostpointercapture=null
  canvas.classList.remove('shu-fog')
  window.removeEventListener('blur',cancel);reduce.removeEventListener('change',resume)
  if(quiet)body.removeAttribute('data-shu-water')
  for(const b of Object.values(buttons))b.remove()
  live.remove();style.remove();atlas.width=atlas.height=1
 }}
}

return mountMounds})()