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
  sanxingdui:['mounds',0,.69,true],huanglong:['Хребет',0,.57,true],
  jiuzhaigou:['dawn',0,679/960],emei:['emei',0,0.68,true],
  siguniang:['snow',0,.66],gongga:['snow',1,.67],
  tagong:['tibet',0,.727],yading:['tibet',1,.68],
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
 // Классический script работает и при открытии атласа с диска.
 let riverScript
 function loadRiver(){
  if(window.mountChengdu)return Promise.resolve(window.mountChengdu)
  if(!riverScript)riverScript=new Promise(resolve=>{
   const script=document.createElement('script')
   script.src='Арт/river.js?v=20261226chengdu12'
   script.onload=script.onerror=()=>{
    script.remove()
    if(!window.mountChengdu)riverScript=null
    resolve(window.mountChengdu)
   }
   document.head.append(script)
  })
  return riverScript
 }

 let saltScript
 function loadSalt(){
  if(window.mountZigong)return Promise.resolve(window.mountZigong)
  if(!saltScript)saltScript=new Promise(resolve=>{
   const script=document.createElement('script')
   script.src='Арт/zigong.js?v=20261226salt13'
   script.onload=script.onerror=()=>{
    script.remove()
    if(!window.mountZigong)saltScript=null
    resolve(window.mountZigong)
   }
   document.head.append(script)
  })
  return saltScript
 }
 let gorgeScript
 function loadGorge(){
  if(window.mountGorge)return Promise.resolve(window.mountGorge)
  if(!gorgeScript)gorgeScript=new Promise(resolve=>{
   const script=document.createElement('script')
   script.src='Арт/gorge.js?v=20261226path12'
   script.onload=script.onerror=()=>{
    script.remove()
    if(!window.mountGorge)gorgeScript=null
    resolve(window.mountGorge)
   }
   document.head.append(script)
  })
  return gorgeScript
 }
 // [huanglong-loader]
 let yellowScript
 function loadHuang(){
  if(window.mountHuang)return Promise.resolve(window.mountHuang)
  if(!yellowScript)yellowScript=new Promise(resolve=>{
   const script=document.createElement('script')
   script.src='Арт/huanglong.js?v=20261222huang12'
   script.onload=script.onerror=()=>{
    script.remove()
    if(!window.mountHuang)yellowScript=null
    resolve(window.mountHuang)
   }
   document.head.append(script)
  })
  return yellowScript
 }
 // [/huanglong-loader]
 // [sanxingdui-loader]
 let moundsScript
 function loadMounds(){
  if(window.mountMounds)return Promise.resolve(window.mountMounds)
  if(!moundsScript)moundsScript=new Promise(resolve=>{
   const script=document.createElement('script')
   script.src='Арт/sanxingdui.js?v=shue4bf5cc370'
   script.onload=script.onerror=()=>{
    script.remove()
    if(!window.mountMounds)moundsScript=null
    resolve(window.mountMounds)
   }
   document.head.append(script)
  })
  return moundsScript
 }
 // [/sanxingdui-loader]
 // Объёмная модель в tagong.js существует отдельно от панорамы.
 let breeze
 function loadWind(){
  if(!breeze)breeze=new Promise(resolve=>{
   const s=document.createElement('script')
   s.src='Арт/tagong-wind.js?v=wind16'
   s.onload=s.onerror=()=>{
    s.remove()
    if(!window.mountWind)breeze=null
    resolve(window.mountWind)
   }
   document.head.append(s)
  })
  return breeze
 }
 // При быстром возврате к тому же листу не запрашиваем модуль повторно.
 const modules=new Map()
 function loadSheet(name,src){
  if(!modules.has(name))modules.set(name,new Promise(resolve=>{
   const script=document.createElement('script')
   script.src=src
   script.onload=script.onerror=()=>{
    script.remove()
    if(!window[name])modules.delete(name)
    resolve(window[name])
   }
   document.head.append(script)
  }))
  return modules.get(name)
 }
 function stop(){dispose?.();dispose=null;setLayout=null}
 function start(id,mode){
  if(mode==='scroll'||mode==='moon')layout=mode
  let previous=layout==='moon'&&document.querySelector('.painted-scroll canvas.scene-ready:not([data-sail])')
  stop()
  if(!has(id))return
  const [file,half,focus,single]=scenes[id],art=new Image()
  const source='Арт/слои/'+file+'.webp?v=20261216k'
  const chengdu=id==='chengdu'
  const salt=id==='zigong'
  const shu=id==='sanxingdui'
  const huang=id==='huanglong'
  const tears=id==='tears'
  const tagong=id==='tagong'
  const sheet=id==='siguniang'?['mountSisters','Арт/sisters.js?v=snow2']:
   id==='gongga'?['mountGongga','Арт/gongga.js?v=rope8']:
   id==='kangding'?['mountKangding','Арт/kangding.js?v=pass10']:null
  let gorge=null,wind=null,sketch=null
  if(!tagong&&!shu&&!huang&&!chengdu&&!salt&&!tears)art.src=source
  let memory=null,waiting=false
  function syncLake(){
   if(!lake||!alive)return
   if(layout!=='moon'){
    memory?.dispose();memory=null;resume();return
   }
   if(!ready||memory||waiting)return
   if(window.mountLakeMemory){
    memory=window.mountLakeMemory(box,art,reduce,()=>{if(alive&&ready)render(elapsed)},c)
    fit();resume();return
   }
   waiting=true
   const script=document.createElement('script')
   script.src='Арт/lake-memory.js?v=lake10'
   script.onload=()=>{waiting=false;script.remove();if(window.mountLakeMemory)syncLake()}
   script.onerror=()=>{waiting=false;script.remove()}
   document.head.append(script)
  }
  let sheetScene=null
  function syncSheet(){
   if(!alive)return
   if(layout!=='moon'){
    sheetScene?.dispose();sheetScene=null;resume();return
   }
   if(sheetScene||waiting)return
   // Без модуля остаётся обычная панорама со снегом или быстрым течением.
   if(!window[sheet[0]]){
    waiting=true
    loadSheet(...sheet).then(mount=>{waiting=false;if(mount)syncSheet()})
    return
   }
   if(!ready)return
   sheetScene=window[sheet[0]](box,art,reduce,()=>{if(alive&&sheetScene&&layout==='moon')render(elapsed)},c)
   fit();resume()
  }
  let port=null,loading=false
  const lake=id==='jiuzhaigou',box=document.createElement('div')
  box.className='painted-scroll';box.setAttribute('aria-hidden','true')
  document.body.prepend(box)
  // Для частой перерисовки реки на телефонах используем программный холст.
  const river=id==='kangding'&&(document.body.hasAttribute('data-sheet')||matchMedia('(pointer:coarse)').matches)
  const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:river})
  const still=document.createElement('canvas'),ctx=still.getContext('2d')
  if(previous){previous.getAnimations().forEach(a=>a.cancel());previous.style.animation='none';box.append(previous);c.style.animation='none'}
  box.append(c)
  // Баланс бумаги. Выделяем охристую составляющую, сохраняя холодную тушь.
  if(!single&&!river)c.style.filter='url(#silkBalance)'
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
   if(chengdu)syncRiver()
   if(salt)syncSalt()
   if(tears)syncGorge()
   if(huang)syncHuang()
   if(shu)syncMounds()
   if(tagong)syncTagong()
   if(lake)syncLake()
   if(sheet)syncSheet()
  }
  controls.firstChild.onclick=e=>{
   if(!e.target.dataset.layout||layout===e.target.dataset.layout)return
   tint(e.target.dataset.layout);change(e.target.dataset.layout);world3D?.grade(id);fit();resume();focusPlace(true)
  }
  let frame=0,last=0,elapsed=0,w=0,h=0,alive=true,ready=false
  let ox=0,oy=0,unit=1,paint
  function render(t){
   if(sheetScene?.playing?.()){sheetScene.draw(g,t);return}
   if(wind){wind.draw(t);return}
   if(gorge?.playing()){gorge.draw(g,t);return}
   g.drawImage(still,0,0)
   if(gorge){gorge.draw(g,t);return}
   g.save();g.translate(ox,oy);g.scale(unit,unit)
   if(!sheetScene||id!=='kangding'&&id!=='gongga')details(g,id,t,still,ox,oy,unit,paint)
   g.restore()
   if(sheetScene&&id==='gongga'){sheetScene.draw(g,t);return}
   if(lake){
    memory?.draw(g)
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
    if(sheetScene){sheetScene.draw(g,t);return}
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
   if(!alive||!ready||!box.clientWidth||!box.clientHeight)return
   if(port){port.frame();return}
   if(gorge&&(!box.clientHeight||layout!=='moon'))return

   const ratio=Math.min(devicePixelRatio,1.5,1920/box.clientWidth,gorge?Math.sqrt(1500000/(box.clientWidth*box.clientHeight)):2)
   w=still.width=c.width=Math.round(box.clientWidth*ratio)
   h=still.height=c.height=Math.round(box.clientHeight*ratio)
   const W=sketch?1254:art.width,H=sketch?621:art.height/(single||chengdu&&art.height<art.width?1:2)-6
   // Врезка неподвижна. Кадрируем правый берег с учётом её реальной ширины.
   const subject={chengdu:.753,hailuo:.76,tagong:.75,leshan:.746}[id]
   const compact=box.clientWidth<innerWidth-1||box.clientHeight<innerHeight-1
   const frameRight=!compact&&subject&&innerWidth>900&&w>h&&layout==='moon'
   const safe=frameRight?Math.max(.62,view.getBoundingClientRect().left/innerWidth-.024):1
   // Кадр в пикселях целого листа, с учётом полей по 3 px.
   const crop=sheetScene?.frame(w,h,ratio,compact)
   const sw=crop?.sw??Math.min(W,H*w/h,gorge?gorge.span(w/h,compact):W,frameRight?W*(1-subject)/(1-safe):W)
   const sh=sw*h/w
   const sx=crop?crop.sx:gorge?gorge.left(sw,compact):frameRight?Math.min(W-sw,Math.max(0,W*subject-sw*safe)):Math.max(0,Math.min(W-sw,W*focus-sw*(compact?(lake?.41:.48):w<h?.5:lake?.565:.715)))
   const sy=crop?crop.sy-3:gorge?gorge.top(H,sh,box.clientHeight):(H-sh)*(frameRight?.96:id==='zigong'?.82:lake?.99:.42)
   unit=W*w/sw/(lake?960:480);ox=-sx*w/sw;oy=-(sy+3)*h/sh
   const tagongScale=(h-16*ratio)/490
   if(sheetScene?.background){
    sheetScene.background(ctx,ox,oy,unit)
   }else if(tagong&&document.body.hasAttribute('data-sheet')&&tagongScale>0&&w>W*tagongScale){
    // Низкий экран. Оставляем тропу над шторкой, продолжаем слева чистую бумагу.
    const leaf=sketch||art,k=tagongScale,r=leaf.width/W
    ox=w-W*k;oy=-70*k;unit=W*k/480
    ctx.drawImage(leaf,0,70*r,W*r,h*r/k,ox,0,W*k,h)
    const span=163*k
    for(let x=ox,d=-1;x>0;x-=span,d=-d){
     ctx.save();ctx.translate(x,0);ctx.scale(d,1)
     ctx.drawImage(leaf,0,70*r,163*r,h*r/k,d<0?-.75:-span-.75,0,span+1.5,h)
     ctx.restore()
    }
   }else if(!compact&&id==='qingcheng'&&innerWidth>900&&w>h&&layout==='moon'){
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
   }else if(sketch){
    const k=sketch.width/W
    ctx.drawImage(sketch,sx*k,(3+sy)*k,sw*k,sh*k,0,0,w,h)
   }else ctx.drawImage(art,sx,half*art.height/2+3+sy,sw,sh,0,0,w,h)
   memory?.fit(ox,oy,unit,ratio)
   sheetScene?.fit(ox,oy,unit,ratio,ctx)
   if(gorge)gorge.fit(ox,oy,unit*480/W,w,h)
   else{ctx.save();ctx.translate(ox,oy);ctx.scale(unit,unit);paint.clear(ctx);ctx.restore()}
   if(wind){
    g.drawImage(still,0,0)
    wind.fit(ox,oy,unit*480/W,w,h,sketch?null:art,g,still)
   }
   render(elapsed)
   c.className="scene-ready"
   if(previous&&previous.isConnected){
    const fading=previous
    previous=null
    box.append(fading)
    if(reduce.matches)fading.remove()
    else fading.animate([{opacity:1},{opacity:0}],{duration:540}).onfinish=()=>fading.remove()
   }
  }
  function tick(now){
   if(now-last>=(wind||sheetScene?30:river?32:id==='kangding'||id==='zigong'?15:50)){elapsed+=Math.min(id==='kangding'?42:100,now-last)/1000;last=now;render(elapsed)}
   frame=requestAnimationFrame(tick)
  }
  function resume(){
   if(port){port.switchMode(layout==='moon');return}
   cancelAnimationFrame(frame)
   wind?.enable(layout==='moon'&&alive&&!document.hidden)
   if(layout!=="moon"||!alive||!ready||document.hidden||(gorge&&!gorge.visible()))return
   if(reduce.matches){if(gorge||wind||memory||sheetScene)render(elapsed);return}
   last=performance.now();frame=requestAnimationFrame(tick)
  }
  const observer=new ResizeObserver(fit);observer.observe(box)
  reduce.addEventListener('change',resume);document.addEventListener('visibilitychange',resume)
  dispose=()=>{sheetScene?.dispose();memory?.dispose();wind?.dispose();gorge?.dispose();port?.dispose();tint();cancelEvent?.();alive=false;cancelAnimationFrame(frame);observer.disconnect();controls.remove();box.remove();delete document.body.dataset.layout
   reduce.removeEventListener('change',resume);document.removeEventListener('visibilitychange',resume)}
  const boats=new Image(),wheel=new Image(),stand=new Image()

  if(id==='leshan')boats.src='Арт/слои/leshan.webp'
  // На обычной карте не загружаем ни JS реки, ни её лист.
  async function syncRiver(){
   if(!alive)return
   if(ready){resume();return}
   if(layout!=='moon'||loading)return
   loading=true
   try{
    if(!previous)box.style.background='center 91% / cover no-repeat url(data:image/webp;base64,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)'
    if(!art.src)art.src='Арт/Река.webp?v=20261222chengdu9'
    const module=loadRiver()
    try{await art.decode()}catch{
     art.src=source
     await art.decode()
    }
    const mount=await module
    if(!alive||layout!=='moon')return
    box.style.background=''
    if(mount){
     if(previous){previous.remove();previous=null}
     port=mount(c,art,true,'Арт/фильм/планы/spirits.webp')
     c.className='scene-ready'
    }else{
     // При ошибке загрузки модуля остаётся прежняя панорама с паромом.
     paint=paintLayers(id,art,boats,wheel,stand)
    }
    ready=true
    if(!port)fit()
    resume()
   }catch(err){
    if(alive&&layout==='moon'){console.error('Не загружена панорама',file,err);change('scroll');focusPlace()}
   }finally{loading=false}
  }
  // Запрашиваем фон и код параллельно при первом открытии панорамы.
  // Встроенный эскиз остаётся виден до появления холста.
 // [huanglong-stage]
// Геометрия одна для лёгкой подложки, живописи и касаний. Ход не меняет кадр.
function huangViewport(host){
 const {min,max}=Math,r=host.getBoundingClientRect(),W=r.width,H=r.height
 if(!W||!H)return null
 const body=document.body,phone=body.hasAttribute('data-sheet')
 const panel=document.querySelector('#panel')?.getBoundingClientRect()
 const L=phone||!panel||panel.top>=r.bottom-2?0:max(0,min(W*.5,panel.right-r.left))
 const live=W-L
 const map=document.querySelector('#view')?.getBoundingClientRect()
 const k=phone?min(W/790,max(1,H-19)/500):min(live/790,H/535,1.25*max(W/1774,H/887))
 const right=W-1774*k,extra=H-887*k
 let x=max(right,min(0,L+live*.5-(phone?993:979)*k))
 let y=extra>0?extra*.54:max(extra,min(0,H*.63-587*k,H-834*k))
 const radius=max(22,46.5*k),half=max(22,33*k)
 // Оставляем место под край шторки и под мини-карту даже при смене сторон.
 y=min(y,H-(phone?19:3)-max(22,35*k)-778*k)
 if(map?.width&&map.height){
  const edge=map.left-r.left-7,top=map.top-r.top-7
  if(x+1151*k+radius>edge)y=min(y,top-half-595*k)
  if(!phone&&y+675*k+half>top&&x+936*k+radius>edge){
   x=max(right,L+radius+4-668*k,edge-radius-936*k)
   if(x+936*k+radius>edge)y=min(y,top-half-675*k)
  }
 }
 return {x,y,k,W,H,L,phone}
}

  async function syncHuang(){
   if(!alive)return
   if(ready){resume();return}
   if(layout!=='moon'||loading)return
   loading=true
   const poster='data:image/webp;base64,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'
   function backdrop(src){
    const frame=huangViewport(box)
    if(!frame)return
    const {x,y,k}=frame
    box.style.background='#efe4d4 url("'+src+'") '+x+'px '+y+'px / '+1774*k+'px '+887*k+'px no-repeat'
   }
   if(!previous&&!art.naturalWidth)backdrop(poster)
   try{
    const net=navigator.connection,small=box.clientWidth<600||navigator.deviceMemory<=4||net?.saveData||['slow-2g','2g','3g'].includes(net?.effectiveType)
    const image=name=>'Арт/'+name+'.webp?v=20261222huang12'
    art.decoding='async'
    if(!art.naturalWidth)art.src=image(small?'Хребет-1152':'Хребет')
    const decoded=art.decode().catch(err=>{
     if(small||!alive||layout!=='moon')throw err
     art.src=image('Хребет-1152')
     return art.decode()
    })
    const [mount]=await Promise.all([loadHuang(),decoded])
    if(!alive||layout!=='moon')return
    if(!mount)throw Error('Модуль недоступен')
    previous?.remove();previous=null
    port=mount(c,art,reduce,huangViewport)
    c.className='scene-ready';ready=true;resume()
   }catch(err){
    if(!alive||layout!=='moon')return
    previous?.remove();previous=null
    backdrop(art.naturalWidth?art.src:poster)
    console.warn('Хуанлун. Статический вид',err)
   }finally{loading=false}
  }
 // [/huanglong-stage]
 // [sanxingdui-stage]
  async function syncMounds(){
   if(!alive)return
   if(ready){resume();return}
   if(layout!=='moon'||loading)return
   loading=true
   if(!previous)box.style.background='69% 42% / cover no-repeat url("'+source+'")'
   try{
    if(!art.src)art.src=source
    const load=loadMounds()
    await art.decode()
    if(!alive||layout!=='moon')return
    paint=paintLayers(id,art,boats,wheel,stand);ready=true;fit();resume()
    box.style.background=''
    const mount=await load
    if(!alive||!mount)return
    cancelAnimationFrame(frame)
    port=mount(c,art,reduce)
    resume()
   }catch(err){
    if(!alive||layout!=='moon')return
    previous?.remove();previous=null
    if(ready)resume()
    console.warn('Саньсиндуй. Исходная панорама',err)
   }finally{loading=false}
  }
 // [/sanxingdui-stage]
  async function syncTagong(){
   if(!alive)return
   if(ready||layout!=='moon'){resume();return}
   if(loading)return
   loading=true
   try{
    const module=loadWind()
    art.decoding='async'
    art.src=source
    // Быстрый рисунок живёт в модуле Тагуна. Если первым пришёл большой лист,
    // показываем его сразу. Никакой из запросов не задерживает другой.
    const full=art.decode().then(()=>art)
    const small=module.then(mount=>mount.preview())
    const first=await Promise.any([full,small])
    if(!alive||layout!=='moon')return
    if(first!==art){
     sketch=first
     full.then(()=>{
      if(!alive)return
      sketch=null
      if(layout==='moon')fit()
     },()=>console.warn('Тагун. Сохранён лёгкий рисунок'))
    }
    paint=paintLayers(id,art,boats,wheel,stand)
    ready=true
    fit();resume()
    const mount=await module
    if(!alive||!mount)return
    wind=mount(box,reduce,()=>render(elapsed))
    fit();resume()
    // Вход виден на первом интерактивном кадре, до движения мыши.
    if(!reduce.matches)wind.draw(elapsed)
   }catch(error){
    if(!alive)return
    wind?.dispose();wind=null
    if(ready){fit();resume()}
    else if(layout==='moon'){change('scroll');focusPlace()}
    console.warn('Тагун. Не удалось загрузить сцену',error)
   }finally{loading=false}
  }
  async function syncGorge(){
   if(!alive)return
   if(layout!=='moon'){gorge?.close();resume();return}
   if(ready){gorge?.enter?.();fit();resume();return}
   if(loading)return
   loading=true
   const poster='67% center / cover no-repeat url(data:image/webp;base64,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)'
   if(!previous&&!art.naturalWidth)box.style.background=poster
   try{
    art.decoding='async'
    if(!art.naturalWidth)art.src=source
    const [mount]=await Promise.all([loadGorge(),art.decode()])
    if(!alive||layout!=='moon')return
    if(!mount)throw Error('Модуль недоступен')
    gorge=mount(art,box,c,reduce,resume,()=>{if(alive&&ready&&layout==='moon'){render(elapsed);resume()}})
    ready=true
    fit();resume()
   }catch(err){
    if(!alive||layout!=='moon')return
    ready=false
    gorge?.dispose();gorge=null
    previous?.remove();previous=null
    if(art.naturalWidth)box.style.background='67% center / cover no-repeat url("'+art.src+'")'
    else box.style.background=poster
    console.warn('Ущелье Слёз. Статический вид',err)
   }finally{loading=false}
  }
  async function syncSalt(){
   if(!alive)return
   if(ready){resume();return}
   if(layout!=='moon'||loading)return
   loading=true
   try{
    if(!previous)box.style.background='70% center / cover no-repeat url(data:image/webp;base64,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)'
    const net=navigator.connection
    const light=box.clientWidth<590||net?.saveData||['slow-2g','2g','3g'].includes(net?.effectiveType)||navigator.deviceMemory<=4
    const parts=[art,wheel],names=[light?'Шахты-864':'Шахты','Ворот']
    const painted=parts.map(async(img,i)=>{
     img.decoding='async'
     if(!img.src)img.src='Арт/'+names[i]+'.webp'+(i===0?'?v=20261226salt13':'')
     try{await img.decode()}catch(err){
      if(!alive||i!==0)throw err
      img.src='Арт/Шахты-864.webp?v=20261226salt13'
      await img.decode()
     }
    })
    const inks={image:null},detail=new Image()
    detail.decoding='async';detail.fetchPriority='low'
    detail.src='Арт/'+(light?'Промысел-600':'Промысел')+'.webp'
    detail.decode().then(()=>{inks.image=detail;inks.refresh?.()},()=>{})
    const [mount]=await Promise.all([loadSalt(),...painted])
    if(!alive||layout!=='moon')return
    if(!mount)throw Error('Модуль недоступен')
    if(!inks.image){
     const far=new Image();far.src=window.zigongFar
     try{await far.decode();if(!inks.image)inks.image=far}catch{}
    }
    if(!alive||layout!=='moon')return
    previous?.remove?.();previous=null
    port=mount(c,[...parts,inks],true)
    c.className='scene-ready';ready=true;resume()
   }catch(err){
    if(!alive||layout!=='moon')return
    // При неполадке сети оставляем читаемую статью и неподвижный полный рисунок.
    if(art.naturalWidth)box.style.background='70% center / cover no-repeat url("'+art.src+'")'
    if(previous)previous.remove()
    console.warn('Цзыгун. Статический вид',err)
   }finally{loading=false}
  }
  change(layout)
  if(tagong||chengdu||salt||tears||huang||shu)return
  Promise.all([art.decode(),id==='leshan'?boats.decode():null,id==='zigong'?Promise.all([wheel.decode(),stand.decode()]):null]).then(()=>{
   if(!alive)return
   paint=paintLayers(id,art,boats,wheel,stand);ready=true
   if(sheet&&window[sheet[0]])syncSheet()
   if(!sheetScene){fit();resume()}
   if(lake)syncLake()
  }).catch(()=>{if(alive){console.error('Не загружена панорама',file);change('scroll');focusPlace()}})
 }
 return {inkSwitch,start,stop,has,width,layout:()=>layout,setLayout:m=>setLayout&&setLayout(m),onChange:f=>{onLayout=f}}
})()

// Наведение и открытие карточки управляют одним эффектом на рельефе.
function arrival(id,hover=false){
 const scene=world3D
 if(!scene)return
 const source=hover?'hover':'arrival'
 scene.weather(source,id)
 const clear=()=>scene.weather(source,null)
 if(hover)return clear
 const timer=setTimeout(clear,id==='jiuzhaigou'?9000:5600)
 return ()=>{clearTimeout(timer);clear()}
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
 }else if(id==='yading'){
  ripple([[242,196],[297,187],[286,179],[333,172],[319,169],[435,171],[418,182],[396,200],[333,208],[302,222],[255,217]],237,167,439,224,112,.65)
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
