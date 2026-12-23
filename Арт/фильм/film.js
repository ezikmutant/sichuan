// Вступление к атласу. Источник — «Сычуань — настроение», до «Проклятья».
;(()=>{
 const script=[
 [
  0,
  "Сычуань встречает путника запахом дождя,"
 ],
 [
  1,
  "перца и благовоний."
 ],
 [
  0,
  "Здесь горы поднимаются из тумана,"
 ],
 [
  0,
  "старые дороги вьются между рисовыми полями,"
 ],
 [
  2,
  "а реки кажутся слишком тёмными и глубокими"
 ],
 [
  2,
  "даже в ясный полдень."
 ],
 [
  2,
  "Местные говорят: земля эта щедра к живым,"
 ],
 [
  2,
  "но никогда не отпускает тех, кто умер без имени."
 ],
 [
  3,
  "Много веков назад под этими горами было найдено Девятое русло"
 ],
 [
  3,
  "— невидимый поток, по которому души уходят из мира."
 ],
 [
  5,
  "Его потревожил древний правитель, желавший собрать армию из павших и забытых."
 ],
 [
  4,
  "Он призвал тех, чьи имена стёрлись с могильных камней,"
 ],
 [
  5,
  "чьи семьи исчезли, а тела не получили погребения."
 ],
 [
  5,
  "Так возникло Проклятие Безымянных."
 ],
 [
  6,
  "Девять мастеров сумели остановить бедствие, запечатав русло ценой собственных судеб."
 ],
 [
  7,
  "Но печать не уничтожила проклятие — лишь усыпила его."
 ],
 [
  10,
  "Теперь в глухих деревнях дети рассказывают о людях,"
 ],
 [
  10,
  "которых никогда не видели;"
 ],
 [
  9,
  "в тумане слышны похоронные колокола;"
 ],
 [
  11,
  "а иногда умерший приходит домой,"
 ],
 [
  20,
  "садится за семейный стол и молчит до рассвета."
 ],
 [
  8,
  "В этих землях каждое имя имеет вес."
 ],
 [
  12,
  "Особым уважением пользуются Цзиньшань, учёный и странствующий заклинатель,"
 ],
 [
  12,
  "исчезнувший в поисках истины о Девятом русле;"
 ],
 [
  6,
  "потомки Девяти мастеров, которые хранят остатки старых обетов;"
 ],
 [
  12,
  "и настоятели горных храмов, умеющие отличить голос предка"
 ],
 [
  12,
  "от голоса голодного духа."
 ],
 [
  13,
  "Им противостоит культ Бога Боли —"
 ],
 [
  13,
  "люди в тёмных одеждах и гладких масках,"
 ],
 [
  14,
  "верящие, что мёртвым следует вернуть место среди живых."
 ],
 [
  15,
  "Они ищут путь к Сердцу Мира и его проклятия"
 ],
 [
  15,
  "и имя того, кого предания называют Царём Безымянных."
 ],
 [
  16,
  "Помните: в Сычуани вежливость — не просто обычай, а защита."
 ],
 [
  16,
  "Не называйте умершего по имени после заката,"
 ],
 [
  16,
  "если не зажгли для него свечу."
 ],
 [
  17,
  "Не переступайте порог чужого дома,"
 ],
 [
  17,
  "пока хозяин не пригласит вас трижды:"
 ],
 [
  17,
  "считается, что два первых приглашения могут быть обращены к духам."
 ],
 [
  18,
  "Не переворачивайте рыбу за столом —"
 ],
 [
  18,
  "это сулит переворот лодки и гибель дороги."
 ],
 [
  19,
  "Чай принимайте обеими руками,"
 ],
 [
  19,
  "а отказываться от него следует мягко:"
 ],
 [
  19,
  "резкое «нет» может быть услышано не только хозяином."
 ],
 [
  20,
  "И главное — не спрашивайте"
 ],
 [
  20,
  "у стариков, сколько людей похоронено в их деревне."
 ],
 [
  20,
  "Они могут ответить."
 ],
 [
  20,
  "Но не обязательно назовут только мёртвых."
 ]
]
 const studio=document.getElementById('prologue'),root=studio?'':'Арт/фильм/',key='sichuan-prologue-2'
 const movie=document.createElement('dialog')
 movie.id='inkFilm';movie.setAttribute('aria-label','Сычуань. Вступительный фильм')
 movie.innerHTML=`<canvas aria-hidden="true"></canvas>
 <div class="filmTitle"><i>四川</i><h1>Сычуань</h1></div>
 <div class="filmLine" aria-live="off"></div>
 <button class="exitFilm">Пропустить и открыть карту</button>
 <div class="transport">
 <button class="pauseFilm" aria-label="Пауза" title="Пауза"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="stop" d="M6 4h4v16H6zM14 4h4v16h-4z"/><path class="play" d="M6 3l14 9L6 21z"/></svg></button>
 <div class="filmSound" role="group" aria-label="Звук">
 <button class="audioFilm" aria-pressed="false" aria-label="Включить звук" title="Включить звук"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="off" d="m16 10 5 5m0-5-5 5"/><path class="on" d="M16 9q3 3 0 6m3-9q6 6 0 12"/></svg></button>
 <div class="volumeSlot"><input class="effectsVolume" type="range" min="0" max="100" step="1" value="100" aria-label="Громкость шумов и колокола" title="Громкость шумов и колокола"></div></div>
 <span class="filmClock" dir="ltr">0:00 / 2:30</span>
 <input class="filmSeek" aria-label="Позиция в фильме" type="range" min="0" max="150" step=".05" value="0"></div>`
 document.body.append(movie)
 const get=s=>movie.querySelector(s),c=get('canvas'),g=c.getContext('2d'),caption=get('.filmLine'),seek=get('.filmSeek')
 const clock=get('.filmClock'),stamp=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 // Отдельные мизансцены для фраз, ранее повторявших один кадр.
 const variants={2:21,3:22,9:23,12:24,13:25,20:28,24:29,25:27,26:27}
 const source=id=>({21:0,22:0,23:3,24:4,25:5,27:12,28:20,29:6})[id]??id
 // Неразрывные группы нужны и в доступном тексте, и при ручной вёрстке Canvas.
 const bindWords=line=>line.replace(/(?<!\S)(в|во|к|ко|на|о|об|обо|от|ото|до|из|из-за|за|по|с|со|у|без|для|перед|под|над|при|про|через|между|после|среди|и|а|но|не|ни|или|что|как) +/giu,'$1\u00a0')
  .replace(/ +—/g,'\u00a0—').replace(/^— /,'—\u00a0')
 const sheets=[],cuts=[],total=148
 let all=0
 for(const [shot,line] of script){
  const length=1.02+(cuts.length===2?2.12:0)+(cuts.length===20?1.55:0)+line.length*.061+(cuts.length===9?2.45:0)+(cuts.length===8?1.12:0)+(cuts.length===0?1.85:0)
  cuts.push({shot:variants[cuts.length]??shot,line:bindWords(line),start:all,length});all+=length
 }
 for(const p of cuts){p.start*=total/all;p.length*=total/all}
 function sheet(i){
  if(!sheets[i]){
   const img=new Image()
   img.onload=()=>{if(movie.open)draw()}
   if(!i)img.fetchPriority='high'
   sheets[i]=img
   img.src=root+(i+1)+'.webp'
  }
  return sheets[i]
 }
 let time=0,playing=false,started=false,raf=0,last=0,mute=true,sound=null
 const musicSrc=(studio?'музыка/':'Арт/фильм/музыка/')+'музыка-150-сведённая.m4a'
 const music=new Audio()
 music.preload='none';music.volume=0;music.muted=true;window.__music=music
 let duckTimer
 const MUSIC=.34,MUSIC_DUCK=.16
 function musicSync(){
  const audible=movie.open&&playing&&!mute
  music.muted=!audible
  if(!audible){
   music.volume=0
   if(!music.paused)music.pause()
   return
  }
  if(!music.src)music.src=musicSrc
  const want=Math.min(time,149.9)
  if(Math.abs(music.currentTime-want)>.3){try{music.currentTime=want}catch{}}
  music.volume=MUSIC
  if(music.paused)music.play().catch(()=>{})
 }
 document.addEventListener('pointerdown',()=>{if(movie.open&&playing&&!mute&&music.paused)musicSync()})
 const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
 const layer=document.createElement('canvas'),b=layer.getContext('2d')
 const wash=document.createElement('canvas'),m=wash.getContext('2d')
 wash.width=288;wash.height=160
 const alpha=m.createImageData(288,160),field=new Float32Array(288*160)
 // Движущийся фронт туши, крупные разводы и сухие волокна кисти.
 for(let i=0;i<field.length;i++){
  const x=i%288,y=Math.floor(i/288)
  field[i]=Math.hypot((x-194)*.81,y-74)/169+.028*Math.sin(x*.13+y*.28)+.045*Math.sin(y*.125+x*.021)+.017*Math.cos(1.5*y+x*.21)+Math.sin(i*37)*.018
 }
 // Порядок проявления волокон зависит от мотива принимающего кадра.
 const washes=new Map()
 function reveal(k,id,from){
  const mode=({21:'cloud',22:'peaks',23:'cloud',24:'shroud',25:'blood',27:'cloud',28:'dawn',29:'peaks',0:'cloud',1:'leaf',2:'tide',3:'reflection',4:'rings',5:'shroud',6:'peaks',7:'fracture',8:'blood',9:'cloud',10:'pine',11:'tide',12:'stairs',13:'face',14:'wick',15:'shroud',16:'wick',17:'door',18:'scroll',19:'steam',20:'dawn'})[id]
  const key=mode+from
  if(!washes.has(key)){
   const values=new Float32Array(field.length)
   let low=Infinity,high=-Infinity
   for(let i=0;i<values.length;i++){
    const x=(i%288)/288,y=Math.floor(i/288)/160
    const wave=Math.sin(x*52+Math.sin(y*12)*2)*.018
    const paper=field[i]-Math.hypot((x*288-194)*.81,y*160-74)/169
    const circle=(a,b)=>Math.hypot((x-a)*1.6,y-b)
    let v
    switch(mode){
     case 'reflection':v=Math.abs(y-.42)+wave+.06*Math.sin(15*x+17*y);break
     case 'rings':v=Math.min(circle(.47,.54),circle(.69,.78))+.05*Math.sin(68*circle(.47,.54));break
     case 'tide':v=1-y+.04*Math.sin(9*x+14*y)+wave;break
     case 'cloud':v=(from===1?x:1-x)+.17*Math.sin(12*y+5*x);break
     case 'pine':v=circle(.82,.09)+.09*Math.sin(x*11-y*8);break
     case 'leaf':v=Math.min(circle(.63,.49),circle(.72,.76)+.13,circle(.48,.25)+.19);break
     case 'shroud':v=1-y+.14*Math.sin(x*12+4*y)+.06*Math.cos(x*28);break
     case 'peaks':v=y+Math.abs(x-.65)*.55+.08*Math.sin(16*x);break
     case 'fracture':v=Math.abs(x-.77+y*.22+wave)+.11*y;break
     case 'blood':v=.45*y+Math.abs(x-.67)+.07*Math.sin(x*64)+.09*Math.sin(23*x);break
     case 'stairs':v=x*.65-y*.52+Math.floor((x-y)*10)*.016;break
     case 'face':v=circle(.742,.29)+.15*y;break
     case 'wick':v=circle(id===16?.749:.715,.45)+y*.22;break
     case 'door':v=Math.abs(.56-x)+.026*y;break
     case 'scroll':v=1-x+.025*Math.sin(y*13);break
     case 'steam':v=circle(.57,.4)+.09*Math.sin(y*10+4*x);break
     default:v=y-.33*x+wave
    }
    v+=paper*(mode==='door'?.13:mode==='reflection'?.35:.85)
    low=Math.min(low,v);high=Math.max(high,v);values[i]=v
   }
   for(let i=0;i<values.length;i++)values[i]=(values[i]-low)/(high-low)
   washes.set(key,values)
  }
  const feath=mode==='door'?.17:mode==='shroud'||mode==='cloud'?.56:.35
  const v=washes.get(key)
  for(let i=0;i<v.length;i++)alpha.data[i*4+3]=255*smooth((k*(1+feath)-v[i])/feath)
  m.putImageData(alpha,0,0)
  b.save();b.globalCompositeOperation='destination-in';b.drawImage(wash,0,0,c.width,c.height);b.restore()
 }
 const typeLayer=document.createElement('canvas'),pen=typeLayer.getContext('2d')
 let pageKey=''
 // Фразы остаются на одной базовой линии. Маска меняет только плотность пигмента.
 const wet=document.createElement('canvas'),liquid=wet.getContext('2d')
 const fibers=document.createElement('canvas'),washPen=fibers.getContext('2d')
 fibers.width=256;fibers.height=96
 const pixels=washPen.createImageData(256,96),travel=new Float32Array(256*96)
 const typeModes={0:'bloom',13:'dissolve',21:'bloom',46:'dissolve'}
 function absorb(mode,progress,red){
  const w=typeLayer.width,h=typeLayer.height
  if(wet.width!==w||wet.height!==h){wet.width=w;wet.height=h}
  const dissolve=mode==='dissolve'
  const f=dissolve?1-progress:progress
  for(let n=0;n<travel.length;n++){
   const k=smooth((f*1.35-travel[n])/.46)
   pixels.data[4*n+3]=255*(dissolve?1-k:k)
  }
  washPen.putImageData(pixels,0,0)
  liquid.clearRect(0,0,w,h);liquid.drawImage(typeLayer,0,0)
  liquid.globalCompositeOperation='destination-in';liquid.drawImage(fibers,0,0,w,h)
  liquid.globalCompositeOperation='source-atop'
  liquid.fillStyle=red?'rgba(112,29,21,'+(1-progress)+')':'rgba(53,50,45,.18)'
  liquid.fillRect(0,0,w,h);liquid.globalCompositeOperation='source-over'
  g.save()
  const washStrength=Math.sin(Math.PI*progress)
  g.filter='blur('+Math.max(.35,w*.006*washStrength)+'px)'
  g.globalAlpha=.46*washStrength;g.drawImage(wet,0,0);g.restore()
  g.drawImage(wet,0,0)
 }
 function wrapLine(line,width,size){
  const rows=[];let row=''
  for(const word of line.split(' ')){
   if(row&&pen.measureText(row+' '+word).width>width-size*.25){rows.push(row);row=''}
   row+=(row?' ':'')+word
  }
  rows.push(row)
  return rows
 }
 // Единая высота для всех реплик. Пересчитываем только при смене размера окна.
 let filmLayout
 function compose(W,H){
  const small=W/H<1.17,ratio=W/(studio?1920:innerWidth)
  const size=small?Math.min(W*.052,H*.031,22*ratio):Math.min(W*.021,H*.056)
  const width=Math.round(W*(small?.89:W/H<1.6?.38:.333)),font=size+'px Georgia, serif'
  if(!small)return {small,size,width,font,height:H,center:H*.46}
  pen.font=font
  const lines=cuts.map(p=>wrapLine(p.line,width,size))
  const rows=Math.max(...lines.map(line=>line.length))
  const copy=Math.ceil(size*(rows*1.35+.24))
  const bottom=get('.exitFilm').getBoundingClientRect().top*H/innerHeight
  const height=Math.min(H*.78,bottom-copy-22*ratio)
  const center=(height+bottom)/2
  movie.style.setProperty('--caption-center',center/H*100+'%')
  return {small,size,width,font,height,center,lines}
 }
 function lettering(i,p,phase){
  if(time>=total||!started)return
  const W=c.width,H=c.height
  const {small,size,width,font,center,lines}=filmLayout
  const tag=[i,W,H].join('/')
  if(tag!==pageKey){
   pageKey=tag;pen.font=font
   const rows=lines?.[i]||wrapLine(p.line,width,size)
   typeLayer.width=width;typeLayer.height=Math.ceil(size*(rows.length*1.35+.24))
   pen.font=font;pen.textAlign=small?'center':'left';pen.fillStyle='#242221'
   rows.forEach((v,j)=>pen.fillText(v,small?width/2:size*.1,(1.02+j*1.35)*size))
   for(let n=0;n<travel.length;n++){
    const x=(n%256)/256,y=Math.floor(n/256)/96
    const fiber=.014*Math.sin(24*x+16*y)+.009*Math.cos(48*x-18*y)+.005*Math.sin(n*134)
    travel[n]=Math.max(0,Math.hypot((x-.19)*.89,(y-.36)*.57)+fiber)
   }
  }
  const h=typeLayer.height,ox=small?(W-width)*.5:W*.063,oy=center-h*.5
  const enter=i?phase:phase-1.21,remain=p.length-phase
  if(enter<0)return
  const mode=reduced.matches?'still':typeModes[i]||'still'
  const red=[7,13,15,21,28,31,46].includes(i)
  const rise=Math.min(.91,p.length*.26),fall=Math.min(.72,p.length*.21)
  const opening=clamp(enter/rise),ending=clamp(remain/fall)
  g.save();g.translate(ox,oy)
  if(!small&&[0,5,14,17,22,25,27,29].includes(p.shot)){
   g.save();g.translate(width*.46,h*.5);g.scale(width*.76,h*.85+size*2)
   const veil=g.createRadialGradient(0,0,0,0,0,1)
   veil.addColorStop(0,'#f4ede381');veil.addColorStop(.59,'#f4ede35e');veil.addColorStop(1,'#f4ede300')
   g.fillStyle=veil;g.globalAlpha=smooth(enter/.54)*smooth(remain/.4);g.fillRect(-1,-1,2,2);g.restore()
  }
  if(mode==='bloom'&&opening<1)absorb(mode,opening,red)
  else if(mode==='dissolve'&&ending<1)absorb(mode,ending,red)
  else{
   g.globalAlpha=smooth(enter/Math.min(.76,rise))*smooth(remain/Math.min(.57,fall))
   g.drawImage(typeLayer,0,0)
  }
  g.restore()
 }
 function fit(){
  const ratio=Math.min(1.6,devicePixelRatio,2100/innerWidth)
  c.width=layer.width=Math.round(innerWidth*ratio);c.height=layer.height=Math.round(innerHeight*ratio)
  filmLayout=compose(c.width,c.height)
  draw()
 }
 function draw(){
  if(!movie.open)return
  const i=Math.max(0,cuts.findLastIndex(p=>time>=p.start)),p=cuts[i]
  let first=i,end=i+1
  while(first&&cuts[first-1].shot===p.shot)first--
  while(end<cuts.length&&cuts[end].shot===p.shot)end++
  const age=time-cuts[first].start,span=(cuts[end]?.start??total)-cuts[first].start
  const u=clamp(age/span),phase=time-p.start
  const title=1-smooth((time-.85)/.42)
  get('.filmTitle').style.opacity=title
  const fraction=started?time/150:0
  const label=stamp(time)+' / '+stamp(+seek.max)
  if(clock.textContent!==label)clock.textContent=label
  seek.value=time;seek.style.setProperty('--played',fraction*100+'%')
  if(caption.textContent!==p.line)caption.textContent=p.line
  caption.style.opacity=0
  movie.style.opacity=1-smooth((time-total)/2)
  const sheetId=Math.floor(source(p.shot)/3),img=sheet(sheetId)
  if(!img.naturalWidth){
   // На медленной сети текст и выход доступны даже до первого рисунка.
   g.clearRect(0,0,c.width,c.height)
   caption.style.opacity=1-title
   return
  }
  if(end<cuts.length)sheet(Math.floor(source(cuts[end].shot)/3))
  const k=reduced.matches?1:smooth(age/Math.min([1.62,.76,1.8,1.93,.89,1.42,1.6,.9,.72,1.8,1.23,1.69,1.14,.91,1.24,1.6,1.25,1.53,.81,1.24,1.89][p.shot]??1.32,span*.42))
  if(first&&k<1&&started){
   paint(g,cuts[first-1].shot,1,time);paint(b,p.shot,u,time)
   if(first===8){
    // Долина возникает из воды сквозь общий влажный размыв.
    g.save();g.globalAlpha=k;g.drawImage(layer,0,0);g.restore()
    g.save();g.globalAlpha=.44*Math.sin(Math.PI*k);g.drawImage(cloud,0,c.height*(.44-.31*k),c.width,c.height*.81);g.restore()
   }else{reveal(k,p.shot,cuts[first-1].shot);g.drawImage(layer,0,0)}
  }else paint(g,p.shot,u,time)
  riverCrane(g,time)
  lettering(i,p,phase)
  g.globalAlpha=1
 }
 // Размывы из нескольких масштабов зерна. Фаза зависит от времени фильма.
 function vapour(rgb,seed){
  const c=document.createElement('canvas'),w=c.width=448,h=c.height=160
  const p=c.getContext('2d'),im=p.createImageData(w,h)
  const grid=Float32Array.from({length:65536},()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296))
  function noise(x,y){
   const X=Math.floor(x),Y=Math.floor(y),i=X+Y*256,f=smooth(x-X),g=smooth(y-Y)
   return (grid[i]*(1-f)+grid[i+1]*f)*(1-g)+(grid[i+256]*(1-f)+grid[i+257]*f)*g
  }
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const X=x/65+3,Y=y/53+3,b=noise(X,Y),v=Y+.66*noise(X*2,Y*2)
   const z=.46*b+.27*noise(X*2,v*2)+.16*noise(X*4,v*4)+.08*noise(X*8,v*8)+.03*noise(X*16,v*16)
   const edge=smooth(1-((x-224)/224)**2-((y-80)/80)**2)
   im.data.set([...rgb,255*edge*smooth((z-.24)*2.1)],4*(y*w+x))
  }
  p.putImageData(im,0,0);return c
 }
 const banks=[vapour([250,248,241],301),vapour([38,48,55],231)]
 const patch=document.createElement('canvas'),pc=patch.getContext('2d')
 patch.width=1024;patch.height=512
 // Края остаются на месте. Внутри меняется положение исходных волокон бумаги.
 function bend(ctx,img,sy,x,y,w,h,shift,vertical=false){
  pc.save();pc.clearRect(0,0,w,h)
  for(let j=0;j<(vertical?w:h);j++){
   const d=shift(j,j/(vertical?w:h))
   if(vertical)pc.drawImage(img,x+j,sy+y+d,1,h,j,0,1,h)
   else pc.drawImage(img,x+d,sy+y+j,w,1,0,j,w,1)
  }
  pc.globalCompositeOperation='destination-in'
  for(const [a,b] of [[w,0],[0,h]]){
   const mask=pc.createLinearGradient(0,0,a,b),f=Math.min(.18,22/(a+b))
   mask.addColorStop(0,'#0000');mask.addColorStop(f,'#000');mask.addColorStop(1-f,'#000');mask.addColorStop(1,'#0000')
   pc.fillStyle=mask;pc.fillRect(0,0,w,h)
  }
  pc.restore()
  ctx.drawImage(patch,0,0,w,h,x,(y-2)*512/508,w,h*512/508)
 }
 function seep(ctx,pts,k,width){
  if(k<=0)return
  const n=clamp(k)*(pts.length-1)
  ctx.save();ctx.globalCompositeOperation='multiply';ctx.lineCap='round'
  for(let i=0;i<n;i++){
   const [x,y]=pts[i],[X,Y]=pts[i+1],f=Math.min(1,n-i)
   const r=width*(.79+.21*Math.sin(5*i)+.45*Math.exp(i-n))
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(X-x)*f,y+(Y-y)*f)
   for(const [w,c] of [[4.7,'#a1302117'],[2.2,'#981c1560'],[1,'#740f0aca']]){
    ctx.lineWidth=w*r;ctx.strokeStyle=c;ctx.stroke()
   }
  }
  ctx.restore()
 }
 const cloud=document.createElement('canvas')
 cloud.width=1024;cloud.height=155
 const air=cloud.getContext('2d'),haze=air.createImageData(1024,155)
 for(let y=0;y<155;y++)for(let x=0;x<1024;x++){
  const n=4*(y*1024+x),u=x*Math.PI/512
  const v=(y-77-13*Math.sin(3*u)-7*Math.sin(8*u+.3)-3*Math.cos(21*u))/43
  const density=(.56+.21*Math.cos(4*u+v)+.15*Math.sin(9*u+2*v)+.06*Math.sin(26*u+v*5))
  haze.data.set([250,247,240,Math.round(235*density*Math.exp(-2*v*v))],n)
 }
 air.putImageData(haze,0,0)
 function drift(ctx,t,y,speed,power,stretch){
  const offset=((t*speed)%1024+1024)%1024
  ctx.save();ctx.globalAlpha=power
  for(const x of [offset-1024,offset])ctx.drawImage(cloud,x,y-77*stretch,1024,155*stretch)
  ctx.restore()
 }
 const bounds={ancestors:[[205,0,312,724],[773,132,610,592],[1640,0,312,724]],"ridges": [[0, 98, 512, 280], [512, 74, 499, 352], [1024, 126, 512, 280], [0, 482, 501, 496], [501, 650, 519, 242], [1020, 498, 516, 480]], "m0": [[0, 174, 512, 223], [537, 130, 466, 286], [1024, 173, 511, 197], [56, 522, 392, 502], [512, 689, 510, 197], [1033, 636, 501, 299]], "spirits": [[43, 0, 374, 408], [485, 38, 343, 368], [900, 33, 340, 371], [29, 412, 389, 416], [471, 445, 377, 379], [876, 416, 360, 411], [21, 838, 391, 403], [465, 854, 333, 391], [867, 828, 387, 425]]}
 // Основа всегда остаётся целым листом. Дополнительные рисунки лежат на своих планах.
 const art={}
 function loadParts(){
  return ['spice','road','river','ridges','spirits','m0','burial','ancestors'].map(name=>{
   if(!art[name]){
    const image=art[name]=new Image()
    image.onload=()=>{if(movie.open)draw()}
    image.fetchPriority='low'
    image.src=root+'планы/'+name+'.webp'
   }
   return art[name].decode()
  })
 }
 const water=document.createElement('canvas'),pool=water.getContext('2d')
 water.width=1024;water.height=300
 function reflection(ctx,a,t){
  if(!art.river?.naturalWidth)return
  pool.clearRect(0,0,1024,300)
  for(let j=0;j<258;j++){
   const shift=(.68+j*.012)*(Math.sin(j*.18+t*1.35)+.48*Math.cos(j*.39-t*.89))
   pool.drawImage(art.river,0,508-j*1.94,1024,2.1,shift-193,j,1250,1)
  }
  pool.save();pool.globalCompositeOperation='destination-in'
  const gr=pool.createRadialGradient(741+18*a,110,12,741,110,288)
  gr.addColorStop(0,'#000');gr.addColorStop(.47,'#000');gr.addColorStop(1,'#0000')
  pool.fillStyle=gr;pool.fillRect(0,0,1024,300)
  const edge=pool.createLinearGradient(0,0,0,255)
  edge.addColorStop(0,'#0000');edge.addColorStop(.12,'#000');edge.addColorStop(.81,'#000');edge.addColorStop(1,'#0000')
  pool.fillStyle=edge;pool.fillRect(0,0,1024,300)
  // Рисунок выходит за правый край. Краска исчезает до края даже на гребне волны.
  const sides=pool.createLinearGradient(0,0,1024,0)
  sides.addColorStop(.4,'#0000');sides.addColorStop(.64,'#000');sides.addColorStop(.78,'#000');sides.addColorStop(.966,'#0000')
  pool.fillStyle=sides;pool.fillRect(0,0,1024,300)
  for(let j=0;j<258;j++){
   pool.globalCompositeOperation='destination-out';pool.globalAlpha=.09+.06*Math.sin(j*.38+t*1.22)+.03*Math.sin(j*.96-t)
   pool.fillStyle='#000';pool.fillRect(0,j,1024,1)
  }
  pool.restore()
  ctx.save();ctx.globalAlpha=.86*smooth(a*1.62);ctx.globalCompositeOperation='source-over'
  ctx.drawImage(water,0,220);ctx.restore()
 }
 // Линии воды следуют изгибам берега в оригинальном рисунке ущелья.
 function current(ctx,t){
  const path=[[790,353],[803,363],[823,369],[808,375],[823,381],[827,388],[800,395],[775,396],[764,402],[743,411],[768,417],[800,421],[827,429],[850,437],[842,446],[818,454],[790,462],[763,471],[743,482],[727,496],[704,506]]
  // Вдоль русла разливается непрерывная волна разведённой туши.
  ctx.save();ctx.globalCompositeOperation='multiply'
  for(let i=0;i<148;i++){
   const n=i/148*(path.length-1),k=Math.floor(n),f=n-k
   const A=path[Math.max(0,k-1)],B=path[k],C=path[k+1],D=path[Math.min(path.length-1,k+2)]
   const at=q=>B[q]+.5*f*(C[q]-A[q]+f*(2*A[q]-5*B[q]+4*C[q]-D[q]+f*(3*(B[q]-C[q])+D[q]-A[q])))
   const v=i/148,r=3+v*v*15,phase=21*v-2.7*t
   const x=at(0),y=at(1)
   const gr=ctx.createRadialGradient(x,y,0,x,y,r)
   gr.addColorStop(0,'#426362');gr.addColorStop(1,'#69777200')
   ctx.globalAlpha=Math.sin(v*Math.PI)**.45*(.065+.041*Math.sin(phase)+.019*Math.cos(phase*2+v*7))
   ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,2*r,2*r)
  }
  ctx.restore()
 }
 // Влажная бумага. Карта впитывания постоянна, меняется только глубина пропитки.
 let stain
 function pigment(ctx,u){
  if(!stain){
   const paper=document.createElement('canvas'),w=paper.width=344,h=paper.height=256
   const brush=paper.getContext('2d'),im=brush.createImageData(w,h)
   const ink=new Float32Array(w*h),red=new Float32Array(w*h)
   let seed=127
   const fibers=Float32Array.from({length:65536},()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5)
   function noise(x,y){
    const i=Math.floor(x)+256*Math.floor(y),f=smooth(x%1),g=smooth(y%1)
    return (fibers[i]*(1-f)+fibers[i+1]*f)*(1-g)+(fibers[i+256]*(1-f)+fibers[i+257]*f)*g
   }
   for(let j=0;j<w*h;j++){
    const x=j%w,y=Math.floor(j/w),X=x/47,Y=y/37
    let edge=0
    for(let k=1;k<=32;k*=2)edge+=noise(X*k,Y*k)*.32/k**.71
    const capillary=Math.hypot((x-183)/147,(y-132)/154)
    ink[j]=Math.min(capillary,Math.hypot((x-278)/101,(y-53)/113))+edge+.035*fibers[j%65536]
    red[j]=Math.min(Math.hypot((x-153)/104,(y-144)/128),Math.hypot((x-302)/58,(y-64)/80))+edge*.78+noise(X*4,Y*4)*.13
   }
   stain={paper,brush,im,ink,red}
  }
  const {paper,brush,im,ink,red}=stain
  const spread=1.09*smooth(u/.86),second=.94*smooth((u-.15)/.85)
  for(let i=0;i<ink.length;i++){
   const k=smooth((spread-ink[i])/.23),r=smooth((second-red[i])/.13),n=4*i
   im.data[n]=29+115*r;im.data[n+1]=31-16*r;im.data[n+2]=36-19*r
   im.data[n+3]=Math.max(k*190,r*203)*(1-.18*Math.abs(ink[i]-red[i]))*smooth((i%344-22)/54)
  }
  brush.putImageData(im,0,0)
  ctx.save()
  ctx.clip(new Path2D('M336 0H746L718 16 681 59 660 83 655 104 660 129 647 165 645 189 657 207 658 250 666 268 660 368 662 437 648 512 H336Z M893 0L922 58 954 96 980 116 997 171 1019 196 1024 196V0Z'))
  ctx.globalCompositeOperation='multiply';ctx.drawImage(paper,336,0,688,512);ctx.restore()
 }
 // Координаты в нижней трети burial.png. Сплошной силуэт поверх деревни и мглы.
 const graveMask=new Path2D(
  'M351 408 Q420 331 489 306 Q536 262 579 261 L579 253 Q568 243 586 235 Q599 216 619 235 Q640 253 626 257 L626 269 L666 251 L666 205 Q652 197 670 181 Q694 153 723 181 Q740 203 725 205 L725 223 Q775 176 862 199 L904 219 L944 220 L1024 166 V512 H351 Z')
 let burialLayers,graveMist,graveCover
 // Лист 7, средняя полоса. Контур жидкости до ближнего края фарфора.
 const teaCue=cuts.findLast(p=>p.shot===19)
 const teaSurface=new Path2D('M547 702.8 C560 696.3 607 696 626 702.2 C609 707.7 563 707.9 547 702.8Z')
 function teaBlood(ctx,seconds){
  const age=seconds-teaCue.start
  if(age<=0)return
  const still=reduced.matches, bloom=smooth(age/1.53)
  ctx.save()
  ctx.scale(1,512/508);ctx.translate(0,-514)
  ctx.clip(teaSurface)
  // Два мягких размыва разной плотности расходятся по плоскости чая.
  ctx.translate(585,702.5);ctx.scale(1,.125)
  ctx.globalCompositeOperation='multiply'
  for(const [x,y,r,color] of [[-9,1,77,'#ad1618'],[12,-19,84,'#740f1b']]){
   const wash=ctx.createRadialGradient(x,y,0,x,y,still?r:1+r*bloom)
   wash.addColorStop(0,color);wash.addColorStop(.64,color);wash.addColorStop(1,color+'00')
   ctx.globalAlpha=bloom*(x<0?.94:.65)
   ctx.fillStyle=wash;ctx.fillRect(-45,-48,90,96)
  }
  ctx.restore()
  if(still)return
  const pass=clamp((age-1.23)/1.66)
  if(pass<=0||pass>=1)return
  ctx.save()
  ctx.scale(1,512/508);ctx.translate(0,-514);ctx.clip(teaSurface)
  ctx.translate(547+79*smooth(pass),703.4-1.9*Math.sin(Math.PI*pass))
  ctx.globalAlpha=.92*Math.sin(Math.PI*pass)**2
  const light=ctx.createLinearGradient(-17,0,17,0)
  light.addColorStop(0,'#ffb78300');light.addColorStop(.42,'#ffd3a4')
  light.addColorStop(.55,'#fff6df');light.addColorStop(1,'#ffbd8500')
  ctx.fillStyle=light
  ctx.fill(new Path2D('M-17 1 Q-3 -2 17 0 Q1 1 -17 1 M-9 2.4 Q-4 1 4 2 Q-2 2.7 -9 2.4'))
  ctx.restore()
 }
 // Проекция маха в плечевом и кистевом суставах. Дальнее крыло за корпусом.
 function bird(ctx,t,j,x,y,w){
  const cycle=t/[3.85,4.52,4.18][j]+[.09,.51,.28][j],v=cycle-Math.floor(cycle)
  const beat=3*Math.PI*2*Math.min(1,v/.77)
  const active=smooth(v/.085)*smooth((.77-v)/.09)
  const lift=active*Math.sin(beat)+.14, flex=active*Math.sin(beat-.68)+.17
  ctx.save();ctx.translate(x+w*.5,y+w*.42+lift*w*.036);ctx.scale(w/100,w/100)
  ctx.rotate(-.08+.035*Math.sin(t*1.6+j));ctx.lineJoin='round';ctx.lineCap='round'
  function mark(d,color,edge,width=1){
   const path=new Path2D(d);if(color){ctx.fillStyle=color;ctx.fill(path)}
   if(edge){ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke(path)}
  }
  function wing(side){
   const far=side>0,dx=far?16:-19,dy=far?-8:7
   const elbowX=dx*.86+3,elbowY=dy*.55-lift*19
   const wristX=dx*1.49+5-5*lift,wristY=dy*1.4-lift*23-flex*13
   const tipX=wristX+dx*.74-10,tipY=wristY+dy*.57-17*flex
   const ink=far?'#817d76':'#55544f',paper=far?'#dcd7cb':'#f9f5ea'
   ctx.save();ctx.globalAlpha*=far?.78:.97
   mark('M-10 1 Q'+(elbowX-16)+' '+(elbowY+4)+' '+(wristX-10)+' '+(wristY+2)+' L'+tipX+' '+tipY+' Q'+(wristX+10)+' '+(wristY-2)+' 9 -3 Z',paper,ink,1)
   for(let k=0;k<12;k++){
    const f=k/11,bend=Math.sin(f*Math.PI),lag=active*Math.sin(beat-.57-f*.61)
    const X=elbowX*(1-f)+wristX*f-2,Y=elbowY*(1-f)+wristY*f
    const ex=X-18+f*(dx*.74+8)-4*bend,ey=Y+dy*(.29+f*.28)-(6+f*10)*lag+3*bend
    ctx.beginPath();ctx.moveTo(X+3,Y-1);ctx.quadraticCurveTo(X-5,Y+2,ex,ey)
    ctx.quadraticCurveTo(X-7,Y+5,X-3,Y+3);ctx.closePath()
    ctx.fillStyle=k<5?(far?'#66645f':'#373839'):paper;ctx.fill()
    ctx.lineWidth=.68;ctx.strokeStyle=ink;ctx.stroke()
   }
   ctx.restore()
  }
  wing(1)
  mark('M-14 3 Q-30 7 -50 12 M-16 5 L-46 15',null,'#3b3a36',1.45)
  mark('M-24 6 Q-9 -9 9 -4 C19 -3 25 -15 34 -12 L39 -10 Q35 -7 32 -8 C22 -7 17 4 5 6 Q-9 10 -24 6Z','#f8f4e9','#454443',1.2)
  mark('M-25 6 Q-16 -2 -5 1 L-14 7Z M9 -3 Q19 -2 29 -11 L36 -11 Q30 -8 25 -5 L16 1Z M36 -11 L53 -9 L36 -8Z','#353637')
  mark('M29 -12 Q33 -16 37 -11Z','#a13b2c')
  wing(-1);ctx.restore()
 }
 // Общий передний план для колокола и ивы. Смена фона не обрывает полёт.
 const bell=cuts.find(p=>p.shot===9),willow=cuts.find(p=>p.shot===11)
 function riverCrane(ctx,seconds){
  const elapsed=seconds-bell.start,duration=willow.start+willow.length-bell.start
  if(elapsed<0||elapsed>=duration)return
  const W=ctx.canvas.width,{height,small}=filmLayout
  const u=reduced.matches?.4:elapsed/duration
  const size=small?Math.min(W*.076,height*.07):W*.027
  const start=small?-size*1.3:W*.39
  const x=start+(W+size*.35-start)*u
  const y=height*(.49-.094*u)
  ctx.save()
  // На широком экране журавль проступает вместе с утёсом.
  if(!small)ctx.globalAlpha=smooth(elapsed/.94)
  bird(ctx,reduced.matches?0:seconds,1,x,y,size)
  ctx.restore()
 }
 // Центр действия и минимальная ширина плана в координатах рисунка 1024 × 512.
 // В рассвете одновременно держим старика (x≈650) и солнце (x=869).
 const portraitShots={
  0:[687,252],1:[788,332],2:[738,266],3:[741,262],4:[603,380],5:[794,283],
  6:[705,422],7:[684,300],8:[712,300],9:[771,381],10:[744,271],11:[691,270],
  12:[778,339],13:[765,230],14:[813,264],15:[770,236],16:[790,252],
  17:[699,418],18:[699,468],19:[622,289],20:[723,389],21:[649,238],
  22:[769,287],23:[792,374],24:[757,267],25:[803,297],27:[793,340],
  28:[759,317],29:[708,396]
 }
 function paint(ctx,id,u,t){
  const src=source(id),img=sheet(Math.floor(src/3)),sy=src%3*512
  if(!img.naturalWidth)return
  const W=ctx.canvas.width,H=ctx.canvas.height,narrow=filmLayout.small,height=filmLayout.height
  const sceneTime=t
  if(reduced.matches){u=id===28?1:.5;t=0}
  const a=smooth(u),pan=a-.5
  const zoom=({0:1.13,3:1.32,23:1.04,22:1.115,25:1.4,27:1.72,28:1.13,29:1.38})[id]||1.018
  const travel=id===21?.06:.027
  const [focus,span]=portraitShots[id]
  const base=Math.max(W/1024,height/512)
  const scale=(narrow?Math.min(base,W/(span*(zoom+travel))):base)*(zoom+travel*a)
  const anchor=id===20?.62:id===3?.99:id===27?.03:id===22?.67:id===24?.82:id===0?.81:.5
  const extra=W-1024*scale
  const x=narrow?Math.max(extra,Math.min(0,W/2-focus*scale+pan*5)):
   extra*(id===22?.94-.19*a:id===27?.96:id===29?.7:id===0?.68:.53)+pan*5
  const gap=height-512*scale, y=gap*(gap>0?.46:anchor)
  const top=Math.max(0,y),bottom=Math.min(height,y+512*scale)
  ctx.save();ctx.fillStyle='#f3eee6';ctx.fillRect(0,0,W,H)
  ctx.beginPath();ctx.rect(0,top,W,bottom-top);ctx.clip()
  ctx.translate(x,y)
  ctx.scale(scale,scale)
  function place(key,i,x,y,h,opacity=1){
   const image=art[key];if(!image?.naturalWidth)return
   const rect=bounds[key][i],w=h*rect[2]/rect[3]
   ctx.save();ctx.globalAlpha=opacity;ctx.drawImage(image,...rect,x-w/2,y-h,w,h);ctx.restore()
  }
  function bank(x,y,w,h,strength,wind,dark=0){
   ctx.save()
   for(let i=0;i<2;i++){
    const q=(i?.65:1),v=wind*(u-.5)*(i?-.59:1)
    ctx.globalAlpha=clamp(strength*(i?.49:1)*(dark?.36:.74))
    ctx.drawImage(banks[dark],x-w*q/2+v+(i?.12*w:0),y-h*q/2+Math.sin(.65*t+i)*h*.07,w*q,h*q)
   }
   ctx.restore()
  }
  function shade(x,y,r,color,amount){
   const gradient=ctx.createRadialGradient(x,y,0,x,y,r)
   gradient.addColorStop(0,color);gradient.addColorStop(1,color+'00')
   ctx.save();ctx.globalAlpha=clamp(amount);ctx.fillStyle=gradient;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()
  }
  const flex=(...args)=>bend(ctx,img,sy,...args)
  // Один жест за план. При перемотке положение определяется временем сцены.
  function gesture(start,peak,end){
   return reduced.matches?0:smooth((u-start)/(peak-start))*(1-smooth((u-peak)/(end-peak)))
  }
  function wick(x,y,h){
   const beat=Math.sin(t*5+x)+.42*Math.sin(t*9.3)+.26*Math.sin(t*13+x)
   // Выбираем только пигмент пламени. У фитиля сдвиг равен нулю.
   const height=h===54?43:23,base=h===54?247:245,half=h===54?12:7
   pc.save();pc.clearRect(0,0,2*half,height)
   for(let j=0;j<height;j++){
    const v=j/height,dx=beat*height*.056*(1-v)
    pc.drawImage(img,x-half+dx,sy+base-height+j,half*2,1,0,j,half*2,1)
   }
   pc.globalCompositeOperation='destination-in'
   pc.translate(half,height*.54);pc.scale(half,height*.54)
   const mask=pc.createRadialGradient(0,0,0,0,0,1)
   mask.addColorStop(0,'#000');mask.addColorStop(.64,'#000');mask.addColorStop(1,'#0000')
   pc.fillStyle=mask;pc.fillRect(-1,-1,2,2);pc.restore()
   ctx.drawImage(patch,0,0,half*2,height,x-half,(base-height-2)*512/508,half*2,height*512/508)
   shade(x,y-8,h*3.4,'#ffb068',.15+.04*beat)
  }
  function ripples(x,y,w,h,phase){
   flex(x,y,w,h,(j,v)=>{
    const wave=Math.sin(j*.29-t*2+phase+.52*Math.sin(j*.19+t))+.48*Math.sin(j*.68+t*1.35)
    return Math.sin(v*Math.PI)**.76*(2.9*wave+1.6*Math.sin(j*.12-t))
   })
  }
  function dawn(){
   // Очищаем маленький участок неба соседней бумагой. Солнце проходит за хребтом.
   ctx.save()
   ctx.beginPath();ctx.moveTo(846,86);ctx.lineTo(892,86);ctx.lineTo(892,120)
   for(const [x,y] of [[884,119],[877,123],[870,125],[860,126],[852,124],[846,126]])ctx.lineTo(x,y)
   ctx.clip()
   ctx.drawImage(img,843,sy+59,50,24,844,85,50,43)
   const rise=smooth((u-.09)/.88),cy=140-39*rise
   ctx.beginPath();ctx.arc(869,cy,11.8,0,2*Math.PI);ctx.clip()
   ctx.drawImage(img,857,sy+105,24,24,857,cy-12,24,24)
   ctx.restore()
   shade(839,159,650,'#253950',.47*(1-rise))
   shade(867,112,255,'#fca378',.16*rise)
   shade(719,365,254,'#ffdab1',.14*rise)
  }
  function rain(left,right,bottom){
   ctx.save();ctx.lineCap='round'
   const span=right-left
   // У всех струй один ветер. Ближние капли длиннее, быстрые и редкие.
   for(const [density,speed,len,width,alpha] of [[.78,.53,10,.5,.27],[.49,.85,17,.68,.44],[.21,1.19,26,.84,.51]]){
    const count=Math.floor(span*density*Math.min(1,bottom/375))
    for(let n=0;n<count;n++){
     const seed=n*71+len*43
     const v=(seed*.75487766+t*speed*(.91+.12*Math.sin(seed*17)))%1
     const x=left+span*((seed*.56984029)%1)-v*bottom*.22,y=v*bottom
     const length=len*(.81+.22*Math.sin(seed*1.1))
     ctx.strokeStyle=n%3?'#fffef7':'#627479'
     ctx.globalAlpha=alpha*smooth(v*7)*smooth((1-v)*6)*smooth((x-left+65)/126)
     ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-length*.22,y+length);ctx.stroke()
    }
   }
   ctx.restore()
  }
  // Небольшие участки исходного мазка. Сдвиг к краям сходит к нулю.
  function flutter(x,y,w,h,amount,rate){
   for(let j=0;j<h;j++){
    const v=j/h,dx=amount*Math.sin(Math.PI*v)**2*Math.sin(rate*t-4*v)
    ctx.drawImage(img,x,sy+y+j,w,1,x+dx,(y+j-2)*512/508,w,1.09)
   }
  }
  function fog(y,s,p,h=1){drift(ctx,t,y,s,p,h)}
  if(id===22&&art.road?.naturalWidth)ctx.drawImage(art.road,0,0,1024,512)
  else if(id===1&&art.spice?.naturalWidth)ctx.drawImage(art.spice,0,0,1024,512)
  else if([23,24,25].includes(id)&&art.river?.naturalWidth)ctx.drawImage(art.river,0,({23:512,24:1024,25:0})[id]+3,1024,506,0,0,1024,512)
  else if(id===20){if(art.burial?.naturalWidth)ctx.drawImage(art.burial,0,1,1024,510,-4-4*a,-4,1035,517)}
  else if(id===21)ctx.drawImage(img,0,4,270,500,0,0,1024,512)
  else ctx.drawImage(img,0,sy+2,1024,508,0,0,1024,512)
  switch(id){
   case 0:
    // Под тяжестью дождя чуть опускается только тонкий конец сосновой ветви.
    if(!reduced.matches)flex(635,93,207,144,(j,v)=>1.9*(1-v)**2*Math.sin(1.63*t-2*v),true)
    fog(193,7,.49);fog(312,-9,.47)
    flutter(686,375,36,26,2.3,3.8)
    // На телефоне стая летит по видимому небу. Сохраняем ступеньку и размах крыльев.
    if(narrow){
     const span=W/scale,left=-x/scale,k=Math.min(1,span/356)
     bird(ctx,t,0,left+span*(.41+.235*u),128-22*u,43*k)
     bird(ctx,t,1,left+span*(.225+.21*u),153-19*u,36*k)
     bird(ctx,t,2,left+span*(.058+.18*u),112-8*u,29*k)
    }else{
     bird(ctx,t,0,397+240*u,129-32*u,43);bird(ctx,t,1,317+214*u,151-19*u,36);bird(ctx,t,2,242+193*u,119-8*u,29)
    }
    rain(275,1140,508);break
   case 1:rain(611,900,210);bank(845,137,173,228,.57,-51);break
   case 21:{
    const drift=.65*u+.35*a
    place('ridges',0,731-13*drift,269-21*drift,267,.63)
    bank(734,102-22*drift,917,228,.87,-94)
    fog(206-20*drift,6,.83,1.5)
    place('ridges',1,641-39*drift,385-24*drift,336,.85)
    fog(315-32*drift,-8,.98,1.73)
    place('ridges',5,1021-74*drift,541-31*drift,451,.94)
    fog(410-36*drift,11,.87,1.6)
    place('m0',3,426-88*drift,695-59*drift,401,.95)
    bank(698,86+26*drift,1078,224,.81,115)
    bank(841,242-32*drift,793,166,.62,-87)
    break}
   case 22:rain(425,1135,502);fog(134,10,.57);fog(209,-8,.43);break
   case 2:
    fog(130,5,.44,.68);flutter(652,223,227,39,2.5,1.44)
    // Обычная вода до «даже в ясный полдень». Тогда начинает проступать другой берег.
    {
     const cue=clamp((t-cuts[5].start)/(cuts[6].start-cuts[5].start))
     // На листе уже написана перевёрнутая пагода. Закрываем её мазками
     // воды той же высоты и открываем вместе с подводным городом.
     if(cue<1){
      pc.save();pc.clearRect(0,0,180,212)
      for(let j=0;j<212;j++){
       const dx=1.5*Math.sin(j*.22-t*1.6)+.7*Math.sin(j*.49+t)
       pc.drawImage(img,567+dx,sy+270+j,116,1,0,j,180,1)
      }
      pc.globalCompositeOperation='destination-in'
      pc.translate(90,106);pc.scale(90,106)
      const edge=pc.createRadialGradient(0,0,.68,0,0,1)
      edge.addColorStop(0,'#000');edge.addColorStop(1,'#0000')
      pc.fillStyle=edge;pc.fillRect(-1,-1,2,2);pc.restore()
      ctx.save();ctx.globalAlpha=1-smooth(cue)
      ctx.drawImage(patch,0,0,180,212,654,268*512/508,180,212*512/508);ctx.restore()
     }
     if(cue>0)reflection(ctx,cue*.62,t)
    }
    break
   case 3:current(ctx,t);fog(301,-9,.62);fog(197,5,.43,1.45);break
   case 23:{
    fog(191,8,.56)
    // Отдельные отрезки серпантина. Духи уходят за поворот без зеркального скачка.
    const line=[
     [8,703,207,14,1,39,.45],[2,669,217,13,-5,33,.56],
     [5,632,238,-12,-4,50,.74],[1,698,252,-16,-4,49,.71],[3,766,262,-18,-5,65,.83],
     [6,753,309,14,-5,43,.75],
     [0,851,339,-20,-7,82,.93],[4,916,360,-21,-9,66,.84],[7,977,387,-24,-14,78,.82]
    ]
    for(const [i,x,y,dx,dy,h,opacity] of line){
     const phase=t*3.1+i*2.7
     const f=u+.009*Math.sin(phase)
     ctx.save();ctx.translate(x+dx*f,y+dy*f)
     if(dx>0)ctx.scale(-1,1)
     ctx.rotate(.009*Math.sin(phase))
     place('spirits',i,0,0,h,opacity)
     ctx.restore()
    }
    fog(258,-6,.43,.6);fog(344,8,.52,.79);break}
   case 5:{
    // Складка плаща подхватывает порыв вслед за знамёнами.
    if(!reduced.matches)flex(853,243,170,155,(j,v)=>2.4*Math.sin(Math.PI*v)**2*Math.sin(2.2*t-3*v))
    // Ткань выгибается сильнее у свободного края. Древки смещаются вместе с рядами.
    pc.clearRect(0,0,800,410)
    pc.drawImage(img,0,sy,800,410,0,0,800,410)
    for(const [x,y,w,h,amp] of [[393,155,79,71,6],[668,107,40,34,3],[297,189,25,32,2],[402,139,25,24,2]]){
     for(let j=0;j<w;j++){
      const v=1-j/w,d=v*amp*Math.sin(t*3.1-6*v+x)
      pc.drawImage(img,x+j,sy+y+d,1,h,x+j,y,1,h)
     }
    }
    ctx.save();ctx.beginPath()
    ctx.moveTo(57,62);ctx.lineTo(773,62);ctx.lineTo(773,301);ctx.lineTo(608,320);ctx.lineTo(520,409);ctx.lineTo(57,428);ctx.clip()
    for(let j=70;j<409;j++){
     const v=smooth((j-130)/190),dx=(u-.5)*(10+22*v),dy=dx*.32
     ctx.drawImage(patch,33-dx,j+dy,741,1,33,(j-2)*512/508,741,1.15)
    }
    ctx.restore()
    bank(534,250,755,372,.44,164,1);bank(431,374,716,148,.65,-215)
    fog(222,-14,.53);break}
   case 4:{
    const touch=gesture(.21,.56,.93)
    if(touch){
     flex(422,191,70,95,(j,v)=>-2.1*touch*Math.sin(Math.PI*v)**2,true)
     flex(644,317,76,108,(j,v)=>-2.6*touch*Math.sin(Math.PI*v)**2,true)
    }
    ripples(321,278,313,66,0);ripples(513,415,368,80,2)
    bank(722,387,844,235,.41,-158,1);break
   }
   case 24:rain(484,1110,508);bank(752,418,794,255,.82,199);break
   case 25:bank(737,329,807,413,.66,-243,1);fog(401,-13,.69);break
   case 6:case 29:
    bank(729,278,512,287,id===6?.58*(1-a):.27,176,1)
    bank(627,412-103*a,852,248,.94,-203);fog(122,7,.35);break
   case 7:{
    const k=clamp((u-.17)/.73)
    const pts=[727,719,710,709,705,703,702,700,698,697,696,692,686,681,678,674,673,671,669,667,665,663,656,656,654,653,651,646,642,640,638].map((x,i)=>[x,210+i*5])
    seep(ctx,pts,k+.025*Math.sin(k*12.566),2.65)
    seep(ctx,[[638,360],[628,357],[616,357],[610,354],[592,355]],(k-.94)*16,1.7)
    bank(774,406,617,170,.6,-109);break}
   case 8:{
    const k=smooth((u-.11)/.66)
    const path=[[686,263],[701,278],[696,292],[694,301],[691,309],[691,332],[692,355],[701,366],[701,379],[697,391]]
    seep(ctx,path,k,2.45)
    const n=Math.min(8,Math.floor(k*9)),f=k*9-n
    const [x,y]=path[n],[X,Y]=path[n+1]
    ctx.save();ctx.translate(x+(X-x)*f,y+(Y-y)*f)
    ctx.globalAlpha=smooth(k*7)*(1-smooth((k-.94)*17))
    ctx.fillStyle='#750f0bcc';ctx.beginPath();ctx.moveTo(0,-10);ctx.bezierCurveTo(-1,-5,-6,3,0,4);ctx.bezierCurveTo(6,3,1,-6,0,-10);ctx.fill()
    ctx.restore()
    const spread=smooth((u-.65)/.33)
    ctx.save();ctx.globalCompositeOperation='multiply';ctx.translate(699,392);ctx.scale(1,.22)
    shade(-33*spread,5,9+56*spread,'#8e2115',spread*.89);ctx.restore();break}
   case 9:
    bank(645,346,871,254,.91,-184);fog(219,8,.58)
    ripples(91,389,561,112,0);break
   case 10:bank(579,213,799,318,.38,260,1);fog(179,8,.53,1.27);flex(350,58,309,191,(j,v)=>v*3*Math.sin(t*1.35-v));break
   case 11:
    flex(395,30,372,310,(j,v)=>v*v*5*Math.sin(t*1.75-2*v))
    ripples(381,341,416,140,1);fog(269,6,.45,.6);break
   case 12:case 27:
    bank(726,265,723,287,.72,-204);fog(100,6,.44)
    if(id===12&&!reduced.matches)flex(619,340,65,56,(j,v)=>1.75*(1-v)*Math.sin(2.8*t+2*v),true)
    if(id===12)bank(670,431-93*a,681,348,smooth((u-.3)/.55),123)
    else{
     // Обе фразы делят один пролёт. Привязка к началу второй сохраняет
     // спокойный храм до слов «от голоса голодного духа».
     const start=cuts[25].start,end=cuts[27].start
     const v=clamp((start+u*(end-start)-cuts[26].start)/(end-cuts[26].start))
     if(v>0&&art.spirits?.naturalWidth){
      const appear=smooth(v/.54),veil=appear*(1-.38*smooth((v-.78)/.22))
      bank(801,157,486,306,.86*appear,-79,1)
      // Истощённая тень склоняется к храму. Низ одежды теряется в облаках.
      pc.clearRect(0,0,391,403)
      pc.drawImage(art.spirits,...bounds.spirits[6],0,0,391,403)
      pc.save();pc.globalCompositeOperation='destination-in'
      const fade=pc.createLinearGradient(0,92,0,371)
      fade.addColorStop(0,'#000');fade.addColorStop(.48,'#0008');fade.addColorStop(1,'#0000')
      pc.fillStyle=fade;pc.fillRect(0,0,391,403);pc.restore()
      ctx.save();ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.72*veil
      ctx.translate(750+7*v,33-12*appear);ctx.scale(-1,1)
      ctx.drawImage(patch,0,0,391,403,0,0,176,181.4);ctx.restore()
      place('spirits',5,842-5*v,137+4*v,46,.86*smooth((v-.24)/.54))
      bank(786,161,337,120,.92*appear,95)
     }
     bank(878,132,460,164,.9,162)
    }
    break
   case 13:pigment(ctx,u);bank(768,471,862,261,.61,190);break
   case 14:
    flex(767,4,185,239,(j,v)=>13*(1-v)*Math.sin(1.59*t+7*v))
    wick(735,248,32);wick(902,248,32)
    bank(512,394,416,243,.33,120);break
   case 15:bank(759,374-32*a,591,217,.73,211);bank(716,177,524,291,.47,-150,1);fog(332,-13,.64,1.58);break
   case 16:
    shade(791,225,566,'#152339',.34+.09*a)
    bank(887,48,332,147,.61,-206)
    wick(767,251,54)
    shade(758,348,176,'#ffb380',.13+.043*Math.sin(t*5));break
   case 17:{
    // Пальцы на миг подбираются к ладони до появления гостей. Косяк и кольцо неподвижны.
    const hesitate=gesture(.18,.32,.49)
    if(hesitate)flex(793,66,85,91,(j,v)=>-2.35*hesitate*Math.sin(Math.PI*v)**2)
    const local=cuts[35].start+u*(cuts[38].start-cuts[35].start)
    const v=clamp((local-cuts[37].start)/cuts[37].length)
    ctx.save();ctx.beginPath();ctx.rect(470,0,271,415);ctx.clip()
    bank(584,225,583,384,.46,169,1)
    if(v>0){
     const first=smooth(v/.46),second=smooth((v-.23)/.55)
     bank(617,267-46*v,526,368,.99*first,132,1)
     place('spirits',1,546+5*v,311,121,.58*first)
     bank(561,306,416,147,.88*first,-175)
     place('spirits',4,669-12*v,344+21*second,163+24*second,.78*second)
     bank(664,353-17*v,498,183,.92*first,206)
     bank(583,374,444,162,.83*second,-122,1)
    }
    rain(460,865,414);ctx.restore()
    flex(470,4,151,154,(j,v)=>v*3*Math.sin(2*t+v));break}
   case 18:
    bank(726,154-56*a,295,181,.74,-91)
    bank(770,284,748,370,.46,398,1);break
   case 19:
    flex(547,6,171,166,(j,v)=>13*(1-v)*Math.sin(1.7*t+6*v))
    bank(605,102,196,217,.56,71);shade(576,201,174,'#fff6df',.14+.09*Math.sin(t))
    teaBlood(ctx,sceneTime);break
   case 28:dawn();fog(206,9,.54,.67);break
   case 20:{
    if(!art.burial?.naturalWidth)break
    // Отдельные листы в одной текстуре. У деревни кромка уходит в дымку.
    if(!burialLayers){
     graveMist=[vapour([242,241,234],728),vapour([255,251,242],1708),vapour([106,119,124],410)]
     burialLayers=[1,2].map(n=>{
      const plane=document.createElement('canvas'),b=plane.getContext('2d')
      plane.width=1024;plane.height=512
      b.filter='grayscale(0.65) brightness(1.075)'
      b.drawImage(art.burial,0,512*n+1,1024,510,0,0,1024,512)
      if(n===2){
       // Бумага переднего плана совпадает с фоном. Плотная маска нужна только внутри холма.
       graveCover=document.createElement('canvas')
       graveCover.width=1024;graveCover.height=512
       const ink=graveCover.getContext('2d')
       ink.filter='grayscale(.32)'
       ink.drawImage(art.burial,0,1025,1024,510,0,0,1024,512)
       const matte=document.createElement('canvas')
       matte.width=1024;matte.height=512
       const mask=matte.getContext('2d')
       mask.filter='blur(3px)';mask.fill(graveMask)
       mask.filter='none'
       const fade=mask.createLinearGradient(400,0,562,0)
       fade.addColorStop(0,'#0000');fade.addColorStop(.4,'#0003');fade.addColorStop(1,'#000')
       mask.globalCompositeOperation='destination-in'
       mask.fillStyle=fade;mask.fillRect(0,0,1024,512)
       ink.filter='none';ink.globalCompositeOperation='destination-in'
       ink.drawImage(matte,0,0)
      }
      if(n===1){
       const end=b.createLinearGradient(838,0,1024,0)
       end.addColorStop(0,'#000');end.addColorStop(1,'#0000')
       b.globalCompositeOperation='destination-in';b.fillStyle=end;b.fillRect(0,0,1024,512)
      }
      return plane
     })
    }
    const drift=.6*u+.4*a, ghosts=smooth((u-.59)/.29)
    const vx=92-19*drift,front=167-51*drift
    // Порывы в разных слоях. Объём и направление зависят только от позиции фильма.
    function wisp(i,x,y,w,h,dx,alpha,phase){
     const f=u*4+phase
     ctx.save()
     ctx.globalAlpha=alpha*(.84+.16*Math.cos(f))
     ctx.translate(x+(u-.5)*dx,y+Math.sin(f)*h*.11)
     ctx.scale(1+.12*Math.sin(f),1+.2*Math.cos(f))
     ctx.drawImage(graveMist[i],-w/2,-h/2,w,h)
     ctx.restore()
    }
    bank(686,162,952,227,.84,-133)
    wisp(0,690,137,862,212,175,.83,2)
    ctx.save();ctx.globalCompositeOperation='darken';ctx.globalAlpha=.78
    ctx.drawImage(burialLayers[0],vx,49,724,362);ctx.restore()
    bank(635,257,602,172,.82,-114)
    wisp(2,566,287,578,183,-99,.25+.26*ghosts,4)
    place('ancestors',2,vx+542,273,104,.64*ghosts)
    wisp(1,582,258,556,127,162,.82,1)
    place('ancestors',0,vx+439,314,91,.76*smooth((u-.66)/.22))
    wisp(0,532,319,627,146,-137,.91,3)
    ctx.save()
    ctx.translate(front,-8);ctx.scale(922/1024,529/512)
    ctx.globalCompositeOperation='darken'
    ctx.drawImage(burialLayers[1],0,0)
    ctx.globalCompositeOperation='source-over'
    ctx.drawImage(graveCover,0,0)
    ctx.restore()
    bank(763,391,723,136,.52,149)
    place('ancestors',1,front+448,393,87,.82*smooth((u-.69)/.22))
    wisp(1,653,398,536,94,129,.96,2)
    wisp(0,806,431,722,162,-162,.84,0)
    bank(551,457,655,156,.67,-178)
    break
   }
  }
  ctx.restore()
  if(narrow){
   // Широкие групповые сцены растворяются в бумаге с обеих сторон.
   const fade=(edge,inside)=>{
    const gr=ctx.createLinearGradient(0,edge,0,inside)
    gr.addColorStop(0,'#f3eee6');gr.addColorStop(1,'#f3eee600')
    ctx.fillStyle=gr;ctx.fillRect(0,edge,W,inside-edge)
   }
   if(top>0)fade(top,top+Math.min(top*2,(bottom-top)*.09))
   fade(bottom,bottom-(bottom-top)*.21)
  }
 }
 // Шумы перекрываются по времени. Смена рисунка не обнуляет атмосферу.
 const weatherKeys=[
  [0,0,0,0],[2.5,.24,.31,0],[5.6,.21,.39,0],[7.5,.145,.51,.07],
  [10,.23,.42,.24],[14,.07,.29,.69],[18,0,.24,.79],[25,0,.39,.87],
  [31,0,.54,.16],[35,0,.69,.08],[39,.044,.39,.65],[42.8,.22,.38,.32],
  [47,0,.52,0],[55,0,.16,0],[60,0,.29,.17],[64,0,.22,.48],
  [69,0,.07,0],[73,0,.11,0],[81,0,.48,0],[91,0,.29,0],[97,0,.09,0],
  [103,0,.51,0],[109,.018,.14,0],[113,.078,.2,0],[117,.21,.27,.12],
  [122,.19,.3,.16],[127,.042,.08,0],[132,0,.04,0],[142,0,.22,0],[147,0,.26,0],[150,0,0,0]
 ]
 function weather(at){
  const i=Math.max(1,weatherKeys.findLastIndex(row=>row[0]<=at)+1)
  const l=weatherKeys[i-1],r=weatherKeys[i]||l
  const k=smooth((at-l[0])/(r[0]-l[0]||1))
  return [1,2,3].map(j=>l[j]+(r[j]-l[j])*k)
 }
 function ambience(){
  const ac=new AudioContext(),master=ac.createGain()
  const output=ac.createGain()
  output.gain.value=+volume.value/100
  master.gain.value=0;master.connect(output).connect(ac.destination)
  const buf=ac.createBuffer(1,ac.sampleRate*5,ac.sampleRate),data=buf.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  function noise(freq,rate=1){
   const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
   src.buffer=buf;src.loop=true;src.playbackRate.value=rate;filter.type='lowpass';filter.frequency.value=freq
   gain.gain.value=0;src.connect(filter).connect(gain).connect(master);src.start()
   return gain.gain
  }
  const rain=noise(4100),water=noise(650,.87),wind=noise(235,.67)
  let cue=-1,lastMix=-1,active=false
  return {update(){
   const now=ac.currentTime,enabled=playing&&!mute
   if(active!==enabled){
    active=enabled
    master.gain.setTargetAtTime(active?.16:0,now,active?.16:.045)
   }
   if(!active)return
   if(Math.abs(time-lastMix)>=.05){
    lastMix=time
    const [drops,air,stream]=weather(time)
    rain.setTargetAtTime(drops,now,.13)
    wind.setTargetAtTime(air*(.89+.08*Math.sin(time*1.41)+.04*Math.sin(time*2.35)),now,.21)
    water.setTargetAtTime(stream,now,.17)
   }
   const i=Math.max(0,cuts.findLastIndex(p=>time>=p.start))
   if(i===cue)return
   cue=i
   if(i===18&&playing&&!mute){
    music.volume=MUSIC_DUCK;clearTimeout(duckTimer);duckTimer=setTimeout(()=>{if(playing&&!mute)music.volume=MUSIC},4200)
    // Одиночный удар погребального колокола.
    for(const f of [161,325,436,693,981,1537]){
     const osc=ac.createOscillator(),gain=ac.createGain()
     osc.frequency.value=f;gain.gain.value=0;gain.gain.linearRampToValueAtTime(.11,now+.017)
     gain.gain.exponentialRampToValueAtTime(.0001,now+4.4- f/475)
     osc.connect(gain).connect(master);osc.start();osc.stop(now+4.5)
    }
   }
  },level(v){output.gain.setTargetAtTime(v,ac.currentTime,.025)},close(){return ac.close()},resume(){ac.resume()}}
 }
 // Музыка и эффекты используют разные проигрыватели. Оба принадлежат только открытому фильму.
 function stopFilm(){
  playing=false;mute=true
  cancelAnimationFrame(raf);clearTimeout(duckTimer)
  const effects=sound;sound=null
  music.muted=true;music.pause();music.volume=0
  if(music.src)try{music.currentTime=0}catch{}
  icon()
  try{effects?.close()?.catch(err=>console.warn('Звук фильма',err))}
  catch(err){console.warn('Звук фильма',err)}
 }
 function close(){
  if(!movie.open)return
  try{stopFilm()}finally{movie.close()}
  if(location.search!=='?film')try{localStorage.setItem(key,'1')}catch{}
 }
 function frame(now){
  if(!movie.open||!playing)return
  time=Math.min(150,time+Math.max(0,now-last)/1000);last=now
  if(time>=150)return close()
  musicSync();draw();sound?.update();raf=requestAnimationFrame(frame)
 }
 function toggle(){
  if(!started){
   started=true;movie.classList.add('running')
   get('.pauseFilm').focus({preventScroll:true})
  }
  playing=!playing;last=performance.now()
  const pause=get('.pauseFilm')
  pause.title=playing?'Пауза':'Продолжить'
  pause.setAttribute('aria-label',pause.title);pause.classList.toggle('paused',!playing)
  cancelAnimationFrame(raf)
  if(playing){sound?.resume();raf=requestAnimationFrame(frame)}
  musicSync();sound?.update()
 }
 function open(){
  if(movie.open)return
  time=0;started=false;playing=false;movie.style.opacity=1;movie.classList.remove('running')
  movie.showModal();fit()
  Promise.all(loadParts()).catch(err=>console.warn('Планы',err))
  mute=true;icon();toggle()
 }

 // События панели не должны попадать в обработчик картины.
 if(!studio)c.addEventListener('click',()=>{if(movie.open)toggle()})
 get('.pauseFilm').onclick=toggle
 get('.exitFilm').onclick=close
 function icon(){
  const el=get('.audioFilm')
  el.title=mute?'Включить звук':'Выключить звук'
  el.setAttribute('aria-label',el.title);el.setAttribute('aria-pressed',String(!mute))
 }
 get('.audioFilm').onclick=()=>{
  if(!sound){try{sound=ambience()}catch{return}}
  mute=!mute;icon();sound.resume();sound.update();musicSync()
 }
 function jump(value){
  time=Math.min(149.9,Math.max(0,value));last=performance.now()
  if(value>=150)return close()
  musicSync();draw();sound?.update()
 }
 const volume=get('.effectsVolume')
 const group=get('.filmSound')
 let hideTimer,dragId=null
 function revealVolume(){
  clearTimeout(hideTimer)
  group.classList.add('expanded')
 }
 function hideVolume(delay=220){
  clearTimeout(hideTimer)
  if(dragId===null)hideTimer=setTimeout(()=>group.classList.remove('expanded'),delay)
 }
 group.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')revealVolume()})
 group.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')hideVolume()})
 group.addEventListener('pointerdown',e=>{
  group.classList.add('byPointer')
  revealVolume()
  if(e.target===volume)dragId=e.pointerId
  else if(e.pointerType==='touch')hideVolume(3000)
 })
 function releaseVolume(e){
  if(e.pointerId!==dragId)return
  dragId=null
  if(e.pointerType==='touch')hideVolume(2400)
  else if(!group.matches(':hover'))hideVolume()
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(type,releaseVolume,true)
 movie.addEventListener('pointerdown',e=>{if(!group.contains(e.target))hideVolume(0)})
 movie.addEventListener('close',()=>{
  if(movie.open)return // закрытие предыдущего показа может прийти уже после повтора
  if(playing||sound||!music.paused)stopFilm()
  dragId=null;clearTimeout(hideTimer);group.classList.remove('expanded','byPointer')})
 volume.oninput=()=>{
  const value=volume.value+'%'
  volume.style.setProperty('--played',value)
  volume.setAttribute('aria-valuetext',value)
  volume.title='Громкость шумов и колокола · '+value
  sound?.level(+volume.value/100)
 }
 volume.oninput()
 seek.oninput=()=>jump(+seek.value)
 movie.oncancel=e=>{e.preventDefault();close()}
 movie.onkeydown=e=>{
  e.stopPropagation()
  if(e.code==='Space'||e.key===' '){
   e.preventDefault()
   if(!studio&&!e.repeat)toggle()
   return
  }
  group.classList.remove('byPointer')
  if(e.target===volume)return
  if(started&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();jump(time+(e.key==='ArrowRight'?5:-5))}
 }
 if(studio){
  studio.append(movie);movie.setAttribute('open','');movie.classList.add('running')
  started=true;c.width=layer.width=1920;c.height=layer.height=1080
  filmLayout=compose(c.width,c.height)
  window.renderInkFrame=seconds=>{time=seconds;draw()}
  window.inkReady=Promise.all([...loadParts(),...Array.from({length:7},async(_,i)=>{const img=sheet(i);return img.decode()})])
  return
 }
 addEventListener('pagehide',()=>{if(movie.open&&playing)toggle()})
 addEventListener('hashchange',()=>{if(movie.open)close()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)toggle()})
 addEventListener('resize',()=>{if(movie.open)fit()})
 document.getElementById('panel').addEventListener('click',e=>{if(e.target.closest('.filmPreview'))open()})
 let seen=false
 try{seen=!!localStorage.getItem(key)}catch{}
 if(top===self&&!location.hash&&!location.search.startsWith('?test')&&(!seen||location.search==='?film'))open()
})()
