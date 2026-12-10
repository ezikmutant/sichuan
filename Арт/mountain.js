// Orthographic orbit. World X east, Y north, Z elevation. Geographic and DOM layers use the same camera.
let azimuth=0,world3D=null
const elevation=(u,v)=>heightAt(u,v)*.00057
const planeProject=project
const paint2D=paintTerrain,project2D=project
let rescuing=false
function fallbackFlat(){
 if(!world3D||rescuing)return
 rescuing=true
 world3D=null;const el=$('globe');el.hidden=true
 $('land').style.display='';document.documentElement.classList.add('flat')
 paintTerrain=paint2D;project=project2D;previousTilt=-1;azimuth=0
 if(typeof draw==='function')draw()
 rescuing=false
}
function setup(){
 const el=$('globe'),T=window.THREE
 if(!T||!el.getContext('webgl2',{alpha:true,antialias:true}))return
 const renderer=new T.WebGLRenderer({canvas:el,alpha:true,antialias:true})
 // Если шейдер не собрался или контекст потерян — не чёрный экран, а плоская карта.
 renderer.debug.onShaderError=()=>{console.warn('terrain shader failed');fallbackFlat()}
 el.addEventListener('webglcontextlost',e=>{e.preventDefault();fallbackFlat()})
 art.addEventListener('error',()=>fallbackFlat())
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,8)
 // За пределами географической основы высота плавно сходит к листу.
 const EXT=3
 const bounded=x=>Math.max(0,Math.min(1,x))
 const mesh=new T.PlaneGeometry(EXT,EXT,660,660),pos=mesh.attributes.position
 for(let i=0;i<pos.count;i++){
  const u=pos.getX(i)/EXT+.5,v=.5-pos.getY(i)/EXT
  const cu=(u-.5)*EXT+.5,cv=(v-.5)*EXT+.5
  const outside=Math.hypot(cu-bounded(cu),cv-bounded(cv))
  const f=bounded(outside/.075)
  pos.setZ(i,elevation(bounded(cu),bounded(cv))*(1-f*f*(3-2*f)))
 }
 mesh.computeVertexNormals()
 const tex=new T.Texture(art);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
 tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;tex.repeat.set(EXT,EXT);tex.offset.set(-(EXT-1)/2,-(EXT-1)/2)
 if(art.complete)tex.needsUpdate=true
 const uniforms={uFlow:{value:0},uEdge:{value:new T.Color(0xfbf2df)},uTint:{value:new T.Color(1,1,1)}}
 // Бесшовное зерно для рваного края туши, неподвижное относительно листа.
 const fibers=new Uint8Array(256*256)
 let seed=6841
 for(let i=0;i<fibers.length;i++)fibers[i]=(seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>24
 const paperNoise=new T.DataTexture(fibers,256,256,T.RedFormat)
 paperNoise.wrapS=paperNoise.wrapT=T.RepeatWrapping
 paperNoise.minFilter=paperNoise.magFilter=T.LinearFilter;paperNoise.needsUpdate=true
 uniforms.uFibers={value:paperNoise}
 const colors=['uInk','uRock','uWash','uPaper','uAccent','uRiver']
 const styles={
  "base": ["#192528", "#576866", "#afbeb0", "#fcf6e8", "#9f3628", "#487773", 0.17],
  "tears": ["#0e111a", "#273248", "#687887", "#c4ccd0", "#922e23", "#3f5765", 0.47],
  "jiuzhaigou": ["#173032", "#23766f", "#a3d8c4", "#fff7db", "#c68233", "#2faaa3", 0.14],
  "emei": ["#1e2c29", "#49634e", "#a3b18a", "#fff1c8", "#c79945", "#5d8979", 0.38],
  "chengdu": ["#302832", "#805550", "#c2a59c", "#f9f3ea", "#b13c2a", "#759e99", 0.15],
  "kangding": ["#1b2634", "#415875", "#9baebb", "#f5f3ed", "#ad6858", "#477f88", 0.19],
  "sanxingdui": ["#202c2b", "#536c60", "#abc1ad", "#f5f1e9", "#976a48", "#537c72", 0.29],
  "huanglong": ["#163836", "#357468", "#a0d2b7", "#f8f6e8", "#bb8550", "#39a9a1", 0.13],
  "siguniang": ["#1e2b3c", "#516687", "#a6bbc9", "#f8fafb", "#8b93af", "#6294ac", 0.21],
  "gongga": ["#192437", "#384b69", "#91a8bd", "#f1f5fa", "#8c98ab", "#547693", 0.31],
  "tagong": ["#28293b", "#505e7b", "#a4b4a1", "#f8f5ed", "#aa4838", "#708999", 0.16],
  "yading": ["#152b3b", "#385b78", "#97bfbe", "#f3f9f6", "#6a9c92", "#319b97", 0.15],
  "hailuo": ["#21323a", "#496975", "#a0c3ca", "#f3f8f6", "#7aa7b0", "#579fa7", 0.32],
  "leshan": ["#193236", "#306971", "#a0cdc0", "#faf5f1", "#c47860", "#64afa6", 0.21],
  "zigong": ["#272633", "#626979", "#b9c3c6", "#f6efeb", "#a44638", "#9d302e", 0.24],
  "qingcheng": ["#2b3949", "#5289a1", "#add8d6", "#fff4f3", "#ce7977", "#529cae", 0.19],
  "emeiPanorama": ["#382627", "#895045", "#d4a08c", "#fff2e9", "#d95232", "#98685f", 0.25]
}
 colors.forEach((key,i)=>uniforms[key]={value:new T.Color(styles.base[i])})
 uniforms.uDark={value:0};uniforms.uWarm={value:0};uniforms.uHaze={value:styles.base[6]}
 let raf=0
 function grade(id){
  if(document.body.dataset.layout!=='moon'&&!['tears','jiuzhaigou','emei'].includes(id))id=null
  const target=id==="emei"&&document.body.dataset.layout==="moon"?styles.emeiPanorama:styles[id]||styles.base,src=colors.map(k=>uniforms[k].value.clone()),dst=target.slice(0,6).map(c=>new T.Color(c))
  const fog=uniforms.uHaze.value,warm=uniforms.uWarm.value,amount=id==='jiuzhaigou'?.65:id==='emei'?.39:id&&id!=='tears'?.32:0
  const start=performance.now();cancelAnimationFrame(raf)
  function step(now){
   let f=Math.min(1,Math.max(0,(now-start)/700));f=f*f*(3-2*f)
   colors.forEach((k,i)=>uniforms[k].value.copy(src[i]).lerp(dst[i],f))
   uniforms.uHaze.value=fog+(target[6]-fog)*f;uniforms.uWarm.value=warm+(amount-warm)*f
   if(world3D)render()
   if(f<1)raf=requestAnimationFrame(step)
  }
  raf=requestAnimationFrame(step)
 }
 const mat=new T.MeshStandardMaterial({map:tex,roughness:1,side:T.DoubleSide,transparent:true})
 mat.onBeforeCompile=shader=>{Object.assign(shader.uniforms,uniforms)
  shader.vertexShader='varying float vHeight;varying vec2 vGeoUv;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vHeight=position.z;vGeoUv=uv;')
  shader.fragmentShader='varying float vHeight;varying vec2 vGeoUv;uniform float uFlow,uDark,uWarm,uHaze;uniform vec3 uInk,uRock,uWash,uPaper,uAccent,uRiver;\n'+shader.fragmentShader
  shader.uniforms.uTint=uniforms.uTint
  shader.fragmentShader='uniform sampler2D uFibers;uniform vec3 uEdge;uniform vec3 uTint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
  vec2 edge=min(vGeoUv,1.-vGeoUv);
  float mask=smoothstep(.0,.20,edge.x)*smoothstep(.0,.24,edge.y);
  // Value from albedo plus restrained, dynamic lighting. No baked sun.
  float luminosity = dot(diffuseColor.rgb,vec3(.24,.66,.10));
  float lit = dot(outgoingLight,vec3(.24,.66,.10));
  float value = clamp(.68*luminosity+.32*lit+.055,0.,1.);
  vec3 tone = mix(uInk,uRock,smoothstep(.02,.30,value));
  tone = mix(tone,uWash,smoothstep(.27,.56,value));
  tone = mix(tone,uPaper,smoothstep(.51,.89,value));
  float waterInk=smoothstep(.038,.148,diffuseColor.g-diffuseColor.r);
  float wave=sin(vGeoUv.y*1160.+vGeoUv.x*390.+uFlow*3.4+sin(vGeoUv.x*240.)*2.);
  float glint=pow(max(0.,wave),5.);
  tone=mix(tone,mix(uRiver,uPaper,.46*glint),waterInk*.88);
  float autumn=smoothstep(.40,.59,value)*(1.-smoothstep(.59,.78,value));
  float pool=sin(vMapUv.x*94.+sin(vMapUv.y*137.))*sin(vMapUv.y*57.+vMapUv.x*22.);
  tone=mix(tone,uAccent,autumn*smoothstep(.32,.93,pool)*uWarm);
  float low=1.-smoothstep(.011,.081,vHeight);
  float veil=low*(.69+.27*sin(vMapUv.y*109.+3.*pool+sin(vMapUv.x*23.)));
  tone=mix(tone,uPaper,veil*uHaze*(1.-waterInk));
  outgoingLight=mix(tone,vec3(.009,.015,.022)+tone*vec3(.146,.194,.245),uDark);
  vec2 q=vMapUv;
  vec2 border=min(q,1.-q);
  float nearEdge=min(border.x,border.y);
  if(nearEdge<.13+uDark*.045){
    vec2 p=q*vec2(.058,.112);
    float cloud=.52*texture2D(uFibers,p).r+.30*texture2D(uFibers,p*2.7).r+.18*texture2D(uFibers,p*7.9).r;
    float fiber=texture2D(uFibers,q*6.31).r-.5;
    float wash=smoothstep(.001,.054+cloud*.072,nearEdge);
    // В сумерках края листа продолжают светлые долины, без тёмной рамки.
    float softEdge=nearEdge+.057*(cloud-.5);
    wash=mix(wash,smoothstep(-.032,.145,softEdge),uDark);
    vec3 sheet=mix(uPaper,vec3(.126,.157,.181),uDark);
    float grain=(cloud-.5)*.11+fiber*.028;
    vec3 haze=mix(sheet,mix(uWash,vec3(.071,.102,.127),uDark),.28*smoothstep(.36,.88,cloud));
    outgoingLight=mix(haze*(1.+grain),outgoingLight,wash);
  }
  diffuseColor.a *= mask;
  #include <opaque_fragment>`)}
 const mountain=new T.Mesh(mesh,mat)
 // Драматичный свет: низкое тёплое солнце и холодная заливка дают объём.
 const amb=new T.AmbientLight(0xb9c9d6,.85)
 const sun=new T.DirectionalLight(0xfff0d6,2.35);sun.position.set(-.75,.35,.95)
 const fill=new T.DirectionalLight(0xa9c4e0,.45);fill.position.set(.6,.55,-.4)
 scene.add(mountain,amb,sun,fill)
 const vec=new T.Vector3(),look=new T.Vector3(0,0,.033)
 const valley=addValley(T,scene,mesh,uniforms,render)
 let lastSize=''
 function render(){
  if(typeof size!=='function'||typeof origin!=='function')return
  const W=w(),H=h(),D=size()*scale,[ox,oy]=origin(),cx=x+(ox+size()/2)*scale,cy=y+(oy+size()/2)*scale
  const hash=W+'x'+H
  if(hash!==lastSize){renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio));renderer.setSize(W,H,false);lastSize=hash}
  const a=tilt*Math.PI/180,r=azimuth*Math.PI/180
  camera.position.set(2*Math.sin(a)*Math.sin(r),-2*Math.sin(a)*Math.cos(r),.033+2*Math.cos(a))
  camera.up.set(-Math.cos(a)*Math.sin(r),Math.cos(a)*Math.cos(r),Math.sin(a))
  camera.lookAt(look);camera.left=-cx/D;camera.right=(W-cx)/D;camera.top=cy/D;camera.bottom=(cy-H)/D
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
  valley(a,camera)
  uniforms.uFlow.lastDraw=performance.now()
  renderer.render(scene,camera)
 }
 function screen(u,v,z=elevation(u,v)){
  vec.set(u-.5,.5-v,z).project(camera)
  return [(1+vec.x)*w()/2,(1-vec.y)*h()/2]
 }
 world3D={render,screen,grade,detailHit:valley.hit,hollows:valley.hollows,setNight(on){uniforms.uDark.value=on?1:0;
  uniforms.uEdge.value.setHex(on?0x0e0c0a:0xfbf2df)
  uniforms.uTint.value.setRGB(...(on?[.30,.32,.37]:[1,1,1]))
  amb.intensity=on?.5:.85;amb.color.setHex(on?0x2b3a4a:0xb9c9d6)
  sun.intensity=on?1.5:2.35;sun.color.setHex(on?0x9fb4cc:0xfff0d6)
  fill.intensity=on?.35:.45
  render()}}
 const show=()=>{$('land').style.display='none';el.hidden=false;requestAnimationFrame(()=>{if(typeof size==='function'&&typeof draw==='function')render()})}
 art.addEventListener('load',()=>{tex.needsUpdate=true;show()})
 if(art.complete&&art.naturalWidth)show()   // если фактура ещё не пришла, оставляем бумагу, а не чёрный кусок
 previousTilt=tilt
}
try{setup()}catch(error){console.warn(error);world3D=null}
if(world3D){
 art.onload=()=>{}
 project=(u,v,t=tilt)=>{
  const a=t*Math.PI/180,r=azimuth*Math.PI/180,dx=u-.5,dy=v-.5
  return [.5+dx*Math.cos(r)-dy*Math.sin(r),.5+(dx*Math.sin(r)+dy*Math.cos(r))*Math.cos(a)-Math.sin(a)*(elevation(u,v)-.033)]
 }
 paintTerrain=()=>{world3D.render();previousTilt=tilt}
}else{document.documentElement.classList.add('flat')}
