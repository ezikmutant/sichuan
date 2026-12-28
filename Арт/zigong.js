window.zigongHand=function scrollHand(g,x,y,k,alpha){
 g.save();g.translate(x,y);g.rotate(.72);g.scale(k*.97,k*.97)
 g.lineCap='round';g.lineJoin='round';g.globalAlpha=alpha
 const ink='#872d32',paper='#fbf4df'
 function path(d,fill,stroke=ink,w=1){
  const shape=new Path2D(d)
  if(fill){g.fillStyle=fill;g.fill(shape)}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(shape)}
 }
  // Упрощённое вертикальное изображение руки, белые прорези на красном.
  path('M7 27 C4 23 2 17 2 13 L0 3 Q0 -3 4 0 L9 12 Q9 8 13 10 Q16 8 18 12 Q23 10 24 16 Q28 20 24 27 L26 32 13 36 Z',ink,paper,1.8)
  path('M9 12 L12 18 M14 11 L16 16 M19 13 L20 16 M4 17 Q8 17 12 23 M9 31 L25 26',null,paper,1.25)
  path('M12 32 L26 27 28 31 14 36 Z',ink,paper,1.25)
  path('M-3 -4 L-6 -7 M2 -5 L3 -9 M-6 2 L-10 3',null,ink,1.2)
 g.restore()
};
window.zigongFar="data:image/webp;base64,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";
/* Солевары.riv · 15 кадров/с · Снять-движение.cjs */
window.zigongPose=(function(){
 const frames=[[99,94,-0.0524,-0.1047,55,50,58,77,221,94,0.1047,-0.1396,243,79,-0.9599],[98.91,94.09,-0.0564,-0.1064,55,50.59,58.18,76.73,221.13,94.04,0.1075,-0.1408,243.27,78.95,-0.957],[98.64,94.36,-0.0686,-0.1117,55,52.39,58.74,75.89,221.53,94.18,0.116,-0.1446,244.08,78.8,-0.9478],[98.23,94.77,-0.0881,-0.12,55,55.27,59.65,74.52,222.19,94.4,0.1302,-0.1507,245.45,78.54,-0.9327],[97.78,95.22,-0.1115,-0.1301,55,58.84,60.84,72.74,223.04,94.68,0.1496,-0.159,247.27,78.2,-0.9127],[97.39,95.61,-0.1345,-0.1399,55,62.48,62.14,70.8,223.99,95,0.173,-0.1686,249.41,77.8,-0.8899],[97.14,95.86,-0.1533,-0.148,55,65.62,63.38,68.93,224.91,95.3,0.1987,-0.1785,251.64,77.38,-0.8667],[97.01,95.99,-0.1662,-0.1535,55,67.95,64.43,67.36,225.7,95.57,0.2246,-0.1878,253.75,76.98,-0.8457],[96.96,96.02,-0.1731,-0.1565,55,69.39,65.22,66.17,226.32,95.77,0.2488,-0.1957,255.58,76.64,-0.8284],[96.64,96.21,-0.1747,-0.1569,55,69.98,65.73,65.41,226.73,95.91,0.2698,-0.2019,257.04,76.37,-0.8156],[95.99,96.58,-0.1781,-0.1524,55.02,70.09,65.97,65.04,226.95,95.98,0.287,-0.2062,258.08,76.17,-0.8073],[95.06,97.11,-0.1863,-0.1416,55.11,70.49,65.96,64.8,227.01,96,0.2999,-0.2086,258.73,76.05,-0.8033],[93.95,97.74,-0.1982,-0.1247,55.27,71.21,65.62,63.19,227.18,96,0.3085,-0.2094,258.99,76,-0.8036],[92.82,98.39,-0.2118,-0.1021,55.49,72.21,64.96,60.04,227.57,96,0.3132,-0.209,259.05,75.93,-0.8099],[91.81,98.97,-0.2244,-0.075,55.76,73.42,64.1,55.98,228.17,96,0.314,-0.2078,259.3,75.63,-0.8223],[91,99.43,-0.2344,-0.0453,56.04,74.7,63.26,51.96,228.87,96,0.3106,-0.2058,259.73,75.09,-0.8395],[90.43,99.75,-0.2409,-0.0149,56.32,75.93,62.59,48.81,229.57,96,0.303,-0.2032,260.32,74.35,-0.8588],[90.1,99.94,-0.244,0.014,56.55,77,62.18,46.83,230.17,96,0.2936,-0.2004,260.98,73.52,-0.8769],[90,100,-0.2436,0.0399,56.74,77.85,62.01,46.03,230.61,96,0.2856,-0.1977,261.62,72.72,-0.8913],[90.04,99.87,-0.2373,0.0619,56.88,78.46,61.91,46.03,230.88,96,0.2808,-0.1954,262.17,72.03,-0.9012],[90.17,99.49,-0.2249,0.0793,56.96,78.84,61.48,46.17,231,96,0.2793,-0.1937,262.59,71.51,-0.9064],[90.36,98.91,-0.2077,0.092,57,78.99,60.73,46.42,230.96,95.96,0.2767,-0.1926,262.86,71.18,-0.9079],[90.58,98.25,-0.1884,0.1003,57,78.79,59.73,46.76,230.76,95.76,0.269,-0.192,262.98,71.02,-0.9157],[90.78,97.67,-0.1703,0.1042,57,77.81,58.66,47.11,230.41,95.41,0.2562,-0.1908,262.93,70.97,-0.9342],[90.91,97.26,-0.1559,0.1038,57,76.04,57.67,47.44,229.91,94.91,0.2389,-0.1811,262.34,70.71,-0.9623],[90.98,97.05,-0.146,0.0965,57,73.57,56.88,47.71,229.3,94.3,0.2185,-0.1617,261.15,70.19,-0.9971],[91.01,96.99,-0.1407,0.0816,57,70.58,56.35,47.88,228.63,93.63,0.197,-0.1339,259.41,69.43,-1.034],[91.31,96.86,-0.1393,0.0599,57,67.38,56.06,47.98,227.97,92.97,0.1764,-0.1008,257.27,68.49,-1.0681],[92.03,96.53,-0.132,0.0333,57,64.27,56,48.03,227.37,92.37,0.1583,-0.067,254.95,67.48,-1.0962],[93.14,96.03,-0.1148,0.0048,57,61.52,56,48.68,226.87,91.87,0.1437,-0.0367,252.7,66.49,-1.1166],[94.55,95.39,-0.0888,-0.0225,57,59.29,56,50.24,226.48,91.48,0.1329,-0.0125,250.72,65.63,-1.1291],[96.13,94.67,-0.0572,-0.0461,57,57.64,56,52.61,226.21,91.21,0.1259,0.0045,249.14,64.94,-1.1343],[97.71,93.95,-0.0247,-0.0645,57,56.57,56,55.58,226.05,91.05,0.1226,0.0143,248,64.44,-1.1322],[99.13,93.31,0.0043,-0.0775,57,56.06,56,58.75,226,91,0.1197,0.0175,247.3,64.13,-1.1217],[100.29,92.78,0.027,-0.0849,57.05,55.84,56,61.74,225.58,90.93,0.0991,0.0157,247.01,64.01,-1.1033],[101.15,92.39,0.0424,-0.0873,57.44,54.53,56,64.25,224.33,90.72,0.0614,0.0104,246.8,64.36,-1.0792],[101.7,92.14,0.0506,-0.0875,58.16,52.13,56,66.13,222.66,90.44,0.0194,0.0014,245.92,65.94,-1.0535],[101.97,92.01,0.0522,-0.0883,58.96,49.46,56,67.35,221.18,90.2,-0.0134,-0.0109,244.57,68.38,-1.0304],[101.98,92.01,0.0491,-0.0896,59.59,47.37,56,67.93,220.28,90.05,-0.0312,-0.0261,243.25,70.75,-1.0126],[101.84,92.1,0.0417,-0.0914,59.93,46.24,56.01,68.06,220,90,-0.0347,-0.0433,242.37,72.33,-1.001],[101.57,92.29,0.0302,-0.0936,59.99,46.01,56.13,68.57,220.03,90.12,-0.0285,-0.0612,242.01,72.97,-0.9955],[101.17,92.56,0.0158,-0.0959,59.71,46.23,56.35,69.58,220.13,90.5,-0.0139,-0.0787,242.02,73.14,-0.9945],[100.69,92.87,-0.0001,-0.0981,59.06,46.76,56.67,71.01,220.28,91.11,0.0078,-0.0948,242.13,73.78,-0.9913],[100.21,93.19,-0.0155,-0.1001,58.12,47.51,57.03,72.61,220.46,91.85,0.0333,-0.1087,242.31,74.87,-0.9851],[99.78,93.48,-0.0288,-0.1018,57.09,48.33,57.37,74.15,220.65,92.59,0.0581,-0.1202,242.53,76.18,-0.9774],[99.43,93.71,-0.0394,-0.1031,56.18,49.06,57.65,75.42,220.8,93.21,0.0788,-0.1289,242.73,77.4,-0.9699],[99.19,93.88,-0.0468,-0.104,55.51,49.59,57.85,76.32,220.92,93.66,0.0935,-0.135,242.88,78.31,-0.9643],[99.04,93.97,-0.051,-0.1046,55.12,49.9,57.96,76.84,220.98,93.92,0.102,-0.1385,242.97,78.83,-0.961],[99,94,-0.0524,-0.1047,55,50,58,77,221,94,0.1047,-0.1396,243,79,-0.9599]]
 return t=>{
  const u=Math.min(frames.length-1,Math.max(0,t*15)), i=Math.floor(u),j=Math.min(i+1,frames.length-1)
  return frames[i].map((v,n)=>v+(frames[j][n]-v)*(u-i))
 }
})()

// Один видимый лист. Бумага светлеет у краёв, вблизи читается её волокно.
;(function(){
 let source,disc,leaf,old,index=-1
 window.zigongPrints=(ink,wheel)=>{source=ink;disc=wheel;leaf=old=null;index=-1}
 const parts=[[70,4,126,284],[4,298,342,199],[370,7,638,500]]
 window.zigongDetail=(g,i,x,y,w,h)=>{
  const img=source?.image
  if(!img)return
  const [u,v,a,b]=parts[i],k=img.width/1024
  g.drawImage(img,u*k,(1536+v)*k,a*k,b*k,x,y,w,h)
 }
 // Для вертикальной сцены корзина переезжает с правого края к очагу.
 window.zigongBasket=(g,x,y)=>{
  const img=source?.image
  if(!img)return
  const k=img.width/1024
  g.save();g.translate(x-804,y-353)
  g.clip(new Path2D('M676 348 Q678 302 790 298 C856 295 935 312 936 345 L907 431 Q899 463 813 465 Q716 464 705 432Z'))
  g.drawImage(img,666*k,(1024+284)*k,280*k,196*k,666,284,280,196)
  g.restore()
 }
 window.zigongLeaf=(g,i)=>{
  const img=source?.image
  if(!img)return
  if(index!==i||old!==img){
   index=i;old=img
   const w=img.width,h=img.height/4
   leaf=leaf||document.createElement('canvas')
   leaf.width=w;leaf.height=h
   const p=leaf.getContext('2d')
   p.drawImage(img,0,h*i,w,h,0,0,w,h)
   p.save();p.scale(w/1024,h/512)
   // Заполняем прежний силуэт участком той же бумаги до постановки подвижных фигур.
   if(i!==2){
    const rack=i===1,x=rack?38:181,y=rack?375:355
    p.save()
    p.clip(new Path2D(rack?'M36 451L37 390L48 375L77 375L81 400L73 459L44 459Z':'M180 404L182 370L188 355L216 355L214 418L187 419Z'))
    p.drawImage(img,(rack?2:141)*w/1024,h*i+y*h/512,(rack?34:39)*w/1024,(rack?84:64)*h/512,x-2,y,rack?47:40,rack?84:64)
    p.restore()
   }
   p.globalCompositeOperation='destination-in'
   for(const axis of [0,1]){
    const f=p.createLinearGradient(0,0,axis?0:1024,axis?512:0)
    for(const [a,b] of [[0,0],[.01,.13],[.026,.65],[.05,1],[.916,1],[.98,.44],[1,0]])f.addColorStop(a,'rgba(40,20,10,'+b+')')
    p.fillStyle=f;p.fillRect(0,0,1024,512)
   }
   p.restore()
  }
  g.drawImage(leaf,0,0,560,260)
 }
 window.zigongWheel=(g,x,y,d,a)=>{
  if(!disc)return
  g.save();g.translate(x,y);g.transform(.77,-.08,0,1,0,0);g.rotate(a)
  g.drawImage(disc,-.5*d,-.5*d,d,d)
  g.globalAlpha=.57;g.drawImage(disc,-.5*d,-.5*d,d,d);g.restore()
 }
 // Поза из Rive. Стопы стоят на камне. Складки одежды следуют за локтем и поясом.
 window.zigongWorker=(g,rack,t,lift=0,hint=0)=>{
  const {sin,cos}=Math
  const p=window.zigongPose(rack?t%3.2:lift>0&&lift<1?(6.4*lift)%3.2:.055+.055*sin(t*2.35)+(lift===0?.34*hint:0))
  const [x,y,a,look]=rack?p.slice(8,12):p
  const direction=rack?1:-1,ink='#413733',clay='#b28b68',sky='#a7afb0',haze='#78868e',deep='#535b63'
  g.save();g.translate(rack?-168:100,rack?326:288)
  g.lineJoin=g.lineCap='round'
  function line(color,w,...pts){
   g.beginPath();g.moveTo(pts[0],pts[1]);for(let j=2;j<pts.length;j+=2)g.lineTo(pts[j],pts[j+1])
   g.lineWidth=w;g.strokeStyle=color;g.stroke()
  }
  function mark(d,c,l=ink,w=1.5){
   const b=new Path2D(d);g.fillStyle=c;g.fill(b)
   if(l){g.strokeStyle=l;g.lineWidth=w;g.stroke(b)}
  }
  const foot=rack?222:99
  line('#58442d3b',5,foot-24,131,foot+21,128)
  for(const s of [-1,1]){
   const X=foot+15*s
   line(ink,10,x+s*6,y-2,X-3,112,X,127)
   line('#847c70',7,x+s*6,y-2,X-3,112,X,126)
   line('#c4b397',2,X-5,113,X-2,123)
   line(ink,4.7,X-2*direction,126,X+7*direction,128,X+10*direction,127)
  }
  const [sx,sy,rot]=p.slice(12)
  const hand=j=>rack?[sx+j*cos(rot)*14,sy+j*sin(rot)*14]:j<0?[p[4]+9,p[5]]:[p[6]+7,p[7]]
  if(rack){
   const staff=(w,col,dy)=>line(col,w,sx-48*cos(rot),sy-48*sin(rot)+dy,sx+119*cos(rot),sy+119*sin(rot)+dy)
   staff(4,ink,0);staff(2.2,'#b49a73',-.2);staff(.8,'#e3ce9c',-1)
  }
  function arm(j){
   const [hx,hy]=hand(j),ax=x+sin(a)*35+j*6,ay=y-cos(a)*35
   const ex=(ax+hx)/2+direction*(j*2-3),ey=(ay+hy)/2+12
   line(ink,15,ax,ay,ex,ey,hx-6*direction,hy+2)
   line(j<0?deep:haze,12,ax,ay,ex,ey,hx-6*direction,hy+2)
   line(j<0?haze:sky,3,ax-2,ay-3,ex,ey-4,hx-7*direction,hy-1)
   line('#2926258c',1.8,ex+1,ey+4,ex+5*direction,ey-1)
   line(ink,7,hx-6*direction,hy+2,hx,hy)
   line(clay,4.7,hx-6*direction,hy+2,hx,hy)
   line('#e1c399',2,hx-2,hy-1,hx+2,hy-2)
  }
  arm(-1)
  g.save();g.translate(x,y);g.rotate(a)
  mark('M-16 -32 Q-15 -46 -3 -46 L9 -44 Q16 -40 13 -25 L10 -14 Q11 -4 18 12 L3 15 L0 9 L-1 16 L-18 13 L-11 -15Z',haze)
  mark('M-8 -42L-2 -42L6 -16L-2 -9Z','#adb4af',null)
  line(deep,4,-12,9,-7,-13,-10,-29);line(sky,2,-6,9,-3,-9);line(deep,3,12,10,7,-9)
  line(ink,4,-12,-14,2,-12,11,-14);line('#b8966c',1.4,-12,-15,6,-14,11,-15)
  line(ink,1.3,5,-12,12,-4,18,3+sin(t*3)*2)
  g.translate(0,-46);g.rotate(look);g.scale(direction,1)
  mark('M-8 -11L8 -10L9 -4L11 -1L8 0L7 5L0 4L-1 8L-7 4Z',clay)
  mark('M-9 -12L7 -15L8 -9L2 -6L-1 0L-8 0Z',ink)
  line(ink,1.2,5,-4,8,-4);line(ink,1,-9,-9,4,5,11,-10)
  mark('M-18 -9 Q-11 -13 -3 -21 L1 -23 Q7 -14 19 -11 Q9 -7 -18 -9Z','#a98962')
  line('#dac19e',2,-12,-12,-3,-18,0,-20);line('#614333',1.2,-4,-12,0,-21,6,-12)
  g.restore();arm(1);g.restore()
 }
})()


