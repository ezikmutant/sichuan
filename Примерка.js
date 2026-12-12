;(()=>{
 const trigger=$('openSearch'),dialog=$('atlasFinder'),label=trigger.querySelector('span')
 const people=document.createElement('span')
 people.id='previewPeople';people.textContent='Персоны';people.title='Пример расположения будущей ссылки'
 $('about').after(people)
 const media=matchMedia('(max-width:359px)')
 let selected='quiet'
 function show(slot){
  if(dialog.open)dialog.close()
  selected=slot
  const body=document.body
  body.dataset.typeScale=slot
  if(slot==='unified'||slot==='quiet')slot='row'
  body.dataset.composition=slot
  body.dataset.finder=['right','indent','row'].includes(slot)?'column':slot
  const home=$('atlasHome')
  body.style.setProperty('--seal-space',(home.querySelector('.seal').offsetWidth+14)+'px')
  label.textContent=slot==='nav'?'Поиск':'Поиск по атласу'
  if(slot==='row')label.textContent='Поиск'
  if(slot==='nav')people.after(trigger)
  else if(slot==='row')home.after(trigger)
  else if(body.dataset.finder==='column')panel.before(trigger)
  else body.append(trigger)
 }
 window.addEventListener('message',e=>{
  if(e.source===parent&&['field','column','nav','right','indent','row','unified','quiet'].includes(e.data))show(e.data)
 })
 media.addEventListener('change',()=>show(selected))
 function anchor(){
  const {left,top,width}=trigger.getBoundingClientRect()
  dialog.style.setProperty('--x',left+'px')
  dialog.style.setProperty('--y',top+'px')
  dialog.style.setProperty('--w',width+'px')
 }
 trigger.addEventListener('click',anchor,true)
 window.addEventListener('resize',()=>{if(dialog.open)anchor()})
 show(selected)
})()
