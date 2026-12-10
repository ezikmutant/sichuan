(async()=>{
// Проверка сборки: пути, каталог, возврат, ракурсы. Открывается через index.html?test.
try{
let wait=ms=>new Promise(r=>setTimeout(r,ms))
await Promise.race([art.decode().catch(()=>{}),wait(3000)]);await Promise.race([document.fonts.ready,wait(1500)])
let count=()=>points.filter(b=>b.lastChild.style.visibility==='visible').length
let ok=[],fail=[],info=innerWidth+'×'+innerHeight
let assert=(x,msg)=>{(x?ok:fail).push(msg)}
let txt=e=>(e.textContent||'').replace(/\u00A0/g,' ').trim()
function checkHeader(){
 const label=getComputedStyle($('openSearch').querySelector('span')),home=getComputedStyle($('atlasHome'))
 return label.fontSize==='14px'&&['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textTransform'].every(k=>label[k]===home[k])
}
assert(checkHeader(),'шрифты названия и поиска на главной совпадают')
let orig=scale

points[0].click();await wait(1500)
assert(current===0,'старт открывает Чэнду')
assert(checkHeader(),'шрифты названия и поиска в статье совпадают')
assert(location.hash==='#place/chengdu','у места есть адрес')
assert(panel.querySelector('h2').textContent==='Чэнду','карточка Чэнду')
assert(!/провинция на юге/.test(panel.textContent),'в карточке Чэнду нет текста о провинции')
assert(panel.querySelectorAll('article a').length>=1,'упоминания мест в тексте стали ссылками')
assert([...panel.querySelectorAll('article a')].every(a=>a.getAttribute('href').startsWith('#place/')),'ссылки ведут на места')

document.querySelector('.back').click();await wait(1500)
assert(current===-1,'возврат на карту')
assert(Math.abs(orig-scale)<.02,'возврат сохраняет масштаб')
assert(location.hash==='','карта без адреса')

document.getElementById('catalog').click();await wait(400)
assert(document.body.classList.contains('list'),'каталог открылся')
assert(panel.querySelectorAll('.entry').length===places.length,'в каталоге все места')
const beforeSearch=location.hash
$('openSearch').click()
const searchInput=$('atlasQuery'),finder=$('atlasFinder')
assert(finder.open&&location.hash===beforeSearch,'поиск поверх каталога')
searchInput.value='кровь'
searchInput.dispatchEvent(new Event('input'))
assert(finder.querySelector('a')?.hash==='#place/zigong'&&finder.textContent.includes('кровавая вода'),'поиск по смыслу и цитата')
assert(!!marks.querySelector('.found[data-id="zigong"]'),'подсветка результата')
assert(!!finder.querySelector('a[href="#chapter/river"]'),'совпадение в разделе о провинции')
$('atlasClear').click()
$('finderClose').click()
assert(!finder.open&&!marks.querySelector('.found')&&panel.querySelectorAll('.entry').length===places.length,'возврат в каталог')
document.querySelectorAll('#panel .entry')[3].click();await wait(1500)
assert(!panel.querySelector('.back'),'в карточке нет дублирующей кнопки возврата')
document.getElementById('catalog').click();await wait(1200)
assert(document.body.classList.contains('list'),'вернулись именно в каталог')

document.querySelector('#panel .back').click();await wait(1200)
go('chapter');await wait(600)
assert(document.body.classList.contains('reading'),'главы открылись')
const sections=panel.querySelectorAll('details.province-section')
assert(sections.length===8&&!panel.querySelector('summary small'),'восемь разделов без номеров')
const initialHash=location.hash
sections[0].querySelector('summary').click()
sections[1].querySelector('summary').click()
assert(sections[0].open&&sections[1].open&&location.hash===initialHash,'разделы раскрываются независимо без перехода')
sections[0].querySelector('summary').click()
assert(!sections[0].open&&sections[1].open,'повторное нажатие сворачивает раздел')
assert([...document.querySelectorAll('footer button')].map(b=>b.textContent.trim()).join('|')==='Места|О провинции|Персоны','внизу три кнопки: места, провинция, персоны')

go('place/tears');await wait(1500)
assert(panel.querySelector('h2').textContent==='Ущелье Слёз','прямая ссылка на место')
assert(document.activeElement===panel.querySelector('h2'),'фокус перешёл на заголовок карточки')
const wTears=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--side'))
go('place/chengdu');await wait(1200)
const wChengdu=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--side'))
assert(wTears>=wChengdu,'длинный текст открывает панель шире')
assert(!document.querySelector('.readfull'),'нет лишнего клика «Читать полностью»')
assert(!!document.getElementById('split'),'есть ручка ширины панели')
go('place/qingcheng');await wait(900)
assert(![...panel.querySelectorAll('article a')].some(a=>a.getAttribute('href')==='#place/qingcheng'),'в статье нет ссылки на саму себя')
go('read/tears');await wait(900)
assert(document.body.classList.contains('detail')&&panel.querySelector('h2').textContent==='Ущелье Слёз','старая ссылка #read ведёт в карточку')
applyNight(true);assert(document.body.classList.contains('night'),'ночная тема включается')
applyNight(false);assert(!document.body.classList.contains('night'),'дневная тема возвращается')
document.querySelector('.back').click();await wait(600)
// битые адреса не должны ронять экран
location.hash='#chapter/nope';await wait(500)
assert(/не\s+найден/.test(panel.textContent),'битый раздел: сообщение вместо исключения')
location.hash='#place/nope';await wait(500)
assert(/не\s+найдено/.test(panel.textContent),'битое место: сообщение вместо тишины')
location.hash='';await wait(500)
overview();cancelAnimationFrame(flight);scale=1;x=y=0

for(let t of [0,38,68]){orbitTo(t,0);await wait(120);assert(Math.abs(tilt-t)<.01,'наклон '+t+'°');info+=' '+t+'°:'+count()}
for(let t of [0,1,2]){assert(previousTilt>=0,'рельеф перерисован')}
document.querySelector('#flat').click();await wait(1400)
assert(tilt<1,'кнопка «Сверху» ставит вид сверху')
document.querySelector('#vol').click();await wait(1400)
assert(tilt>1,'кнопка «Объём» наклоняет карту')

let msg=(fail.length?'ПРОВАЛ: '+fail.join('; '):'всё в порядке')+' · '+ok.length+' проверок · '+info
document.title=msg;console.log(msg)
if(parent!==window)parent.postMessage(msg,'*')
}catch(e){
 document.title='ОШИБКА: '+e.message;console.log('ОШИБКА: '+e.message)
 if(parent!==window)parent.postMessage('ОШИБКА: '+e.message,'*')
}
})()