// Пальцы на рукояти движутся вместе с колесом.
window.zigongGrip=function(a){
 const x=10.55*Math.cos(a),y=10.55*Math.sin(a)
 return {x:334+.72*x,y:84.65+y-.09*x}
}
window.zigongTurnHint=function(g,f,a,alpha){
 const {cx,cy,scale:s,W}=f
 const tip=window.zigongGrip(a)
 const X=cx+(tip.x+2.7-331)*s,Y=cy+(tip.y+.54-84)*s
 g.save();g.translate(X,Y);g.rotate(-.97)
 window.zigongHand(g,0,0,Math.min(1.02,Math.max(.78,W/1460)),alpha)
 g.restore()
}


// Соляной цвет на поверхности. Кайма набирается пятнами от ядра, вода заполняет просветы.
window.zigongBloom=function(){
 const {min,max,sin,cos,PI}=Math
 const smooth=u=>(u=max(0,min(1,u)),u*u*(3-2*u))
 const seed=i=>{const z=sin(i*79.134)*7829;return z-Math.floor(z)}
 // Рисуем каждый крупный сросток один раз, с тенью под кромкой и сухим зерном сверху.
 function petal(k){
  let n=k*114+7
  const r=()=>seed(++n)
  const c=document.createElement('canvas')
  c.width=84;c.height=48
  const g=c.getContext('2d')
  g.translate(41,32)
  function dab(x,y,a,b,color,angle=0){
   g.beginPath();g.ellipse(x,y,a,b,angle,0,2*PI);g.fillStyle=color;g.fill()
  }
  dab(0,2,34,6,'#6620224f');dab(-6,4,30,4,'#a8443a54')
  const buds=[]
  for(let i=0;i<16;i++){
   const x=(r()-.47)*47,y=(r()-.54)*12-1.6
   const h=(1-Math.abs(x)*.019)*(5+11*r())
   buds.push([x,y,h])
  }
  buds.sort((a,b)=>a[1]-b[1])
  for(const [x,y,z] of buds){
   dab(x,y-z*.32,z*1.1,z*.52,'#c7a69bab',-.11)
   dab(x-1,y-z*.63,z*.92,z*.39,'#e1cdc2bc',-.15)
   for(let j=0;j<20;j++){
    const a=PI*2*r(),rad=r(),X=x+z*cos(a)*rad,Y=y-z*(1-.46*rad)+z*sin(a)*.5*rad
    const l=1+3.7*r(),p=.45+1.9*r()
    const angle=(r()-.48)*.84
    dab(X,Y+1.8,l,p+.42,'#98736f75',angle)
    dab(X-.5,Y,l,p,j%4?'#f8eee0e5':'#e9d8c4de',angle)
    if(j%3)dab(X-.7,Y-.91,l*.67,p*.72,'#fff9eede',angle)
   }
  }
  for(let j=0;j<90;j++){
   const x=(r()-.5)*79
   dab(x,(r()-.5)*13-3,1.8*r()+.43,.28+r(),j%3?'#fae9d4b8':'#965e55a6',-.09)
  }
  return c
 }
 const stamps=[petal(0),petal(1),petal(2)]
 const spots=[[0,0,.79,0],[-.16,-.066,.67,.06],[.12,.071,.56,.14],[.24,-.05,.72,.19],[-.32,.05,.49,.21],[.06,-.12,.83,.26],[-.12,.103,.58,.32],[.41,-.007,.39,.39],[-.45,.013,.26,.45],[.25,.085,.38,.48],[.54,-.055,.16,.51]]
 function mass(g,t,x,y,size,phase,id){
  const down=smooth((phase-.68)/.27),rise=smooth(phase/.37)
  if(phase>.967)return
  g.save();g.translate(x,y)
  g.scale(id%2?-size:size,size);g.rotate(-.048)
  const opacity=(1-smooth((phase-.76)/.19))*smooth(phase/.12)
  // Вместо колец — короткие водяные мазки. Передний план погружает соль снизу.
  function ripple(j,front){
   const b=(.16*t+.67*j+id*.43)%1
   const u=(seed(j+14+id)-.5)*(.84+.53*b)+b*.18
   const yy=(front?.066:-.05)+seed(j+3)*.125+sin(j+t)*.016
   g.globalAlpha=opacity*sin(PI*b)*.45
   g.fillStyle=j%3?'#f9d5bd':'#842728'
   g.beginPath();g.ellipse(u,yy,seed(5+j)*.126+.019,.006+seed(j+120)*.009,-.04,0,PI*2);g.fill()
  }
  for(let i=0;i<11;i++)ripple(i,false)
  g.save()
  g.beginPath();g.rect(-.75,-.7,1.5,.86-down*.25);g.clip()
  for(let j=0;j<spots.length;j++){
   const [u,v,w,lag]=spots[j]
   const a=smooth((phase-lag)/(.22-.002*j))
   if(!a)continue
   const X=u*(.68+.32*rise),Y=v+sin(t*.82+j)*.009+down*.046
   const W=.47*w*(.37+.63*a),H=.36*w*(.2+.8*a)
   const stamp=stamps[(j+id)%3]
   g.globalAlpha=a*opacity*.36
   g.drawImage(stamp,X-W*.51,Y-H*.3,W*.98,H*.51)
   g.globalAlpha=a*opacity*.94
   g.drawImage(stamp,X-W*.5,Y-H*.65,W,H)
  }
  g.restore()
  for(let i=12;i<20;i++)ripple(i,true)
  g.restore()
 }
 return (g,t,f,water)=>{
  const {start,width}=f.limits
  g.save();g.clip(water)
  const size=min(23.6,max(15.5,width*.238))
  for(const [i,p,dy,lag,duration,w] of [[0,.57,.6,.25,15.2,1],[1,.217,-3,.03,10.6,.47],[2,.84,-3,.64,12.6,.32]]){
   const k=(t/duration+lag)%1
   const x=start+width*p+(k-.52)*7+sin(t*.41+i)*.49
   const y=min(207-.068*(x-200)+dy,(f.H-f.y-8)/f.scale)+sin(t*.93+i)*.34
   mass(g,t,x,y,size*w,k,i)
  }
  g.restore()
 }
}


/* Цзыгун. Общая система координат свитка 480 × 240.
   Соль растёт на воде отдельными сростками. */
window.zigongPicture=function(art,wheel){
 'use strict'
 const {min,max,sin,cos,PI}=Math
 const clamp=t=>min(1,max(0,t)),ease=t=>(t=clamp(t),t*t*(3-2*t))
 const rnd=i=>{const f=sin(i*32.941+12.753)*19419;return f-Math.floor(f)}
 const wash=new Path2D('M0 217 L92 210 155 206 162 199 221 195 248 192 304 187 347 184 386 183 412 181 480 180 480 197 443 201 427 212 397 207 378 215 346 221 333 218 292 230 228 236 215 240 0 240Z')
 const disc=document.createElement('canvas'),shade=document.createElement('canvas')
 disc.width=disc.height=shade.width=shade.height=190
 const d=disc.getContext('2d'),shadow=shade.getContext('2d')
 d.drawImage(wheel,2.3,.4,190,190)
 d.globalCompositeOperation='source-atop';d.fillStyle='#504b4a4b';d.fillRect(0,0,190,190)
 shadow.drawImage(disc,0,0)
 shadow.globalCompositeOperation='source-in';shadow.fillStyle='#4b4546';shadow.fillRect(0,0,190,190)
 function path(g,points,ink,width){
  g.beginPath();g.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
  if(width){g.strokeStyle=ink;g.lineWidth=width;g.stroke()}
  else{g.closePath();g.fillStyle=ink;g.fill()}
 }
 function spot(g,x,y,w,h,ink){
  g.fillStyle=ink;g.beginPath();g.ellipse(x,y,w,h,0,0,PI*2);g.fill()
 }
 // Палитра мачт вышки. На ближнем плане острее видны зарубки и стыки брёвен.
 const ink='#514b49',wood='#94867a',light='#ddd3c4'
 function beam(g,x,y,X,Y,w){
  const u=X-x,v=Y-y,k=w/(Math.hypot(u,v)||1),i=-v*k,j=u*k
  path(g,[x-i*.5,y-j*.5,X-i*.43,Y-j*.43,X+i*.53,Y+j*.53,x+i*.42,y+j*.42],wood)
  path(g,[x+i*.48,y+j*.48,x+u*.44+i*.42,y+v*.44+j*.42,X+i*.51,Y+j*.51],ink,w*.24)
  path(g,[x-i*.42,y-j*.42,X-i*.36,Y-j*.36],'#655a51bd',w*.17)
  path(g,[x-i*.24,y-j*.24,x+u*.54-i*.18,y+v*.54-j*.18,X-i*.32,Y-j*.32],light,w*.19)
  path(g,[x+u*.14,y+v*.14,x+u*.46+i*.1,y+v*.46+j*.1],'#534e4ba1',w*.14)
 }
 const rear=document.createElement('canvas')
 rear.width=336;rear.height=224
 const h=rear.getContext('2d')
 h.setTransform(6,0,0,6,-306*6,-75*6)
 h.lineCap=h.lineJoin='round'
 h.globalAlpha=.84
 // Мостки и их опоры вписаны в фон. Задняя рама лебёдки за ободом.
 beam(h,318.7,100.4,328.4,82.58,1.23)
 beam(h,328.2,82.68,335.5,99.1,1.35)
 beam(h,319,99.7,343,97.7,.92)
 const frame=document.createElement('canvas')
 frame.width=192;frame.height=152
 const z=frame.getContext('2d')
 z.setTransform(6,0,0,6,-317*6,-79*6)
 z.lineJoin=z.lineCap='round'
 z.globalAlpha=.9
 beam(z,322.2,102.2,333.4,82.8,1.17);beam(z,333,83.8,343.3,100.78,1.37)
 beam(z,324.3,98.8,341.9,97.4,1.12)
 for(const [x,y] of [[325,98.77],[341.2,97.56],[333.23,84.32]])for(let k=-1;k<2;k++){
  path(z,[x-.64+k*.38,y-.73,x-.13+k*.43,y+.72],k?'#554f4cba':'#cdc0a6',.23)
 }
 function rig(g,q){
  g.save();g.lineCap='round';g.lineJoin='round'
  const tip=92-29*q.lift
  g.globalAlpha=.87
  g.beginPath();g.moveTo(329,84)
  g.quadraticCurveTo(354,67+13*q.slack,373,49.5)
  g.quadraticCurveTo(374,49,374,52);g.lineTo(374,tip)
  g.strokeStyle='#514b4c';g.lineWidth=.44;g.stroke()
  beam(g,374,tip,374.25,tip+10.4,1.47)
  for(const a of [1,5,9.25])path(g,[373.3,tip+a,375,tip+a-.14],ink,.32)
  spot(g,373.52,49.86,1.06,1.03,ink);spot(g,373.52,49.86,.47,.45,light)
  g.drawImage(rear,306,75,56,224/6)
  const angle=q.angle
  g.save();g.translate(331,84);g.transform(.72,-.09,0,1,0,0)
  for(const back of [true,false]){
   g.save();g.translate(back?-1.26:0,back?-.21:0);g.rotate(angle)
   g.globalAlpha=back?.53:.98
   g.drawImage(back?shade:disc,-14.5,-14.5,29,29);g.restore()
  }
  g.restore()
  g.globalAlpha=.9;g.drawImage(frame,317,79,32,152/6)
  const {x:X,y:Y}=window.zigongGrip(angle-.76)
  beam(g,330,83.65,334,84.65,2.1)
  spot(g,334,84.65,1.4,1.53,'#564e49')
  beam(g,334,84.65,X,Y,1.62)
  spot(g,334,84.65,.76,.88,'#b3a896');spot(g,334.13,84.57,.35,.4,ink)
  // Точёный хват виден в перспективе, его торец остаётся обращён к зрителю.
  spot(g,X,Y,.84,1.08,ink)
  beam(g,X,Y,X+4.4,Y+.97,2.12)
  path(g,[X+.64,Y-.79,X+.44,Y+.95],'#5b5148c7',.36)
  spot(g,X+4.36,Y+.97,.78,1.24,ink)
  spot(g,X+4.32,Y+.78,.54,.87,'#a49482')
  spot(g,X+4.29,Y+.72,.24,.33,'#726253')
  g.restore()
 }
 function current(g,q,t,limits){
  g.save();g.clip(wash)
  const span=(art.naturalWidth||art.width)/480
  const lo=max(1,limits.minX-3),hi=min(478,limits.maxX+3)
  for(let y=180;y<239;y+=1.3){
   const dx=.6*sin(y*.88+t*1.93)+.49*sin(y*1.63-t*1.2)
   const dy=.34*sin(y*.42+t*1.49)
   g.drawImage(art,lo*span,(y+dy)*span,(hi-lo)*span,1.52*span,lo+dx,y,hi-lo,1.52)
  }
  for(let j=0;j<68;j++){
   const x=158+rnd(j)*284+sin(t*.72+j)*5,y=185+rnd(j+99)*48
   const shine=.5+.5*sin(t*(.7+rnd(j+34))+j)
   g.globalAlpha=.13+.33*shine
   path(g,[x,y,x+1,y-.32,x+2+9*shine,y-.4],j%4?'#f7ddcb':'#7b141f',.27)
  }
  g.restore()
 }
 const bloom=window.zigongBloom()
 const still={angle:0,slack:.13,lift:.065,shake:0}
 return {wheelInk:disc,draw(g,f,t,reduced,pull=0,turn=0){
  const time=reduced?2.3:t
  g.save();g.translate(f.x,f.y);g.scale(f.scale,f.scale)
  current(g,still,time,f.limits)
  bloom(g,time,f,wash)
  rig(g,{...still,angle:turn,lift:.065+pull*.24,slack:.13*(1-pull)})
  g.restore()
 }}
}

/* На камне три независимых следа. Жидкость движется медленно по пористой
   поверхности, тяжёлые капли стекают, сухая соль помнит самый путь кисти.
   Время прихода и ухода воды храним в поле. Высохшие места не пересчитываем. */
