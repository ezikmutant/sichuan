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
 const {ice,wind,gold,squall,dusk,windTime,fallTime,breeze,sunny}=sky
 const n=quiet?42:Math.round(clamp(W*H/2900,70,176))
 const cx=(first.x+last.x)/2,driven=wind*(1-.92*sunny)+squall
 for(let i=1;i<=n*(1+(quiet?0:1.55));i++){
  const extra=i>n?clamp(squall+.46*ice+.2*wind*(1-sunny)+.14*dusk):1
  if(extra<.01)break
  const a=take(i,.75487766),near=take(i,.6823278)
  const speed=(.034+.06*near)*Math.max(H,400)
  const u=take(i*.618034+fallTime*speed/H,1)
  const sway=(1-ice)*.013*Math.sin(i+t*(.62+near*.5))
  const x=take(a-windTime*(12+near*23)/W+sway,1)*W,y=u*H
  const dx=(x-cx)/span,lane=mix(first.y,last.y,clamp((x-first.x)/reach))
  const dy=(y-lane+first.z*37)/(first.z*63+10)
  const visible=1-protect*ease((1.2-dx*dx-dy*dy)*2.8)
  g.globalAlpha=(.34+.62*near)*Math.sin(Math.PI*u)**.45*visible*extra*(1-gold*.91-sunny*wind*.94)
  const angle=Math.PI*.5+Math.atan(breeze*1.58+squall*1.58)+(1-clamp(ice+driven))*.88*Math.sin(i*.68+t*.85)
  oval(g,x,y,(.79+1.72*near)*(1+.24*ice+.38*driven),.52+.66*near,angle,'#fff8ed')
 }
 for(let j=1;j<=36;j++){
  const u=take(j*.75488+windTime*(.079+.009*(j%6)),1),f=1.42*u-.21
  const x=last.x-reach*f
  const arc=Math.sin(Math.PI*u)**.77
  const y=mix(last.y,first.y,f)-first.z*(24+arc*(20+79*protect+10*Math.sin(t*1.1+f*7)))
    +Math.sin(j*3.1+u*5)*17+8*Math.sin(t*1.14+j*.67)
  g.globalAlpha=(.19+.4*protect)*Math.sin(Math.PI*u)*(1-ice)*(1-.67*gold-.67*wind*sunny)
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
// Третий ответ начинается у ладони и возвращается туда с последней вершины.
function reflectedSun(g,x,y,z,u,opacity){
 const glow=ease(u/.53)*ease((1.82-u)/1.24)+ease((u-4.22)/1.07)*ease((6.72-u)/1.24)
 if(glow<.002)return
 g.save();g.translate(x,y);g.scale(z,z)
 const light=g.createRadialGradient(0,0,1.8,0,0,33)
 light.addColorStop(0,'#ffe7a7');light.addColorStop(.28,'#ffb05c83');light.addColorStop(1,'#e46f3900')
 g.globalCompositeOperation='screen';g.globalAlpha=glow*opacity
 g.fillStyle=light;g.fillRect(-33,-33,66,66)
 g.restore()
}
// Две неравные струи снега сходятся к цветку. Внешние хлопья сильно
// разнесены ветром, у раскрывшейся ладони вращение и скорость затихают.
function offering(g,px,py,z,u,quiet,storm,W,H){
 const gather=quiet?1:ease((u-.22)/1.37)
 const r=z*(10.3+(quiet?0:Math.sin(u*3)*.74))
 if(!quiet){
  g.save()
  const reach=Math.min(z*292,W*.55),height=Math.min(z*205,H*.52)
  for(let i=1;i<=105;i++){
   const lead=take(i,.61803),near=take(i,.75487)
   const travel=1.84+near*1.29
   const age=u-lead*1.37
   if(age<=0)continue
   const phase=age/travel,k=phase%1
   const side=i%4?1:-1
   const q=1-k,radius=q*(.58+.46*near)
   const angle=q*5.2+lead*.79+Math.sin(near*13)*.38
   const x=px+side*reach*radius*Math.sin(angle)+12*q*Math.cos(u*2.7+i)
   const y=py-7*z-height*radius*(.68+.46*Math.cos(angle))+10*q*Math.sin(u*2+i)
   const opacity=phase<1?1:.58*storm
   g.globalAlpha=ease(k*4)*ease(q*6)*opacity*(.34+.57*near)
   oval(g,x,y,(1.05+near*1.48)*z,.53+.4*near,side*angle+u,'#fff6dc')
  }
  g.restore()
 }
 bloom(g,px+1.5*z,py-r*.74,r,.13,gather,.96)
}

// Влага над гребнями. Координаты привязаны к исходному свитку, поэтому
// смена размера окна не перестраивает рисунок и не сбрасывает ветер.
function mountainAir(){
 const w=396,h=210,scale=2.5,count=w*h
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 const ctx=c.getContext('2d'),layer=ctx.createImageData(w,h)
 const noise=new Float32Array(128*128),warp=new Float32Array(count)
 const fold=new Float32Array(count),grain=new Float32Array(count)
 const gully=new Float32Array(count),hollow=new Float32Array(count)
 let state=8215
 for(let i=0;i<noise.length;i++){
  state=(Math.imul(state,1664525)+1013904223)>>>0
  noise[i]=state/2147483648-1
 }
 function air(x,y){
  const u=Math.floor(x),v=Math.floor(y),a=ease(x-u),b=ease(y-v)
  const l=u&127,r=(u+1)&127,t=(v&127)<<7,d=((v+1)&127)<<7
  return mix(mix(noise[t+l],noise[t+r],a),mix(noise[d+l],noise[d+r],a),b)
 }
 // Дальний туман задерживается в расщелинах. На ближних скалах
 // и у тропы слой тоньше, в ложбинах между пиками он собирается снова.
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const n=j*w+i,x=264+scale*i,y=scale*j
  const ridge=(X,Y,a,b)=>ease(1-((x-X)/a)**2-((y-Y)/b)**2)
  const rock=ridge(715,297,154,168)+ridge(911,261,95,115)+ridge(1185,240,132,142)
  gully[n]=1-.81*clamp(rock)
  hollow[n]=ease((altitude(clamp(x,828,1149))-y+16+6*air(x/22,y/27))/79)
  warp[n]=17*air(x/168,y/58)+6*air(x/61,y/27)+4*Math.sin(x*.025+y*.064)
  fold[n]=30*air(x/120,y/91)+7*air(x/29,y/18)
  grain[n]=air(x*.34,y*.49)
 }
 const bank=(height,level,r)=>clamp(1-((height-level)/r)**2)
 // Разные скорости у мелких прядей и у глубокой тени. При прояснении
 // туман растворяется на месте, от середины седловины к вершинам.
 return function draw(g,time,sky,fall,white){
  const {ice,wind,gold,squall,dusk,sunny}=sky
  const cover=wind*(1-sunny),sun=wind*sunny
  const amount=ice+wind+gold+squall+dusk
  if(amount<.002)return
  const drift=time*9,steam=layer.data
  const pulse=13*Math.sin(time*.32)
  const iceLevel=167+239*fall
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const n=j*w+i,k=n*4,x=264+i*scale,y=j*scale
   const X=x+fold[n],Y=y+warp[n]
   const broad=air((X+.62*drift)/148,Y/54+time*.027)
   const fine=air((X+1.24*drift)/63,Y/20-.69*broad)
   const curl=air((X+.91*drift)/27,Y/11+.49*fine-.37*broad)
   const wash=.59*broad+.36*fine+.23*curl+.047*grain[n]
   const height=Y+13*fine+21*broad
   const shadow=bank(height,92+pulse+24*wash,127)
   const rift=ease(1-((x-1014+wash*105)/317)**2)
   const middle=bank(height,221+23*broad,83)*gully[n]
   const low=bank(height,304-29*broad,72)
   const iceFog=bank(height,iceLevel,83)
   const wisp=bank(Y+6*broad+4*curl,102+pulse,22)
   const stroke=(shadow*.77+middle*.65+low*.54)*hollow[n]
   const vapour=cover*stroke+sun*stroke*(1-.88*rift)*.57
    +ice*iceFog*(.64-.32*fall)+gold*(middle*.38+low*.32)+dusk*middle*.36
    +wisp*(.48*gold+.49*dusk+.34*sun)
    +squall*(.29*shadow+.26*middle+.29*low)*hollow[n]+white*stroke*.66
   const edge=clamp(vapour*.86+.8*wash+.06)
   const silk=ease(1-Math.abs(edge-.63)*7)*.14
   const depth=ease(edge)*.67+silk+.15
   const alpha=clamp(vapour*depth,0,.76)
   // На просвет остаётся тонкая серебристая кромка. В синей тени
   // размыв полупрозрачен, сквозь него читаются тушевые грани вершины.
   const tone=194+wash*28+silk*103+18*white+14*ice-35*cover*shadow-24*dusk
   steam[k]=tone+36*gold+22*sun-6*cover
   steam[k+1]=tone+10+10*gold+4*sun
   steam[k+2]=tone+18+17*dusk-24*gold-27*sun
   steam[k+3]=255*alpha*ease((524-y)/61)*ease(i/30)
  }
  ctx.putImageData(layer,0,0)
  g.drawImage(c,264,0,990,525)
 }
}

