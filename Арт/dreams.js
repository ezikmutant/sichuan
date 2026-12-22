const dreams=(()=>{
 let restoreTarget=null,root,map,tabs,real='',lastDream='dream',snapshot,previous='',dialog
 const inDream=()=>document.body.hasAttribute('data-dream')
 function switchReal(pano){
  if(!inDream()&&current>=0&&document.body.classList.contains('list')){
   wantedLayout=pano?'moon':'scroll'
   go('place/'+places[current][0]+(pano?'/panorama':''))
   return
  }
  if(!inDream()&&current>=0&&document.body.dataset.layout){
   document.querySelector('.vision-tools [data-layout="'+(pano?'moon':'scroll')+'"]').click()
   return
  }
  const target=pano?(vision.has(real.split('/')[1])?'place/'+real.split('/')[1]:'place/chengdu')+'/panorama':real
  if(!pano&&!inDream()&&!location.hash)return
  restoreTarget=pano?null:target
  go(target)
 }
 function restore(){
  if(restoreTarget!==null&&snapshot&&restoreTarget===location.hash.slice(1)){
   stopFlight();[scale,x,y,tilt,azimuth,saved]=snapshot;draw()
  }
  restoreTarget=null
  if(!inDream()&&!location.hash.startsWith('#people'))snapshot=null
 }
 function init(){
  root=document.createElement('section');root.id='dreamMap';root.setAttribute('aria-label','Карта Мира Снов');view.append(root)
  tabs=document.querySelector('.atlasModes')
  const [normal,pano,dream]=tabs.querySelectorAll('button')
  normal.onclick=()=>switchReal(false);pano.onclick=()=>switchReal(true)
  dream.onclick=()=>go(inDream()?'dream':lastDream)
  const tint=vision.inkSwitch(tabs.firstChild,true)
  let mode
  const update=()=>{
   const next=inDream()?2:document.body.dataset.layout==='moon'?1:0
   if(mode===next)return
   mode=next;tint(['scroll','moon','dream'][mode])
   ;[normal,pano,dream].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)))
  }
  new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['data-dream','data-layout']});update()
  $('people').onclick=()=>go('people')
  $('atlasHome').onclick=()=>go(inDream()?'dream':'')
  document.querySelector('nav').addEventListener('click',e=>{
   const b=e.target.closest('button')
   if(!inDream()||!b)return
   if(b.id==='compass'){
    e.stopImmediatePropagation()
    $(map.volume()?'flat':'vol').click()
    return
   }
   if(b.id!=='theme'){e.preventDefault();e.stopImmediatePropagation()}
   map.control(b);volume()
  },true)
  dialog=document.createElement('dialog');dialog.id='dreamArt'
  dialog.innerHTML='<button autofocus>Закрыть ×</button><img alt="">'
  dialog.onclick=e=>{if(e.target.tagName==='IMG')dialog.classList.toggle('large');else dialog.close()}
  document.body.append(dialog)
  panel.addEventListener('click',e=>{
   const a=e.target.closest('.dreamArt')
   if(!a)return
   const img=dialog.querySelector('img')
   img.src=a.firstChild.src;img.alt=a.firstChild.alt;dialog.className='';dialog.showModal()
  })
 }
 function volume(){
  if(inDream()){
   compass.style.setProperty('--bearing','0deg')
   compass.style.setProperty('--relief',map.volume()?'.85':'.34')
  }
  $('flat').setAttribute('aria-pressed',String(!map.volume()))
  $('vol').setAttribute('aria-pressed',String(map.volume()))
 }
 function image(n,title,crop=false){
  return '<button class="dreamArt'+(crop?' crop':'')+'" aria-label="Увеличить — '+title+'"><img src="Арт/Сны/'+n+'.webp" alt="'+title+'"></button>'
 }
 function portrait(p,file=p.portrait){
  if(!file)return '<img class="missingPortrait" src="Арт/Персоны/silhouette.svg" alt="">'
  return `<img src="Арт/Персоны/${file}" alt="${p.title}" onerror="this.onerror=null;this.classList.add('missingPortrait');this.src='Арт/Персоны/silhouette.svg'">`
 }
 function picture(p,file){
  return '<button class="dreamArt personArt" aria-label="Увеличить — '+p.title+'">'+portrait(p,file)+'</button>'
 }
 function peoplePage(p,home){
  if(!p)return indexHeader('Персоны',home)+'<div class="portraits">'+atlasPeople.map(a=>'<a href="#people/'+a.id+'">'+portrait(a)+'<span>'+a.title+'</span></a>').join('')+'</div>'+sourceLink('Категория:Сычуань','Сычуань в Юнити')
  return indexHeader(p.title,'people')+(p.byname?'<h3>'+p.byname+'</h3>':'')+(p.portrait?picture(p,p.portrait):'<div class="personArt placeholderArt">'+portrait(p)+'</div>')+'<article>'+p.body.replace('<h3>При встрече',p.second?picture(p,p.second)+'<h3>При встрече':'<h3>При встрече')+'</article>'+(p.wiki?sourceLink(p.wiki,p.wikiLabel||'Статья в Юнити'):'')
 }
 function dreamPage(){
  return '<h1>Мир Снов</h1><p>'+dreamLegend+'</p>'+placesLink('dream/list')+'<figure class="dreamOriginal">'+image(1,'Карта Мира Снов')+'</figure><button class="source" onclick="this.previousElementSibling.querySelector(&quot;button&quot;).click()">Карта и легенда ↗</button>'
 }
 function route(kind,id){
  dialog.close()
  const was=inDream(),people=kind==='people',dream=kind==='dream'||people&&was
  const hash=location.hash.slice(1)
  $('catalog').hash=dream?'dream/list':'list'
  if(!people&&!dream){
   if(was)wantedLayout='scroll'
   delete document.body.dataset.dream
   real=hash.replace(/^list\//,'place/').replace(/\/panorama$/,'');previous=hash
   return false
  }
  if(!was&&!previous.startsWith('people')){
   snapshot=[scale,x,y,tilt,azimuth,saved]
   if(current>=0)real='place/'+places[current][0]
  }
  if(dream)document.body.dataset.dream=''
  const p=(people?atlasPeople:dreamPlaces).find(a=>a.id===id)
  const list=people?!p:id==='list'
  if(!people)lastDream=p?'dream/'+id:list?lastDream:'dream'
  stopFlight();current=-1;setView(list?'list':p?'detail':'');applyMood(null);setSide(manualSide||(people?490:390))
  const home=dream?lastDream:real
  if(people)panel.innerHTML=peoplePage(p,home)
  else if(list)panel.innerHTML=placesPage(true,home)
  else if(p){
   const i=dreamPlaces.indexOf(p),n=dreamPlaces.length
   placeSteps('dream/',dreamPlaces[(i+n-1)%n].id,dreamPlaces[(i+1)%n].id)
   panel.innerHTML=indexHeader(p.title,previous==='dream/list'?'dream/list':'dream')+'<p>'+p.html+'</p>'+p.photos.map(n=>image(n,p.title,n===1)).join('')
  }else{
   panel.innerHTML=dreamPage()
  }
  previous=hash;typo(panel);panel.scrollTop=0;focusHeading();announce(panel.querySelector('h1,h2').textContent)
  if(dream){map??=dreamMap(root);map.show(people?dreamPlaces.find(a=>'dream/'+a.id===lastDream):p);volume()}
  else draw()
  return true
 }
 function key(e){
  if(dialog.open)return true
  if(!inDream()&&!location.hash.startsWith('#people'))return false
  if(document.querySelector('dialog[open]'))return true
  if(e.key==='Escape')panel.querySelector('.back')?.click()
  if(['ArrowLeft','ArrowRight'].includes(e.key)&&location.hash.startsWith('#dream/')){
   const i=dreamPlaces.findIndex(p=>'#dream/'+p.id===location.hash),n=dreamPlaces.length
   if(i>=0)go('dream/'+dreamPlaces[(i+n+(e.key==='ArrowRight'?1:-1))%n].id)
  }
  return true
 }
 return {init,route,key,restore,peoplePage,dreamPage}
})()