window.zigongWash=function(weak){
 const {min,max,sin,cos,sqrt,floor,ceil,hypot}=Math
 const width=weak?440:550,height=weak?280:350,n=width*height,K=width/550
 const film=document.createElement('canvas')
 film.width=width;film.height=height
 const g=film.getContext('2d')
 const image=g.createImageData(width,height),rgba=image.data
 const soon=new Float32Array(n),gone=new Float32Array(n)
 const dye=new Uint8Array(n),salt=new Uint8Array(n),live=new Int32Array(n)
 const texture=new Int8Array(n),dust=new Uint8Array(n)
 const clip=x=>x>1?1:x<0?0:x
 const smooth=t=>(t=clip(t),t*t*(3-2*t))
 let seed=127117
 const rand=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296}
 // Постоянный рельеф. Вода на двух заходах затекает в те же поры.
 const cells=new Int8Array(16384)
 for(let i=0;i<cells.length;i++)cells[i]=rand()*224-112
 function noise(x,y){
  const u=floor(x),v=floor(y),a=x-u,b=y-v,i=((v&127)<<7)+(u&127)
  const l=(i+1)&16383,r=(i+128)&16383,s=(i+129)&16383
  return (cells[i]+(cells[l]-cells[i])*a)*(1-b)+(cells[r]+(cells[s]-cells[r])*a)*b
 }
 for(let i=0;i<n;i++){
  const x=i%width,y=(i-x)/width,z=y+.29*x
  texture[i]=.53*noise(x*.072,z*.119)+.32*noise(x*.245,z*.44)+.15*noise(x*.61,z*.96)
  dust[i]=rand()*255
 }
 let count=0,marks=false,drips=[],first=null,prev=null,run=0,next=0,lastDrip=null,turn=0
 function clear(){
  count=0;marks=false;prev=null;first=null;lastDrip=null;drips.length=0
  salt.fill(0);dye.fill(0);rgba.fill(0);g.clearRect(0,0,width,height)
 }
 // Из каждого прикосновения растекается асимметричное пятно. Нижняя
 // кромка движется дольше, чем верхняя. В месте встречи два пятна сливаются.
 function stain(x,y,r,time,vein,trail=0){
  x*=K;y*=K;r*=K;vein*=K
  const xa=max(0,floor(x-r*1.63)),xb=min(width-1,ceil(x+r*1.63))
  const ya=max(0,floor(y-r*1.13)),yb=min(height-1,ceil(y+r*1.97))
  const inv=1/r
  for(let v=ya;v<=yb;v++){
   const Y=v-y,dy=Y*inv,p=dy*dy*(dy<0?1.58:.49),off=.27*Y
   if(p>1.92)continue
   for(let h=xa,i=v*width+h;h<=xb;h++,i++){
    const X=h-x,dx=(X+off)*inv
    const a=dx*dx*.92+p
    if(a>1.84)continue
    const j=dust[i]*.003922,grain=texture[i]*.0118
    const d=sqrt(a)*(1+grain*.38+(j-.5)*.117)
    if(d>1.04)continue
    const pigment=clip((1.04-d)*2.65)*(.51+.49*clip(1.02-d)+.11*grain)
    const arrival=time+(trail?.18:1.04)*max(0,d-.24)*(d+.24)+max(0,dy)*.08
    const end=time+(trail?1.89:3.98)-d*(trail?.58:1.55)+.34*grain+.21*dy+.14*(j-.3)
    const w=1+min(254,max(0,249*pigment|0))
    if(dye[i]&&time<gone[i]){
     if(arrival<soon[i])soon[i]=arrival
     if(end>gone[i])gone[i]=end
     if(w>dye[i])dye[i]=w
    }else{
     if(!dye[i])live[count++]=i
     soon[i]=arrival;gone[i]=end;dye[i]=w
    }
    if(!vein)continue
    const px=X+.33*Y+grain*1.6,py=Y+grain*1.1
    const thin=sqrt(px*px*.82+py*py*1.46)/vein
    if(thin>2.55)continue
    // Узкая неровная прожилка с рассыпанными по краям кристаллами.
    const amount=clip((1.26-thin-grain*.35+(j-.53)*.94)*1.95)
    const powder=j>.92&&thin<2.1 ? .33+4*(j-.92) : 0
    const ink=246*max(amount,powder)*(.68+.32*j)
    if(ink>salt[i])salt[i]=ink
   }
  }
  marks=true
 }
 function runnel(p){
  if(!p||drips.length>=15||p.y>300)return
  if(lastDrip&&hypot(lastDrip.x-p.x,lastDrip.y-p.y)<35&&p.time-lastDrip.time<1.6)return
  lastDrip=p
  const radius=2.9+rand()*2.15,dist=25+rand()*45
  const x=p.x+(rand()-.5)*8,y=p.y+p.r*.74
  const bend=rand()*11-7,phase=rand()*5
  const falls=rand()>.42||!drips.length
  const head=u=>x+bend*u+2.6*sin(u*4+phase)*u-.064*dist*u
  const start=p.time+.5+rand()*.45,len=.78+rand()*.36
  for(let z=0;z<dist;z+=1.55){
   const u=z/dist
   stain(head(u),y+z,radius*(.57+.46*(1-u)+.16*sin(z*.23)),start+len*sqrt(u),0,1)
  }
  const span=falls?16+rand()*24:0
  const dx=head(1),dy=y+dist
  stain(dx,dy,radius*1.24,start+len,0,1)
  if(falls){
   stain(dx+1.2,dy+span,radius*1.58,start+len+.47,0,1)
   for(let j=0;j<3;j++)stain(dx+rand()*20-10,dy+span+rand()*10-4,1+rand()*1.2,start+len+.56,0,1)
  }
  drips.push({start,len,y,dist,radius,head,span})
 }
 function contact(x,y,now,begin,pressure,stamp){
  if(begin){prev=null;first=null;run=0;next=43+rand()*56;turn=rand()*10}
  if(x<0||y<0||x>=550||y>=350){prev=null;first=null;return}
  const d=prev?hypot(x-prev.x,y-prev.y):0
  if(prev&&d<.65)return
  const speed=prev?min(1,d/max(8,stamp-prev.stamp)*.72):.23
  const amt=clip(pressure),b=clip(.7*amt+.46*(1-speed))
  const size=10.6+10.2*b+2.1*sin(turn+run*.061)
  const thick=1.35+2.53*b+.57*sin(turn+run*.12)
  const steps=max(1,ceil(d/2.5))
  for(let j=1;j<=steps;j++){
   const u=j/steps,m=prev||{x,y,time:now,r:size,n:thick}
   const cx=m.x+(x-m.x)*u,cy=m.y+(y-m.y)*u
   const r=m.r+(size-m.r)*u,at=m.time+(now-m.time)*u
   stain(cx,cy,r,at,m.n+(thick-m.n)*u)
   run+=d/steps
   if(run>=next){runnel({x:cx,y:cy,time:at,r});next=run+64+rand()*76}
  }
  prev={x,y,r:size,n:thick,time:now,stamp}
  if(!first)first=prev
 }
 function release(){
  if(prev&&first&&run<60)runnel(prev)
  prev=null;first=null
 }
 // После сушки в буфере остаётся тонкий слой соли. Площадь расчёта
 // ограничена влажными пикселями, а не длиной всей истории рисования.
 function render(t,reduced,held){
  if(held&&prev&&t-prev.time>.39&&first){
   stain(prev.x,prev.y,prev.r*1.32,t,prev.n*1.14)
   runnel({...prev,time:t-.26});first=null
  }
  let keep=0,lo=height,hi=-1,left=width,right=0
  for(let a=0;a<count;a++){
   const i=live[a],start=t-soon[i],rem=gone[i]-t
   if(start<0&&!reduced){live[keep++]=i;continue}
   const x=i%width,y=(i-x)/width
   if(y<lo)lo=y;if(y>hi)hi=y;if(x<left)left=x;if(x>right)right=x
   const k=i*4,h=dust[i],z=texture[i],s=salt[i],v=185+h*.235+z*.18
   if(reduced||rem<=0){
    rgba[k]=v+13;rgba[k+1]=v+5;rgba[k+2]=v-9;rgba[k+3]=s;dye[i]=0
    continue
   }
   live[keep++]=i
   const p=dye[i]*.00392,wet=clip(start*5+.08)*clip(rem*1.33)
   const lace=clip(1.05-start*3.4),light=(z*.37+h*.067)
   const bloom=clip(1.2-rem)*s*.00392
   const glint=lace*clip(-z*.05+.45)*wet*(h>169?.95:.53)
   const pigment=clip(1.08-p*.84)*wet
   const red=132+light+pigment*43+glint*106
   const green=24+light*.61+pigment*25+glint*100
   const blue=31+light*.47+pigment*18+glint*79
   const alpha=(.27+.68*p+z*.0014)*wet
   const b=bloom+(1-bloom)*alpha,q=bloom/max(.0001,b)
   rgba[k]=red+(v+13-red)*q
   rgba[k+1]=green+(v+5-green)*q
   rgba[k+2]=blue+(v-9-blue)*q
   rgba[k+3]=255*b
  }
  count=keep
  if(hi>=lo)g.putImageData(image,0,0,left,lo,right-left+1,hi-lo+1)
 }
 function draw(ctx,t,reduced,held){
  render(t,reduced,held)
  ctx.drawImage(film,0,0,550,350)
  if(reduced){drips.length=0;return false}
  const oval=(x,y,r,h,fill)=>{ctx.beginPath();ctx.ellipse(x,y,r,h,0,0,6.284);ctx.fillStyle=fill;ctx.fill()}
  let used=0
  for(const d of drips){
   const a=t-d.start
   if(a>d.len+1.28)continue
   drips[used++]=d
   if(a<0)continue
   const u=clip(a/d.len)**2,w=clip((a-d.len-.12)/.35),f=smooth((a-d.len-.62)/.6)
   const x=d.head(u)+w*1.2,y=d.y+d.dist*u+d.span*w*w
   const r=d.radius*(.85+.24*u+.23*sin(w*3.14))
   ctx.globalAlpha=(1-f)*clip(a*5)
   oval(x,y+1,r,r*1.28,'#4e171ca1')
   oval(x,y,r,r*(1.12+.32*sin(w*3.14)),'#8e1c23')
   oval(x-r*.32,y-r*.56,r*.38,r*.22,'#f5c2a8b8')
   oval(x+r*.16,y-r*.72,r*.13,r*.11,'#fff6dfbd')
   if(w>0&&w<1&&d.span)oval(x-.4,y-w*7,r*.33,2.1,'#932325')
  }
  drips.length=used;ctx.globalAlpha=1
  return !!count||!!used||!!(held&&prev&&first)
 }
 // Стираем только те зёрна и мокрые пиксели, которых коснулась ткань.
 function erase(x0,y0,x1,y1,wide=false){
  const w=wide?61:42,h=wide?47:23
  const dx=(x1-x0)/w,dy=(y1-y0)/h,span=dx*dx+dy*dy||1
  const xMin=max(0,floor((min(x0,x1)-w)*K)),xMax=min(width-1,ceil((max(x0,x1)+w)*K))
  const yMin=max(0,floor((min(y0,y1)-h)*K)),yMax=min(height-1,ceil((max(y0,y1)+h)*K))
  if(xMin>xMax||yMin>yMax)return
  const near=(x,y)=>{
   const a=(x-x0)/w,b=(y-y0)/h,k=clip((a*dx+b*dy)/span)
   return (a-k*dx)**2+(b-k*dy)**2
  }
  for(let y=yMin;y<=yMax;y++)for(let x=xMin,i=y*width+xMin;x<=xMax;x++,i++){
   if(!(dye[i]||salt[i])||near(x/K,y/K)>1-.07*dust[i]/255)continue
   salt[i]=dye[i]=rgba[4*i+3]=0
  }
  let keep=0
  for(let j=0;j<count;j++)if(dye[live[j]])live[keep++]=live[j]
  count=keep
  drips=drips.filter(d=>near(d.head(0),d.y)>1&&near(d.head(1),d.y+d.dist)>1)
  g.putImageData(image,0,0,xMin,yMin,xMax-xMin+1,yMax-yMin+1)
 }
 return {erase,contact,release,clear,draw,get marks(){return marks},get tip(){return prev},get flowing(){return drips.length>0}}
}

// Примерка для росписи по камню. Растим кристаллы поверх следа,
// не изменяя ни одного зерна в полях воды, сухой соли или потёков.
window.zigongSaltFlowers=function(){
 const {min,max,sin,cos,hypot,PI}=Math
 const clamp=t=>max(0,min(t,1)),ease=t=>(t=clamp(t),t*t*(3-2*t))
 let clusters=[],previous=null,distance=0,interval=0
 function clear(){clusters=[];previous=null;distance=0}
 function bud(x,y,stamp,heading,pressure){
  // Один локальный источник вариаций на цветок. Поле воды имеет свой.
  let seed=(x*1437+y*1173+stamp*121)|0
  const r=(a,b)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return a+(b-a)*seed/4294967296}
  const angle=heading+(sin(heading+PI*.5)<0?1:-1)*PI*.5+r(-.37,.37)
  const family=Math.floor(r(0,3)),scale=r(.78,1.27)*(.78+.46*pressure)
  const length=r(9,17)*scale
  const dx=cos(angle)*length,dy=sin(angle)*length
  const rays=[]
  function sprout(cx,cy,phase,s){
   // От розетки расходятся пучки соляных пластинок. Рёбра и сколы
   // на концах отдельных граней видны через верхние полупрозрачные слои.
   const count=[7,11,8][family]+Math.floor(r(0,3)),turn=r(-1.3,1.3)
   const arc=family===1?r(2.42,3.8):PI*2
   for(let layer=0;layer<3;layer++){
    const n=count-layer*2
    for(let i=0;i<n;i++){
     const a=(family===1?angle-arc*.5:turn)+i*arc/n+r(-.24,.24)+layer*.37
     const l=s*r(10.3,21.8)*(1-.26*layer)*(family===1?1.26:family===2?.86:1)
     const w=l*(family===1?r(.066,.155):family===2?r(.21,.41):r(.135,.3))
     const h=r(-.19,.19)*l,start=phase+.24*layer+r(.01,.36)
     const facets=Array.from({length:6},()=>[r(.13,.96),r(-.6,.6),r(.3,1.15)])
     rays.push({cx,cy,a,l,w,h,start,layer,facets})
    }
   }
  }
  sprout(dx,dy,0,scale)
  for(const d of [-1,1]){
   const offset=angle+d*r(1.05,1.64),len=scale*r(12,21)
   if(r(0,1)<.25)continue
   sprout(dx*.6+cos(offset)*len,dy*.6+sin(offset)*len,.36,scale*r(.24,.57))
  }
  const chips=Array.from({length:41},()=>[r(0,6.28),r(.55,1.42)*scale,r(.14,.74),r(0,1)])
  // На отдельных лепестках соль откладывается маленькими ступенями.
  const grains=[]
  for(let i=0;i<rays.length;i+=3){
   const {cx,cy,a,l,start}=rays[i]
   const size=r(.88,2.52)*scale,k=r(.5,.91),v=a+r(-.36,.36)
   grains.push({x:cx+cos(v)*l*k,y:cy+sin(v)*l*k,size,start:start+k*.48,angle:v+.22})
  }
  return {x,y,stamp,dx,dy,rays,chips,grains}
 }
 function contact(x,y,t,first,pressure){
  if(first){previous=null;distance=0;interval=22}
  const d=previous?hypot(x-previous.x,y-previous.y):0
  if(previous&&d<.54)return
  const angle=previous?Math.atan2(y-previous.y,x-previous.x):-.37
  const start=previous||{x,y}
  const steps=max(1,Math.ceil(d/6))
  for(let i=1;i<=steps;i++){
   distance+=d/steps
   if(previous&&distance<interval)continue
   const u=start.x+(x-start.x)*i/steps,v=start.y+(y-start.y)*i/steps
   if(!clusters.some(c=>hypot(c.x-u,c.y-v)<50)){
    if(clusters.length===11)clusters.shift()
    clusters.push(bud(u,v,t,angle,pressure))
    distance=0;interval=80+22*sin(u*.07+v*.046)
   }
  }
  previous={x,y}
 }
 function erase(x0,y0,x1,y1,wide=false){
  const w=(wide?61:42)+10,h=(wide?47:23)+10
  const dx=(x1-x0)/w,dy=(y1-y0)/h,span=dx*dx+dy*dy||1
  const reaches=(x,y)=>{
   const a=(x-x0)/w,b=(y-y0)/h,k=clamp((a*dx+b*dy)/span)
   return (a-k*dx)**2+(b-k*dy)**2<=1
  }
  clusters=clusters.filter(c=>!reaches(c.x,c.y)&&!reaches(c.x+c.dx,c.y+c.dy))
 }
 function draw(g,t,still){
  if(still){clear();return false}
  clusters=clusters.filter(c=>t-c.stamp<6.87)
  for(const c of clusters){
   const age=t-c.stamp-1.6
   if(age<=0)continue
   g.save();g.translate(c.x,c.y)
   const dry=ease((age-3.49)/1.78),opacity=(1-dry)*ease(age/.74)
   const reach=ease(age/.77)
   g.lineCap='round';g.lineJoin='round'
   g.globalAlpha=opacity;g.strokeStyle='#ebd9b8';g.lineWidth=.9
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(c.dx*.16,c.dy*.77*reach,c.dx*reach,c.dy*reach);g.stroke()
   for(const {cx,cy,a,l,w,h,start,layer,facets} of c.rays){
    const u=ease((age-.32-start)/1.32)
    if(u<.015)continue
    g.save()
    g.translate(cx,cy)
    g.rotate(a)
    const length=l*u,width=w*Math.sqrt(u),bend=h*u
    const sparkle=ease((age-start-1.17)/.54)*(1-ease((age-start-1.69)/.55))
    g.globalAlpha=opacity*min(1,u*2)*(.72+layer*.08)
    g.fillStyle=layer===0?'#d4dcda97':layer===1?'#fff5dcad':'#fffcedcf'
    g.strokeStyle='#f9f4e3'
    g.lineWidth=.42
    g.beginPath();g.moveTo(0,0)
    g.lineTo(length*.5,bend*.42-width*.71);g.lineTo(length*.91,bend-width)
    g.lineTo(length,bend-width*.2);g.lineTo(length*.87,bend+width*.69)
    g.lineTo(length*.64,bend*.53+width);g.closePath();g.fill();g.stroke()
    g.fillStyle='#fffbec'
    g.globalAlpha=opacity*(.36+sparkle*.57)
    g.beginPath();g.moveTo(0,0);g.lineTo(length*.91,bend-width);g.lineTo(length,bend-width*.2);g.fill()
    g.strokeStyle='#9f8c72';g.lineWidth=.28
    g.beginPath();g.moveTo(0,0);g.lineTo(length*.96,bend-width*.23);g.stroke()
    g.globalAlpha=opacity*(.69+.3*sparkle)
    for(const [d,z,size] of facets)g.fillRect(d*length,bend*d+z*width,size,size*.84)
    g.restore()
   }
   for(const q of c.grains){
    const u=ease((age-q.start-1.09)/.65)
    if(u<.015)continue
    g.save()
    g.translate(q.x,q.y);g.rotate(q.angle)
    const d=q.size*u
    g.globalAlpha=opacity*u*.83
    g.fillStyle='#fffbec';g.fillRect(-d,-d,2*d,2*d)
    g.fillStyle='#aaa69a';g.fillRect(-d*.7,-d*.7,d*1.41,d*1.41)
    g.fillStyle='#fff9ea';g.fillRect(-d*.6,-d*.6,d,d)
    g.fillRect(d*.75,d*.84,d,d)
    g.restore()
   }
   for(const [a,s,size,j] of c.chips){
    const v=ease((age-.45-j*.74)/1.3)
    const len=s*v*(15+6*j)+dry*11
    g.globalAlpha=v*opacity*(.59+.24*sin(j*31+age*3.1))
    g.fillStyle='#fff9e6'
    g.fillRect(c.dx+cos(a)*len,c.dy+sin(a)*len+dry*4,size*1.72,size*1.37)
   }
   g.restore()
  }
  return clusters.length>0
 }
 return {contact,erase,clear,draw}
}

