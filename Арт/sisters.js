;(()=>{
function scrollHand(g,x,y,k,alpha){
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
}
// Рисуем на общем холсте, до фильтра шёлка. Единица фигуры = 1/60 её роста.
const tau=2*Math.PI,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n))
const ease=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,u)=>a+(b-a)*u
const road=[[828,427],[854,417],[872,408],[884,399],[903,395],[926,390],[945,385],[966,381],[983,376],[1012,370],[1036,367],[1060,363],[1080,358],[1100,356],[1120,354],[1150,348]]
function altitude(x){
 const i=clamp(road.findIndex(([X])=>x<X),1,road.length-1)
 const [a,y]=road[i-1],[b,z]=road[i]
 return mix(y,z,clamp((x-a)/(b-a)))
}
// Четыре маленьких выреза в подмалёвке. Над дорогой продолжается та же дымка.
// Исходный свиток общий с Гунгашанем и остаётся нетронутым.
function emptyTrail(g,art){
 g.save()
 const mask=new Path2D()
 for(const [x,y,w] of [[925,356,35],[960,351,32],[991,344,30],[1014,339,29]]){
  const base=y+w
  mask.moveTo(x-3,y-2);mask.lineTo(x+4,y-2);mask.lineTo(x+9,y+w*.65)
  mask.lineTo(x+5,y+w*.7);mask.lineTo(x+5,base-1)
  mask.lineTo(x-5,base+1);mask.lineTo(x-21,base+1)
  mask.lineTo(x-21,y+12);mask.lineTo(x-9,y+6);mask.closePath()
 }
 g.clip(mask)
 // У самой кромки оставляем неровности травы и тонкую дорожку.
 g.drawImage(art,887,304,137,33,898,336,136,59)
 g.beginPath()
 for(let x=899;x<1030;x++){
  const fleck=1.5*Math.sin(.43*x)+.95*Math.sin(1.7*x)+.5*Math.cos(4*x)
  g.lineTo(x,altitude(x)-4+fleck)
 }
 g.lineTo(1030,398);g.lineTo(899,398);g.clip()
 g.drawImage(art,920,397,128,45,900,356,138,46)
 g.beginPath()
 for(let x=900;x<1032;x++)g.lineTo(x,altitude(x)+.65*Math.sin(x*.31))
 g.lineWidth=3.25;g.strokeStyle='#deb580';g.stroke()
 g.restore()
}
const outlines=new Map()
function silk(g,d,fill,ink,width){
 let p=outlines.get(d)
 if(!p){p=new Path2D(d);outlines.set(d,p)}
 if(fill){g.fillStyle=fill;g.fill(p)}
 if(ink){g.lineWidth=width;g.strokeStyle=ink;g.stroke(p)}
}
function line(g,colour,width,x,y,a,b,c,d,e,f){
 g.beginPath();g.moveTo(x,y);g.bezierCurveTo(a,b,c,d,e,f)
 g.strokeStyle=colour;g.lineWidth=width;g.stroke()
}
function oval(g,x,y,w,h,angle,paint){
 g.fillStyle=paint;g.beginPath();g.ellipse(x,y,w,h,angle,0,tau);g.fill()
}
const pearl='#ecd1b3',rim='#765e4e9e',hair='#312723'
const sashes=['#5b6468','#805457','#526d69','#9b482f']
// Разные причёски и покрой рукава, один ветер. Точка (0,0) всегда на тропе.
function walk(g,p,i,t,lift,sky){
 const {x,y,z}=p
 const phase=t*2.35-i*.82,wave=Math.sin(phase),gust=Math.sin(phase*1.48-.2)
 const dx=wave*2.3+gust*1.1+3.1*sky.breeze-3.5*sky.squall, tilt=[-.03,.07,-.04,.02][i]
 const rub=sashes[i],reach=[.94,1.10,.99,1.06][i]
 g.save();g.translate(x,y);g.scale(z,z);g.globalAlpha=.92;g.lineCap='round';g.lineJoin='round'
 oval(g,-5,.5,13,1.35,-.18,'#4e443e59')
 // Дальний рукав и два края пояса описывают разные дуги.
 g.save();g.translate(0,-39);g.rotate(-.08+.07*wave+.15*lift)
 silk(g,'M1 0 C-5 8 -14 14 -24 14 Q-17 19 -10 15 L3 11Z','#c9b8a7',rim,.55)
 g.restore()
 line(g,'#f1dbc3de',1.45,-1,-30,-9,-18,-18,-29+dx,-30,-18-dx)
 line(g,rub,.54,-2,-30,-13,-20,-21,-28+dx,-34,-17-dx)
 // Задний край платья движется, место опоры и верхние складки закреплены.
 g.beginPath();g.moveTo(0,-35)
 g.bezierCurveTo(-3,-26,-5,-11+dx,-25+dx,-6+dx)
 g.bezierCurveTo(-17,-3,-14,2,4,0)
 g.quadraticCurveTo(8,-16,3,-35);g.closePath()
 g.fillStyle='#ceb79f';g.fill();g.strokeStyle=rim;g.lineWidth=.72;g.stroke()
 silk(g,'M0 -34 C-5 -19 -3 -12 -16 -2 Q-10 2 4 -1 Q8 -18 3 -34Z',pearl)
 line(g,'#9b81758c',.75,-1,-29,-3,-20,-2,-11,-13+dx,-4)
 line(g,'#82675d80',.55,2,-28,3,-24,-2,-6,-5,0)
 line(g,'#f8e1c4cc',1.3,1,-29,-1,-16,5,-12,1,-2)
 line(g,'#f8e0b680',.96,-23+dx,-6+dx,-14,-2,-13,1,3,-1)
 g.translate(0,-32);g.rotate(tilt-.034*lift)
 silk(g,'M-2 -16 Q-7 -14 -5 -8 L-4 0 L4 -1 Q6 -11 2 -16Z',pearl,rim,.72)
 silk(g,'M-3 -15 L2 -4 3 -13 M-5 -2 L4 -4 5 -1 -4 1Z',rub)
 silk(g,'M-1 -21 L4 -19 Q6 -17 5 -16 L6 -15 5 -14 Q5 -11 2 -12 L1 -9 -3 -14Z','#dfb188','#705148',.5)
 silk(g,'M-6 -15 C-7 -24 5 -24 6 -18 Q2 -19 1 -16 L-3 -11Z',hair)
 if(i===0||i===3)oval(g,-1.7,-23,3.8,i===0?3.5:2.4,.15,hair)
 if(i===1)oval(g,-5,-19.8,3,3.7,-.5,hair)
 if(i===2){oval(g,1,-21,3.3,2.1,0,hair);oval(g,-4,-20,3.1,2.5,0,hair)}
 line(g,'#c69252',.8,-7,-21,-4,-20,0,-22,5,-22)
 oval(g,i===0?1:-5,-21.5,1.6,1.45,.3,i===3?'#ac3b2b':pearl)
 // Концы волос отстают от прядей у лица.
 const fall=[5,1,8,2][i]+2.7*wave+10*sky.ice-3.3*sky.squall-4.1*sky.breeze
 g.beginPath();g.moveTo(-5,-19)
 g.bezierCurveTo(-7,-11,-10,-6+dx,-27,fall)
 g.quadraticCurveTo(-17,fall-.4,-11,-5+dx)
 g.quadraticCurveTo(-13,-1,-20,fall+3)
 g.quadraticCurveTo(-4,-2,-1,-17)
 g.closePath()
 const tail=g.createLinearGradient(-3,-16,-24,fall)
 tail.addColorStop(0,hair);tail.addColorStop(.58,'#49362eee');tail.addColorStop(1,'#62433440')
 g.fillStyle=tail;g.fill()
 line(g,'#b1a09469',.55,-4,-15,-6,-10,-10,-5+dx,-19,fall-1)
 line(g,'#372d29a6',.72,-6,-15,-9,-4+dx,-24,fall,-29,fall-1)
 line(g,'#422a2699',.64,-3,-13,-9,4,-21+dx,4,-25,fall+6)
 // Кисть ведёт рукав. Нижний край следует за ней под собственной тяжестью.
 g.translate(0,-10)
 const a=mix(1.17+.045*wave,[-1.02,-.58,-.34,-.16][i],lift)
 const X=(17+lift*2.7)*reach*Math.cos(a),Y=17*reach*Math.sin(a)
 g.beginPath();g.moveTo(-2,-2)
 g.bezierCurveTo(1,-4,5,Y+5.4*lift,X,Y-1.6);g.lineTo(X-.4,Y+2)
 g.bezierCurveTo(X-4,Y+6+lift*2,X-3+dx,Y+8+lift*7,X-6+dx,Y+10+lift*10)
 g.bezierCurveTo(X-8,15,-4,9,-3,1);g.closePath()
 g.fillStyle=pearl;g.fill();g.strokeStyle=rim;g.lineWidth=.67;g.stroke()
 line(g,'#a0826eaa',.63,0,1,X-5,Y+10*lift,X-5,Y+6,X-6+dx,Y+9+lift*10)
 line(g,'#9b795ca0',.58,2,3,X-3,Y+5+lift*4,X-12+dx,Y+13,X-6+dx,Y+9+lift*10)
 line(g,'#f3dbb7',1,0,-1,1,-2,6,Y+4*lift,X,Y)
 g.translate(X,Y);g.rotate(a-.14*lift)
 line(g,rub,1.05,-1,-1.6,0,-.8,-1,1,-1,2)
 silk(g,'M0 -1 L2 -1 Q3 -3.2 4 -2 L3 -.75 9 -1.4 Q8 1.5 1 1Z','#d0a079','#604232',.66)
 g.restore()
 return [x+z*(X+5*Math.cos(a)),y+z*(-42+Y+5*Math.sin(a))]
}

