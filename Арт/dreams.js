const dreams=(()=>{
 let restoreTarget=null,root,map,tabs,real='',lastDream='dream',snapshot,previous='',dialog
 const inDream=()=>document.body.hasAttribute('data-dream')
 function switchReal(pano){
  if(!inDream()&&current>=0&&document.body.dataset.layout){
   document.querySelector('.vision-tools [data-layout="'+(pano?'moon':'scroll')+'"]').click()
   return
  }
  const target=pano?(vision.has(real.split('/')[1])?'place/'+real.split('/')[1]:'place/tears')+'/panorama':real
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
  $('catalog').onclick=()=>go(inDream()?'dream/list':'list')
  $('about').onclick=()=>go(inDream()?'dream':'chapter')
  $('atlasHome').onclick=()=>go(inDream()?'dream':'')
  document.querySelector('nav').addEventListener('click',e=>{
   const b=e.target.closest('button')
   if(!inDream()||!b)return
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
   img.src=a.firstChild.dataset.full||a.firstChild.src;img.alt=a.firstChild.alt;dialog.className='';dialog.showModal()
  })
 }
 function volume(){
  $('flat').setAttribute('aria-pressed',String(!map.volume()))
  $('vol').setAttribute('aria-pressed',String(map.volume()))
 }
 const fullArt={"1": "1.webp", "10": "10.webp", "11": "11.webp", "12": "12.webp", "13": "13.webp", "14": "14.webp", "15": "15.webp", "16": "16.webp", "17": "17.webp", "18": "18.webp", "19": "19.webp", "2": "2.webp", "20": "20.webp", "21": "21.webp", "3": "3.webp", "4": "4.webp", "5": "5.webp", "6": "6.webp", "7": "7.webp", "8": "8.webp", "9": "9.webp"}
 function image(n,title,crop=false){
  return '<button class="dreamArt'+(crop?' crop':'')+'" aria-label="Увеличить — '+title+'"><img data-full="Арт/Сны/'+fullArt[n]+'" src="Арт/Сны/'+(crop?fullArt[n]:n+'-preview.webp')+'" alt="'+title+'"></button>'
 }
 function portrait(p,file=p.portrait){
  return '<img src="Арт/Персоны/'+(file||'empty.webp')+'" alt="'+p.title+'" onerror="this.onerror=null;this.src=&quot;Арт/Персоны/empty.webp&quot;">'
 }
 function picture(p,file){
  return '<button class="dreamArt personArt" aria-label="Увеличить — '+p.title+'">'+portrait(p,file)+'</button>'
 }
 function route(kind,id){
  dialog.close()
  const was=inDream(),people=kind==='people',dream=kind==='dream'||people&&was
  const hash=location.hash.slice(1)
  if(!people&&!dream){
   if(was)wantedLayout='scroll'
   delete document.body.dataset.dream
   $('about').textContent='О провинции'
   real=hash.replace(/\/panorama$/,'');previous=hash
   return false
  }
  if(!was&&!previous.startsWith('people')){
   snapshot=[scale,x,y,tilt,azimuth,saved]
   if(current>=0)real='place/'+places[current][0]
  }
  if(dream)document.body.dataset.dream=''
  $('about').textContent=dream?'О мире':'О провинции'
  const p=(people?atlasPeople:dreamPlaces).find(a=>a.id===id)
  const list=people?!p:id==='list'
  if(!people)lastDream=p?'dream/'+id:list?lastDream:'dream'
  stopFlight();current=-1;setView(list?'list':p?'detail':'');applyMood(null);setSide(manualSide||(people?490:390))
  const home=dream?lastDream:real
  if(list){
   const prefix='dream/'
   panel.innerHTML=people?indexHeader('Персоны',home)+'<div class="portraits">'+atlasPeople.map(a=>'<a href="#people/'+a.id+'">'+portrait(a)+'<span>'+a.title+'</span></a>').join('')+'</div>':
    indexHeader('Места',home)+dreamPlaces.map(a=>'<a class="entry" href="#'+prefix+a.id+'">'+a.title+'</a>').join('')
  }else if(people){
   panel.innerHTML=indexHeader(p.title,'people')+'<h3>'+p.byname+'</h3>'+picture(p,p.portrait)+'<article>'+p.body.replace('<h3>При встрече',p.second?picture(p,p.second)+'<h3>При встрече':'<h3>При встрече')+'</article><a class="source" target="_blank" rel="noopener" href="https://unity-wod-serial.ru/index.php/'+p.title.replaceAll(' ','_')+'">Статья в Юнити ↗</a>'
  }else if(p){
   const i=dreamPlaces.indexOf(p),n=dreamPlaces.length
   placeSteps('dream/',dreamPlaces[(i+n-1)%n].id,dreamPlaces[(i+1)%n].id)
   panel.innerHTML=indexHeader(p.title,previous==='dream/list'?'dream/list':'dream')+'<p>'+p.html+'</p>'+p.photos.map(n=>image(n,p.title,n===1)).join('')
  }else{
   panel.innerHTML='<h1>Мир Снов</h1><p>'+dreamLegend+'</p><figure class="dreamOriginal">'+image(1,'Авторская карта Мира Снов')+'<figcaption>'+dreamCredit+'</figcaption></figure><button class="source" onclick="this.previousElementSibling.querySelector(&quot;button&quot;).click()">Авторская карта и легенда ↗</button>'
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
 return {init,route,key,restore}
})()
