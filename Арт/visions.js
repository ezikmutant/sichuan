// Живопись внутри статьи. Одна сцена и один цикл на текущую карточку.
const vision=(()=>{
 document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
 <filter id="silkBalance" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
 <feColorMatrix in="SourceGraphic" result="ochre" values="0 0 0 0 0  0 .30 -.30 0 0  0 1.26 -1.26 0 0  0 0 0 1 0"/>
 <feComposite in="SourceGraphic" in2="ochre" operator="arithmetic" k2="1" k3="1"/>
 <feColorMatrix values=".68 .32 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"/>
 <feComponentTransfer><feFuncR type="linear" slope="1.11"/><feFuncG type="linear" slope="1.13"/><feFuncB type="linear" slope="1.13"/></feComponentTransfer>
 </filter></defs></svg>`)
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const scenes={
  chengdu:['cities',0,.73],kangding:['cities',1,.76],
  sanxingdui:['mounds',0,.69,true],huanglong:['spirits-pair',1,.72],
  jiuzhaigou:['dawn',0,679/960],emei:['emei',0,0.68,true],
  siguniang:['snow',0,.66],gongga:['snow',1,.67],
  tagong:['tibet',0,.79],yading:['tibet',1,.68],
  hailuo:['water',0,.74],leshan:['leshan-ink',0,0.50,true],
  zigong:['zigong-ink',0,0.73,true],qingcheng:['salt',1,.74],tears:['gorge',0,0.67,true]
 }
 const has=id=>Object.hasOwn(scenes,id)
 const width=()=>Math.min(510,Math.max(360,innerWidth*.32))
 let dispose,layout="scroll",onLayout=null,setLayout=null
 // Два края одной заливки. Влага опережает пигмент, волокна бумаги неподвижны.
 function inkSwitch(group,triple=false){
  const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d')
  sheet.width=560;sheet.height=112;sheet.setAttribute('aria-hidden','true')
  group.prepend(sheet)
  const stops=triple?[[-14,155],[151,344],[340,573]]:[[-14,243],[237,573]]
  const edges=stops[layout==='moon'?1:0].slice(),velocity=[0,0]
  let raf=0,last=0,target=edges
  const soft=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
  const pigment=ctx.createLinearGradient(0,0,9,112)
  pigment.addColorStop(0,'#912f38');pigment.addColorStop(.4,'#701323');pigment.addColorStop(.87,'#611021');pigment.addColorStop(1,'#832336')
  const rows=Array.from({length:113},(_,y)=>[
   Math.sin(y*.08)+.53*Math.cos(y*.21)+.22*Math.sin(y*.52)+.12*Math.sin(y*2.7),
   Math.sin(y*.11+1)+.47*Math.sin(y*.18)+.21*Math.sin(y*.65)+.16*Math.cos(y*2.1)])
  function drawInk(){
   const [l,r]=edges
   ctx.clearRect(0,0,560,112)
   for(let layer=0;layer<4;layer++){
    const bleed=[16,8,3,0][layer]
    ctx.globalAlpha=[.13,.24,.46,1][layer];ctx.fillStyle=pigment
    ctx.beginPath()
    for(let edge=0;edge<2;edge++){
     const x=edges[edge],wave=Math.min(1,Math.abs(velocity[edge])/900),sign=edge?1:-1
     for(let j=0;j<=112;j++){
      const y=edge?j:112-j,dy=(y-55)/55
      const curl=rows[y][edge]*(3+wave*8+bleed*.23)+wave*32*(.48-dy*dy)
      ctx.lineTo(x+sign*(bleed+curl),y)
     }
    }
    ctx.closePath();ctx.fill()
   }
   if(triple){
    group.querySelectorAll('button').forEach((b,i)=>{
     const center=[86,245,442][i]
     b.style.setProperty('--cover',soft((center-l+18)/36)*soft((r-center+18)/36))
    })
    return
   }
   group.style.setProperty('--map-lit',1-soft((l-99)/58))
   group.style.setProperty('--scene-lit',soft((r-358)/80))
  }
  // Два непрерывных фронта. Смена цели сохраняет положение и скорость обоих.
  function advance(now){
   const dt=Math.max(0,Math.min(.05,(now-last)/1000))
   last=now
   const forward=target[0]+target[1]>edges[0]+edges[1]
   let moving=false
   for(let i=0;i<2;i++){
    const k=(i===1)===forward?12:9
    const d=edges[i]-target[i],v=velocity[i],c=v+k*d,fade=Math.exp(-k*dt)
    edges[i]=target[i]+(d+c*dt)*fade
    velocity[i]=(v-k*c*dt)*fade
    if(Math.abs(edges[i]-target[i])>.12||Math.abs(velocity[i])>1)moving=true
   }
   if(!moving){edges.splice(0,2,...target);velocity.fill(0)}
   drawInk()
   raf=moving?requestAnimationFrame(advance):0
  }
  drawInk()
  return mode=>{
   if(!mode){cancelAnimationFrame(raf);raf=0;return}
   target=stops[mode==='dream'?2:mode==='moon'?1:0]
   if(reduce.matches){
    cancelAnimationFrame(raf);raf=0;edges.splice(0,2,...target);velocity.fill(0);drawInk()
   }else if(!raf){last=performance.now();raf=requestAnimationFrame(advance)}
  }
 }
 function stop(){dispose?.();dispose=null}
 function start(id,mode){
  if(mode==='scroll'||mode==='moon')layout=mode
  const previous=layout==='moon'&&document.querySelector('.painted-scroll canvas.scene-ready')
  stop()
  if(!has(id))return
  const [file,half,focus,single]=scenes[id],art=new Image()
  art.src='Арт/слои/'+file+'.webp?v=20261216k'
  const lake=id==='jiuzhaigou',box=document.createElement('div')
  box.className='painted-scroll';box.setAttribute('aria-hidden','true')
  document.body.prepend(box)
  const c=document.createElement('canvas'),g=c.getContext('2d')
  const still=document.createElement('canvas'),ctx=still.getContext('2d')
  if(previous){previous.getAnimations().forEach(a=>a.cancel());previous.style.animation='none';box.append(previous);c.style.animation='none'}
  box.append(c)
  // Баланс бумаги. Выделяем охристую составляющую, сохраняя холодную тушь.
  if(!single)c.style.filter='url(#silkBalance)'
  let cancelEvent
  const controls=document.createElement('div')
  controls.className='vision-tools'
  controls.innerHTML='<div role="group" aria-label="Режим просмотра"><button data-layout="scroll">Карта</button><button data-layout="moon">Панорама</button></div>'
  document.body.append(controls)
  const tint=document.querySelector(".atlasModes")?()=>{}:inkSwitch(controls.firstChild)
  setLayout=change
  function change(mode){
   layout=mode;document.body.dataset.layout=mode
  if(onLayout)onLayout(mode)
   for(const b of controls.querySelectorAll('[data-layout]'))b.setAttribute('aria-pressed',String(b.dataset.layout===mode))
   mapTabbable(true)
   cancelEvent?.()
   if(mode==='scroll')cancelEvent=arrival(id)
  }
  change(layout)
  controls.firstChild.onclick=e=>{
   if(!e.target.dataset.layout||layout===e.target.dataset.layout)return
   tint(e.target.dataset.layout);change(e.target.dataset.layout);world3D?.grade(id);fit();resume();focusPlace(true)
  }
  let frame=0,last=0,elapsed=0,w=0,h=0,alive=true,ready=false
  let ox=0,oy=0,unit=1,paint
  function render(t){
   g.drawImage(still,0,0)
   g.save();g.translate(ox,oy);g.scale(unit,unit)
   details(g,id,t,still,ox,oy,unit,paint)
   g.restore()
   if(lake){
    const line=Math.max(0,Math.round(oy+164*unit))
    for(let y=line;y<h;y+=2){
     const f=(y-line)/(h-line),dx=w*f*(.006*Math.sin(y*.15+t*2.6)+.004*Math.sin(y*.049-t*1.6))
     g.drawImage(still,0,y,w,2,dx,y,w,2)
    }
    for(let i=0;i<4;i++){
     const u=(t/5.5+i*.25)%1
     g.beginPath();g.ellipse(ox+663*unit,oy+191*unit,122*unit*u,19*unit*u,0,0,Math.PI*2)
     g.strokeStyle='rgba(255,230,159,'+(.43*Math.sin(Math.PI*u)*(1-u))+')'
     g.lineWidth=h*.003;g.stroke()
    }
   }else{
    g.save();g.globalCompositeOperation='screen';g.globalAlpha=id==='tears'||id==='emei'?0:.24
    for(let i=0;i<10;i++){
     g.save();g.translate(w*((i*.383+t*.023)%1.8-.4),h*(.63+.14*Math.cos(i*13+t*.23)))
     g.scale(w*.38,h*(.12+.05*Math.sin(i*2)))
     const mist=g.createRadialGradient(0,0,0,0,0,1)
     mist.addColorStop(0,'#ffefd871');mist.addColorStop(1,'#ffefdf00')
     g.fillStyle=mist;g.fillRect(-1,-1,2,2);g.restore()
    }
    g.restore()
    if(id!=='emei'){atmosphere(g,id,t,w,h);return}
    for(let i=0;i<19;i++){
     const u=(i*.618+t*(.07+.022*Math.cos(i)))%1
     g.save();g.translate(w*((i*.383)%1+.05*Math.sin(t*.8+i)),h*(1.1-1.24*u));g.rotate(t*.85+i)
     const r=(.004+i%7*.0016)*h;g.scale(1,.65+.3*Math.sin(i+t*2))
     g.fillStyle='#fff7d9de'
     for(let j=0;j<(i%5?1:5);j++){g.rotate(1.257);g.beginPath();g.ellipse(0,r*.58,r*.32,r*.65,0,0,Math.PI*2);g.fill()}
     g.restore()
    }
   }
  }
  function fit(){
   if(!alive||!ready||!box.clientWidth)return

   const ratio=Math.min(devicePixelRatio,1.5,1920/box.clientWidth)
   w=still.width=c.width=Math.round(box.clientWidth*ratio)
   h=still.height=c.height=Math.round(box.clientHeight*ratio)
   const W=art.width,H=art.height/(single?1:2)-6
   // Врезка неподвижна. Кадрируем правый берег с учётом её реальной ширины.
   const subject={chengdu:.753,hailuo:.76,tagong:.75,leshan:.746}[id]
   const compact=box.clientWidth<innerWidth-1||box.clientHeight<innerHeight-1
   const frameRight=!compact&&subject&&innerWidth>900&&w>h&&layout==='moon'
   const safe=frameRight?Math.max(.62,view.getBoundingClientRect().left/innerWidth-.024):1
   const sw=Math.min(W,H*w/h,frameRight?W*(1-subject)/(1-safe):W)
   const sh=sw*h/w
   const sx=frameRight?Math.min(W-sw,Math.max(0,W*subject-sw*safe)):Math.max(0,Math.min(W-sw,W*focus-sw*(compact?(lake?.41:.48):w<h?.5:lake?.565:.715)))
   const sy=(H-sh)*(frameRight?.96:id==='zigong'?.82:lake?.22:.42)
   unit=W*w/sw/(lake?960:480);ox=-sx*w/sw;oy=-(sy+3)*h/sh
   if(!compact&&id==='qingcheng'&&innerWidth>900&&w>h&&layout==='moon'){
    // Дополнительный план дымки справа. Журавли целиком левее края врезки.
    const right=view.getBoundingClientRect().left/innerWidth-.03
    ox=right*w-438*unit
    const edge=ox+480*unit
    const back=art.width/480
    ctx.drawImage(art,back*15,art.height/2+3+sy,back*161,sh,edge-53*unit,0,w-edge+53*unit,h)
    const front=document.createElement('canvas');front.width=w;front.height=h
    const f=front.getContext('2d')
    f.drawImage(art,0,art.height/2+3+sy,W,sh,ox,0,480*unit,h)
    const blend=f.createLinearGradient(edge-42*unit,0,edge,0)
    blend.addColorStop(0,'black');blend.addColorStop(1,'transparent')
    f.globalCompositeOperation='destination-in';f.fillStyle=blend;f.fillRect(0,0,w,h)
    ctx.drawImage(front,0,0)
   }else ctx.drawImage(art,sx,half*art.height/2+3+sy,sw,sh,0,0,w,h)
   ctx.save();ctx.translate(ox,oy);ctx.scale(unit,unit);paint.clear(ctx);ctx.restore()
   render(elapsed)
   c.className="scene-ready"
   if(previous&&previous.isConnected){
    box.append(previous)
    if(reduce.matches)previous.remove()
    else previous.animate([{opacity:1},{opacity:0}],{duration:540}).onfinish=()=>previous.remove()
   }
  }
  function tick(now){
   if(now-last>=(id==='kangding'||id==='zigong'?15:50)){elapsed+=Math.min(id==='kangding'?42:100,now-last)/1000;last=now;render(elapsed)}
   frame=requestAnimationFrame(tick)
  }
  function resume(){
   cancelAnimationFrame(frame)
   if(layout==="moon"&&alive&&ready&&!document.hidden&&!reduce.matches){last=performance.now();frame=requestAnimationFrame(tick)}
  }
  const observer=new ResizeObserver(fit);observer.observe(box)
  reduce.addEventListener('change',resume);document.addEventListener('visibilitychange',resume)
  dispose=()=>{tint();cancelEvent?.();alive=false;cancelAnimationFrame(frame);observer.disconnect();controls.remove();box.remove();delete document.body.dataset.layout
   reduce.removeEventListener('change',resume);document.removeEventListener('visibilitychange',resume)}
  const boats=new Image(),wheel=new Image(),stand=new Image()
  if(id==='zigong'){wheel.src='Арт/слои/zigong-wheel.webp';stand.src='Арт/слои/zigong.webp'}
  if(id==='leshan')boats.src='Арт/слои/leshan.webp'
  Promise.all([art.decode(),id==='leshan'?boats.decode():null,id==='zigong'?Promise.all([wheel.decode(),stand.decode()]):null]).then(()=>{if(alive){paint=paintLayers(id,art,boats,wheel,stand);ready=true;fit();resume()}}).catch(()=>{if(alive){console.error('Не загружена панорама',file);change('scroll');focusPlace()}})
 }
 return {inkSwitch,start,stop,has,width,layout:()=>layout,setLayout:m=>setLayout&&setLayout(m),onChange:f=>{onLayout=f}}
})()

// Координаты события совпадают с экранной проекцией знака, включая поворот карты.
function arrival(id){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const layer=document.createElement('canvas'),g=layer.getContext('2d')
 layer.width=900;layer.height=600;layer.className='arrival';layer.setAttribute('aria-hidden','true')
 marks.prepend(layer)
 const point=points[current],start=performance.now()
 let raf,last=-100
 function clear(){cancelAnimationFrame(raf);layer.remove()}
 function tick(now){
  const t=(now-start)/1000
  if(t>5.6&&id!=="tears")return clear()
  layer.style.transform=point.style.transform
  layer.hidden=point.style.display==='none'
  if(now-last>32){
   last=now;g.clearRect(0,0,900,600)
   g.globalAlpha=Math.min(1,t/1.15,id==="tears"?1:(5.6-t)/1.9)
   mapInk(g,id,t)
  }
  raf=requestAnimationFrame(tick)
 }
 raf=requestAnimationFrame(tick);return clear
}

function atmosphere(g,id,t,w,h){
 g.save();g.scale(w/900,h/600)

 const rain=id==='tears',snow=['siguniang','gongga'].includes(id)
 const ink='#fff3cf'
 const count=rain?185:snow?135:0
 for(let i=0;i<count;i++){
  const u=(i*.618034+t*(rain?.36+.033*(i%6):snow?.15+.08*Math.sin(i):.092+.03*Math.sin(i)))%1
  let x=900*((i*.75487766+(rain?.002:.09)*Math.sin(t+i)+2-(snow||rain?u*.16:0))%1),y=600*(rain||snow?u:1-u)
  g.save();g.translate(x,y);g.globalAlpha*=Math.sin(Math.PI*u)
  if(rain){g.strokeStyle='#deebf241';g.lineWidth=1;g.beginPath();g.moveTo(0,0);g.lineTo(-1.5-i%3*.45,6+i%6);g.stroke()}
  else{
   g.rotate(i+t);g.fillStyle=snow?'#ffffffca':ink
   g.beginPath();g.ellipse(0,0,id==='emei'?12:snow?1+i%3:1.5+i%4,id==='emei'?5:snow?1.1:1.8,0,0,Math.PI*2);g.fill()
  }
  g.restore()
 }
 g.restore()
}

// Небольшие мазки на карте. Никаких световых заливок поверх рельефа.
function mapInk(g,id,t){
 const dark=document.body.classList.contains('night')
 const pale=dark?'#b4c6c7':'#f3f1e7',ink=dark?'#acc4c5':'#3e5b58'
 const rust=dark?'#c9866e':'#894b39',water=dark?'#96bdc3':'#406f70'
 const wave=['jiuzhaigou','leshan','zigong'].includes(id)
 const snow=['gongga','siguniang'].includes(id)
 const steam=id==='hailuo',wind=id==='tagong',rain=id==='tears'
 g.save();g.translate(450,300);g.lineCap='round'
 story(g,id,t,true)
 // Неровный силуэт тонкой гряды тумана, концы сходят на нет.
 if(steam||wind)for(let i=0;i<(steam?7:4);i++){
  const u=(t*.15+i*.373)%1
  const x=(i%2?1:-1)*(65+21*Math.sin(i*12))+(u-.5)*(wind?430:115)
  const y=steam?54-175*u:Math.sin(i*9+1)*72+9*Math.sin(t+i)
  g.save();g.translate(x,y);g.rotate(steam?-.55:-.073)
  g.globalAlpha*=Math.sin(u*Math.PI)*(steam?.29:.17)
  g.fillStyle=pale;g.filter='blur(3px)'
  g.beginPath();g.moveTo(-146,2);g.bezierCurveTo(-75,-3,-50,-15,-11,-7)
  g.bezierCurveTo(23,-17,43,-2,148,-5);g.bezierCurveTo(75,1,7,14,-146,2);g.fill();g.restore()
 }
 if(wave||rain){
  for(let i=0;i<(rain?9:4);i++){
   const u=(t*(rain?.57:.24)+i*.237)%1
   const r=(rain?34:155)*u+7
   g.save();g.translate(rain?Math.sin(i*43)*152:12,rain?44+35*Math.cos(i*11):50)
   g.rotate(-.07);g.globalAlpha*=Math.sin(u*Math.PI)*.65
   g.strokeStyle=id==='zigong'?rust:water
   g.lineWidth=2.2-u;g.beginPath()
   g.ellipse(0,0,r,r*.21,0,.24+i*.15,2.7)
   g.moveTo(-r*.96,-r*.059);g.ellipse(0,0,r,r*.21,0,3.43,5.67-i*.05)
   g.stroke();g.restore()
  }
 }
 if(snow||rain||id==='emei'){
  for(let i=0;i<(rain?92:55);i++){
   const u=(t*(rain?.51+.04*(i%4):.21)+i*.618)%1
   const x=355*((i*.7549)%1-.5)-u*44+Math.sin(t+i)*(rain?1:24)
   g.save();g.translate(x,(u-.56)*219);g.globalAlpha*=(rain?.32:.68)*Math.sin(u*Math.PI)
   g.strokeStyle=rain?ink:pale;g.lineWidth=rain?1.2:2
   g.beginPath();g.moveTo(0,0);g.lineTo(rain?-2:2,rain?9:2);g.stroke()
   if(id==='emei'){g.rotate(i+t);g.fillStyle=i%3?pale:rust;g.beginPath();g.ellipse(0,0,5,2,0,0,Math.PI*2);g.fill()}
   g.restore()
  }
 }
 if(id==='qingcheng'){
  for(let i=0;i<3;i++){
   const u=t*.22-i*.085
   g.save();g.translate(470*u-188,-42-66*u+i*19);g.globalAlpha*=.79
   g.strokeStyle=ink;g.lineWidth=2
   const flap=10*Math.sin(4*t+i)
   g.beginPath();g.moveTo(-16,flap);g.quadraticCurveTo(-7,flap-5,0,1)
   g.quadraticCurveTo(6,flap-4,14,flap);g.stroke()
   if(id==='qingcheng'){g.strokeStyle=pale;g.beginPath();g.moveTo(-8,2);g.lineTo(12,-2);g.lineTo(16,-5);g.stroke()}
   g.restore()
  }
 }
 if(id==='sanxingdui'){
  for(let i=0;i<3;i++){
   g.save();g.globalAlpha*=.38+.28*Math.sin(t*2+i)
   g.translate((i-1)*63,-68-30*Math.sin(i*1.6)-7*Math.sin(t+i))
   g.fillStyle=dark?'#dfcaa3':'#796140';g.beginPath()
   for(let j=0;j<8;j++){const r=j%2?2:9;g.lineTo(r*Math.cos(j*.7854),r*Math.sin(j*.7854))}
   g.fill();g.restore()
  }
 }
 g.restore()
}

// Сюжеты из текстов карточек. Единица координат — мазок в локальном рисунке.
function story(g,id,t,mini){
 const dark=mini&&document.body.classList.contains('night')
 const ink=dark?'#cad9d6':'#273f40',red=dark?'#dca18c':'#963f32',wash=dark?'#9cb7bf':'#627f7c'
 g.save()
 if(!mini)g.translate(596,337)
 g.lineCap='round';g.lineJoin='round'
 function line(points,color,width){
  g.strokeStyle=color;g.lineWidth=width;g.beginPath();points.forEach(([x,y])=>g.lineTo(x,y));g.stroke()
 }
 function pilgrim(x,y,i){
  g.save();g.translate(x,y);g.scale(mini?1.17:.66,mini?1.17:.66)
  const k=Math.sin(t*5-i*1.7)
  line([[-3*k,0],[0,-6],[3*k,0]],ink,1.3)
  g.fillStyle=i===1?red:ink;g.beginPath();g.moveTo(-5,-4);g.lineTo(-2,-15);g.lineTo(1,-16);g.lineTo(5,-5);g.fill()
  g.fillStyle=ink;g.beginPath();g.arc(0,-18,2.1,0,Math.PI*2);g.fill()
  line([[2,-12],[6,-10],[8,-13],[7+k,0]],ink,1)
  g.restore()
 }
 if(id==='chengdu'||id==='yading'){
  for(let i=0;i<3;i++){
   const u=(t/(mini?5.3:18)+1-i*.069)%1
   g.save();g.globalAlpha*=Math.min(1,u*7,(1-u)*7)
   if(id==='chengdu')pilgrim((u-.5)*(mini?280:216),mini?65+18*Math.sin(u*5):74-25*Math.sin(u*Math.PI),i)
   else pilgrim(129*Math.cos(u*6.28),45*Math.sin(u*6.28)+(mini?0:64),i)
   g.restore()
  }
 }
 if(['kangding','siguniang','huanglong'].includes(id)){
  const dragon=id==='huanglong',sisters=id==='siguniang'
  for(let i=0;i<(sisters?4:3);i++){
   g.save()
   const u=(t*.19+1-i*.13)%1
   g.globalAlpha*=Math.sin(u*Math.PI)*(mini?.68:.39)
   const x=sisters?-114+76*i:-97+i*82,y=(mini?-36:-68)-[14,48,29,8][i]+12*(1-u)
   if(dragon){
    const path=Array.from({length:86},(_,j)=>[j*4-170,51+i*6+(13+5*Math.sin(t*1.5))*Math.sin(j*.14+i*.2+t*.65)])
    line(path,'#a08b58',2.2-i*.55)
   }else{
    line([[x-61,y+51],[x-31,y+38],[x-13,y+12],[x,y],[x+9,y+19],[x+15,y+16],[x+41,y+48]],ink,2.2)
    for(let k=0;k<8;k++)line([[x-k*2,y+5+k*2],[x-9-k*3,y+22+k*2],[x-22-k*3,y+34+k*2]],wash,1.3)
   }
   g.restore()
  }
 }
 g.restore()
}

// Координаты рисунка до кадрирования. Границы воды задаются берегами каждой сцены.
function details(g,id,t,still,ox,oy,k,paint){
 const tau=2*Math.PI
 function stroke(x,y,x2,y2,c,width=.45){
  g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()
 }
 function polygon(path){
  g.beginPath();path.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.clip()
 }
 function ripple(path,L,T,R,B,n,amp=.42){
  g.save();polygon(path)
  for(let y=T;y<B;y+=.65){
   const dx=amp*(Math.sin(y*1.52-t*2)+.55*Math.cos(y*.55+t*1.2))
   g.drawImage(still,ox+L*k,oy+y*k,(R-L)*k,.72*k,L+dx,y,R-L,.72)
  }
  for(let i=0;i<n;i++){
   const v=(t*.24+i*.618)%1,x=L+((i*.75488)%1)*(R-L)+v*7,y=T+(i*.38243%1)*(B-T)
   g.save();g.globalAlpha*=Math.sin(v*Math.PI)**3*.65
   stroke(x,y,x+1+6*v,y-.26,'#fffdf1',.24+(i%4)*.085);g.restore()
  }
  g.restore()
 }
 // Перемещение краски узкими полосами с закреплёнными концами.
 function silk(x1,x2,curve,r,amount,rate){
  g.save()
  for(let x=x1;x<x2;x+=.5){
   const u=(x-x1)/(x2-x1),y=curve(u)
   const d=amount*Math.sin(Math.PI*u)*(Math.sin(t*rate-u*5)+.28*Math.sin(t*rate*1.63-u*9))
   for(let j=0;j<2;j++){
    const a=y-r+j*r
    g.drawImage(still,ox+x*k,oy+a*k,.56*k,r*k,x,a+(j?d:0),.56,r+(j?-d:d))
   }
  }
  g.restore()
 }
 function plume(x,y,w,h,phase,color='#f7faf4'){
  const u=(t*.095+phase)%1
  g.save();g.translate(x+u*w*.5,y-u*h);g.scale(w,h*.25);g.globalAlpha*=.45*Math.sin(Math.PI*u)
  const grad=g.createRadialGradient(0,0,0,0,0,1)
  grad.addColorStop(0,color);grad.addColorStop(1,color+'00');g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore()
 }
 // Два прохода по одной маске переносят фактуру пены вниз по руслу.
 function flow(path,x,y,w,h,dx,dy,speed){
  g.save();g.clip(new Path2D(path))
  for(let i=0;i<2;i++){
   const u=(t*speed+i*.5)%1
   g.globalAlpha=Math.sin(Math.PI*u)**2
   g.drawImage(still,ox+x*k,oy+y*k,w*k,h*k,x+dx*(u-.5),y+dy*(u-.5),w,h)
  }
  g.restore()
 }
 if(id==='jiuzhaigou'){
  silk(657,677,u=>135-8*u,6,1.9,2.4)
  silk(660,676,u=>130-7*u,3,1.2,2.4)
  silk(663,680,u=>174-4*u,4,.9,2.4)
  for(let i=0;i<58;i++){
   const u=(t*.18+i*.381)%1,x=495+((i*.754)%1)*302+u*7,y=171+i*37%62
   g.save();g.globalAlpha*=Math.sin(u*Math.PI)*.52;stroke(x,y,x+5*u,y-.4,'#f3fcf2',.45);g.restore()
  }
 }else if(id==='yading'){
  ripple([[242,196],[297,187],[286,179],[333,172],[319,169],[435,171],[418,182],[396,200],[333,208],[302,222],[255,217]],237,167,439,224,112,.65)
 }else if(id==='huanglong'){
  for(const [x,y,w,h] of [[214,191,85,11],[243,160,52,6],[284,129,50,5],[347,163,36,6],[372,116,42,5],[280,82,39,4],[189,98,35,3]]){
   ripple([[x,y],[x+w*.63,y-1],[x+w,y+2],[x+w*.7,y+h],[x+5,y+h*.8]],x,y-1,x+w,y+h,19)
  }
  silk(319,462,u=>49-23*Math.sin(u*3.35)+10*u,19,2.25,1.06)
  silk(427,473,u=>72+3*Math.sin(u*6),6,1.35,1.9)
  flow('M246 211L263 212L259 234L245 232Z',240,205,30,35,-1,5,1.3)
 }else if(id==='leshan'){
  ripple([[146,207],[245,177],[351,151],[403,132],[366,111],[425,120],[457,136],[358,200],[413,226],[459,239],[146,239]],142,110,464,240,0,.81)
  for(const [layer,start,end,y,dy,period,phase] of [[paint.ferry,218,345,226,54,48,.42],[paint.skiff,302,425,181,44,41,.25]]){
   const u=(t/period+phase)%1
   layer(g,start+(end-start)*u,y-dy*u+.27*Math.sin(t*1.7),1.48-.58*u,Math.min(1,u*9,(1-u)*9))
  }
 }else if(id==='chengdu'){
  ripple([[279,210],[309,195],[319,183],[373,183],[349,205],[320,218],[310,236],[267,236]],262,180,380,238,0,.48)
  const u=(t/36+.32)%1
  paint.ferry(g,302+51*u,215-24*u+.23*Math.sin(t*1.9),1.09-.32*u,Math.min(1,u*10,(1-u)*10))
 }else if(id==='tagong'){
  silk(247,345,u=>158-61*u+9*Math.sin(u*Math.PI),6,1.75,3)
  silk(353,451,u=>99+37*u+7*Math.sin(u*Math.PI),6,1.4,3.3)
  silk(241,342,u=>125-29*u+9*Math.sin(u*Math.PI),5,1.1,2.8)
  for(const [x,y,w] of [[319,197,10],[331,198,10],[347,204,11],[258,186,10],[161,175,40],[276,210,42],[414,183,58]])silk(x,x+w,()=>y,6,.77,2.4)
  g.save();g.globalCompositeOperation='multiply';g.translate(298+104*Math.sin(t*.26),175);g.scale(109,28)
  const shade=g.createRadialGradient(0,0,0,0,0,1)
  shade.addColorStop(0,'#506da450');shade.addColorStop(1,'#506da400');g.fillStyle=shade;g.fillRect(-1,-1,2,2);g.restore()
 }else if(id==='tears'){
  for(const [x,y,h] of [[286,73,20],[298,73,21],[307,111,34],[310,112,30],[366,106,23]]){
   flow('M'+(x-2)+' '+y+'h4l3 '+h+'h-4Z',x-4,y-4,12,h+8,.36,5,1.14)
  }
  for(const [x,X,y,Y,sag] of [[153,199,84,119,2],[204,242,121,135,2],[258,275,138,145,0],[278,324,146,158,1],[327,423,158,147,6],[219,232,159,179,2],[276,300,166,208,6],[300,333,208,229,2],[333,360,229,240,1]]){
   silk(x,X,u=>y+(Y-y)*u+sag*Math.sin(u*Math.PI),6,1.05,2.25+x*.002)
  }
  for(let i=0;i<4;i++)paint.fog(g,348+21*Math.sin(t*.31+i),204+11*i+5*Math.sin(t*.57+i),1.1,.38)
 }else if(id==='emei'){
  const rise=matchMedia('(prefers-reduced-motion: reduce)').matches?1:1-Math.exp(-t*.21)
  paint.sun(g,393,67-22*rise,1,.81+.19*rise)
  paint.cloudBand(g,390+9*Math.sin(t*.19),64,1,.86)
  for(const [cloud,x,y] of [[paint.west,228,99],[paint.east,415,112],[paint.low,355,214]]){
   cloud(g,x+22*Math.sin(t*.21+y),y+3*Math.sin(t*.35+y),1.1,.87)
  }
  g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.59*(1-rise)
  g.fillStyle='#52638a';g.fillRect(0,0,480,240)
  g.globalCompositeOperation='soft-light';g.globalAlpha=.28*rise
  g.fillStyle='#ffae82';g.fillRect(0,0,480,240);g.restore()
 }else if(id==='sanxingdui'){
  for(const [i,x,y] of [[0,282,104],[1,343,124],[2,418,108]]){
   const r=.8+.7*Math.sin(t*1.3-i*2)
   stroke(x-r,y,x+r,y,'#fffbea',.54);stroke(x,y-r*1.6,x,y+r*1.6,'#fffbea',.54)
   plume(x-27,y+37,40,17,i/3)
  }
 }else if(id==='hailuo'){
  for(const [x,y,s] of [[318,209,1],[326,209,.88],[355,211,.72]]){
   for(let i=0;i<4;i++){
    const u=(i*.25+t*.115+x*.31)%1
    paint.steam(g,x+u*28+4*Math.sin(t*1.3+i)*u,y-u*67*s,.26+u*s,Math.sin(u*Math.PI)*.83)
   }
  }
 }else if(id==='kangding'){
  paint.rapids(g,t)
 }else if(id==='siguniang'){
  for(const [i,x,y] of [[0,204,36],[1,287,19],[2,360,35],[3,427,34]])plume(x-21,y+47,38,25,i/4)
 }else if(id==='gongga'){
  silk(209,303,u=>42-18*Math.sin(u*3.1),12,2.1,1.07)
  for(let i=0;i<5;i++)plume(286,75,56,30,i/5)
 }else if(id==='zigong'){
  // Два слоя течения из рисунка рассола. Кромки соли остаются неподвижны.
  g.save()
  polygon([[0,219],[92,210],[155,206],[162,199],[238,195],[258,189],[365,185],[451,181],[479,183],[479,197],[442,200],[427,212],[393,207],[378,215],[346,221],[333,218],[292,230],[228,236],[215,240],[0,240]])
  for(let y=181;y<240;y+=.55){
   const dx=1.5*Math.sin(y*.88+t*2.35)+.82*Math.sin(y*1.63-t*1.45)
   const dy=.52*Math.sin(y*.42+t*1.79)
   g.drawImage(still,0,oy+(y+dy)*k,still.width,.67*k,dx-ox/k,y,still.width/k,.67)
  }
  paint.current(g,t)
  g.restore()
  paint.wheel(g,t)
 }else if(id==='qingcheng'){
  silk(384,418,u=>172-9*u,6,1.05,1.5)
  for(let i=0;i<5;i++)plume(299,153,6,25,i/5)
 }
}

// Слои вырезаются один раз в координатах оригинала и не зависят от размера окна.
function paintLayers(id,art,boats,wheel,stand){
 const layers={clear(){}}
 function cut(x,y,w,h,shape,source=art){
  const c=document.createElement('canvas')
  c.width=Math.ceil(w*4);c.height=Math.ceil(h*4)
  const a=c.getContext('2d')
  a.scale(c.width/w,c.height/h);a.translate(-x,-y)
  if(shape)a.clip(new Path2D(shape))
  a.drawImage(source,0,0,480,480*source.height/source.width)
  if(!shape){
   a.setTransform(c.width/2,0,0,c.height/2,c.width/2,c.height/2)
   a.globalCompositeOperation='destination-in'
   const mask=a.createRadialGradient(0,0,0,0,0,1)
   mask.addColorStop(0,'black');mask.addColorStop(.38,'#000e');mask.addColorStop(1,'#0000')
   a.fillStyle=mask;a.fillRect(-1,-1,2,2)
  }
  return (g,X,Y,s=1,opacity=1)=>{
   g.save();g.globalAlpha*=opacity;g.drawImage(c,X-w*s/2,Y-h*s/2,w*s,h*s);g.restore()
  }
 }
 if(id==='chengdu'){
  const hull='M312 208.7L316 208L316 204L317 202L319 203L319 207L322 206L320 200L317 200Q321 195 335 193Q340 193 342 197L344 196L344 193L345.5 192L347 194L347 198L351.6 194Q347 204 321 211L315 211Z'
  layers.ferry=cut(312,192,40,20,hull)
  // Узкая полоса свободной воды под центральной аркой. Сохраняем масштаб мазков.
  const wake=new Path2D('M310 207L314 201L316 196L340 190L352 190L353 198Q348 207 321 214L312 214Z')
  layers.clear=g=>{
   g.save();g.clip(wake)
   const k=art.width/480
   for(let j=0;j<6;j++){
    const sourceX=311+Math.sin(j*4)*2
    g.drawImage(art,k*sourceX,k*(182.4+j%3),46*k,5.2*k,309,189+j*5,46,5.2)
   }
   g.restore()
  }
 }
 if(id==='leshan'){
  layers.ferry=cut(406,185,20,11,'M406.8 192.4L410.5 192L410.5 189L419 187L420.5 188L421 185L421.8 189L425 187.8L423 191Q413 196 408 194Z',boats)
  layers.skiff=cut(435,137,11,7,'M435.5 141.5L437.5 140.6L438.5 139L440 139L442 137.5L443 139L445 138L444 140L439 142.5L436 142.4Z',boats)
 }
 if(id==='tears')layers.fog=cut(55,127,99,36)
 if(id==='hailuo')layers.steam=cut(320,155,42,32)
 if(id==='emei'){
  // Проба чистой бумаги внутри диска, выше полосы облаков.
  const disc=document.createElement('canvas');disc.width=disc.height=96
  const d=disc.getContext('2d')
  d.beginPath();d.arc(48,48,47.5,0,Math.PI*2);d.clip()
  d.drawImage(art,1430,184,47,18,0,0,96,96)
  d.fillStyle='rgba(255,215,150,.27)';d.fillRect(0,0,96,96)
  layers.sun=(g,x,y,s,alpha)=>{
   g.save();g.globalAlpha=alpha;g.drawImage(disc,x-10.4,y-10.4,20.8,20.8);g.restore()
  }
  // Небо продолжается на той же высоте. Переход на краях растушёван.
  const sky=cut(405,34,41,42)
  layers.clear=g=>{
   for(let i=0;i<8;i++)sky(g,393,55,1)
  }
  layers.cloudBand=cut(406,60,55,8)
  layers.west=cut(162,73,125,55);layers.east=cut(358,80,120,58);layers.low=cut(310,197,101,39)
 }
 if(id==='kangding'){
  // Непрерывная линия течения. Длина пути измеряется в координатах рисунка.
  const path=document.createElementNS('http://www.w3.org/2000/svg','path')
  path.setAttribute('d','M261 146 C267 164 242 159 231 171 S214 181 225 185 S269 189 246 199 S210 204 225 211 S247 218 251 222 S280 231 311 239')
  const length=path.getTotalLength(),samples=[]
  for(let i=0;i<Math.ceil(length)+2;i++)samples.push(path.getPointAtLength(Math.min(i,length)))
  const foam=[[258,148],[235,165],[216,180],[240,198],[222,210],[268,230]].map(([x,y])=>cut(x-6,240+y-2.6,12,5.2))
  const banks=new Path2D('M255 145L271 145L264 162L247 171L225 180L239 187L260 189L256 199L237 207L246 215L264 217L262 221L316 233L311 240L257 240L236 224L212 212L210 204L240 197L210 187L207 177L230 166L251 158Z')
  layers.rapids=(g,t)=>{
   g.save();g.clip(banks);g.globalCompositeOperation='lighten'
   for(let i=0;i<48;i++){
    const d=(t*(5.2+i%3*.56)+i*length/48)%length
    const j=Math.floor(d),f=d-j,a=samples[j],b=samples[j+1]
    const x=a.x+(b.x-a.x)*f,y=a.y+(b.y-a.y)*f
    const alpha=.66*Math.min(1,d/10,(length-d)/14)
    foam[i%foam.length](g,x+Math.sin(i*17)*2.5,y+Math.cos(i*13)*1.6,.6+.65*d/length,alpha)
   }
   g.restore()
  }
 }
 if(id==='zigong'){
  // Отдельное колесо. Выравниваем ступицу относительно обода до проекции.
  const disc=document.createElement('canvas');disc.width=disc.height=440
  const d=disc.getContext('2d')
  d.imageSmoothingQuality='high'
  const pivot=wheel.height*.521
  d.drawImage(wheel,0,0,wheel.width,pivot,0,0,440,220)
  d.drawImage(wheel,0,pivot,wheel.width,wheel.height-pivot,0,220,440,220)
  const support=cut(283,123,56,83,'M284 202L297 161L292 150L298 127L322 124L336 132L338 148L327 155L327 201L314 204L317 159L310 159L297 205Z',stand)
  const glints=[[295,204],[261,215],[238,224],[321,198],[218,214]].map(([x,y])=>cut(x-25,y-3,50,6))
  layers.current=(g,t)=>{
   g.save();g.globalCompositeOperation='lighten'
   for(let i=0;i<24;i++){
    const u=(t*(.077+.009*(i%4))+i*.618)%1
    const x=168+(i*83%247)-u*72,y=232-.123*(x-160)-i%5*4+Math.sin(t*1.6+i)
    glints[i%5](g,x,y,.7+i%4*.19,.68*Math.sin(Math.PI*u)**2)
   }
   g.restore()
  }
  // Вертикальная лебёдка на настиле у скважины. Подъём и обратный ход связаны с длиной троса.
  const tube=cut(317,158,8,37,'M319 158L325 158L324 195L318 195Z',stand)
  layers.wheel=(g,t)=>{
   const lift=.5-.5*Math.cos(t*.55),travel=29*lift
   const x=331,y=84,top=49,tip=92-travel
   g.save();g.globalAlpha=.87
   g.strokeStyle='#463530';g.lineWidth=.48
   g.beginPath();g.moveTo(x+2,y-3.8);g.quadraticCurveTo(352,66,372,top)
   g.quadraticCurveTo(374,top-1.6,374,top+1);g.lineTo(374,tip);g.stroke()
   g.save();g.beginPath();g.rect(369,50,10,42);g.clip()
   tube(g,374,tip+6,.34);g.restore()
   g.translate(x,y);g.scale(.43,.43);g.transform(.72,-.09,0,1,0,0)
   for(let i=3;i>=0;i--){
    g.save();g.translate(-i*1.12,0);g.rotate(-travel/4.2)
    g.drawImage(disc,-34,-34,68,68);g.restore()
   }
   g.restore()
   support(g,x+3,y+6.9,.211,.98)
  }
 }
 return layers
}