// Мэйхуа. Не вращаем весь венчик как значок — лепестки раскрываются по очереди.
function bloom(g,x,y,r,turn,opening=1,opacity=1){
 if(opacity<=.005||opening<=0||r<=0)return
 g.save();g.translate(x,y);g.rotate(turn);g.scale(r/10,r/10);g.globalAlpha*=clamp(opacity)
 const h=g.createRadialGradient(0,0,1,0,0,17)
 h.addColorStop(0,'#fffae4a8');h.addColorStop(.6,'#fffae440');h.addColorStop(1,'#fffae400')
 g.fillStyle=h;g.fillRect(-17,-17,34,34)
 for(let j=0;j<5;j++){
  const u=ease((opening-.062*(j*3%5))/.75)
  if(u===0)continue
  g.save();g.rotate(j*tau/5+.08*Math.sin(j*7));g.scale((.26+.74*u)*(.9+.12*Math.sin(j*13)),(1+.085*Math.cos(8*j))*u)
  silk(g,'M0 -1 C-8 -5 -4 -12 -.5 -10 C4 -12 7 -5 0 -1Z',j===3?'#e3c9b2':'#f6dfc3','#65534bab',.65)
  silk(g,'M-3 -7 Q-2 -2 0 -2 Q-1 -5 -3 -7Z','#c68c759b')
  g.restore()
 }
 oval(g,0,0,2.1,1.9,0,'#903923')
 for(let j=0;j<7;j++){
  const a=j*tau/7,l=j%2?2.45:3.26
  oval(g,l*Math.cos(a),l*Math.sin(a),.51,.7,a,'#9b592d')
 }
 g.restore()
}
const take=(i,k)=>i*k-Math.floor(i*k)
function blizzard(g,W,H,t,row,protect,quiet,sky){
 const [first,,,last]=row,reach=last.x-first.x,span=reach*.5+45
 const {ice,wind,gold,squall,dusk,windTime,fallTime,breeze}=sky
 const n=quiet?42:Math.round(clamp(W*H/2900,70,176))
 const cx=(first.x+last.x)/2,driven=wind+squall
 for(let i=1;i<=n*(1+(quiet?0:1.55));i++){
  const extra=i>n?clamp(squall+wind*.49+.28*dusk):1
  if(extra<.01)break
  const a=take(i,.75487766),near=take(i,.6823278)
  const speed=(.036+.069*near)*Math.max(H,400)
  const u=take(i*.618034+fallTime*speed/H,1)
  const sway=(1-ice)*.013*Math.sin(i+t*(.62+near*.5))
  const x=take(a-windTime*(12+near*23)/W+sway,1)*W,y=u*H
  const dx=(x-cx)/span,lane=mix(first.y,last.y,clamp((x-first.x)/reach))
  const dy=(y-lane+first.z*37)/(first.z*63+10)
  const visible=1-protect*ease((1.2-dx*dx-dy*dy)*2.8)
  g.globalAlpha=(.34+.62*near)*Math.sin(Math.PI*u)**.45*visible*extra*(1-gold*.66)
  const angle=mix((i*.68+t*.85)%Math.PI,Math.PI*.5+Math.atan(breeze*2+squall*1.83),clamp(ice+driven))
  oval(g,x,y,(.79+1.72*near)*(1+.56*ice+.51*driven),.52+.66*near,angle,'#fff8ed')
 }
 for(let j=1;j<=36;j++){
  const u=take(j*.75488+windTime*(.152+.018*(j%6)),1),f=1.42*u-.21
  const x=last.x-reach*f
  const arc=Math.sin(Math.PI*u)**.77
  const y=mix(last.y,first.y,f)-first.z*(24+arc*(20+79*protect+10*Math.sin(t*1.1+f*7)))
    +Math.sin(j*3.1+u*5)*17+8*Math.sin(t*2+j*.67)
  g.globalAlpha=(.19+.57*protect)*Math.sin(Math.PI*u)*(1-ice)*(1-.67*gold)
  oval(g,x,y,1.4+j%3*.56,.76,j*.31+t,'#fffae7')
 }
 g.globalAlpha=1
}
function shower(g,x,y,t,R,alpha,count=15){
 if(t<=0||t>=1||alpha<=0)return
 g.save()
 const r=R*t*(2-t)
 for(let i=1;i<=count;i++){
  const angle=i*2.4+.68*t,d=r*(.48+.52*take(i,.643))
  g.globalAlpha=alpha*ease(t*7)*ease((1-t)*1.8)
  oval(g,x+Math.cos(angle)*d,y+Math.sin(angle)*d*.69+t*t*15,1.2+(i%3)*.65,.71+.35*(i%2),angle+t*1.6,'#fff3df')
 }
 g.restore()
}
// При раскрытии руки снежные хлопья сходятся к пальцам.
function offering(g,px,py,z,u,quiet){
 const gather=quiet?1:ease(u/1.12)
 const r=z*(10.3+(quiet?0:Math.sin(u*3)*.74))
 if(!quiet){
  g.save()
  for(let i=1;i<=27;i++){
   const k=ease((u-i*.014)/.95)
   if(k<=0||k>=1)continue
   const a=i*2.4+.84*k,R=z*(1-k)*(27+take(i,.7123)*58)
   g.globalAlpha=Math.sin(k*Math.PI)**.45
   oval(g,px+Math.sin(a)*R,py-6*z-(.68+.46*Math.cos(a))*R,1.8,.85,a,'#fff6dc')
  }
  g.restore()
 }
 bloom(g,px+1.5*z,py-r*.74,r,.13,gather,.96)
}

