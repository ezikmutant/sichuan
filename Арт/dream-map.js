// Основа 5:4. Одна проекция для сетки высот и подписей.
function dreamMap(root){
 const board=document.createElement('div')
 board.className='dreamBoard'
 root.append(board)
 const peaks=[[22,10,12,6],[52,10,8,9],[66,18,8,5],[25,28,8,5],[8,43,9,6],[34,39,5,4],[74,40,9,5],[93,50,9,6],[20,63,5,3],[59,57,4,3],[92,73,6,3],[33,90,6,4]]
 function height(u,v){
  return peaks.reduce((sum,[a,b,r,h])=>sum+h*Math.exp(-(((u-a)/r)**2+((v-b)/r)**2)),0)*(1+.05*Math.sin(u*1.7+v*.63))
 }
 let angleFrame=0,targetAngle=1
 let z=1,dx=0,dy=0,W,H,L,T,active,angle=1,paint,frame,last=0
 const X=(a,b)=>a+(50-a)*.22*angle*(1-b/100)
 const Y=(a,b)=>b+angle*(10-.15*b-.86*height(a,b))
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const pins=dreamPlaces.map(p=>{
  const b=document.createElement('button')
  b.innerHTML='<span>'+p.title+'</span>';b.setAttribute('aria-label',p.title);b.className='dreamPin'
  b.onclick=e=>{if(!e.detail||!dragged)go('dream/'+p.id)}
  b.onfocus=()=>{if(b.matches(':focus-visible'))layout(p)}
  board.append(b);return b
 })
 const zones={
  xingcao:[12,10,'below'],jade:[10,11,'left'],heavens:[15,9,'below'],
  caves:[10,10,'below'],dragons:[15,8,'above'],gold:[12,9,'below'],peach:[13,10,'below'],
  dharma:[11,11,'right'],millet:[17,12,'below'],crane:[11,10,'left'],bamboo:[11,12,'right'],
  heart:[19,11,'below'],veins:[5,9,'above'],tiger:[9,10,'left'],elder:[7,8,'below'],
  lanterns:[24,12,'below'],market:[14,8,'below'],sighs:[20,9,'below'],turtle:[14,12,'below'],broken:[18,9,'above']
 }
 // Центры свободных участков рисунка в процентах исходной карты.
 const anchors={
  xingcao:[21,16],jade:[52,13],heavens:[82,14],
  caves:[24,36],dragons:[44,29],gold:[65,34],peach:[88,30],
  dharma:[9,50],millet:[48,53],crane:[85,45],bamboo:[10,65],
  heart:[49,71],veins:[68,58],tiger:[92,56],elder:[85,71],
  lanterns:[21,81],market:[41,88],sighs:[63,90],turtle:[88,90],broken:[16,96]
 }
 const labelSize=new Map(),labelPlan=new Map()
 let planWidth=0
 function measure(){
  for(const b of pins){
   const el=b.firstChild,w=el.offsetWidth,h=el.offsetHeight
   if(!w||!h)continue
   const old=labelSize.get(el)
   if(!old||old[0]!==w||old[1]!==h)labelPlan.clear()
   labelSize.set(el,[w,h])
  }
 }
 document.fonts.ready.then(()=>{measure();layout()})
 function layout(focus){
  const w=root.clientWidth,h=root.clientHeight
  if(!w||!h)return
  if(!labelSize.get(pins[0].firstChild)?.[0])measure()
  if(labelSize.size!==pins.length)return
  if(w!==planWidth){labelPlan.clear();planWidth=w}
  const pad=56
  W=Math.min(w*1.04,Math.max(100,h-pad-44)*(1.25+angle*.13))*z;H=.8*W
  const projected=p=>Y(p.x,p.y)
  if(focus){
   dx=clamp(dx,.09-X(focus.x,focus.y)/100,.91-X(focus.x,focus.y)/100)
   dy=clamp(dy,.08-projected(focus)/100,.92-projected(focus)/100)
   dx=clamp(dx,(70-w/2)/W+.5-X(focus.x,focus.y)/100,(w/2-70)/W+.5-X(focus.x,focus.y)/100)
   dy=clamp(dy,(45-(h-pad-48)/2)/H+.5-projected(focus)/100,((h-pad-48)/2-45)/H+.5-projected(focus)/100)
  }
  const mx=Math.max(0,(W-w+100)/2/W),my=Math.max(0,(H-h+pad+140)/2/H)
  dx=clamp(dx,-mx,mx);dy=clamp(dy,-my,my)
  L=(w-W)/2+dx*W;T=(h-H+pad-48)/2+dy*H
  Object.assign(board.style,{width:W+'px',height:H+'px',transform:'translate('+L+'px,'+T+'px)'})
  // Проценты ширины и высоты объекта, предпочтительная сторона подписи.
  const occupied=[],objects=[]
  const origin=root.getBoundingClientRect()
  for(const ctl of document.querySelectorAll('.atlasModes')){
   const r=ctl.getBoundingClientRect()
   if(r.width&&r.height)occupied.push([r.left-origin.x,r.top-origin.y,r.right-origin.x,r.bottom-origin.y])
  }
  const items=pins.map((b,i)=>{
   const p=dreamPlaces[i], [uw,uh,side]=zones[p.id]
   const x=X(p.x,p.y)*W/100+L,y=projected(p)*H/100+T
   const rx=Math.max(19,W*uw/200),ry=Math.max(19,H*uh/200)
   const outside=x<0||x>w||y<0||y>h
   objects.push([x-rx,y-ry,x+rx,y+ry])
   return {b,p,x,y,rx,ry,side,outside,label:b.firstChild}
  })
  // Сначала размещаем выбранную локацию. При нехватке места остаётся кликабельный рисунок.
  const priority=p=>p===active?3:p.y<35?2:p.id==='veins'?1:0
  items.sort((a,b)=>priority(b.p)-priority(a.p))
  for(const {b,p,x,y,rx,ry,side,outside,label} of items){
   b.style.left=(x-L)+'px';b.style.top=(y-T)+'px'
   b.style.width=2*rx+'px';b.style.height=2*ry+'px'
   b.classList.toggle('outside',x < -180||x>w+180||y < -140||y>h+140)
   b.setAttribute('aria-pressed',String(active===p))
   const [lw,lh]=labelSize.get(label)
   // Выноска хранится в пикселях относительно центра рисунка, вне
   // зависимости от положения листа и выбранного места.
   const fixed=labelPlan.get(p.id)
   if(fixed){
    label.style.left=rx+fixed.x+'px'
    label.style.top=ry+fixed.y+'px'
    b.classList.toggle('quiet',fixed.quiet&&active!==p&&z<1.6)
    continue
   }
   let best=null,penalty=Infinity
   const [ax,ay]=anchors[p.id]
   const overview=W>=460&&W<=1150&&z<=1.1
   const tx=L+X(ax,ay)*W/100,ty=T+(ay+angle*(10-.15*ay))*H/100
   // Названия и кнопки не перекрываем. У рисунка защищаем центр,
   // а заход на край большой зоны касания учитываем как мягкий штраф.
   function tryAt(u,v,base){
    const top=Math.max(4,T+H*(.04+.066*angle)),bottom=Math.min(h-4,T+H*(.96-.046*angle))
    if(bottom-top<lh)return
    v=clamp(v,top+lh/2,bottom-lh/2)
    const inset=W*(.036+.11*angle*clamp(1-(v-lh/2-T)/H,0,1))
    const left=Math.max(4,L+inset),right=Math.min(w-4,L+W-inset)
    if(right-left<lw)return
    u=clamp(u,left+lw/2,right-lw/2)
    base+=overview?Math.hypot(u-tx,v-ty)*2:Math.hypot(u-x,v-y)*.28
    const l=u-lw/2,t=v-lh/2,r=l+lw,d=t+lh
    let cost=base
    if(cost>=penalty)return
    for(const box of occupied){
     if(l<box[2]+3&&r>box[0]-3&&t<box[3]+3&&d>box[1]-3)return
    }
    for(const box of objects){
     if(l>=box[2]||r<=box[0]||t>=box[3]||d<=box[1])continue
     const cx=(box[0]+box[2])/2,cy=(box[1]+box[3])/2
     if(l<cx+9&&r>cx-9&&t<cy+9&&d>cy-9)cost+=overview?45:160
     cost+=80*(Math.min(r,box[2])-Math.max(l,box[0]))*(Math.min(d,box[3])-Math.max(t,box[1]))/(lw*lh)
     if(cost>=penalty)return
    }
    best={u,v,rect:[l,t,r,d]};penalty=cost
   }
   if(overview&&!outside)tryAt(tx,ty,0)
   if(!outside)for(const dir of ['below','above','left','right']){
    const horiz=dir==='left'||dir==='right'
    const sign=dir==='above'||dir==='left'?-1:1
    const base=(dir===side?0:8)+(horiz?6:0)
    for(const gap of [0,-12,12,24,-24,36]){
     const dist=Math.max((horiz?lw:lh)/2+10,(horiz?rx+lw/2:ry+lh/2)+4+gap)
     for(const shift of [0,14,-14,28,-28,42,-42,56,-56,70,-70,84,-84]){
      const score=base+Math.abs(gap)*.6+Math.abs(shift)*.32
      if(score>=penalty)break
      tryAt(x+(horiz?sign*dist:shift),y+(horiz?shift:sign*dist),score)
     }
    }
   }
   if(!outside&&overview&&penalty>25){
    for(const [l,t,r,d] of occupied){
     if(l>tx+lw*1.6||r<tx-lw*1.6||t>ty+lh*3||d<ty-lh*3)continue
     for(const u of [tx,l-lw/2-4,r+lw/2+4]){
      for(const v of [ty,t-lh/2-4,d+lh/2+4])tryAt(u,v,0)
     }
    }
   }
   if(!outside&&(!best||penalty>=120)&&w>=590){
    for(let i=-8;i<=8;i++)for(let j=-9;j<=9;j++)tryAt(x+i*18,y+j*14,0)
   }
   const quiet=outside||!best||(w<700||H<440)&&penalty>=235&&active!==p
   b.classList.toggle('quiet',quiet)
   if(!quiet)occupied.push(best.rect)
   const shiftX=best?best.u-x:0,shiftY=best?best.v-y:ry+lh/2
   if(lw&&lh)labelPlan.set(p.id,{x:shiftX,y:shiftY,quiet})
   label.style.left=rx+shiftX+'px'
   label.style.top=ry+shiftY+'px'
  }
  paint?.(0,true)
 }
 function webgl(){
  const r=new THREE.WebGLRenderer({alpha:true,antialias:true}),s=new THREE.Scene()
  const cam=new THREE.OrthographicCamera(0,100,100,0,.1,200);cam.position.z=100
  const geo=new THREE.PlaneGeometry(100,100,240,192),pos=geo.attributes.position,uv=geo.attributes.uv
  const uniforms={ink:{value:new THREE.TextureLoader().load(dreamInk,()=>{
   board.style.backgroundImage='none';root.prepend(r.domElement);layout()
  })},time:{value:0},night:{value:0},dawn:{value:0},relief:{value:1},detail:{value:0}}
  uniforms.ink.value.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy())
  const mat=new THREE.ShaderMaterial({uniforms,transparent:true,side:THREE.DoubleSide,
   vertexShader:`varying vec2 p;varying vec3 n;varying float elevation;
    void main(){p=uv;n=normal;elevation=position.z;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 p;varying vec3 n;varying float elevation;
   uniform sampler2D ink;uniform float night,dawn,time,relief,detail;
   float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
   float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
   }
   void main(){
    vec3 c=texture2D(ink,p).rgb;
    vec2 stepUV=vec2(1./1402.,1./1122.);
    vec3 blur=(texture2D(ink,p+vec2(stepUV.x,0)).rgb+texture2D(ink,p-vec2(stepUV.x,0)).rgb+
      texture2D(ink,p+vec2(0,stepUV.y)).rgb+texture2D(ink,p-vec2(0,stepUV.y)).rgb)*.25;
    c+=clamp((c-blur)*(.45+detail*.68),-.09,.09);
    float water=smoothstep(.04,.18,c.g-c.r)*smoothstep(.02,.13,c.b-c.r)*(1.-smoothstep(.47,.53,p.y));
    float flow=noise(p*vec2(86.,450.)+vec2(time*.67,time*.98));
    float waves=sin(p.y*770.+time*2.7+flow*4.+sin(p.x*134.+time));
    float ring=sin(length((p-vec2(.48,.33))*vec2(1.,2.2))*270.-time*2.6);
    // Светлые силуэты на авторском мосту. Маска исключает перила и реку.
    vec2 bridge=vec2(p.x*780.,(1.-p.y)*624.);
    float deck=486.+.24*(bridge.x-436.);
    float spirits=0.;
    if(night>.0 && bridge.x>432. && bridge.x<589. && bridge.y>deck-36. && bridge.y<deck){
     float depth=deck-bridge.y;
     float pale=smoothstep(.55,.88,c.b)*(1.-smoothstep(.10,.23,abs(c.r-c.b)));
     float phase=.5+.5*sin(time*.95-bridge.x*.069+noise(vec2(floor(bridge.x/12.),2.))*2.);
     pale*=smoothstep(.38,.93,night);
     spirits=pale*smoothstep(.12,.94,phase)*smoothstep(0.,8.,depth)*(1.-smoothstep(20.,34.,depth));
     c*=1.-.56*pale*(1.-phase);
    }
    float light=dot(normalize(n),normalize(vec3(-.72,.42,.8)));
    c*=1.+relief*(light-.692)*.39;
    float lamp=smoothstep(.28,.65,c.r-c.g)*step(p.x,.39)*step(p.y,.36);
    vec2 q=p*vec2(7.,32.)-vec2(time*.093,0.);
    float fog=noise(q)*.63+noise(q*2.25+time*.052)*.26+noise(q*4.9)*.11;
    float mist=smoothstep(.42,.83,fog)*exp(-elevation*.42)*(.14+.34*smoothstep(.45,.86,p.y));
    // На рассвете первыми светлеют вершины и туман, затем долина и вода.
    float daylight=1.-night;
    float firstLight=dawn*(.19*p.y+.18*mist+.012*elevation);
    c=mix(c,c*vec3(.39,.55,.72)+vec3(.01,.04,.07),max(0.,night-firstLight));
    c+=water*(.068*waves+.06*ring+.33*smoothstep(.68,.92,flow));
    c+=vec3(1.,.51,.1)*lamp*(.11+.38*night+.09*sin(time*2.+p.x*91.));
    c=mix(c,mix(vec3(1.,.95,.81),vec3(.39,.56,.63),night),mist);
    c+=(hash(floor(p*vec2(5100.,4080.)))-.5)*.045*detail;
    vec2 d=min(p,1.-p);
    float rag=(noise(p*24.)-.5)*.05+(noise(p*82.)-.5)*.02;
    float edge=smoothstep(.0,.105+rag,min(d.x,d.y))*smoothstep(.0,.16+rag,d.x+d.y-.038);
    c=mix(c,vec3(.77,.98,1.),spirits*.94);
    // Влажные полосы двигаются вдоль берегов с разными скоростями.
    float border=min(d.x,d.y);
    float veil=noise(p*vec2(12.,38.)+vec2(time*.23,-time*.085))*.62+
      noise(p*vec2(27.,64.)-vec2(time*.17,time*.11))*.25+fog*.13;
    float rim=(1.-smoothstep(.015,.16,border))*smoothstep(.23,.76,veil);
    edge*=1.-rim*.66;
    c=mix(c,mix(vec3(.99,.95,.83),vec3(.065,.125,.18),night),rim*.81);
    if(dawn>.001){
     // Разная ширина просветов в облаках. Лучи расходятся от верхнего правого края.
     vec2 sun=vec2(.91-.09*daylight,1.18);
     vec2 delta=(sun-p)*vec2(1.25,1.);
     float direction=delta.x/delta.y+.14*daylight;
     float bands=noise(vec2(direction*8.5,2.1+daylight*.6))*.68
                +noise(vec2(direction*32.,4.7))*.22+noise(vec2(direction*77.,2.))*.10;
     float rays=smoothstep(.35,.76,bands)*smoothstep(-.3,.12,direction)
                *(1.-smoothstep(1.4,2.5,direction));
     float air=exp(-1.32*length(delta));
     float sunlit=air*(.43+.97*rays)+rays*(.17+.28*mist+.09*light);
     float glints=water*smoothstep(.3,.9,flow)*(.19+.26*rays);
     c+=(1.-c)*vec3(1.,.79,.42)*min(.86,dawn*(sunlit+glints));
    }
    gl_FragColor=vec4(c,edge);
   }`})
  s.add(new THREE.Mesh(geo,mat))
  const fx=document.createElement('canvas'),g=fx.getContext('2d')
  root.insertBefore(fx,board)
  const lamps=[[67,437],[79,432],[135,415],[149,422],[163,426],[175,426],[187,424],[199,417],[211,419],[221,414],[230,419],[241,424],[251,428],[261,433],[270,438],[279,443],[291,452],[300,457]]
  // Ряды окон на исходном листе 1402 × 1122. Высота, ширина и центры проёмов.
  const panes=[
   [53,5,3,732,737,743,748],
   [65,4,4,1145,1151,1164,1171,1185],[98,12,5,1129,1141,1190,1203,1210,1224],
   [116,6,3,1063,1070,1086,1241,1258],
   [231,5,4,608,614,622],[268,10,5,570,584,598,633,649,665],[272,6,4,539,548,683,693],
   [276,5,4,925,934,946,952],[318,11,5,894,906,918,963,978,989],
   [437,4,4,730,737,745],[456,5,4,722,729,738,744,754],[490,8,4,714,725,752,764,775],
   [524,5,4,617,626,639,648],[538,5,4,798,809,825,846,854],
   [586,5,4,460,470,522,535],[603,6,4,486,503,511,523],[636,5,4,556,565,582,590],
   [841,5,3,574,581,588,595,602],[869,7,4,557,564,571,578],[889,8,4,661,667,680,686,700],
   [787,5,3,178,186,202,210,217,225],[806,5,3,207,214,220,227,234],
   [820,9,4,342,360,366,380,387],[831,7,4,197,204,217,227,240,262,273,420,430,437]
  ]
  // Единая шкала сумерек. Разворот начинается с текущей яркости.
  let phase=+nightMode,sunrise=0,stamp=performance.now()
  const ease=v=>v*v*(3-2*v)
  function lighting(now){
   const dt=Math.max(0,now-stamp)
   stamp=now
   if(reduced.matches||!frame){phase=+nightMode;sunrise=0}
   else{
    phase=clamp(phase+dt*(nightMode?1/2600:-1/3400),0,1)
    sunrise=clamp(sunrise+dt*(nightMode?-1:1)/560,0,1)
   }
   const shade=ease(phase)
   uniforms.night.value=shade
   uniforms.dawn.value=ease(sunrise)*4*shade*(1-shade)
  }
  function effects(t){
   const shade=uniforms.night.value
   g.clearRect(0,0,fx.width,fx.height)
   g.save();g.scale(fx.width/root.clientWidth,fx.height/root.clientHeight)
   g.translate(L,T);g.scale(W/780,H/624)
   const at=(x,y)=>{const a=x/7.8,b=y/6.24;return [X(a,b)*7.8,Y(a,b)*6.24]}
   g.globalCompositeOperation='lighter'
   // Тёплый свет сквозь красную бумагу. Фазы соседних огней расходятся.
   lamps.forEach(([a,b],i)=>{
    const [x,y]=at(a,b)
    const pulse=.5+.36*Math.sin(2.45*t-i*.72)+.14*Math.sin(3.9*t+i*2.7)
    const size=(i<2||i>9?.76:1)*Math.max(1,740/W)
    const r=size*(9+8*pulse)*(1+.18*shade)
    const glow=g.createRadialGradient(x,y,0,x,y,r)
    glow.addColorStop(0,'#ffec86')
    glow.addColorStop(.21,'#ff920ad9')
    glow.addColorStop(.52,'#ff48004d')
    glow.addColorStop(1,'#ff370000')
    g.globalAlpha=(.46+.19*shade)+.34*pulse
    g.fillStyle=glow;g.fillRect(x-r,y-r,2*r,2*r)
    const core=size*(1.45+1.6*pulse)
    g.globalAlpha=.78+.22*pulse
    g.fillStyle='#fff9b8'
    g.beginPath();g.ellipse(x,y,core*.86,core,0,0,Math.PI*2);g.fill()
   })
   if(shade>0){
    const glowAt=(a,b,r,power,cool=false)=>{
     const [x,y]=at(a,b)
     const grad=g.createRadialGradient(x,y,0,x,y,r)
     grad.addColorStop(0,cool?'#efffff':'#fff7ac')
     grad.addColorStop(.17,cool?'#a1f4dccc':'#ffb438de')
     grad.addColorStop(.48,cool?'#65d8d344':'#ff780052')
     grad.addColorStop(1,'#0000')
     g.globalAlpha=power*(cool?shade:Math.sqrt(shade));g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r)
    }
    for(const [a,b,r] of [[648,57,15],[194,185,10],[63,285,11],[342,149,14],[523,179,13],[411,274,12]])glowAt(a,b,r,.87+.08*Math.sin(t*2+a))
    const elapsed=phase*2.6-.42
    panes.forEach(([row,h,w,...xs],i)=>{
     const age=elapsed-(i*7%19)*.064
     if(age<=0)return
     const power=ease(Math.min(1,age/.48))
     for(const a of xs){
      const u=a*780/1402,v=row*624/1122
      const [x,y]=at(u,v)
      const strength=power*(.89+.08*Math.sin(t*1.52+a)+.03*Math.sin(t*3+i))
      glowAt(u,v,4+h*.38,.67*strength)
      const width=w*.48,height=h*.5
      g.globalAlpha=strength
      g.fillStyle='#ffdc75';g.fillRect(x-width/2,y-height/2,width,height)
      g.fillStyle='#fff4c4';g.fillRect(x-width*.29,y-height*.3,width*.58,height*.67)
     }
    })
    // Тёплые дорожки от огней города на воде.
    for(const a of [132,152,166,181,194]){
     for(let j=0;j<7;j++){
      const [x,y]=at(a+1.6*Math.sin(j*4+t*2+a),486+j*2.7)
      g.globalAlpha=shade*(.45+.23*Math.sin(j*3+t*2+a))*(1-j/8)
      g.fillStyle='#ffcb62';g.fillRect(x-2,y,3+2*Math.cos(t*2+j),.95)
     }
    }
    for(let i=0;i<24;i++){
     const a=85+43*Math.sin(13*i)+6*Math.sin(t*.51+i)
     const b=365+34*Math.cos(8*i)+4*Math.cos(t*.74+i)
     glowAt(a,b,5,.12+.86*Math.pow(.5+.5*Math.sin(t*1.97+i*3.46),2),true)
    }
   }
   g.globalCompositeOperation='source-over'
   for(const [a,b] of [[350,255],[281,314],[332,463]]){
    const [x,y]=at(a,b)
    for(let i=0;i<32;i++){
     const k=(i/32+t*.14+a)%1,r=.75+k*5
     const u=x+k*(Math.sin(t*1.3-k*8+a)*5-10),v=y-k*30
     g.globalAlpha=.24*(1-k);g.fillStyle='#fffae5'
     g.beginPath();g.ellipse(u,v,r,r*.75,0,0,7);g.fill()
    }
   }
   for(let i=0;i<45;i++){
    const [x,y]=at(699+41*Math.sin(127*i),141+11*Math.cos(46*i))
    const k=(i*.618+t*(.098+.033*Math.sin(i)))%1
    g.fillStyle=i%3?'#ffced2':'#df7770';g.globalAlpha=Math.sin(k*3.14)
    g.beginPath();g.ellipse(x-66*k+8*Math.sin(i+t+k*9),y+k*61+3*Math.sin(t*2+i),1.85,.35+.7*Math.abs(Math.sin(t*3+i)),k*12+i,0,7);g.fill()
   }
   g.restore()
  }
  let prev=-1,width=0,hh=0
  paint=(t,force)=>{
   if(!root.clientWidth)return
   if(prev!==angle){
    prev=angle
    for(let i=0;i<pos.count;i++){
     const v=100*(1-uv.getY(i)),a=100*uv.getX(i)
     pos.setXYZ(i,X(a,v),100-Y(a,v),height(a,v)*angle)
    }
    geo.computeVertexNormals();pos.needsUpdate=true
   }
   const w=root.clientWidth,h=root.clientHeight,dpr=Math.min(devicePixelRatio,2)
   if(width!==w||hh!==h){
    width=w;hh=h;r.setPixelRatio(dpr);r.setSize(w,h,false);fx.width=w*dpr;fx.height=h*dpr
   }
   cam.left=-100*L/W;cam.right=100*(w-L)/W;cam.top=100+100*T/H;cam.bottom=100-100*(h-T)/H
   cam.updateProjectionMatrix()
   if(!force)uniforms.time.value=t/1000
   uniforms.relief.value=angle;uniforms.detail.value=clamp((W*dpr-1000)/1500,0,1)
   lighting(performance.now());r.render(s,cam);effects(uniforms.time.value)
  }
 }
 let canEnhance=typeof atlasPreview==='undefined'
 function addDreamRelief(){
  if(!canEnhance||!window.THREE||!document.body.hasAttribute('data-dream')||paint)return
  canEnhance=false
  try{webgl()}catch(e){angle=0;console.warn('Плоская карта Мира Снов',e)}
 }
 if(typeof atlasPreview==='undefined'){
  board.style.backgroundImage='url('+dreamInk+')'
  addDreamRelief()
 }else{
  board.style.backgroundImage='url('+atlasPreview.dream+')'
  const full=new Image()
  full.onload=()=>{
   canEnhance=true
   board.style.backgroundImage='url("'+full.src+'")'
   addDreamRelief()
  }
  if(localAtlas)addLayer('Арт/dream-ink.js').then(()=>{full.src=dreamInk}).catch(()=>{})
  else{window.dreamInk='Арт/dreamInk.webp';full.src=dreamInk}
  window.addEventListener('atlas-three',()=>{if(full.naturalWidth)addDreamRelief()},{once:true})
 }
 function resumeDream(){
  if(!frame && !reduced.matches && document.body.hasAttribute('data-dream'))frame=requestAnimationFrame(tick)
 }
 reduced.addEventListener('change',()=>{if(document.body.hasAttribute('data-dream')){layout();resumeDream()}})
 function tick(t){
  if(reduced.matches||!document.body.hasAttribute('data-dream')){frame=0;return}
  if(t-last>38){paint?.(t);last=t}
  frame=requestAnimationFrame(tick)
 }
 function magnify(k,a=root.clientWidth/2,b=root.clientHeight/2){
  if(!W)return
  const next=clamp(z*k,1,6)
  dx+=((a-L)/W-.5)*(z/next-1);dy+=((b-T)/H-.5)*(z/next-1)
  z=next;layout()
 }
 let dragged=false,startX,startY
 const fingers=new Map()
 root.onwheel=e=>{e.preventDefault();e.stopPropagation();const r=root.getBoundingClientRect();magnify(Math.exp(-e.deltaY*.002),e.clientX-r.left,e.clientY-r.top)}
 root.onpointerdown=e=>{
  e.stopPropagation()
  dragged=fingers.size>0;startX=e.clientX;startY=e.clientY
  fingers.set(e.pointerId,[e.clientX,e.clientY]);e.target.setPointerCapture(e.pointerId)
 }
 root.onpointermove=e=>{
  const prev=fingers.get(e.pointerId);if(!prev)return
  if(Math.hypot(e.clientX-startX,e.clientY-startY)>6)dragged=true
  const now=[e.clientX,e.clientY];fingers.set(e.pointerId,now)
  if(fingers.size===2){
   const q=[...fingers.values()].find(a=>a!==now),r=root.getBoundingClientRect()
   const dist=a=>Math.hypot(a[0]-q[0],a[1]-q[1])
   magnify(dist(now)/Math.max(1,dist(prev)),(now[0]+q[0])/2-r.left,(now[1]+q[1])/2-r.top)
  }else{dx+=(now[0]-prev[0])/W;dy+=(now[1]-prev[1])/H;layout()}
 }
 root.onpointerup=root.onpointercancel=root.onlostpointercapture=e=>fingers.delete(e.pointerId)
 new ResizeObserver(()=>{measure();layout()}).observe(root)
 return {show(p){active=p;addDreamRelief();layout(p);resumeDream()},
  control(b){
   if(b.id==='theme')return requestAnimationFrame(()=>layout())
   if(b.id==='flat'||b.id==='vol'){
    cancelAnimationFrame(angleFrame)
    targetAngle=b.id==='flat'?0:1
    const start=performance.now(),from=angle
    function step(now){
     const u=reduced.matches?1:clamp((now-start)/650,0,1)
     angle=from+(targetAngle-from)*u*u*(3-2*u);layout()
     if(u<1)angleFrame=requestAnimationFrame(step)
    }
    return step(start)
   }
   else if(b.classList.contains('reset')){z=1;dx=dy=0}
   else return magnify(b.classList.contains('plus')?1.25:.8)
   layout()
  },volume:()=>!!targetAngle}
}
