// Сюжеты исходной карты
const signKinds={chengdu:0,sanxingdui:1,jiuzhaigou:2,huanglong:3,siguniang:4,tagong:5,tears:6,kangding:0,gongga:4,hailuo:2,yading:4,emei:5,leshan:7,zigong:8,qingcheng:5}
// Разрывы между мазками оставляют видимым рельеф. Второй пигмент — лёгкая отмывка.
const brush=[
['#ad3525','M20 2L24 15 38 16 26 23 30 37 19 28 6 36 13 22 2 15 16 15ZM20 9L18 18 9 17 17 21 12 30 20 24 26 29 23 21 31 18 22 18Z','M20 4L20 23 7 35 13 22 3 16 17 16Z'],
['#396e66','M3 9Q14 5 36 8L31 11 30 30 20 36 10 31 9 12ZM11 11L13 29 20 33 28 29 29 10ZM1 13L7 15 8 25 4 22ZM39 12L33 15 32 25 37 21ZM12 14Q20 15 18 22Q13 22 12 14M28 14Q20 15 22 22Q27 22 28 14M19 18L22 26 17 25ZM14 27Q21 29 26 27Q20 33 14 27','M9 10L32 9 29 29 19 35 12 28Z'],
['#277883','M1 25Q9 20 14 10L17 14 23 3 28 13 29 11 39 24 30 19 24 8 17 22 13 15 9 22ZM4 27Q18 24 36 27L16 28ZM9 31Q21 29 32 31L18 33ZM15 36L25 35 20 37Z','M4 24L14 12 17 17 23 6 35 24 24 18 17 25ZM2 28L37 27 20 35Z'],
['#aa6526','M31 2C31 12 9 13 10 26 11 37 30 36 30 23 30 15 18 14 16 23 16 30 25 29 23 22 29 30 13 35 13 23 14 10 35 10 34 24 32 43 4 41 6 25 7 14 25 12 31 2ZM2 23Q3 13 17 7L22 2Q21 9 12 13Z','M31 4Q6 16 9 28Q21 43 33 24L23 34 12 29 16 16Z'],
['#305e59','M0 32Q6 28 9 19L12 16 14 20Q19 12 21 3L24 8 24 11 29 19 31 16Q33 24 40 30L34 28 31 23 29 26Q24 21 22 11L19 17 20 13 14 26 12 21 8 28ZM6 36Q14 32 17 25L20 21Q23 29 30 33L24 32 20 28 16 33ZM3 34L10 31 8 33Z','M1 32L11 17 14 22 22 5 31 31 22 24 17 30ZM24 35L32 19 39 33Z'],
['#883b30','M19 8L20 2 22 8Q28 17 39 11 36 18 22 16L20 15Q10 19 1 12 12 16 19 8ZM7 18Q20 16 34 17L28 20 11 20ZM9 20L12 19 11 30 8 32ZM28 19L31 19 32 31 28 30ZM15 22L25 21 24 29 22 30 22 23 17 24 17 30 15 29ZM5 32Q20 30 34 32L37 34 1 34ZM8 37L15 35 31 36Z','M5 15L20 7 34 16ZM10 18H30V31H10Z'],
['#32636d','M20 1C19 10 8 16 9 23Q10 32 21 31C11 29 13 21 16 16L15 20Q20 11 20 1ZM22 7C22 14 29 19 26 24Q24 29 17 26C21 33 32 29 31 21Q30 17 26 13L27 16ZM4 33Q12 30 20 33Q26 34 36 31Q29 36 20 35Q10 33 4 33ZM12 37Q21 39 28 36Q21 37 12 37Z','M20 5C17 16 9 18 13 26Q19 33 28 25Q30 20 20 5Z'],
['#896036','M17 6Q20 0 23 6Q27 7 23 14L20 17 16 13Q13 7 17 6ZM17 14Q9 15 9 25L3 32Q2 37 19 34L8 32 13 26 13 19ZM23 14Q31 16 31 25L37 32Q37 36 20 35L32 32 27 26 27 19ZM15 19Q15 29 25 20Q20 32 15 19ZM11 30Q15 26 20 28L27 25 30 30 21 29Z','M20 14L11 20 10 29 4 34 35 33 28 26 28 18Z'],
['#994434','M14 5L26 3 27 6 15 7ZM17 7L20 7 9 36 4 37ZM22 6L25 6 36 36 31 35ZM10 16L29 14 30 17 11 18ZM6 26L33 24 34 27 7 28ZM14 18L29 33 26 33 13 21ZM27 17L11 34 12 30 25 17Z','M19 7L24 7 31 35 21 27 10 35Z']
]
let impression=0
function placeSign(id){
 const tone="wash-"+id+"-"+(++impression)
 const [ink,path,wash]=brush[signKinds[id]]
 return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 40 40" style="color:var(--pigment,'+ink+')"><defs><linearGradient id="'+tone+'" x1="0" y1="0" x2=".35" y2="1"><stop stop-color="currentColor"/><stop offset=".44" stop-color="currentColor" stop-opacity=".76"/><stop offset=".7" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity=".62"/></linearGradient></defs><path fill="currentColor" opacity=".33" d="'+wash+'"/><path fill="url(#'+tone+')" fill-rule="evenodd" stroke="var(--silk,#faf2dc)" stroke-width="1.45" stroke-linejoin="round" paint-order="stroke fill" d="'+path+'"/></svg>'
}
if(typeof window==='undefined' && typeof require==='function'){
 const fs=require('fs')
 const names=Object.fromEntries([...fs.readFileSync(__dirname+'/../../places.js','utf8').matchAll(/^\['(\w+)','([^']+)'/gm)].map(m=>m.slice(1)))
 const cells=Object.keys(signKinds).map(id=>{
 fs.writeFileSync(__dirname+'/знак-'+id+'.svg',placeSign(id,'atlas.webp'))
 return '<div>'+placeSign(id,'atlas.webp')+names[id]+'</div>'
 }).join('')
 fs.writeFileSync(__dirname+'/Знаки.html','<!doctype html><meta charset=utf-8><title>Сычуань · Знаки мест</title><style>body{margin:0;background:#f1e8d5;color:#201e1a;font:16px Georgia;text-align:center}section{display:grid;grid-template-columns:repeat(5,1fr);gap:20px 0;padding:24px 0}section+section{--silk:#172228;--pigment:#efe4c9;background:#1c2429;color:#f1e8d5}svg{display:block;width:48px;margin:0 auto 6px;}@media(max-width:750px){section{grid-template-columns:repeat(2,1fr)}}</style><section>'+cells+'</section><section>'+cells+'</section>')
}
