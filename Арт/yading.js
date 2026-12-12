// Художественные профили горных массивов. Основание каждого следует сетке рельефа.
function mountainPeaks(T,id,palette,ground,painting){
 const profiles={
  gongga:[
   {x:-.22,y:.01,h:.28,rx:.34,ry:.20,turn:-.32},
   {x:.045,y:.09,h:.77,rx:.37,ry:.34,turn:.61},
   {x:.27,y:-.09,h:.25,rx:.23,ry:.22,turn:.86}
  ],
  siguniang:[
   {x:-.38,y:-.13,h:.34,rx:.20,ry:.23,turn:-.47},
   {x:-.15,y:.09,h:.41,rx:.20,ry:.26,turn:.74},
   {x:.11,y:-.06,h:.48,rx:.21,ry:.23,turn:-.27},
   {x:.33,y:.17,h:.62,rx:.21,ry:.25,turn:1.04}
  ],
  yading:[
   {x:-.27,y:-.09,h:.38,rx:.28,ry:.26,turn:-.55},
   {x:.02,y:.20,h:.54,rx:.31,ry:.27,turn:.24},
   {x:.29,y:-.08,h:.40,rx:.23,ry:.34,turn:1.04}
  ]
 }
 const peaks=profiles[id]
 for(const p of peaks)p.base=ground(p.x,p.y)
 const positions=[],tiles=[],snows=[],faces=[],nx=64,ny=48
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/ny,x=(u-.5)*1.24,y=(v-.5)*1.08
  const bed=ground(x,y)
  const foot=Math.max(0,1-(x/.61)**2-(y/.53)**2)
  let height=bed-.025+.12*foot,snow=0
  for(const p of peaks){
   const X=x-p.x,Y=y-p.y
   const a=(X*Math.cos(p.turn)+Y*Math.sin(p.turn))/p.rx
   const b=(-X*Math.sin(p.turn)+Y*Math.cos(p.turn))/p.ry
   const r=Math.hypot(a,b),angle=Math.atan2(b,a)
   const ridge=r*(1+.15*Math.cos(angle*3.)+.08*Math.sin(angle*5.+r*5.))
   const rise=Math.max(0,1-ridge)
   if(!rise)continue
   const z=p.base+p.h*rise+.026*Math.sin(b*13.+a*5.)*r*rise
   if(z>height){height=z;snow=Math.min(1,Math.max(0,(rise-.30)*1.85+.11*Math.cos(angle*4.)))}
  }
  positions.push(x,y,height);tiles.push(u,v);snows.push(snow)
  if(i&&j){const d=j*(nx+1)+i,a=d-nx-2;faces.push(a,a+1,d,a,d,d-1)}
 }
 const geo=new T.BufferGeometry()
 for(const [name,arr,size] of [['position',positions,3],['uv',tiles,2],['snow',snows,1]])geo.setAttribute(name,new T.Float32BufferAttribute(arr,size))
 geo.setIndex(faces);geo.computeVertexNormals()
 const material=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...palette,painting:{value:painting}},
  vertexShader:`attribute float snow;varying float cap;varying vec3 slope;varying vec2 tile;
   void main(){tile=uv;cap=snow;slope=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D painting;uniform vec3 uRock,uWash,uPaper,uInk;uniform float uWeather,uReach,uWeatherTime,uDark;
   varying float cap;varying vec3 slope;varying vec2 tile;
   void main(){
    vec4 brush=texture2D(painting,.18+tile*.65);float grain=mix(.56,brush.g,brush.a);
    vec3 n=normalize(slope);float lit=dot(n,normalize(vec3(-.44,-.38,.81)));
    float cover=smoothstep(.15,.80,cap+.31*(grain-.50)+.14*n.z);
    vec3 rock=mix(uRock,uWash,clamp(.19+.38*lit+.25*grain,0.,1.));
    vec3 frost=mix(uWash,uPaper,clamp(.52+.33*lit+.16*grain,0.,1.));
    vec3 c=mix(rock,frost,cover);
    // В лунном свете снег сохраняет фактуру, но его блики остаются в тоне рельефа.
    vec3 moon=mix(rock*.72,frost*.36,cover);
    c=mix(c,vec3(.009,.015,.022)+moon*vec3(.146,.194,.245),uDark);
    if(${id==='yading'?'uWeather==13.':'false'}){
     float light=.55+.45*cos(uWeatherTime*1.35-tile.x*6.-tile.y*2.);
     c=mix(c,mix(uPaper,vec3(.088,.13,.17),uDark),cover*uReach*(.22+.56*light));
    }
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
 return new T.Mesh(geo,material)
}
