const localAtlas=location.protocol==='file:'
// Все маршруты и плоская карта уже доступны. Переход на объём не запускает навигацию заново.
if(location.hash)applyHash(false,undefined,true)
if(!document.querySelector('.atlasModes canvas')||!$('people').onclick||!$('atlasDock')||!$('inkFilm'))
 throw Error('Не удалось запустить навигацию атласа')
if(document.body.hasAttribute('data-sheet')){labelPlan.clear();draw()}
document.documentElement.removeAttribute('data-boot')
$('atlasStart').remove()
performance.mark('atlas-ready')


function addLayer(src){
 return new Promise((resolve,reject)=>{
  const tag=document.createElement('script')
  tag.fetchPriority='low'
  tag.src=src
  tag.onload=resolve
  tag.onerror=()=>reject(Error(src))
  document.head.append(tag)
 })
}
function idleAtlas(fn){
 if(window.requestIdleCallback)requestIdleCallback(fn,{timeout:1500})
 else setTimeout(fn,60)
}
async function finishMap(){
 const full=new Image()
 full.decoding='async';full.fetchPriority='low'
 if(localAtlas)await addLayer('Арт/paint-inline.js?v=20261217s')
 full.src=localAtlas?painting:'Арт/карта-2026-12-09.webp'
 const heightData=addLayer('terrain-data.js?v=20261217s').then(()=>{
  const data=unpackHeights(elevations)
  if(data.length!==1152*1152)throw Error('Повреждены данные высот')
  return data
 })
 const canRender=!!$('globe').getContext('webgl2',{alpha:true,antialias:true})
 const modules=['three.min.js?v=20261217s','Арт/hidden-inline.js?v=20261224d',
  'Арт/tagong.js?v=20261224lore','Арт/architecture.js?v=20261212inlay','Арт/leshan.js?v=20261212relief',
  'Арт/dragon-inline.js?v=1','Арт/waterscapes.js?v=20261212rise','Арт/glacier.js?v=20261212moon',
  'Арт/yading.js?v=20261212moon','Арт/landmarks.js?v=20261212massifs','Арт/valley.js?v=20261212cleanup']
 if(localAtlas)modules.push('Арт/trees-inline.js','Арт/landmarks-inline.js')
 else Object.assign(window,{pineSheet:'Арт/pines.webp',landmarkSheet:'Арт/landmarkSheet.webp',reliefSheet:'Арт/reliefSheet.webp'})
 async function loadModule(src){
  await addLayer(src)
  if(src.startsWith('three.'))window.dispatchEvent(new Event('atlas-three'))
 }
 const detail=canRender?Promise.all(modules.map(loadModule)).then(()=>true).catch(err=>{
  console.warn('Остаётся плоская карта',err);return false
 }):false
 const [data]=await Promise.all([heightData,full.decode()])
 const ready=await detail
 idleAtlas(function upgrade(){
  const movie=$('inkFilm')
  if(movie.open){
   movie.addEventListener('close',()=>idleAtlas(upgrade),{once:true})
   return
  }
  // Не меняем URL, масштаб, положения панелей или выбранное место.
  art=full;bytes=data;grid=1152
  land.style.backgroundImage='url("'+full.src+'")'
  try{
   if(ready)activateRelief()
   if(world3D){
    world3D.setNight(nightMode,false)
    if(current>=0)world3D.grade(places[current][0])
   }else paintSheet(full)
   draw()
   performance.mark('atlas-detail')
  }catch(err){
   console.warn('Плоская карта',err)
   fallbackFlat()
  }
 })
}
if(location.search.startsWith('?test'))addLayer('test.js?v=20261212unity')
requestAnimationFrame(()=>requestAnimationFrame(()=>idleAtlas(()=>finishMap().catch(err=>console.warn('Сохранена первая карта',err)))))