// Лён на камне. Складки и нити остаются на своих местах при каждом движении.
window.zigongCloth=(()=>{
 const shapes=new Map()
 function path(d){
  if(!shapes.has(d))shapes.set(d,new Path2D(d))
  return shapes.get(d)
 }
 return function(g,x,y,angle,press){
  const p=Math.max(0,Math.min(1,press||0))
  g.save();g.translate(x,y);g.rotate(angle||0)
  g.scale(1+.057*p,1-.115*p)
  g.lineJoin=g.lineCap='round'
  const wash=(d,c)=>{g.fillStyle=c;g.fill(path(d))}
  const thread=(d,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(path(d))}
  const hem='M-47 8Q-45 3-37-4C-32-12-34-17-23-18Q-12-16-3-21C8-27 18-21 27-25Q36-27 38-18C39-11 45-10 42-1Q46 4 47 10C46 13 38 12 35 17C27 26 18 21 9 23Q3 26-9 22C-17 19-25 26-31 20Q-34 16-42 15Q-49 14-47 8Z'
  g.save();g.translate(1,4-2.8*p)
  thread(hem,'#1c1b1b2b',5-3*p);wash(hem,'#1816197c');g.restore()
  wash(hem,'#b4b1a6')
  wash('M-46 9Q-41 0-33-10L-24-11L-6 10L32 10L44 5L47 10Q41 11 34 15Q27 22 17 20L6 23Q-6 17-17 21Q-32 23-32 16Q-43 15-46 9','#ddd2bb')
  wash('M-43 6Q-35-9-31-10L-6 10Q18 19 43 4Q38 15 22 16L7 21C-6 13-27 24-35 12Z','#495159a1')
  const top='M-43 6Q-36 1-32-13C-30-19-24-18-18-18Q-9-17-2-22C7-27 18-21 27-25Q36-28 37-18C38-10 44-10 42-1Q41 7 34 8C27 10 24 16 15 15Q3 14-4 18C-12 21-19 13-27 16Q-35 17-37 12Q-44 12-43 6Z'
  const linen=g.createLinearGradient(-5,-21,4,19)
  linen.addColorStop(0,'#e1d4bb');linen.addColorStop(.4,'#f1e7d2')
  linen.addColorStop(.78,'#d7cdbb');linen.addColorStop(1,'#a4a59e')
  wash(top,linen)
  g.save();g.clip(path(top))
  wash('M-40 12Q-22-12-28-19L-5-23Q-20-18-21-9Q-21-5-40 12 M-19 17C-7 12 10 1 11-11Q11 4 5 7L-7 17Z M23-23C18-6 33-5 36 7L43-2L33-9Z','#74848c57')
  wash('M-35 10Q-13-2-9-14Q-9-6-12-4L-24 6L-16 4Z M-11 16Q3 10 10-1L11 3L5 9Z M12-20Q13-13 25-6L28 1Q21-4 18-11Z','#fff8e9ae')
  wash('M-42 2Q-34-3-25 2L-29 5Q-11 2-17 10C-22 11-17 15-8 17L-19 20L-45 18Z','#6e777c65')
  wash('M-45 10C-37 12-35 4-28 7Q-34 11-25 13L-23 19L-45 16Z M-20 1Q-16-3-14 1Q-14 4-20 1','#8d473939')
  thread('M27-28C25-15 30-12 30-8Q30-1 35 8L38 13','#9b392dd6',3.3)
  thread('M22-27C20-17 26-12 26-7Q25-1 31 9L34 16','#a34536db',1.45)
  thread('M33-25C33-15 38-13 37-8Q37-3 42 5','#77645b7e',.86)
  // Две редкие системы волокон, без покадрового шума.
  for(let i=0;i<27;i++){
   const k=i*1.72-23
   g.beginPath();g.moveTo(-44,k+5);g.bezierCurveTo(-14,k-3,-7,k+9,45,k-10)
   g.strokeStyle=i%3?'#fff5d945':'#61595235';g.lineWidth=.55;g.stroke()
  }
  for(let i=0;i<31;i++){
   const k=i*2.88-44
   g.beginPath();g.moveTo(k,-25);g.quadraticCurveTo(k-3,-6,k+6,21)
   g.strokeStyle=i%3?'#8177672a':'#fff9e963';g.lineWidth=.55;g.stroke()
  }
  g.restore()
  thread('M-43 7Q-39 14-35 11Q-29 17-22 14C-8 13-13 22 4 14Q18 13 21 12L37 5','#fff5dcad',1.05)
  thread('M-43 11Q-51 9-48 18M-41 13Q-45 17-52 15M-36 15Q-42 16-42 20M-29 20Q-27 24-32 24M34 16Q37 21 32 23M37 14Q44 15 41 18','#ddd1b8',1.05)
  thread('M-40 12Q-44 15-48 14M-38 14Q-42 19-46 18M40 11Q47 15 46 12','#fff2da',.73)
  g.restore()
 }
})();

// Положение кисти на существующей каменной гряде. Верх и берег
// рассчитываются по тем же координатам, что и кристаллы.
window.zigongPenPlace=function(f){
 const {start,width}=f.limits
 const mid=start+width*.354
 const w=Math.min(Math.max(100,45*f.scale),width*.65)
 return {x:f.x+mid*f.scale,y:f.y+(183-(mid-240)*.055)*f.scale,w}
}
window.zigongStone=function(art,weak=false){
 const {sin,cos,min,max,hypot,PI}=Math
 const clamp=x=>max(0,min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x))
 const rnd=i=>{const s=sin(21.227*i+.51)*1449.78;return s-Math.floor(s)}
 const face=new Path2D('M11 174 Q22 110 56 60L75 43 114 38 134 28 215 26 288 14 356 16 373 21 425 20 473 33 486 44 513 58 529 95 544 156 537 207 525 233 517 263 489 294 440 309 344 317 323 314 277 321 172 319 150 314 92 306 62 292 55 279 32 261 23 223 15 207Z')
 const base='M11 174L4 220 9 250 35 289 51 310 134 329 176 336 285 337 419 328 502 314 536 277 549 212 544 156 473 93 45 150Z'
 const blot=(g,x,y,w,h,ink,a=0)=>{g.beginPath();g.ellipse(x,y,w,h,a,0,PI*2);g.fillStyle=ink;g.fill()}
 function pen(g,x,y,w,angle){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(w/123,w/123)
  const shape=(d,c)=>{g.fillStyle=c;g.fill(new Path2D(d))}
  shape('M0 0Q7 1 11-2Q19-5 25-2L25 3Q15 7 0 0','#3d2321')
  shape('M0 0Q9 1 14-2L11 2Z','#bd3a30')
  shape('M6 .1Q19-4 23-2L19-1Z','#f3d9b8aa')
  shape('M22-4L113-2.7Q118 0 113 2.7L22 4Z','#44281b')
  shape('M30-3L108-2 108 1.7 30 2.5Z','#b9854a')
  shape('M31-2.6L106-1.6 86-.6 32-1.2Z','#f3d393')
  for(const z of [25,28,32,63,64,105,110]){g.fillStyle='#372821af';g.fillRect(z,-3,.72,6)}
  shape('M109-2L114-1 114 2 109 1.5Z','#a22c21')
  g.beginPath();g.moveTo(115,0);g.bezierCurveTo(127,-7,127,7,115,0)
  g.strokeStyle='#4a3428';g.lineWidth=.85;g.stroke()
  g.restore()
 }
 function distant(g,f,phase){
  const s=window.zigongPenPlace(f)
  g.save();g.translate(s.x,s.y);g.scale(s.w/124,s.w/124)
  g.lineCap='round'
  blot(g,-2,7,51,5,'#2315124a',-.15)
  g.beginPath();g.moveTo(-54,8);g.bezierCurveTo(-50,-6,-37,17,-28,8)
  g.strokeStyle='#ffefdebd';g.lineWidth=2.6;g.stroke()
  // Две короткие пробы в паузах между показами ворота. Упор у тыльного конца кисти.
  const u=phase-(phase>=17?18.4:9.1),v=ease(u/.91)*(1-ease((u-2.28)/1.14))
  const a=-.23+.186*v,x=-25+79*(cos(-.23)-cos(a)),y=7+79*(sin(-.23)-sin(a))
  const grow=ease((u-.35)/1.32),fall=clamp((u-1.67)/.39)
  const k=clamp((u-2.06)/1.98)
  if(k>0&&k<1){
   const b=ease(k*4),dry=ease((k-.25)/.72)
   g.save();g.globalAlpha=(1-dry)*.92
   for(let j=0;j<12;j++){
    const dx=(rnd(j+23)-.61)*12*b,dy=(rnd(j+41)-.46)*4*b
    blot(g,-27+dx,14+dy,2.1+b*(2+3*rnd(j)),1.6+b*rnd(j+18)*2,j%2?'#831d24a1':'#a2352a90',-.18)
   }
   blot(g,-28,13,3.8*b,.9,'#ffb088aa',-.2)
   g.restore()
  }
  pen(g,x,y,92,a)
  blot(g,x+3,y+.1,4.2,1.67,'#902e28',a)
  if(u>0&&u<2.06){
   const p=1+3.45*grow,h=p*(1+.33*grow+.34*fall)
   const Y=y+p*.82+(14-y-p*.82)*fall*fall
   if(fall<.27){
    g.beginPath();g.moveTo(x+2,y);g.quadraticCurveTo(x-3,Y-h*.6,x,Y)
    g.lineWidth=(1-fall/.27)*p*.91;g.strokeStyle='#781a22';g.stroke()
   }
   blot(g,x,Y,p*(1-.18*fall),h,'#801924')
   blot(g,x+.45,Y+.35,p*.78,h*.75,'#ad2a25')
   blot(g,x-.31*p,Y-.35*h,.22*p,.28*h,'#ffe9c9cf',.35)
  }
  g.restore()
 }
 let rock
 function stone(){
  if(rock)return rock
  rock=document.createElement('canvas');rock.width=990;rock.height=630
  const g=rock.getContext('2d');g.scale(1.8,1.8)
  g.fillStyle='#302c2c';g.fill(new Path2D(base))
  for(let i=0;i<80;i++){
   const x=rnd(i)*490+35
   blot(g,x,319-43*((x-275)/247)**4,rnd(i+5)*17+2,rnd(i+7)*4,'#87796a70',-.68)
  }
  g.save();g.clip(face)
  const slope=g.createLinearGradient(0,0,105,353)
  slope.addColorStop(0,'#79766a');slope.addColorStop(.4,'#555753');slope.addColorStop(1,'#3f4240')
  g.fillStyle=slope;g.fillRect(0,0,550,350)
  // Минеральная фактура с самого утёса.
  const k=(art.naturalWidth||art.width)/480
  g.globalAlpha=.12;g.drawImage(art,k*403,k*101,k*65,k*48,0,0,550,350);g.globalAlpha=1
  for(let i=0;i<1650;i++){
   const x=550*rnd(i),y=340*rnd(i+53)
   blot(g,x,y,i<94?rnd(i+31)*85+8:1+rnd(i+31)*3,i<94?rnd(i+33)*13+.5:rnd(i+55)*.82,i%2?'#e4d6b713':'#24222a23',-.31+rnd(i+9)*.11)
  }
  for(const [w,c] of [[22,'#171b201a'],[9,'#24262345'],[4,'#ab9b8552'],[1.4,'#ebd4af9c']]){
   g.lineWidth=w;g.strokeStyle=c;g.stroke(face)
  }
  g.restore()
  for(let i=0;i<58;i++){
   const x=55+380*rnd(i),y=322-20*((x-259)/215)**2+rnd(i+32)*9
   blot(g,x,y,rnd(i+1)*3+.4,rnd(i+45)*1.3+.4,i%3?'#ece7d9bb':'#afa89c88',-.42)
  }
  return rock
 }
 // Соляной цвет включаем только в отдельной примерке.
 const flowers=typeof location!=='undefined'&&new URLSearchParams(location.search).get('saltFlowers')==='1'
  ?window.zigongSaltFlowers():null
 let fluid,demo=false,auto=null,home=null,drag=null,beckon=null
 const rest={x:83,y:301}
 const isCloth=(x,y)=>Math.abs(x-rest.x)<56&&Math.abs(y-rest.y)<36
 function onRock(x,y){
  if(x<9||y<14||x>542||y>320)return false
  const p=stone().getContext('2d')
  return !p.isPointInPath||p.isPointInPath(face,x*1.8,y*1.8)
 }
 function start(now,reduced){
  if(!fluid)fluid=window.zigongWash(weak)
  flowers?.clear();fluid.clear();auto=home=drag=beckon=null;demo=true
  for(let i=0;i<=65;i++){
   const u=i/65,a=u*5.45
   fluid.contact(258+cos(a-1)*a*16,152+sin(a-1)*a*11,now-(reduced?8:3.33-u*3.1),!i,.32+.33*u,i*35)
  }
  fluid.release()
 }
 function contact(x,y,now,first=false,pressure=.5,stamp=now*1000){
  if(first){if(demo)fluid.clear();demo=false;auto=home=beckon=null}
  fluid.contact(x,y,now,first,pressure,stamp)
  flowers?.contact(x,y,now,first,pressure)
 }
 function rub(x,y){
  auto=beckon=home=null;demo=false
  const p=drag||rest
  drag={x:max(29,min(x,521)),y:max(24,min(y,317))}
  fluid.erase(p.x,p.y,drag.x,drag.y)
  flowers?.erase(p.x,p.y,drag.x,drag.y)
 }
 function wash(now){
  fluid.release();drag=beckon=home=null;demo=false
  auto={at:now,from:rest}
 }
 function draw(g,t,held,reduced){
  let rag=drag||rest,push=drag?1:0,L=0
  if(auto){
   const u=reduced?1:clamp((t-auto.at)/2.86)
   const z=u*4,i=min(3,Math.floor(z)),k=z-i
   const x=45+460*ease(i%2?1-k:k),y=282-75*i-75*ease((k-.84)/.16)*(i<3?1:0)+6*sin(PI*k)
   rag={x,y};push=.92
   const p=auto.from
   if(!reduced){fluid.erase(p.x,p.y,x,y,true);flowers?.erase(p.x,p.y,x,y,true)}
   auto.from=rag
   if(u===1){flowers?.clear();fluid.clear();auto=null;home={at:t,...rag}}
  }
  if(home){
   const v=reduced?1:ease((t-home.at)/.46)
   rag={x:home.x*(1-v)+v*rest.x,y:home.y*(1-v)+v*rest.y}
   push=1-v
   if(v===1)home=null
  }
  if(beckon!==null){
   const u=clamp((t-beckon)/2.1)
   L=sin(PI*u)**2
   if(u===1)beckon=null
  }
  g.save();g.drawImage(stone(),0,0,550,350)
  g.save();g.clip(face)
  const active=fluid.draw(g,t,reduced,held)
  const blooming=flowers?.draw(g,t,reduced)
  g.restore()
  const last=fluid.tip
  if(held&&last)pen(g,last.x,last.y,127,-.86)
  else pen(g,389-L*17,283-L*9,150,-.87+.116*L)
  window.zigongCloth(g,rag.x,rag.y,.12-.25*push,push)
  g.restore()
  return active||blooming||!!(auto||home||drag)||beckon!==null
 }
 function release(t){
  if(drag){home={...drag,at:t};drag=null}
  fluid?.release()
 }
 return {distant,start,contact,release,wash,draw,rub,isCloth,onRock,nudge(t){beckon=t},
  canWash:()=>!demo&&fluid?.marks,get flowing(){return !!(auto||home||drag||beckon!==null||fluid?.flowing)}}
}

