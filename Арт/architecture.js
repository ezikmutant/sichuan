// Карта. Оси модели — восток, север, высота. Детали одного материала собраны в одну сетку.
function architectureModel(T, id, palette, terrain) {
 const root = new T.Group()
 const material = new T.ShaderMaterial({
  uniforms: {...palette}, side: T.DoubleSide,
  vertexShader: `attribute float inkValue; varying float tone; varying vec3 local;
   void main(){tone=inkValue;local=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader: `uniform vec3 uInk,uRock,uWash,uPaper; uniform float uDark,uFlow,uWeather,uReach,uWeatherTime;
   varying float tone; varying vec3 local;
   float startDelay(float t){return .48*fract(abs(t)*7.13);}
   void main(){
    vec3 n=normalize(cross(dFdx(local),dFdy(local)));
    float grain=fract(sin(dot(floor(local*230.),vec3(19.3,73.2,33.4)))*4937.);
    float value=tone<0.?.33:tone;
    if(tone>4.){
     float seed=floor(tone),heart=fract(tone);
     float light=smoothstep(.43,.88,uDark)*(.80+.20*sin(uFlow*.74+seed));
     if(light<.02)discard;
     gl_FragColor=vec4(mix(uInk,vec3(.39,.55,.49)*(heart+.42),light),1.);
     #include <colorspace_fragment>
     return;
    }
    bool bronze=tone>2.;
    if(bronze)value=tone>=3.? .38+.24*fract(tone):tone-2.;
    float k=value+.10*dot(n,normalize(vec3(-.6,.3,.9)))+.055*(grain-.5);
    vec3 c=mix(uInk,uRock,smoothstep(.04,.40,k));
    c=mix(c,uWash,smoothstep(.32,.68,k));c=mix(c,uPaper,smoothstep(.60,.95,k));
    if(bronze){
     float patina=.5+.5*sin(local.z*63.+sin(local.x*41.))*sin(local.y*52.+local.x*17.);
     c=mix(c,mix(vec3(.095,.135,.099),vec3(.22,.31,.23),patina),.33);
    }
    c=mix(c,vec3(.009,.015,.022)+c*vec3(.146,.194,.245),uDark);
    ${id==='sanxingdui'?`
    if(uWeather==10.){
     // Свет идёт от гребней трёх насыпей к выступающим плоскостям бронзы.
     vec2 q=local.xy;
     float ridge=0.;
     for(int i=0;i<3;i++){
      vec2 center=i==0?vec2(-.24,.04):i==1?vec2(.13,.19):vec2(.18,-.18);
      float turn=i==0?-.34:i==1?.27:-.28;
      vec2 v=q-center;
      v=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*v;
      float crest=exp(-dot(v*v,vec2(34.,360.)));
      ridge=max(ridge,crest*(.57+.43*cos(uWeatherTime*1.7-float(i)*1.9-v.x*5.)));
     }
     float glint=.5+.5*dot(n,normalize(vec3(cos(uWeatherTime*.85),-.72,.52)));
     float light=bronze?pow(glint,2.)*(.46+.48*smoothstep(2.36,2.60,tone)):ridge;
     c=mix(c,mix(vec3(.69,.51,.26),vec3(.53,.69,.56),uDark),light*uReach);
     if(tone>=3.){
      float delay=floor((tone-3.)*4.+.001)*.22;
      float kindle=smoothstep(delay,delay+.36,uReach);
      float facet=.76+.21*dot(n,normalize(vec3(-.44,-.38,.81)));
      c=mix(c,mix(vec3(.98,.77,.39),vec3(.86,.95,.71),uDark)*facet,kindle);
     }
    }
    `:''}
    if(tone<0.){
     float start=.20+.38*fract(abs(tone)*7.13);
     float wick=smoothstep(start,start+.18,uDark)*(1.-.73*smoothstep(start+.22,1.,uDark));
     c=mix(c,vec3(.42,.175,.050),wick*.90);
    }
    if(tone<0. && uWeather==${id==='kangding'?'11.':id==='chengdu'?'12.':'-1.'}){
     float lit=smoothstep(startDelay(tone),startDelay(tone)+.28,uReach);
     c=mix(c,mix(vec3(.99,.88,.61),vec3(.73,.80,.62),uDark),lit);
    }
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 })
 let vertices=[], tones=[]
 function triangle(a,b,c,t) {vertices.push(...a,...b,...c);tones.push(t,t,t)}
 function quad(a,b,c,d,t){triangle(a,b,c,t);triangle(a,c,d,t)}
 function finish(){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('inkValue',new T.Float32BufferAttribute(tones,1))
  const mesh=new T.Mesh(geo,material)
  root.add(mesh);vertices=[];tones=[]
  return mesh
 }
 function box(x,y,z,w,d,h,t){
  const ring=Z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+i*w/2,y+j*d/2,Z])
  const a=ring(z),b=ring(z+h)
  for(let i=0;i<4;i++){const j=(i+1)%4;quad(a[i],a[j],b[j],b[i],t)}
  quad(...b,t+.04)
 }
 function beam(a,b,r,t){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),axis=B.clone().sub(A).normalize()
  const e=axis.clone().cross(Math.abs(axis.z)>.9?new T.Vector3(1,0,0):new T.Vector3(0,0,1)).normalize()
  const f=axis.clone().cross(e)
  const ring=P=>Array.from({length:6},(_,i)=>P.clone().addScaledVector(e,r*Math.cos(i*Math.PI/3)).addScaledVector(f,r*Math.sin(i*Math.PI/3)).toArray())
  const lo=ring(A),hi=ring(B)
  for(let i=0;i<6;i++){let j=(i+1)%6;quad(lo[i],lo[j],hi[j],hi[i],t);triangle(b,hi[i],hi[j],t)}
 }
 // Четыре изогнутых ската, свес с поднятыми углами и выступающий конёк.
 function roof(x,y,z,w,d,h){
  for(const side of [-1,1]){
   function point(u,v){return [x+u*w*(.5-.20*v),y+side*d*.5*(1-v),z+h*(v*v+.32*Math.pow(Math.abs(u),5)*(1-v))]}
   for(let i=0;i<10;i++)for(let j=0;j<4;j++){
    const u=i/5-1,v=j/4
    quad(point(u,v),point(u+.2,v),point(u+.2,v+.25),point(u,v+.25),.29+.035*(i%2))
   }
   for(const end of [-1,1]) for(let j=0;j<4;j++){
    const v=j/4, core=k=>[x+end*w*(.5-.20*k),y,z+h*(.12+.88*k*k)]
    quad(point(end,v),core(v),core(v+.25),point(end,v+.25),.35)
   }
  }
  beam([x-w*.32,y,z+h],[x+w*.32,y,z+h],.011,.32)
 }
 function footing(x,y,w,d,top){
  let low=Infinity,high=-Infinity
  for(const i of [-.5,0,.5])for(const j of [-.5,0,.5]){
   const h=terrain(x+w*i,y+d*j);low=Math.min(low,h);high=Math.max(high,h)
  }
  top=Math.max(top,high+.022)
  box(x,y,low-.08,w,d,top-low+.08,.51)
  return top
 }
 function hall(x,y,z,w,d,h,open=false){
  if(!open){
   box(x,y,z,w*.81,d*.80,h*.82,.64)
   // Полоски за решёткой на двух фасадах; крыша и туман закрывают их по глубине.
   for(const side of [-1,1])for(const offset of [-.12,-.055,.01]){
    const X=x+w*offset,Y=y+side*d*.404,Z=z+h*.31
    quad([X,Y,Z],[X+w*.044,Y,Z],[X+w*.044,Y,Z+h*.27],[X,Y,Z+h*.27],-1.6-x)
   }
  }
  if(open && id==='chengdu'){
   // Бумажные фонари подвешены внутри открытых пролётов моста.
   for(const dx of [-.22,.22]){
    const X=x+w*dx;
    beam([X,0,z+h*.60],[X,0,z+h*.85],.003,.30);
    box(X,0,z+h*.32,.041,.039,h*.30,-2.4-x-dx);
    box(X,0,z+h*.30,.044,.042,.005,.28);
   }
  }
  for(const i of [-1,0,1])for(const j of [-1,1])box(x+i*w*.43,y+j*d*.44,z,.022,.022,h,.31)
  box(x,y,z+h*.85,w*.94,d*.95,h*.15,.35)
  roof(x,y,z+h,w*1.25,d*1.32,h*.65)
  // Холодный язычок на внешней кромке карниза, в координатах самой постройки.
  if((id==='chengdu'&&x===0)||id==='emei'||id==='tears'){
   const X=x+w*.59,Y=y-d*.64,Z=z+h+.023
   const seed=id==='emei'?6:id==='tears'?8:10
   for(let i=0;i<6;i++){
    const rim=k=>[X+.015*Math.cos(k*Math.PI/3),Y+.015*Math.sin(k*Math.PI/3),Z+.014]
    triangle([X,Y,Z],rim(i),rim(i+1),seed+.81)
    triangle(rim(i),[X+.008,Y,Z+.063],rim(i+1),seed+.24)
   }
  }
 }
 if(id==='zigong'){
  for(const x of [-.24,.20])for(const y of [-.14,.14])box(x,y,-.04,.32,.052,.075,.46)
  for(const i of [-1,1])for(const j of [-1,1]){
   const corner=(side,z)=>[.20+side*(.14-.11*z/.74),j*(.15-.12*z/.74),.03+z]
   beam(corner(i,0),corner(i,.74),.014,.36)
   for(let k=0;k<5;k++){
    const a=corner(i,k*.14),b=corner(-i,(k+1)*.14)
    beam(a,b,.006,.42);beam(a,corner(-i,k*.14),.008,.39)
    if(j===1)beam(a,[a[0],-a[1],a[2]],.009,.35)
   }
   beam([-.24+i*.12,j*.14,.03],[-.24,j*.14,.29],.018,.43)
  }
  beam([-.24,-.19,.29],[-.24,.19,.29],.021,.39)
  beam([-.24,0,.49],[.20,0,.77],.005,.27)
  finish()
  for(let i=0;i<24;i++){
   const point=(k,y)=>[.223*Math.cos(k*Math.PI/12),y,.223*Math.sin(k*Math.PI/12)]
   for(const y of [-.037,.037])beam(point(i,y),point(i+1,y),.014,.42)
   if(i%2===0){beam([0,0,0],point(i,0),.010,.42);beam(point(i,-.038),point(i,.038),.015,.46)}
  }
  const wheel=finish();wheel.position.set(-.24,0,.29)
  box(.20,-.010,0,.024,.022,.12,.43)
  const bucket=finish()
  box(.20,-.003,0,.005,.006,1,.29)
  const cable=finish()
  root.userData.animate=t=>{
   const lift=.12*(1-Math.cos(t*.46));wheel.rotation.y=-lift/.223
   bucket.position.z=.11+lift;cable.position.z=.23+lift;cable.scale.z=.53-lift
  }
 }else if(id==='chengdu'||id==='tears'){
  const covered=id==='chengdu'
  const bank=Math.max(terrain(-.40,0),terrain(.40,0))
  for(const s of [-1,1])footing(s*.40,0,.13,.31,covered?.17:bank+.06)
  const deck=x=>covered?.23-.07*(x/.46)**2:bank-.045+.16*(x/.46)**2
  for(let i=0;i<18;i++){
   const x=(i-8.5)*.05,z=deck(x)
   box(x,0,z,.051,.23,.025,.51)
   for(const s of [-1,1]){
    const a=x-.025,b=x+.025,rail=covered?.095:.14
    beam([a,s*.115,deck(a)+rail],[b,s*.115,deck(b)+rail],.008,.33)
    if(i%2===0)beam([x,s*.115,z],[x,s*.115,z+rail],.007,.39)
   }
  }
  if(covered)for(const x of [-.30,0,.30])hall(x,0,deck(x)+.026,.255,.24,x===0?.19:.14,true)
  else hall(.39,0,deck(.4)+.03,.22,.21,.16)
  finish()
 }else if(id==='sanxingdui'){
  // Низкие земляные гряды спускаются непосредственно к поверхности равнины.
  let moundIndex=0
  for(const [x,y,rx,ry,h,turn] of [[-.24,.04,.32,.115,.115,-.34],[.13,.19,.32,.13,.14,.27],[.18,-.18,.27,.12,.08,-.28]]){
   function soil(i,j){
    const a=2*Math.PI*i/32,r=j/6,edge=1+.14*Math.sin(3*a+turn)+.065*Math.cos(5*a)
    const dx=rx*r*edge*Math.cos(a),dy=ry*r*edge*Math.sin(a)
    const X=x+dx*Math.cos(turn)-dy*Math.sin(turn),Y=y+dx*Math.sin(turn)+dy*Math.cos(turn)
    return [X,Y,terrain(X,Y)-.015+h*(1-r*r)**2*(1+.12*Math.sin(a*3)*r)]
   }
   // Бронза занимает внутреннюю часть сетки насыпи: у земли и лучей общий шов.
   const crown=soil(0,0)
   crown[2]+=.028
   function inlay(i,inside){
    const spoke=Math.abs(Math.cos(i*Math.PI/8))
    const outline=.72+2.55*spoke**6
    const point=soil(i,inside?outline*.65:outline)
    if(inside)point[2]+=.011+.009*spoke
    return point
   }
   for(let i=0;i<32;i++){
    const a=inlay(i,true),b=inlay(i+1,true),c=inlay(i+1,false),d=inlay(i,false)
    const metal=3.+moundIndex*.25
    triangle(crown,a,b,metal+.13)
    quad(a,b,c,d,metal+.05)
    quad(d,c,soil(i+1,4),soil(i,4),.52)
    for(let j=4;j<6;j++)
     quad(soil(i,j),soil(i+1,j),soil(i+1,j+1),soil(i,j+1),.51+.025*Math.sin(i*.8+j))
   }
   moundIndex++
  }
  // Маска с выступающими зрачками, по пропорциям музейного предмета 138 × 66 см.
  // Слегка отклонена назад, чтобы лицо читалось и с верхнего ракурса.
  const level=terrain(0,-.045)-.038
  function P(x,y,z){return [x,y+.52*z,level+z-.52*y]}
  const profile=(x,z)=>-.10+.69*x*x+.06*(z-.25)**2
  function relief(points,t,thickness=.026){
   const front=points.map(([x,z,d])=>P(x,profile(x,z)-(d||0),z))
   const back=points.map(([x,z,d])=>P(x,profile(x,z)-(d||0)+thickness,z))
   const center=side=>[0,1,2].map(k=>side.reduce((v,p)=>v+p[k],0)/side.length)
   const f=center(front),b=center(back)
   for(let i=0;i<points.length;i++){
    const j=(i+1)%points.length
    triangle(f,front[i],front[j],t);triangle(b,back[j],back[i],t-.075)
    quad(front[i],back[i],back[j],front[j],t-.065)
   }
  }
  const cheek=[[-.30,.35],[-.26,.43],[-.12,.409],[0,.38],[.12,.409],[.26,.43],[.30,.35],[.285,.23],[.21,.113],[.13,.07],[0,.051],[-.13,.07],[-.21,.113],[-.285,.23]]
  relief(cheek,2.50,.095)
  for(const k of [-1,1]){
   const mirror=pts=>pts.map(([x,z,d])=>[k*x,z,d])
   relief(mirror([[.248,.32],[.36,.391],[.48,.415],[.455,.323],[.39,.229],[.28,.197]]),2.56,.032)
   relief(mirror([[.29,.29,.012],[.429,.374,.012],[.38,.276,.014],[.31,.246,.012]]),2.29,.007)
   relief(mirror([[.026,.31,.024],[.115,.359,.032],[.248,.349,.017],[.17,.303,.029],[.067,.282,.024]]),2.35)
   relief(mirror([[.047,.286,.041],[.118,.33,.041],[.224,.323,.039],[.174,.271,.044],[.108,.254,.043]]),2.67)
   const x=k*.136,z=.292,base=profile(x,z)
   beam(P(x,base-.035,z),P(x,base-.178,z),.032,2.51)
   beam(P(x,base-.173,z),P(x,base-.187,z),.039,2.61)
  }
  relief([[-.030,.325,.025],[.030,.325,.025],[.050,.206,.11],[.078,.190,.07],[0,.167,.105],[-.078,.190,.07],[-.050,.206,.11]],2.56)
  relief([[-.19,.166,.022],[-.10,.148,.036],[0,.151,.044],[.10,.148,.036],[.19,.166,.022],[.13,.115,.024],[0,.106,.036],[-.13,.115,.024]],2.32)
  relief([[-.16,.145,.041],[0,.125,.055],[.16,.145,.041],[.10,.109,.039],[0,.097,.046],[-.10,.109,.039]],2.57)
  finish()
 }else if(id==='qingcheng'){
  const sill=Math.max(terrain(-.26,0),terrain(.26,0))+.06
  for(const x of [-.26,.26]){
   footing(x,0,.15,.25,sill);box(x,0,sill,.095,.16,.34,.51)
  }
  box(0,0,sill+.33,.66,.20,.09,.46);roof(0,0,sill+.42,.80,.36,.19)
  finish()
  const spirit=forestSnake(T,palette,terrain,sill)
  const flock=craneFlight(T,palette,sill)
  root.add(spirit.snake,flock)
  root.userData.animate=()=>{spirit.animate();flock.visible=palette.uWeather.value===14&&palette.uReach.value>.001}
 }else if(id==='emei'){
  const terrace=footing(-.09,0,.58,.42,.09)
  hall(-.09,0,terrace,.52,.33,.21);roof(-.09,0,terrace+.32,.42,.30,.13)
  footing(.27,.12,.18,.18,.18)
  for(let i=0;i<5;i++){
   const w=.21-i*.027,z=.18+i*.105
   box(.27,.12,z,w*.59,w*.59,.086,.63);roof(.27,.12,z+.075,w,w,.044)
  }
  beam([.27,.12,.68],[.27,.12,.79],.012,.32);finish()
 }else if(id==='kangding'){
  for(const [x,y,z,w] of [[-.27,.09,.11,.24],[.04,.16,.16,.28],[.29,.07,.09,.21],[-.10,-.15,.04,.28],[.20,-.14,.02,.22]]){
   const floor=footing(x,y,w,.19,z);hall(x,y,floor,w,.18,.14)
  }
  finish()
 }
 return root
}
