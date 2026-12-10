let wantedLayout=null
const view=$('view'),panel=$('panel'),land=$('land'),marks=$('marks')
let scale=1,x=0,y=0,current=-1,saved=null,backTo='map',timer,nightMode=false
const footer=document.querySelector('aside footer')
const setView=n=>{
 footer.querySelectorAll('.step').forEach(b=>b.remove())
 $('atlasHome').classList.toggle('back',n==='detail')
 document.body.className=n+(nightMode?' night':'');mapTabbable(n==='')}
let refocusEl=null
function mapTabbable(on){document.querySelectorAll('.spot,.object').forEach(b=>{if(on)b.removeAttribute('tabindex');else b.setAttribute('tabindex','-1')})}
function announce(t){const l=$('live');if(l)l.textContent=t}
function focusHeading(){const h=panel.querySelector('h1,h2');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}
const num=n=>String(n).padStart(2,'0'),clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
const size=()=>Math.min(w()*.99,h()*1.14)
const origin=()=>[(w()-size())/2+size()*.034,(h()-size())/2+.011*size()]
const coord=p=>[(128+p[3]*256/360-197)/9,(128*(1-Math.asinh(Math.tan(p[4]*Math.PI/180))/Math.PI)-101)/9]
const base=p=>project(...coord(p)).map((a,j)=>a*size()+origin()[j])
const points=places.map((p,i)=>{
 let b=document.createElement('button');b.className='spot';b.innerHTML='<i class="leader"></i><i class="pin">'+placeSign(p[0])+'</i><span>'+p[1]+'</span>';b.dataset.id=p[0];b.title=p[1];b.setAttribute('aria-label',p[1]);b.onclick=()=>go('place/'+p[0],false,document.body.dataset.layout==='moon'?null:size()*scale);marks.append(b);return b
})
function draw(animate=false){
 let W=w(),H=h(),D=size(),[ox,oy]=origin()
 const pad=world3D ? D*.29 : 0
 x=clamp(x,W*(1-scale)-pad,pad);y=clamp(y,H*(1-scale)-pad,pad)
 syncCompass();paintTerrain();$('flat')?.setAttribute('aria-pressed',String(tilt<1));$('vol')?.setAttribute('aria-pressed',String(tilt>=1))
 land.style.width=land.style.height=D+'px';land.style.transform='translate('+(x+ox*scale)+'px,'+(y+oy*scale)+'px) scale('+scale+')'
 marks.classList.toggle('far',scale<1.6)
 $('spirits').style.opacity=String(Math.max(0,Math.min(1,(1.9-scale)/.9))*(.55+.45*tilt/53))
 renderScene()
 let pos=places.map(p=>{if(world3D)return world3D.screen(...coord(p));let [a,b]=base(p);return [a*scale+x,b*scale+y]})
 const mini=document.body.dataset.layout==="moon"
 const diameter=mini?clamp(W*.078,16,24):clamp(W/29,28,39)+clamp((scale-1)*4,0,9)
 let radii=pos.map((_,i)=>{
  const id=places[i][0],r=diameter*(id==='chengdu' ? .57 : id==='kangding' ? .37 : .5)
  points[i].style.setProperty('--diameter',2*r+'px')
  return r
 })
 // Раздвигаем только экранные знаки. Центр выбранного места остаётся на проекции.
 for(let pass=0;pass<12;pass++){
  let moved=false
  for(let i=0;i<pos.length;i++)for(let j=0;j<i;j++){
   const a=pos[i],b=pos[j],dx=a[0]-b[0],dy=a[1]-b[1],dist=Math.hypot(dx,dy)
   const gap=radii[i]+radii[j]+4-dist
   if(gap<.05)continue
   const ux=dist?dx/dist:1,uy=dist?dy/dist:0
   const shift=i===current?0:j===current?gap:gap/2
   a[0]+=ux*shift;a[1]+=uy*shift;b[0]-=ux*(gap-shift);b[1]-=uy*(gap-shift)
   moved=true
  }
  if(!moved)break
 }
 let occupied=pos.map(([a,b],i)=>{const r=radii[i];return [a-r,b-r,a+r,b+r]})
 for(let {el} of [...neighbors,...sprites.filter(s=>!s.el.hidden)]){let r=el.getBoundingClientRect(),v=view.getBoundingClientRect();occupied.push([r.left-v.left,r.top-v.top,r.right-v.left,r.bottom-v.top])}
 // Сохраняем место вокруг головы и плеч, если для подписи есть другой вариант.
 const quiet=world3D&&!mini?world3D.hollows().map(([u,v,width])=>{
  const [px,py]=world3D.screen(u,v),r=width*D*scale
  return [px-r*.34,py-r*.83,px+r*.34,py-r*.22]
 }):[]
 const avoid=mini?0:Math.max(48,document.querySelector('aside').getBoundingClientRect().right-view.getBoundingClientRect().left+24);window.safeLeft=avoid
 const fits=r=>r[0]>(W>750?avoid:2)&&r[1]>2&&r[2]<W-2&&r[3]<H-3&&!occupied.some(o=>r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1])
 const directions={chengdu:[1,0],sanxingdui:[1,-1],qingcheng:[-1,-1],siguniang:[-1,-1],tagong:[-1,0],tears:[0,-1],kangding:[-1,0],gongga:[-1,1],hailuo:[0,1],emei:[0,1],leshan:[1,0],zigong:[1,1],yading:[1,0]}
 let order=points.map((_,i)=>i).sort((a,b)=>Number(places[b][0]==="qingcheng")-Number(places[a][0]==="qingcheng"));if(current>=0)order.unshift(...order.splice(current,1))
 for(const i of order){
  let b=points[i],s=b.lastChild,[a,c]=pos[i];b.style.display=(a<0||a>W||c<0||c>H||a<(W>750?avoid:0))?'none':'block';if(b.style.display==='none')continue;b.classList.toggle('active',current===i);b.style.transform='translate('+a+'px,'+c+'px)'
  if(mini)b.tabIndex=a>7&&a<W-7&&c>7&&c<H-7?0:-1
  else if(document.body.dataset.layout)b.removeAttribute("tabindex")
  let l=s.offsetWidth,t=s.offsetHeight,at=null,backup=null
  for(let d of mini?[radii[i]+2,radii[i]+7,radii[i]+13]:[Math.ceil(occupied[i][2]-a)+2,24,30,42,55,72,92,115,134]){
   for(let [m,n] of [directions[places[i][0]]||[1,0],[1,0],[-1,0],[0,-1],[0,1],[1,-1],[-1,1],[-1,-1],[1,1]]){
    let u=m*d+(m-1)*l/2,v=n*d+(n-1)*t/2
    if(fits([a+u,c+v,a+u+l,c+v+t])){
     const option=[u,v,m*d,n*d]
     if(quiet.some(r=>a+u<r[2]&&a+u+l>r[0]&&c+v<r[3]&&c+v+t>r[1])){
      backup??=option;continue
     }
     at=option;break
    }
   }if(at)break
  }
  at??=backup
  s.style.visibility=at||i===current?'visible':'hidden'
  let [u,v,ex,ey]=at||(mini?[clamp(-l/2,4-a,W-a-l-4),c>H/2?-t-radii[i]:radii[i],0,0]:[12,-t/2,12,0]);s.style.left=u+'px';s.style.top=v+'px'
  let line=b.firstChild, gap=occupied[i][2]-a;line.style.marginLeft=gap+'px';line.style.transformOrigin=(-gap)+'px center';line.style.width=(at?Math.max(0,Math.hypot(ex,ey)-gap):0)+'px';line.style.transform='rotate('+Math.atan2(ey,ex)+'rad)'
  if(at)occupied.push([a+u-1,c+v-1,a+u+l+1,c+v+t+1])
 }
}
let flight=0,flightEnd=0,chosenTilt=null
function stopFlight(){cancelAnimationFrame(flight);clearTimeout(flightEnd)}
function fly(target,ms=820){
 const start=[scale,x,y,tilt],t0=performance.now();stopFlight()
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)ms=220
 function step(now){
  const u=clamp((performance.now()-t0)/ms,0,1),k=u*u*(3-2*u)
  ;[scale,x,y,tilt]=start.map((v,i)=>v+(target[i]-v)*k)
  draw()
  if(u<1)flight=requestAnimationFrame(step);else clearTimeout(flightEnd)
 }
 flight=requestAnimationFrame(step)
 // При задержке кадров завершить переход вовремя. Ручной жест отменяет оба вызова.
 flightEnd=setTimeout(()=>{cancelAnimationFrame(flight);[scale,x,y,tilt]=target;draw()},ms)
}

