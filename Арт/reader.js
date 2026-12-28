let wantedLayout=null
const view=$('view'),panel=$('panel'),land=$('land'),marks=$('marks')
let scale=1,x=0,y=0,current=-1,saved=null,backTo='map',timer,nightMode=false
const footer=document.querySelector('aside footer')
// Смягчаем край прокрутки только над видимой нижней навигацией.
function updatePanelEdge(){
 if(document.body.hasAttribute('data-sheet'))return
 const remaining=Math.ceil(panel.scrollHeight-panel.clientHeight-panel.scrollTop)
 panel.toggleAttribute('data-more',remaining>1)
 const fade=Math.max(0,Math.min(30,remaining))+'px'
 if(panel.style.getPropertyValue('--fade-edge')!==fade)panel.style.setProperty('--fade-edge',fade)
}
panel.addEventListener('scroll',updatePanelEdge,{passive:true})
panel.addEventListener('toggle',updatePanelEdge,true)
panel.addEventListener('load',updatePanelEdge,true)
new ResizeObserver(updatePanelEdge).observe(panel)
new MutationObserver(updatePanelEdge).observe(panel,{childList:true})
document.fonts.ready.then(updatePanelEdge)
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
function markerAnchor(place,zoom){
 const [u,v]=coord(place)
 const anchor=world3D&&document.body.dataset.layout!=='moon'&&world3D.anchor(place[0])
 if(!anchor||zoom<=1.12)return [u,v]
 const t=clamp((zoom-1.12)/.65,0,1),k=t*t*(3-2*t)
 if(k===1)return anchor
 return [u+(anchor[0]-u)*k,v+(anchor[1]-v)*k,elevation(u,v)+(anchor[2]-elevation(u,v))*k]
}
const base=p=>project(...coord(p)).map((a,j)=>a*size()+origin()[j])
const points=places.map((p,i)=>{
 let b=document.createElement('button');b.className='spot';b.innerHTML='<i class="leader"></i><i class="anchor-stem"></i><i class="pin">'+placeSign(p[0])+'</i><span>'+p[1]+'</span>';b.dataset.id=p[0];b.title=p[1];b.setAttribute('aria-label',p[1]);b.onclick=()=>go('place/'+p[0],false,document.body.dataset.layout==='moon'?null:size()*scale);marks.append(b);return b
})
// При переносе и повороте камеры подпись едет со знаком. Сторону выбираем
// один раз для данной ширины. Прокрутка шторки не сбрасывает раскладку.
const labelPlan=new Map()
let planWidth=0,overviewPlanned=false
function draw(animate=false){
 let W=w(),H=h(),D=size(),[ox,oy]=origin()
 const pad=world3D ? D*.29 : 0
 x=clamp(x,W*(1-scale)-pad,pad);y=clamp(y,H*(1-scale)-pad,pad)
 syncCompass();paintTerrain();$('flat')?.setAttribute('aria-pressed',String(tilt<1));$('vol')?.setAttribute('aria-pressed',String(tilt>=1))
 land.style.width=land.style.height=D+'px';land.style.transform='translate('+(x+ox*scale)+'px,'+(y+oy*scale)+'px) scale('+scale+')'
 marks.classList.toggle('far',scale<1.6)
 $('spirits').style.opacity=String(Math.max(0,Math.min(1,(1.9-scale)/.9))*(.55+.45*tilt/53))
 renderScene()
 const anchors=places.map(p=>{if(world3D)return world3D.screen(...markerAnchor(p,scale));let [a,b]=base(p);return [a*scale+x,b*scale+y]})
 const mini=document.body.dataset.layout==="moon"
 const diameter=mini?clamp(W*.078,16,24):clamp(W/29,28,39)+clamp((scale-1)*4,0,9)
 // Ширина панели меняется при выборе места. Это не поворот экрана.
 if(!mini&&planWidth!==innerWidth){labelPlan.clear();planWidth=innerWidth;overviewPlanned=false}
 if(!mini&&!overviewPlanned&&scale===1&&current<0&&W&&H){labelPlan.clear();overviewPlanned=true}
 const dragonBox=world3D&&!mini&&world3D.clearance('jiuzhaigou')
 const pos=anchors.map(([a,b])=>[a,b])
 let radii=pos.map((_,i)=>{
  const id=places[i][0],r=diameter*(id==='chengdu' ? .57 : id==='kangding' ? .37 : .5)
  points[i].style.setProperty('--diameter',2*r+'px')
  if(world3D&&!mini)pos[i][1]+=(r+3)*clamp((scale-1.12)/.65,0,1)
  if(dragonBox&&id==='jiuzhaigou'){
   const [px,py]=pos[i],pad=r*1.35+4
   if(px>dragonBox[0]-pad&&px<dragonBox[2]+pad&&py>dragonBox[1]-pad&&py<dragonBox[3]+pad){
    pos[i][1]=dragonBox[3]+pad
   }
  }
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
 if(dragonBox)occupied.push(dragonBox)
 const sheet=document.body.hasAttribute('data-sheet')
 // Компас и масштаб накладываются поверх карты, не сдвигая подписи.
 if(sheet&&!mini&&!labelPlan.size){
  const r=document.querySelector('.atlasModes').getBoundingClientRect()
  if(r.width&&r.height)occupied.push([r.left-4,r.top-4,r.right+4,r.bottom+4])
  occupied.push([0,H-26,W,H])
 }
 if(mini||!labelPlan.size)for(let {el} of [...neighbors,...sprites.filter(s=>!s.el.hidden)]){let r=el.getBoundingClientRect(),v=view.getBoundingClientRect();occupied.push([r.left-v.left,r.top-v.top,r.right-v.left,r.bottom-v.top])}
 // Сохраняем место вокруг головы и плеч, если для подписи есть другой вариант.
 const quiet=world3D&&!mini&&!labelPlan.size?world3D.hollows().map(([u,v,width])=>{
  const [px,py]=world3D.screen(u,v),r=width*D*scale
  return [px-r*.34,py-r*.83,px+r*.34,py-r*.22]
 }):[]
 const avoid=mini||sheet?0:Math.max(48,document.querySelector('aside').getBoundingClientRect().right-view.getBoundingClientRect().left+24);window.safeLeft=avoid
 const fits=r=>r[0]>(W>750?avoid:2)&&r[1]>2&&r[2]<W-2&&r[3]<H-3&&!occupied.some(o=>r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1])
 const directions={chengdu:[1,0],sanxingdui:[1,-1],qingcheng:[-1,-1],siguniang:[-1,-1],tagong:[-1,0],tears:[0,-1],kangding:[-1,0],gongga:[-1,1],hailuo:[0,1],emei:[0,1],leshan:[1,0],zigong:[1,1],yading:[1,0]}
 let order=points.map((_,i)=>i).sort((a,b)=>Number(places[b][0]==="qingcheng")-Number(places[a][0]==="qingcheng"));if(current>=0)order.unshift(...order.splice(current,1))
 for(const i of order){
  const b=points[i],s=b.lastChild,[a,c]=pos[i]
  // При пересечении края видимая часть названия уходит вместе с картой.
  const margin=mini?0:300
  b.style.display=(a < (W>750?avoid:0)-margin||a>W+margin||c < -margin||c>H+margin)?'none':'block'
  if(b.style.display==='none')continue
  b.classList.toggle('active',current===i)
  b.style.transform='translate('+a+'px,'+c+'px)'
  if(mini)b.tabIndex=a>7&&a<W-7&&c>7&&c<H-7?0:-1
  else if(a<avoid||a>W||c<0||c>H)b.tabIndex=-1
  else if(document.body.dataset.layout||!document.body.matches('.detail,.list,.reading'))b.removeAttribute("tabindex")
  // Когда соседние знаки раздвинуты, тонкий штрих доводит глаз до основания.
  const dx=anchors[i][0]-a,dy=anchors[i][1]-c
  const stem=b.querySelector('.anchor-stem')
  stem.style.width=(world3D&&!mini?Math.max(0,Math.hypot(dx,dy)-radii[i]):0)+'px'
  stem.style.transform='rotate('+Math.atan2(dy,dx)+'rad) translateX('+radii[i]+'px)'
  let l=s.offsetWidth,t=s.offsetHeight,at=null,backup=null
  let fixed=!mini&&labelPlan.get(i)
  if(!fixed)for(let d of mini?[radii[i]+2,radii[i]+7,radii[i]+13]:[Math.ceil(occupied[i][2]-a)+2,24,30,42,55,72,92,115,134]){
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
  if(!mini&&!fixed&&l&&t){
   const [ex,ey]=at?at.slice(2):directions[places[i][0]]||[1,0]
   fixed={m:Math.sign(ex),n:Math.sign(ey),extra:at?Math.max(0,Math.abs(ex)-radii[i]-2,Math.abs(ey)-radii[i]-2):0,quiet:!at}
   labelPlan.set(i,fixed)
  }
  if(fixed){
   const {m,n,extra}=fixed
   // Длинная выноска плавно сокращается по мере приближения.
   const gap=radii[i]+2+extra/scale
   at=[m*gap+(m-1)*l/2,n*gap+(n-1)*t/2,m*gap,n*gap]
  }
  const muted=fixed&&fixed.quiet&&scale<1.6
  s.style.visibility=(at&&!muted)||i===current?'visible':'hidden'
  let [u,v,ex,ey]=at||(mini?[clamp(-l/2,4-a,W-a-l-4),c>H/2?-t-radii[i]:radii[i],0,0]:[12,-t/2,12,0]);s.style.left=u+'px';s.style.top=v+'px'
  let line=b.firstChild, gap=occupied[i][2]-a;line.style.marginLeft=gap+'px';line.style.transformOrigin=(-gap)+'px center';line.style.width=(at&&!muted?Math.max(0,Math.hypot(ex,ey)-gap):0)+'px';line.style.transform='rotate('+Math.atan2(ey,ex)+'rad)'
  if(at&&!muted)occupied.push([a+u-1,c+v-1,a+u+l+1,c+v+t+1])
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
function provincePage(){return '<h1>Сычуань</h1><button type="button" class="filmPreview" aria-label="Смотреть вступительный фильм"><span>Смотреть фильм</span></button><p>'+atlasIntro+'</p><h2 class="provinceHeading">О провинции</h2>'+provinceSections('',placesLink('list'))
 }
function intro(){
 setSide(340);panel.innerHTML=provincePage();typo(panel);panel.scrollTop=0
}
function placesLink(route){
 return '<a class="source placesLink" href="#'+route+'">Все места →</a>'
}
function overview(restore=false){wantedLayout='scroll';if(chosenTilt===null)azimuth=restore&&saved?saved[4]:0;setView('');current=-1;let target=restore&&saved?saved.slice(0,4):[1,0,0,38];target[3]=chosenTilt??target[3];saved=null;intro();fly(target,560);announce('Карта провинции');applyMood(null);if(refocusEl&&refocusEl.isConnected){refocusEl.focus({preventScroll:true});refocusEl=null}}
function focusPlace(resetFrame=false,viaArrow=false,mapPixels){
 // Целевой наклон сохраняется и при клике до завершения перелёта.
 const angle=chosenTilt??tilt
 if(resetFrame){stopFlight();tilt=angle}
 const layout=document.body.dataset.layout
 // При клике сохраняем размер рельефа в пикселях даже при изменении ширины панели.
 const z=layout==='moon'?2.1:mapPixels>0?clamp(mapPixels/size(),1,8):layout==='scroll'?(viaArrow?3.1:2.45):w()<600?4:3.1
 const [u,v]=markerAnchor(places[current],z)
 const [a,b]=project(u,v,angle).map((v,j)=>v*size()+origin()[j])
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
 const panoramaStep=viaArrow&&current>=0&&document.body.dataset.layout==='moon'&&document.body.classList.contains('detail')
 if(!document.body.classList.contains('detail'))backTo=fromList?'list':'map'
 if(!saved)saved=[scale,x,y,tilt,azimuth]
 current=(i+places.length)%places.length;setView('detail')
 let [id,name,han,,,description]=places[current];const bio=book[id],subtitle=captions[id]||({huanglong:'Жёлтый дракон',jiuzhaigou:'Долина Девяти Деревень',emei:'Гора Эмэй'})[id]

 const prev=places[(current-1+places.length)%places.length][0],next=places[(current+1)%places.length][0]
 panel.innerHTML='<h2>'+name+'</h2>'+(subtitle?'<h3>'+subtitle+'</h3>':'')+'<article>'+linkify(bio?bio[1]:'<p>'+description+'</p>',id)+'</article>'+unityPictures(id)+placeSource(id)
 for(const slot of panel.querySelectorAll('article [data-unity]'))slot.outerHTML=unityPictures(slot.dataset.unity)
 placeSteps('place/',prev,next)
 setSide(vision.has(id)?vision.width():widthFor(bio?bio[1]:description));applyMood(id)
 typo(panel);panel.scrollTop=0
 // При листании ставим врезку на новую точку вместе с картиной. При входе и на большой карте оставляем перелёт.
 focusPlace(panoramaStep&&document.body.dataset.layout==='moon',viaArrow,mapPixels)
 focusHeading();announce('Открыто: '+name)
}
function leavePlace(){refocusEl=document.activeElement&&document.activeElement.closest('.spot,.object');go(backTo==='list'?$('catalog').hash.slice(1):'')}
function indexHeader(title,target=''){
 return `<button class="back" onclick="go('${target}')">← Назад</button><h2>${title}</h2>`
}
function placesPage(dream,home='',panorama=false){
 const entries=dream?dreamPlaces.map(p=>[p.id,p.title]):places
 const prefix=dream?'dream':'place'
 return indexHeader('Места',home)+entries.map(([id,title])=>`<a class="entry" href="#${prefix}/${id}${panorama?'/panorama':''}">${title}</a>`).join('')+(dream?'':sourceLink('Сычуань#Интересные_места','Места Сычуани в Юнити'))
}
function showList(id,panorama){
 // Адрес списка сохраняет исходное место и ракурс даже при возврате через историю.
 const index=places.findIndex(p=>p[0]===id)
 const mode=panorama&&index>=0?'moon':'scroll'
 if(index<0){
  current=-1;setSide(360);wantedLayout='scroll';applyMood(null)
 }else if(current!==index||document.body.dataset.layout!==mode){
  wantedLayout=mode;openPlace(index)
 }
 setView('list')
 const home=index<0?'':'place/'+id+(panorama?'/panorama':'')
 panel.innerHTML=placesPage(false,home,mode==='moon')
 typo(panel);panel.scrollTop=0;draw();focusHeading();announce('Каталог: '+places.length+' мест')
}
function notFound(kind){
 vision.stop()
 current=-1;setView('')
 const isChapter=kind==='chapter'
 panel.innerHTML='<div class="han">?</div><h2>'+(isChapter?'Раздел не найден':'Место не найдено')+'</h2><p>В адресе опечатка или ссылка устарела. '+(isChapter?'Все разделы собраны в оглавлении.':'Все места есть в каталоге.')+'</p><button class="readfull" onclick="go(\''+(isChapter?'chapter':'list')+'\')">'+(isChapter?'К оглавлению':'Места')+'</button>'
 typo(panel);panel.scrollTop=0;focusHeading();announce(isChapter?'Раздел не найден':'Место не найдено')
}
mountSearch()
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
 if(e.button!==0||dial||!world3D||document.body.hasAttribute('data-dream'))return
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
 if(!dial.turned){
  if(document.body.hasAttribute('data-sheet'))setTilt(tilt<1?53:0)
  else orbitTo(tilt,0)
 }
 releaseDial()
}
compass.onpointercancel=compass.onlostpointercapture=e=>{if(dial?.id===e.pointerId)releaseDial()}
compass.onclick=e=>{
 if(!e.detail&&world3D){
  if(document.body.hasAttribute('data-sheet'))setTilt(tilt<1?53:0)
  else orbitTo(tilt,0)
 }
}
compass.onkeydown=e=>{
 if(document.body.hasAttribute('data-dream'))return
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
let weatherPlace=null,stopWeather
function hoverWeather(id){
 if(weatherPlace===id)return
 stopWeather?.();weatherPlace=id
 stopWeather=id?arrival(id,true):null
}
function clearMapHover(){
 world3D?.detailHit(-Infinity,-Infinity,true)
 hoverWeather(null);view.style.cursor=''
}
view.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||fingers.size)return
 if(document.body.dataset.layout==='moon'||document.body.hasAttribute('data-dream')){clearMapHover();return}
 const spot=e.target.closest('.spot'),skip=spot||e.target.closest('nav,aside,button')
 if(skip)world3D?.detailHit(-Infinity,-Infinity,true)
 const point=spot||(!skip&&mapDetail(e,true))
 hoverWeather(point?.dataset?.id||null)
 view.style.cursor=point?'pointer':''
})
view.addEventListener('pointerleave',clearMapHover)
view.addEventListener('pointerdown',clearMapHover)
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
 const preview=link.querySelector('img')
 img.alt=preview.alt
 // При медленной связи в окне сразу остаётся та же миниатюра.
 img.src=preview.src
 if(preview.src!==link.href){
  const high=new Image()
  high.onload=()=>{if(photo.open&&img.src===preview.src)img.src=high.src}
  high.src=link.href
 }
 link.focus({preventScroll:true})
 photo.showModal()
})
photo.onclick=()=>photo.close()
window.addEventListener('hashchange',()=>{if(photo.open)photo.close();if($('atlasFinder').open)$('atlasFinder').close()})
window.onkeydown=e=>{
 if(document.body.hasAttribute('data-page')){
  if(e.key==='Escape'&&!document.querySelector('dialog[open]'))mobilePage.close()
  return
 }
 if(dreams.key(e))return
 if($('atlasFinder').open||photo.open||document.querySelector('#inkFilm[open]'))return
 if(e.key==='Escape'){if(document.body.classList.contains('detail'))leavePlace();else if(document.body.className.replace('night','').trim())go('');return}
 if(current>=0&&document.body.classList.contains('detail')&&['ArrowRight','ArrowLeft'].includes(e.key)){const d=e.key==='ArrowRight'?1:-1;go('place/'+places[(current+d+places.length)%places.length][0],true)}
}
window.onresize=()=>{if(typeof paintClouds==='function')paintClouds();if(innerWidth>800)setSide(current>=0&&vision.has(places[current][0])&&!manualSide?vision.width():parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--side'))||340);current>=0?focusPlace():draw()}
tilt=38;intro();draw();document.fonts.ready.then(()=>draw())
function sourceLink(page='Сычуань',label='Сычуань в Юнити'){
 return `<a class="source unitySource" href="https://unity-wod-serial.ru/index.php/${page}" target="_blank" rel="noopener">${label} ↗</a>`
}
function placeSource(id){
 const page={emei:'Гора_Эмэй',leshan:'Лэшань',zigong:'Цзыгун',tears:'Слеза_Мира',qingcheng:'Путь_Небесных_Наставников'}[id]
 if(page)return sourceLink(page,page.replaceAll('_',' ')+' в Юнити')
 const section={chengdu:'Общеизвестная_информация',jiuzhaigou:'Цзючжайгоу_/_Долина_Девяти_Деревень',
  siguniang:'Гора_Четырех_Сестер',gongga:'Гора_Гунгашань_/_«Король_гор_Сычуани»',
  hailuo:'Ледник_Хайлоугoу',huanglong:'Хуанлун_/_«Жёлтый_дракон»',sanxingdui:'Три_Звездных_Кургана',
  yading:'Даочэн-Ядин',tagong:'Тагун'}[id]
 return sourceLink(section?'Сычуань#'+section:'Сычуань')
}
function provinceText(k){
 const html=book[k][1]
 return linkify(k==='travel'?html.replace('Танцующий на Лезвии','<a class="intext" href="#people/blade-dancer">Танцующий на Лезвии</a>'):html,'')
}
function provinceSections(id='',afterChapters=''){
 return atlasChapters.map(k=>`<details class="province-section"${id===k?' open':''}>
   <summary class="entry">${book[k][0]}</summary>
   <article>${provinceText(k)}${k==='river'?sourceLink('Девятое_русло','Девятое русло в Юнити'):''}</article>
  </details>`).join('')+afterChapters+sourceLink()
}
function chapter(id=''){
 const ids=atlasChapters
 if(id&&!ids.includes(id))return notFound('chapter')
 current=-1;setView('reading');setSide(360);applyMood(null)
 panel.innerHTML=indexHeader('О провинции')+
  provinceSections(id)
 typo(panel);panel.scrollTop=0;draw();focusHeading()
 const target=panel.querySelector('details[open]')
 if(target)panel.scrollTop=target.getBoundingClientRect().top-panel.getBoundingClientRect().top-panel.querySelector('.back').offsetHeight
}
function go(hash,viaArrow=false,mapPixels){
 const cur=location.hash.replace(/^#/,'')
 if(cur!==hash)history.pushState(null,'','#'+hash)
 applyHash(viaArrow,mapPixels,false,cur)
}
let worldTransition,routeVersion=0,mobilePage
function applyHash(viaArrow=false,mapPixels,initial=false,previous=''){
 const version=++routeVersion
 if(mobilePage?.route(location.hash.slice(1),previous)){
  worldTransition?.skipTransition()
  return
 }
 const target=location.hash.split('/')[0]
 const crossing=target!=='#people'&&(target==='#dream')!==document.body.hasAttribute('data-dream')
 let rendered=false
 const render=()=>{
  if(rendered||version!==routeVersion)return
  rendered=true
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
 // При медленном рендеринге Chrome отменяет снимки. Переход по адресу должен состояться один раз.
 let transition
 try{transition=worldTransition=document.startViewTransition(render)}
 catch{return render()}
 const done=()=>{if(worldTransition===transition)worldTransition=null}
 const resume=()=>{if(!rendered)render()}
 transition.ready.catch(resume)
 transition.updateCallbackDone.catch(err=>{
  if(rendered&&err.name!=='TimeoutError'&&err.name!=='AbortError')console.error('Переход по карте',err)
  resume()
 })
 transition.finished.then(done,()=>{done();resume()})
}
function renderHash(viaArrow,mapPixels){
 const raw=location.hash.replace(/^#/,''),parts=raw.split('/'),kind=parts[0],id=parts[1]
 if(dreams.route(kind,id))return
 if(kind==='place'){
  const i=places.findIndex(p=>p[0]===id)
  if(!id)return overview(true)
  if(i<0)return notFound('place')
  if(parts[2]==='panorama')wantedLayout='moon'
  openPlace(i,viaArrow,mapPixels)
 }
 else if(kind==='read'){const i=places.findIndex(p=>p[0]===id);if(!id)overview(true);else if(i>=0)openPlace(i);else notFound('place')}
 else if(kind==='chapter')chapter(id||'')
 else if(kind==='list')showList(id,parts[2]==='panorama')
 else overview(true)
}
window.onhashchange=e=>applyHash(false,undefined,false,new URL(e.oldURL).hash.slice(1))
vision.onChange(mode=>{
 if(current<0)return
 const path=places[current][0]+(mode==='moon'?'/panorama':'')
 $('catalog').hash='#list/'+path
 // При восстановлении списка с другой локации меняется только сцена.
 if(location.hash.startsWith('#list/'))return
 if(location.hash!=='#place/'+path)history.replaceState(null,'','#place/'+path)
})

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

function applyNight(on,animate=false){
 nightMode=on;document.body.classList.toggle('night',on);document.documentElement.classList.toggle('night',on)
 try{if(parent===window&&!location.search.match(/day|night|test/))localStorage.setItem('ink-preview-night',on?'1':'0')}catch(e){}
 if(world3D&&world3D.setNight)world3D.setNight(on,animate&&!document.body.hasAttribute('data-dream')&&document.body.dataset.layout!=='moon')
 if(typeof paintClouds==='function')paintClouds()
 const t=$('theme');t.textContent=on?'☀':'☾';t.setAttribute('aria-pressed',String(on));t.setAttribute('aria-label',on?'Светлая тема':'Тёмная тема')
}
$('theme').onclick=()=>applyNight(!document.body.classList.contains('night'),true)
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