// Силуэт четырёх вершин на общем листе snow. Между небом и камнем есть
// ещё один план — там встаёт солнце. Все координаты в пикселях исходника.
const horizon=new Path2D('M0 204 L367 207 411 205 426 199 434 196 440 188 444 189 456 176 468 156 477 156 489 149 492 145 501 124 505 125 515 116 528 91 534 97 545 88 554 108 558 110 565 131 569 130 575 136 579 132 587 146 594 148 600 154 613 149 623 140 628 141 647 134 664 112 674 110 686 97 690 100 696 99 708 81 713 81 720 76 730 56 736 55 749 40 756 49 761 51 768 65 775 70 782 70 792 99 801 101 809 115 815 117 821 115 830 127 840 128 846 125 854 140 862 142 874 153 883 147 890 148 901 133 909 131 916 124 926 98 931 99 938 94 942 87 949 94 957 109 967 112 969 111 976 124 986 125 996 136 1004 135 1009 139 1017 155 1026 153 1035 146 1045 137 1056 139 1062 135 1071 123 1076 125 1090 116 1102 90 1110 92 1122 82 1136 109 1141 109 1145 117 1156 123 1164 121 1173 133 1177 134 1184 142 1193 144 1198 149 1254 96 L1254 0 H0Z')
const summits=[[535,91,112],[751,43,161],[943,87,97],[1120,84,108]]
// Граница ближнего склона. Низкое облако скрывается за ним.
const valley=new Path2D('M0 0H1254V94L1249 145 1242 157 1230 150 1229 144 1213 140 1199 148 1184 158 1177 167 1193 167 1195 176 1189 181 1187 205 1174 205 1163 201 1151 207 1145 198 1149 192 1139 183 1123 181 1103 192 1099 201 1112 199 1105 209 1087 220 1094 224 1117 213 1109 226 1105 238 1105 259 1083 272 1094 276 1094 288 1071 283 1052 290 1062 296 1036 319 1041 321 1065 313 1057 322 1050 351 1020 358 970 377 912 388 890 396 859 411 839 424 766 455 631 520 360 550 0 612Z')
function mountainWeather(repaint){
 let source=[0,0,0,0,0],mode=-1,changed=0,spin=1,previous=0
 let windTime=0,fallTime=0,clothTime=0,turn=0
 const sheet=new Image(),onset=[0,0,0,0,0]
 sheet.decoding='async'
 const at=(now,quiet)=>{
  const progress=quiet?1:ease((now-changed)/(mode===4?1.8:1.04))
  return source.map((v,i)=>mix(v,+(i===mode),progress))
 }
 function call(i,now,quiet){
  source=at(now,quiet)
  // Второе касание меняет направление порыва, сохраняя положение облаков.
  if(i===1)spin=-spin
  mode=i;changed=onset[i]=now
  if(i>=0&&!sheet.src){
   sheet.onload=repaint
   sheet.src='Арт/слои/tagong-mist.webp'
  }
 }
 function paint(g,now,quiet,frame){
  const {x,y,k,compact}=frame
  const skyTop=((compact?59:82)-y)/k
  const w=at(now,quiet),[ice,wind,gold,squall,dusk]=w
  const elapsed=i=>quiet?3.2:now-onset[i]
  const dt=quiet?0:clamp(now-previous,0,.1)
  previous=now
  const eddy=quiet?spin:Math.cos(turn*.82)*spin
  const breeze=-wind*eddy
  turn+=dt*(wind+.2)*spin
  const still=1-.99*ice-.7*gold-.25*dusk
  windTime+=dt*(still+5.9*breeze+4.4*squall)
  clothTime+=dt*(still+2.35*wind+2.8*squall)
  fallTime+=dt*(1-.52*gold+.31*ice+.17*wind+1.1*squall-.25*dusk)
  const weather={ice,wind,breeze,gold,squall,dusk,windTime,fallTime,clothTime}
  if(mode<0)return weather
  const pulse=age=>quiet?1:ease(age/.24)*ease((4.8-age)/1.8)
  const t=quiet?0:now
  g.save();g.translate(x,y);g.scale(k,k)
  function ink(colour,a,blend='source-over'){
   if(a<.002)return
   g.save();g.globalCompositeOperation=blend;g.globalAlpha=clamp(a)
   g.fillStyle=colour;g.fillRect(0,0,1254,627);g.restore()
  }
  function glaze(top,bottom,y0=0,y1=570){
   const grad=g.createLinearGradient(0,y0,0,y1)
   grad.addColorStop(0,top);grad.addColorStop(1,bottom);return grad
  }
  function wash(X,Y,rx,ry,c,alpha,blend='screen'){
   if(alpha<.003)return
   g.save();g.globalCompositeOperation=blend;g.globalAlpha=clamp(alpha)
   g.translate(X,Y);g.scale(rx,ry)
   const light=g.createRadialGradient(0,0,0,0,0,1)
   light.addColorStop(0,c);light.addColorStop(.46,c+'91');light.addColorStop(1,c+'00')
   g.fillStyle=light;g.fillRect(-1,-1,2,2);g.restore()
  }
  // Небольшие оттиски с уже существующего листа. Без сети работают свет, снег и тени.
  function stamp(rect,X,Y,size,a,mirror=1){
   if(a<.005||!sheet.naturalWidth)return
   const [u,v,width,height]=rect,q=sheet.naturalWidth/1254
   g.save();g.translate(X,Y);g.scale(mirror,1);g.globalAlpha=clamp(a)
   g.drawImage(sheet,u*q,v*q,width*q,height*q,-size/2,-size*height/width/2,size,size*height/width)
   g.restore()
  }
  const bank=[0,443,1254,255],veil=[515,891,700,180]
  // Строгая. Небо выстуживается. Свет касается только верхних граней,
  // уходящая вниз пелена обнажает дальний хребет.
  if(ice>.001){
   ink(glaze('#5690c5','#8db3c4'),.31*ice,'multiply')
   ink('#305073',.26*ice,'overlay')
   ink(glaze('#40628b','#95a4b200',35,290),.19*ice)
   g.save();g.clip(horizon)
   ink(glaze('#456d90','#a4bec4',0,197),.52*ice)
   g.restore()
   for(const [a,b,r] of summits)wash(a,b+32,r,r*.75,'#e1f4ff',.49*ice)
   const drop=ease(elapsed(0)/2.2)
   wash(825,157+251*drop,544,61,'#e8e2d5',.41*ice*(1-drop))
   stamp(bank,761,210+211*drop,676,ice*.49*(1-drop))
  }
  // Переменчивая. Облака и их тени движутся на разной высоте.
  if(wind>.001){
   const phase=quiet?.52*spin:Math.sin(turn*.82)
   const band=814+295*phase
   ink(glaze('#76749c','#727e8b'),.29*wind,'multiply')
   wash(band-90,222,353,590,'#524260',.62*wind,'multiply')
   wash(865-239*phase,182,323,320,'#ffb250',.31*wind)
   g.save();g.clip(valley)
   stamp([0,65,1240,352],band,138+39*Math.cos(turn*.82),513,wind*.65)
   stamp(bank,991-230*phase,256+26*phase,528,wind*.54,-1)
   stamp(veil,542+280*phase,318-45*phase,378,wind*.55)
   g.restore()
  }
  // Отзывчивая. Ближняя вершина передаёт рассвет соседним гребням.
  // Обратный отблеск сходит по туману к самому путнику.
  if(gold>.001){
   const age=elapsed(2)
   ink(glaze('#f07227','#ed963d',12,402),.23*gold,'overlay')
   ink(glaze('#f9c79d','#cbbab1',126,545),.44*gold,'multiply')
   g.save();g.clip(horizon)
   const sy=mix(146,clamp(skyTop+26,92,122),ease(age/2.26))
   wash(852,sy,179,113,'#f57825',gold*.35)
   if(sheet.naturalWidth)stamp([55,759,456,456],852,sy,61,.96*gold)
   else {g.globalAlpha=gold*.82;oval(g,852,sy,25,25,0,'#bf4726')}
   stamp(veil,841+Math.sin(.36*t)*14,sy+19,146,.92*gold)
   g.restore()
   for(let j=0;j<4;j++){
    const [a,b,r]=summits[j],delay=(3-j)*.46
    const light=ease((age-delay)/.74)
    wash(a-8,b+43,1.25*r,r,'#ff8930',gold*light*(.14+.27*ease((delay+2.2-age)/1.4)))
    wash(a-12,b+73,r,78,'#f17931',gold*light*.23,'overlay')
   }
   const back=ease((age-1.42)/2.02)
   wash(481+back*500,208+back*169,278,85,'#ff9c40',.34*gold*pulse(age))
   wash(970,372,355,128,'#ffb04e',gold*back*.19)
  }
  // Четвёртая сначала ждёт. В снегу с трудом различим перевал.
  if(squall>.001){
   ink('#524758',squall*.32,'multiply')
   g.save();g.clip(valley)
   ink(glaze('#bfbccc','#decec2',70,342),.42*squall)
   for(let j=0;j<3;j++){
    const a=quiet?.44:Math.sin(t*.92+j*.67)
    stamp(bank,813+a*309,109+86*j+25*a,735,.67*squall,j===1?-1:1)
   }
   g.restore()
  }
  // После дара — синий час. Путь проявляется от ладони к нижнему краю склона.
  if(dusk>.001){
   const age=elapsed(4)
   ink(glaze('#212c59','#4b6181',5,570),.69*dusk,'multiply')
   ink(glaze('#283664','#38517b',40,556),.27*dusk)
   g.save();g.clip(horizon)
   ink(glaze('#101932','#37365b',0,161),dusk*.59)
   for(let j=1;j<=61;j++){
    const X=394+take(j,.67159)*839,Y=5+take(j,.49305)*159
    g.globalAlpha=dusk*(.54+.34*Math.cos(j+t*1.35))
    oval(g,X,Y,j%6?.58:1,j%6?.58:1,0,'#ffefd2')
   }
   const rise=mix(153,clamp(skyTop+21,89,122),ease(age/2.89))
   wash(1031,rise,95,95,'#e0e5ff',dusk*.38)
   g.globalAlpha=dusk*.86;oval(g,1031,rise,18.5,18.5,0,'#f4dac2')
   g.save();g.clip();stamp([55,759,456,456],1031,rise,39,.135*dusk);g.restore()
   stamp(veil,1013+12*Math.sin(t*.38),rise+13,148,.43*dusk)
   g.restore()
   for(const [a,b,r] of summits)wash(a,b+24,r*1.05,r*.72,'#b4d2ff',.43*dusk)
   wash(974,368,211,74,'#e19a56',.36*dusk)
  }
  // Дорожка следует живописной кромке. Тёплая линия читается и в крупном плане.
  if(dusk>.005||gold>.005){
   const age=elapsed(4)
   const a=dusk+.33*gold*ease((elapsed(2)-1.7)/1.3)
   const edge=quiet?1:ease((age-.05)/1.61)
   const light=g.createLinearGradient(815,0,1164,0)
   light.addColorStop(0,'#ffc17700');light.addColorStop(.21,'#ffd083')
   light.addColorStop(.77,'#fff0aa');light.addColorStop(1,'#ffae4a00')
   g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle=light
   g.beginPath()
   for(let X=1127;X>=828;X-=3)g.lineTo(X,altitude(X)+Math.sin(X*.47)*.42)
   g.globalCompositeOperation='screen'
   for(const [width,opacity] of [[14,.11],[6,.22],[2.3,.73]]){
    g.globalAlpha=a*opacity;g.lineWidth=width;g.stroke()
   }
   g.restore()
   wash(1090-224*edge,altitude(1090-224*edge)-4,50,27,'#ffd789',dusk*.8*pulse(age))
  }
  g.restore()
  return weather
 }
 return {call,paint,dispose(){sheet.onload=null}}
}

