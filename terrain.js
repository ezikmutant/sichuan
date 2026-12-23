// Orthographic terrain. Each sample has an elevation. Draw north to south so near slopes occlude far slopes.
// Веб-атлас сразу работает с уменьшенным листом. В старых автономных пробах загружается полный.
const progressive=typeof atlasPreview!=='undefined'
function unpackHeights(data){
 const raw=atob(data),result=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)result[i]=raw.charCodeAt(i)
 return result
}
let bytes=unpackHeights(progressive?atlasPreview.heights:elevations),grid=Math.sqrt(bytes.length)
const N=progressive?576:1152
let tilt=29,previousTilt=-1,texture=null
const surface=document.getElementById('surface'),ctx=surface.getContext('2d')
let art=new Image()
surface.width=surface.height=N
function heightAt(u,v){return bytes[Math.max(0,Math.min(grid-1,Math.round(v*grid)))*grid+Math.max(0,Math.min(grid-1,Math.round(u*grid)))]||0}
function project(u,v,t=tilt){const a=t*Math.PI/180;return [u,.5+(v-.5)*Math.cos(a)+(62-heightAt(u,v))*.00075*Math.sin(a)]}
const frame=ctx.createImageData(N,N),out=new Uint32Array(frame.data.buffer),prev=new Int32Array(N)
function paintTerrain(){
 if(!texture||previousTilt===tilt)return
 previousTilt=tilt
 const rad=tilt*Math.PI/180,c=Math.cos(rad),k=.00075*Math.sin(rad)*N
 out.fill(0);prev.fill(-1)
 for(let row=0;row<N;row++){
  const y0=N*.5+(row-N*.5)*c+62*k,offset=Math.floor(row*grid/N)*grid
  for(let col=0;col<N;col++){
   let i=row*N+col,py=(y0-bytes[offset+Math.floor(col*grid/N)]*k+.5)|0,old=prev[col]
   prev[col]=py
   if(py<0||py>=N)continue
   let color=texture[i]
   if(row&&old>=0&&old<py-1)for(let y=old+1;y<py;y++)out[y*N+col]=color
   out[py*N+col]=color
  }
 }
 ctx.putImageData(frame,0,0)
 surface.style.opacity=tilt===0?'0':'1'
}
function paintSheet(img){
 ctx.drawImage(img,0,0,N,N)
 texture=new Uint32Array(ctx.getImageData(0,0,N,N).data.buffer)
 previousTilt=-1;paintTerrain()
}
art.onload=()=>paintSheet(art)
art.src=progressive?atlasPreview.map:painting
if(progressive){
 document.documentElement.classList.add('flat')
 $('land').style.backgroundImage='url("'+art.src+'")'
}
