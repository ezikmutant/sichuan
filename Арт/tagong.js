// Объёмная ступа. Масштаб модели в долях ширины миниатюры, Z направлена вверх.
// Развёртка граней следует рисунку Тагуна на первом листе.
function tagongModel(T,palette,map){
 const xyz=[],uv=[],faces=[],cloth=[],shade=[]
 function quad(a,b,c,d,light=1,wind=0){
  const n=xyz.length/3
  for(const [x,y,z,s,t,f] of [a,b,c,d]){
   xyz.push(x,y,z);uv.push(s/627,1-t/627);cloth.push(wind*(f||0));shade.push(light)
  }
  faces.push(n,n+1,n+2,n,n+2,n+3)
 }
 function ring(r,t,R,b,N=4){
  const point=(i,w,row,dx)=>{
   const a=2*Math.PI*i/N-Math.PI/4
   const radius=w/(627*(N===4?Math.SQRT1_2:1))
   return [radius*Math.cos(a),radius*Math.sin(a),(560-row)/627,322+dx*w,row>556?548:row]
  }
  for(let i=0;i<N;i++){
   const a=2*Math.PI*i/N-Math.PI/4+Math.PI/N
   const u=N===4?-1:Math.cos(a-Math.PI/N),v=N===4?1:Math.cos(a+Math.PI/N)
   const A=point(i,r,t,u),B=point(i+1,r,t,v),C=point(i+1,R,b,v),D=point(i,R,b,u)
   quad(A,B,C,D,b>600?-1:.88-.20*Math.cos(a)-.10*Math.sin(a))
   quad([0,0,A[2],322,t],A,B,[0,0,A[2],322,t],N===4?-2:1.04)
  }
 }
 // Низ фундамента уходит под сетку гор, верхние площадки остаются горизонтальными.
 for(const row of [[161,526,168,934],[165,515,165,526],[125,493,125,515],[97,473,98,493],[76,450,78,473],[68,427,68,450],[90,409,90,427],[83,397,83,409]])ring(...row)
 const bowl=[[31,269],[55,276],[78,293],[91,326],[90,365],[80,397]]
 for(let i=1;i<bowl.length;i++)ring(...bowl[i-1],...bowl[i],32)
 ring(46,235,46,271);ring(51,227,51,235)
 for(let i=0;i<10;i++)ring(6+i*4,87+i*14,12+i*4,101+i*14,24)
 ring(2,69,9,87,16)
 for(const side of [-1,1]){
  const X=side*.397
  for(let j=0;j<6;j++){
   const P=(i,z)=>[X+.006*Math.cos(i*Math.PI/3),.006*Math.sin(i*Math.PI/3),z,side<0?72:570,419]
   quad(P(j,-.55),P(j+1,-.55),P(j+1,.475),P(j,.475),.65)
  }
  function line(f,lower){
   const z=.689-.26*f-.075*Math.sin(f*Math.PI)
   return [side*(.04+f*.357),0,z-lower,side<0?72:570,421,lower/.054]
  }
  for(let i=0;i<10;i++){
   const a=i/10,b=a+.1
   quad(line(a,0),line(b,0),line(b,.006),line(a,.006),.58)
   const flag=(x,y)=>{const p=line(x,y);p[3]=side<0?139:495;p[4]=294;return p}
   quad(flag(a,0),flag(b-.012,0),flag(b-.012,.054),flag(a,.054),[.84,1.3,.96,1.5][i%4],1)
  }
 }
 const geo=new T.BufferGeometry()
 for(const [key,data,n] of [['position',xyz,3],['uv',uv,2],['cloth',cloth,1],['shade',shade,1]])geo.setAttribute(key,new T.Float32BufferAttribute(data,n))
 geo.setIndex(faces)
 const mat=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:true,uniforms:{...palette,artwork:{value:map}},
 vertexShader:`${tagongWindGLSL}
 attribute float cloth,shade;uniform float uFlow,uWeather,uReach;uniform vec3 uSite;varying float light,flag;varying vec3 localPos;varying vec2 tile;
 void main(){vec3 p=position;localPos=p;tile=uv;flag=cloth;light=shade;
 p.y+=cloth*.018*sin(p.x*24.+uFlow*1.7);p.z+=cloth*.005*sin(p.x*34.+uFlow*2.);
 if(uWeather==8.){
  float gust=gustAt((modelMatrix*vec4(position,1.)).xy+.5-uSite.xy)*uReach;
  float flap=sin(p.x*39.-uWeatherTime*14.);
  p.x+=cloth*gust*.023;p.y+=cloth*gust*(.048+.015*flap);p.z+=cloth*gust*(.033+.013*flap);
 }
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`uniform sampler2D artwork;uniform vec3 uInk,uPaper,uWash,uRock,uAccent;uniform float uDark;
 varying vec2 tile;varying float light,flag;varying vec3 localPos;
 void main(){
 vec3 c=texture2D(artwork,tile).rgb;
 float l=(dot(c,vec3(.27,.63,.1))-.5)*.88+.49;
 l*=light;
 if(light<0.){
   vec2 xy=localPos.xy;
   float grain=fract(sin(dot(floor(localPos*350.),vec3(13.13,71.9,22.17)))*4197.);
   l=.69+.07*grain;
   if(light> -1.5){
    float row=localPos.z*28.;
    float col=(xy.x+xy.y)*14.+floor(row)*.5;
    float seam=max(smoothstep(.88,.98,fract(row)),smoothstep(.93,.99,fract(col)));
    l=.54+.085*grain-.13*seam-.08*step(abs(xy.y),abs(xy.x));
   }
 }
 vec3 tone=mix(uInk,uRock,smoothstep(.04,.44,l));
 tone=mix(tone,uWash,smoothstep(.42,.7,l));tone=mix(tone,uPaper,smoothstep(.68,.98,l));
 tone=mix(tone,uAccent,.16*smoothstep(.0,.3,flag));
 tone=mix(tone,vec3(.009,.015,.022)+tone*vec3(.146,.194,.245),uDark);
  gl_FragColor=vec4(tone,1.);
 #include <colorspace_fragment>
 }`})
 mat.forceSinglePass=true
 return new T.Mesh(geo,mat)
}