// Шэньхай. Вышка на листе и разрез нижней части бамбуковой трубки.
window.zigongWell=function(g,u,t,red,hint=0,tall=false){
 const {sin,cos,min,max,PI}=Math
 const ink='#423934',iron='#46454a',umber='#786252',reed='#af9575',milk='#f7eddd'
 const brine=red?'#912e2f':'#466361',pale=red?'#e69879':'#adc3bc',dark=red?'#5c2323':'#34474a'
 const step=(a,b)=>{let v=min(1,max(0,(u-a)/(b-a)));return v*v*(3-2*v)}
 const lift=step(.12,.61),fill=step(-.06,.12)-step(.738,.96)
 const vat=step(.54,.65),tip=step(.548,.61)-step(.989,1),spill=step(.685,.747)-step(.949,.984)
 const level=step(.76,1),flap=1-step(.09,.145)+step(.683,.751)-step(.967,.993)
 const pull=u===0?hint:0,nudge=u===.61?hint:0,rock=u===1?hint:0
 const rnd=i=>{let v=sin(i*12.89+31)*4765;return v-Math.floor(v)}
 function wash(s,c,b,w=1){
  const p=new Path2D(s)
  if(c){g.fillStyle=c;g.fill(p)}
  if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke(p)}
 }
 function oval(x,y,a,b,c){
  g.beginPath();g.ellipse(x,y,a,b,0,0,PI*2);g.fillStyle=c;g.fill()
 }
 // Щетина прерывает линию, угол кисти меняет толщину штриха.
 function stroke(x,y,X,Y,w,c,i=1){
  let h=X-x,v=Y-y,s=w*.44,dx=h>=0?1:-1,dy=v>=0?1:-1
  let a=.39+rnd(i+5)*.24,px=x+a*h+1.86*(rnd(i)-.5),py=y+a*v+2*(rnd(i+23)-.5)
  let nx=Math.abs(h)>Math.abs(v)?.17:dy,ny=Math.abs(h)>Math.abs(v)?-dx:.07
  g.beginPath();g.moveTo(x-s*nx,y-s*ny)
  g.quadraticCurveTo(px-1.6*s*nx,py-1.5*s*ny,X-s*nx*.26,Y-s*ny*.26)
  g.lineTo(X+s*nx*.5,Y+s*ny*.5)
  g.quadraticCurveTo(px+s*nx,py+s*ny,x+s*nx*.66,y+s*ny*.66)
  g.fillStyle=c;g.fill()
 }
 function stave(x,y,X,Y,w){
  stroke(x,y,X,Y,w+3,ink)
  stroke(x,y,X,Y,w,umber)
  stroke(x-1,y,X-1,Y,w*.45,'#e2cbabcc')
 }
 // Обод и вода в одной перспективе, струя падает за передний край.
 function tub(x,y,z){
  g.save();g.translate(x,y);g.scale(z,z)
  for(let i=0;i<18;i++){
   const h=102+rnd(i)*13,a=(rnd(i+23)-.5)*149
   stroke(a-52,h,a+58,h-5,rnd(12+i)*11,'#564a461c',i)
  }
  window.zigongDetail(g,1,-116,-25,232,140)
  if(level>0||spill>0){
   const z=level
   g.save()
   g.beginPath();g.ellipse(0,1.3,103,17.4,-.014,0,PI*2);g.clip()
   const surface=g.createLinearGradient(0,-16,0,20)
   surface.addColorStop(0,dark);surface.addColorStop(.64,brine);surface.addColorStop(1,pale)
   oval(0,14-z*13,23+z*79,4+z*13,surface)
   for(let i=0;i<18;i++){
    let x=(rnd(i+56)-.5)*(25+135*z),y=14-z*15+(rnd(i+26)-.5)*z*24
    stroke(x-7,y,x+12,y-.6,rnd(i)*3,i%2?pale+'a8':dark+'aa',i)
   }
   if(spill>0){
    g.globalAlpha*=spill
    for(let j=0;j<3;j++){
     let a=((t*1.6+j/3)%1)*62
     g.beginPath();g.ellipse(0,7-z*6,a,a*.17,-.017,.2+j*.24,2.9+j*.44)
     g.strokeStyle=pale;g.lineWidth=1.84-j*.35;g.stroke()
    }
   }
   g.restore()
  }
  g.restore()
 }
 g.save()
 if(tall){g.translate(-22,-7);g.scale(1.48,1.48)}
 window.zigongLeaf(g,0)
 g.scale(560/1024,260/512)
 g.lineJoin=g.lineCap='round'
 // Трос вторым витком идёт к ступице. Проследить вес можно по провису.
 const top=430-250*lift,h=top+66,shake=sin(PI*lift)*sin(t*5)
 const sag=20-16*lift+shake*1.6-18*pull
 wash('M116 354Q249 '+(261+sag)+' 312 77Q319 69 327 78L'+(329+shake)+' '+(top-73),null,ink,1.9)
 for(let i=0;i<9;i++)stroke(59+5*i,425+rnd(i)*5,181-rnd(i)*20,423+rnd(i+3)*6,6,'#4e454538',i)
 stave(82,422,146,337,6);stave(167,424,116,341,6)
 window.zigongWheel(g,122,357,119,lift*3.2+.22*pull)
 stave(80,425,122,357,9);stave(167,425,121,354,8)
 stave(81,403,168,399,6)
 oval(122,357,7.2,6.6,ink);oval(122,356,4.6,4.4,reed)
 window.zigongWorker(g,false,t,lift,hint)
 g.save();g.beginPath();g.rect(311,65,41,306);g.clip();g.translate(329+shake,top)
 stroke(0,-75,-8,-65,2.3,ink);stroke(0,-75,8,-65,2,ink)
 wash('M-9 -66L8 -66L9 64L-8 66Z','#bb9e7b',ink,2.1)
 stroke(-6,-65,-5,62,4,milk);stroke(5,-67,7,67,6,umber)
 for(let j=0;j<6;j++)stroke(-10,-61+24*j,11,-60+24*j,3,ink)
 g.restore()
 g.save();g.globalAlpha*=vat
 if(vat)tub(329+50*(1-vat),353,.19)
 g.restore()
 if(spill>0){
  stroke(329,h-1,329+sin(t*11),356,7*spill,brine)
  stroke(330,h-1,331,356,1.2*spill,pale)
 }
 // Нижний конец ствола крупным планом, в воде остаётся только при впуске.
 if(tall){
  g.restore();g.save()
  // Вышка уходит в горы, разрез и бадья выходят на ближний берег.
  g.translate(391,185);g.scale(.74,.74)
  g.lineJoin=g.lineCap='round'
  const fog=g.createRadialGradient(0,226,65,0,226,224)
  fog.addColorStop(0,'#f5eee2');fog.addColorStop(.64,'#f5eee2cb');fog.addColorStop(1,'#f5eee200')
  oval(0,226,225,225,fog)
 }else g.translate(794,0)
 g.globalAlpha*=.86
 // Лессировка по бумаге, её волокна остаются видны в полутоне.
 g.globalCompositeOperation='source-over'
 const base=331-84*lift,sea=1-step(.15,.32)
 if(sea>0){
  g.save();g.globalAlpha*=sea
  const shade=g.createRadialGradient(0,315,38,0,315,182)
  shade.addColorStop(0,brine+'7a');shade.addColorStop(.71,brine+'3b');shade.addColorStop(1,brine+'00')
  oval(0,315,188,183,shade)
  for(let i=0;i<86;i++){
   const x=(rnd(i)-.5)*276+sin(i+t)*3,y=210+rnd(i+17)*221,w=3+rnd(i+71)*22
   stroke(x-w,y,x+w,y-2,.6+rnd(i+33)*4,i%5?brine+'5a':'#fff4dcbe',i)
   oval(x+w+7,y-2,1+rnd(i)*2.3,.3+rnd(i),brine+'44')
  }
  g.restore()
 }
 g.save();g.translate(0,base);g.rotate(-.021)
 // Вырез в настоящем рисунке ствола. Между стенками 96 единиц.
 window.zigongDetail(g,0,-94,-237,188,245)
 if(fill>0){
  let L=12+173*fill
  const liquid=g.createLinearGradient(0,-207,0,-13)
  liquid.addColorStop(0,pale);liquid.addColorStop(.22,brine+'c7');liquid.addColorStop(1,dark+'ee')
  wash('M-46 -11L-46 '+(-L)+'q19 -6 46 -2t45 2L45 -11Z',liquid)
  stroke(-45,-L,12,-L-2,3,milk);stroke(-44,-L+3,45,-L-1,2.8,pale)
  for(let i=0;i<24;i++){
   const a=(i*.47+t*.12)%1,x=-41+82*rnd(i),y=-11-(L-11)*a
   stroke(x,y,x+1,y+8*a,2+rnd(5+i)*6,i%2?pale+'66':brine+'49',i)
  }
 }
 stroke(-46,-12,45,-14,2.4,'#5643389e')
 const angle=1.13*flap
 g.save();g.translate(-45,-17);g.rotate(-angle)
 wash('M-3 -8Q28 -13 94 -6L96 5Q48 3 -2 9Z','#674635',ink,2)
 stroke(4,-5,93,-5,4,'#c8956f')
 stroke(12,5,97,5,3,'#241e1d')
 for(let j=0;j<8;j++)stroke(8+j*10,-3,10+j*10,3,2,'#41362aab',j)
 oval(0,0,9,9,ink);oval(-1,-1,6,5,reed);oval(-2,-3,2.2,1.8,milk)
 g.restore()
 if(sea>.1&&flap>.05){
  g.globalCompositeOperation='source-over'
  g.save();g.globalAlpha*=sea*flap
  for(let i=0;i<18;i++){
   let x=-20+51*rnd(i+6),y=71-((t*68+i*29)%139)
   stroke(x+3,y,x,y-25-rnd(i)*22,4,pale+'b2',i)
   oval(x,y-9,1+rnd(i)*3,2+rnd(i)*5,milk+'cf')
  }
  g.restore()
 }
 g.restore()
 if(vat>0){
  g.save();g.globalAlpha*=vat
  tub(38*(1-vat),338,1.12)
  g.restore()
 }
 if(spill>0){
  g.save();g.globalCompositeOperation='source-over';g.globalAlpha*=min(1,spill*3)
  for(let j=0;j<16;j++){
   let a=(j-8)*4*spill
   stroke(a,231,a*.47+sin(t*8+j),342,10*spill,j%3?brine+'db':dark+'b7',j)
   let y=249+(t*141+j*19)%72
   stroke(a*.53,y,a*.47,y+17,2.6,pale+'c9',j)
  }
  for(let j=0;j<17;j++){
   let f=(t*2+j*.37)%1,x=(j%2?1:-1)*(6+(23+j)*f)
   oval(x,340-sin(f*PI)*(9+j),1+rnd(j)*1.8,2+rnd(j)*3,j%3?pale:brine)
  }
  g.restore()
 }
 if(tip){
  // Кончик касается кожаного клапана перед сливом.
  const gap=6*(1-step(.61,.683)-nudge)
  g.save();g.translate(11*(1-tip),base+54*(1-tip)+gap)
  g.globalAlpha*=step(.548,.61)*(1-step(.991,1))
  let x=-45+75*cos(angle),y=-10-75*sin(angle)
  let hook='M181 22L57 53Q33 60 31 39L28 '+(y+19)+' Q28 '+(y+8)+' '+x+' '+y
  wash(hook,null,'#3b342fe6',7.4);wash(hook,null,'#827c71',4.5);wash(hook,null,'#d7cdb7',1.25)
  stave(199,16,120,37,16)
  for(let j=0;j<4;j++)stroke(126+j*4,24-j,132+j*4,44-j,3,ink,j)
  g.restore()
 }
 g.restore()
}

// Установка с ветвями. Справа виден открытый лоток и его четыре отвода.
window.zigongRack=function(g,u,t,red,hint=0,tall=false){
 g.save()
 if(tall){g.translate(0,-12);g.scale(1.42,1.42)}
 window.zigongLeaf(g,1)
 g.scale(560/1024,260/512)
 const {sin,cos,min,max,PI}=Math
 const fade=(a,b)=>{const v=max(0,min(1,(u-a)/(b-a)));return v*v*(3-2*v)}
 const fill=fade(0,.47),rain=fade(.46,.78),run=fade(.47,.89),breeze=fade(.6,.95),pool=fade(.77,.98)
 const ink='#453934',pale='#fff4e3',wood='#80695a',sun='#d4b99e'
 const wet=red?'#8f322c':'#385760',edge=red?'#bd6152':'#82a3aa',shade=red?'#7c312e':'#415158'
 let seed=552
 const R=()=>((seed=seed*16807%2147483647)/2147483647)
 const op=g.globalAlpha
 const alpha=v=>g.globalAlpha=op*v
 function brush(x,y,X,Y,w,c){
  const k=w*(.4+R()*.38),d=Math.hypot(X-x,Y-y)||1,a=(Y-y)*k/d,b=(x-X)*k/d
  g.beginPath();g.moveTo(x,y)
  g.quadraticCurveTo(x+(X-x)*.3+a,y+(Y-y)*.3+b,X,Y)
  g.quadraticCurveTo(x+(X-x)*.62-a,y+(Y-y)*.62-b,x,y)
  g.fillStyle=c;g.fill()
 }
 function grain(x,y,r,h,c,tilt=0){
  g.beginPath();g.ellipse(x,y,r,h,tilt,0,PI*2);g.fillStyle=c;g.fill()
 }
 function line(x,y,X,Y,w,c){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=c;g.stroke()
 }
 function shape(p,c){
  g.beginPath();g.moveTo(...p[0])
  for(let i=1;i<p.length;i++)g.lineTo(...p[i])
  g.closePath();g.fillStyle=c;g.fill()
 }
 // Тени на воде. Блики проходят за опорами.
 g.save()
 shape([[211,453],[493,419],[616,427],[361,472]],wet+'00')
 g.clip()
 alpha(pool*.33)
 g.fillStyle=wet;g.fillRect(184,416,436,58)
 for(let i=0;i<31;i++){
  const x=228+R()*373+sin(i+t)*7,y=408+R()*69
  alpha(pool*(.25+.17*sin(i+t)))
  brush(x-20,y,x+15,y+1,2+R()*6,i%2?edge:pale)
 }
 for(let i=0;i<18;i++){
  const x=220+R()*346,y=450-(x-250)*.072+R()*16
  const p=(t*1.3+i*.72)%1
  alpha(pool*(1-p)*.8)
  brush(x-23*p,y,x+22*p,y+1,3,pale)
  brush(x-12*p,y+2,x+19*p,y+3,2,shade)
 }
 if(u===1&&hint>0){
  const radius=7+53*hint
  for(let i=0;i<2;i++){
   alpha(hint*(i?.86:.64))
   g.beginPath()
   g.ellipse(406,447-i*2,radius,radius*.131,-.057,.05,PI*1.76)
   g.lineWidth=i?2.45:3.18;g.strokeStyle=i?pale:shade;g.stroke()
  }
 }
 g.restore()
 // Вода в длинном желобе и мелкие струи на тёмных ветвях.
 alpha(.78*fill)
 brush(119,117,543,258,5,wet)
 brush(140,118,538,251,2.4,pale)
 for(let j=0;j<52;j++){
  const a=R(),x=86+450*a,y=173+99*a,Y=432-27*a,dx=breeze*(2+4*sin(t*2+a*7))
  const p=(t*(.86+R()*.52)+j*.391)%1,drip=rain*min(1,max(0,run*7-a*3))
  const h=(Y-y)*run
  alpha(drip*.65)
  brush(x+1,y,x+dx,y+min(h,30+17*sin(t*3+j)),3.1,wet)
  line(x,y,x+dx,y+min(h,14),1.2,pale)
  const X=x+p*dx,H=y+h*p
  alpha(drip*(.72+.28*sin(p*PI)))
  brush(X-1,H-26,X+1.6,H+1,7,wet)
  line(X+.5,H-18,X+1,H-1,red?1.55:2.48,red?edge:pale)
  brush(x+.53*dx,y+(Y-y)*.51,x+dx,y+(Y-y)*.51+24*sin(3*t+a*9),3.7,red?edge:pale)
  grain(X+1,H,1.61,2.87,red?wet:pale)
  alpha(.77)
  const F=255+53*a+R()*21
  brush(x,F,x+dx+R()*13,F+R()*34,4+4*R(),j%2?'#766957':'#cabea2')
  brush(x-3,372+R()*13,x+dx-5,Y-15-R()*15,4+4*R(),j%3?'#685f50':'#ad9e81')
 }
 // На нижних концах побегов висят отдельные крупные капли.
 for(let i=0;i<20;i++){
  const a=R(),x=148+380*a,y=403-23*a+R()*9,p=(t*(1.3+R())+i*.311)%1
  const k=y+p*p*(43-9*a),X=x+breeze*p*3
  alpha(pool*.92)
  brush(X,k-p*12,X+.5,k,3.8,wet)
  grain(X,k,1.82,2.8,wet)
  grain(X-.46,k-.7,.84,1.28,pale)
 }
 alpha(1)
 window.zigongWorker(g,true,t)
 // Расположение отверстий в координатах рисунка из трёх отдельных предметов.
 g.save()
 if(tall){
  // Та же рама наверху, ниже — крупный план всех четырёх отводов.
  g.translate(211,342)
  const mist=g.createRadialGradient(260,146,60,260,146,274)
  mist.addColorStop(0,'#f6efe3');mist.addColorStop(.65,'#f6efe3db');mist.addColorStop(1,'#f6efe300')
  g.fillStyle=mist;g.fillRect(-18,-135,552,570)
  g.scale(.596,.596)
 }else{g.translate(585,67);g.scale(.568,.568)}
 g.translate(-505,-330)
 g.save()
 g.clip(new Path2D('M504 329H1246V912H692L504 807Z'))
 window.zigongDetail(g,2,505,330,740,580)
 g.restore()
 g.save()
 shape([[537,620],[936,351],[1034,390],[624,662]],'#00000000');g.clip()
 alpha(.9*fill)
 const level=65*(1-fill)
 const water=g.createLinearGradient(723,470,782,551)
 water.addColorStop(0,shade);water.addColorStop(.71,wet);water.addColorStop(1,edge)
 shape([[535,627+level],[936,359+level],[1036,396+level],[623,669+level]],water)
 for(let i=0;i<75;i++){
  const x=540+487*R(),y=976-x*.665+R()*98+level+1.5*sin(t*2+i)
  brush(x,y,x+29,y-19,2+6*R(),i%4?pale+'74':edge+'ac')
 }
 brush(541,626+level,937,360+level,6,pale+'d9')
 g.restore()
 const rows=[
  [[763,763],[807,783],[850,805]],[[845,683],[895,704],[933,723]],
  [[947,607],[995,627],[1036,646]],[[1037,532],[1079,549],[1118,565]]
 ]
 for(const [j,holes] of rows.entries())for(const [i,[x,y]] of holes.entries()){
  const v=(t*1.35+i*.29+j*.49)%1,q=fade(.46+i*.041+j*.009,.53+i*.041+j*.009)
  const d=(j?59:117)*v*v*q,wind=3*breeze*sin(t*2+i+j)
  alpha(.92*q)
  brush(x,y,x+wind,y+20+6*sin(4*t+j),7,wet)
  brush(x,y+3,x+wind,y+11+d,5,wet)
  grain(x+wind,y+11+d,4.4,6.8,wet)
  grain(x+wind-1.6,y+9+d,1.35,3.8,pale)
 }
 g.restore()
 g.restore()
}

