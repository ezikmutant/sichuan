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
 const trees=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:true,uniforms:{...uniforms,wood:{value:wood},angle,dark:uniforms.uDark,clock},
 vertexShader:`${tagongWindGLSL}
 uniform vec3 uSite;uniform float uWeather,uReach;attribute vec2 corner;varying vec2 tile;varying float branchSeed;uniform float angle,clock;
 void main(){tile=uv;branchSeed=fract(sin(dot(position.xy,vec2(67.3,273.9)))*1731.53);vec4 p=modelViewMatrix*vec4(position,1.);p.xy+=corner*vec2(1.,.72+.28*angle);p.x+=corner.y*sin(clock*1.3+position.x*55.+position.y*17.)*.16;if(uWeather==8.){
  vec2 offset=position.xy+.5-uSite.xy;
  float bend=uReach*gustAt(offset)*(1.-smoothstep(.019,.076,length(offset)))*max(0.,corner.y);
  p.xyz+=(viewMatrix*vec4(.49,.22,-.13,0.)).xyz*bend;
 }p.z+=max(0.,corner.y)*.45;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec2 tile;varying float branchSeed;uniform sampler2D wood;uniform float dark,angle,clock;
 void main(){
  vec4 c=texture2D(wood,tile);
  vec2 frame=floor(tile*2.);
  vec2 anchor=frame.x<.5?vec2(.445,mix(.636,.627,frame.y)):vec2(.435,mix(.608,.612,frame.y));
  vec2 q=(fract(tile*2.)-anchor)/vec2(.026,.043);
  q.x-=.21*q.y;
  float fire=step(.93,branchSeed)*smoothstep(.48,.91,dark)*exp(-dot(q,q))
    *(.81+.19*sin(clock*.81+branchSeed*95.));
  if(c.a<.18&&fire<.03)discard;
  vec3 tone=mix(c.rgb*vec3(.76,.84,.83),vec3(.036,.054,.072),dark);
  gl_FragColor=vec4(mix(tone,vec3(.68,.77,.71),fire),max(c.a*(.46+.53*angle),fire));
 }`}))
 trees.renderOrder=1;trees.frustumCulled=false;trees.material.forceSinglePass=true;scene.add(trees)
 // Тихие находки. Корни в сетке рельефа, верх рисунка уходит в дымку.
 // Кадр атласа, долгота, широта, размер, разворот. Сначала лист 3 × 4, затем три фигуры восточных долин.
 const secrets=[
  [0,100.31,31.10,.034,1],   // лиса
  [1,106.17,32.39,.050,1],   // дракон
  [3,99.33,29.32,.037,-1],  // бычья голова
  [4,99.36,32.18,.034,1],    // белая тень
  [5,103.13,27.58,.036,1],   // голодный дух
  [6,101.79,27.72,.033,-1],  // душа у ледника
  [7,105.26,27.74,.035,1],   // старик с посохом
  [8,100.53,33.05,.042,1],   // конеголовый
  [9,106.40,29.44,.038,-1],  // страж с фонарём
  [10,101.79,32.87,.033,1],   // согбенная тень
  [11,106.86,31.57,.041,1],   // белый страж
  [12,106.68,30.10,.030,1],   // чиновник загробной управы
  [13,107.195,32.29,.024,-1],  // бумажная лошадь
  [14,105.325,28.37,.029,1]    // невеста под покрывалом
 ]
 const sprites=new T.BufferGeometry(),pins=[],offsets=[],tiles=[],faces=[],hollows=[]
 secrets.forEach(([frame,lon,lat,width,flip],i)=>{
  const [u,v]=xy(lon,lat),z=ground(u,v)
  width*=1.18
  hollows.push([u,v,width])
  for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]]){
   pins.push(u-.5,.5-v,z+.0012)
   offsets.push((a-.5)*width*flip,(b-.16)*width)
   tiles.push((frame%3+a)/3,(4-Math.floor(frame/3)+b)/5)
  }
  const k=i*4;faces.push(k,k+1,k+2,k,k+2,k+3)
 })
 for(const [key,data,n] of [['position',pins,3],['offsetXY',offsets,2],['uv',tiles,2]])sprites.setAttribute(key,new T.Float32BufferAttribute(data,n))
 sprites.setIndex(faces)
 const reveal={value:0},atlas=new T.TextureLoader().load(hiddenSheet,()=>{if(world3D)render()})
 const easternAtlas=new T.TextureLoader().load(easternGhosts,()=>{if(world3D)render()})
 const shades=new T.Mesh(sprites,new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  uniforms:{atlas:{value:atlas},easternAtlas:{value:easternAtlas},accent:uniforms.uAccent,reveal,ink:uniforms.uInk,paper:uniforms.uPaper,wash:uniforms.uWash,dark:uniforms.uDark},
  vertexShader:`attribute vec2 offsetXY;varying vec2 tile;varying float proximity;
   void main(){
    tile=uv;
    vec4 p=modelViewMatrix*vec4(position,1.);
    // После перелёта сильнее читаются только находки вблизи центра кадра.
    vec2 center=(projectionMatrix*p).xy;
    proximity=1.-.39*smoothstep(.30,.87,length(center-vec2(.04,.04)));
    p.xy+=offsetXY;
    p.z+=max(0.,offsetXY.y)*.91;
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`uniform sampler2D atlas,easternAtlas;uniform vec3 ink,paper,wash,accent;uniform float reveal,dark;varying vec2 tile;varying float proximity;
   void main(){
    vec2 q=fract(tile*vec2(3.,5.));
    float edge=smoothstep(.005,.12,min(q.x,1.-q.x))*smoothstep(.02,.38,q.y)*smoothstep(.0,.09,1.-q.y);
    bool eastern=tile.y<.2;
    vec4 texel=eastern?texture2D(easternAtlas,vec2(tile.x,tile.y*5.)):texture2D(atlas,vec2(tile.x,(tile.y*5.-1.)*.25));
    // У бледной бумаги сохраняем серые складки и бамбуковые рёбра в дневной дымке.
    float l=eastern&&tile.x>1./3.?texel.g*.78:texel.g;
    // У трёх новых силуэтов убираем светлый ореол бумаги.
    float pigment=tile.y>.80 ? 1.-smoothstep(.77,.96,l) : 1.;
    float alpha=texel.a*edge*pigment*reveal*mix(proximity,1.,smoothstep(.72,.86,reveal));
    if(alpha<.006)discard;
    vec3 tone=mix(ink,mix(wash,paper,.78),smoothstep(.26,.86,l));
    if(eastern&&tile.x>2./3.)tone=mix(tone,accent,.26*smoothstep(.04,.18,texel.r-texel.g));
    tone=mix(tone,vec3(.009,.015,.022)+tone*vec3(.146,.194,.245),dark);
    gl_FragColor=vec4(tone,alpha);
    #include <colorspace_fragment>
   }`
 }))
 shades.renderOrder=.5;shades.material.forceSinglePass=true;shades.frustumCulled=false;scene.add(shades)
 // Фонари у берега, мостов и храмов. Каждая стойка опирается на свой треугольник рельефа.
 const lamps=new T.Group()
 const lampGeometry=new T.PlaneGeometry(1,1)
 const lampMaterial=new T.ShaderMaterial({
  uniforms:{dark:uniforms.uDark,clock},transparent:true,depthWrite:false,
  vertexShader:`varying vec2 tile;varying float phase;
   void main(){
    tile=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
    phase=dot(modelMatrix[3].xy,vec2(144.,93.));
    p.xy+=(position.xy+vec2(-.10,-.05)) * vec2(.009,.011);
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`uniform float dark,clock;varying vec2 tile;varying float phase;
   float stroke(vec2 p,vec2 a,vec2 b,float w){
    vec2 d=b-a;float k=clamp(dot(p-a,d)/dot(d,d),0.,1.);
    return 1.-smoothstep(w,w+.016,length(p-a-k*d));
   }
   void main(){
    vec2 p=tile;
    vec2 q=(p-vec2(.60,.55))/vec2(.245,.20);
    float r=length(q);
    float body=1.-smoothstep(.93,1.,r);
    float bands=max(stroke(p,vec2(.50,.744),vec2(.70,.744),.016),
                    stroke(p,vec2(.51,.36),vec2(.69,.36),.015));
    float silk=stroke(p,vec2(.60,.36),vec2(.59,.23),.012);
    float pulse=.93+.07*sin(clock*1.6+phase);
    float glow=exp(-2.3*r*r)*pulse;
    float ribs=smoothstep(.86,1.,abs(sin(q.x*6.2/(1.13-.28*q.y*q.y))));
    vec3 coal=mix(vec3(.087,.118,.123),vec3(.59,.62,.53),glow)*(1.-.26*ribs);
    vec3 color=mix(vec3(.36,.41,.37),coal,body);
    color=mix(color,vec3(.027,.040,.048),bands);
    color=mix(color,vec3(.08,.106,.106),silk);
    float halo=.34*exp(-1.05*r*r)*(1.-smoothstep(1.38,1.63,r));
    float alpha=max(bands,max(silk,max(body,halo)));
    alpha*=smoothstep(.20,.84,dark);if(alpha<.006)discard;
    gl_FragColor=vec4(color,alpha);
    #include <colorspace_fragment>
   }`
 })
 // Пары обрамляют подступы к мостам, одиночные фонари отмечают тихие берега.
 const lampSites=[[1626,1825],[1781,1494],[1932,1388],[1375,1694],[1546,1425],
                  [1150,1505],[1365,1504],[925,1433],[1908,1882],[625,1373]]
 const poleMaterial=new T.MeshBasicMaterial({color:0x313939,transparent:true})
 const poleGeometry=new T.BoxGeometry(1,1,1)
 for(const [x,y] of lampSites){
  const u=x/3072,v=y/3072,z=ground(u,v),post=new T.Group()
  post.position.set(u-.5,.5-v,z)
  function timber(dx,dz,width,height){
   const part=new T.Mesh(poleGeometry,poleMaterial)
   part.position.set(dx,0,dz);part.scale.set(width,.00032,height)
   part.renderOrder=1;post.add(part)
  }
  timber(0,.00465,.00033,.0107)
  timber(.0018,.00984,.0042,.00034)
  timber(.0036,.00900,.00015,.00168)
  const light=new T.Mesh(lampGeometry,lampMaterial)
  light.position.set(.0036,0,.00615)
  light.frustumCulled=false;light.renderOrder=1.1;post.add(light);lamps.add(post)
 }
 scene.add(lamps)
 // Two horizontal veils. The terrain depth buffer naturally cuts gaps around summits.
 const field=new Uint8Array(256*256);for(let n=0;n<field.length;n++)field[n]=rand()*256
 const grain=new T.DataTexture(field,256,256,T.RedFormat)
 grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.minFilter=grain.magFilter=T.LinearFilter;grain.needsUpdate=true
 for(const [z,speed] of [[.038,1],[.084,-.57]]){
  const mist=new T.Mesh(new T.PlaneGeometry(2.6,2.6),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{grain:{value:grain},clock,angle,speed:{value:speed},dark:uniforms.uDark,haze:uniforms.uHaze,paper:uniforms.uPaper},
   vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 st;uniform sampler2D grain;uniform float clock,speed,dark,haze,angle;uniform vec3 paper;
   float n(vec2 p){return texture2D(grain,p/256.).r;}
   void main(){
    // Координаты пятен закреплены на листе в обеих темах.
    vec2 p=st*vec2(12.,54.)+vec2(0.,speed*7.);
    p.y+=n(p*.61)*1.3;
    float f=.52*n(p)+.27*n(p*2.15+11.)+.145*n(p*4.52)+.065*n(p*11.);
    vec2 q=(st-.5)*vec2(1.,.88);
    float mask=1.-smoothstep(.26,.62,length(q));
    float fringe=smoothstep(.41,.54,f)*(1.-smoothstep(.54,.65,f));
    float breath=sin(clock*.42+6.283*n(p*.46));
    float a=mask*(smoothstep(.39,.75,f)+.025*fringe*breath)
      *(.32+haze*.34)*(.76+.24*angle);
    a*=mix(1.,.51+.16*smoothstep(.09,.26,length(q)),dark);
    gl_FragColor=vec4(mix(pow(paper,vec3(.4545)),vec3(.69,.75,.81),dark),a);
   }`}))
  mist.position.z=z;mist.renderOrder=z<.04?2:3;scene.add(mist)
 }
 // Осадки движутся в мировых координатах. Нижняя граница каждой траектории —
 // высота того треугольника склона, над которым частица находится сейчас.
 const drops=Array.from({length:86},()=>{
  const radius=Math.sqrt(rand())*.042,angle=rand()*Math.PI*2
  return {x:Math.cos(angle)*radius,y:Math.sin(angle)*radius,phase:rand(),speed:.83+.37*rand()}
 })
 const fallGeo=new T.BufferGeometry(),fallPos=new T.Float32BufferAttribute(new Float32Array(drops.length*3),3)
 const life=new T.Float32BufferAttribute(new Float32Array(drops.length),1)
 fallGeo.setAttribute('position',fallPos);fallGeo.setAttribute('life',life)
 const pointScale={value:1}
 const falling=new T.Points(fallGeo,new T.ShaderMaterial({transparent:true,depthWrite:false,
  uniforms:{...uniforms,pointScale},
  vertexShader:`attribute float life;varying float fade;uniform float pointScale,uWeather;
   void main(){fade=life;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    gl_PointSize=clamp(pointScale,2.5,23.);}`,
  fragmentShader:`varying float fade;uniform float uDark,uWeather,uReach;
   void main(){
    vec2 p=gl_PointCoord*2.-1.;vec3 color;float d;
    if(uWeather==9.){
     p.x+=.43*p.y;d=length(vec2(p.x*1.35,p.y))+.14*cos(p.x*4.);
     color=mix(vec3(.61,.27,.25),vec3(.83,.57,.53),uDark);
    }else{
     d=length(p);color=mix(vec3(.34,.43,.45),vec3(.96,.97,.88),1.-smoothstep(.42,.88,d));
    }
    float alpha=(1.-smoothstep(.49,1.,d))*uReach*fade;
    if(alpha<.012)discard;gl_FragColor=vec4(color,alpha);
    #include <colorspace_fragment>
   }`
 }))
 falling.frustumCulled=false;falling.renderOrder=1.2;scene.add(falling)
 // Наклон дождя постоянен в мировых координатах. Хвост капли догоняет точку удара.
 const rainCount=176,rainGeo=new T.BufferGeometry()
 const flight=new T.Float32BufferAttribute(new Float32Array(rainCount*6),3)
 const density=new T.Float32BufferAttribute(new Float32Array(rainCount*2),1)
 rainGeo.setAttribute('position',flight);rainGeo.setAttribute('density',density)
 const shower=new T.LineSegments(rainGeo,new T.ShaderMaterial({uniforms:{...uniforms},transparent:true,depthWrite:false,
  vertexShader:`attribute float density;varying float alpha;void main(){alpha=density;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float uReach,uDark;varying float alpha;void main(){
   gl_FragColor=vec4(mix(vec3(.045,.11,.14),vec3(.61,.74,.77),uDark),uReach*alpha);
   #include <colorspace_fragment>
  }`}))
 shower.frustumCulled=false;shower.renderOrder=1.2;scene.add(shower)
 const rainDrops=Array.from({length:rainCount},()=>{
  const a=rand()*Math.PI*2,r=Math.sqrt(rand())*.042
  return {x:r*Math.cos(a),y:r*Math.sin(a),phase:rand(),speed:.83+rand()*.63,height:.018+rand()*.036}
 })
 function updateRain(){
  shower.visible=uniforms.uWeather.value===6&&uniforms.uReach.value>0
  if(!shower.visible)return
  const time=uniforms.uWeatherTime.value,site=uniforms.uSite.value
  for(let i=0;i<rainCount;i++){
   const d=rainDrops[i],phase=time*d.speed+d.phase,cycle=Math.floor(phase),t=phase-cycle
   // Точка удара постоянна на протяжении всего падения.
   const x=site.x-.5+d.x+.003*((cycle*0.618+i*.37)%1-.5)
   const y=site.y-.5+d.y+.003*((cycle*0.414+i*.63)%1-.5)
   const z=ground(x+.5,.5-y)+.00018
   const streak=.002+d.height*.08
   const head=Math.max(0,d.height-t*(d.height+streak))
   const tail=Math.min(d.height,Math.max(0,d.height+streak-t*(d.height+streak)))
   flight.setXYZ(i*2,x-head*.17,y+head*.06,z+head)
   flight.setXYZ(i*2+1,x-tail*.17,y+tail*.06,z+tail)
   const alpha=(.63+.27*d.phase)*Math.min(1,(tail-head)/streak)
   density.setX(i*2,alpha);density.setX(i*2+1,alpha*.36)
  }
  flight.needsUpdate=true;density.needsUpdate=true
 }
 function updateFall(){
  updateRain()
  const kind=uniforms.uWeather.value
  falling.visible=uniforms.uReach.value>0&&[5,9].includes(kind)
  if(!falling.visible)return
  const site=uniforms.uSite.value,time=clock.value
  const count=kind===9?25:57
  fallGeo.setDrawRange(0,count);pointScale.value=size()*scale*(kind===9?.0036:.0026)*Math.min(1.5,devicePixelRatio)
  for(let i=0;i<count;i++){
   const d=drops[i],t=(d.phase+time*d.speed*.22)%1
   const drift=.005*Math.sin(t*5+i)+.009*t
   const u=site.x+d.x+drift,v=1-site.y+d.y
   const z=ground(u,v)+(.034*(1-t))+.0002
   fallPos.setXYZ(i,u-.5,.5-v,z)
   life.setX(i,Math.min(1,t*7,(1-t)*9)*(.60+.40*d.phase))
  }
  fallPos.needsUpdate=true;life.needsUpdate=true
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let handle=0,last=0
 function tick(now){
  if(!world3D||document.hidden||reduced.matches||parent!==window){handle=0;return}
  if(!document.body.hasAttribute('data-dream')&&now-last>39){last=now;clock.value=now*.001;if(now-(clock.lastDraw||0)>24)render()}
  handle=requestAnimationFrame(tick)
 }
 function resume(){if(!handle&&parent===window&&!document.hidden&&!reduced.matches)handle=requestAnimationFrame(tick)}
 document.addEventListener('visibilitychange',resume);reduced.addEventListener('change',resume)
 const details=addLandmarks(T,scene,uniforms,ground,render)
 function update(a,camera){
  updateFall()
  angle.value=Math.sin(a)
  // При перелёте камера останавливается на 2.45×. К этому моменту уже виден силуэт.
  const t=Math.max(0,Math.min(1,(scale-1.12)/1.82))
  reveal.value=t*t*(3-2*t)*.86
  shades.visible=reveal.value>.008&&document.body.dataset.layout!=='moon'
  poleMaterial.opacity=T.MathUtils.smoothstep(uniforms.uDark.value,.20,.84)
  lamps.visible=poleMaterial.opacity>.005&&document.body.dataset.layout!=='moon'&&!document.body.hasAttribute('data-dream')
  details(shades.visible?reveal.value:0,camera)
  resume()
 }
 update.clearance=details.clearance
 update.anchor=details.anchor
 update.hit=details.hit
 update.hollows=()=>shades.visible&&reveal.value>.23?hollows.concat(details.quiet()):[]
 return update
}
