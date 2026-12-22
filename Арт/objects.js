// Anchors in geographic space. Artwork origin is bottom centre. Routes use arrays of [lon,lat].
const captions={siguniang:'Гора Четырёх Сестёр',sanxingdui:'Три Звёздных Кургана',tears:'Святилище Бога Боли',gongga:'Король гор Сычуани',leshan:'Великий Будда'}
const surroundings=[
 ['Цинхай','青海',99.8,33.94],['Ганьсу','甘肃',104.99,33.68],['Шэньси','陕西',107.68,32.99],
 ['Тибетский автономный район (Сицзан)','西藏',97.33,30.36],['Юньнань','云南',99.36,26.8],['Гуйчжоу','贵州',106.04,27.28],['Чунцин','重庆',107.2,29.52]]
const buildings=[]
// Иллюстрации из Юнити хранятся локально для просмотра с диска.
const cardImages={
 jiuzhaigou:[['lake1.jpg','Озеро Пяти Цветов'],['lake2.jpg','Протоки Цзючжайгоу']],
 tears:[['gorge1.webp','Мосты в ущелье'],['gorge2.webp','Путь к монастырю'],['gorge3.webp','Подвесной мост']],
 temple:[['temple3.webp','Зал со ступенями и каплей в резной арке','temple3-288.webp'],
         ['temple2.webp','Капля над чашей на фоне дождя','temple2-288.webp'],
         ['temple1.webp','Ступени к круглому водоёму в глубине храма','temple1-288.webp']],
 emei:[['emei.webp','Золотая вершина Эмэй на рассвете']],
 leshan:[['leshan.jpg','Будда на берегу реки']],
 zigong:[['zigong.webp','Колесо и вышка соляной шахты']]
}
function unityPictures(id){
 const group=cardImages[id]
 if(!group)return ''
 return '<div class="unity-pics" aria-label="Иллюстрации из Юнити">'+group.map(([src,alt,thumb])=>
  '<a href="Арт/Юнити/'+src+'" aria-haspopup="dialog"><img '+(thumb?'width="288" height="288" loading="lazy" decoding="async" fetchpriority="low" ':'')+'src="Арт/Юнити/'+(thumb||src)+'" alt="'+alt+'"></a>').join('')+'</div>'
}
const characters=[]
function routePosition(route,t){
 const v=Math.max(0,Math.min(1,t))*(route.length-1),a=Math.floor(v),b=Math.min(a+1,route.length-1)
 return route[a].map((n,j)=>n+(route[b][j]-n)*(v-a))
}
const neighbors=surroundings.map(([label,cn,lon,lat])=>{
 const el=document.createElement('div');el.className='neighbor';el.innerHTML=label;$('world').append(el);return {el,lon,lat}
})
const sprites=[...buildings,...characters].map(item=>{
 let el=document.createElement('button');el.className='object'
 let i=places.findIndex(p=>p[0]===item.place);el.innerHTML=item.image?'<img src="'+item.image+'">':''
 el.setAttribute('aria-label',item.name||places[i]?.[1]||'');if(i>=0)el.onclick=()=>openPlace(i);$('world').append(el);return {el,item,i}
})
function renderScene(){
 const move=(el,lon,lat)=>{let [a,b]=base([0,0,0,lon,lat]);el.style.left=(a*scale+x)+'px';el.style.top=(b*scale+y)+'px';el.style.zIndex=String(2000+Math.round(b))}
 for(let {el,lon,lat} of neighbors){move(el,lon,lat);let a=parseFloat(el.style.left);el.style.visibility=a<(window.safeLeft||150)?'hidden':'visible'}
 for(let {el,item,i} of sprites){
 let [lon,lat]=item.route?routePosition(item.route,(performance.now()/(item.duration||30000))%1):item.coords||places[i].slice(3,5)
 move(el,lon,lat);el.style.width=Math.min(290,scale*54)+'px';el.hidden=scale<(item.minZoom||1.6)
 }
}
if(characters.some(c=>c.route))requestAnimationFrame(function tick(){renderScene();requestAnimationFrame(tick)})

// Настроение места: цвет заливки, сила тумана, плотность облаков. Числа — черновик для проверки.
const moods={
 tears:      {c:[40,54,70],  a:.34, fog:.65, clouds:1.0},
 jiuzhaigou: {c:[28,122,132],a:.24, fog:.22, clouds:.5},
 huanglong:  {c:[150,110,40],a:.26, fog:.18, clouds:.4},
 gongga:     {c:[150,180,210],a:.24,fog:.42, clouds:.9},
 yading:     {c:[92,84,140], a:.26, fog:.32, clouds:.6},
 emei:       {c:[46,108,80], a:.24, fog:.34, clouds:.7},
 hailuo:     {c:[78,140,180],a:.26, fog:.48, clouds:.8},
 sanxingdui: {c:[96,74,40],  a:.28, fog:.16, clouds:.35},
 zigong:     {c:[122,44,30], a:.28, fog:.2,  clouds:.45},
 qingcheng:  {c:[56,108,70], a:.22, fog:.24, clouds:.55},
 siguniang:  {c:[140,160,184],a:.22,fog:.3,  clouds:.6},
 tagong:     {c:[70,104,150],a:.2,  fog:.26, clouds:.55},
 kangding:   {c:[92,94,104], a:.18, fog:.2,  clouds:.45},
 chengdu:    {c:[118,116,70],a:.16, fog:.1,  clouds:.3},
 leshan:     {c:[122,92,60], a:.2,  fog:.16, clouds:.4},
}