/* Солеварня. Слой туши на нижнем листе 1024 × 512. */
window.zigongPan=function(g,u,t,red,hint=0,tall=false){
 const {sin,cos,sqrt,PI,min,max,abs}=Math
 const rng=i=>{const x=sin(i*78.23+26.82)*3552;return x-Math.floor(x)}
 const ease=(a,b,x=u)=>{const k=max(0,min(1,(x-a)/(b-a)));return k*k*(3-2*k)}
 function pen(x,y,X,Y,w,color){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=color;g.stroke()
 }
 function paint(color){g.fillStyle=color;g.fill()}
 function wash(y,h,...colors){
  const c=g.createLinearGradient(0,y,0,y+h)
  colors.forEach((v,i)=>c.addColorStop(i/(colors.length-1),v))
  return c
 }
 function stain(x,y,r,h,inside,outside){
  g.save();g.translate(x,y);g.scale(r,h)
  const c=g.createRadialGradient(0,0,.03,0,0,1)
  c.addColorStop(0,inside);c.addColorStop(1,outside);g.fillStyle=c
  g.fillRect(-1,-1,2,2);g.restore()
 }
 g.save()
 if(tall){g.translate(-52,8);g.scale(1.63,1.63)}
 window.zigongLeaf(g,2)
 g.scale(560/1024,260/512)
 g.beginPath();g.rect(0,0,1024,tall?675:512);g.clip()
 g.lineJoin='round';g.lineCap='round'
 const boil=.47+.53*ease(.01,.17)*(1-ease(.46,.61))-.13*ease(.64,.8),dry=ease(.02,.574)
 const scoop=ease(.65,.713),dump=ease(.884,.95)
 // В глубине топки — отблески на камнях и просветы пламени.
 const lick=u===0?hint:0,nudge=u===.57?hint:0
 const heat=(.47+.53*boil+.18*lick)*(.91+.055*sin(6.7*t)+.035*sin(10.3*t))
 g.save();g.globalAlpha=heat
 stain(366,417,78,56,'#ac45299f','#b6501800')
 g.beginPath();g.moveTo(321,434);g.bezierCurveTo(325,365,408,357,413,433);g.closePath();g.clip()
 stain(367,425,57,38,'#f8ae6cec','#d7461100')
 for(let i=0;i<18;i++){
  const x=332+i*4.1,Y=425+3*sin(i),z=x+7*cos(3*t+i*.72)+2*sin(t*7)
  const h=(9+24*sin(i*.19))*(.79+.29*sin(5*t+i*.7)+.13*cos(t*8.3+i*.37))
   +lick*max(0,17-abs(i-9)*3.2)
  g.beginPath();g.moveTo(x-7,Y)
  g.bezierCurveTo(x-9,Y-h*.6,z+3,Y-.52*h,z,Y-h)
  g.quadraticCurveTo(x+8,Y-h*.37,x+6,Y-1)
  paint(wash(Y-h,h,'#db6a2408','#dc6b2680','#ffcf80bd','#f2a76535'))
  pen(x,Y-1,x+2,Y-4-rng(i)*6,2+rng(-i)*3,'#ffdea493')
 }
 if(lick>0)for(let i=0;i<2;i++){
  const k=(t*1.14+i*.48)%1,x=350+29*i+4*sin(5*k+i),y=417-k*38
  g.globalAlpha=lick*sin(k*PI)
  pen(x,y,x+1.4,y-3,2.7,'#edaf71')
 }
 g.restore()
 // Верхняя грань рассола остаётся за ближней стенкой железной чаши.
 g.save()
 g.beginPath();g.moveTo(95,277)
 g.bezierCurveTo(98,222,609,216,618,277)
 g.bezierCurveTo(609,333,104,333,95,277);g.clip()
 const level=284+24*dry
 g.beginPath();g.ellipse(356,level,258-30*dry,37-5*dry,0,0,2*PI)
 paint(red?wash(level-37,69,'#551c21ce','#962b31c9','#ad554c9c'):
   wash(level-37,69,'#223837b5','#486a65a7','#b2b59b95'))
 g.clip()
 for(let i=0;i<164;i++){
  const x=108+rng(i)*495,y=level-37+66*rng(i+92)
  const w=(3+36*rng(i+12))*(.74+.23*sin(t*.9+i))
  pen(x-w*.5,y,x+w*.5,y+sin(i+1.4*t),.55+rng(i+37)*2.1,
     i%3?(i%4?'#fbf2da31':'#2c272b30'):'#f5e9d54a')
 }
 if(boil){
  for(let i=0;i<54;i++){
   const k=(rng(i+55)+t*(.68+.46*rng(i+14)))%1,x=126+rng(i)*434+4*sin(t*1.7+i),y=level+(rng(i-26)-.5)*45-dry*4
   g.globalAlpha=boil*ease(0,.12,k)*(1-k)
   g.beginPath();g.ellipse(x,y,1+10*k,.8+3.8*k,0,.65,PI*1.6)
   g.lineWidth=2;g.strokeStyle='#fcf5ddee';g.stroke()
   pen(x,y-2*k,x+3,y-k-2,1.8,'#ebe2cc96')
  }
 }
 g.restore()
 // Грани сухой соли. Тень собирается у основания, на склоне остаются
 // охристые просветы и светлые крупинки неровной формы.
 function salt(x,y,w,h,seed,n){
  if(w<.5||h<.4)return
  g.save();g.translate(x,y)
  const p=z=>(1-abs(z))*(.94+.08*cos(z*12+seed)+.057*sin(z*31+seed))
  stain(0,2,w*1.18,h*.31,'#29263290','#382e2400')
  for(let j=0;j<3;j++){
   g.beginPath()
   for(let i=-21;i<=21;i++){
    const a=i/21
    g.lineTo(w*a,-h*(p(a)*(.99-j*.045)+.08*rng(seed+i+j)))
   }
   for(let i=10;i>=-10;i--)g.lineTo(i*.1*w,h*(.05+.12*rng(i+seed))*(1-i*i*.01))
   paint(j===0?'#ada9a061':j===1?'#e1d9ccab':wash(-h,h*1.2,'#fff9eb','#fbf7eb','#dedad1','#aaa79fa8'))
  }
  for(let i=0;i<n;i++){
   const a=2*rng(seed+i)-1,X=w*a,Y=-h*(p(a)*rng(i+80)-.07*rng(i+46))
   const r=min(5,w*.11)*(.17+.85*rng(i-29))
   const tint=i%5?i%4?'#fffdf3b8':'#77757649':'#bcad9689'
   pen(X-r,Y,X+r*.5,Y-r*.48,r,tint)
   if(i%3===0)pen(X-r,Y-r,X,Y-r*1.3,r*.48,'#fffef1b8')
  }
  g.restore()
 }
 for(let i=0;i<21;i++){
  const x=149+rng(i+5)*397,y=297+(rng(i-13)-.5)*23
  const k=ease(.17+.27*rng(i),.55)*(1-.95*scoop*ease(106,45,abs(x-361)))
  salt(x,y,k*(15+24*rng(i+47)),k*(4+16*rng(i-8)),i*22,13)
 }
 const mound=ease(.325,.57)*(1-scoop)
 salt(360,308,mound*96,mound*38,252,116)
 // Пар от чана продолжает размывку листа. Верх каждого шлейфа
 // подхватывает сквозняк, тонкий край набегает на широкую часть.
 g.save()
 for(let i=0;i<8;i++){
  const k=(t*(.18+.057*rng(i+11))+i*.38197)%1
  const phase=t*1.6+i*2.7,X=191+45*i+sin(phase)*8+28*k,Y=305-225*k
  const H=59+59*k+17*sin(phase*.66),s=sin(phase*.7+2.6*k)
  const A=X+sin(phase+2)*26,B=X+32*s,C=X+43*cos(phase*.56)+k*20
  g.globalAlpha=(.57+.43*boil)*sin(k*PI)
  stain(A,Y-.32*H,22+26*k,35+15*k,'#fff9ee66','#fff8ec00')
  stain(B,Y-.64*H,26+28*k,35+21*k,'#fff9ee54','#fff8ec00')
  const color=wash(Y-H,H,'#fdf6ed00','#fffdf699','#fffaef78','#fffaf000')
  for(let j=0;j<3;j++){
   const w=(j===0?36:j===1?17:5)*(.87+.25*cos(phase+j)),d=s*(j-1)*12
   g.beginPath();g.moveTo(X+d,Y)
   g.bezierCurveTo(A-21+d,Y-H*.33,B+36+d,Y-H*.62,C,Y-H)
   g.bezierCurveTo(B+36+d-w*1.5,Y-H*.59,A-21+d+w*.74,Y-H*.28,X+d,Y)
   paint(j?color:'#f9f4e92b')
  }
 }
 g.restore()
 // Оставляем передний плетёный край корзины открытым.
 const basketX=tall?512:804,basketY=tall?492:353
 if(tall){
  stain(basketX,594,190,25,'#4e433565','#79645400')
  window.zigongBasket(g,basketX,basketY)
 }
 salt(basketX,basketY,106*dump,63*dump,65,215)
 // К концу выварки лопата уже опущена слева от соли. Дальше
 // жест к корзине сразу ведёт её вправо под готовую горку.
 if(u>.46&&u<1){
  const ready=ease(.46,.57),enter=ease(.57,.65),sweep=ease(.65,.728),arc=ease(.708,.864),leave=ease(.95,1)
  const x=384-161*ready+74*enter+113*sweep+(basketX-390)*arc+123*leave+14*nudge
  const y=-95+371*ready+28*enter-20*sweep+(basketY-427)*arc-(tall?137:83)*sin(arc*PI)-334*leave+5*nudge
  const angle=-.04-.16*ready-.02*enter+.28*sweep-.09*arc-.95*ease(.845,.926)+.36*leave-.055*nudge
  g.save()
  if(u<.73){
   g.beginPath();g.moveTo(0,0);g.lineTo(1024,0);g.lineTo(1024,277)
   g.lineTo(618,277);g.bezierCurveTo(609,333,104,333,95,277)
   g.lineTo(0,277);g.closePath();g.clip()
  }
  g.translate(x,y)
  const a=63*cos(angle)+7*sin(angle),b=63*sin(angle)-7*cos(angle)
  // Древко с двумя обвязками
  for(let i=0;i<17;i++){
   const X=a+i-8,Y=b+i*.7-5
   const c=wash(-y,185,'#735d4500',i<3?'#3e3224ab':i>12?'#40342cbe':i<9?'#b8a489bc':'#785a40cb','#5e472dbf')
   pen(X,Y,X+535,Y-391,1.55+rng(i)*1.1,c)
  }
  for(let i=0;i<42;i++){
   const X=rng(i+25)*267,D=X*.73,Y=rng(i+44)*14-7
   if(y+b-D<46)continue
   pen(a+X,b-D+Y,a+X+13,b-D+Y-10,1.4,i%3?'#3c322e6e':'#d7c7ae98')
  }
  for(const z of [0,32])for(let i=0;i<8;i++){
   const X=a+z+1.33*i,Y=b-(z+1.33*i)*.73
   pen(X-6,Y-9,X+6,Y+9,1.6,i%2?'#45372eca':'#b59971f3')
  }
  g.rotate(angle)
  g.beginPath();g.moveTo(-76,-17)
  g.lineTo(9,-22);g.lineTo(51,-19);g.quadraticCurveTo(92,-8,57,10)
  g.lineTo(-53,20);g.lineTo(-65,16);g.closePath()
  paint(wash(-22,42,'#493f39','#76716b','#aca69c','#797876'))
  g.strokeStyle='#3c342fcb';g.lineWidth=2;g.stroke()
  for(let i=0;i<56;i++){
   const Y=-15+rng(i+54)*31,X=-63+rng(i+31)*85
   pen(X,Y,X+29*rng(i),Y-2,1+rng(i+11)*2,i%3?'#38384440':'#f0e2ca5a')
  }
  pen(-75,-16,-65,15,2.4,'#e1d9c8b9')
  pen(-64,16,42,10,1.7,'#ebdfceab')
  const slide=ease(.85,.913),s=scoop*(1-slide)
  salt(-8-53*slide,1,s*66,s*42,252,97)
  g.restore()
  if(u>.85&&u<.95)for(let i=0;i<145;i++){
   const k=(u-.85-rng(i)*.058)/.042
   if(k<0||k>1)continue
   const X=x-68*cos(angle)+(basketX+5-x+68*cos(angle))*k+sin(i)*(7+47*k)
   const Y=y-68*sin(angle),v=Y+k*k*(basketY-3-39*dump-Y)
   pen(X,v,X+sin(i+5)*1.6,v+1+k*5*rng(i+44),.6+rng(i+6)*4.3,i%4?'#fcf9eebf':'#c6b8a8a7')
  }
 }
 g.restore()
}