// Силуэт четырёх вершин на общем листе snow. Между небом и камнем есть
// ещё один план — там встаёт солнце. Все координаты в пикселях исходника.
const horizon=new Path2D('M0 204 L367 207 411 205 426 199 434 196 440 188 444 189 456 176 468 156 477 156 489 149 492 145 501 124 505 125 515 116 528 91 534 97 545 88 554 108 558 110 565 131 569 130 575 136 579 132 587 146 594 148 600 154 613 149 623 140 628 141 647 134 664 112 674 110 686 97 690 100 696 99 708 81 713 81 720 76 730 56 736 55 749 40 756 49 761 51 768 65 775 70 782 70 792 99 801 101 809 115 815 117 821 115 830 127 840 128 846 125 854 140 862 142 874 153 883 147 890 148 901 133 909 131 916 124 926 98 931 99 938 94 942 87 949 94 957 109 967 112 969 111 976 124 986 125 996 136 1004 135 1009 139 1017 155 1026 153 1035 146 1045 137 1056 139 1062 135 1071 123 1076 125 1090 116 1102 90 1110 92 1122 82 1136 109 1141 109 1145 117 1156 123 1164 121 1173 133 1177 134 1184 142 1193 144 1198 149 1254 96 L1254 0 H0Z')
const summits=[[535,91,112],[751,43,161],[943,87,97],[1120,84,108]]
function mountainWeather(repaint){
 let source=[0,0,0,0,0],mode=-1,changed=0,previous=0
 let windTime=0,fallTime=0,clothTime=0,drift=0,loaded=Infinity
 const mist=mountainAir(),sheet=new Image(),relief=new Image()
 const onset=[0,0,0,0,0]
 let frostReady=Infinity,flash=-Infinity
 relief.decoding='async'
 const durationByMode=[1.93,1.58,2.32,2.21,3.35]
 sheet.decoding='async'
 const at=(now,quiet)=>{
  const progress=quiet?1:ease((now-changed)/(durationByMode[mode]||1))
  return source.map((v,i)=>mix(v,+(i===mode),progress))
 }
 // У переменчивой сначала полдень, потом тень. Погода меняется без
 // разворота облаков. Повторный клик начинает переход с текущего света.
 let shift=0,sunFrom=1,sunTo=1,duration=0
 function sunshine(now,quiet){
  if(quiet)return sunTo
  const age=now-shift
  if(age<duration)return mix(sunFrom,sunTo,ease(age/duration))
  const u=(age-duration)%14.4
  const wave=ease((u-3.95)/3.83)*ease((13.92-u)/4.3)
  return sunTo?1-wave:wave
 }
 function call(i,now,quiet){
  const active=at(now,quiet)
  if(i===1){
   sunFrom=mode===1||active[1]>.001?sunshine(now,quiet):1
   const moving=now-shift<duration
   sunTo=mode===1?1-(quiet||moving?sunTo:+(sunFrom>=.5)):1
   duration=sunFrom===sunTo?0:3.26
   shift=now
  }
  // Повторный жест не возвращает солнце и луну за гребень одним кадром.
  if(mode!==i){
   if(active[i]<.003)onset[i]=now
   mode=i;source=active;changed=now
  }
  if(i===2&&(active[i]<.003||now-flash>7.3))flash=now
  if((i===0||i===2)&&!relief.src){
   relief.onload=()=>{frostReady=previous;repaint()}
   relief.src='Арт/слои/sisters-relief.webp'
  }
  if((i===2||i===4)&&!sheet.src){
   sheet.onload=()=>{loaded=previous;repaint()}
   sheet.src='Арт/слои/tagong-mist.webp'
  }
  return sunTo
 }
 function paint(g,now,quiet,frame){
  const {x,y,k,compact}=frame
  const skyTop=((compact?59:82)-y)/k
  const [ice,wind,gold,squall,dusk]=at(now,quiet)
  const elapsed=i=>quiet?7:now-onset[i]
  const dt=quiet?0:clamp(now-previous,0,.1)
  previous=now
  const t=quiet?0:now
  const sunny=sunshine(now,quiet),cloudy=1-sunny
  const breeze=wind*(.19+.57*cloudy)*(.82+.18*Math.sin(t*.56))
  const settle=ice*(1-ease((elapsed(0)-1.12)/1.57))
  const still=1-ice-.65*gold-.38*dusk
  windTime+=dt*(still+2.6*breeze+2.25*squall)
  clothTime+=dt*(still+.78*wind+1.23*squall)
  fallTime+=dt*(1-.64*gold-.29*ice-.69*settle+.15*breeze+.58*squall-.25*dusk)
  drift+=dt*(.36+.44*wind+.64*squall-.28*ice)
  const weather={ice,wind,breeze,gold,squall,dusk,windTime,fallTime,clothTime,sunny}
  if(mode<0)return weather
  const ready=quiet?1:ease((now-loaded)/1.04)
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
  function wash(X,Y,rx,ry,c,alpha,blend='screen',rotation=0){
   if(alpha<.003)return
   g.save();g.globalCompositeOperation=blend;g.globalAlpha=clamp(alpha)
   g.translate(X,Y);if(rotation)g.rotate(rotation)
   g.scale(rx,ry)
   const light=g.createRadialGradient(0,0,0,0,0,1)
   light.addColorStop(0,c);light.addColorStop(.42,c+'9a');light.addColorStop(1,c+'00')
   g.fillStyle=light;g.fillRect(-1,-1,2,2);g.restore()
  }
  function stamp(rect,X,Y,size,a){
   if(a<.003||!sheet.naturalWidth||ready<=0)return
   const [u,v,width,height]=rect,q=sheet.naturalWidth/1254
   g.save();g.translate(X,Y);g.globalAlpha=clamp(a*ready)
   g.drawImage(sheet,u*q,v*q,width*q,height*q,-size/2,-size*height/width/2,size,size*height/width)
   g.restore()
  }
  const print=quiet?1:ease((now-frostReady)/.66)
  function detail(start,sx,sy,width,height,opacity,blend='source-over'){
   if(!relief.naturalWidth||opacity*print<.002)return
   g.save();g.globalCompositeOperation=blend;g.globalAlpha=clamp(opacity*print)
   g.drawImage(relief,sx-390,sy+start,width,height,sx,sy,width,height)
   g.restore()
  }
  const slow=Math.sin(drift*.15)
  // Один небесный диск успевает исчезнуть прежде, чем откроется другой.
  const disc=n=>ease((n-.48)/.45)
  // Строгая. Туман стекает с гребней и собирается на самом дне ущелья.
  if(ice>.001){
   const age=elapsed(0),fall=ease(age/4.15)
   ink(glaze('#365d89','#5d88b0'),.56*ice,'multiply')
   ink('#274e7e',.27*ice,'overlay')
   g.save();g.clip(horizon)
   ink(glaze('#14375e','#7599ae',0,205),.72*ice)
   g.restore()
   // Иней медленно выбирает верхнюю грань каждого мазка от гребня до сосен.
   const front=-42+700*ease(age/3.88)
   for(let v=0;v<540;v+=18){
    const amount=ease((front-v)/116)
    if(!amount)break
    detail(0,390,v,864,18,ice*amount*(v<144?.59:.88),'screen')
   }
   for(const [a,b,r] of summits){
    wash(a-8,b+35,r*1.35,r*.98,'#d2eeff',ice*(.24+.12*fall))
    wash(a-41,b+60,14+r*.16,r*.71,'#addbff',ice*fall*.32,'screen',.73)
   }
   wash(863,330,640,235,'#688eb2',ice*.21,'multiply')
   wash(771,481,544,101,'#bcdde6',.19*ice*fall,'screen',-.17)
   wash(1010,373,299,46,'#c7eafe',ice*.24*fall,'screen',-.19)
  }
  // Вторая. В светлую фазу остаётся прохладная тень нижнего облака.
  // Лучи под длинной полой тучи расходятся по снегу и достигают тропы.
  if(wind>.001){
   const shade=wind*cloudy,light=wind*sunny
   const gap=1014
   const opening=quiet?.76:ease(elapsed(1)/3.9)
   const beam=gap-29+96*opening+16*slow
   ink(glaze('#455673','#697f8a',0,524),.57*shade,'multiply')
   ink(glaze('#587296','#86969500',0,338),.26*shade)
   wash(738+80*slow,198,532,479,'#48536c',.4*shade,'multiply')
   wash(1090-34*slow,321,346,312,'#526277',.37*shade,'multiply')
   ink(glaze('#b6a794','#847e7a'),.31*light,'multiply')
   g.save();g.clip(horizon)
   ink(glaze('#24638a','#bcaf86',12,147),.83*light)
   wash(gap,87,212,149,'#ffbe72',.31*light)
   const noon=disc(wind)*ease((sunny-.37)/.63)
   if(noon>.002){
    g.save()
    g.globalAlpha=noon*.88
    oval(g,gap,88,17,17,0,'#ffefcc')
    wash(gap,88,67,67,'#ffe8b6',.39*noon)
    g.restore()
   }
   g.restore()
   wash(beam-88,255,86,403,'#ffe19d',light*.42,'screen',.56-.28*opening)
   wash(beam-16,248,34,385,'#ffdf97',.29*light,'screen',.31-.33*opening)
   wash(beam-49,230,19,367,'#ffe197',.17*light,'screen',.44-.31*opening)
   wash(1120,176,154,518,'#766769',light*.29,'multiply',.44)
   wash(621,204,192,427,'#77657a',light*.25,'multiply',.48)
   wash(beam-82,371,241,78,'#ffd583',light*.3,'screen',-.21)
   wash(979,370,388,190,'#515a73',shade*.3,'multiply',-.18)
   for(const [a,b,r] of summits)wash(a,b+39,r*1.2,r*.92,'#ffda89',light*.2)
  }
  // Отзывчивая. Рассвет обходит вершины справа налево. По низкому
  // туману к сёстрам возвращается широкая полоса тёплого света.
  if(gold>.001){
   const age=elapsed(2),morning=ease(age/4.3),answer=quiet?7:now-flash
   const sy=mix(166,clamp(skyTop+26,84,117),morning)
   // Вершины уже в свете, в долине ещё держатся предрассветные тени.
   ink(glaze('#df8d70','#463762',35,340),gold*.54,'multiply')
   ink(glaze('#7c486100','#403965',158,458),gold*.21)
   g.save();g.clip(horizon)
   ink(glaze('#733051','#ffc49b',0,163),.49*gold)
   wash(852,sy,364,182,'#ff9944',gold*.47)
   stamp([55,759,456,456],852,sy,65,.95*disc(gold))
   if(!sheet.naturalWidth||ready<1){
    g.globalAlpha=disc(gold)*.79*(sheet.naturalWidth?1-ready:1)
    oval(g,852,sy,27,27,0,'#bf4726')
   }
   g.restore()
   for(let j=0;j<4;j++){
    const [a,b,r]=summits[j],delay=(3-j)*.76
    const lit=ease((age-delay)/1.36),pulse=ease((answer-delay)/1.1)*ease((delay+3.45-answer)/1.89)
    const start=[390,603,869,1016,1254]
    detail(540,start[j],0,start[j+1]-start[j],222,gold*(lit*.53+pulse*.41))
    wash(a-8,b+43,1.52*r,r*1.35,'#ff973d',gold*(.18*lit+.33*pulse))
    wash(a-12,b+73,r,104,'#ec6b2d',gold*lit*.34,'overlay')
   }
   const back=ease((answer-2.37)/3.43)
   const returnLight=gold*ease((answer-2.1)/1.14)*ease((7.3-answer)/1.97)
   wash(523+back*462,198+back*176,277,100,'#ff9142',returnLight*.55,'screen',-.14)
   wash(976,365,376,121,'#ffab63',gold*ease((age-2.9)/2.6)*.4,'screen',-.18)
   wash(833,487,511,192,'#d56b50',.27*gold*ease((age-2.9)/2.6),'overlay')
  }
  // Перед даром метель постепенно скрывает дальнюю гряду. У рук
  // остаётся тёмная полоса камня, на которой читается единственный цветок.
  if(squall>.001){
   const white=squall*ease(elapsed(3)/3.9)
   ink(glaze('#594f68','#657891'),squall*.46,'multiply')
   ink(glaze('#c4c7d4','#dfd8df00',33,426),.44*squall)
   wash(810,177,684,259,'#e2e8ee',.32*white)
   wash(881,379,496,112,'#47516e',.28*white,'multiply',-.18)
   wash(740,453,513,131,'#bfc9d3',.36*white)
  }
  // После дара — синий час. Свет месяца проходит по седловине и ложится
  // на склон. Несколько тёплых штрихов проявляются вдоль самой тропы.
  if(dusk>.001){
   const age=elapsed(4),open=ease(age/4.8)
   ink(glaze('#1a2a57','#435d83',5,570),.74*dusk,'multiply')
   ink(glaze('#283664','#38517b',40,556),.24*dusk)
   g.save();g.clip(horizon)
   ink(glaze('#101932','#37365b',0,161),dusk*.59)
   for(let j=1;j<=61;j++){
    const X=394+take(j,.67159)*839,Y=5+take(j,.49305)*159
    g.globalAlpha=dusk*open*(.46+.21*Math.cos(j+t*.71))
    oval(g,X,Y,j%6?.58:1,j%6?.58:1,0,'#ffefd2')
   }
   const rise=mix(166,clamp(skyTop+21,89,122),open)
   wash(1031,rise,169,160,'#c7deff',dusk*.5)
   g.globalAlpha=disc(dusk)*.79;oval(g,1031,rise,20,20,0,'#ffe0bd')
   g.save();g.clip();stamp([55,759,456,456],1031,rise,43,.12*disc(dusk));g.restore()
   g.restore()
   for(const [a,b,r] of summits)wash(a,b+28,r*1.33,r*.93,'#b7d4fc',.37*dusk)
   wash(974,268,129,405,'#b0d7fa',.25*dusk*open,'screen',.34)
   wash(950,388,348,109,'#f8ae6d',.29*dusk*open,'screen',-.21)
  }
  mist(g,quiet?0:drift,weather,ease(elapsed(0)/4.15),squall*ease(elapsed(3)/3.9))
  if(dusk>.005||gold>.005){
   const edge=ease((elapsed(4)-.73)/3.63)
   const a=dusk+.24*gold*ease((elapsed(2)-2.5)/2.96)
   const light=g.createLinearGradient(815,0,1164,0)
   light.addColorStop(0,'#ffc17700');light.addColorStop(.21,'#ffd083')
   light.addColorStop(.77,'#fff0aa');light.addColorStop(1,'#ffae4a00')
   g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle=light
   g.beginPath()
   for(let X=1127;X>=828;X-=3)g.lineTo(X,altitude(X)+Math.sin(X*.47)*.42)
   g.globalCompositeOperation='screen'
   for(const [width,opacity] of [[37,.057],[17,.114],[7,.16],[2.25,.4]]){
    g.globalAlpha=a*opacity;g.lineWidth=width;g.stroke()
   }
   g.restore()
   wash(1070-217*edge,altitude(1070-217*edge)-4,141,54,'#ffd695',dusk*.51*ease((6.2-elapsed(4))/2.15),'screen',-.19)
  }
  g.restore()
  return weather
 }
 return {call,paint,dispose(){sheet.onload=relief.onload=null}}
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
 let view,warmth=0,lastFrame=0
 const wrists=[0,0,0,0]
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
     button.setAttribute('aria-label','Четвёртая сестра. Вернуться к лунной тропе')
    }else{
     opened=true;ui.dataset.offering='open'
     button.setAttribute('aria-label','Четвёртая сестра. Оставить снежный цветок в ладони')
    }
   }
   if(i===3&&row[i])target(button,row[i],i)
   const sunny=climate.call(i===3&&given?4:i,now,reduce.matches)
   ui.dataset.answer=String(i+1)
   status.textContent=['Ветер стих. Иней ложится на ветви, снег падает отвесно.',sunny?'Солнце освещает тропу. Над хребтом собираются тучи.':'Тучи закрывают солнце. Тень ложится на склон.','Рассвет окрасил снежные вершины. Свет возвращается на тропу.',given?'Сестра приняла дар. Метель разошлась и в сумерках засветилась тропа.':'В метели на ладони сестры собирается снежный цветок. Коснитесь ещё раз, чтобы оставить его ей.'][i]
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
  const dt=clamp(time-lastFrame,0,.1)
  now=lastFrame=time
  if(start===null)start=time
  const t=quiet?0:time-start
  const age=i=>since[i]===-Infinity||quiet&&release[i]!==Infinity?Infinity:quiet?1.52:now-since[i]
  const opacity=i=>1-ease((now-release[i])/1.08)
  const giftAge=quiet?1.4:now-offered,protect=given?(quiet?1:ease((now-firstGift)/2.45)):0
  g.save();g.scale(dpr,dpr)
  const sky=climate.paint(g,now,quiet,view)
  // Общая цветокоррекция высветляет охру. Лёгкий тёплый тон возвращается
  // только в солнечную фазу и на рассвете, не затрагивая статью или карту.
  const tone=Math.round(17*sky.sunny*sky.wind+10*sky.gold)
  if(tone!==warmth){
   warmth=tone
   g.canvas.style.filter='url(#silkBalance)'+(tone?' sepia('+tone+'%)':'')
  }
  blizzard(g,W,H,t,row,protect,quiet,sky)
  const palms=row.map((p,i)=>{
   const u=age(i)
   // Первая опускает ладонь вместе с ветром, вторая ведёт за собой
   // солнечный просвет, третья встречает возвращающийся с гор свет.
   const gesture=i===0?ease(u/.46)*ease((1.85-u)/1.23):
    i===1?ease(u/.76)*ease((3.11-u)/1.48):
    ease(u/.74)*ease((2.4-u)/1.15)+.85*ease((u-3.45)/1.37)*ease((6.82-u)/1.21)
   const lift=i===3&&opened?ease(u/.64):i===3&&given?ease((1.82-giftAge)/.88):gesture*opacity(i)
   wrists[i]=mix(wrists[i],lift,quiet?1:1-Math.exp(-dt*12))
   return walk(g,p,i,sky.clothTime,wrists[i],sky)
  })
  // Снег становится цветком только в протянутой руке четвёртой.
  const [px,py]=palms[3],z=row[3].z
  if(opened)offering(g,px,py,z,age(3),quiet,sky.squall,W,H)
  if(given&&!quiet&&giftAge<1.6){
   const f=ease(giftAge/.79)
   bloom(g,px+z,py-7*z,10*z*(1-f),.13,1,1-f)
   shower(g,px,py-4*z,giftAge/1.56,49*z,.93,21)
  }
  if(!quiet&&age(2)<6.82)reflectedSun(g,...palms[2],row[2].z,age(2),opacity(2))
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