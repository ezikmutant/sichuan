// node tools/build.cjs — собрать первый экран из исходников. На Pages не требуется Node.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib')
const sharp=require('sharp')
process.chdir(path.join(__dirname,'..'))
const read=file=>fs.readFileSync(file,'utf8')
function write(file,value){
 if(process.argv.includes('--check')){
  if(!fs.existsSync(file)||!fs.readFileSync(file).equals(Buffer.from(value)))throw Error('Пересоберите '+file)
 }else fs.writeFileSync(file,value)
}
const css=['ui-kit.css','Арт/ink.css','Арт/фильм/film.css','search.css','Арт/dreams.css','Арт/mobile.css']
const scripts=['places.js','terrain.js','Арт/objects.js','Арт/mountain.js','book.js','Арт/Знаки/знаки.js',
 'Арт/visions.js','search-terms.js','search.js','Арт/people.js','Арт/dream-data.js','Арт/dream-map.js',
 'Арт/dreams.js','Арт/reader.js','Арт/mobile.js','Арт/фильм/film.js','start.js']
function stylesheet(file){
 // В сборке относительные ссылки считаются от index.html.
 return read(file).replace(/url\((['"]?)([^)'"]+)\1\)/g,(url,q,src)=>
  /^(?:data:|#|\/|https?:)/.test(src)?url:'url("'+path.posix.join(path.posix.dirname(file),src)+'")')
}
async function preview(file,width){
 const data=await sharp(file).resize(width).webp({quality:72}).toBuffer()
 return 'data:image/webp;base64,'+data.toString('base64')
}
// Одна полоса в первом пакете вместо отдельных заставок. Режем те же
// половины свитков, что и в visions.js. Промежуточных файлов на диске нет.
async function panoramaStrip(){
 const catalog=read('Арт/visions.js').match(/const scenes=(\{[^}]+\})/)[1]
 const scenes=require('node:vm').runInNewContext('('+catalog+')')
 const width=128,height=64,rows=[]
 const special={chengdu:'Река',zigong:'Шахты',huanglong:'Хребет'}
 for(const [id,[file,half,,single]] of Object.entries(scenes)){
  const art=sharp('Арт/'+(special[id]||'слои/'+file)+'.webp')
  const meta=await art.metadata(),h=Math.floor(meta.height/(single||special[id]?1:2))
  const row=await art.extract({left:0,top:half*h+3,width:meta.width,height:h-6})
   .resize(width,height,{fit:'fill'}).removeAlpha().raw().toBuffer()
  rows.push(row)
 }
 const data=await sharp(Buffer.concat(rows),{raw:{width,height:height*rows.length,channels:3}})
  .webp({quality:33,effort:6}).toBuffer()
 return 'data:image/webp;base64,'+data.toString('base64')
}
async function build(){
 const full=Buffer.from(read('terrain-data.js').split('"')[1],'base64')
 if(full.length!==1152**2)throw Error('Изменился формат рельефа')
 const sample=Buffer.alloc(192**2)
 for(let y=0;y<192;y++)for(let x=0;x<192;x++)sample[y*192+x]=full[y*6*1152+x*6]
 const small={panorama:await panoramaStrip(),map:await preview('Арт/карта-2026-12-09.webp',576),
  dream:await preview('Арт/dreamInk.webp',380),heights:sample.toString('base64')}
 const treetext=read('Арт/trees-inline.js').match(/data:image\/png;base64,([^"]+)/)[1]
 write('Арт/pines.webp',await sharp(Buffer.from(treetext,'base64')).webp({quality:92,alphaQuality:96}).toBuffer())
 const prelude='// Собрано автоматически. Исходники и порядок подключения в tools/build.cjs.\n'+
  'const atlasPreview='+JSON.stringify(small)+'\n'+
  'document.head.appendChild(document.createElement("style")).textContent='+JSON.stringify(css.map(stylesheet).join('\n'))+'\n'
 const content=prelude+scripts.map(file=>'\n;\n// '+file+'\n'+read(file)).join('')
 new (require('node:vm').Script)(content)
 const id=require('node:crypto').createHash('sha256').update(content).digest('hex').slice(0,12)
 const html=read('index.html').replace(/atlas\.js\?v=[\w-]+/g,'atlas.js?v='+id)
 if(!html.includes('atlas.js?v='+id))throw Error('Проверьте ссылку на сборку')
 write('atlas.js',content);write('index.html',html)
 console.log('atlas.js',id,'bytes',Buffer.byteLength(content),'gzip',zlib.gzipSync(content).length)
}
build().catch(e=>{console.error(e);process.exitCode=1})
