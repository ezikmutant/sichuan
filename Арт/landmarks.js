// Карта · отдельные миниатюры, тона и время общие с рельефом.
function addLandmarks(T,scene,palette,ground,render){
 const source=new Image(),second=new Image(),items=[]
 // Координаты на живописной основе 3072², ширина в долях листа и точка опоры по вертикали.
 const specs=[
  ['leshan',1606.5,1707.5,.045,.94], // урез воды
  ['zigong',1812,1800,.046,.86], // ровная площадка западнее русла
  ['tagong',1026,1452,.035,.89],
  ['jiuzhaigou',1703,649,.049,.89],
  ['chengdu',1818,1386,.040,.77], // вода под центральным пролётом
  ['sanxingdui',1712,1245,.042,.82],
  ['huanglong',1723,841,.041,.86],
  ['siguniang',1473,1217,.054,.72],
  ['tears',468,1360,.052,.77], // разрыв между склонами
  ['kangding',1256,1547,.039,.81],
  ['gongga',1136,1698,.048,.8],
  ['hailuo',1244,1733,.043,.82], // восточный склон
  ['yading',864,2017,.043,.81],
  ['emei',1468,1727,.035,.87],
  ['qingcheng',1524,1310,.039,.9]
 ]
 let hovered=null,visible=false,camera
 const ray=new T.Raycaster()
 function pump(g,t){
  const line=(x,y,X,Y,r,c='#494744')=>{
   g.strokeStyle=c;g.lineWidth=r;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
  }
  function beam(x,y,X,Y,r){
   line(x,y,X,Y,r);line(x-1,y-1,X-1,Y-1,r*.48,'#938b79')
   line(x+1,y,X+1,Y,1,'#615949')
  }
  g.clearRect(0,0,256,256)
  // Вышка, настил и подкосы у соляной скважины.
  for(let i=0;i<6;i++){
   const y=43+i*28,r=9+i*5
   beam(182-r,y,187+r,y+28,3);beam(182+r,y,177-r,y+28,3)
   beam(166-r,y,196+r,y-2,5)
  }
  for(const s of [-1,1])beam(182+s*6,24,182+s*39,216,8)
  beam(183,22,183,211,4)
  // Камни и крошка соли разбивают прямую линию настила.
  for(let i=0;i<65;i++){
   const x=10+i*3.6,y=218+4*Math.sin(i*.65)+2*Math.cos(i*1.6)
   line(x,y,x+6,y-2,3+i%6,['#716e69','#b0ada2','#e1dfd4','#99968d'][i%4])
  }
  beam(12,214,238,211,10);beam(34,221,225,222,5)
  beam(34,209,71,146,11);beam(71,146,83,212,10)
  const lift=32*(1-Math.cos(t*.46))
  line(76,132,180,33,2);line(180,33,195,36,2)
  line(195,36,195,181-lift,2);beam(195,179-lift,195,208-lift,7)
  g.save();g.translate(82,146);g.scale(.81,1)
  g.rotate(-lift/13)
  const n=source.width/2
  g.drawImage(source,n,0,n,n,-71,-73,142,142)
  g.restore()
  beam(61,210,96,146,12);beam(96,146,110,211,12)
  beam(78,146,107,146,12);line(93,146,100,146,7)
 }
 function build(){
  if(!source.naturalWidth||!second.naturalWidth||items.length)return
  specs.forEach(([id,x,y,width,top],i)=>{
   const u=x/3072,v=y/3072,img=i<4?source:second,k=i<4?i:i-4,cols=i<4?2:3
   const canvas=document.createElement('canvas'),s=canvas.width=canvas.height=i===1?256:384
   const g=canvas.getContext('2d',{willReadFrequently:true}),n=img.width/cols
   if(i===1)pump(g,0)
   else g.drawImage(img,k%cols*n,Math.floor(k/cols)*n,n,n,0,0,s,s)
   const map=new T.CanvasTexture(canvas)
   const hot={value:0},growth={value:0}
   const mat=new T.ShaderMaterial({transparent:true,depthWrite:true,
    uniforms:{...palette,artwork:{value:map},kind:{value:i},hot},
    vertexShader:`varying vec2 tile;
    void main(){tile=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 tile;
    uniform sampler2D artwork;
    uniform float kind,uFlow,hot,uDark;
    uniform vec3 uInk,uPaper,uWash,uRock,uRiver,uAccent;
    void main(){
     vec2 q=tile;
     float d=abs(q.x-.5),t=uFlow;


     if(kind==8.)q.y+=.005*sin(t*.71)*max(0.,1.-d*5.)*smoothstep(.2,.41,q.y);
     vec4 c=texture2D(artwork,q);
     float a=smoothstep(.15,.83,c.a);
     if(a<.018)discard;
     float l=dot(c.rgb,vec3(.27,.63,.1));
     float water=kind==3.?smoothstep(.56,.85,l)*(1.-smoothstep(.57,.72,q.y)):0.;
     l+=water*(.066*sin(q.y*58.+t*4.+sin(q.x*51.)*3.)+.035*sin(q.y*91.+t*5.+q.x*22.));
     if(kind==6.||kind==12.) l+=.026*sin(q.y*111.+t*1.5+q.x*7.)*max(0.,c.g-c.r)*9.;
     l=(l-.55)*(.75+.22*hot)+.50;
     vec3 tone=mix(uInk,uRock,smoothstep(.09,.39,l));
     tone=mix(tone,uWash,smoothstep(.36,.65,l));
     tone=mix(tone,uPaper,smoothstep(.62,.94,l));
     tone=mix(tone,uRiver,.12*water);
     if(kind==6.||kind==12.)tone=mix(tone,uRiver,.24*smoothstep(.03,.16,c.g-c.r));
     if(kind==13.||kind==14.)tone=mix(tone,uAccent,.13*smoothstep(.08,.27,c.r-c.b));

     if(kind==0.)tone=mix(tone,uPaper,.16*(1.-smoothstep(.1,.45,q.y))*(.5+.5*sin(q.x*7.+t*.42+q.y*11.)));
     tone=mix(tone,vec3(.009,.015,.022)+tone*vec3(.146,.194,.245),uDark);
     gl_FragColor=vec4(tone,a);
     #include <colorspace_fragment>
    }`})
   const model=id==='tagong'
   const plane=model?tagongModel(T,palette,map,hot):new T.Mesh(new T.PlaneGeometry(width,width,32,12).translate(0,width*(top-.5),0),mat)
   if(model)mat.dispose()
   plane.position.set(u-.5,.5-v,ground(u,v)-(model?.002:width*.042))
   plane.frustumCulled=false;plane.renderOrder=4;scene.add(plane)
   items.push({id,u,v,width,model,top,plane,hot,growth,g,map,last:-1})
  })
  if(world3D)render()
 }
 source.onload=second.onload=build
 source.src=landmarkSheet;second.src=reliefSheet
 // Нижняя кромка входит в склон. Середину и верх архитектуры не деформируем.
 function seat(o,scale,angle){
  const geom=o.plane.geometry,{position}=geom.attributes
  const ca=Math.cos(angle),sa=Math.sin(angle),w=o.width*scale
  const bridge=o.id==='tears'||o.id==='chengdu'
  const m=camera.matrixWorld.elements
  const lift=.56*(1.-m[6])
  o.plane.position.z=ground(o.u,o.v)-w*.025
  for(let i=0;i<33;i++){
   const dx=(i/32-.5)*w
   const z=ground(o.u+ca*dx,o.v+sa*dx)
   const drop=Math.min(0,z-o.plane.position.z-w*.027)
   for(let j=0;j<=12;j++){
    const n=j*33+i,y=o.top-j/12,dy=y*w
    const f=Math.max(0,Math.min(1,1-y/.29))
    const foot=(bridge&&Math.abs(i-16)<6?0:drop)*f*f*(3-2*f)
    const depth=lift*Math.max(0,dy)
    position.setXYZ(n,dx*m[0]+dy*m[4]+depth*m[8],dx*m[1]+dy*m[5]+depth*m[9],dy*m[6]+depth*m[10]+foot)
   }
  }
  position.needsUpdate=true
  geom.computeBoundingSphere()
 }
 function update(reveal,cam){
  camera=cam
  const f=Math.min(1,reveal/.49),growth=f*f*(3-2*f)
  visible=growth>.38
  for(const o of items){
   o.plane.visible=growth>.02;o.growth.value=growth;o.hot.value=hovered===o?1:0
   if(!o.plane.visible)continue
   if(o.model)o.plane.scale.setScalar(o.width*growth)
   else if(o.angle!==azimuth||o.zoom!==growth||o.tilt!==tilt){
    seat(o,growth,azimuth*Math.PI/180);o.angle=azimuth;o.zoom=growth;o.tilt=tilt
   }
   const t=palette.uFlow.value
   if(o.id==='zigong'&&o.plane.visible&&Math.abs(t-o.last)>.065){
    pump(o.g,t);o.map.needsUpdate=true;o.last=t
   }
  }
 }
 update.quiet=()=>visible?items.map(o=>[o.u,o.v,o.width*o.growth.value]):[]
 // Проверяем линию видимости только при попадании в силуэт.
 function buried(point){
  const d=ray.ray.direction
  if(d.z<-.9999)return ground(point.x+.5,.5-point.y)>point.z
  for(let s=0;point.z-d.z*s<.147;s+=.0015){
   if(ground(point.x+.5-d.x*s,.5-point.y+d.y*s)>point.z-d.z*s+.0002)return true
  }
  return false
 }
 update.hit=(x,y,hover=false)=>{
  let hit=null
  if(visible&&world3D&&Number.isFinite(x)&&Number.isFinite(y)){
   ray.setFromCamera({x:x/w()*2-1,y:1-y/h()*2},camera)
   let closest=Infinity
   for(const o of items){
    if(!o.plane.visible)continue
    for(const result of ray.intersectObject(o.plane,false)){
     if(result.distance>=closest)break
     if(!o.model){
      const X=result.uv.x,Y=1-result.uv.y,s=o.g.canvas.width
      const spokes=o.id==='zigong'&&Math.hypot((X-.32)/.81,Y-.57)<.28
      if(!spokes&&o.g.getImageData(X*s,Y*s,1,1).data[3]<64)continue
     }
     if(!buried(result.point)){hit=o;closest=result.distance}
     break
    }
   }
  }
  if(hover&&hovered!==hit){hovered=hit;if(world3D)render()}
  return hit?.id
 }
 return update
}
