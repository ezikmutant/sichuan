// Объёмные источники, уступы и их обитатели. Координаты — в ширинах миниатюры.
function waterscapeModel(T,id,palette,ground,painting){
 const group=new T.Group(),pos=[],tones=[]
 const wake={value:new T.Vector2()}
 const stone=0,water=1,fall=2
 const material=new T.ShaderMaterial({uniforms:{...palette,wake,painting:{value:painting}},side:T.DoubleSide,
  vertexShader:`attribute float pigment;varying float kind;varying vec3 site;
   void main(){site=position;kind=pigment;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D painting;uniform vec2 wake;varying vec3 site;varying float kind;uniform vec3 uWash,uPaper,uRock,uRiver;
   uniform float uWeather,uReach,uWeatherTime,uFlow,uDark;
   void main(){
    vec3 n=normalize(cross(dFdx(site),dFdy(site)));
    float grain=.5+.5*sin(site.x*147.+sin(site.y*114.)+site.z*51.);
    vec3 c=mix(uRock,uWash,.33+.17*n.z+.09*grain);
    if(kind>.5){
     float ripple=.5+.5*cos(site.y*74.+sin(site.x*33.)+uFlow*1.7);
     c=mix(uRiver,uWash,.21+.26*ripple);
     if(kind>1.5){
      float strand=.5+.5*sin(site.x*139.+.5*sin(site.z*15.));
      float rush=.5+.5*sin(site.z*84.+site.x*22.+uFlow*5.);
      c=mix(c,uPaper,.30+.46*strand+.17*rush);
     }
    }
    ${id==='jiuzhaigou'?`
    vec2 sampleUV=clamp(vec2(.50+site.x*1.12,.14+site.z*.91+site.y*.26),vec2(.045,.12),vec2(.95,.62));
    vec4 brush=texture2D(painting,sampleUV);
    vec3 painted=mix(uRock,uPaper,smoothstep(.18,.93,brush.g));
    c=mix(c,painted,brush.a*(kind==1.?.23:.78));
    if(kind==1. && uWeather==3.){
     vec2 q=site.xy-wake;
     float seam=abs(length(q*vec2(1.,1.24))-.044-.006*sin(q.x*51.+uWeatherTime*2.));
     c=mix(c,uPaper,(1.-smoothstep(.004,.023,seam))*uReach*.65);
    }
    `:''}
    if(uWeather==4.){
     float breath=.5+.5*cos(uWeatherTime*1.9-site.y*7.);
     c=mix(c,mix(uPaper,vec3(.55,.41,.19),.54),breath*uReach*(kind>.5?.54:.24));
    }
    c=mix(c,c*vec3(.21,.30,.39)+vec3(.012,.02,.025),uDark);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
 function tri(a,b,c,k){pos.push(...a,...b,...c);tones.push(k,k,k)}
 function quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k)}
 // Замкнутый каменный край, водная гладь чуть ниже гребня. Боковины уходят в склон.
 function basin(x,y,w,d,h,phase){
  const rim=(i,r,z)=>{
   const a=2*Math.PI*i/32,edge=1+.09*Math.sin(3*a+phase)+.05*Math.cos(5*a-phase)
   return [x+w*r*edge*Math.cos(a),y+d*r*edge*Math.sin(a),z]
  }
  for(let i=0;i<32;i++){
   const a=rim(i,1,h),b=rim(i+1,1,h),c=rim(i+1,.89,h-.008),e=rim(i,.89,h-.008)
   const foot=v=>[v[0],v[1],ground(v[0],v[1])-.045]
   if(id==='jiuzhaigou'){
    const toe=v=>{const X=x+(v[0]-x)*1.24,Y=y+(v[1]-y)*1.31;return [X,Y,ground(X,Y)-.02]}
    quad(a,b,toe(b),toe(a),stone)
   }else quad(a,b,foot(b),foot(a),stone)
   quad(a,b,c,e,stone);tri([x,y,h-.008],e,c,water)
  }
  return h-.008
 }
 if(id==='huanglong'){
  // Извилистая цепочка чаш с общей кромкой, понижающаяся вниз по склону.
  const pools=[[0,-.33,.23,.14],[-.13,-.19,.25,.14],[.13,-.08,.19,.12],
   [-.08,.04,.22,.14],[.12,.15,.20,.13],[-.04,.26,.18,.13],[.10,.35,.15,.11]]
  let crest=-Infinity
  pools.forEach(([x,y,w,d],i)=>{
   crest=Math.max(ground(x,y)+.055,crest+.032)
   basin(x,y,w,d,crest,i*.86)
  })
 }else{
  const pool=ground(.03,-.20)+.10
  const surface=basin(.025,-.25,.44,.255,pool,.76)
  // Две ступени с ломаной кромкой и узкими струями по всей ширине.
  const crest=Math.max(pool+.29,ground(0,.23)+.09)
  for(let i=0;i<40;i++){
   const profile=j=>{
    const x=(j/40-.5)*.71, lip=.058*Math.cos(x*13.)+.022*Math.sin(x*37.);
    const ridge=crest+.039*Math.cos(x*19.)-.17*Math.abs(x)+.013*Math.sin(x*65.);
    return [[x,.33,ground(x,.33)-.04],[x,.22,ridge+.015],[x,.09+lip,ridge],
     [x,.043+lip,pool+.13],[x,-.018+lip,pool+.12],[x,-.10+lip,pool-.012]]
   }
   const a=profile(i),b=profile(i+1)
   for(let j=0;j<a.length-1;j++){
    const rocky=i<2||i>37||(i>12&&i<16);
    quad(a[j],b[j],b[j+1],a[j+1],j===0||rocky?stone:j===2||j===4?fall:water)
   }
   if(i===0||i===39){
    const row=i===0?a:b;
    for(let j=1;j<row.length-1;j++){
     const foot=v=>[v[0],v[1],ground(v[0],v[1])-.05]
     quad(row[j],row[j+1],foot(row[j+1]),foot(row[j]),stone)
    }
   }
  }
  const dragon=riverDragon(T,palette)
  // Полуоборот к стоку каскада. Высоту отсчитываем от сетки водного зеркала.
  dragon.geometry.rotateY(.22)
  dragon.scale.setScalar(.96)
  dragon.rotation.z=.52
  const restingDepth=.235
  dragon.position.set(.005,-.273,surface-restingDepth*dragon.scale.z)
  dragon.updateMatrix()
  // Резервируем место для проявившейся фигуры ещё до наведения, чтобы знак не прыгал.
  const exposed=new T.Box3(),point=new T.Vector3(),vertices=dragon.geometry.attributes.position
  for(let i=0;i<vertices.count;i++){
   point.fromBufferAttribute(vertices,i)
   if(point.z>=restingDepth)exposed.expandByPoint(point)
  }
  exposed.expandByScalar(.018)
  group.userData.labelClearance=new T.Box3()
  group.add(dragon)
  group.userData.animate=(_time,zoom=8)=>{
   const boost=1.-T.MathUtils.smoothstep(zoom,3.1,6.)
   dragon.scale.setScalar(.96+.30*boost)
   dragon.position.z=surface-restingDepth*dragon.scale.z
   dragon.updateMatrix()
   group.userData.labelClearance.copy(exposed).applyMatrix4(dragon.matrix)
   const reach=palette.uWeather.value===3?palette.uReach.value:0
   dragon.visible=reach>0
   // Рога уже прорезают воду на первом кадре; скорость убывает к концу подъёма.
   const remaining=1-reach
   const depth=restingDepth+(.49-restingDepth)*remaining*remaining
   dragon.material.uniforms.submerged.value=depth
   dragon.position.z=surface-depth*dragon.scale.z
   // На уровне открытой шеи сечение тела проходит через эту часть чаши.
   wake.value.set(dragon.position.x+.177*dragon.scale.z,dragon.position.y+.114*dragon.scale.z)
  }
  const raycast=dragon.raycast.bind(dragon),localHit=new T.Vector3()
  dragon.raycast=(ray,hits)=>{
   if(!dragon.visible)return
   const candidates=[]
   raycast(ray,candidates)
   for(const hit of candidates){
    if(dragon.worldToLocal(localHit.copy(hit.point)).z>=dragon.material.uniforms.submerged.value)hits.push(hit)
   }
  }
  dragon.visible=false
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('pigment',new T.Float32BufferAttribute(tones,1))
 group.add(new T.Mesh(geometry,material))
 return group
}

// Индексированная модель из «Исходники/Водяной-дракон.blend», без сетевых запросов.
function riverDragon(T,palette){
 const bytes=text=>Uint8Array.from(atob(text),c=>c.charCodeAt(0))
 const [positions,pigments,indices]=riverDragonMesh.map(bytes)
 const xyz=Float32Array.from(new Int16Array(positions.buffer),v=>v/32000)
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.BufferAttribute(xyz,3))
 geometry.setAttribute('pigment',new T.BufferAttribute(pigments,1))
 geometry.setIndex(new T.BufferAttribute(new Uint16Array(indices.buffer),1))
 geometry.computeVertexNormals()
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...palette,submerged:{value:0}},
  vertexShader:`attribute float pigment;uniform float uWeatherTime,submerged;
   varying float kind,above;varying vec3 site,n;
   void main(){kind=pigment;site=position;n=normal;
    vec3 p=position;float sway=sin(uWeatherTime*.70+p.z*8.);
    p.x+=.014*sway*smoothstep(.04,.44,p.z);p.y+=.018*cos(uWeatherTime+p.z*7.)*p.z;
    above=p.z-submerged;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  fragmentShader:`uniform float uDark;uniform vec3 uInk,uPaper,uWash,uRiver;
   varying float kind,above;varying vec3 site,n;
   void main(){if(above<0.)discard;
    vec3 base=mix(uRiver,uWash,.36);
    if(kind==1.)base=mix(uWash,uPaper,.64);
    if(kind==2.)base=mix(uInk,uRiver,.18);
    if(kind==3.)base=mix(uWash,vec3(.69,.62,.42),.59);
    if(kind==4.)base=uInk*.36;
    if(kind==5.)base=vec3(.72,.54,.24);
    float lit=dot(normalize(n),normalize(vec3(-.46,-.52,.72)));
    float grain=.5+.5*sin(site.z*245.+sin(site.x*180.+site.y*173.)*1.7);
    vec3 c=base*(.71+.28*lit+.075*grain);
    if(kind==0.){
     vec2 grid=vec2((site.x+.46*site.y)*112.,(site.z+.36*site.y)*154.);
     grid.x+=.5*mod(floor(grid.y),2.);
     vec2 scales=fract(grid)-.5;
     float rim=abs(scales.y+.19-.85*scales.x*scales.x);
     float stroke=(1.-smoothstep(.034,.12,rim))/(1.+3.*length(fwidth(grid)));
     c=mix(c,uInk,.28*stroke);
    }
    c=mix(c,uPaper,.14*smoothstep(.65,.94,lit));
    // Светлый нефрит на морде и брюхе, тушь в гриве и вокруг глаза.
    float sheen=smoothstep(.09,.62,lit);
    vec3 night=c*.48+vec3(.037,.077,.081);
    if(kind==0.)night=mix(vec3(.073,.17,.17),vec3(.30,.47,.42),sheen)+.10*c;
    if(kind==1.||kind==3.)night=mix(vec3(.25,.32,.28),vec3(.62,.67,.53),sheen);
    if(kind==2.||kind==4.)night=c*.25+vec3(.018,.035,.038);
    c=mix(c,night,uDark);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
 return new T.Mesh(geometry,mat)
}

// Лесной уж выходит из-за ворот и огибает их опору по поверхности склона.
function forestSnake(T,palette,ground,sill){
 const count=38,sides=8,positions=new T.Float32BufferAttribute(new Float32Array(count*sides*3),3)
 const path=new T.CatmullRomCurve3([
  [-.44,-.26,ground(-.44,-.26)+.02],[-.35,-.18,ground(-.35,-.18)+.035],
  [-.15,-.12,sill+.06],[-.17,.07,sill+.13],[-.30,.105,sill+.18],
  [-.34,-.03,sill+.22],[-.275,-.115,sill+.25],[-.19,-.12,sill+.28],
  [-.12,-.14,sill+.25],[-.075,-.18,sill+.27]
 ].map(p=>new T.Vector3(...p)))
 const frames=path.computeFrenetFrames(count-1,false)
 const indices=[]
 for(let i=1;i<count;i++)for(let j=0;j<sides;j++){
  const a=(i-1)*sides+j,b=(i-1)*sides+(j+1)%sides
  indices.push(a,b,b+sides,a,b+sides,a+sides)
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',positions);geo.setIndex(indices)
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...palette},
  vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 p;uniform vec3 uRock,uWash;uniform float uDark;
   void main(){vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    vec3 c=mix(uRock*.43,uWash,.20+.42*smoothstep(.48,.95,cos(p.z*170.+p.x*65.))+.16*abs(n.z));
    gl_FragColor=vec4(mix(c,c*.55+vec3(.16,.23,.17),uDark),1.);
    #include <colorspace_fragment>
   }`})
 const snake=new T.Mesh(geo,mat)
 snake.visible=false;snake.frustumCulled=false;snake.raycast=()=>{}
 function animate(){
  snake.visible=palette.uWeather.value===14&&palette.uReach.value>.01
  if(!snake.visible)return
  const t=palette.uWeatherTime.value,reach=palette.uReach.value
  for(let i=0;i<count;i++){
   const f=i/(count-1),travel=f*reach,center=path.getPointAt(travel)
   const frame=Math.round(travel*(count-1)),n=frames.normals[frame],b=frames.binormals[frame]
   center.y+=.018*smoothHead(f)*Math.sin(t*2.2)
   const r=(.008+.017*Math.sin(f*2.7)+.023*Math.exp(-((f-.93)**2)/.0019))*Math.min(1,(1.018-f)*14)*reach
   for(let j=0;j<sides;j++){
    const a=2*Math.PI*j/sides,dx=r*Math.cos(a),dy=r*.77*Math.sin(a)
    positions.setXYZ(i*sides+j,center.x+dx*n.x+dy*b.x,center.y+dx*n.y+dy*b.y,center.z+dx*n.z+dy*b.z)
   }
  }
  positions.needsUpdate=true
 }
 function smoothHead(f){const v=Math.max(0,(f-.71)/.29);return v*v*(3-2*v)}
 return {snake,animate}
}

// Клин над Цинчэншанем. Стержни перьев и концы крыльев вращаются вокруг плеча.
function craneFlight(T,palette,sill){
 const verts=[],pigments=[],birds=[],weights=[]
 let rank=0
 function triangle(a,b,c,color){
  for(const [x,y,z,wing=0] of [a,b,c]){
   verts.push(x,y,z);weights.push(wing);birds.push(rank);pigments.push(color)
  }
 }
 function segment(a,b,ra,rb,color){
  const axis=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize()
  const side=new T.Vector3(1,0,0),up=new T.Vector3().crossVectors(side,axis).normalize()
  const point=(p,r,i)=>p.map((v,k)=>v+r*(Math.cos(i*Math.PI/3)*side.getComponent(k)+Math.sin(i*Math.PI/3)*up.getComponent(k)))
  for(let i=0;i<6;i++){
   const A=point(a,ra,i),B=point(a,ra,i+1),C=point(b,rb,i+1),D=point(b,rb,i)
   triangle(A,B,C,color);triangle(A,C,D,color)
  }
 }
 for(rank=0;rank<7;rank++){
  segment([0,-.074,.003],[0,.014,0],.003,.022,0)
  segment([0,.014,0],[0,.052,.006],.022,.013,0)
  segment([0,.052,.006],[0,.122,.021],.012,.007,1)
  segment([0,.122,.021],[0,.142,.024],.008,.009,0)
  segment([0,.130,.029],[0,.143,.030],.005,.004,2)
  segment([0,.142,.023],[0,.175,.023],.007,.0008,1)
  for(const s of [-1,1]){
   segment([s*.006,-.040,-.008],[s*.008,-.138,-.019],.0035,.0012,1)
   const shoulder=[s*.012,.029,0,0],back=[s*.014,-.044,.002,0]
   const elbow=[s*.088,.022,.018,1],wrist=[s*.128,-.002,.021,1]
   const inner=[s*.084,-.057,.012,1]
   triangle(shoulder,elbow,back,0);triangle(elbow,inner,back,0);triangle(elbow,wrist,inner,0)
   for(let i=0;i<5;i++){
    const f=i/5,quill=[s*(.084+.044*f),-.057+.055*f,.014,1]
    const next=[s*(.084+.044*(f+.2)),-.057+.055*(f+.2),.016,1]
    triangle(quill,next,[s*(.139+.043*f),-.102+.050*f,.005,1],1)
   }
  }
 }
 const geo=new T.BufferGeometry()
 for(const [name,arr,size] of [['position',verts,3],['pigment',pigments,1],['bird',birds,1],['wing',weights,1]]){
  geo.setAttribute(name,new T.Float32BufferAttribute(arr,size))
 }
 const flock=new T.Mesh(geo,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...palette},transparent:true,depthWrite:false,
  vertexShader:`attribute float bird,wing,pigment;uniform float uWeatherTime,uReach;varying float tone,opacity;
   void main(){
    float row=floor((bird+1.)*.5),side=mod(bird,2.)*2.-1.;
    float phase=uWeatherTime*4.4-bird*.86,angle=.12+.53*sin(phase);
    vec3 p=position;
    p.z+=abs(p.x)*sin(angle)*wing;p.x*=mix(1.,cos(angle),wing);
    // Внешний и внутренний ряды летят по своим дугам, ведомые отстают по фазе.
    float turn=uWeatherTime*.37-.65-row*.24;
    float radius=.85+row*side*.155;
    vec2 radial=vec2(cos(turn),sin(turn));
    vec2 forward=vec2(-radial.y,radial.x);
    p.xy=radial*(radius+p.x)+forward*p.y+vec2(-.37,.13);
    p.z+=.024*sin(phase-.9)+.013*row;
    p.z+=.86+.25*uReach;tone=pigment;opacity=uReach;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`varying float tone,opacity;uniform float uDark;
   void main(){vec3 c=tone<.5?mix(vec3(.79,.80,.71),vec3(.39,.49,.50),uDark):
    tone<1.5?vec3(.040,.059,.063):vec3(.37,.072,.054);
    gl_FragColor=vec4(c,opacity);
    #include <colorspace_fragment>
   }`}))
 flock.position.z=sill;flock.visible=false;flock.frustumCulled=false;flock.raycast=()=>{};flock.renderOrder=1.1
 return flock
}