// Поворот рукояти запускает первую сцену. Дальше только два перехода по выбору игрока.
window.zigongChapters=[
 {tab:'Скважина',paint:'zigongWell',cut:.61,seconds:[2.78,2.1],action:'Пустить рассол по ветвям',
 text:'В Цзыгуне соль вываривали из подземного рассола. Его поднимали в бамбуковой трубке с кожаным клапаном. Над бадьёй клапан открывали крюком.'},
 {tab:'Бамбук',paint:'zigongRack',cut:.47,seconds:[1.65,2.82],action:'Выпарить соль',
 text:'От жёлоба отходили четыре бамбуковые трубки. Из мелких отверстий рассол капал на ветви. На ветру часть воды испарялась.'},
 {tab:'Солеварня',paint:'zigongPan',cut:.57,seconds:[2.94,2.45],action:'Завершить',final:true,
 text:'В Шэньхае рассол кипятили семь-восемь часов. Первые кристаллы называли «соляными цветами».'}
]
window.zigongProcess=function(){
 let page=0,u=0,age=0,red=false,busy=false,leaving=false
 const chapter=()=>window.zigongChapters[page]
 const ease=v=>v<0?0:v>1?1:v*v*(3-2*v)
 function start(n,reduced){
  page=n;age=0;u=reduced?1:0;busy=!reduced;leaving=false
 }
 return {
  open(color,reduced){red=color;start(0,reduced)},
  state:()=>({page,u,red,busy,leaving,age,chapter:chapter()}),
  play(reduced){
   if(leaving||chapter().final)return
   if(reduced)start(page+1,true)
   else{busy=leaving=true;age=0}
  },
  tick(dt,reduced){
   if(!busy)return
   if(reduced){start(page+(leaving?1:0),true);return}
   age+=dt
   if(leaving){if(age>=.28)start(page+1,false);return}
   const {cut,seconds:[a,b]}=chapter()
   const t=age-(page===0?1.06:.45),second=t-a-.43
   u=cut*ease(t/a)+(1-cut)*ease(second/b)
   if(second>=b+.3){u=1;busy=false}
  }
 }
}
window.zigongStyle=`
body[data-layout=moon][data-zdetail] :is(#view,#view *,#miniToggle){pointer-events:none!important}
body[data-layout=moon][data-zdetail]:not([data-zout]) :is(#view,#miniToggle),body[data-layout=moon][data-zdetail]:not([data-zout])::after{visibility:hidden;opacity:0;translate:13px 4px;scale:.96}
@media(prefers-reduced-motion:no-preference){
 body[data-layout=moon][data-zdetail] :is(#view,#miniToggle),body[data-layout=moon][data-zdetail]::after{transition:opacity .55s ease,translate .68s ease,scale .68s ease,visibility 0s .68s}
 body[data-layout=moon][data-zdetail][data-zout] :is(#view,#miniToggle),body[data-layout=moon][data-zdetail][data-zout]::after{transition:opacity .5s .24s ease,translate .67s .15s ease,scale .67s .15s ease,visibility 0s}
}
body .z-salt .zf{cursor:default}
.z-salt .zpaper{position:absolute;inset:0;pointer-events:none;z-index:-1}
.z-salt .zf[data-ink] .zpaper{display:none}
body .z-salt .zh[aria-busy=true]{cursor:default}
.z-salt{position:absolute;inset:0;pointer-events:none;color:#392d28;font:normal 18px/1.35 Georgia,'Times New Roman',serif;z-index:3;isolation:isolate}
.z-salt *{box-sizing:border-box}
.z-salt [hidden]{display:none!important}
body .z-salt button{position:relative;display:inline-flex;align-items:center;justify-content:center;min-height:44px;width:auto;margin:0;padding:5px 16px;border:none;background:none;box-shadow:none;border-radius:0;font:inherit;line-height:1.15;letter-spacing:normal;color:inherit;pointer-events:auto;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-tap-highlight-color:transparent;isolation:isolate;white-space:nowrap}
.z-salt button::before,.z-salt button::after{content:none}
.z-salt button:focus-visible{outline:2px solid #9a3e34;outline-offset:1px}
body .z-salt .zh{position:absolute;transform:translate(-50%,-50%);padding:0;touch-action:none;border-radius:45%;cursor:grab}
body .z-salt .zh:focus{outline:none}
body .z-salt .zh:focus-visible::after{content:'';position:absolute;inset:2px;pointer-events:none;border:2px dashed #863632;border-radius:4px}
body .z-salt .zh:active{cursor:grabbing}
body .z-salt .brush{cursor:pointer}
.z-salt .zf{position:absolute;inset:0;display:grid;grid-template-rows:minmax(0,1fr);grid-template-columns:100%;place-items:center;pointer-events:auto;isolation:isolate;overflow:hidden;padding:0 6px;overscroll-behavior:contain}
.z-salt .zf:not([data-ink]) .zpaper{background:radial-gradient(ellipse 58% 64% at 51% 44%,#f6efe3 22%,#f6efe3f5 48%,#f6efe3b3 68%,transparent 100%)}
.z-salt .zbody{position:relative;width:min(100%,760px);max-height:100%;margin:0 auto;padding:0 0 4px;display:flex;flex-direction:column;align-items:center;line-height:1.32}
.z-salt .zf[data-ink] .zbody::before{content:'';position:absolute;inset:-15% -16%;z-index:-1;pointer-events:none;background:radial-gradient(ellipse 57% 50%,#f4ecdfbd,transparent)}
.z-salt .zdrawing{display:flex;align-self:center;justify-content:center;width:100%;position:relative;flex-shrink:0;pointer-events:none}
.z-salt .zdrawing canvas{position:relative;animation:none;width:min(100%,var(--zw));height:auto;inset:auto;cursor:default;touch-action:none;display:block;aspect-ratio:560/260;pointer-events:auto}
body .z-salt .zdrawing canvas:focus-visible{outline:2px solid #8a3033;outline-offset:1px}
.z-salt .zf:not([data-ink]) .zdrawing canvas{cursor:default;touch-action:manipulation}
.z-salt [data-ink] canvas{aspect-ratio:550/350;cursor:crosshair}
.z-salt .zfoot{display:flex;flex-direction:column;align-items:center;flex-shrink:0;width:100%;pointer-events:auto}
.z-salt .zlines{display:grid;width:min(100%,554px);grid-template-columns:100%}
.z-salt .zlines>p{grid-area:1/1}
.z-salt .zlines>[aria-hidden]{visibility:hidden;pointer-events:none}
.z-salt .zcopy{isolation:isolate;position:relative;margin:6px auto 8px;display:flex;justify-content:center;align-items:center;min-height:4.7em;padding:8px 24px;width:min(100%,554px);text-wrap:balance;text-align:center;flex-shrink:0;color:#382820;font:inherit;pointer-events:auto}
body .z-salt .zf .znext::before,.z-salt .zcopy::before{position:absolute;content:'';inset:0;z-index:-1;background:linear-gradient(114deg,#f6f1e7f2,#f3ede0 64%,#f0e9d8fa);clip-path:polygon(0 2%,5% 3%,9% 1%,22% 3%,39% 0,58% 2%,66% 0,93% 2%,100% 1%,99% 16%,100% 28%,99.2% 48%,100% 74%,99% 90%,99.5% 99%,88% 98%,74% 100%,52% 98%,38% 100%,25% 98%,15% 100%,0 98%,1% 83%,0 74%,.9% 56%,0 33%,1% 22%)}
.z-salt .zbase{display:flex;min-height:44px;align-items:center;gap:12px;flex-shrink:0;justify-content:center;pointer-events:auto}
body .z-salt .zf .znext{color:#fff4dc;min-width:9em}
body .z-salt .zf .znext::before{background:linear-gradient(116deg,#80222b,#641123 45%,#862c31)}
body .z-salt .znext:active{transform:translateY(1px)}
body .z-salt .znext[aria-disabled=true]{cursor:default}
body :where(.z-salt .zf) button.zclose{background:#f8f2e5f2;position:absolute;top:17px;left:22px;z-index:2;font:normal 16px Georgia,serif;color:#572a21}
.z-salt [data-ink] .zcopy{min-height:0;margin:3px auto 9px;width:fit-content;max-width:95%;padding:8px 18px}
.z-salt[data-small]{font-size:16px}
body :where(.z-salt[data-small] .zf) button.zclose{top:56px;left:9px;min-height:36px;font-size:15px;padding-inline:12px}
.z-salt[data-small] .zcopy{font-size:15px;line-height:1.26;padding:7px 10px;min-height:5.7em}
.z-salt[data-small] [data-ink] .zcopy{min-height:0}
.z-salt[data-wide] .zbody{display:grid;grid-template-columns:53% 1fr;width:min(98%,1080px);column-gap:12px}
.z-salt[data-wide] .zcopy{min-height:0;margin-top:0}
.z-salt[data-wide] .zbase{gap:4px}
body :where(.z-salt[data-wide] .zf) button.zclose{top:8px;left:6px}
.z-salt[data-wide] .zfoot{align-self:center}
.z-salt[data-low] .zf .zbody,.z-salt[data-scroll] .zf .zbody{overflow-y:auto;overscroll-behavior:contain}
.z-salt[data-low] .zf .zcopy{padding:5px 9px;line-height:1.16;font-size:15px;min-height:0}
.z-salt[data-low] .zf .zbase button{min-height:36px}
.z-salt .z-land{display:none}
body[data-sheet][data-zdetail] .painted-scroll{overflow:visible}
body[data-sheet][data-zdetail] .z-salt .zf{
 height:100dvh;bottom:auto;box-sizing:border-box;background:#f6efe3;
 padding:max(60px,calc(env(safe-area-inset-top) + 52px)) max(8px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left))!important
}
body[data-sheet][data-zdetail] .zf .z-land{
 display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:70% 50%;
 opacity:.55;pointer-events:none;z-index:-2
}
body[data-sheet] .z-salt .zf[data-ink] .zbody{display:flex}
body[data-sheet] .z-salt[data-wide] .zf:not([data-ink]) .zbody{grid-template-columns:52% minmax(0,1fr)}
body[data-sheet] .z-salt:not([data-low]):not([data-wide]) .zcopy{font-size:clamp(16px,4.4vw,18px);line-height:1.35;padding:10px 14px;margin:12px auto 16px}
body[data-sheet] .z-salt .zf .zbase button{min-height:44px}

/* Вертикальный свиток. Рисунок, подпись и действие живут на одной бумаге. */
body[data-sheet][data-zdetail] .z-salt[data-tall] .zf{
 padding:max(50px,calc(env(safe-area-inset-top) + 48px)) 0 max(clamp(20px,5dvh,46px),env(safe-area-inset-bottom))!important
}
body[data-sheet] .z-salt[data-tall] .zf .zpaper{
 background:linear-gradient(to bottom,#f6efe347,#f6efe3a8 33%,#f6efe3e8 60%,#f6efe3fa 73%,#f6efe3ed 86%,#f6efe382)
}
body[data-sheet] .z-salt[data-tall] .zbody{width:100%;height:100%;max-height:min(930px,206vw);justify-content:space-evenly;padding:0}
body[data-sheet] .z-salt[data-tall] .zdrawing canvas{
 aspect-ratio:1;mask-image:linear-gradient(to bottom,transparent,#000 6%,#000)
}
body[data-sheet] .z-salt[data-tall] .zfoot{
 width:min(100%,520px);padding:10px max(6.25vw,env(safe-area-inset-left),env(safe-area-inset-right)) 0;gap:clamp(14px,3.8dvh,32px)
}
body[data-sheet] .z-salt[data-tall]:not([data-wide]) .zcopy{
 width:100%;font:normal clamp(16px,4.55vw,20px)/1.34 Georgia,'Times New Roman',serif;
 margin:0;padding:0;min-height:0;text-wrap:pretty;text-align:left;align-items:center;justify-content:flex-start
}
body[data-sheet] .z-salt[data-tall] .zcopy::before{content:none}
body[data-sheet] .z-salt[data-tall] .zbase{width:100%}
body[data-sheet] .z-salt[data-tall] .zf .znext{width:100%;max-width:370px;min-height:52px;font-size:clamp(16px,4.55vw,19px)}
`

/* Управление и кадрирование. Кнопка занимает только обод, остальная
   панорама передаёт обычный свайп навигации по атласу. */
