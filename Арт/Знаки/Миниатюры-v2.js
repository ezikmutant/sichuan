// Координаты ячеек в исходном атласе. Общие сюжеты повторяются намеренно.
const signKinds={chengdu:0,sanxingdui:1,jiuzhaigou:2,huanglong:3,siguniang:4,tagong:5,tears:6,kangding:0,gongga:4,hailuo:2,yading:4,emei:5,leshan:7,zigong:8,qingcheng:5}
function placeSign(id,src='Арт/Знаки/atlas.webp'){
 const k=signKinds[id],x=[12,421,829,0,412,837,0,407,828][k],y=[8,8,2,411,408,405,823,811,810][k],s=[400,406,422,403,418,413,420,416,436][k]
 return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="'+[x,y,s,s].join(' ')+'" overflow="hidden"><defs><filter id="cut-'+id+'" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncA type="linear" slope="3.5" intercept="-2.5"/></feComponentTransfer></filter></defs><image filter="url(#cut-'+id+')" href="'+src+'" width="1254" height="1254"/></svg>'
}
if(typeof window==='undefined' && typeof require==='function'){
 const fs=require('fs')
 const names=Object.fromEntries([...fs.readFileSync(__dirname+'/../../places.js','utf8').matchAll(/^\['(\w+)','([^']+)'/gm)].map(m=>m.slice(1)))
 const cells=Object.keys(signKinds).map(id=>{
 fs.writeFileSync(__dirname+'/знак-'+id+'.svg',placeSign(id,'atlas.webp'))
 return '<div>'+placeSign(id,'atlas.webp')+names[id]+'</div>'
 }).join('')
 fs.writeFileSync(__dirname+'/Знаки.html','<!doctype html><meta charset=utf-8><title>Сычуань · Знаки мест</title><style>body{margin:0;background:#f1e8d5;color:#201e1a;font:16px Georgia;text-align:center}section{display:grid;grid-template-columns:repeat(5,1fr);gap:20px 0;padding:24px 0}section+section{background:#1c2429;color:#f1e8d5}svg{display:block;width:48px;margin:0 auto 6px;filter:drop-shadow(0 0 1px ivory)}@media(max-width:750px){section{grid-template-columns:repeat(2,1fr)}}</style><section>'+cells+'</section><section>'+cells+'</section>')
}
