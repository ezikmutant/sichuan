// Карта/Арт. A stand of trees is decorative. All roots sit on the actual triangulated terrain.
function addValley(T,scene,mesh,uniforms,render){
 const positions=mesh.attributes.position,steps=mesh.parameters.widthSegments
 function ground(u,v){
  u=(u-.5)/mesh.parameters.width+.5;v=(v-.5)/mesh.parameters.height+.5
  const i=Math.floor(u*steps),j=Math.floor(v*steps),a=u*steps-i,b=v*steps-j,k=j*(steps+1)+i
  const z=n=>positions.getZ(k+n)
  return a+b<=1?z(0)*(1-a-b)+z(1)*a+z(steps+1)*b:z(steps+2)*(a+b-1)+z(1)*(1-b)+z(steps+1)*(1-a)
 }
 let seed=8736
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const xy=(lon,lat)=>[(128+lon*256/360-197)/9,(128*(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)-101)/9]
 const centers=[[103.62,33.05],[104.16,32.73],[103.25,32.56],[102.53,32.15],[104.62,32.27],[105.83,32.31],[106.65,32.46],[107.47,31.86],[103.29,31.49],[102.7,30.86],[103.16,30.67],[102.61,30.09],[102.52,29.52],[102.97,29.51],[103.25,29.21],[103.1,28.76],[102.94,28.18],[102.33,27.52],[101.75,27.63],[101.71,28.67],[100.44,28.32],[100.1,29.14],[99.51,30.58],[99.08,30.92],[100.69,30.47],[101.97,30.43],[104.98,28.26],[105.62,28.51],[106.8,31.37],[104.2,31.7]]
 const roots=[],corners=[],uv=[],indices=[],anchors=places.map(p=>xy(p[3],p[4]))
 for(const pair of centers){
  const [u,v]=xy(...pair)
  for(let n=0;n<12;n++){
   const a=u+(rand()-.5)*.045,b=v+(rand()-.5)*.03,z=ground(a,b)
   if(z<.009||z>.077||anchors.some(([x,y])=>Math.hypot(x-a,y-b)<.016)||Math.abs(ground(a+.001,b)-z)>.0055)continue
   const frame=Math.floor(rand()*4),s=.014+rand()**2*.024,flip=rand()<.5?-1:1,idx=roots.length/3
   for(const [x,y] of [[0,0],[1,0],[1,1],[0,1]]){
    roots.push(a-.5,.5-b,z+.00055);corners.push((x-[.63,.43,.48,.11][frame])*s*flip,(y-.083)*s)
    uv.push((frame%2+x*.986+.007)/2,(Math.floor(frame/2)+y*.986+.007)/2)
   }
   indices.push(idx,idx+1,idx+2,idx,idx+2,idx+3)
  }
 }
 const geo=new T.BufferGeometry()
 for(const [name,arr,size] of [['position',roots,3],['corner',corners,2],['uv',uv,2]])geo.setAttribute(name,new T.Float32BufferAttribute(arr,size))
 geo.setIndex(indices)
 const wood=new T.TextureLoader().load(pineSheet,()=>{if(world3D)render()})
 const angle={value:0},clock=uniforms.uFlow
 const trees=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{wood:{value:wood},angle,dark:uniforms.uDark,clock},
 vertexShader:`attribute vec2 corner;varying vec2 tile;uniform float angle,clock;
 void main(){tile=uv;vec4 p=modelViewMatrix*vec4(position,1.);p.xy+=corner*vec2(1.,.72+.28*angle);p.x+=corner.y*sin(clock*1.3+position.x*55.+position.y*17.)*.16;p.z+=max(0.,corner.y)*.45;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec2 tile;uniform sampler2D wood;uniform float dark,angle;
 void main(){vec4 c=texture2D(wood,tile);if(c.a<.05)discard;gl_FragColor=vec4(mix(c.rgb*vec3(.76,.84,.83),vec3(.036,.054,.072),dark),c.a*(.46+.53*angle));}`}))
 trees.renderOrder=1;trees.frustumCulled=false;trees.material.forceSinglePass=true;scene.add(trees)
 // Two horizontal veils. The terrain depth buffer naturally cuts gaps around summits.
 const field=new Uint8Array(256*256);for(let n=0;n<field.length;n++)field[n]=rand()*256
 const grain=new T.DataTexture(field,256,256,T.RedFormat)
 grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.minFilter=grain.magFilter=T.LinearFilter;grain.needsUpdate=true
 const veils=[]
 for(const [z,speed] of [[.038,1],[.084,-.57]]){
  const mist=new T.Mesh(new T.PlaneGeometry(2.6,2.6),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{grain:{value:grain},clock,angle,speed:{value:speed},dark:uniforms.uDark,haze:uniforms.uHaze,paper:uniforms.uPaper},
   vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 st;uniform sampler2D grain;uniform float clock,speed,dark,haze,angle;uniform vec3 paper;
   float n(vec2 p){return texture2D(grain,p/256.).r;}
   void main(){
    vec2 p=st*vec2(12.,64.)+vec2(speed*clock*.22,speed*7.);
    p.y*=1.-.39*dark;
    p.y+=n(p*.61)*1.3;
    float f=.52*n(p)+.27*n(p*2.15+11.)+.145*n(p*4.52)+.065*n(p*11.);
    vec2 q=(st-.5)*vec2(1.,.88);
    float mask=1.-smoothstep(.26,.62,length(q));
    float a=mask*smoothstep(.39,.75,f)*(.46+haze*.44)*(.76+.24*angle);
    a*=mix(1.,.51+.16*smoothstep(.09,.26,length(q)),dark);
    gl_FragColor=vec4(mix(pow(paper,vec3(.4545)),vec3(.69,.75,.81),dark),a);
   }`}))
  veils.push(mist);mist.position.z=z;mist.renderOrder=z<.04?2:3;scene.add(mist)
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let handle=0,last=0
 function tick(now){
  if(!world3D||document.hidden||reduced.matches||parent!==window){handle=0;return}
  if(now-last>39){last=now;clock.value=now*.001;if(now-(clock.lastDraw||0)>24)render()}
  handle=requestAnimationFrame(tick)
 }
 function resume(){if(!handle&&parent===window&&!document.hidden&&!reduced.matches)handle=requestAnimationFrame(tick)}
 document.addEventListener('visibilitychange',resume);reduced.addEventListener('change',resume)
 return a=>{
  angle.value=Math.sin(a)
  // Ночная дымка скользит над краем сетки, не обрезаясь по высоте гор.
  for(const mist of veils)mist.material.depthTest=uniforms.uDark.value===0
  resume()
 }
}
