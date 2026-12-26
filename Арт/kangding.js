;(()=>{
const kangStyle="dialog.kang-tale{\n --ink:#302520;--seal:#862430;--page:#f4ead7;\n width:min(1090px,94vw,calc(92dvh + 375px));height:fit-content;\n margin:auto;padding:0;max-width:100vw;max-height:96dvh;\n color:var(--ink);border:0;overflow:auto;overscroll-behavior:contain;\n background:var(--page);box-shadow:0 12px 64px #0e0a07a6;\n text-align:left;font-family:var(--serif);color-scheme:light\n}\n.kang-tale::backdrop{background:rgba(20,25,32,.78)}\n.kang-tale .kt-fold{display:grid;grid-template-columns:minmax(0,1.66fr) minmax(310px,1fr);align-items:stretch}\n.kang-tale[data-stage=arrival]{width:min(1220px,95vw,calc(115dvh + 355px))}\n.kang-tale[data-stage=arrival] .kt-fold{grid-template-columns:minmax(0,2fr) minmax(320px,1fr)}\n.kang-tale .kt-print{position:relative;overflow:hidden;align-self:stretch;background:#29313b;isolation:isolate}\n.kang-tale .kt-plate{position:relative;margin:0 auto;width:100%;aspect-ratio:1;overflow:hidden}\n.kang-tale[data-stage=arrival] .kt-plate{aspect-ratio:1.5}\n.kang-tale .kt-print{display:grid;align-items:center}\n.kang-tale .kt-plate>img{display:block;position:absolute;inset:0;width:100%;height:100%;max-width:none;user-select:none;pointer-events:none}\n.kang-tale .kt-light{position:absolute;inset:0;background:radial-gradient(ellipse 52% 55% at 54% 51%,#ffb75793,#ff9b3530 51%,transparent);mix-blend-mode:screen;opacity:0;pointer-events:none}\n.kang-tale:is([data-stage=lit],[data-stage=memory]) .kt-light{opacity:1}\n.kang-tale .kt-wick{position:absolute;bottom:48.2%;left:50.5%;width:6.25%;height:8.7%;opacity:0;pointer-events:none;\n background-size:100% 100%;transform-origin:50% 96%;\n mask-image:radial-gradient(ellipse 52% 64% at 50% 52%,black 44%,transparent 93%);mix-blend-mode:screen}\n.kang-tale:is([data-stage=lit],[data-stage=memory]) .kt-wick{opacity:.98}\n.kang-tale .kt-text{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;\n padding:clamp(34px,4vw,70px) clamp(26px,3.3vw,54px);gap:clamp(14px,2.4vh,24px);background:linear-gradient(98deg,#d9bc8e3b,transparent 11%),var(--page)}\n.kang-tale .kt-text::before{content:'';position:absolute;inset:0 100% 0 -7px;pointer-events:none;background:#eadcc4;\n clip-path:polygon(100% 0,15% 0,50% 12%,17% 23%,46% 29%,5% 46%,40% 53%,34% 72%,70% 81%,5% 94%,30% 100%,100% 100%)}\n.kang-tale .kt-text p{margin:0;padding:0;color:#3a3126;font:normal clamp(17px,1.35vw,21px)/1.37 var(--serif);text-wrap:pretty}\n.kang-tale .kt-text .kt-note{font-size:clamp(17px,1.31vw,20px);color:#4d372b}\n.kang-tale .kt-acts{display:flex;flex-flow:column;align-items:flex-start;gap:3px}\n.kang-tale .kt-acts button{font:normal clamp(17px,1.35vw,21px)/1.2 var(--serif);padding:8px 0;min-height:44px;\n color:var(--seal);border:0;background:none;text-decoration:underline;text-decoration-thickness:1px;text-decoration-color:#852d3b88;text-underline-offset:5px;text-align:left;cursor:pointer}\n.kang-tale .kt-acts button:hover{text-decoration-color:var(--seal)}\n.kang-tale button:focus-visible{outline:2px solid #922e32;outline-offset:1px}\n.kang-tale button.kt-touch{position:absolute;display:block;padding:0;border:0;background:none;cursor:pointer;min-height:44px;min-width:44px;touch-action:manipulation;transform:translate(-50%,-50%)}\n.kang-tale button.kt-touch:focus-visible{outline:2px solid #ffe6a4}\n.kang-tale:is([data-stage=memory],[data-stage=nameless]):not([data-wait]) .kt-close{display:none}\n.kang-tale .kt-paper[hidden],.kang-tale [hidden]{display:none!important}\n.kang-tale .kt-paper{position:absolute;inset:12% 10%;display:grid;place-content:center;color:#fff4d8;text-align:center;padding:15px;font:18px/1.35 var(--serif)}\n@media(max-width:740px) and (orientation:portrait),(max-width:530px){\n dialog.kang-tale,dialog.kang-tale[data-stage=arrival]{width:min(96vw,calc(93dvh - 220px));min-width:min(94vw,320px)}\n .kang-tale .kt-fold,.kang-tale[data-stage=arrival] .kt-fold{display:block}\n .kang-tale .kt-text{padding:18px 20px 14px;gap:10px;background:var(--page)}\n .kang-tale .kt-text p{font-size:16px;line-height:1.29}\n .kang-tale .kt-text .kt-note{font-size:16px}\n .kang-tale .kt-acts{flex-flow:row wrap;column-gap:18px;row-gap:0}\n .kang-tale .kt-acts button{font-size:16px;line-height:1.1}\n}\n@media(orientation:landscape) and (max-height:570px),(min-width:741px) and (max-width:920px){\n dialog.kang-tale,dialog.kang-tale[data-stage=arrival]{width:min(98vw,calc(95dvh + 334px))}\n .kang-tale .kt-fold,.kang-tale[data-stage=arrival] .kt-fold{grid-template-columns:minmax(0,1fr) clamp(270px,44vw,334px)}\n .kang-tale .kt-text{padding:18px 20px 12px;gap:9px}\n .kang-tale .kt-text p{font-size:16px;line-height:1.25}\n .kang-tale .kt-text{padding-top:35px}\n .kang-tale .kt-text .kt-note{font-size:16px}\n .kang-tale .kt-acts{gap:0}\n .kang-tale .kt-acts button{font-size:16px}\n}\n@media(prefers-reduced-motion:no-preference){\n .kang-tale[open] .kt-fold{animation:kang-entrance .35s ease-out}\n .kang-tale .kt-light{transition:opacity .55s;animation:kang-glow 2.8s ease-in-out infinite alternate}\n .kang-tale .kt-wick{animation:kang-wick 1.1s ease-in-out infinite alternate}\n @keyframes kang-wick{0%{transform:rotate(-8deg) scale(.93,1.02)}34%{transform:rotate(8deg) scale(1.05,.82)}60%{transform:rotate(-7deg) scale(.98,.99)}100%{transform:rotate(3deg) scale(.93,1.14)}}\n @keyframes kang-glow{0%{filter:brightness(.85)}52%{filter:brightness(1.18)}100%{filter:brightness(.96)}}\n @keyframes kang-entrance{from{opacity:.5;transform:translateY(4px)}}\n}\n.kang-tale .kt-text p{white-space:pre-line}\n.kang-tale #kangLine:focus{outline:none}\n@media(orientation:portrait) and (max-height:680px){\n dialog.kang-tale,dialog.kang-tale[data-stage=arrival]{min-width:min(94vw,302px);width:min(95vw,calc(96dvh - 244px))}\n .kang-tale .kt-text{padding:10px 14px 6px;gap:6px}\n .kang-tale .kt-text p{line-height:1.19}\n .kang-tale .kt-acts{column-gap:16px}\n}\n@media(orientation:landscape) and (max-height:357px){\n .kang-tale .kt-text{padding:12px 15px 6px;gap:6px}\n .kang-tale #kangLine{padding-right:26px}\n .kang-tale .kt-acts{flex-flow:row wrap;column-gap:16px}\n .kang-tale .kt-text p{line-height:1.2}\n}\n.kang-tale .kt-steam{position:absolute;inset:0;width:100%;height:100%;filter:blur(.9px);pointer-events:none}\n.kang-tale[data-stage=arrival] .kt-steam,.kang-tale[data-stage=search] .kt-steam{display:none}\n.kang-tale .kt-street{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.kang-tale button[data-door]{position:absolute;margin:0;padding:0;cursor:pointer;background:none;border:none;\n box-shadow:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}\n.kang-tale button[data-door]:focus-visible{outline:2px solid #8e2b23;outline-offset:1px}\n.kang-tale[data-stage=search] .kt-acts{display:none}\n.kang-tale[data-stage=search] .kt-note{color:#7d2624;min-height:3.8em}\n.kang-tale[data-stage=search][data-miss] .kt-note{color:#623d28}\n.kang-tale[data-stage=search] .kt-print{background:#b49a74}\n.kang-tale .kt-text p{hyphens:manual}\n.kang-tale .kt-text #kangRule{color:#71242b;font-size:clamp(15px,1.25vw,19px);line-height:1.3;\n border-top:1px solid #8a433a47;padding-top:.7em}\n.kang-tale[data-wait] :is(#kangRule,.kt-acts){visibility:hidden}\n.kang-tale[data-stage=home] .kt-acts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;width:100%}\n.kang-tale[data-stage=home] .kt-acts button{isolation:isolate;position:relative;text-decoration:none;\n color:#fff4dc;text-align:center;padding:9px 5px;min-height:52px;touch-action:manipulation;text-wrap:balance}\n.kang-tale[data-stage=home] .kt-acts button::before{content:'';position:absolute;inset:0;z-index:-1;\n background:linear-gradient(116deg,#80222b,#641123 45%,#862c31);\n clip-path:polygon(0 2%,5% 3%,9% 1%,22% 3%,39% 0,58% 2%,66% 0,93% 2%,100% 1%,99% 16%,100% 28%,99.2% 48%,100% 74%,99.5% 99%,88% 98%,74% 100%,52% 98%,38% 100%,25% 98%,15% 100%,0 98%,1% 83%,0 74%,.9% 56%,0 0)}\n.kang-tale[data-stage=home] .kt-acts button:hover::before{filter:brightness(1.13)}\n.kang-tale:is([data-stage=memory],[data-stage=nameless]) .kt-acts{flex-flow:row nowrap;gap:12px}\n.kang-tale:is([data-stage=memory],[data-stage=nameless]) .kt-acts button{min-height:48px;min-width:100px}\n@media(prefers-reduced-motion:no-preference){\n .kang-tale:is([data-stage=memory],[data-stage=nameless]):not([data-wait]) :is(#kangRule,.kt-acts){animation:kang-entrance .42s ease-out}\n .kang-tale[data-stage=nameless] .kt-plate>img{animation:kang-shadow .85s ease-out}\n @keyframes kang-shadow{from{filter:brightness(.38)}to{filter:brightness(1)}}\n}\n@media(min-width:921px) and (min-height:571px){\n dialog.kang-tale:not([data-stage=arrival]){width:min(1120px,94vw,calc(92dvh + 360px))}\n .kang-tale .kt-text{padding-inline:clamp(26px,3vw,46px)}\n .kang-tale .kt-text p,.kang-tale .kt-text .kt-note{font-size:clamp(18px,1.42vw,21px);line-height:1.43}\n}\n@media(orientation:portrait) and (max-height:680px){\n .kang-tale .kt-acts button{font-size:15px}\n .kang-tale .kt-acts{column-gap:13px}\n}\n@media(orientation:landscape) and (max-height:357px){\n .kang-tale .kt-acts button{font-size:15px}\n .kang-tale .kt-acts{column-gap:13px}\n}\n@media(orientation:landscape) and (max-height:540px){\n .kang-tale[data-stage=home] .kt-acts button{min-height:46px;padding:5px}\n}\n@media(orientation:portrait) and (max-height:740px),(orientation:landscape) and (max-height:420px){\n .kang-tale:is([data-stage=memory],[data-stage=nameless]) .kt-text{padding:10px 15px 4px;gap:6px}\n .kang-tale .kt-text #kangRule{font-size:15px;line-height:1.2;padding-top:5px}\n}\n/* Пока сестра отвечает, верх картины и фитиль остаются в одном месте. */\n@media(max-width:740px) and (orientation:portrait),(max-width:530px){\n .kang-tale:not([data-stage=arrival],[data-stage=search]) .kt-print{\n  display:flex;align-items:center;max-height:calc(96dvh - 284px)\n }\n .kang-tale:not([data-stage=arrival],[data-stage=search]) .kt-text{\n  box-sizing:border-box;min-height:284px\n }\n}\n@media(orientation:portrait) and (max-height:680px){\n .kang-tale:is([data-stage=memory],[data-stage=nameless]) .kt-text{padding:8px 13px 3px;gap:4px}\n}\n\n"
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
// Последнее солнце. Карнизы и окна нижнего города на листе cities, 480 × 240.
// Единственный тёмный фасад ждёт решения у свечи.
const kangLimit=(v,a,b)=>Math.max(a,Math.min(v,b))
function kangSoft(x){x=kangLimit(x,0,1);return x*x*(3-2*x)}
const kangWalls=[
 [0,[277,144,279,135,288,135,287,138],[[281,137.6],[284,138]]],
 [0,[288,139,290,124,300,124,299,134],[[293,126.7],[297.6,126.7]]],
 [0,[297,146,300,136,327,137,327,154,310,152,306,147],[[304.5,139.5],[311.8,139.7],[319.4,140.1]]],
 [1,[333,135,334,120,348,120,348,132],[[336.7,121.1]]],
 [1,[329,104,330,95,344,94,340,97,339,103],[[333,97.6],[337.4,97.2]]],
 [1,[348,94,349,86,364,86,363,92],[[359.6,89.8]]],
 [1,[338,116,340,101,370,101,369,112,362,114,362,112,354,109,342,115],[[344.9,104.1],[350,103.9],[361,103.7]]],
 [2,[368,120,370,109,382,107,382,116],[[374.7,111.8]]],
 [2,[382,118,382,107,410,105,403,114,394,115],[[388.5,111.2],[399.2,111]]],
 [3,[383,130,384,124,412,124,401,134,400,141,385,141,387,136],[[389.5,127.7],[397.7,127.7],[405.6,127.5]]],
 [3,[377,166,378,149,397,149,392.5,158.5,392,164,385,168],[[384.9,155]]],
 [4,[391,89,392,78,410,78,410,85,400,87],[[395.8,81.3],[405.2,81]]],
 [4,[394,74,395,66,403,65,401,74],[[397.3,67.6],[400.4,67.2]]],
 [4,[427,90,427,83,438,82,434,88],[[432,84.8]]]
].map(([group,points,windows])=>{
 const shape=new Path2D()
 for(let j=0;j<points.length;j+=2)shape.lineTo(points[j],points[j+1])
 shape.closePath()
 const [x,y]=windows[windows.length>>1]
 return {group,shape,windows,x,y}
})

function kangSun(){
 const lattice=new Image()
 let focus=null,since=0,fromY=95,fromX=374
 let level=0,prev=0,delay=[],sunX=fromX,sunY=fromY
 // Один слой для неба и кромки тени. Два наложения на стыке дали бы полосу.
 const shadow=document.createElement('canvas')
 const sky=720
 shadow.width=780;shadow.height=sky+168
 const c=shadow.getContext('2d')
 for(let x=0;x<shadow.width;x++){
  const xx=x-50
  const rim=140-95*Math.min(1,Math.abs((xx-344)/204)**1.62)
    +Math.sin(xx*.027)*7+Math.sin(xx*.083)*2.8+Math.sin(xx*.32)*1.3
  const wash=c.createLinearGradient(0,sky+rim-22,0,sky+rim+7)
  wash.addColorStop(0,'#1b3459');wash.addColorStop(.6,'#303a5bdc');wash.addColorStop(1,'#42315a00')
  c.fillStyle=wash;c.fillRect(x,0,1,shadow.height)
 }
 function choose(group,x,y,now){
  if(!lattice.src)lattice.src='Арт/слои/kang-room.webp?v=1'
  const dist=p=>Math.hypot(p.x-x,p.y-y)
  focus=kangWalls.filter(p=>p.group===group).sort((a,b)=>dist(a)-dist(b))[0]
  fromX=sunX;fromY=sunY;since=now
  delay=kangWalls.map(p=>Math.hypot(p.x-focus.x,(p.y-focus.y)*1.45)*.017)
 }
 function reset(){level=0;focus=null}
 function glow(g,x,y,w,h,alpha,color){
  if(alpha<.005)return
  g.save();g.translate(x,y);g.scale(w,h);g.globalAlpha*=alpha
  const p=g.createRadialGradient(0,0,.03,0,0,1)
  p.addColorStop(0,color);p.addColorStop(1,'#ffb43d00')
  g.fillStyle=p;g.fillRect(-1,-1,2,2);g.restore()
 }
 // После заката у соседей по очереди зажигают лампы.
 function draw(g,t,quiet,top,ending,after){
  const dt=kangLimit(t-prev,0,.12);prev=t
  const age=quiet?8:t-since
  const aim=focus?kangSoft((age-.37)/1.62):0
  level=quiet?aim:level+(aim-level)*(1-Math.exp(-dt*7))
  // Отсчёт утра идёт от выхода на улицу. Время, проведённое за чтением,
  // не съедает развязку. При сокращённом движении остаётся вечерний кадр.
  const morning=ending&&!quiet?after:0
  const rise=kangSoft((morning-4.5)/13)
  const warmth=Math.sin(Math.PI*rise)
  const u=quiet?1:kangSoft((t-since)/.34)
  const x=367+Math.sin(t*.86)*22,y=97+Math.sin(t*.65)*12
  sunX=focus?x+(fromX+(focus.x-fromX)*u-x)*(1-rise):x
  sunY=focus?y+(fromY+(focus.y-fromY)*u-y)*(1-rise):y
  const edge=focus?sunY-23+level*(412-sunY):0
  g.save()
  const day=focus?(1-level)*(1-rise)+.38*rise:.38
  if(focus&&rise<1){
   // Смягчаем движение маски силуэтом склона. Цвет идёт по бумаге
   // насквозь, сохраняя исходные мазки туши.
   const fade=g.createLinearGradient(0,top,0,240)
   fade.addColorStop(0,'#1a375d');fade.addColorStop(.51,'#342b54');fade.addColorStop(1,'#122e47')
   g.fillStyle=fade;g.globalAlpha=(.39*level+.055*day)*(1-rise)
   g.fillRect(-500,top,1500,460-top)
   g.globalAlpha=(.23+.14*level)*kangSoft((t-since)/.48+level+.15)*(1-rise)
   const start=edge-146
   g.drawImage(shadow,-50,start-sky)
   // Продлеваем тень над свободным полем альбомного листа.
   g.drawImage(shadow,0,0,1,shadow.height,-550,start-sky,500,shadow.height)
   g.globalAlpha=1
   const horizon=g.createLinearGradient(0,top,0,100)
   horizon.addColorStop(0,'#63376100');horizon.addColorStop(.62,'#ed906f');horizon.addColorStop(1,'#fda05f00')
   g.globalAlpha=(.3*day+.1*level)*(1-rise);g.fillStyle=horizon;g.fillRect(-500,top,1500,Math.max(0,110-top))
   g.globalAlpha=1
   // Свет в седловине над рекой, затем на верхних карнизах и в воде.
   if(warmth>.001){
    g.globalCompositeOperation='screen'
    glow(g,284,54,132,62,.44*warmth,'#ffb661')
    glow(g,298+rise*28,26+rise*179,144,36,.33*warmth,'#ffc975')
    glow(g,252,159+rise*48,20,73,.26*warmth*rise,'#ffe7b0')
    g.globalCompositeOperation='source-over'
   }
  }
  if(day>.01){
   g.save();g.translate(sunX,sunY);g.rotate(-.25)
   const span=focus?1-rise:0
   glow(g,0,0,49+53*span,12+12*span,day*.52,'#ffac34')
   glow(g,-17,-3,75,5,day*.46,'#ffdf84')
   g.restore()
  }
  for(const [i,p] of kangWalls.entries()){
   const d=Math.hypot(p.x-sunX,(p.y-sunY)*2.1)
   const sunlit=1-kangSoft(Math.abs(p.y-26-179*rise)/44)
   const k=Math.max(p===focus?.96*(1-rise):0,1-d/75)*day+.46*warmth*sunlit
   if(k>.01){
    g.globalCompositeOperation='multiply';g.fillStyle='#ffb440';g.globalAlpha=.74*k;g.fill(p.shape)
    g.globalCompositeOperation='source-over'
    g.lineWidth=.55;g.strokeStyle='#ffe9ae99';g.stroke(p.shape)
    g.globalAlpha=1
    glow(g,p.x,p.y,18,8,k*.48,'#fff291')
   }
   if(!focus||rise>=1)continue
   const first=p===focus
   for(const [j,[x,y]] of p.windows.entries()){
    const lamp=first?(ending==='memory'?kangSoft(after/.5):0):
     kangSoft((age-1.09-delay[i]-j*.115)/.35)*(ending==='nameless'?1-kangSoft((after-delay[i])/.55):1)
    const flame=lamp*(1-kangSoft((morning-5.8-y*.026-j*.18-(first?1.1:0))/3.2))
    if(flame<.001)continue
    const a=quiet?1:.95+.04*Math.sin(t*5+x)+.01*Math.sin(y+9*t)
    const w=y>120?2.45:1.75,h=y>120?4.1:2.9
    g.globalAlpha=flame*a
    glow(g,x,y,first?10:6.5,first?7.2:5.1,first?.79:.46,'#ffb05b')
    // Свет через нарисованную деревянную решётку из окна сестры.
    if(lattice.naturalWidth){
     g.globalAlpha*=first?.97:.84
     g.drawImage(lattice,536,322,17,15,x-w*.58,y-h*.51,w*1.16,h)
    }else glow(g,x,y,w*.76,h*.63,.93,'#fff6bb')
    g.globalAlpha=1
   }
  }
  g.restore()
 }
 return {choose,reset,draw}
}


// Вплоть до изгиба у реки улицу видно целиком. Ворота стоят за спиной путников.
function kangCaravan(art,repaint){
 const sprites=new Image()
 let ready=false
 sprites.onload=()=>{ready=true;repaint?.()}
 sprites.src='Арт/слои/kang-train.webp?v=3'
 const clamp=u=>Math.max(0,Math.min(1,u)),soft=u=>clamp(u)**2*(3-2*clamp(u))
 const train=[
  // Отступ вдоль тропы, рост вблизи, тип (0 — белый конь, 1 — вьючный, 2 — погонщик).
  [-14,12.7,2],[0,13.8,0],[12.9,11.8,2],[24.6,11.6,1],[41,11.4,1]
 ]
 const road=[
  // Путь, координаты копыт, перспектива, поворот от зрителя (0 … 4).
  [-52,452,194.8,1,0],[0,400,184.9,1,0],[17,383,181.6,.98,0],
  [23,377.6,178.7,.96,0],[29,372.1,175.1,.94,0],[41,361.4,171.1,.91,0],
  [53,350.9,168.3,.88,0],[62,343.4,165.9,.85,0],[73,334.8,161.8,.82,0],
  [86,324.9,158,.78,0],[105,310.5,154.6,.74,0],[119,300.6,151.8,.7,0],
  [132,291.8,150.6,.66,0],[137,288.6,150.5,.65,.25],[141,286.3,149.5,.62,1],
  [145,285.9,147.9,.6,2],[149,287.6,146.5,.58,3],[155,291,145.5,.56,3.8],
  [164,295.8,144.5,.53,4],[178,303,143.5,.51,4],[188,308,142,.49,4]
 ]
 const corner=new Path2D('M270 114H299L299.5 130L298.7 131L299.7 134.8L297.3 145L297.7 146L298 149H270Z')
 const steps=[[0,1,2,3],[4,5,6,7],[8,9,10,9]]
 const back=[11,14,17]
 const end=road[road.length-1][0],arrival=29,approach=2.15
 let state='idle',last=null,walk=0,departure=0,fade=1
 const cuts=new Path2D('M381.2 176L384 174L393 173.8L395.2 174.8L397.7 171.6L400.8 171.6L403 176.7L406 176.4L411 176.5L421 178.4L431 179.1L435 180L437 178L442 178.6L445.4 189L444.4 193.8L435.6 192.95L425 191L414 188.8L404 186.2L396.7 185L381 182.3Z')
 function prepare(g){
  // Продолжение фактуры сухой дороги с незанятого участка над тропой.
  const k=art.width/480
  // У подножия обрыва мягкий переход, а у обочины сохраняем линию кладки.
  for(const [d,alpha] of [[2.6,.18],[1.5,.36],[.7,.58],[0,1]]){
   g.save();g.translate(0,-d);g.clip(cuts);g.translate(0,d);g.globalAlpha*=alpha
   for(let i=0;i<6;i++)for(let j=0;j<4;j++){
    g.save();g.translate(378+(i+i%2)*12,168+(j+j%2)*7)
    g.scale(i%2?-1:1,j%2?-1:1)
    g.drawImage(art,435*k,414*k,12*k,5*k,-.22,-.22,12.44,7.44)
    g.restore()
   }
   const shade=g.createLinearGradient(380,171,439,185)
   shade.addColorStop(0,'#f1d59d35');shade.addColorStop(.52,'#ac793808');shade.addColorStop(1,'#ffe0a425')
   g.fillStyle=shade;g.fillRect(378,168,70,26)
   g.restore()
  }
  // Шов вдоль каменной кромки берём с самой улицы. Не заменяем его
  // ровным штрихом, на увеличении должна читаться старая фактура бумаги.
  g.save();g.clip(cuts);g.globalAlpha*=.24
  g.translate(380,182.2);g.rotate(.182)
  for(let i=0;i<7;i++){
   g.save();g.translate((i+i%2)*10,0);g.scale(i%2?-1:1,1)
   g.drawImage(art,(359+i%3)*k,418.4*k,10.2*k,2.1*k,-.05,-1.34+.42*Math.cos(i*3),10.1,2.1);g.restore()
  }
  g.restore()
 }
 function set(next){
  if(next===state||!['idle','gate','leave'].includes(next))return
  if(next==='idle'){walk=departure=0;fade=0}
  state=next
 }
 // Единый параметр расстояния сохраняет интервал колонны даже на повороте.
 function sample(d){
  let j=1
  while(j<road.length-1&&road[j][0]<d)j++
  const a=road[j-1],b=road[j],prev=road[j-2]||a,next=road[j+1]||b
  const w=b[0]-a[0],u=clamp((d-a[0])/w)
  function coord(i){
   const m=w*(b[i]-prev[i])/(b[0]-prev[0])
   const n=w*(next[i]-a[i])/(next[0]-a[0])
   return a[i]+(b[i]-a[i])*soft(u)+u*(1-u)*(m*(1-u)-n*u)
  }
  return [coord(1),coord(2),coord(3),coord(4)]
 }
 // В атласе у каждой фазы совпадают ось корпуса и уровень земли.
 function cel(g,i){
  g.drawImage(sprites,i%4*160,(i>>2)*104,160,104,-80,-100,160,104)
 }
 // Для привала у каждого своя опора. Стопы и копыта остаются на земле.
 // Соседние части перекрываются внутри плеча, у основания хвоста и под шляпой.
 const body=[
  new Path2D('M-13 -100H19V-77H39L38 -51L38 -42L40 -31L41 -27L42 2H-40V-49Q-39 -64 -30 -72Q-23 -77 -13 -79Z'),
  new Path2D('M-22 -100H40L41 -58L40 -43L42 -31L43 2H-38V-54Q-32 -72 -22 -80Z')
 ]
 const neck=[
  new Path2D('M-80 -101H-31Q-26 -88 -18 -81Q-5 -63 -37 -54H-80Z'),
  new Path2D('M-80 -101H-22L-18 -69L-28 -56L-33 -43H-80Z')
 ]
 const tail=[
  new Path2D('M34 -71L43 -73H79V2H42L40 -31L38 -50L39 -62Z'),
  new Path2D('M34 -75H79V2H44L41.5 -32L40 -48V-62Z')
 ]
 const belt=new Path2D('M12 -101H75V-78H12Z')
 const boots=new Path2D('M-24 -19H24V2H-24Z')
 const coat=new Path2D('M-24 -78H24V-17H-24Z')
 const hat=new Path2D('M-24 -101H24V-76H-24Z')
 function part(g,i,shape,x=0,y=0,turn=0){
  g.save()
  if(turn){g.translate(x,y);g.rotate(turn);g.translate(-x,-y)}
  g.clip(shape);cel(g,i);g.restore()
 }
 // Один жест с короткой выдержкой. Частота и сдвиг у каждого разные.
 function bend(t,length){
  return soft(t/(length*.39))*soft((length-t)/(length*.40))
 }
 function restPose(id,kind,t){
  if(kind===2){
   const look=bend((t+id*1.6)%(6.8+id*.48),2.65)
   const sway=.022*Math.sin(t*1.76+id)+.061*look*(id?-1:1)
   return {sway,turn:(id?-.18:.2)*look+.042*Math.sin(t*2.52+id)}
  }
  const white=kind===0
  const head=bend((t+(white?.16:1.75*id))%(white?6.6:5.7+id*.68),white?3.05:2.55)
  const nod=-(white?.54:.38)*head+.068*Math.sin(t*2.38+id*3)
  const swish=(t+id*1.6)%(5.2+.67*id)
  const flick=.32*bend(swish,1.04)+.19*bend(swish-1.11,.76)
  return {nod,tail:-.046-.043*Math.sin(t*2.48+id)-flick,
   wind:.16*Math.sin(3.2*t)+.06*Math.sin(t*6.4+1)}
 }
 function rest(g,id,kind,pose){
  if(kind===2){
   const i=id===0?23:22
   part(g,i,boots)
   g.transform(1,0,-pose.sway,1,-17*pose.sway,0)
   part(g,i,coat);part(g,i,hat,0,-79,pose.turn)
   return
  }
  const i=20+kind
  part(g,i,tail[kind],36,-69,pose.tail)
  part(g,i,body[kind])
  part(g,i,neck[kind],-22,-62,pose.nod)
  if(kind===0)part(g,i,belt,13,-82,pose.wind)
 }
 function figure(g,kind,yaw,phase,pace,time){
  const step=pace<.64?1:Math.floor(phase*4+.5)%4
  const index=steps[kind][step]
  // Поворот нарисован с трёх новых ракурсов. Перед следующим маршем
  // дальний ряд снова читает фазы шага, теперь в обратном направлении.
  if(yaw>=.5&&yaw<3.5){
   cel(g,back[kind]+Math.round(yaw)-1);return
  }
  if(yaw>=3.5)g.scale(-1,1)
  if(kind===0){
   g.save();g.beginPath();g.rect(-80,-104,94,60)
   g.rect(-80,-44,160,48);g.rect(14,-81,66,37)
   g.clip();cel(g,index);g.restore()
   const sash=14
   g.save();g.translate(sash,-81);g.rotate(.052*Math.sin(3.9*time)+.021*Math.sin(time*2.7));g.translate(-sash,81)
   g.beginPath();g.rect(sash-2,-104,71,24);g.clip();cel(g,index)
   g.restore()
  }else cel(g,index)
 }
 function shadow(g,height,narrow){
  g.save();g.scale(height*(narrow?.24:.57),height*.092)
  const v=g.createRadialGradient(0,0,.1,0,0,1)
  v.addColorStop(0,'#49301f7f');v.addColorStop(1,'#56381e00')
  g.fillStyle=v;g.fillRect(-1,-1,2,2);g.restore()
 }
 function draw(g,t,quiet){
  if(!ready){
   // Пока лист в пути (и при ошибке сети), на дороге остаётся исходная тушь.
   const k=art.width/480
   g.save();g.clip(cuts)
   g.drawImage(art,377*k,408*k,70*k,29*k,377,168,70,29);g.restore();return
  }
  const dt=last===null?0:Math.max(0,t-last)
  last=t
  const time=quiet?0:t
  fade=quiet?1:Math.min(1,fade+dt*2.7)
  if(state!=='idle'){
   const remaining=approach-walk
   walk=quiet?approach:Math.min(approach,walk+dt)
   const extra=Math.max(0,dt-remaining)
   if(state==='leave')departure=quiet?16:Math.min(16,departure+extra)
  }
  const u=walk/approach
  const progress=arrival*(u-.096*Math.sin(2*Math.PI*u))+
   13.75*(departure-.28*(1-Math.exp(-departure/.28)))
  const pace=departure>0?soft(departure*4):soft(6*u)*soft(6*(1-u))
  // Первым на повороте оказывается погонщик. Дальние фигуры рисуем
  // раньше ближних, чтобы за поворотом они проходили позади колонны.
  let lead=null
  for(const [id,[offset,h,kind]] of train.entries()){
   const d=progress-offset
   if(d>=end)continue
   const [x,y,z,yaw]=sample(d)
   const [x1,y1]=sample(d-4),[x2,y2]=sample(d+4)
   const slope=(y2-y1)*(x2-x1)/((x2-x1)**2+5)
   const height=h*z,cycle=kind===2?9.8:12.95
   const phase=progress/cycle+[0,0,.25,.5,.25][id]
   const bob=.017*Math.cos(4*Math.PI*phase)*pace
   const pose=pace<.26?restPose(id,kind,time):null
   g.save()
   if(d>148)g.clip(corner)
   g.globalAlpha*=soft(fade)*(id===1?.99:id<2?.92:.87)
   if(id===0&&d<136)lead=pose?[x+height*(2+27*pose.sway)/96,y-height*.44]:[x+height*.14,y-height*.42]
   if(id===1&&lead){
    // Уздечка следует за головой, когда белый конь тянется к земле.
    const dx=pose?(-22-32*Math.cos(pose.nod))/96:-.64
    const dy=pose?(-60.4-32*Math.sin(pose.nod))/96:-.62
    const tx=x+height*dx,ty=y+height*(dy+.75*slope*dx)
    g.beginPath();g.moveTo(...lead)
    g.quadraticCurveTo((lead[0]+tx)*.5,Math.max(lead[1],ty)+1.55,tx,ty)
    g.lineWidth=.18*z;g.strokeStyle='#5e3827b8';g.stroke()
   }
   g.translate(x,y)
   g.transform(1,slope*(kind===2?.35:.75),0,1,0,0)
   shadow(g,height,kind===2||yaw>=.5&&yaw<3.5)
   g.scale(height/96,height/96)
   g.translate(0,bob*96+1.6)
   if(pose)rest(g,id,kind,pose)
   else figure(g,kind,yaw,phase,pace,time)
   g.restore()
  }
 }
 function hint(){return state==='idle'?[400,176.5]:[372,168]}
 return {prepare,draw,set,hint}
}

// Нижний город на общем листе cities. Вода течёт по рисунку в единицах 480 × 240.
function kangRiver(art){
 // Берега, островки и расколотые камни. Два узких слива справа у подножия скалы.
 const water=new Path2D(
  'M248 140L257 140L254 142L261 142L264 143L263 145L272.6 146L271 149L270 149'+
  'L269.7 153L269.8 155L268.8 157L268.6 162L264.8 161.7L262.7 161L261 163L259.4 164L258 166.7'+
  'L261.8 167.5L266.9 169.6L267.1 170.8L263.7 170.2L261 170.5L258.6 168L256.4 167.3L253 168.5'+
  'L251.6 171.8L247.4 173.7L245 177.8L244 179.1L246.6 181.2L245 183.2L245.5 185.8L249.6 186.5'+
  'L253.3 186.2L256 187.4L263.5 188.5L261.7 192.7L260 194.5L259.3 200.2L262.8 201.4L266 201.2'+
  'L264 203.8L261.6 205.8L259.1 209.5L258 215L258.1 216.6L264 218.1L273.2 216.7L278.6 217.1'+
  'L276.8 220.1L275 225.4L281.2 226.5L287.6 227.6L290.2 223.4L296 221.1L304.8 220.9L303.5 224'+
  'L301.6 228.7L312.8 229L317.1 230.3L314.4 236.2L313.8 241L265 241L259 234.8L255 232.8'+
  'L252.6 230L250 228.6L246 229.4L242 230.3L241.6 226L238.2 222.9L236.4 220.2L231 218.2'+
  'L228.6 215L222.6 215.1L222.3 212.1L218.6 209.6L213.2 208.3L210 208.8L209 204.7L211.5 203'+
  'L219.8 201.7L224 199.8L229 198.7L230 198.2L228 192.2L224 190.2L220 186.9L214.3 186.4L210 184.3'+
  'L206.4 185.6L206.7 178.1L212.2 177.5L216.3 177.2L215.4 175L217.8 174.5L224 174.6L224 171.3'+
  'L221.6 168.5L225.6 169L229.3 166L228.7 164.5L226 165L226.2 163.1L236 161.7L238.4 161.1'+
  'L243.8 161.6L245.8 160.7L252.6 159.6L258.5 159.3L257.6 156L254.6 154.6L253.5 146L251 144Z'+
  'M258.9 149.4L260.5 147.9L263.2 149L263.6 152.9L262 154.3Z'+
  'M266.6 148.8L268.5 147.8L269.8 148.7L269.2 151.7L267.5 152.7Z'+
  'M239.6 164.8L241.9 162.8L244.4 163.1L245 164.9L241.4 165.8Z'+
  'M230.1 170.7L231 167.6L234.4 165.5L236.2 165L238.3 167L235.2 169.1L234 171.9Z'+
  'M245.5 170L248.7 166.6L250.5 168L247.9 169.9Z'+
  'M222 182.7L224.5 179.5L226.8 178.6L228.4 176.7L231.7 176.6L233.3 177.4L233.1 178.9'+
  'L235.3 180L234.8 182.3L230 183L227.7 182.6Z'+
  'M235.5 182.5L235.8 180.5L239.7 178.6L242.1 179.1L244 182.1L239 181.8Z'+
  'M233.2 193.1L235.5 193L239.7 195L241.1 197.2L238.8 197.3L235.8 198.4L235.2 195.9Z'+
  'M243.3 209.5L244.8 203.7L246.8 201.8L248.8 199.6L252.6 197.9L256.6 201.1L254.2 202.5L251.6 208.7L247.7 210Z'+
  'M254.1 206.5L254.8 203.8L257.5 201.7L259 202.4L257.1 206Z'+
  'M292.9 229.4L294 225.6L299 222.6L301.8 223.8L301.1 228.3L298.3 229.9Z')

 // Сечения реки. Высота, время прихода волны, ось, ширина струи, доля пены.
 // На крутом участке вода ускоряется, внизу раздаётся вширь и белеет.
 const rows=[
  [140,0,254,15,.34],[146,1,261,19,.63],[149,1.3,263,16,.21],[154,1.68,264,15,.46],
  [156,2,262,16,.92],[160,2.38,257,22,.58],[163,2.92,248,32,.68],
  [166,3.55,240,34,.5],[171,3.94,236,30,.13],[174,4.27,232,34,.74],
  [177,4.71,225,38,.96],[181,5.25,223,40,.72],[184,5.82,226,40,.57],
  [186,6.12,231,36,.15],[189,6.44,238,34,.76],[191,6.66,242,35,.48],
  [194,6.94,247,30,.13],[197,7.19,248,29,.63],[199,7.46,244,36,.97],
  [202,8.02,237,43,.38],[205,8.51,232,50,.09],[208,8.82,230,47,.78],
  [211,9.12,234,43,.93],[214,9.39,240,37,.22],[218,9.72,249,43,.19],
  [221,10,253,43,.79],[224,10.4,259,45,.38],[227,10.79,267,57,.8],
  [230,11.21,276,66,.68],[234,11.54,288,64,.1],[238,11.89,295,54,.68],[242,12.25,300,49,.33]
 ]
 const {sin,cos,min,max,floor}=Math
 const sat=x=>x<0?0:x>1?1:x
 // Один маленький лист туши с бесшовными прожилками разного масштаба.
 let seed=8127
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const grain=Float32Array.from({length:65536},()=>rnd()*2-1)
 const at=(x,y)=>grain[((y&255)<<8)+(x&255)]
 function noise(x,y){
  const i=floor(x),j=floor(y),a=x-i,b=y-j
  return (at(i,j)*(1-a)+at(i+1,j)*a)*(1-b)+(at(i,j+1)*(1-a)+at(i+1,j+1)*a)*b
 }
 const scale=3,w=116*scale,h=102*scale
 const img=document.createElement('canvas')
 img.width=w;img.height=h
 const ctx=img.getContext('2d',{willReadFrequently:true})
 ctx.save();ctx.scale(scale,scale);ctx.translate(-204,-139);ctx.fill(water,'evenodd');ctx.restore()
 // Маска создана здесь из контуров. Само изображение cities с диска не читаем в JS.
 const frame=ctx.getImageData(0,0,w,h),pixels=frame.data
 const map=new Float32Array(w*h*7)
 let count=0
 for(let iy=0,j=1;iy<h;iy++){
  const y=139+(iy+.5)/scale
  while(rows[j][0]<y)j++
  const a=rows[j-1],b=rows[j],u=(y-a[0])/(b[0]-a[0])
  const prev=rows[j-2]||a,next=rows[j+1]||b
  // Сглаживаем стыки, чтобы струя постепенно отворачивала от стены.
  const mix=i=>{
   const m=(b[i]-prev[i])*(b[0]-a[0])/(b[0]-prev[0])
   const n=(next[i]-a[i])*(b[0]-a[0])/(next[0]-a[0])
   return a[i]+(b[i]-a[i])*u*u*(3-2*u)+u*(1-u)*(m*(1-u)-n*u)
  }
  const center=mix(2),span=mix(3),foam=mix(4),age=mix(1)
  for(let ix=0;ix<w;ix++){
   const offset=(iy*w+ix)*4
   if(pixels[offset+3]===0)continue
   const x=204+(ix+.5)/scale
   const bent=noise(x*.45,y*.3)*.65+noise(x*.12,y*.15)*1.9
   let v=(x-center+bent*.49)*36/span
   // За двумя валунами вода разворачивается в узких боковых протоках.
   const side=sat((x-250)*.32)*sat((y-198)*.35)*sat((214-y)*.3)
   const lower=sat((x-285)*.17)*sat((y-217)*.28)*sat((233-y)*.32)
   v+=(x-256+(y-202)*.61+16-v)*side*.83+(x-298+(y-224)*.93+18-v)*lower*.89
   const d=age+((sin(.42*x+.18*y)+.45*sin(.81*x-.36*y))*.65+bent*.42)/10
   // Тихий рукав справа от скалы и пенный шов у подножия каждого порога.
   const hit=max(0,1-Math.abs(x-254)/4)*max(0,1-Math.abs(y-207)/5)
   map[count++]=offset;map[count++]=pixels[offset+3]*sat((y-140)/3)
   map[count++]=v;map[count++]=d;map[count++]=sat(foam+hit*.47+bent*.06)
   map[count++]=noise(x*.68,y*.61)*.12+rnd()*.12
   map[count++]=sin(.46*x+.9*y)*.6+cos(.79*x-.4*y)*.37
  }
 }
 // Удары о камни. Рваный край на мгновение вскидывается выше воды, затем оседает.
 const crests=[
  new Path2D('M-6 .1Q-3 .2 -2.6-.6L-1.6-.4Q-1.3-1.6-2-2.2L-.9-1.4L-.4-2Q.3-.9 .1-2.8L.9-2.3Q1.5-3 1-4Q2-3.6 1.8-2.3L2.7-2.7Q2.7-1.9 1.4-1.1L3.8-1.7L2.2-.5L5-.4Q1 1-6 .1M2.4-3.3L2.9-4.1L2.8-3.5Z'),
  new Path2D('M-5 0Q-1-.2-2.5-1.8L-1.1-1L-1.5-2.3Q-.9-2.2-.5-1.4L0-1.6Q.6-3 0-3.5Q1-3.2.9-2L2.2-3L1.7-2Q2.4-2.6 3.8-2.1Q2-1.9 1.8-.9L2.5-1.1L2-.4Q4 .3 6 .2Q3 .9-5 0M-1.6-3L-2.3-3.7L-1.5-3.4Z')
 ]
 const impacts=[[263,155,-.68],[242,175,-.79],[225,176,-1],[218,183,.76],[249,199,1.04],
  [244,209,-1.2],[257.6,208,-.63],[241.4,222,1.25],[274.8,225.7,1.04],[292,230.5,1.34]]
 function draw(g,t,reduced,near=1){
  if(reduced)return
  const time=t*1.38
  for(let i=0;i<count;i+=7){
   const k=map[i],alpha=map[i+1],v=map[i+2],z=map[i+3],foam=map[i+4],tooth=map[i+5]
   const front=noise(v*.26,(z-time)*2.6)
   const back=noise(v*.4+31,(z-time*.64)*5.3)
   const vein=noise(v*.92+front*.65,(z-time*1.1)*3.95)
   const froth=noise(v*.93+back,(z-time)*12.8+map[i+6])
   const swell=foam+.36*front+.24*back+vein*(.27-.18*foam)+.26*froth+tooth
   const crest=sat((swell-.67)*3.9)
   const silk=sat((vein+.17*front+tooth-.4)*3.2)
   const white=max(crest,silk)
   const ink=sat((.64-swell)*2.2)*sat(.55-front*.48-vein*.27)
   const light=white>ink
   pixels[k]=light?255:42;pixels[k+1]=light?251:99;pixels[k+2]=light?221:95
   pixels[k+3]=alpha*(light?.74*white:.42*ink)
  }
  ctx.putImageData(frame,0,0)
  if(near===1)g.drawImage(img,204,139,116,102)
  else{
   const cut=(200-139)*scale
   g.drawImage(img,0,0,w,cut,204,139,116,61)
   g.drawImage(img,0,cut,w,h-cut,204,200,116,41*near)
  }
  for(let i=0;i<impacts.length;i++){
   const [x,y,size]=impacts[i]
   const rise=sat(.21+.46*sin(t*4.9-x)+.32*sin(t*7.7+y)+.23*cos(t*11.7-i))
   if(rise<.07)continue
   const surface=y+Math.max(0,y-200)*(near-1)
   g.save();g.translate(x+rise*size,surface+.38-rise*.57);g.scale(size*(.6+.5*rise),Math.abs(size)*rise)
   g.globalAlpha*=.82*rise;g.fillStyle='#fffae0';g.fill(crests[i%2]);g.restore()
  }
 }
 return {draw}
}

// Начало и ширина рамки — в пикселях общего листа cities (1254 × 1254).
// box задан относительно левого верхнего угла рамки, wall — индекс фасада в kangWalls.
const kangView={x:695,y:735,size:440}
const kangAddresses=[
 {box:[87,232,163,294],wall:2,
  label:'Дом у караванной дороги, три окна под плоской крышей',
  clue:'Три окна над дорогой. Из среднего он первым замечал наш караван, пока мы ещё шли к воротам.',
  reply:'— У нас от топота копыт дрожат все три рамы.'},
 {box:[196,139,269,187],wall:6,
  label:'Над сосной три окна, два из них рядом',
  clue:'Три окна над сосной. Из двух соседних брат с сестрой могли взяться за руки. Третье окно поодаль.',
  reply:'— Он в детстве к нам по этой сосне в гости лазил.'},
 {box:[302,200,388,258],wall:9,
  label:'Три окна под красным карнизом у синей скалы',
  clue:'Под красным карнизом три окна в ряд. Правую ставню они сняли. Когда её открывали, она билась о скалу.',
  reply:'— Тут скала у самого окна. Его сестра живёт в другом доме.'},
 {box:[163,187,226,240],wall:3,
  label:'Одно окно под охристой крышей с поднятым левым углом',
  clue:'Одно окно под рыжей крышей. Левый угол загнут, как нос лодки. Справа к стене жмётся сосна.',
  reply:'— Этот карниз вырезал мой дед из Чэнду.'},
 {box:[47,191,87,251],wall:1,
  label:'Два окна над обрывом, чуть выше последнего дома',
  clue:'Два окна под плоской крышей. Ниже по склону всего один дом, а за ним обрыв.',
  reply:'— Отсюда хорошо видно, как вода бьётся о камни.'},
 {box:[307,83,380,137],wall:11,
  label:'Два окна в доме слева от белой ступы',
  clue:'Два окна под плоской крышей. Снег с неё он сбрасывал вправо, за ограду белой ступы.',
  reply:'— Здесь живёт смотритель ступы.'},
 {box:[283,258,358,329],wall:10,
  label:'Одно окно под тёмной черепицей у ворот',
  clue:'Серая черепица, под ней одно окно. Когда на ночь запирают городские ворота, у них слышно, как скрипит засов.',
  reply:'— Это караулка. Мы запираем ворота на ночь.'},
 {box:[133,106,196,171],wall:4,
  label:'Два окна под флажками на краю длинной стены',
  clue:'Два окна под флажками. От дома влево тянется стена. Мы с ним по ней бегали до самого обрыва.',
  reply:'— Я помню их обоих. Они наперегонки бегали по стене.'}
]
// На остальных видимых крышах и окнах тоже можно постучать.
// Соседи отвечают на месте, не меняя адрес и не добавляя шага к решению.
const kangNeighbours=[
 {box:[9,232,47,274],window:[38,253],label:'Последний дом над обрывом',reply:'— Дальше только скалы. А здесь только я да козы.'},
 {box:[196,92,280,139],window:[244,126],label:'Одно окно под верхними флажками',reply:'— Здесь у нас сушат чай. Живём мы внизу.'},
 {box:[269,149,302,211],window:[284,183],label:'Одно окно слева от пары окон под сосной',reply:'— У нас ночует погонщик из Литана. Здесь больше никого нет.'},
 {box:[302,149,386,200],window:[320,182],label:'Два окна под ветками сосны',reply:'— Отсюда весь двор видно. Сегодня к нам никто не приходил.'},
 {box:[316,40,368,83],window:[343,67],label:'Верхний дом над ступой',reply:'— Выше нас только флажки. Спуститесь пониже.'},
 {box:[417,85,440,135],window:[433,112],label:'Дом за ступой',reply:'— Здесь тропа кончается. Поищите по ту сторону ступы.'},
 {box:[87,187,163,232],window:[131,215],label:'Тесная группа крыш над дорогой',reply:'— В этом дворе трое братьев. Ни у кого нет сестры.'}
]
const kangDoors=[...kangAddresses,...kangNeighbours]
// Восемь адресов без повторов внутри круга.
function kangRoute(){
 let bag=[],last=-1
 return ()=>{
  if(!bag.length)bag=kangAddresses.map((_,i)=>i)
  const choices=bag.filter(i=>i!==last)
  last=choices[Math.floor(Math.random()*choices.length)]
  bag.splice(bag.indexOf(last),1)
  return last
 }
}

// Две пиалы. До порога ведём путника, за столом отвечаем за сестру.
function kangTale(onAction,art,reduce){
 const dialog=document.createElement('dialog')
 dialog.className='kang-tale'
 dialog.setAttribute('aria-labelledby','kangLine')
 dialog.setAttribute('aria-describedby','kangNote')
 dialog.innerHTML=`
 <style>${kangStyle}</style>
 <div class="kt-fold">
  <div class="kt-print">
   <div class="kt-plate">
    <img alt="" draggable="false">
    <canvas class="kt-steam" width="420" height="420" aria-hidden="true"></canvas>
    <canvas class="kt-street" width="880" height="880" aria-hidden="true" hidden></canvas>
    <div class="kt-light"></div><div class="kt-wick"></div>
    <div class="kt-paper" hidden></div>
    <button type="button" class="kt-touch" tabindex="-1" aria-hidden="true"></button>
   </div>
  </div>
  <div class="kt-text">
   <p id="kangLine" tabindex="-1"></p><p id="kangNote" class="kt-note" aria-live="polite"></p>
   <p id="kangRule" role="status" hidden></p>
   <div class="kt-acts" role="group"></div>
  </div>
 </div>
 <button type="button" class="kt-close panorama-exit">← К городу</button>`
 document.body.append(dialog)
 const el=q=>dialog.querySelector(q)
 const img=el('img'),missing=el('.kt-paper'),line=el('#kangLine'),note=el('#kangNote'),actions=el('.kt-acts')
 const touch=dialog.querySelectorAll('.kt-touch')
 const vapor=el('.kt-steam').getContext('2d')
 const lamps=el('.kt-wick')
 const streetCanvas=el('.kt-street'),ctx=streetCanvas.getContext('2d')
 const doors=kangDoors.map(({box,label},i)=>{
  const [x,y,r,b]=box,k=100/kangView.size
  const door=document.createElement('button')
  door.type='button';door.dataset.door=i;door.hidden=true
  door.setAttribute('aria-label',label)
  Object.assign(door.style,{left:x*k+'%',top:y*k+'%',width:(r-x)*k+'%',height:(b-y)*k+'%'})
  door.onclick=()=>onAction('door',i)
  el('.kt-plate').append(door)
  return door
 })
 const rule=el('#kangRule')
 const custom='В Сычуани не называют умершего по имени, если сами не зажигали за него свечу.'
 const labels={search:'Найти дом сестры',name:'Начать с имени брата',candle:'Сперва зажечь свечу',retry:'Ещё раз',end:'К городу'}
 const stories={
  arrival:['horse','Хозяин белого коня погиб на перевале. В Кандине у него осталась сестра.','Путник берёт у погонщика пояс и пиалу погибшего.\n— Я передам ей вещи. Где она живёт?',['search'],
   'Двое погонщиков спускаются с перевала вместе с лошадьми. На светлом коне пустое седло.'],
  search:['cities','','Нажмите на дом, который описал погонщик.',[],
   'Склон Кандина. Внизу дорога, слева обрыв, над крышами флажки и белая ступа.'],
  home:['room','Путник отдаёт вам вещи брата. Вы ставите его пиалу рядом со своей.','— Он перед каждым переходом заворачивал её в пояс, — говорит путник. — Почему так берёг?',['name','candle'],
   'Сестра за столом у окна. Перед ней две одинаковые пиалы, незажжённая свеча и алый пояс.'],
  lit:['room','Вы зажигаете свечу за брата.','',[],
   'Сестра зажгла свечу за брата. Свет ложится на пояс и обе пиалы.'],
  memory:['memory','Вы называете брата по имени.','— Мы с ним уговорились пить чай на закате. Так и пили вместе, даже когда между нами было три перевала.',['retry','end'],
   'Сестра улыбается, держа в обеих руках пиалу брата. На столе горит свеча.'],
  nameless:['night','Вы начинаете рассказ с имени брата.','Прежде чем вы успеваете сказать второе слово, за дверью повторяют первое. На три голоса.',['retry','end'],
   'Сестра оборачивается. В дверях теснятся три фигуры без лиц. Свеча не горит.']
 }
 const url=src=>src==='cities'?art.src:'Арт/слои/kang-'+src+'.webp?v='+(src==='room'?1:2)
 let photo='',later=null,neighbour=null,since=null,timer
 function reveal(){
  delete dialog.dataset.wait
 }
 function draw(stage,target){
  clearTimeout(timer)
  const [src,speech,aside,options,alt]=stories[stage]
  const search=stage==='search'
  const result=stage==='memory'||stage==='nameless'
  rule.hidden=!result;rule.textContent=result?custom:''
  delete dialog.dataset.wait
  if(result&&!reduce.matches)dialog.dataset.wait=''
  actions.setAttribute('aria-label',stage==='home'?'Как ответит сестра?':'Продолжить')
  delete dialog.dataset.miss
  neighbour=null
  if(search)ctx.clearRect(0,0,streetCanvas.width,streetCanvas.height)
  dialog.dataset.stage=stage
  line.textContent=search?'— '+kangAddresses[target].clue:
   stage==='memory'&&reduce.matches?'Вы зажигаете свечу за брата и называете его по имени.':speech
  note.textContent=aside
  streetCanvas.hidden=!search
  doors.forEach(b=>b.hidden=!search)
  // Увеличение исходной живописи без подмены города и без новой загрузки.
  if(search){
   const {x,y,size}=kangView
   img.style.cssText='width:'+125400/size+'%;height:'+125400/size+'%;left:'+-100*x/size+'%;top:'+-100*y/size+'%'
  }else img.removeAttribute('style')
  if(stage==='lit'||stage==='memory')lamps.style.backgroundImage='url("'+url('flame')+'")'
  img.alt=alt;missing.textContent=alt
  if(photo!==src||missing.hidden===false){
   photo=src
   img.hidden=false;missing.hidden=true
   img.onerror=()=>{img.hidden=true;missing.hidden=false}
   img.src=url(src)
  }
  actions.replaceChildren()
  for(const name of options){
   const b=document.createElement('button')
   b.type='button';b.dataset.act=name;b.textContent=labels[name]
   b.onclick=()=>onAction(name)
   actions.append(b)
  }
  // На рисунке можно коснуться седла или фитиля. Дверь не участвует в разговоре.
  const hot=stage==='arrival'?[[63,43,53,32,'search']]:
   stage==='home'?[[54,60,15,32,'candle']]:[]
  touch.forEach((b,i)=>{
   const spot=hot[i]
   b.hidden=!spot?.[4]
   if(b.hidden){delete b.dataset.act;b.onclick=null;return}
   const [x,y,w,h,act]=spot
   Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'})
   // Свеча остаётся предметом на картине. У неё нет всплывающей инструкции.
   if(act==='candle'){
    b.tabIndex=0;b.removeAttribute('aria-hidden');b.setAttribute('aria-label','Свеча на столе')
   }else{
    b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.removeAttribute('aria-label')
   }
   b.dataset.act=act;b.onclick=()=>onAction(act)
  })
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
  line.focus({preventScroll:true})
  if(stage==='search'){
   later=new Image()
   later.src=url('room')
  }
  if(stage==='home'){
   for(const picture of ['memory','night','flame'])new Image().src=url(picture)
  }
  if(stage==='lit')timer=setTimeout(()=>onAction('reply'),1150)
  if(result){
   if(reduce.matches)reveal()
   else timer=setTimeout(reveal,1050)
  }
 }
 function miss(index){
  dialog.dataset.miss=String(index)
  neighbour=kangDoors[index]
  note.textContent=neighbour.reply
  since=null
 }
 // На стук отвечает только выбранное окно. Узор переплёта берём из рисунка комнаты.
 function answer(t,quiet){
  if(!neighbour)return
  if(since===null)since=t
  const age=t-since
  const light=quiet?1:kangSoft(age/.16)*(1-kangSoft((age-1.1)/.85))
  if(!light)return
  const wall=kangWalls[neighbour.wall],k=1254/480
  const [x,y]=neighbour.window||[wall.x*k-kangView.x,wall.y*k+627-kangView.y]
  const scale=streetCanvas.width/kangView.size,h=y>195?11:8
  ctx.save()
  ctx.scale(scale,scale);ctx.translate(x,y)
  ctx.globalAlpha=light
  const glow=ctx.createRadialGradient(0,0,0,0,0,1.66*h)
  glow.addColorStop(0,'#ffb442eb');glow.addColorStop(.4,'#ffb54478');glow.addColorStop(1,'#ffb54500')
  ctx.fillStyle=glow;ctx.fillRect(-2*h,-2*h,4*h,4*h)
  if(later?.naturalWidth)ctx.drawImage(later,536,322,17,15,-.34*h,-.5*h,.68*h,h)
  ctx.restore()
 }
 let road=null
 function street(train,t,quiet){
  const {x,y,size}=kangView,k=880/size
  // Восстановить фактуру дороги один раз. В следующих кадрах меняются только путники.
  if(!road){
   road=document.createElement('canvas')
   road.width=streetCanvas.width;road.height=streetCanvas.height
   const base=road.getContext('2d')
   base.translate(-x*k,(627-y)*k);base.scale(k*1254/480,k*1254/480)
   train.prepare(base)
  }
  ctx.clearRect(0,0,880,880)
  ctx.drawImage(road,0,0)
  ctx.save()
  ctx.translate(-x*k,(627-y)*k);ctx.scale(k*1254/480,k*1254/480)
  train.draw(ctx,t,quiet)
  ctx.restore()
  answer(t,quiet)
 }
 const dismiss=()=>onAction('close')
 el('.kt-close').onclick=dismiss
 dialog.onclick=e=>{if(e.target===dialog)dismiss()}
 dialog.onkeydown=e=>{
  e.stopPropagation()
  if(e.key==='Escape'){e.preventDefault();dismiss()}
 }
 dialog.oncancel=e=>{e.preventDefault();dismiss()}
 function atmosphere(t,quiet){
  if(!dialog.open)return
  const name=dialog.dataset.stage
  vapor.clearRect(0,0,420,420)
  if(name==='arrival'||name==='search'||quiet||img.hidden||!img.complete)return
  // В холодной комнате пар исчезает. В тёплой поднимается от обеих пиал.
  if(name==='nameless')return
  const air=name==='lit'?.44:.09
  const points=name==='memory'?
   [[.14,.783,.13,0],[.37,.535,.1,2]]:[[.141,.783,.152,2],[.266,.81,.19,1]]
  for(const [x,y,h,seed] of points){
   vapor.save()
   vapor.translate(x*420,y*420)
   const height=h*420
   for(let j=0;j<3;j++){
    const phase=t*(1.9+.3*j)+seed+j*1.98
    const rise=height*(.84+.16*Math.sin(.53*phase))
    const grad=vapor.createLinearGradient(0,0,0,-rise)
    const tone='255,241,207'
    grad.addColorStop(0,'rgba('+tone+',0)')
    grad.addColorStop(.21,'rgba('+tone+',.28)')
    grad.addColorStop(1,'rgba('+tone+',0)')
    vapor.beginPath()
    for(let i=0;i<32;i++){
     const u=i/31,z=rise*u
     const curl=(3+u*11)*Math.sin(phase-u*7)+4*Math.cos(phase*.82-u*15)
     vapor.lineTo((j-1)*4+air*z*u+curl*u,-z)
    }
    vapor.strokeStyle=grad
    vapor.lineWidth=7;vapor.globalAlpha=.23;vapor.stroke()
    vapor.lineWidth=2;vapor.globalAlpha=.48;vapor.stroke()
   }
   vapor.restore()
  }
 }
 return {draw,atmosphere,street,miss,stage:()=>dialog.open?dialog.dataset.stage:null,
  close(){clearTimeout(timer);dialog.close()},
  dispose(){clearTimeout(timer);img.onerror=null;later=null;dialog.close();dialog.remove()}}
}

// Кандин. Три плана картины живут в общих координатах.
window.mountKangding=function(box,art,reduce,repaint,canvas){
 // Общий цветовой фильтр свитка обесцвечивает охру и свет ламп.
 const filter=canvas.style.filter
 canvas.style.filter='none'
 const ui=document.createElement('div')
 ui.className='kang-scene'
 ui.setAttribute('role','group');ui.setAttribute('aria-label','Кандин. Дома на склоне, караван и река')
 const style=document.createElement('style')
 // На телефоне карту и её переключатель размещает общая оболочка атласа.
 style.textContent=`
 .kang-scene{position:fixed;pointer-events:none;z-index:3;overflow:hidden}
 .kang-scene button[data-action]{position:absolute;margin:0;padding:0;border:0;background:transparent;box-shadow:none;
    pointer-events:auto;cursor:pointer;touch-action:none;outline-color:#933329;border-radius:6px;-webkit-tap-highlight-color:transparent}
 .kang-scene button[hidden]{display:none}
 html body[data-layout=moon][data-place=kangding]:not([data-sheet]){--mh:min(24vh,262px)}
 html body[data-layout=moon][data-place=kangding]:not([data-sheet]) #view,
 html body[data-layout=moon][data-place=kangding]:not([data-sheet])::after{inset:auto auto max(85px,15vh) 4vw}
 html body[data-layout=moon][data-place=kangding]:not([data-sheet]) #panel{margin-bottom:calc(var(--mh) + max(20px,7vh))}
 @media(orientation:landscape) and (max-height:540px){
  html body[data-layout=moon][data-place=kangding][data-sheet] .vision-tools.atlasModes{left:64px;transform:none}
  html body[data-layout=moon][data-place=kangding][data-sheet] .vision-tools.atlasModes div{width:min(270px,40vw)}
 }`
 ui.append(style)
 document.body.append(ui)
 const sun=kangSun(),train=kangCaravan(art,repaint),river=kangRiver(art)
 const tale=kangTale(act,art,reduce),nextDoor=kangRoute()
 let now=0,dpr=1,s=1,X=0,Y=0,W=0,H=0,phone=false,short=false,started=null
 let roadBottom=0,near=1,cliff=null,menu=null
 let quest='idle',target=-1,lastTouch=-Infinity,ending='',finished=0,resumeAt=''
 ui.dataset.quest=quest
 function frame(w,h,ratio){
  phone=document.body.hasAttribute('data-sheet')
  const width=w/ratio,height=h/ratio
  // В свёрнутом виде карта сохраняет размеры. Кадр не зависит от кнопки.
  short=phone&&matchMedia('(orientation:landscape) and (max-height:540px)').matches
  const map=phone&&document.getElementById('view').getBoundingClientRect()
  let k=Math.min(width/439,height/181),right=470,top=237-height/k
  roadBottom=height
  if(phone){
   // Холст продолжается под статьёй на 16 px. В портрете оставляем ещё
   // 16 px до нижнего края карты. В альбоме дорога проходит левее её стрелки.
   roadBottom=short?height-16:height-32-map.height-3
   const street=Math.max(80,roadBottom-(short?11:6))
   if(short){
    const end=map.left-document.getElementById('miniToggle').offsetHeight
    k=Math.max(.85,Math.min(street/144,end/240))
    right=458+(width-end)/k
   }else{
    k=Math.min(width/264,street/164,Math.max(1,(street-46)/138))
    right=kangLimit(198+width/k,462,480)
   }
   top=195-street/k
  }
  const span=width/k
  const left=right-span
  near=phone?Math.max(1,(top+height/k-200)/40):1
  const scale=art.width/480
  return {sw:span*scale,sx:left*scale,sy:top*scale}
 }
 // В альбомном кадре за поворотом дороги виден ещё один склон.
 // Берём край той же картины без домов, реки и фигур. Край уходит в бумагу.
 function rightCliff(k){
  const layer=document.createElement('canvas')
  layer.width=Math.ceil(270*k);layer.height=art.height/2
  const c=layer.getContext('2d')
  c.drawImage(art,0,240*k,200*k,220*k,50*k,0,220*k,layer.height)
  c.save();c.scale(-1,1)
  c.drawImage(art,0,240*k,46*k,220*k,-51*k,0,51*k,layer.height)
  c.restore()
  c.globalCompositeOperation='destination-in'
  const edge=c.createLinearGradient(249*k,0,269*k,0)
  edge.addColorStop(0,'#000');edge.addColorStop(1,'#0000')
  c.fillStyle=edge;c.fillRect(0,0,layer.width,layer.height)
  return layer
 }
 function background(ctx,ox,oy,unit){
  const k=art.width/480,left=-ox/unit,top=-oy/unit
  ctx.save();ctx.translate(ox,oy);ctx.scale(unit,unit)
  // Продление неба фрагментом дальней гряды с растушёвкой только выше города.
  if(top<1){
   ctx.drawImage(art,178*k,242*k,141*k,65*k,left-1,top-1,482-left,46-top)
   const fog=ctx.createLinearGradient(0,top,0,45)
   fog.addColorStop(0,'#f9efcb27');fog.addColorStop(.8,'#f0e2c29c');fog.addColorStop(1,'#eee2cb22')
   ctx.fillStyle=fog;ctx.fillRect(left-1,top-1,483-left,47-top)
   const mask=document.createElement('canvas')
   mask.width=art.width;mask.height=art.height/2
   const c=mask.getContext('2d')
   c.drawImage(art,0,-mask.height)
   c.globalCompositeOperation='destination-in'
   const fade=c.createLinearGradient(0,2,0,k*42)
   fade.addColorStop(0,'#0000');fade.addColorStop(1,'#000')
   c.fillStyle=fade;c.fillRect(0,0,mask.width,mask.height)
   ctx.drawImage(mask,0,0,480,240)
  }else ctx.drawImage(art,0,art.height/2,art.width,art.height/2,0,0,480,240)
  // Под дорогой открывается ближний план. Продолжаем его до кромки
  // шторки, сохраняя исходный масштаб домов, каравана и дальних порогов.
  if(near>1)ctx.drawImage(art,0,440*k,480*k,40*k,0,200,480,40*near)
  if(short){
   cliff??=rightCliff(k)
   ctx.save();ctx.translate(728,0);ctx.scale(-1,1)
   ctx.drawImage(cliff,0,0,270,240);ctx.restore()
  }
  if(left<0){
   // Бесшовное продолжение нерасписанного поля свитка.
   for(let x=0,sign=-1;x>left;x-=76,sign=-sign){
    ctx.save();ctx.translate(x,0);ctx.scale(sign,1)
    ctx.drawImage(art,0,242*k,76*k,236*k,sign<0?-.3:-76.3,Math.min(top,0)-1,76.6,202+40*near-Math.min(top,0))
    ctx.restore()
   }
  }
  train.prepare(ctx)
  ctx.restore()
 }
 function dismiss(){
  lastTouch=now;delete ui.dataset.hint
 }
 function button(action,label){
  const b=document.createElement('button')
  b.type='button';b.dataset.action=action;b.setAttribute('aria-label',label)
  b.onpointerdown=dismiss
  ui.append(b);return b
 }
 const blocks=[
  [278,114,327,154,'Дом над рекой'],[327,83,368,141,'Дома на склоне'],
  [368,93,418,119,'Дом за деревьями'],[368,119,415,161,'Дом у ворот'],
  [374,57,441,93,'Верхний дом под флагами']
 ]
 const houses=blocks.map(([l,t,r,b,name])=>{
  const el=button('house',name+'. Встретить караван')
  el.onclick=arrival
  return el
 })
 const road=button('road','Рассмотреть пустое седло светлого коня')
 road.onclick=arrival
 function arrival(){
  dismiss()
  if(quest==='done'){
   train.set('idle');sun.reset();ending='';quest='idle';resumeAt=''
   labels()
  }
  if(quest==='idle')train.set('gate')
  tale.draw(resumeAt||'arrival',target)
  repaint()
 }
 function labels(){
  ui.dataset.quest=quest
  const prompt=quest==='search'?(resumeAt==='search'?'Рассмотреть дома':'Вернуться к сестре'):
   quest==='done'?'Встретить караван заново':'Встретить караван'
  houses.forEach((b,i)=>b.setAttribute('aria-label',blocks[i][4]+'. '+prompt))
  road.setAttribute('aria-label',quest==='idle'?'Рассмотреть пустое седло светлого коня':prompt)
 }
 function act(action,door){
  dismiss()
  const stage=tale.stage()
  if(action==='search'){
   target=nextDoor()
   quest='search';resumeAt='search'
  }else if(action==='door'){
   if(door!==target){tale.miss(door);repaint();return}
   const face=kangWalls[kangAddresses[target].wall]
   sun.choose(face.group,face.x,face.y,now)
   resumeAt='home'
  }else if(action==='retry')resumeAt='home'
  // В обеих ветках говорит сестра. В первой она уже зажгла свечу за брата.
  else if(action==='candle'&&stage==='home')resumeAt=reduce.matches?'memory':'lit'
  else if(action==='name'&&stage==='home')resumeAt='nameless'
  else if(action==='reply'&&stage==='lit')resumeAt='memory'
  else if(action!=='close'&&action!=='end')return
  else{
   tale.close()
   if(stage==='memory'||stage==='nameless'){
    quest='done';ending=stage;finished=now;resumeAt=''
    train.set('leave')
   }
   labels();repaint();return
  }
  labels();tale.draw(resumeAt,target);repaint()
 }
 function menuEdge(u){
  const x=X+u*s
  return menu&&x>menu.left-6&&x<menu.right+6?menu.bottom:0
 }
 function place(el,l,t,r,b){
  const x1=Math.max(0,X+l*s)
  const y1=Math.max(menuEdge((l+r)/2),Y+t*s)
  const x2=Math.min(W,X+r*s),y2=Math.min(H-(phone?16:0),Y+b*s)
  el.hidden=x2-x1<12||y2-y1<12
  Object.assign(el.style,{left:x1+'px',top:y1+'px',width:Math.max(0,x2-x1)+'px',height:Math.max(0,y2-y1)+'px'})
 }
 function fit(ox,oy,unit,ratio){
  dpr=ratio;s=unit/dpr;X=ox/dpr;Y=oy/dpr
  const rect=box.getBoundingClientRect()
  W=rect.width;H=rect.height
  menu=phone&&document.querySelector('.vision-tools.atlasModes')?.getBoundingClientRect()
  Object.assign(ui.dataset,{x:X,y:Y,k:s,near})
  Object.assign(ui.style,{left:rect.left+'px',top:rect.top+'px',width:W+'px',height:H+'px'})
  houses.forEach((a,i)=>place(a,...blocks[i]))
  // На маленьком экране расширяем касания за карнизы до границы соседнего яруса.
  const bar=menuEdge(393)
  const cropped=short&&Y+80*s<menuEdge(407)
  const gap=(phone?kangLimit((roadBottom-bar)/(cropped?3:4),24,44):44)/s
  const split=phone?Math.max(119,(bar-Y)/s+(cropped?gap:gap*2)):kangLimit(-Y/s+gap,119,125)
  const ceiling=Math.min(93,split-gap),floor=Math.max(161,split+gap)
  place(houses[2],368,ceiling,418,split)
  place(houses[3],368,split,415,floor)
  if(cropped)houses[4].hidden=true
  else place(houses[4],374,Math.min(57,ceiling-gap),441,ceiling)
  place(road,325,floor,458,phone?(roadBottom-Y)/s:Math.max(204,floor+gap))
 }
 // Рука приглашает к каравану. Адрес и решение в доме она не выдаёт.
 function guide(g){
  const dt=Number.isFinite(lastTouch)?now-lastTouch-12:now-started
  if(reduce.matches||quest!=='idle'||tale.stage()||dt<0||dt>4.8){
   delete ui.dataset.hint;return
  }
  ui.dataset.hint='road'
  const [x,y]=train.hint()
  const f=dt/4.8,k=(phone?.82:1)*(1-.11*Math.sin(Math.PI*f*4))
  const tipY=Y+s*y
  g.save();g.scale(dpr,dpr);g.translate(X+s*x,tipY)
  if(tipY>roadBottom-45)g.rotate(Math.PI)
  scrollHand(g,2,5*Math.cos(f*8*Math.PI),k,.93*kangSoft(f*8)*kangSoft(8-f*8))
  g.restore()
 }
 function draw(g,t){
  now=t
  if(started===null)started=t
  const quiet=reduce.matches
  tale.atmosphere(t,quiet)
  const after=quest==='done'?(quiet?20:t-finished):0
  g.save();g.translate(X*dpr,Y*dpr);g.scale(s*dpr,s*dpr)
  river.draw(g,t,quiet,near)
  train.draw(g,t,quiet)
  sun.draw(g,t,quiet,-Y/s-1,ending,after)
  g.restore()
  // Во время поиска тот же свиток в увеличении, включая живой караван.
  if(tale.stage()==='search')tale.street(train,t,quiet)
  guide(g)
 }
 return {frame,background,fit,draw,dispose(){tale.dispose();ui.remove();canvas.style.filter=filter}}
}

})()