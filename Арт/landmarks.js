// Карта · отдельные миниатюры, тона и время общие с рельефом.
function addLandmarks(T,scene,palette,ground,render){
 const source=new Image(),second=new Image(),items=[]
 // Координаты на живописной основе 3072², ширина в долях листа.
 const specs=[
  ['leshan',1582,1750,.030], // урез воды
  ['zigong',1812,1800,.046], // ровная площадка западнее русла
  ['tagong',1026,1452,.035],
  ['jiuzhaigou',1703,649,.049],
  ['chengdu',1818,1386,.040], // вода под центральным пролётом
  ['sanxingdui',1712,1245,.042],
  ['huanglong',1723,841,.041],
  ['siguniang',1473,1217,.054],
  ['tears',468,1360,.052], // разрыв между склонами
  ['kangding',1256,1547,.039],
  ['gongga',1136,1698,.048],
  ['hailuo',1215,1729,.043], // восточный склон
  ['yading',864,2017,.058],
  ['emei',1468,1727,.035],
  ['qingcheng',1524,1310,.039]
 ]
 let hovered=null,visible=false,camera
 const ray=new T.Raycaster()
 function build(){
  if(!source.naturalWidth||!second.naturalWidth||items.length)return
  specs.forEach(([id,x,y,width],i)=>{
   const u=x/3072,v=y/3072,img=i<4?source:second,k=i<4?i:i-4,cols=i<4?2:3
   const building=['sanxingdui','zigong','chengdu','tears','kangding','emei','qingcheng'].includes(id)
   const growth={value:0}
   const floor=ground(u,v)
   const terrain=(dx,dy)=>(ground(u+dx*width,v-dy*width)-floor)/width
   let plane
   if(building){
    plane=architectureModel(T,id,palette,terrain)
   }else{
    const canvas=document.createElement('canvas'),s=canvas.width=canvas.height=384
    const g=canvas.getContext('2d')
    const n=img.width/cols
    g.drawImage(img,k%cols*n,Math.floor(k/cols)*n,n,n,0,0,s,s)
    const map=new T.CanvasTexture(canvas)
    switch(id){
     case 'leshan': {
      const angle=Math.PI/3,cs=Math.cos(angle),sn=Math.sin(angle)
      plane=leshanModel(T,palette,map,(x,y)=>terrain(x*cs-y*sn,x*sn+y*cs))
      plane.rotation.z=angle
      break
     }
     case 'tagong': plane=tagongModel(T,palette,map);break
     case 'gongga':
     case 'siguniang':
     case 'yading': plane=mountainPeaks(T,id,palette,terrain,map);break
     case 'hailuo': plane=hailuoGlacier(T,palette,terrain,map,growth);break
     case 'jiuzhaigou':
     case 'huanglong': plane=waterscapeModel(T,id,palette,terrain,map);break
    }
   }
   const inset=id==='tagong'?.002:0
   plane.position.set(u-.5,.5-v,floor-inset)
   plane.frustumCulled=false;plane.renderOrder=.8;scene.add(plane)
   items.push({id,u,v,width,plane,growth})
  })
  if(world3D)render()
 }
 source.onload=second.onload=build
 source.src=landmarkSheet;second.src=reliefSheet
 function update(reveal,cam){
  camera=cam
  const f=Math.min(1,reveal/.49),growth=f*f*(3-2*f)
  visible=growth>.38
  for(const o of items){
   const permanent=o.id==='yading'&&document.body.dataset.layout!=='moon'&&!document.body.hasAttribute('data-dream')
   o.plane.visible=permanent||growth>.02;o.growth.value=permanent?1:growth
   if(!o.plane.visible)continue
   if(['hailuo','yading','siguniang','gongga'].includes(o.id))o.plane.scale.setScalar(o.width)
   else if(o.id==='leshan'){o.plane.scale.setScalar(o.width);o.plane.material.uniforms.reveal.value=growth}
   else{o.plane.scale.setScalar(o.width*growth);o.plane.userData.animate?.(palette.uFlow.value,scale)}
  }
 }
 // Общая точка опоры миниатюры и её экранного знака в координатах рельефа.
 const anchors=new Map(specs.map(([id,x,y])=>{
  const u=x/3072,v=y/3072
  return [id,[u,v,ground(u,v)]]
 }))
 update.anchor=id=>anchors.get(id)
 const projected=new T.Vector3()
 update.clearance=id=>{
  const item=items.find(o=>o.id===id)
  const box=item?.plane.userData.labelClearance
  if(!visible||!camera||!box||!item.plane.visible)return null
  const rect=[Infinity,Infinity,-Infinity,-Infinity]
  for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
   projected.set(x,y,z).applyMatrix4(item.plane.matrixWorld).project(camera)
   const sx=(1+projected.x)*w()/2,sy=(1-projected.y)*h()/2
   rect[0]=Math.min(rect[0],sx);rect[1]=Math.min(rect[1],sy)
   rect[2]=Math.max(rect[2],sx);rect[3]=Math.max(rect[3],sy)
  }
  return rect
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
  if(camera&&world3D&&Number.isFinite(x)&&Number.isFinite(y)){
   ray.setFromCamera({x:x/w()*2-1,y:1-y/h()*2},camera)
   let closest=Infinity
   for(const o of items){
    if(!o.plane.visible||(!visible&&o.id!=='yading'))continue
    for(const result of ray.intersectObject(o.plane,true)){
     if(result.distance>=closest)break
     if(!buried(result.point)){hit=o;closest=result.distance}
     break
    }
   }
  }
  if(hover&&hovered!==hit){
   if(hovered)document.querySelector('#marks [data-id="'+hovered.id+'"]')?.classList.remove('objectHover')
   hovered=hit
   if(hit)document.querySelector('#marks [data-id="'+hit.id+'"]')?.classList.add('objectHover')
   if(world3D)render()
  }
  return hit?.id
 }
 return update
}
