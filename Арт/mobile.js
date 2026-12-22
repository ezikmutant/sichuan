// Мобильная оболочка использует те же маршруты и действия, что и настольная.
;(()=>{
 const phone=matchMedia('(max-width:599px),(max-aspect-ratio:1/1),(max-height:540px) and (max-width:1000px)')
 const body=document.body,aside=panel.parentElement
 const handle=document.createElement('button')
 handle.id='sheetHandle'
 handle.setAttribute('aria-controls','panel')
 aside.prepend(handle)
 const dock=document.createElement('div')
 dock.id='atlasDock'
 dock.setAttribute('role','navigation')
 dock.setAttribute('aria-label','Разделы атласа')
 // Кистевые силуэты. Для поиска берём ту же гравюру, что в шапке.
 const mountains=`<path opacity=".24" d="M1 27L11 9l4 5L22 2l13 24-19-2Z"/>
  <path d="M0 28l10-19 4 6 8-14 8 16 2-2 4 12-5-8-2 3-7-15-8 15-4-9Z"/>
  <path d="M4 28l7-10 2 6 9-12 8 15-8-9-5 7 1-4-6 7-1-5zM1 30q15-4 34 0l-20 1 4-1zM8 33l20-1-9 3z"/>`
 const scholar=`<path d="M13 6q-1-5 5-5t5 5l-3 1 2-3-7 1 2 2zM3 8l12-2q11 0 19 3l-12 1-13 1z"/>
  <path d="M10 10q-1 9 5 12l-6 2q-6 1-8 9l8-5-3 5 11 1-7-10 5 4 7 6 13-1-5-7-9-5q6-3 5-12l-5 1 2 3q0 7-5 9-5-2-5-8l3-3z" fill-rule="evenodd"/>
  <path d="M13 21l6 5 5-6 2 2-7 8zM24 13q0 9 5 10l-6-2z"/>
  <path opacity=".42" d="M12 12l9-2-6 4 2 7-5-4zM12 26l5 8-9-1zM25 25l8 7-11-2z"/>`
 const actions=[['maps','Карты',mountains],['people','Персоны',scholar],['openSearch','Поиск']]
 for(const [id,title,art] of actions){
  const button=document.createElement('button')
  if(art)button.innerHTML='<svg aria-hidden="true" viewBox="0 0 36 36">'+art+'</svg>'
  else button.append($(id).querySelector('svg').cloneNode(true))
  button.append(title)
  button.onclick=()=>chooseTab(id)
  dock.append(button)
 }
 aside.append(dock)
 // Карта остаётся в том же масштабе и режиме. Подменяем только содержимое шторки.
 const seal=document.createElement('button')
 seal.id='atlasSeal'
 seal.setAttribute('aria-label','Об атласе')
 seal.title='Об атласе'
 seal.append($('atlasHome').querySelector('.seal').cloneNode(true))
 seal.onclick=()=>go(body.hasAttribute('data-dream')?'atlas/dream':'atlas')
 body.append(seal)
 const finder=$('atlasFinder')
 const closePage=document.createElement('button')
 closePage.id='closePage'
 closePage.setAttribute('aria-label','Вернуться к карте')
 closePage.textContent='×'
 closePage.onclick=returnToMap
 const pages=new Map()
 let peopleOrigin=""
 let mapState=null,active='',personRoute='people',resultScroll=0
 function returnToMap(){
  if(mapState)go(mapState.hash)
  else if(level===2)snap(1)
 }
 function selectTab(index){
  Array.from(dock.children).forEach((b,i)=>b.setAttribute('aria-current',i===index?'page':'false'))
 }
 function chooseTab(id){
  if(id==='maps')return returnToMap()
  if(id==='openSearch'){
   if(active==='search')$('atlasQuery').focus()
   else go('search')
  }else if(!active.startsWith('people'))go(personRoute)
  else if(active!=='people')go('people')
 }
 function snapshot(){
  return {nodes:Array.from(panel.childNodes),scroll:panel.scrollTop}
 }
 function restore(state){
  panel.replaceChildren(...state.nodes)
  panel.scrollTop=state.scroll
 }
 function pageKind(hash){
  if(hash==='search'||hash==='list'||hash==='dream/list')return hash
  const kind=hash.split('/')[0]
  if(['people','atlas','chapter'].includes(kind))return kind
 }
 function content(hash,kind,from){
  const id=hash.split('/')[1]
  if(kind==='people'){
   const person=atlasPeople.find(p=>p.id===id)
   return (person?'<a class="source allPeople" href="#people">Все персоны</a>':'')+dreams.peoplePage(person,'')
  }
  if(kind==='list'||kind==='dream/list'){
   const dream=kind==='dream/list'
   const back=from.startsWith('atlas')?from:mapState.hash
   return placesPage(dream,back)
  }
  if(kind==='chapter')return '<h1>О провинции</h1>'+provinceSections(id)
  return id==='dream'?dreams.dreamPage():provincePage()
 }
 function leavePage(){
  closePage.remove()
  if(active==='search'){
   resultScroll=$('atlasResults').scrollTop
   finder.close()
   aside.after(finder)
  }else if(active)pages.set(active,snapshot())
 }
 function route(hash,previous){
  const kind=pageKind(hash)
  if(!phone.matches){
   if(kind==='people'&&pageKind(previous)!=='people')peopleOrigin=previous
   return false
  }
  if(!kind&&!mapState)return false
  if(hash===active&&kind)return true
  leavePage()
  if(!kind){
   const state=mapState
   active='';mapState=null
   delete body.dataset.page
   if(state.nodes)restore(state)
   panelObserver.takeRecords()
   selectTab(0)
   if(!state.nodes||hash!==state.hash)return false
   focusHeading()
   return true
  }
  if(!mapState)mapState={...snapshot(),hash:previous}
  const from=active
  active=hash
  body.dataset.page=kind
  if(kind==='people')personRoute=hash
  selectTab(kind==='people'?1:kind==='search'?2:0)
  if(kind==='search'){
   panel.replaceChildren()
   dock.before(finder)
   $('openSearch').click()
   $('atlasResults').scrollTop=resultScroll
  }else{
   const cached=pages.get(hash)
   if(cached&&kind!=='list'&&kind!=='dream/list')restore(cached)
   else{
    panel.innerHTML=content(hash,kind,from)
    typo(panel)
    const target=panel.querySelector('details[open]')
    panel.scrollTop=target?target.offsetTop:0
   }
   if(kind!=='people')panel.append(closePage)
   focusHeading()
   announce(panel.querySelector('h1,h2').textContent)
  }
  panelObserver.takeRecords()
  return true
 }
 mobilePage={route,close:returnToMap}
 const mini=document.createElement('button')
 mini.id='miniToggle'
 mini.setAttribute('aria-controls','view')
 body.append(mini)
 function toggleMini(hidden){
  body.toggleAttribute('data-mini-hidden',hidden)
  mini.setAttribute('aria-expanded',String(!hidden))
  mini.setAttribute('aria-label',hidden?'Развернуть мини-карту':'Свернуть мини-карту')
  mini.innerHTML=(hidden?'Карта':'')+'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3Q9 7 19 18l-1-10 3-2 1 16-16-2 2-3 9 2Q8 11 2 3Z"/></svg>'
  view.inert=hidden&&phone.matches&&body.dataset.layout==='moon'
 }
 mini.onclick=()=>toggleMini(!body.hasAttribute('data-mini-hidden'))
 const levels=['peek','middle','full']
 let level=1,drag,swipe,settleTimer
 // Общее положение для карты, панорам и Мира Снов в этой вкладке. Список, поиск
 // и автоматическое раскрытие статьи не меняют выбор читателя.
 let readerLevel=1
 const heights=()=>{
  const short=innerHeight<=540&&innerWidth>innerHeight
  return [dock.offsetHeight+(short?62:72),short?dock.offsetHeight+100:Math.max(dock.offsetHeight+112,innerHeight*.42),innerHeight-12]
 }
 function snap(index,byHand=true){
  if(byHand&&phone.matches&&!active&&!body.matches('.list,.reading'))readerLevel=index
  // При первом открытии сразу занимаем нужную высоту. Согласованный
  // переход нужен лишь между уже видимыми положениями шторки.
  if(phone.matches&&body.dataset.layout==='moon'&&body.dataset.sheet&&!active&&
    (aside.style.height||index!==level)){
   aside.classList.add('settling')
   clearTimeout(settleTimer)
   settleTimer=setTimeout(()=>aside.classList.remove('settling'),330)
  }
  level=index
  if(body.dataset.sheet!==levels[index])body.dataset.sheet=levels[index]
  aside.style.removeProperty('height')
  body.style.removeProperty('--panorama-sheet')
  handle.setAttribute('aria-label',['Развернуть карточку','Открыть на весь экран','Свернуть карточку'][level])
  if(!level)panel.scrollTop=0
 }
 handle.onclick=()=>snap(level===2?1:level+1)
 handle.onkeydown=e=>{
  if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();snap(clamp(level+(e.key==='ArrowUp'?1:-1),0,2))}
 }
 function begin(x,y,grip){
  drag={x,y,grip,top:panel.scrollTop<=0,h:aside.getBoundingClientRect().height,limits:heights(),time:performance.now()}
 }
 function move(x,y,e){
  if(!drag)return
  const dy=drag.y-y,limits=drag.limits
  if(!drag.active){
   if(Math.hypot(dy,x-drag.x)<6)return
   if(Math.abs(x-drag.x)>Math.abs(dy)||(!drag.grip&&level===2&&(dy>0||!drag.top))){drag=null;return}
   drag.active=true
   aside.classList.add('pulling')
  }
  if(e.cancelable)e.preventDefault()
  const h=clamp(drag.h+dy,limits[0],limits[2])
  // До середины пейзаж и мини-карта идут за краем карточки.
  // Дальше текст просто накрывает их, не сжимая горы до узкой полосы.
  if(body.dataset.layout==='moon'){
   const edge=Math.min(h,limits[1])
   if(edge!==drag.edge){body.style.setProperty('--panorama-sheet',edge+'px');drag.edge=edge}
  }else aside.classList.toggle('down',h<limits[1]-1)
  drag.delta=dy
  aside.style.height=h+'px'
 }
 function finish(cancel){
  const d=drag
  drag=null
  if(!d?.active)return
  const stops=d.limits,end=d.h+d.delta
  aside.classList.remove('pulling','down')
  let next=stops.reduce((a,v,i)=>Math.abs(end-v)<Math.abs(end-stops[a])?i:a,0)
  if(next===level&&Math.abs(d.delta)>22&&Math.abs(d.delta)/(performance.now()-d.time)>.32)next=clamp(level+Math.sign(d.delta),0,2)
  snap(cancel?level:next,!cancel)
 }
 // На полном экране браузер сам прокручивает текст. Потянуть вниз можно от начала статьи.
 aside.addEventListener('touchstart',e=>{
  if(active||!phone.matches||e.touches.length!==1||dock.contains(e.target))return finish(true)
  const t=e.touches[0]
  begin(t.clientX,t.clientY,e.target===handle)
 },{passive:true})
 aside.addEventListener('touchmove',e=>{
  if(drag)move(e.touches[0].clientX,e.touches[0].clientY,e)
 },{passive:false})
 aside.addEventListener('touchend',()=>finish(false))
 aside.addEventListener('touchcancel',()=>finish(true))
 // Встроенное окно может получить только начало и конец быстрого жеста.
 handle.onpointerdown=e=>{
  if(e.pointerType==='touch'||e.button!==0)return
  begin(e.clientX,e.clientY,true)
  drag.pointer=e.pointerId
  handle.setPointerCapture(e.pointerId)
 }
 document.addEventListener('pointermove',e=>{
  if(drag?.pointer===e.pointerId)move(e.clientX,e.clientY,e)
 })
 document.addEventListener('pointerup',e=>{
  if(drag?.pointer!==e.pointerId)return
  move(e.clientX,e.clientY,e)
  if(drag?.active){
   const suppress=ev=>ev.stopImmediatePropagation()
   handle.addEventListener('click',suppress,{capture:true,once:true})
   setTimeout(()=>handle.removeEventListener('click',suppress,true),0)
  }
  finish(false)
 })
 document.addEventListener('pointercancel',e=>{if(drag?.pointer===e.pointerId)finish(true)})
 document.addEventListener('pointerdown',e=>{
  swipe=null
  if(!phone.matches||!e.isPrimary||e.button!==0||!e.target.closest('.painted-scroll'))return
  swipe={x:e.clientX,y:e.clientY,id:e.pointerId}
  if(e.isTrusted)e.target.setPointerCapture(e.pointerId)
 })
 document.addEventListener('pointercancel',()=>{swipe=null})
 document.addEventListener('pointerup',e=>{
  if(!swipe||swipe.id!==e.pointerId)return
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y
  swipe=null
  if(Math.abs(dx)>Math.max(40,Math.abs(dy)*1.5)&&body.dataset.layout==='moon')
   panel.querySelectorAll('.step')[dx<0?1:0]?.click()
 })
 const dialLabel=compass.getAttribute('aria-label'),dialHint=compass.getAttribute('aria-description')
 function describeCompass(){
  const dream=body.hasAttribute('data-dream')
  compass.setAttribute('aria-label',phone.matches?'Компас. '+($('flat').getAttribute('aria-pressed')==='true'?'Показать объём':'Вид сверху'):dialLabel)
  compass.setAttribute('aria-description',!phone.matches?dialHint:dream?'Нажмите для смены ракурса':'Нажмите для смены ракурса, тяните за центр для наклона или за обод для поворота')
 }
 new MutationObserver(records=>{
  if(phone.matches&&records.some(r=>r.oldValue!==r.target.getAttribute(r.attributeName)))describeCompass()
 }).observe($('flat'),{attributes:true,attributeOldValue:true,attributeFilter:['aria-pressed']})
 function sync(){
  describeCompass()
  const mobile=phone.matches
  toggleMini(body.hasAttribute('data-mini-hidden'))
  if(!mobile){
   body.style.removeProperty('--panorama-sheet')
   delete body.dataset.sheet
   footer.append(...panel.querySelectorAll('.step'))
   return
  }
  const heading=panel.querySelector('h1,h2')
  if(!heading)return
  const steps=footer.querySelectorAll('.step')
  if(steps.length)heading.after(...steps)
  selectTab(0)
  panel.scrollTop=0
  snap(body.matches('.list,.reading')?2:readerLevel,false)
 }
 const panelObserver=new MutationObserver(records=>{
  if(!active&&records.some(r=>Array.from(r.addedNodes).some(el=>el.matches?.('h1,h2'))))sync()
 })
 panelObserver.observe(panel,{childList:true})
 new MutationObserver(()=>toggleMini(body.hasAttribute('data-mini-hidden')))
  .observe(body,{attributes:true,attributeFilter:['data-layout']})
 new ResizeObserver(()=>{
  if(phone.matches&&!body.hasAttribute('data-dream')&&body.dataset.layout!=='moon')draw()
 }).observe(view)
 phone.addEventListener('change',()=>{
  const hash=location.hash.slice(1)
  // «Персоны» есть в обеих раскладках. Поворот не меняет адрес и историю.
  if(pageKind(hash)==='people'){
   const scroll=panel.scrollTop
   if(phone.matches){
    // Десктоп уже заменил содержимое карты. При возврате отрисуем её по адресу.
    mapState={hash:peopleOrigin}
    sync()
    route(hash,peopleOrigin)
   }else{
    peopleOrigin=mapState?.hash||''
    leavePage()
    delete body.dataset.page
    active='';mapState=null
    sync()
    applyHash(false,undefined,true,peopleOrigin)
   }
   panel.scrollTop=scroll
   return
  }
  const moveSearch=active==='search'
  if(!phone.matches&&mapState){
   leavePage()
   delete body.dataset.page
   const state=mapState
   active='';mapState=null
   history.replaceState(null,'','#'+state.hash)
   if(state.nodes)restore(state)
   else applyHash(false,undefined,true)
  }
  sync()
  if(moveSearch&&!phone.matches){
   $('openSearch').click()
   $('atlasResults').scrollTop=resultScroll
  }else if(phone.matches&&finder.open){
   resultScroll=$('atlasResults').scrollTop
   finder.close()
   go('search')
  }
 })
 sync()
})()
