// Хайлоугоу. Вершины заданы в долях ширины миниатюры, Z — вверх.
function hailuoGlacier(T,palette,ground,painting,reveal){
 // Находим направление спуска на всём протяжении языка, сглаживая локальные ступеньки ЦМР.
 let bearing=0,largestDrop=-Infinity
 for(let i=0;i<32;i++){
  const angle=i*Math.PI/16,dx=Math.cos(angle),dy=Math.sin(angle)
  let drop=0
  for(const r of [.22,.35,.47])drop+=ground(-r*dx,-r*dy)-ground(r*dx,r*dy)
  if(drop>largestDrop){largestDrop=drop;bearing=angle}
 }
 const dx=Math.cos(bearing),dy=Math.sin(bearing)
 const pos=[],tiles=[],crevasses=[],faces=[]
 const rows=52,cols=26
 function vertex(x,y,z,u,v,shade){
  pos.push(x,y,z);tiles.push(u,v);crevasses.push(shade)
  return crevasses.length-1
 }
 for(let row=0;row<=rows;row++){
  const t=row/rows
  const bend=.072*Math.sin(2*Math.PI*t-.43)
  const width=.12+.15*Math.sin(Math.PI*t)+.047*Math.cos(t*9.)
  for(let col=0;col<=cols;col++){
   const u=col/cols*2-1,belly=1-u*u
   const along=t-.5+.13*t**4*belly
   const cross=bend+u*width*(1+.07*Math.sin(t*21.+u*2))
   const x=along*dx-cross*dy,y=along*dy+cross*dx
   // Дугообразные поперечные расселины в геометрии, самые глубокие на перегибе ледопада.
   const phase=7.6*t+.66*u*u+.18*Math.sin(u*6.+t*9.)
   const split=Math.pow(.5+.5*Math.cos(2*Math.PI*phase),5)
   const ridge=.5+.5*Math.sin(19*u+2*Math.sin(t*8.))
   const ice=.048+belly*(.093+.084*(1-t)+.048*ridge)-.061*split*(.32+.68*belly)
   vertex(x,y,ground(x,y)+ice,.16+.67*col/cols,.18+.57*(1-t),split)
   if(row&&col){
    const d=row*(cols+1)+col,a=d-cols-2
    faces.push(a,a+cols+1,d,a,d,a+1)
   }
  }
 }
 // Неровный обрыв у языка и борта уходят под поверхность горы.
 const boundary=[]
 for(let c=0;c<=cols;c++)boundary.push(c)
 for(let r=1;r<=rows;r++)boundary.push(r*(cols+1)+cols)
 for(let c=cols-1;c>=0;c--)boundary.push(rows*(cols+1)+c)
 for(let r=rows-1;r>0;r--)boundary.push(r*(cols+1))
 const foot=boundary.map(k=>{
  const x=pos[3*k],y=pos[3*k+1]
  return vertex(x,y,ground(x,y)-.036,tiles[2*k],tiles[2*k+1]-.08,.78)
 })
 boundary.forEach((a,i)=>{
  const j=(i+1)%boundary.length,b=boundary[j]
  faces.push(a,b,foot[j],a,foot[j],foot[i])
 })
 const geometry=new T.BufferGeometry()
 for(const [name,data,size] of [['position',pos,3],['uv',tiles,2],['crack',crevasses,1]]){
  geometry.setAttribute(name,new T.Float32BufferAttribute(data,size))
 }
 geometry.setIndex(faces);geometry.computeVertexNormals()
 const material=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:true,
  uniforms:{...palette,painting:{value:painting},reveal},
  vertexShader:`attribute float crack;varying float split;varying vec3 slope;varying vec2 tile;
   void main(){tile=uv;split=crack;slope=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D painting;uniform vec3 uRock,uWash,uPaper,uRiver;uniform float uDark,reveal;
   varying float split;varying vec3 slope;varying vec2 tile;
   void main(){
    vec4 brush=texture2D(painting,tile);
    float ink=mix(.63,brush.g,brush.a);
    float light=dot(normalize(slope),normalize(vec3(-.48,-.31,.82)));
    float snow=clamp(.19+.57*ink+.23*light-.48*split,.04,.94);
    vec3 tone=mix(mix(uRock,uRiver,.38),mix(uWash,uPaper,.82),snow);
    vec3 moon=mix(mix(uRock,uRiver,.38),mix(uWash,uPaper,.82)*.29,snow);
    tone=mix(tone,vec3(.009,.015,.022)+moon*vec3(.146,.194,.245),uDark);
    gl_FragColor=vec4(tone,reveal);
    #include <colorspace_fragment>
   }`})
 material.forceSinglePass=true
 return new T.Mesh(geometry,material)
}