function orbitTo(angle,r,defer=false){
 stopFlight()
 const anchor=current>=0?places[current]:null,prev=anchor&&base(anchor)
 chosenTilt=tilt=angle;azimuth=r%360
 if(anchor){const next=base(anchor);x+=(prev[0]-next[0])*scale;y+=(prev[1]-next[1])*scale}
 if(defer)queueDraw();else draw()
}
function setTilt(t){
 chosenTilt=t
 if(tilt===t){stopFlight();draw();return}
 if(current<0)return fly([scale,x,y,t])
 const p=places[current],a=base(p),b=project(...coord(p),t).map((v,j)=>v*size()+origin()[j])
 fly([scale,x+(a[0]-b[0])*scale,y+(a[1]-b[1])*scale,t])
}
$('flat').onclick=()=>setTilt(0)
$('vol').onclick=()=>setTilt(53)
function zoom(f,a=w()/2,b=h()/2,animate=true){stopFlight();let z=clamp(scale*f,1,8);if(animate)return fly([z,a-(a-x)*z/scale,b-(b-y)*z/scale,tilt],340);x=a-(a-x)*z/scale;y=b-(b-y)*z/scale;scale=z;draw(animate)}
function intro(){setSide(340);panel.innerHTML='<h1>Сычуань</h1><button type="button" class="filmPreview" aria-label="Смотреть вступительный фильм"><span>Смотреть фильм</span></button><p>'+atlasIntro+'</p>';typo(panel)}
function overview(restore=false){if(chosenTilt===null)azimuth=restore&&saved?saved[4]:0;setView('');current=-1;let target=restore&&saved?saved.slice(0,4):[1,0,0,38];target[3]=chosenTilt??target[3];saved=null;intro();fly(target,560);announce('Карта провинции');applyMood(null);if(refocusEl&&refocusEl.isConnected){refocusEl.focus({preventScroll:true});refocusEl=null}}
function focusPlace(resetFrame=false,viaArrow=false,mapPixels){
 // Целевой наклон сохраняется и при клике до завершения перелёта.
 const angle=chosenTilt??tilt
 if(resetFrame){stopFlight();tilt=angle}
 const [a,b]=project(...coord(places[current]),angle).map((v,j)=>v*size()+origin()[j])
 const layout=document.body.dataset.layout
 // При клике сохраняем размер рельефа в пикселях даже при изменении ширины панели.
 const z=layout==='moon'?2.1:mapPixels>0?clamp(mapPixels/size(),1,8):layout==='scroll'?(viaArrow?3.1:2.45):w()<600?4:3.1
 const target=[z,w()*.52-a*z,h()*.48-b*z,angle]
 if(resetFrame){[scale,x,y,tilt]=target;draw()}
 else fly(target)
}
// Типограф: короткие слова не остаются в конце строки, тире не начинает строку.
function typo(root){
 ;(function walk(node){
  for(const c of [...node.childNodes]){
   if(c.nodeType===3){
    const before=c.textContent;let t=before
    t=t.replace(/(\d)\s+(?=[а-яё])/gi,'$1\u00A0')
    t=t.replace(/(?<![^\s(«"„—])([а-яё]{1,2}|для|при|про|над|под|без|что|как|чем|где|или|либо|это|его|её|уже|все|из-за|из-под|перед|через|между|после|среди|около|вдоль|возле|вокруг|сквозь|кроме)[ \t\u00a0]+/giu,'$1\u00a0')
    t=t.replace(/\s+—\s+/g,'\u00A0— ')
    if(t!==before)c.textContent=t
   }else if(c.nodeType===1&&!/^(SCRIPT|STYLE|TEXTAREA)$/.test(c.tagName))walk(c)
  }
 })(root)
}
const linkNames=[...places.map(p=>[p[0],p[1]]),['emei','Эмэй'],['tears','Ущелье Слез']].sort((a,b)=>b[1].length-a[1].length)
const linkRe=new RegExp('('+linkNames.map(n=>n[1].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','g')
function linkify(html,self){
 const box=document.createElement('div');box.innerHTML=html
 ;(function walk(node){
  for(const child of [...node.childNodes]){
   if(child.nodeType===3){
    const t=child.textContent
    linkRe.lastIndex=0;if(!linkRe.test(t))continue
    linkRe.lastIndex=0
    const frag=document.createDocumentFragment();let last=0,m
    while((m=linkRe.exec(t))){
     if(m.index>last)frag.append(t.slice(last,m.index))
     const id=(linkNames.find(n=>n[1]===m[1])||[])[0]
     if(!id||id===self)frag.append(m[1])
     else{const a=document.createElement('a');a.href='#place/'+id;a.textContent=m[1];a.className='intext';frag.append(a)}
     last=m.index+m[1].length
    }
    frag.append(t.slice(last));child.replaceWith(frag)
   }else if(child.nodeType===1&&child.tagName!=='A')walk(child)
  }
 })(box)
 return box.innerHTML
}
function placeSteps(prefix,prev,next){
 for(const [target,label,arrow] of [[prev,'Предыдущее место','‹'],[next,'Следующее место','›']]){
  const button=document.createElement('button')
  button.className='step';button.setAttribute('aria-label',label);button.textContent=arrow
  button.onclick=()=>go(prefix+target,true);footer.append(button)
 }
}
function openPlace(i,viaArrow=false,mapPixels){
 const fromList=document.body.classList.contains('list')
 if(!document.body.classList.contains('detail'))backTo=fromList?'list':'map'
 if(!saved)saved=[scale,x,y,tilt,azimuth]
 current=(i+places.length)%places.length;setView('detail')
 let [id,name,han,,,description]=places[current];const bio=book[id],subtitle=captions[id]||({huanglong:'Жёлтый дракон',jiuzhaigou:'Долина Девяти Деревень',emei:'Гора Эмэй'})[id]

 const prev=places[(current-1+places.length)%places.length][0],next=places[(current+1)%places.length][0]
 panel.innerHTML='<h2>'+name+'</h2>'+(subtitle?'<h3>'+subtitle+'</h3>':'')+'<article>'+linkify(bio?bio[1]:'<p>'+description+'</p>',id)+'</article>'+unityPictures(id)+(bio?sourceLink():'')
 placeSteps('place/',prev,next)
 setSide(vision.has(id)?vision.width():widthFor(bio?bio[1]:description));applyMood(id)
 typo(panel);panel.scrollTop=0;focusPlace(false,viaArrow,mapPixels);focusHeading();announce('Открыто: '+name)
}
function leavePlace(){refocusEl=document.activeElement&&document.activeElement.closest('.spot,.object');go(backTo==='list'?'list':'')}
function indexHeader(title,target=''){
 return `<button class="back" onclick="go('${target}')">← Назад</button><h2>${title}</h2>`
}
function showList(){
 setView('list');current=-1;setSide(360);applyMood(null)
 panel.innerHTML=indexHeader('Места')+places.map(p=>`<a class="entry" href="#place/${p[0]}">${p[1]}</a>`).join('')
 typo(panel);panel.scrollTop=0;draw();focusHeading();announce('Каталог: '+places.length+' мест')
}
function notFound(kind){
 vision.stop()
 current=-1;setView('')
 const isChapter=kind==='chapter'
 panel.innerHTML='<div class="han">?</div><h2>'+(isChapter?'Раздел не найден':'Место не найдено')+'</h2><p>В адресе опечатка или ссылка устарела. '+(isChapter?'Все разделы собраны в оглавлении.':'Все места есть в каталоге.')+'</p><button class="readfull" onclick="go(\''+(isChapter?'chapter':'list')+'\')">'+(isChapter?'К оглавлению':'Места')+'</button>'
 typo(panel);panel.scrollTop=0;focusHeading();announce(isChapter?'Раздел не найден':'Место не найдено')
}
$('catalog').onclick=()=>go('list')
mountSearch()
$('about').onclick=()=>go('chapter')
view.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0025),e.clientX-view.offsetLeft,e.clientY-view.offsetTop,false)}
// Угол на экране растёт по часовой стрелке. Разрыв ±180° не меняет направление жеста.
function turnDelta(ax,ay,bx,by){
 return Math.atan2(ax*by-ay*bx,ax*bx+ay*by)*180/Math.PI
}
const compass=$('compass')
let dial=null
function syncCompass(){
 compass.style.setProperty('--bearing',azimuth+'deg')
 compass.style.setProperty('--relief',String(.34+.66*tilt/68))
}
compass.onpointerdown=e=>{
 if(e.button!==0||dial||!world3D)return
 const b=compass.getBoundingClientRect()
 const cx=b.left+b.width/2,cy=b.top+b.height/2
 dial={id:e.pointerId,cx,cy,x:e.clientX-cx,y:e.clientY-cy,turned:false}
 const hub=compass.querySelector('.hub')
 dial.center=Math.hypot(dial.x,dial.y)<=b.width*hub.r.baseVal.value/hub.ownerSVGElement.viewBox.baseVal.width
 compass.toggleAttribute('data-tilting',dial.center)
 stopFlight()
 compass.setPointerCapture(e.pointerId)
}
compass.onpointermove=e=>{
 if(!dial||e.pointerId!==dial.id)return
 const u=e.clientX-dial.cx,v=e.clientY-dial.cy
 if(!dial.turned&&Math.hypot(u-dial.x,v-dial.y)<3)return
 dial.turned=true
 if(dial.center){
  const next=clamp(tilt+(dial.y-v)*.55,0,68)
  dial.y=v
  if(next!==tilt)orbitTo(next,azimuth,true)
  return
 }
 const delta=Math.hypot(u,v)>12&&Math.hypot(dial.x,dial.y)>12?turnDelta(dial.x,dial.y,u,v):0
 dial.x=u;dial.y=v
 if(delta)orbitTo(tilt,azimuth+delta,true)
}
function releaseDial(){
 dial=null
 compass.removeAttribute('data-tilting')
}
compass.onpointerup=e=>{
 if(!dial||e.pointerId!==dial.id)return
 if(!dial.turned)orbitTo(tilt,0)
 releaseDial()
}
compass.onpointercancel=compass.onlostpointercapture=e=>{if(dial?.id===e.pointerId)releaseDial()}
compass.onclick=e=>{if(!e.detail&&world3D)orbitTo(tilt,0)}
compass.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return
 e.preventDefault();e.stopPropagation()
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){
  orbitTo(clamp(tilt+(e.key==='ArrowUp'?5:-5),0,68),azimuth)
  return
 }
 orbitTo(tilt,e.key==='Home'?0:azimuth+(e.key==='ArrowRight'?10:-10))
}
let twist=0,turning=false
function pinchMap(prev,now,other){
 const ax=prev[0]-other[0],ay=prev[1]-other[1],bx=now[0]-other[0],by=now[1]-other[1]
 const before=Math.hypot(ax,ay),after=Math.hypot(bx,by)
 if(Math.min(before,after)<12){twist=0;turning=false;return}
 const rect=view.getBoundingClientRect()
 const px=other[0]-rect.left,py=other[1]-rect.top
 const z=clamp(scale*after/before,1,8)
 x=px-(px-x)*z/scale;y=py-(py-y)*z/scale;scale=z
 if(world3D&&document.body.dataset.layout!=='moon'){
  let delta=turnDelta(ax,ay,bx,by)
  if(!turning){
   twist+=delta
   turning=Math.abs(twist)>6
   delta=turning?twist-Math.sign(twist)*6:0
  }
  if(delta)orbitTo(tilt,azimuth+delta,true)
 }
 queueDraw()
}
const fingers=new Map()
view.oncontextmenu=e=>e.preventDefault()
let dragFrame=0
function queueDraw(){if(!dragFrame)dragFrame=requestAnimationFrame(()=>{dragFrame=0;draw()})}
let orbiting=false,downAt=null
function mapDetail(e,hover=false){
 const r=view.getBoundingClientRect()
 const id=world3D?.detailHit(e.clientX-r.left,e.clientY-r.top,hover)
 return id&&points[places.findIndex(p=>p[0]===id)]
}
view.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||fingers.size)return
 const skip=e.target.closest('nav,aside,.spot,button')
 if(skip)world3D?.detailHit(-Infinity,-Infinity,true)
 view.style.cursor=!skip&&mapDetail(e,true)?'pointer':''
})
view.addEventListener('pointerleave',()=>{world3D?.detailHit(-Infinity,-Infinity,true);view.style.cursor=''})
view.onpointerdown=e=>{if(e.target.closest('nav,aside'))return;stopFlight()
 const spot=e.target.closest('.spot')||(!e.target.closest('button')&&mapDetail(e));downAt={x:e.clientX,y:e.clientY,spot,moved:e.button!==0||e.shiftKey||fingers.size>0}
 orbiting=e.button===2||e.shiftKey
 view.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY]);twist=0;turning=false}
