// Барельеф на существующей сетке горы. Локальная ось +Y идёт вверх по берегу.
function leshanModel(T,palette,map,terrain){
 const widthSteps=64,heightSteps=82,positions=[],tiles=[],blend=[],indices=[]
 function dome(x,y,cx,cy,rx,ry){
  return Math.sqrt(Math.max(0,1-((x-cx)/rx)**2-((y-cy)/ry)**2))
 }
 const ease=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
 for(let j=0;j<=heightSteps;j++){
  const v=.155+.79*j/heightSteps,height=(.925-v)*.94
  const shoulder=height*.98
  for(let i=0;i<=widthSteps;i++){
   const u=.22+.62*i/widthSteps,x=u-.5
   const edge=ease(.22,.37,u)*(1-ease(.68,.84,u))*ease(.155,.245,v)*(1-ease(.895,.945,v))
   let depth=.045+.13*dome(u,v,.53,.52,.161,.182)
   depth=Math.max(depth,.08+.17*dome(u,v,.529,.321,.071,.091))
   depth+=.040*dome(u,v,.529,.338,.017,.027)
   for(const side of [-1,1]){
    const leg=.53+side*.126
    depth=Math.max(depth,.08+.22*dome(u,v,leg,.710,.082,.143),
     .08+.22*dome(u,v,leg,.832,.077,.089),.10+.24*dome(u,v,leg,.883,.069,.032),
     .11+.20*dome(u,v,.53+side*.13,.617,.054,.045),
     .075+.12*dome(u,v,.53+side*.125,.528,.046,.105))
   }
   const y=shoulder-depth*edge,rock=terrain(x,y)
   const rise=Math.max(.012,height-rock+.07*depth)
   const z=rock-.012+edge*(rise+.012)
   positions.push(x,y,z);tiles.push(u,1-v);blend.push(edge)
   if(i&&j){const d=j*(widthSteps+1)+i,a=d-widthSteps-2;indices.push(a,d-1,d,a,d,a+1)}
  }
 }
 const geo=new T.BufferGeometry()
 for(const [name,list,count] of [['position',positions,3],['uv',tiles,2],['edge',blend,1]])geo.setAttribute(name,new T.Float32BufferAttribute(list,count))
 geo.setIndex(indices);geo.computeVertexNormals()
 return new T.Mesh(geo,new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:true,
 uniforms:{...palette,artwork:{value:map},reveal:{value:1}},
 vertexShader:`attribute float edge;varying float coverage;varying vec2 tile;varying vec3 norm;
 void main(){tile=uv;coverage=edge;norm=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform sampler2D artwork;uniform vec3 uInk,uRock,uWash,uPaper;uniform float uDark,reveal,uWeather,uReach,uWeatherTime;
 varying float coverage;varying vec2 tile;varying vec3 norm;
 void main(){
  vec4 art=texture2D(artwork,tile);float a=coverage*art.a*reveal;if(a<.03)discard;
  float l=(dot(art.rgb,vec3(.27,.63,.1))-.50)*.82+.49;
  l+=.075*dot(normalize(norm),normalize(vec3(-.6,-.36,.74)));
  vec3 tone=mix(uInk,uRock,smoothstep(.08,.40,l));tone=mix(tone,uWash,smoothstep(.36,.67,l));
  tone=mix(tone,uPaper,smoothstep(.63,.94,l));
  tone=mix(tone,vec3(.009,.015,.022)+tone*vec3(.146,.194,.245),uDark);
  if(uWeather==2.){
   float t=uWeatherTime;
   float folds=.045*norm.y+.024*sin(tile.x*33.+t*.7);
   float path=(tile.y+folds)*6.8-t*1.75;
   float band=cos(path),light=smoothstep(.35,.99,band);
   float figure=coverage*(1.-smoothstep(.10,.24,abs(tile.x-.53)));
   float wash=uReach*figure;
   tone=mix(tone,mix(uRock,vec3(.045,.086,.096),uDark),wash*.62*smoothstep(.15,.94,cos(path+.99)));
   tone=mix(tone,mix(vec3(.94,.88,.67),vec3(.47,.65,.63),uDark),wash*light*(.34+.48*l));
  }
  gl_FragColor=vec4(tone,a);
  #include <colorspace_fragment>
 }`}))
}
