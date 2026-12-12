const atlasChapters=['province','river','history','travel','invite','rules','anomalies','gifts']
const atlasIntro='Проклятая земля. Здесь мёртвые возвращаются к своим семьям. Чем крепче живые держатся за них, тем шире трещины в печати Девятого русла.'
const atlasSearch=(()=>{
 const words=s=>s.toLowerCase().replaceAll('ё','е').match(/[\p{L}\d]+/gu)||[]
 const groups=new Map()
 for(const line of atlasTerms){
  const list=words(line)
  for(const w of list)groups.set(w,list[0])
 }
 const stem=w=>groups.get(w)||(w.length<5?w:w.replace(/(?<=.{3})(иями|ами|ями|ого|его|ому|ему|ыми|ими|ая|яя|ое|ее|ые|ие|ую|юю|ый|ий|ой|ых|их|ым|им|ах|ях|ов|ев|ам|ям|ом|ем|а|я|у|ю|ы|и|е|о|ь)$/,''))
 // Одна вставка, удаление, замена или перестановка соседних букв.
 function close(a,b){
  if(Math.abs(a.length-b.length)>1||Math.min(a.length,b.length)<4)return false
  if(a.length>b.length)return close(b,a)
  let i=0
  while(i<a.length&&a[i]===b[i])i++
  if(a.length!==b.length)return a.slice(i)===b.slice(i+1)
  return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
 }
 // Для устойчивых названий проверяем соседство по исходным фразам, без тегов.
 const names=atlasNames.map(name=>words(name).map(stem))
 const contains=(tokens,phrase)=>tokens.some((w,i)=>w===phrase[0]&&phrase.every((part,j)=>tokens[i+j]===part))
 const docs=[],stale=[]
 function add({id,title,href,kind,html,aliases=''}){
  const el=document.createElement('template')
  el.innerHTML=html.replace(/<\/(p|li|h\d|div)>|<br\s*\/?>/gi,'$&\n')
  const lines=el.content.textContent.split(/\n|(?<=[.!?])\s+(?=[А-ЯЁ])/).map(s=>s.trim()).filter(Boolean)
  const tokens=[]
  function index(text,line,weight){
   for(const w of words(text))tokens.push({w,key:stem(w),line,weight})
  }
  index(title,'',20)
  index(aliases,'',12)
  for(const line of lines)index(line,line,0)
  function hints(source,weight){
   for(const [keys,anchor] of Object.entries(source[id]||{})){
    const line=lines.find(s=>s.includes(anchor))
    if(line)index(keys,line,weight)
    else stale.push([id,anchor])
   }
  }
  hints(atlasHints,1)
  if(typeof atlasRelated!=='undefined')hints(atlasRelated,-2)
  const runs=[title,aliases,...lines].map(s=>words(s).map(stem))
  const mentions=new Set(names.filter(name=>runs.some(run=>contains(run,name))))
  docs.push({id,title,href,kind,lines,tokens,mentions})
 }
 for(const [id,title,han,,,description] of places)
  add({id,title,href:'#place/'+id,kind:'Место',html:book[id]?.[1]||description,aliases:[han,id,captions[id],book[id]?.[0]].join(' ')})
 for(const id of atlasChapters)add({id,title:book[id][0],href:'#chapter/'+id,kind:'О провинции',html:book[id][1]})
 add({id:'home',title:'Сычуань',href:'#',kind:'Карта',html:atlasIntro,aliases:'四川'})
 const ignore=new Set(words('а в во на с со к ко у о об и или из где как что по для от за под про это есть можно найти кто такой такая какие'))
 function find(query){
  const inputWords=words(query)
  const dreamIndex=inputWords.findIndex((w,i)=>['мир','мире','мира'].includes(w)&&inputWords[i+1]==='снов')
  const scoped=dreamIndex>=0&&inputWords.some((w,i)=>!ignore.has(w)&&i!==dreamIndex&&i!==dreamIndex+1)
  const all=scoped?inputWords.filter((_,i)=>i!==dreamIndex&&i!==dreamIndex+1):inputWords
  const terms=[...new Set(all.filter(w=>!ignore.has(w)))]
  if(!terms.length)return []
  const keys=all.map(stem)
  const required=names.filter(name=>contains(keys,name))
  const hits=[]
  const known=new Set(terms.filter(t=>{
   const key=stem(t)
   return docs.some(d=>d.tokens.some(x=>x.key===key))
  }))

  for(const doc of docs){
   if(scoped&&!doc.href.startsWith("#dream"))continue
   if(required.some(name=>!doc.mentions.has(name)))continue
   const lines=new Map()
   let total=0,indirect=false
   for(const term of terms){
    const key=stem(term)
    let best=0,viaHint=false
    const matched=new Map()
    for(const {w,key:k,line,weight} of doc.tokens){
     const score=w===term?10:k===key?9:w.startsWith(term)&&(term.length>=3||weight>=12)?7:(!known.has(term)||weight>=12)&&close(term,w)?3:0
     if(!score)continue
     if(score+weight>best||(score+weight===best&&weight>=0)){
      best=score+weight
      viaHint=weight<0
     }
     if(line)matched.set(line,Math.max(score,matched.get(line)||0))
    }
    if(!best){total=0;break}
    if(viaHint)indirect=true
    total+=best
    for(const [line,n] of matched)lines.set(line,(lines.get(line)||0)+n)
   }
   if(!total)continue
   const [line,bonus]=[...lines].sort((a,b)=>b[1]-a[1])[0]||[doc.lines[0]||'',0]
   const pos=line.toLowerCase().replaceAll('ё','е').indexOf(terms[0])
   const start=pos>95?line.lastIndexOf(' ',pos-45)+1:0
   const snippet=(start?'…':'')+line.slice(start,start+165).trim()+(line.length>start+165?'…':'')
   hits.push({doc,snippet,indirect,score:total+bonus+(doc.kind==='Место'?2:0)})
  }
  return hits.sort((a,b)=>Number(a.indirect)-Number(b.indirect)||b.score-a.score)
 }
 return {find,add,stale}
})()