view.onpointermove=e=>{let prev=fingers.get(e.pointerId);if(!prev)return
 let now=[e.clientX,e.clientY];fingers.set(e.pointerId,now)
 if(downAt&&!downAt.moved&&(fingers.size>1||Math.hypot(now[0]-downAt.x,now[1]-downAt.y)>6))downAt.moved=true
 if(fingers.size===2)pinchMap(prev,now,[...fingers.values()].find(p=>p!==now))
 else if(fingers.size>2)return
 else if(orbiting){orbitTo(clamp(tilt+(prev[1]-now[1])*.26,0,68),world3D?azimuth+(now[0]-prev[0])*.22:0,true)}
 else{x+=now[0]-prev[0];y+=now[1]-prev[1];queueDraw()}}
view.onpointerup=e=>{fingers.delete(e.pointerId);twist=0;turning=false;if(downAt&&!downAt.moved&&downAt.spot)downAt.spot.click();downAt=null}
view.onlostpointercapture=e=>{if(fingers.has(e.pointerId))view.onpointercancel(e)}
view.onpointercancel=e=>{fingers.delete(e.pointerId);twist=0;turning=false;downAt=null}
// Модальное фото сохраняет позицию прокрутки и фокус на миниатюре.
const photo=document.createElement('dialog')
photo.id='atlasPhoto'
photo.setAttribute('aria-label','Фотография из Юнити')
photo.innerHTML='<button type="button" autofocus>Закрыть ×</button><img alt="">'
document.body.append(photo)
panel.addEventListener('click',e=>{
 const link=e.target.closest('.unity-pics a')
 if(!link)return
 e.preventDefault()
 const img=photo.querySelector('img')
 img.alt=link.querySelector('img').alt
 img.src=link.href
 link.focus({preventScroll:true})
 photo.showModal()
})
photo.onclick=()=>photo.close()
window.addEventListener('hashchange',()=>{if(photo.open)photo.close();if($('atlasFinder').open)$('atlasFinder').close()})
window.onkeydown=e=>{
 if(dreams.key(e))return
 if($('atlasFinder').open||photo.open||document.querySelector('#inkFilm[open]'))return
 if(e.key==='Escape'){if(document.body.classList.contains('detail'))leavePlace();else if(document.body.className.replace('night','').trim())go('');return}
 if(current>=0&&document.body.classList.contains('detail')&&['ArrowRight','ArrowLeft'].includes(e.key)){const d=e.key==='ArrowRight'?1:-1;go('place/'+places[(current+d+places.length)%places.length][0],true)}
}
window.onresize=()=>{if(typeof paintClouds==='function')paintClouds();if(innerWidth>800)setSide(current>=0&&vision.has(places[current][0])&&!manualSide?vision.width():parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--side'))||340);current>=0?focusPlace():draw()}
tilt=38;intro();draw();document.fonts.ready.then(()=>draw())
function sourceLink(){
 return '<a class="source" href="https://unity-wod-serial.ru/index.php/Сычуань" target="_blank" rel="noopener">Сычуань в Юнити ↗</a>'
}
function chapter(id=''){
 const ids=atlasChapters
 if(id&&!ids.includes(id))return notFound('chapter')
 current=-1;setView('reading');setSide(360);applyMood(null)
 panel.innerHTML=indexHeader('О провинции')+
  ids.map(k=>`<details class="province-section"${id===k?' open':''}>
   <summary class="entry">${book[k][0]}</summary>
   <article>${linkify(book[k][1],'')}${sourceLink()}</article>
  </details>`).join('')
 typo(panel);panel.scrollTop=0;draw();focusHeading()
 const target=panel.querySelector('details[open]')
 if(target)panel.scrollTop=target.getBoundingClientRect().top-panel.getBoundingClientRect().top-panel.querySelector('.back').offsetHeight
}
function go(hash,viaArrow=false,mapPixels){
 const cur=location.hash.replace(/^#/,'')
 if(cur!==hash)history.pushState(null,'','#'+hash)
 applyHash(viaArrow,mapPixels)
}
let worldTransition,routeVersion=0
function applyHash(viaArrow=false,mapPixels,initial=false){
 const version=++routeVersion
 const target=location.hash.split('/')[0]
 const crossing=target!=='#people'&&(target==='#dream')!==document.body.hasAttribute('data-dream')
 const render=()=>{
  if(version!==routeVersion)return
  renderHash(viaArrow,mapPixels)
  dreams.restore()
 }
 worldTransition?.skipTransition()
 if(initial||!crossing||matchMedia('(prefers-reduced-motion: reduce)').matches)return render()
 if(!document.startViewTransition){
  render()
  view.animate([{opacity:.25},{opacity:1}],{duration:760,easing:'ease-out'})
  return
 }
 const transition=worldTransition=document.startViewTransition(render)
 transition.finished.finally(()=>{if(worldTransition===transition)worldTransition=null})
}
function renderHash(viaArrow,mapPixels){
 const raw=location.hash.replace(/^#/,''),parts=raw.split('/'),kind=parts[0],id=parts[1]
 if(dreams.route(kind,id))return
 if(kind==='place'){wantedLayout=parts[2]==='panorama'?'moon':wantedLayout;const i=places.findIndex(p=>p[0]===id);if(!id)overview(true);else if(i>=0)openPlace(i,viaArrow,mapPixels);else notFound('place')}
 else if(kind==='read'){const i=places.findIndex(p=>p[0]===id);if(!id)overview(true);else if(i>=0)openPlace(i);else notFound('place')}
 else if(kind==='chapter')chapter(id||'')
 else if(kind==='list')showList()
 else overview(true)
}
window.onhashchange=()=>applyHash()
if(vision&&vision.onChange)vision.onChange(mode=>{if(current<0)return;const id=places[current][0],h='#place/'+id+(mode==='moon'?'/panorama':'');if(location.hash!==h)try{history.replaceState(null,'',h)}catch{}})

// Настроение места: заливка цвета, туман, облака. Переход 700 мс, без резких смен.
let moodState={r:0,g:0,b:0,a:0},moodRAF=0
const cld=$('clouds');let cloudA=0,cloudSpeed=.05,cloudRAF=0,cloudT=0
const blobs=Array.from({length:9},(_,i)=>({x:Math.random(),y:.12+Math.random()*.66,r:.16+Math.random()*.24,sp:.18+Math.random()*.42}))
function paintClouds(){
 const W=cld.width=w(),H=cld.height=h();if(!W||!H)return
 const c=cld.getContext('2d');c.clearRect(0,0,W,H)
 if(cloudA<=0)return
 const night=nightMode,base=night?'208,216,228':'255,251,240'
 for(const b of blobs){
  const x=((b.x+cloudT*b.sp*cloudSpeed)%1.5-.25)*W,y=b.y*H,r=b.r*Math.min(W,H)*1.5
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,'rgba('+base+','+(.11*cloudA)+')');g.addColorStop(1,'rgba('+base+',0)')
  c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()
 }
}
function cloudLoop(t){cloudT=t/1000;paintClouds();cloudRAF=requestAnimationFrame(cloudLoop)}
function setClouds(a,speed){
 cloudA=a;cloudSpeed=speed||.05
 if(parent!==window){paintClouds();return}
 if(a>0.02){if(!cloudRAF)cloudRAF=requestAnimationFrame(cloudLoop)}
 else{cancelAnimationFrame(cloudRAF);cloudRAF=0;paintClouds()}
}
function applyMood(id){
 vision.start(id,wantedLayout);wantedLayout=null
 document.body.dataset.place=id||''
 if(world3D)world3D.grade(id)
 if(id==='tears'){
  const vignette=document.createElement('div');vignette.className='vista';vignette.setAttribute('aria-hidden','true')
  panel.querySelector('article').before(vignette)
 }
 const m=(id&&typeof moods!=='undefined'&&moods[id])||{c:[0,0,0],a:0,fog:0,clouds:0}
 const from={...moodState},to={r:m.c[0],g:m.c[1],b:m.c[2],a:world3D&&['tears','jiuzhaigou','emei'].includes(id)?0:m.a}
 cancelAnimationFrame(moodRAF)
 const t0=performance.now()
 const step=now=>{
  const u=Math.min(1,(now-t0)/700),k=u*u*(3-2*u)
  moodState={r:Math.round(from.r+(to.r-from.r)*k),g:Math.round(from.g+(to.g-from.g)*k),b:Math.round(from.b+(to.b-from.b)*k),a:from.a+(to.a-from.a)*k}
  const el=$('mood');el.style.background='rgba('+moodState.r+','+moodState.g+','+moodState.b+','+moodState.a.toFixed(3)+')'
  el.style.setProperty('--mood-vig',(m.fog*.8).toFixed(2))
  el.style.setProperty('--mood-fog',(m.fog).toFixed(2))
  if(u<1)moodRAF=requestAnimationFrame(step)
 }
 moodRAF=requestAnimationFrame(step)
 cld.style.opacity=m.fog
 setClouds(world3D||matchMedia('(prefers-reduced-motion: reduce)').matches?0:m.clouds,m.fog>0?0.03+m.fog*0.08:0.04)
}

function applyNight(on){
 nightMode=on;document.body.classList.toggle('night',on);document.documentElement.classList.toggle('night',on)
 try{if(parent===window&&!location.search.match(/day|night|test/))localStorage.setItem('ink-preview-night',on?'1':'0')}catch(e){}
 if(world3D&&world3D.setNight)world3D.setNight(on)
 if(typeof paintClouds==='function')paintClouds()
 const t=$('theme');t.textContent=on?'☀':'☾';t.setAttribute('aria-pressed',String(on));t.setAttribute('aria-label',on?'Светлая тема':'Тёмная тема')
}
$('theme').onclick=()=>applyNight(!document.body.classList.contains('night'))
// При первом запуске светлая бумага продолжает последний кадр фильма.
let startNight=false;try{const v=localStorage.getItem('ink-preview-night');if(v!==null)startNight=v==='1'}catch(e){}
if(/[?&]day/.test(location.search))startNight=false
applyNight(location.search.includes('?night')||startNight)
typo(document.querySelector('aside'));typo(document.querySelector('footer'))

function widthFor(html){const n=(html||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().length;return n<350?340:n<900?450:580}
var manualSide=0
function setSide(px){
 if(innerWidth<=800)return
 const v=clamp(Math.round(px),280,Math.min(760,innerWidth*.62))
 document.documentElement.style.setProperty('--side',v+'px')
}
const split=$('split')
let dragX=0,dragSide=0
split.onpointerdown=e=>{e.preventDefault();split.setPointerCapture(e.pointerId);dragX=e.clientX;dragSide=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--side'))||340}
split.onpointermove=e=>{if(!split.hasPointerCapture(e.pointerId))return;manualSide=clamp(dragSide+e.clientX-dragX,280,Math.min(760,innerWidth*.62));document.documentElement.style.setProperty('--side',manualSide+'px');draw()}
split.onpointerup=()=>{}
split.ondblclick=()=>{manualSide=0;setSide(current>=0&&vision.has(places[current][0])?vision.width():widthFor(panel.querySelector('article')?panel.querySelector('article').innerHTML:''));draw()}
split.onkeydown=e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault()
 const cur=manualSide||parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--side'))||340
 manualSide=clamp(cur+(e.key==='ArrowRight'?24:-24),280,Math.min(760,innerWidth*.62))
 document.documentElement.style.setProperty('--side',manualSide+'px');draw()}

dreams.init()
if(location.hash)applyHash(false,undefined,true)