// Сыгуньяншань. Вход при открытии панорамы, один общий цикл с пейзажем.
window.mountSisters=function(box,art,reduce,repaint){
 const ui=document.createElement('div'),labels=['Строгая','Переменчивая','Отзывчивая','Принимающая дар']
 ui.className='sisters-scene';ui.setAttribute('role','group');ui.setAttribute('aria-label','Четыре сестры на тропе')
 ui.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:3'
 const status=document.createElement('span')
 status.setAttribute('role','status')
 status.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%)'
 let now=0,start=null,seen=false,opened=false,given=false,offered=-Infinity,firstGift=-Infinity,hide=false
 let row=[],W=0,H=0,dpr=1,short=false
 const climate=mountainWeather(repaint)
 let view
 const since=[-Infinity,-Infinity,-Infinity,-Infinity],release=[Infinity,Infinity,Infinity,Infinity]
 const hands=labels.map((label,i)=>{
  const button=document.createElement('button')
  button.type='button';button.className='sister-hit'
  button.setAttribute('aria-label',['Первая','Вторая','Третья','Четвёртая'][i]+' сестра. '+label)
  button.style.cssText='position:absolute;display:block;padding:0;margin:0;border:0;box-shadow:none;background:transparent;pointer-events:auto;cursor:pointer;touch-action:manipulation;outline-color:#933329;border-radius:9px;-webkit-tap-highlight-color:transparent'
  const dismiss=()=>{seen=true;hint(-1)}
  button.onfocus=button.onpointerdown=dismiss
  button.onpointerenter=e=>{if(e.pointerType==='mouse'&&(e.movementX||e.movementY))dismiss()}
  button.onclick=()=>{
   dismiss()
   for(let j=0;j<4;j++){
    if(i===j)release[j]=Infinity
    else if(release[j]===Infinity)release[j]=now
   }
   since[i]=now
   if(i===3){
    if(opened||given){
     if(!given)firstGift=now
     given=true;opened=false;offered=now;ui.dataset.offering='given'
     button.setAttribute('aria-label','Четвёртая сестра. Вновь поднять ветер над тропой')
    }else{
     opened=true;ui.dataset.offering='open'
     button.setAttribute('aria-label','Четвёртая сестра. Оставить снежный цветок в ладони')
    }
   }
   if(i===3&&row[i])target(button,row[i],i)
   climate.call(i===3&&given?4:i,now,reduce.matches)
   ui.dataset.answer=String(i+1)
   status.textContent=['Ветер стих. Снег падает отвесно над ледяными горами.','Ветер гонит облака и тени по склонам.','Свет переходит от вершины к вершине и возвращается на тропу.',given?'Сестра приняла дар. Метель разошлась и в сумерках засветилась тропа.':'В метели на ладони сестры собирается снежный цветок. Коснитесь ещё раз, чтобы оставить его ей.'][i]
   repaint()
  }
  ui.append(button)
  return button
 })
 ui.append(status);document.body.append(ui)
 let marked=-1
 function hint(i){
  if(i===marked)return
  if(marked>=0)hands[marked].classList.remove('sisters-hint')
  if(i>=0)hands[i].classList.add('sisters-hint')
  marked=i
 }
 // Единицы CSS. Оставляем четыре вершины, если ширина позволяет это сделать.
 function frame(width,height,ratio,compact){
  const w=width/ratio,h=height/ratio
  const portrait=compact&&w<h*1.6
  // При очень низкой шторке переносим группу в просвет слева от мини-карты.
  short=compact&&w>h*1.6&&h<236
  const k=Math.max(w/1254,h/621,short?1.12:.635)
  const sw=w/k,sh=h/k
  const sx=short?1254-sw:clamp(980-sw*(compact?(portrait?.5:.716):.779),0,1254-sw)
  let sy=377-sh*(compact&&!portrait?.635:.61)
  if(portrait)sy=Math.max(3,389-(h-97)/k)
  if(short)sy=400-(h-29)/k
  else if(compact&&!portrait)sy=Math.max(sy,374-(h-99)/k)
  return {sw,sx,sy:clamp(sy,3,624-sh)}
 }
 function target(button,p,i){
  const {x,y,z,bw}=p,raised=opened&&i===3
  const bh=Math.max(53,z*(raised?76:65))
  const extra=raised?z*14:0
  Object.assign(button.style,{left:x-bw/2+z*1.6+'px',top:y+5*z-bh+'px',width:bw+extra+'px',height:bh+'px'})
 }
 function fit(ox,oy,unit,ratio,ctx){
  const rect=box.getBoundingClientRect(),k=unit*480/art.width,s=k/ratio
  W=rect.width;H=rect.height;dpr=ratio
  ui.style.transform='translate('+rect.left+'px,'+rect.top+'px)'
  hide=H<128
  ui.hidden=hide
  if(hide)return
  ctx.save();ctx.translate(ox,oy);ctx.scale(k,k);emptyTrail(ctx,art);ctx.restore()
  view={x:ox/ratio,y:oy/ratio,k:s,compact:document.body.hasAttribute('data-sheet')}
  const step=clamp(54/s,46,79),mid=short?958:973+17*ease((step-64)/14)
  const gap=step*s,bw=Math.max(44,Math.min(78,gap-1))
  const scale=short?.73:clamp(.79*s,H<280?.71:.83,Math.min(gap/53,1.34))
  row=hands.map((button,i)=>{
   const u=mid+(i-1.5)*step,x=(ox+u*k)/ratio,y=(oy+altitude(u)*k)/ratio
   const p={x,y,z:scale*[1.02,.985,.99,1][i],bw}
   target(button,p,i)
   return p
  })
 }
 function draw(g,time){
  if(hide||!row.length)return
  const quiet=reduce.matches
  now=time
  if(start===null)start=time
  const t=quiet?0:time-start
  const age=i=>since[i]===-Infinity||quiet&&release[i]!==Infinity?Infinity:quiet?1.52:now-since[i]
  const opacity=i=>1-ease((now-release[i])/.67)
  const giftAge=quiet?1.4:now-offered,protect=given?(quiet?1:ease((now-firstGift)/.85)):0
  g.save();g.scale(dpr,dpr)
  const sky=climate.paint(g,now,quiet,view)
  blizzard(g,W,H,t,row,protect,quiet,sky)
  const palms=row.map((p,i)=>{
   const u=age(i)
   const lift=i===3&&opened?ease(u/.41):i===3&&given?ease((1.82-giftAge)/.88):ease(u/.35)*ease((2.12-u)/.76)*opacity(i)
   return walk(g,p,i,sky.clothTime,lift,sky)
  })
  // Снег становится цветком только в протянутой руке четвёртой.
  const [px,py]=palms[3],z=row[3].z
  if(opened)offering(g,px,py,z,age(3),quiet)
  if(given&&!quiet&&giftAge<1.6){
   const f=ease(giftAge/.79)
   bloom(g,px+z,py-7*z,10*z*(1-f),.13,1,1-f)
   shower(g,px,py-4*z,giftAge/1.56,49*z,.93,21)
  }
  for(let i=0;i<3;i++){
   if(!quiet&&age(i)<.72)shower(g,...palms[i],age(i)/.72,19*row[i].z,.76*opacity(i),8)
  }
  // Один проход руки при входе. Наведение ничего не запускает и не отменяет.
  const cursor=(t+.16)/1.74,index=Math.floor(cursor)
  if(!quiet&&!seen&&cursor>=0&&index<4){
   hint(index)
   const p=row[index],u=cursor-index
   const press=ease((u-.17)/.21)*ease((.74-u)/.24)
   const opacity=.93*ease(u*5)*ease((1-u)*5)
   const k=(.83-.13*press)*clamp(p.z,.88,1.08)
   const tipY=Math.min(p.y-p.z*16+6-press*8,H-21-42*k)
   scrollHand(g,p.x+4,tipY,k,opacity)
  }else hint(-1)
  g.restore()
 }
 return {fit,frame,draw,dispose(){climate.dispose();ui.remove();row=[]}}
}

})()