function mountSearch(){
 const input=$('atlasQuery'),results=$('atlasResults'),clear=$('atlasClear')
 const dialog=$('atlasFinder'),trigger=$('openSearch'),status=$('searchTitle')
 function anchor(){
  const {left,top}=trigger.getBoundingClientRect()
  dialog.style.setProperty('--x',left+'px')
  dialog.style.setProperty('--y',top+'px')
 }
 window.addEventListener('resize',()=>{if(dialog.open)anchor()})
 function resetMap(){
  marks.classList.remove('filtering')
  for(const b of points)b.classList.remove('found')
 }
 function render(){
  const q=input.value.trim()
  const hits=q?atlasSearch.find(q):[]
  const found=new Set(hits.filter(h=>h.doc.kind==='Место').map(h=>h.doc.id))
  for(const b of points)b.classList.toggle('found',found.has(b.dataset.id))
  marks.classList.toggle('filtering',!!found.size)
  clear.hidden=!input.value
  status.textContent=q?'Найдено: '+hits.length:'Например'
  results.replaceChildren()
  results.scrollTop=0
  if(!q){
   for(const word of ['Кровь','Духи воды','Фа Юнь']){
    const b=document.createElement('button')
    b.textContent=word
    b.onclick=()=>{input.value=word;render();input.focus()}
    results.append(b)
   }
  }else if(!hits.length)results.textContent='Попробуйте другое слово или сократите запрос.'
  else for(const {doc,snippet} of hits){
   const a=document.createElement('a'),title=document.createElement('span'),text=document.createElement('div')
   a.href=doc.href
   title.textContent=doc.title
   text.textContent=(doc.kind==='Место'?'Сычуань · ':doc.kind+' · ')+snippet
   a.append(title,text);results.append(a)
   a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    // На телефоне leavePage сохраняет прокрутку до закрытия диалога.
    if(document.body?.dataset?.page!=='search')dialog.close()
    if(location.hash!==doc.href)go(doc.href.slice(1))
   }
  }
 }
 trigger.onclick=()=>{
  if(document.body.dataset.page==='search')dialog.show()
  else{anchor();dialog.showModal()}
  render();input.focus();input.select()
 }
 input.oninput=render
 clear.onclick=()=>{input.value='';render();input.focus()}
 $('finderClose').onclick=()=>dialog.close()
 dialog.oncancel=()=>resetMap()
 dialog.onclose=()=>{if(!dialog.open)resetMap()}
 dialog.addEventListener('beforetoggle',e=>{if(e.newState==='closed')resetMap()})
 dialog.onclick=e=>{
  if(e.target!==dialog)return
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
 }
 dialog.onkeydown=e=>{
  e.stopPropagation()
  if(e.isComposing)return
  if(e.key==='Escape'){e.preventDefault();if(document.body.dataset.page==='search')mobilePage.close();else dialog.close();return}
  if(e.target===input&&e.key==='Enter'){e.preventDefault();results.querySelector('a')?.click()}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   const items=[input,...results.querySelectorAll('a,button')]
   const i=items.indexOf(e.target)
   if(i<0)return
   e.preventDefault();items[i+(e.key==='ArrowDown'?1:-1)]?.focus()
  }
 }
}
