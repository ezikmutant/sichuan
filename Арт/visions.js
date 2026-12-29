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
  tagong:['tibet',0,.727],yading:['yading-views',0,.5,true],
  hailuo:['water',0,.74],leshan:['leshan-ink',0,0.50,true],
  zigong:['zigong-ink',0,0.73,true],qingcheng:['salt',1,.74],tears:['gorge',0,0.67,true]
 }
 const leshanBoatsURL='Арт/слои/leshan-boats.webp?v=inkboats1'
 const yadingPinesURL='Арт/слои/yading-pines.webp?v=1',yadingDeskURL='Арт/слои/yading-desk.webp?v=1'
 const has=id=>Object.hasOwn(scenes,id)
 const width=()=>Math.min(510,Math.max(360,innerWidth*.32))
 let dispose,leaveFrame,layout="scroll",onLayout=null,setLayout=null
 // Два края одной заливки. Влага опережает пигмент, волокна бумаги неподвижны.
 function inkSwitch(group,triple=false){
  const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d')
  sheet.width=560;sheet.height=112;sheet.setAttribute('aria-hidden','true')
  group.prepend(sheet)
  const stops=triple?[[-14,155],[151,344],[340,573]]:[[-14,243],[237,573]]
  const edges=stops[layout==='moon'?1:0].slice(),velocity=[0,0]
  let raf=0,last=0,target=edges
  const soft=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
  const pigment=ctx?.createLinearGradient(0,0,9,112)
  pigment?.addColorStop(0,'#912f38');pigment?.addColorStop(.4,'#701323');pigment?.addColorStop(.87,'#611021');pigment?.addColorStop(1,'#832336')
  const rows=Array.from({length:113},(_,y)=>[
   Math.sin(y*.08)+.53*Math.cos(y*.21)+.22*Math.sin(y*.52)+.12*Math.sin(y*2.7),
   Math.sin(y*.11+1)+.47*Math.sin(y*.18)+.21*Math.sin(y*.65)+.16*Math.cos(y*2.1)])
  // Пока тушь неподвижна, под непрозрачной частью мазка остаётся цвет
  // в той же маске. Он виден даже при очистке холста без contextrestored.
  function backing(){
   const left=Math.max(0,edges[0]+6),right=Math.min(560,edges[1]-6)
   const span=right-left
   sheet.style.background='linear-gradient(175deg,#912f38,#701323 40%,#611021 87%,#832336) '+
    (span<560?100*left/(560-span):0)+'% center / '+(100*span/560)+'% 100% no-repeat'
  }
  function drawInk(moving=false){
   const [l,r]=edges
   if(moving&&ctx&&!ctx.isContextLost?.())sheet.style.background=''
   else backing()
   ctx?.clearRect(0,0,560,112)
   for(let layer=0;ctx&&layer<4;layer++){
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
   drawInk(moving)
   raf=moving?requestAnimationFrame(advance):0
  }
  sheet.addEventListener('contextlost',backing)
  sheet.addEventListener('contextrestored',()=>drawInk(!!raf))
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
   script.src='Арт/river.js?v=20261227chengdu15'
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
   script.src='Арт/zigong.js?v=20261228salt14'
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
   script.src='Арт/gorge.js?v=20261229path13'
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
   s.src='Арт/tagong-wind.js?v=wind17'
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
 // Очередь общая для непрерывного листания. У двух горных панорам общий
 // лист, поэтому ключом служит адрес WebP, а не идентификатор места.
 function sheetFor(id){
  return id==='yading'?['mountYading','Арт/yading-ink.js?v=lake4']:
   id==='emei'?['mountEmei','Арт/emei.js?v=goldpeak5']:
   id==='qingcheng'?['mountQingcheng','Арт/qingcheng.js?v=flight1']:
   id==='siguniang'?['mountSisters','Арт/sisters.js?v=weather3']:
   id==='hailuo'?['mountHailuo','Арт/hailuo.js?v=city3']:
   id==='gongga'?['mountGongga','Арт/gongga.js?v=rope8']:
   id==='kangding'?['mountKangding','Арт/kangding.js?v=pass11']:null
 }
 function sceneCode(id){
  const scene=sheetFor(id)
  if(scene)return window[scene[0]]||loadSheet(...scene)
  if(id==='jiuzhaigou')return window.mountLakeMemory||loadSheet('mountLakeMemory','Арт/lake-memory.js?v=lake10')
  if(id==='leshan')return window.mountLeshan||loadSheet('mountLeshan','Арт/leshan-river.js?v=inkboats1')
  return ({chengdu:loadRiver,huanglong:loadHuang,tears:loadGorge,zigong:loadSalt,
   tagong:loadWind,sanxingdui:loadMounds})[id]?.()
 }
 const prepared=new Map(),extras=new Map()
 function extraImage(src,priority){
  let img=extras.get(src)
  if(!img||img.complete&&!img.naturalWidth){
   img=new Image()
   img.fetchPriority=priority;img.decoding='async';extras.set(src,img)
   img.src=src
  }else if(priority==='high')img.fetchPriority='high'
  return img
 }
 function primeScene(id,width){
  // Код ждёт своей очереди без запуска сценария, таймеров и обработчиков.
  sceneCode(id)
  const files=id==='zigong'?['Арт/Ворот.webp','Арт/'+(smallScreen(width,590)?'Промысел-600':'Промысел')+'.webp']:
   id==='leshan'?[leshanBoatsURL]:id==='yading'?[yadingPinesURL,yadingDeskURL]:[]
  for(const src of files){
   if(extras.has(src))continue
   const img=extraImage(src,'low')
   img.decode().catch(()=>{if(extras.get(src)===img)extras.delete(src)})
  }
 }
 let ahead=null,pump=null,lastPlace=-1
 const sheetURL=id=>'Арт/слои/'+scenes[id][0]+'.webp?v=20261216k'
 function smallScreen(w,limit){
  const net=navigator.connection
  return w<limit||navigator.deviceMemory<=4||net?.saveData||['slow-2g','2g','3g'].includes(net?.effectiveType)
 }
 function paperURL(id,w){
  if(id==='chengdu')return 'Арт/Река.webp?v=20261222chengdu9'
  if(id==='huanglong')return 'Арт/'+(smallScreen(w,600)?'Хребет-1152':'Хребет')+'.webp?v=20261222huang12'
  if(id==='zigong')return 'Арт/'+(smallScreen(w,590)?'Шахты-864':'Шахты')+'.webp?v=20261228salt14'
  return sheetURL(id)
 }
 function release(img){
  if(img?.src&&img.complete===false)img.removeAttribute('src')
 }
 function detachAhead(){
  const image=ahead?.image
  if(image)image.onload=image.onerror=null
  ahead=null
  return image
 }
 function cancelWarm(){
  pump=null
  release(detachAhead())
  prepared.clear();extras.clear()
 }
 function preload(url){
  if(ahead?.url===url)return
  release(detachAhead())
  const image=new Image()
  ahead={url,image}
  image.decoding='async';image.fetchPriority='low'
  image.onload=image.onerror=()=>{
   if(ahead?.image!==image)return
   detachAhead()
   // Ошибку пропускаем до явного входа. Иначе очередь будет снова и
   // снова запрашивать один недоступный лист.
   prepared.set(url,image.naturalWidth?image:null)
   pump?.()
  }
  image.src=url
 }
 function stop(continueReading=false){
  pump=null
  dispose?.();dispose=null;leaveFrame=null;setLayout=null
  if(!continueReading)cancelWarm()
 }

 function start(id,mode){
  if(mode==='scroll'||mode==='moon')layout=mode
  const url=layout==='moon'&&has(id)?paperURL(id,innerWidth):null
  // Если лист уже в пути, его получает текущая сцена. Переход на ещё
  // не запрошенный лист немедленно освобождает очередь для него.
  let art=url&&(ahead?.url===url?detachAhead():prepared.get(url))
  if(art?.complete&&!art.naturalWidth)art=null
  const full=()=>!!art?.naturalWidth&&art.complete
  // Переход возможен только между двумя готовыми картинами. Прежняя
  // сцена отдаёт неподвижные холсты и сразу отключает все события и часы.
  const fullOnEntry=full()
  let previous=url&&fullOnEntry&&!reduce.matches?leaveFrame?.():null
  if(!art)release(detachAhead())
  stop(!!url)
  if(!has(id))return
  const [,half,focus,single]=scenes[id]
  const source=sheetURL(id)
  art=art||new Image()
  art.decoding='async';art.fetchPriority='high'
  const chengdu=id==='chengdu'
  const salt=id==='zigong'
  const shu=id==='sanxingdui'
  const huang=id==='huanglong'
  const tears=id==='tears'
  const tagong=id==='tagong'
  const sheet=sheetFor(id)
  let gorge=null,wind=null,yadingLayers
  let memory=null,sheetScene=null,port=null,loading=false
  function mountScene(){
   if(!alive||!ready||layout!=='moon')return
   if(sheet&&!sheetScene&&window[sheet[0]]){
    sheetScene=window[sheet[0]](box,art,reduce,()=>{if(alive&&sheetScene&&layout==='moon')render(elapsed)},c,yadingLayers)
   }
   if(lake&&!memory&&window.mountLakeMemory){
    memory=window.mountLakeMemory(box,art,reduce,()=>{if(alive&&ready)render(elapsed)},c)
   }
  }
  const lake=id==='jiuzhaigou',box=document.createElement('div')
  box.className='painted-scroll';box.setAttribute('aria-hidden','true')
  box.dataset.scene=id
  document.body.prepend(box)
  // Для частой перерисовки реки на телефонах используем программный холст.
  const river=id==='kangding'&&(document.body.hasAttribute('data-sheet')||matchMedia('(pointer:coarse)').matches)
  const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:river})
  const still=document.createElement('canvas'),ctx=still.getContext('2d')
  // Сброс видеоадаптера во время игры может стереть и фон за ней.
  if(tears)for(const layer of [c,still])layer.addEventListener?.('contextrestored',()=>{
   if(alive&&ready&&layout==='moon'){fit();resume()}
  })
  box.append(c)
  let firstPaint=true,waited=false
  // Пока ждём сеть, на странице нет прошлого рисунка. Если код не успел
  // к первому кадру, не возвращаем старый пейзаж при позднем ответе.
  if(box.animate)requestAnimationFrame(()=>{waited=firstPaint;previous=null})
  leaveFrame=()=>{
   if(!ready||!box.animate||document.hidden||layout!=='moon')return null
   const layers=Array.from(box.children).filter(el=>el.tagName==='CANVAS')
   return {layers,filter:c.style.filter,base:c,tail:box.querySelector('.panorama-fade')}
  }
  function dissolve(){
   if(!firstPaint)return
   firstPaint=false
   if(!previous){
    if(box.dataset.loading!=null&&!reduce.matches&&box.animate&&(!fullOnEntry||waited))
     box.animate([{opacity:.55},{opacity:1}],{duration:230,easing:'ease-out'})
    return
   }
   const {layers,base,filter,tail}=previous
   previous=null
   const veil=document.createElement('div')
   veil.className='panorama-fade'
   veil.inert=true;veil.setAttribute('aria-hidden','true')
   for(const layer of layers){
    layer.classList.remove('scene-ready')
    layer.style.pointerEvents='none'
    layer.removeAttribute('tabindex')
    veil.append(layer)
   }
   if(filter!=='url(#lakeGold)')base.style.filter=filter
   box.append(veil)
   // Повторное нажатие не ставим в очередь. Доводим прежнее растворение
   // до конца поверх нового. Одновременно остаётся максимум два перехода.
   if(tail)box.append(tail)
   const fade=veil.animate([{opacity:.97},{opacity:0}],{duration:tail?330:540,easing:'ease-out',fill:'forwards'})
   fade.onfinish=fade.oncancel=()=>veil.remove()
  }
  // Баланс бумаги. Выделяем охристую составляющую, сохраняя холодную тушь.
  if(!single&&!river)c.style.filter='url(#silkBalance)'
  let cancelEvent,failed=false,direction=1
  const neighbors=new Set()
  function trackDirection(){
   if(typeof places==='undefined')return
   const pos=places.findIndex(p=>p[0]===id)
   if(pos===lastPlace)return
   direction=lastPlace>=0&&(lastPlace+places.length-1)%places.length===pos?-1:1
   lastPlace=pos
  }
  function warmNext(){
   if(typeof places==='undefined'||!alive||layout!=='moon'||document.hidden||!box.clientHeight)return
   if(navigator.connection?.saveData){release(detachAhead());return}
   const pos=places.findIndex(p=>p[0]===id)
   if(pos<0)return
   const width=box.clientWidth,current=paperURL(id,width)
   for(let step=1;step<places.length;step++){
    const next=places[(pos+direction*step+places.length)%places.length][0]
    if(!has(next))continue
    const src=paperURL(next,width)
    if(step<=2){
     const neighbor=prepared.get(src)
     if(neighbor&&!neighbors.has(neighbor)){
      neighbors.add(neighbor)
      neighbor.decode().catch(()=>{})
     }
    }
    // Общий фон двух мест не означает общий модуль кадрирования.
    if(!neighbors.has(next)){neighbors.add(next);primeScene(next,width)}
    if(src===current||prepared.has(src))continue
    preload(src)
    return
   }
  }
  // Единственная картинка на экране — холст с окончательной геометрией.
  // Во время ожидания остаётся бумага с подписью новой локации.
  function shown(){
   if(!alive||layout!=='moon'||!ready)return
   dissolve()
   if(box.dataset.loading!=null)delete box.dataset.loading
   if(pump===warmNext)return
   pump=warmNext
   warmNext()
  }
  function unavailable(){
   if(!alive)return
   failed=true
   delete box.dataset.loading
   box.dataset.failed=''
  }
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
   if(mode==='moon'){
    trackDirection()
    if(failed&&!art.naturalWidth)art.removeAttribute?.('src')
    if(failed){failed=false;delete box.dataset.failed}
    if(ready)shown()
    else box.dataset.loading=''
   }else{
    cancelWarm()
    box.querySelectorAll('.panorama-fade').forEach(el=>el.remove())
    sheetScene?.dispose();sheetScene=null
    memory?.dispose();memory=null
   }
   mapTabbable(true)
   cancelEvent?.()
   if(mode==='scroll')cancelEvent=arrival(id)
   if(chengdu)syncRiver()
   if(salt)syncSalt()
   if(tears)syncGorge()
   if(huang)syncHuang()
   if(shu)syncMounds()
   if(tagong)syncTagong()
   if(!tagong&&!chengdu&&!salt&&!tears&&!huang&&!shu){
    if(ready){mountScene();resume()}
    else syncArt()
   }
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
   // Свои планы тумана, вписанные между грядами. Общую дымку здесь не накладываем.
   if(sheetScene&&id==='hailuo'){sheetScene.draw(g,t);return}
   g.save();g.translate(ox,oy);g.scale(unit,unit)
   if(!sheetScene||id!=='kangding'&&id!=='gongga')details(g,id,t,still,ox,oy,unit,paint)
   g.restore()
   if(sheetScene&&(id==='gongga'||id==='qingcheng'||id==='emei'||id==='yading')){sheetScene.draw(g,t);return}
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
  let fittedWidth=0,fittedHeight=0
  function fit(){
   if(!alive||!box.clientWidth||!box.clientHeight)return
   if(!ready)return
   if(port){port.frame();return}
   if(gorge&&(!box.clientHeight||layout!=='moon'))return

   fittedWidth=box.clientWidth;fittedHeight=box.clientHeight
   const ratio=Math.min(devicePixelRatio,1.5,1920/box.clientWidth,gorge?Math.sqrt(1500000/(box.clientWidth*box.clientHeight)):2)
   w=still.width=c.width=Math.round(box.clientWidth*ratio)
   h=still.height=c.height=Math.round(box.clientHeight*ratio)
   const W=art.width,H=art.height/(single||chengdu&&art.height<art.width?1:2)-6
   // Врезка неподвижна. Кадрируем правый берег с учётом её реальной ширины.
   const subject={chengdu:.753,hailuo:.76,tagong:.75}[id]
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
   if(id==='leshan'){
    const v=riverFrame()
    unit=v.k*ratio;ox=v.ox*ratio;oy=v.oy*ratio
    ctx.save();ctx.scale(ratio,ratio);v.draw(ctx);ctx.restore()
   }else if(sheetScene?.background){
    sheetScene.background(ctx,ox,oy,unit)
   }else if(tagong&&document.body.hasAttribute('data-sheet')&&tagongScale>0&&w>W*tagongScale){
    // Низкий экран. Оставляем тропу над шторкой, продолжаем слева чистую бумагу.
    const leaf=art,k=tagongScale,r=leaf.width/W
    ox=w-W*k;oy=-70*k;unit=W*k/480
    ctx.drawImage(leaf,0,70*r,W*r,h*r/k,ox,0,W*k,h)
    const span=163*k
    for(let x=ox,d=-1;x>0;x-=span,d=-d){
     ctx.save();ctx.translate(x,0);ctx.scale(d,1)
     ctx.drawImage(leaf,0,70*r,163*r,h*r/k,d<0?-.75:-span-.75,0,span+1.5,h)
     ctx.restore()
    }
   }else if(id==='qingcheng'&&compact&&w/h<1254/621&&sheetScene){
    // Над врезкой остаются обе птицы целиком. Недостающую высоту
    // заполняет только ближний склон ниже лап, с плавным изменением масштаба.
    const S=w/sw,K=(490-sy-3)*S,B=H-487
    ctx.drawImage(art,sx,art.height/2+3+sy,sw,487-sy,0,0,w,K)
    for(let i=0;i<16;i++){
     const a=i/16,b=(i+1)/16
     const f=u=>K+B*S*u+(h-K-B*S)*u*u
     ctx.drawImage(art,sx,art.height/2+490+a*B,sw,(b-a)*B+.8,0,f(a),w,f(b)-f(a)+.9*S)
    }
   }else if(id==='qingcheng'&&layout==='moon'&&(!compact&&innerWidth>900&&w>h||compact&&w/h>=1254/621&&sheetScene)){
    // Дополнительный план дымки справа. Журавли целиком левее края врезки.
    const right=compact?(view.getBoundingClientRect().left-box.getBoundingClientRect().left-46)/box.clientWidth:view.getBoundingClientRect().left/innerWidth-.03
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
   memory?.fit(ox,oy,unit,ratio)
   sheetScene?.fit(ox,oy,unit,ratio,ctx)
   if(gorge)gorge.fit(ox,oy,unit*480/W,w,h)
   else{ctx.save();ctx.translate(ox,oy);ctx.scale(unit,unit);paint.clear(ctx);ctx.restore()}
   if(wind){
    g.drawImage(still,0,0)
    wind.fit(ox,oy,unit*480/W,w,h,art,g,still)
   }
   render(elapsed)
   c.className="scene-ready"
   shown()
  }
  function tick(now){
   if(now-last>=(wind||sheetScene?30:river?32:id==='kangding'||id==='zigong'?15:50)){elapsed+=Math.min(id==='kangding'?42:100,now-last)/1000;last=now;render(elapsed)}
   frame=requestAnimationFrame(tick)
  }
  function resume(){
   if(!alive)return
   if(ready&&c.className==='scene-ready')shown()
   if(port){port.switchMode(layout==='moon');return}
   cancelAnimationFrame(frame)
   wind?.enable(layout==='moon'&&alive&&!document.hidden)
   if(layout!=="moon"||!alive||!ready||document.hidden||(gorge&&!gorge.visible()))return
   if(reduce.matches){if(gorge||wind||memory||sheetScene)render(elapsed);return}
   last=performance.now();frame=requestAnimationFrame(tick)
  }
  // Первый ResizeObserver приходит и без изменения размеров. Повторный
  // сброс холста на этом кадре стирал уже готовую картину и все слои.
  const observer=new ResizeObserver(()=>{
   if(!alive||!ready||layout!=='moon')return
   if(!port&&fittedWidth===box.clientWidth&&fittedHeight===box.clientHeight)return
   fit()
  })
  observer.observe(box)
  reduce.addEventListener('change',resume);document.addEventListener('visibilitychange',resume)
  dispose=()=>{
   alive=false;art.onload=null
   // Отменённый свайпом лист не ставим снова в хвост той же очереди.
   const src=art.getAttribute?.('src')
   if(src)prepared.set(src,art.naturalWidth?art:null)
   for(const img of [art,boats,wheel,detail])release(img)
   sheetScene?.dispose();memory?.dispose();wind?.dispose();gorge?.dispose();port?.dispose();tint();cancelEvent?.();cancelAnimationFrame(frame);observer.disconnect();controls.remove();box.remove();delete document.body.dataset.layout
   reduce.removeEventListener('change',resume);document.removeEventListener('visibilitychange',resume)}
  const boats=id==='leshan'&&extras.get(leshanBoatsURL)||new Image()
  const wheel=salt&&extras.get('Арт/Ворот.webp')||new Image(),stand=new Image()
  const detail=salt?extras.get('Арт/'+(smallScreen(box.clientWidth,590)?'Промысел-600':'Промысел')+'.webp')||new Image():null

  // На обычной карте не загружаем ни JS реки, ни её лист.
  async function syncRiver(){
   if(!alive)return
   if(ready){resume();return}
   if(layout!=='moon'||loading)return
   loading=true
   try{
    if(!art.src)art.src=paperURL(id,box.clientWidth)
    const module=loadRiver()
    try{if(!full())await art.decode()}catch{
     if(!alive||layout!=='moon')return
     art.src=source
     await art.decode()
    }
    const mount=await module
    if(!alive||layout!=='moon')return
    if(mount){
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
    if(alive&&layout==='moon'){unavailable();console.warn('Чэнду. Загрузка прервана',err)}
   }finally{loading=false}
  }
  // Запрашиваем фон и код параллельно при первом открытии панорамы.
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
   function backdrop(src){
    const frame=huangViewport(box)
    if(!frame)return
    const {x,y,k}=frame
    box.style.background='#efe4d4 url("'+src+'") '+x+'px '+y+'px / '+1774*k+'px '+887*k+'px no-repeat'
   }
   try{
    const small=smallScreen(box.clientWidth,600)
    art.decoding='async'
    if(!art.src||art.complete&&!art.naturalWidth)art.src=paperURL(id,box.clientWidth)
    const decoded=full()?art:art.decode().catch(err=>{
     if(small||!alive||layout!=='moon')throw err
     art.src=paperURL(id,0)
     return art.decode()
    })
    const [mount]=await Promise.all([loadHuang(),decoded])
    if(!alive||layout!=='moon')return
    if(!mount)throw Error('Модуль недоступен')
    port=mount(c,art,reduce,huangViewport)
    c.className='scene-ready';ready=true;resume()
   }catch(err){
    if(!alive||layout!=='moon')return
    unavailable()
    if(art.naturalWidth)backdrop(art.src)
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
   try{
    if(!art.src||art.complete!==false&&!art.naturalWidth)art.src=source
    const [mount]=await Promise.all([loadMounds(),full()?art:art.decode()])
    if(!alive||layout!=='moon')return
    if(mount){port=mount(c,art,reduce);c.className='scene-ready'}
    else paint=paintLayers(id,art,boats,wheel,stand)
    ready=true
    if(!port)fit()
    resume()
   }catch(err){
    if(!alive||layout!=='moon')return
    if(ready)resume();else unavailable()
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
    if(!art.src||art.complete!==false&&!art.naturalWidth)art.src=source
    const [mount]=await Promise.all([module,full()?art:art.decode()])
    if(!alive||layout!=='moon')return
    paint=paintLayers(id,art,boats,wheel,stand)
    if(mount){
     wind=mount(box,reduce,()=>{if(ready)render(elapsed)})
     if(!reduce.matches)wind.enable(!document.hidden)
    }
    ready=true
    fit();resume()
   }catch(error){
    if(!alive)return
    wind?.dispose();wind=null
    if(ready){fit();resume()}
    else if(layout==='moon')unavailable()
    console.warn('Тагун. Не удалось загрузить сцену',error)
   }finally{loading=false}
  }
  async function syncGorge(){
   if(!alive)return
   if(layout!=='moon'){gorge?.close();resume();return}
   if(ready){gorge?.enter?.();fit();resume();return}
   if(loading)return
   loading=true
   try{
    art.decoding='async'
    if(!art.src||art.complete!==false&&!art.naturalWidth)art.src=source
    const [mount]=await Promise.all([loadGorge(),full()?art:art.decode()])
    if(!alive||layout!=='moon')return
    if(!mount)throw Error('Модуль недоступен')
    gorge=mount(art,box,c,reduce,resume,()=>{if(alive&&ready&&layout==='moon'){render(elapsed);resume()}})
    ready=true
    fit();resume()
   }catch(err){
    if(!alive||layout!=='moon')return
    ready=false;unavailable()
    gorge?.dispose();gorge=null
    if(art.naturalWidth)box.style.background='67% center / cover no-repeat url("'+art.src+'")'
    console.warn('Ущелье Слёз. Статический вид',err)
   }finally{loading=false}
  }
  async function syncSalt(){
   if(!alive)return
   if(ready){resume();return}
   if(layout!=='moon'||loading)return
   loading=true
   try{
    const light=smallScreen(box.clientWidth,590)
    const parts=[art,wheel]
    const painted=parts.map(async(img,i)=>{
     img.decoding='async'
     if(!img.src||img.complete&&!img.naturalWidth)img.src=i?'Арт/Ворот.webp':paperURL(id,box.clientWidth)
     try{if(!img.complete||!img.naturalWidth)await img.decode()}catch(err){
      if(!alive||i!==0)throw err
      img.src='Арт/Шахты-864.webp?v=20261228salt14'
      await img.decode()
     }
    })
    const inks={image:null}
    detail.decoding='async';detail.fetchPriority='low'
    if(!detail.src||detail.complete&&!detail.naturalWidth)detail.src='Арт/'+(light?'Промысел-600':'Промысел')+'.webp'
    if(detail.complete&&detail.naturalWidth)inks.image=detail
    else detail.decode().then(()=>{if(alive){inks.image=detail;inks.refresh?.()}},()=>{})
    const [mount]=await Promise.all([loadSalt(),...painted])
    if(!alive||layout!=='moon')return
    if(!mount)throw Error('Модуль недоступен')
    if(!inks.image){
     const far=new Image();far.src=window.zigongFar
     try{await far.decode();if(!inks.image)inks.image=far}catch{}
    }
    if(!alive||layout!=='moon')return
    port=mount(c,[...parts,inks],true)
    c.className='scene-ready';ready=true;resume()
   }catch(err){
    if(!alive||layout!=='moon')return
    // При неполадке сети оставляем читаемую статью и неподвижный полный рисунок.
    unavailable()
    if(art.naturalWidth)box.style.background='70% center / cover no-repeat url("'+art.src+'")'
    console.warn('Цзыгун. Статический вид',err)
   }finally{loading=false}
  }
  // Один и тот же кадр с момента появления картины до запуска управления лодками.
  function riverFrame(){
   const r=c.getBoundingClientRect(),W=r.width,H=r.height,map=view.getBoundingClientRect()
   const mobile=document.body.hasAttribute('data-sheet')
   const left=mobile?0:Math.max(0,document.querySelector('#panel').getBoundingClientRect().right-r.left)
   const hidden=document.body.hasAttribute('data-mini-hidden')
   const miniLeft=hidden?W:Math.max(W*.55,Math.min(W,map.left-r.left)),miniTop=hidden?H:map.top-r.top
   const aim=left+(miniLeft-left)*.46
   // В альбомной ориентации оставляем лицо ниже переключателя. Слева продолжается бумага.
   const k=Math.max(H/237,Math.min(W/480,Math.max((H-76)/131,W/695)))
   const short=W>480*k+.01
   const oy=H-239*k,ox=short?W*.452-240*k:Math.max(W-480*k,Math.min(0,aim-240*k))
   function draw(p){
    if(!short)return p.drawImage(art,ox,oy,480*k,240*k)
    const cut=ox+360*k
    p.drawImage(art,ox,oy,480*k,240*k)
    if(ox>0)p.drawImage(art,0,0,art.width*.19,art.height,0,oy,ox+91.2*k,240*k)
    p.drawImage(art,art.width*.75,0,art.width*.25,art.height,cut,oy,W-cut,240*k)
   }
   return {W,H,left,miniLeft,miniTop,k,ox,oy,short,draw}
  }
  change(layout)
  async function syncArt(){
   if(layout!=='moon'||loading||ready)return
   loading=true
   try{
    if(!art.src||art.complete!==false&&!art.naturalWidth)art.src=source
    const code=sceneCode(id)
    let sprites
    if(id==='leshan'){
     if(!boats.src||boats.complete&&!boats.naturalWidth)boats.src=leshanBoatsURL
     if(!boats.naturalWidth||!boats.complete)sprites=boats.decode().catch(()=>null)
    }
    if(id==='yading'){
     // Обход начинается на самой панораме. Первый кадр уже содержит
     // ближние планы, и при касании больше ничего догружать не нужно.
     yadingLayers={pines:extraImage(yadingPinesURL,'high'),desk:extraImage(yadingDeskURL,'high')}
     const pending=Object.values(yadingLayers).filter(img=>!img.complete||!img.naturalWidth)
     if(pending.length)sprites=Promise.all(pending.map(img=>img.decode()))
    }
    // Для кадрирования нужен код конкретного свитка. Монтируем его до
    // первой отрисовки, иначе при загрузке модуля уезжает весь пейзаж.
    const [mount]=await Promise.all([code,full()?art:art.decode(),sprites])
    if(!alive||layout!=='moon')return
    // Без обработчика три вида одного листа попали бы на экран одновременно.
    if(id==='yading'&&!mount)throw Error('Не загружен свиток Ядина')
    if(id==='leshan'&&mount&&boats.naturalWidth){
     port=mount(c,art,boats,riverFrame);c.className='scene-ready';ready=true
    }else{
     paint=paintLayers(id,art,boats,wheel,stand)
     ready=true;mountScene()
     if(id==='yading'&&!sheetScene)throw Error('Не удалось подготовить свиток Ядина')
     fit()
    }
    resume()
   }catch(error){
    if(!alive||layout!=='moon')return
    if(id==='yading'){
     ready=false;sheetScene?.dispose();sheetScene=null
     c.classList.remove('scene-ready')
    }
    unavailable();console.warn('Не удалось показать панораму',error)
   }finally{loading=false}
  }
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
   layer?.(g,start+(end-start)*u,y-dy*u+.27*Math.sin(t*1.7),1.48-.58*u,Math.min(1,u*9,(1-u)*9))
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
  // Свет охватывает весь видимый склон, включая продолжение под террасой.
  g.save();g.resetTransform();g.globalCompositeOperation='multiply';g.globalAlpha=.59*(1-rise)
  g.fillStyle='#52638a';g.fillRect(0,0,still.width,still.height)
  g.globalCompositeOperation='soft-light';g.globalAlpha=.28*rise
  g.fillStyle='#ffae82';g.fillRect(0,0,still.width,still.height);g.restore()
 }else if(id==='sanxingdui'){
  for(const [i,x,y] of [[0,282,104],[1,343,124],[2,418,108]]){
   const r=.8+.7*Math.sin(t*1.3-i*2)
   stroke(x-r,y,x+r,y,'#fffbea',.54);stroke(x,y-r*1.6,x,y+r*1.6,'#fffbea',.54)
   plume(x-27,y+37,40,17,i/3)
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
 if(id==='leshan'&&boats.naturalWidth){
  const hull=(x,w,h)=>(g,X,Y,s=1,opacity=1)=>{
   g.save();g.globalAlpha*=opacity
   g.drawImage(boats,x,0,320,h,X-w*s/2,Y-h*w*s/640,w*s,h*w*s/320)
   g.restore()
  }
  layers.ferry=hull(0,20,176)
  layers.skiff=hull(320,11,204)
 }
 if(id==='tears')layers.fog=cut(55,127,99,36)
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