window.zigongFrame=function(W,H,L,R,phone){
 const {max,min}=Math
 const usable=H-(phone?16:0),top=phone?65:74,short=usable<324
 const spread=W/usable>2.44
 const scale=spread?max(usable/239,(usable-top-14)/124):max(W/479,usable/239,min(usable/197,(W-L)/141))
 const y=max(usable-240*scale,min(0,(short?.87:.81)*usable-186*scale))
 const cx=L+(W-L)*(phone?.45:.425)
 const x=spread?cx-331*scale:min(0,max(W-480*scale,cx-331*scale))
 const minX=max(spread?230:0,(L-x)/scale),maxX=min(spread?405:480,(W-x)/scale)
 const edge=min(374,(R-x-13)/scale)
 const end=max(minX+42,min(363,edge))
 const start=max(minX+7,end-123,178)
 const limits={minX,maxX,start,width:max(32,end-start)}
 return {W,H,x,y,scale,spread,cx:x+331*scale,cy:y+84*scale,limits,short,top,L,R}
}
// В низком окне расширяем только пустые поля по краям листа.
window.zigongGround=function(g,art,f){
 const {x,y,scale:s,W,spread}=f
 if(!spread){g.drawImage(art,x,y,480*s,240*s);return}
 const k=(art.naturalWidth||art.width)/480
 const col=(a,b,u,v)=>g.drawImage(art,a*k,0,(b-a)*k,art.naturalHeight||art.height,u,y,v-u,240*s)
 const l=x+230*s,r=x+405*s
 col(0,230,0,l+.5);col(405,480,r-.5,W);col(230,405,l,r)
}
window.mountZigong=function(c,images,atlas){
 'use strict'
 const host=c.parentElement,body=document.body,ctx=c.getContext('2d')
 const [art,wheel,prints]=images
 const model=window.zigongProcess(),picture=window.zigongPicture(art,wheel)
 window.zigongPrints(prints,picture.wheelInk)
 const abort=new AbortController(),on=(el,ev,fn)=>el.addEventListener(ev,fn,{signal:abort.signal})
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const {min,max,abs,sin,PI}=Math
 const weak=navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4||navigator.connection?.saveData
 const stone=window.zigongStone(art,weak)
 const gbg=document.createElement('canvas'),paper=gbg.getContext('2d')
 host.insertBefore(gbg,c)
 host.removeAttribute('aria-hidden')
 gbg.style.pointerEvents='none'
 gbg.style.filter='url(#silkBalance)'
 c.dataset.sail='salt';c.style.filter='none';c.style.pointerEvents='auto'
 c.style.touchAction='none';c.setAttribute('aria-hidden','true')
 const root=document.createElement('div')
 const typeset=s=>s.replace(/(^|\s)([ВвСсИиКкАаУуОо]|по|на|из|за|ко|до|со|во|На|За|Из|Их|От|—) /g,'$1$2\u00a0')
 root.className='z-salt'
 root.innerHTML='<style>'+window.zigongStyle+'</style>'+
 '<button class="zh wheel" aria-label="Повернуть рукоять ворота" aria-haspopup="dialog"></button>'+
 '<button class="zh brush" aria-label="Рисовать соляной тушью" aria-haspopup="dialog"></button>'+
 '<div class="zf" hidden><div class="zpaper"></div><button type="button" class="zclose panorama-exit">← К берегу</button>'+
 '<div class="zbody" role="dialog">'+
 '<div class="zdrawing"><canvas data-sail="detail"></canvas></div>'+
 '<div class="zfoot"><div class="zlines"><p class="zcopy" aria-live="polite"></p>'+
 window.zigongChapters.map(ch=>'<p class="zcopy" aria-hidden="true">'+typeset(ch.text)+'</p>').join('')+'</div>'+
 '<div class="zbase"><button class="znext" disabled></button></div></div></div></div>'
 host.append(root)
 const $=sel=>root.querySelector(sel)
 const hit=$('.wheel'),brush=$('.brush'),veil=$('.zf'),card=$('.zbody'),close=$('.zclose'),foot=$('.zfoot')
 const canvas=$('canvas'),g=canvas.getContext('2d'),text=$('.zcopy'),next=$('.znext')
 let active=false,disposed=false,f,dpr,key='',raf=0,last=null
 let t=0,scene='',pointer=null,guideAt=0,wasCovered=true,dialog=false,stamp='',needs=false,clock=0
 let shownPage=-1,tall=false,lastTap=-Infinity
 let settle=null,gear=null,pull=0,turn=0,shownTurn=0,coast=null,transition=[],retiring=false,rinse=0,hover=null
 const scrollPaper=$('.zpaper'),illustration=$('.zdrawing')
 // На телефоне этот же загруженный рисунок заполняет пространство за свитком.
 // Холст берега под ним не меняет размер, поэтому ось ворота остаётся на месте.
 art.className='z-land';art.alt='';art.draggable=false
 veil.append(art)
 const covered=()=>!active||disposed||document.hidden||body.dataset.sheet==='full'||body.hasAttribute('data-page')||dialog
 const clamp=t=>max(0,min(1,t)),ease=t=>(t=clamp(t),t*t*(3-2*t))
 const place=(el,x,y,w,h)=>Object.assign(el.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
 function frame(){
  if(covered())return
  const r=host.classList?.contains('painted-scroll')?host.getBoundingClientRect():c.getBoundingClientRect(),W=r.width,H=r.height
  if(!W||!H)return
  const phone=atlas&&body.hasAttribute('data-sheet')
  const panel=atlas&&document.querySelector('#panel'),view=atlas&&document.querySelector('#view')
  const L=atlas&&!phone?max(0,panel.getBoundingClientRect().right-r.left):0
  const R=view?max(W*.58,(view.offsetLeft??view.getBoundingClientRect().left)-r.left):W
  const sig=[W,H,L,R,phone,phone&&window.innerHeight,window.devicePixelRatio].join('/')
  if(sig===key)return
  key=sig;f=window.zigongFrame(W,H,L,R,phone)
  dpr=min(window.devicePixelRatio||1,weak?1.5:2,Math.sqrt((weak?940000:2080000)/(W*H)),2130/max(W,H))
  for(const item of [gbg,c]){
   item.width=max(1,Math.round(W*dpr));item.height=max(1,Math.round(H*dpr))
  }
  const {cx,cy,scale}=f
  paper.setTransform(dpr,0,0,dpr,0,0);paper.imageSmoothingQuality='high'
  window.zigongGround(paper,art,f)
  const pen=window.zigongPenPlace(f)
  place(hit,cx,cy,max(62,41*scale),max(66,46*scale))
  place(brush,pen.x,pen.y,pen.w,max(48,pen.w*.36))
  arrange(H)
  drawMain();if(scene)sizeDetail()
 }
 function arrange(H){
  const {W,L}=f,phone=atlas&&body.hasAttribute('data-sheet')
  const small=W-L<600||H<540,wide=W-L>636&&H<454
  root.toggleAttribute('data-small',small)
  root.toggleAttribute('data-wide',wide)
  root.toggleAttribute('data-low',H<(wide?300:410))
  veil.style.left=L+'px'
  veil.style.paddingTop=(wide?55:small?94:77)+'px'
  veil.style.paddingBottom=(phone?16:6)+'px'
 }
 function sizeDetail(){
  const ink=scene==='ink'
  const phone=atlas&&body.hasAttribute('data-sheet')
  const H=phone&&veil.clientHeight||f.H
  if(phone)arrange(H)
  tall=!!(phone&&!ink&&H>=440&&H>f.W*1.25)
  root.toggleAttribute('data-tall',tall)
  const ratio=ink?550/350:tall?1:560/260
  const small=root.hasAttribute('data-small'),wide=root.hasAttribute('data-wide')
  const pad=phone&&window.getComputedStyle?window.getComputedStyle(veil):veil.style
  const h=H-parseFloat(pad.paddingTop)-parseFloat(pad.paddingBottom)
  // Запас под самую высокую из трёх подписей уже известен до первого кадра.
  const base=ink?6:Math.max(small?151:169,(foot.offsetHeight||0)+5)
  root.toggleAttribute('data-scroll',!ink&&(wide?h<base:h<base+102))
  const w=Math.min(ink?642:732,f.W-f.L-(tall?0:13),ratio*max(ink?108:102,wide?h-10:h-base))
  root.style.setProperty('--zw',w+'px')
  canvas.width=Math.round(w*min(2,dpr));canvas.height=Math.round(canvas.width/ratio)
  g.setTransform(canvas.width/(ink?550:560),0,0,canvas.height/(ink?350:tall?560:260),0,0)
  paint()
 }
 function drawMain(){
  if(!f)return
  const {W,H,cx,cy,scale}=f
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H)
  let guide=0
  if(!scene&&!gear&&!coast&&settle){
   const u=reduced.matches?1:clamp((t-settle.at)/.61)
   turn=settle.from*(1-ease(u))
   if(u===1)settle=null
  }
  shownTurn=turn
  if(!scene&&!gear&&!coast){
   const u=(t-guideAt)%25
   if(reduced.matches)guide=.94
   else if(u>=0&&u<7.7){
    const v=u%3.8
    guide=.97*ease(u/.47)*(1-ease((u-6.95)/.72))
    shownTurn+=1.36*ease((v-.41)/1.62)*(1-ease((v-2.27)/1.47))
   }
  }
  picture.draw(ctx,f,t,reduced.matches,pull,shownTurn)
  stone.distant(ctx,f,reduced.matches||scene||gear||coast?-1:(t-guideAt)%25)
  if(guide)window.zigongTurnHint(ctx,f,shownTurn-.76,guide)
 }
 function cursor(){
  let icon='default'
  if(scene==='ink'){
   if(pointer?.cloth)icon='grabbing'
   else if(hover&&stone.isCloth(550*hover.x,350*hover.y))icon='grab'
   else if(hover&&stone.onRock(550*hover.x,350*hover.y))icon='crosshair'
  }
  if(canvas.style.cursor!==icon)canvas.style.cursor=icon
 }
 function fill(){
  const ink=scene==='ink',q=model.state(),ch=q.chapter
  const id=[scene,q.page,q.leaving].join('/')
  const changed=stamp.split('/')[1]!==String(q.page)||!stamp.startsWith(scene+'/')
  cursor()
  if(stamp===id)return
  stamp=id
  card.setAttribute('aria-label',ink?'Соляная тушь':ch.tab)
  foot.hidden=ink
  next.hidden=ink||!ch.action
  close.hidden=!ink&&!!ch.final&&!q.leaving
  next.disabled=next.hidden
  next.setAttribute('aria-disabled',String(q.leaving))
  next.textContent=ink?'':ch.action
  if(changed)text.textContent=ink?'':typeset(ch.text)
  canvas.tabIndex=ink?0:-1
  canvas.setAttribute('role','img')
  canvas.setAttribute('aria-label',ink?'Соляная тушь. Ведите по камню. Клавиша Delete стирает рисунок':ch.tab)
 }
 function paint(){
  needs=false
  if(!scene||retiring)return
  const ink=scene==='ink'
  g.clearRect(0,0,ink?550:560,ink?350:tall?560:260)
  if(ink){
   needs=stone.draw(g,clock,!!pointer&&!pointer.cloth,reduced.matches)
   if(!needs&&!rinse&&!pointer&&!reduced.matches){
    rinse=setTimeout(()=>{
     rinse=0
     if(!covered()&&!retiring&&scene==='ink'&&!pointer){stone.nudge(clock);wake()}
    },stone.canWash()?11500:5400)
   }
  }
  else{
   const q=model.state()
   if(shownPage!==q.page){shownPage=q.page;card.scrollTop=0}
   const age=q.age
   // Прежний лист плавно гаснет. Во время чтения под рисунком нет работающего таймера.
   const fade=q.leaving?1-ease(age/.28):q.busy&&q.page?ease(age/.44):1
   canvas.style.opacity=text.style.opacity=String(fade)
   g.save();window[q.chapter.paint](g,q.u,reduced.matches?0:clock,q.red,0,tall);g.restore()
   needs=q.busy&&!reduced.matches
  }
  fill()
 }
 // Ось ворота не меняется. Лист раздвигается от неё в обе стороны.
 function stopMotion(){
  for(const a of transition){a.onfinish=null;a.cancel()}
  transition=[]
 }
 function fly(exit,done){
  if(exit)body.dataset.zout=''
  if(exit&&transition.length&&transition[0].playState==='running'&&!reduced.matches){
   const all=transition.slice()
   for(const a of all){a.onfinish=null;a.reverse()}
   all[0].onfinish=done;return
  }
  stopMotion()
  if(reduced.matches||!canvas.animate||!active||disposed){done?.();return}
  const ink=scene==='ink',r=c.getBoundingClientRect()
  const ms=ink?(exit?910:1180):(exit?690:910)
  const tween=(el,frames)=>{
   const a=el.animate(frames,{duration:ms,easing:'cubic-bezier(.39,.03,.24,1)',fill:'both',direction:exit?'reverse':'normal'})
   transition.push(a);return a
  }
  if(!ink){
   // Один и тот же центр в координатах окна для бумаги и красочного слоя.
   const X=r.left+f.cx,Y=r.top+f.cy
   const reveal=el=>{
    const b=el.getBoundingClientRect()
    const l=100*clamp((X-b.left)/b.width),h=100*clamp((Y-b.top)/b.height)
    const edge=(offset,x,y)=>{
     const v=[h*(1-y), (100-l)*(1-x), (100-h)*(1-y),l*(1-x)]
     return {offset,clipPath:'inset('+v.map(n=>n.toFixed(3)+'%').join(' ')+' round '+(6*(1-offset))+'px)'}
    }
    return tween(el,[edge(0,0,0),edge(.18,.12,.43),edge(.46,.51,.91),edge(.85,.96,1),edge(1,1,1)])
   }
   const paperMotion=reveal(scrollPaper)
   const drawingMotion=reveal(illustration)
   tween(c,[{opacity:1},{opacity:.95,offset:.12},{opacity:0,offset:.42},{opacity:0}])
   // Подпись читается целиком с начала сцены, край свитка не проходит через буквы.
   tween(veil,[{opacity:0},{opacity:1,offset:.43},{opacity:1}])
   paperMotion.onfinish=()=>{
    if(done){done();return}
    paperMotion.onfinish=null;paperMotion.cancel();drawingMotion.cancel()
   }
   return
  }
  const {x,y}=window.zigongPenPlace(f),b=canvas.getBoundingClientRect()
  const dx=b.left+b.width*.5-x-r.left,dy=b.top+b.height*.58-y-r.top
  canvas.style.transformOrigin='50% 58%'
  gbg.style.transformOrigin=x+'px '+y+'px'
  c.style.transformOrigin=gbg.style.transformOrigin
  tween(gbg,[{transform:'scale(1)'},{transform:'scale(1.085)'}])
  tween(c,[{transform:'scale(1)',opacity:1},{transform:'scale(1.08)',opacity:0,offset:.71},{transform:'scale(1.085)',opacity:0}])
  tween(veil,[{opacity:0},{opacity:0,offset:.08},{opacity:1,offset:.71},{opacity:1}])
  // Подпись приходит вместе с первой размывкой и не меняется во время работы.
  const grow=tween(canvas,[{transform:'translate('+(-dx)+'px,'+(-dy)+'px) scale(.5)',opacity:0},
   {opacity:0,offset:.25},{opacity:1,offset:.89},{transform:'translate(0,0) scale(1)',opacity:1}])
  grow.onfinish=()=>{
   if(done){done();return}
   // Не оставляем трансформацию над интерактивной областью.
   grow.onfinish=null;grow.cancel()
   drawMain()
  }
 }
 function open(name){
  if(covered()||scene||gear)return
  hover=null;coast=null;hit.removeAttribute('aria-busy')
  scene=name;clock=0;stamp='';shownPage=-1;lastTap=-Infinity;canvas.style.opacity='1'
  if(scene==='ink')stone.start(0,reduced.matches)
  else{
   model.open(!!window.zigongNextRed,reduced.matches);window.zigongNextRed=!model.state().red
  }
  hit.hidden=brush.hidden=true
  body.dataset.zdetail=name;veil.hidden=false;veil.toggleAttribute('data-ink',name==='ink')
  card.scrollTop=0;drawMain();fill();sizeDetail();fly(false);wake()
 }
 function leave(restore=true,keyboard=false){
  if(!scene||retiring&&restore)return
  const prev=scene==='ink'?brush:hit
  retiring=true;hover=null;drop();cursor();clearTimeout(rinse);rinse=0
  const finish=()=>{
   stopMotion()
   scene='';pull=0;retiring=false;veil.hidden=true;hit.hidden=brush.hidden=false
   delete body.dataset.zdetail;delete body.dataset.zout;hover=null
   if(disposed||!active)return
   turn=Math.atan2(sin(turn),Math.cos(turn))
   settle={at:t,from:turn};guideAt=t+.65
   if(restore&&keyboard)prev.focus({preventScroll:true})
   drawMain();wake()
  }
  if(!restore||covered())finish()
  else fly(true,finish)
 }
 const keyboardClick=e=>e?.detail===0&&!e.pointerType
 function run(e){
  if(!scene||retiring||pointer)return
  if(scene==='ink'){clearTimeout(rinse);rinse=0;stone.wash(clock)}
  else{
   // Смотреть до конца необязательно. Повторный тап не должен пропустить целый лист.
   if(model.state().leaving)return
   if(e&&!keyboardClick(e)){
    if(e.timeStamp-lastTap<400)return
    lastTap=e.timeStamp
   }
   if(model.state().chapter.final){leave(true,keyboardClick(e));return}
   model.play(reduced.matches)
  }
  paint();wake()
 }
 function drop(){
  const prev=pointer;pointer=null;stone.release(clock);cursor()
  if(prev&&canvas.hasPointerCapture(prev.id))canvas.releasePointerCapture(prev.id)
 }
 function touch(e){
  const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
  return {x:x/r.width,y:y/r.height,dx:x,dy:y}
 }
 function move(e,first=false){
  if(!pointer||e.pointerId!==pointer.id||retiring)return
  const p=touch(e)
  if(scene==='ink'){
   if(pointer.cloth){
    if(abs(p.dx-pointer.dx)+abs(p.dy-pointer.dy)>5)pointer.drag=true
    if(pointer.drag)stone.rub(550*p.x,350*p.y)
   }else stone.contact(550*p.x,350*p.y,clock,first,e.pressure||.5,e.timeStamp)
  }
  needs=true;schedule()
 }
 function polar(e){
  const r=c.getBoundingClientRect()
  const x=((e.clientX-r.left-f.cx)/f.scale-5.7)/.72
  const y=(e.clientY-r.top-f.cy)/f.scale-1.19+.09*x
  return Math.hypot(x,y)>3?Math.atan2(y,x):null
 }
 on(hit,'pointerdown',e=>{
  if(covered()||gear||coast||scene||e.button!==0||!e.isPrimary)return
  e.preventDefault();settle=null;turn=shownTurn
  gear={id:e.pointerId,x:e.clientX,y:e.clientY,last:polar(e),amount:0,origin:turn}
  hit.setPointerCapture(e.pointerId);drawMain()
 })
 function launchFromDrag(){
  const {id}=gear
  gear=null
  if(hit.hasPointerCapture(id))hit.releasePointerCapture(id)
  open('works')
 }
 function pullWheel(e){
  if(!gear||gear.id!==e.pointerId)return
  const a=polar(e)
  if(a!==null&&gear.last!==null){
   const d=a-gear.last
   turn+=Math.atan2(sin(d),Math.cos(d))
   gear.amount=abs(turn-gear.origin)
  }
  gear.last=a
  const length=Math.hypot(e.clientX-gear.x,e.clientY-gear.y)
  pull=clamp(gear.amount/1.26)
  // Запускаем историю в самом жесте, до отпускания. Случайная дрожь в центре не считается.
  if(gear.amount>=.52&&length>=max(6,2.4*f.scale)){launchFromDrag();return}
  schedule()
 }
 function beginTurn(){
  if(covered()||coast||gear||scene)return
  if(reduced.matches){open('works');return}
  settle=null;turn=shownTurn;coast={since:t,start:turn}
  hit.setAttribute('aria-busy','true');wake()
 }
 function releaseWheel(e){
  if(!e){coast=null;hit.removeAttribute('aria-busy')}
  if(!gear||e&&e.pointerId!==gear.id)return
  if(e?.type==='pointerup')pullWheel(e)
  if(!gear)return
  const {id,amount}=gear;gear=null
  if(hit.hasPointerCapture(id))hit.releasePointerCapture(id)
  if(!e||e.type!=='pointerup'){pull=0;turn=0;guideAt=t;drawMain();return}
  drawMain()
  if(amount>.31)open('works')
  else beginTurn()
 }
 on(hit,'pointerenter',e=>{
  if(!scene&&!gear&&!coast&&!covered()&&e.pointerType==='mouse'&&(t-guideAt)%25>7.45){
   guideAt=t;wake()
  }
 })
 on(hit,'pointermove',pullWheel);on(hit,'pointerup',releaseWheel)
 on(hit,'pointercancel',releaseWheel);on(hit,'lostpointercapture',releaseWheel)
 on(hit,'click',e=>{if(!e?.detail)beginTurn()});on(brush,'click',()=>open('ink'))
 on(root,'pointerdown',e=>e.stopPropagation())
 on(root,'pointerup',e=>e.stopPropagation())
 on(veil,'click',e=>{if(e.target===veil)leave()})
 on(close,'click',e=>leave(true,keyboardClick(e)))
 on(next,'keydown',e=>{if(e.repeat&&e.key==='Enter')e.preventDefault()})
 on(next,'click',run)
 on(canvas,'pointerdown',e=>{
  if(scene!=='ink'||!e.isPrimary||e.button!==0||retiring||pointer||covered())return
  clearTimeout(rinse);rinse=0
  e.preventDefault()
  const at=touch(e),cloth=stone.isCloth(550*at.x,350*at.y)
  hover=e.pointerType==='touch'?null:at
  if(!cloth&&!stone.onRock(550*at.x,350*at.y)){paint();return}
  pointer={id:e.pointerId,...at,drag:false,cloth}
  canvas.setPointerCapture(e.pointerId);move(e,true);cursor()
 })
 on(canvas,'pointermove',e=>{
  if(scene!=='ink')return
  if(e.pointerType!=='touch'){hover=touch(e);cursor()}
  move(e)
 })
 on(canvas,'pointerleave',()=>{hover=null;cursor()})
 on(canvas,'pointerup',e=>{
  if(!pointer||e.pointerId!==pointer.id)return
  const tap=pointer.cloth&&!pointer.drag
  drop()
  if(tap)run()
  else{paint();wake()}
 })
 on(canvas,'keydown',e=>{
  if(scene==='ink'&&['Delete','Backspace'].includes(e.key)){
   e.preventDefault();e.stopPropagation();if(!e.repeat&&!covered())run()
  }
 })
 on(canvas,'contextmenu',e=>e.preventDefault())
 on(canvas,'pointercancel',()=>{drop();paint();wake()})
 on(canvas,'lostpointercapture',e=>{if(pointer?.id===e.pointerId)drop()})
 on(window,'blur',()=>{hover=null;drop();releaseWheel()})
 on(document,'keydown',e=>{
  if(!scene||covered())return
  if(e.key==='Escape'){
   e.preventDefault();e.stopPropagation()
   leave(true,true)
  }
 })
 function schedule(){if(!raf&&!covered())raf=requestAnimationFrame(loop)}
 function wake(){last=null;schedule()}
 function loop(now){
  raf=0
  if(covered()){last=null;return}
  const dt=last===null?0:min(.16,max(0,(now-last)/1000))
  const interval=gear||coast ? .031 : scene ? (scene==='works'&&!pointer&&!model.state().busy ? (weak?.103:.077) : scene==='ink'&&!pointer&&!stone.flowing ? .066 : weak ? .046 : .032) : weak ? .106 : .081
  if(last!==null&&dt<interval){schedule();return}
  last=now
  if(scene){
   clock+=dt
   if(scene==='works')model.tick(dt,reduced.matches)
   paint()
   if(needs&&!reduced.matches)schedule()
   else last=null
  }else{
   t+=dt
   if(coast){
    const u=reduced.matches?1:clamp((t-coast.since)/.68)
    pull=ease(u);turn=coast.start+1.73*pull
    if(u>=1){coast=null;open('works');return}
   }
   drawMain()
   if(gear||coast||!reduced.matches)schedule()
   else last=null
  }
 }
 function update(){
  dialog=!!document.querySelector('dialog[open]')
  if(raf)cancelAnimationFrame(raf)
  raf=0;last=null
  if(covered()){wasCovered=true;drop();releaseWheel();clearTimeout(rinse);rinse=0;return}
  if(wasCovered&&!scene)guideAt=t
  wasCovered=false
  frame();if(scene==='works'&&reduced.matches)model.tick(0,true)
  if(scene)paint()
  schedule()
 }
 if(prints)prints.refresh=()=>{if(scene==='works'&&!covered())paint()}
 on(window,'focus',()=>{if(!scene&&!gear&&!coast&&!covered()&&(t-guideAt)%25>7.45){guideAt=t;wake()}})
 on(document,'visibilitychange',update);on(reduced,'change',update)
 const observer=new MutationObserver(update)
 observer.observe(body,{attributes:true,attributeFilter:['data-sheet','data-page']})
 for(const dlg of document.querySelectorAll('dialog'))observer.observe(dlg,{attributes:true,attributeFilter:['open']})
 return {frame,switchMode(on){
  if(disposed||active===on)return
  active=on;key='';if(on)guideAt=t;if(!on){releaseWheel();leave(false)};update()
 },dispose(){
  disposed=true;releaseWheel();leave(false);cancelAnimationFrame(raf);observer.disconnect()
  if(prints)prints.refresh=null
  abort.abort();gbg.remove();root.remove();window.zigongPrints(null,null)
 }}
}
