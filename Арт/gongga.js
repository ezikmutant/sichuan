;(()=>{
const {cells,ribbons,gain,passStyle}={"cells":{"wash0":[2,2,216,148,548,24,216,148],"wash1":[222,2,104,92,1150,18,104,92],"wash2":[330,2,196,76,850,242,196,76],"face0":[2,154,106,56,586,60,106,56],"jaw0":[112,154,47,30,592,100,47,30],"brow0":[163,154,20,20,610,77,20,20],"brow1":[187,154,33,26,611,69,33,26],"brow2":[224,154,29,27,626,57,29,27],"brow3":[257,154,29,25,638,50,29,25],"brow4":[290,154,29,19,651,44,29,19],"brow5":[323,154,25,14,664,42,25,14],"brow6":[352,154,12,7,678,42,12,7],"mane0":[368,154,25,20,639,66,25,20],"mane1":[397,154,41,29,640,56,41,29],"mane2":[442,154,40,27,660,47,40,27],"mane3":[486,154,37,25,676,39,37,25],"mane4":[2,214,28,27,696,28,28,27],"mane5":[34,214,19,14,710,28,19,14],"mane6":[57,214,13,5,724,26,13,5],"tuft0":[74,214,15,12,636,98,15,12],"tuft1":[93,214,25,17,637,93,25,17],"tuft2":[122,214,30,14,650,92,30,14],"tuft3":[156,214,22,11,662,92,22,11],"west0":[182,214,8,7,589,101,8,7],"west1":[194,214,18,8,578,100,18,8],"west2":[216,214,21,12,568,101,21,12],"west3":[241,214,20,9,559,104,20,9],"west4":[265,214,13,11,555,102,13,11],"west5":[282,214,6,15,554,95,6,15],"west6":[292,214,15,18,555,84,15,18],"west7":[311,214,19,18,559,78,19,18],"west8":[334,214,20,15,568,73,20,15],"west9":[358,214,10,7,578,72,10,7],"east0":[372,214,9,2,627,109,9,2],"east1":[385,214,16,6,627,109,16,6],"east2":[405,214,14,12,636,109,14,12],"east3":[423,214,16,13,642,113,16,13],"east4":[443,214,22,6,648,120,22,6],"east5":[469,214,19,9,658,117,19,9],"east6":[492,214,8,6,670,117,8,6],"neck0":[504,214,19,18,682,57,19,18],"neck1":[2,245,33,22,685,54,33,22],"neck2":[39,245,35,27,701,54,35,27],"neck3":[78,245,38,30,715,57,38,30],"neck4":[120,245,29,30,728,63,29,30],"neck5":[153,245,27,24,728,82,27,24],"neck6":[184,245,34,27,713,89,34,27],"neck7":[222,245,38,28,697,95,38,28],"neck8":[264,245,40,30,678,102,40,30],"neck9":[308,245,43,39,659,106,43,39],"neck10":[355,245,41,40,647,114,41,40],"neck11":[400,245,30,34,644,130,30,34],"neck12":[434,245,22,24,643,146,22,24],"arch0":[460,245,19,16,1155,42,19,16],"arch1":[483,245,33,32,1158,26,33,32],"arch2":[2,289,39,29,1167,23,39,29],"arch3":[45,289,36,24,1189,23,36,24],"arch4":[85,289,36,29,1206,23,36,29],"arch5":[125,289,33,31,1221,28,33,31],"arch6":[162,289,22,32,1232,40,22,32],"arch7":[188,289,26,32,1228,57,26,32],"arch8":[218,289,39,36,1214,68,39,36],"arch9":[261,289,31,30,1210,77,31,30],"tail0":[296,289,21,21,1017,248,21,21],"tail1":[321,289,31,33,1005,249,31,33],"tail2":[356,289,35,30,990,258,35,30],"tail3":[395,289,35,19,973,270,35,19],"tail4":[434,289,33,23,957,265,33,23],"tail5":[471,289,36,25,940,260,36,25],"tail6":[2,329,39,23,921,259,39,23],"tail7":[45,329,38,29,902,260,38,29],"tail8":[87,329,39,33,887,265,39,33],"tail9":[130,329,37,30,873,276,37,30],"tail10":[171,329,36,21,857,288,36,21],"tail11":[211,329,20,11,855,298,20,11],"walker0_0":[235,329,124,108,0,0,124,108],"walker0_1":[363,329,124,108,0,0,124,108],"walker0_2":[2,441,124,108,0,0,124,108],"walker0_3":[130,441,124,108,0,0,124,108],"walker0_4":[258,441,124,108,0,0,124,108],"walker1_0":[386,441,124,108,0,0,124,108],"walker1_1":[2,553,124,108,0,0,124,108],"walker1_2":[130,553,124,108,0,0,124,108],"walker1_3":[258,553,124,108,0,0,124,108],"walker1_4":[386,553,124,108,0,0,124,108],"walker0_5":[2,665,124,108,0,0,124,108],"walker1_5":[130,665,124,108,0,0,124,108],"walker0_6":[258,665,124,108,0,0,124,108],"walker1_6":[386,665,124,108,0,0,124,108],"walker0_7":[2,777,124,108,0,0,124,108],"walker1_7":[130,777,124,108,0,0,124,108],"summit":[258,777,198,112,0,0,198,112],"shelter1":[2,893,352,285,0,0,352,285],"shelter3":[2,1182,327,273,0,0,327,273],"shelter4":[2,1459,295,263,0,0,295,263],"tie":[301,1459,166,68,0,0,166,68],"bear":[2,1726,360,250,0,0,360,250],"bearPaw":[2,1980,360,250,0,0,360,250],"skyfar5":[2,2,23,20,495,333,23,20],"skyfar4":[28,2,40,34,475,334,40,34],"skyfar3":[71,2,57,37,443,344,57,37],"skyfar2":[131,2,64,39,416,351,64,39],"skyfar1":[198,2,53,31,397,360,53,31],"skyfar0":[254,2,25,20,397,371,25,20],"skyhigh2":[282,2,53,44,1090,192,53,44],"skyhigh3":[338,2,60,45,1116,193,60,45],"skyhigh1":[401,2,59,34,1064,194,59,34],"skyhigh4":[2,50,75,58,1138,195,75,58],"skyhigh0":[80,50,32,19,1061,197,32,19],"skyhigh5":[115,50,73,54,1168,201,73,54],"skyhigh6":[191,50,74,43,1201,216,74,43],"skyhigh7":[268,50,66,36,1234,229,66,36],"skyhigh8":[337,50,35,22,1269,245,35,22],"skyshoulder2":[375,50,59,37,998,288,59,37],"skyshoulder3":[437,50,60,41,1029,288,60,41],"skyshoulder1":[2,111,65,39,966,289,65,39],"skyshoulder4":[70,111,62,49,1055,289,62,49],"skyshoulder5":[135,111,52,50,1080,294,52,50],"skyshoulder0":[190,111,44,29,959,299,44,29],"skyhorn6":[237,111,13,14,920,311,13,14],"skyshoulder6":[253,111,39,33,1093,311,39,33],"skyhorn5":[295,111,19,22,912,312,19,22],"skyhorn4":[317,111,13,25,905,325,13,25],"skyquills3":[333,111,38,22,933,325,38,22],"skyquills4":[374,111,50,15,948,325,50,15],"skyquills5":[427,111,50,18,969,325,50,18],"skyquills6":[2,164,41,25,995,326,41,25],"skybrow8":[46,164,15,15,887,328,15,15],"skyquills2":[64,164,41,28,912,329,41,28],"skybrow7":[108,164,24,25,877,330,24,25],"skyhorn3":[135,164,27,31,891,332,27,31],"skyneck3":[165,164,49,35,937,335,49,35],"skyneck4":[217,164,45,39,962,335,45,39],"skybrow6":[265,164,31,29,865,336,31,29],"skyneck5":[299,164,51,44,982,336,51,44],"skyquills7":[353,164,36,23,1015,336,36,23],"skyneck2":[392,164,53,36,912,337,53,36],"skyquills1":[448,164,42,29,897,338,42,29],"skyhorn2":[2,211,43,31,870,343,43,31],"skyquills8":[48,211,22,27,1031,343,22,27],"skyneck6":[73,211,45,49,994,345,45,49],"skybrow5":[121,211,36,28,851,346,36,28],"skyneck1":[160,211,57,29,885,348,57,29],"skyquills0":[220,211,20,19,897,349,20,19],"skybrow4":[243,211,35,29,839,353,35,29],"skyhorn1":[281,211,45,29,852,354,45,29],"skyquills9":[329,211,11,16,1042,356,11,16],"skywest15":[343,211,30,23,781,359,30,23],"skywest16":[376,211,17,14,795,359,17,14],"skyneck0":[396,211,32,18,884,359,32,18],"skymane5":[431,211,36,20,919,359,36,20],"skymane6":[470,211,23,13,936,359,23,13],"skymane4":[2,263,40,27,901,362,40,27],"skyface0":[45,263,144,68,775,363,144,68],"skybrow3":[192,263,31,25,827,364,31,25],"skyhorn0":[226,263,26,17,848,366,26,17],"skymane3":[255,263,40,24,884,370,40,24],"skywest14":[298,263,24,16,765,371,24,16],"skybrow2":[325,263,27,20,819,371,27,20],"skymane2":[355,263,44,25,863,374,44,25],"skyneck7":[402,263,54,39,980,374,54,39],"skywest13":[459,263,34,17,749,375,34,17],"skybrow1":[2,334,22,22,810,377,22,22],"skymane1":[27,334,44,25,846,379,44,25],"skyneck8":[74,334,58,48,960,381,58,48],"skywest12":[135,334,30,16,738,382,30,16],"skybrow0":[168,334,16,17,809,384,16,17],"skywest11":[187,334,24,18,728,387,24,18],"skymane0":[214,334,25,18,843,387,25,18],"skybeard4":[242,334,41,17,894,389,41,17],"skybeard5":[286,334,25,11,910,389,25,11],"skywest10":[314,334,20,19,723,391,20,19],"skybeard3":[337,334,37,20,875,392,37,20],"skybeard2":[377,334,43,21,853,393,43,21],"skyneck9":[423,334,60,51,932,395,60,51],"skybeard1":[2,388,45,20,833,396,45,20],"skywest9":[50,388,12,15,722,399,12,15],"skybeard0":[65,388,27,15,829,401,27,15],"skywest8":[95,388,11,14,722,407,11,14],"skyneck10":[109,388,74,61,898,407,74,61],"skywest2":[186,388,15,9,767,408,15,9],"skywest3":[204,388,22,13,754,408,22,13],"skywest1":[229,388,13,11,774,408,13,11],"skywest4":[245,388,26,15,744,409,26,15],"skyjaw0":[274,388,91,43,782,410,91,43],"skyeast9":[368,388,30,17,915,410,30,17],"skyeast10":[401,388,19,11,928,410,19,11],"skywest0":[423,388,9,9,778,411,9,9],"skywest7":[435,388,16,12,723,412,16,12],"skywest5":[454,388,20,10,737,414,20,10],"skyeast8":[477,388,26,19,905,414,26,19],"skywest6":[2,452,17,9,729,415,17,9],"skyeast0":[22,452,13,7,841,417,13,7],"skyeast1":[38,452,21,11,842,417,21,11],"skyeast2":[62,452,18,14,851,418,18,14],"skyeast7":[83,452,27,18,892,420,27,18],"skyneck11":[113,452,77,64,868,421,77,64],"skyeast3":[193,452,17,15,860,423,17,15],"skyeast4":[213,452,21,13,865,426,21,13],"skyeast6":[237,452,24,13,884,426,24,13],"skyeast5":[264,452,21,8,874,431,21,8],"skyneck12":[288,452,55,51,858,440,55,51],"skyneck13":[346,452,30,30,850,461,30,30]},"ribbons":{"face":[[591,110,5],[604,109,9],[622,98,12],[640,91,15],[656,81,14],[675,77,9],[691,66,8]],"jaw":[[599,122,7],[608,121,9],[619,113,6],[630,109,5],[637,103,7]],"brow":[[614,94,5],[628,80,6],[642,73,6],[652,59,5],[665,53,4],[679,47,3],[688,43,2]],"mane":[[643,84,8],[663,72,8],[678,60,6],[699,52,6],[711,40,4],[724,30,3],[735,27,2]],"tuft":[[637,104,8],[651,103,7],[662,98,6],[680,97,5]],"west":[[596,107,2.4],[589,103,2.8],[578,106,2.5],[568,110,3.8],[559,109,2.7],[556,102,2.7],[559,95,2.5],[569,86,3],[579,80,3],[587,73,2.5]],"east":[[625,110,2.6],[636,111,2.5],[643,113,2.7],[649,121,3],[658,124,3],[670,122,2.6],[677,118,2]],"neck":[[687,68,8],[701,64,10],[718,66,11],[734,71,12],[745,82,12],[744,92,10],[732,101,7],[716,109,8],[698,115,10],[681,123,12],[664,136,14],[657,147,13],[652,161,9]],"arch":[[1161,54,6],[1172,45,11],[1189,36,13],[1206,34,11],[1224,37,11],[1238,44,12],[1245,57,12],[1244,71,12],[1236,84,11],[1220,97,10]],"tail":[[1032,253,6],[1021,266,10],[1007,276,8],[990,281,8],[974,278,8],[958,273,10],[940,269,11],[923,272,11],[905,281,10],[892,293,8],[875,302,5],[858,307,3]],"sunrise":{"west":[[784,417,3],[780,413,3],[775,411,3],[768,412,3],[755,417,3],[745,420,3],[737,420,3],[730,418,3],[726,413,3],[726,407,4],[730,401,4],[739,394,4],[750,389,3],[766,383,3],[781,378,3],[795,371,3],[808,362,3]],"east":[[843,419,3],[852,420,3],[861,425,3],[866,430,4],[875,434,3],[884,435,3],[893,434,3],[906,429,3],[916,423,3],[929,417,3],[943,413,3]],"face":[[780,421,5],[786,422,8],[803,417,8],[819,405,11],[830,400,13],[843,393,14],[853,385,10],[871,376,9],[895,368,8],[917,364,8]],"jaw":[[787,447,5],[795,441,10],[805,436,8],[816,429,8],[836,417,8],[850,414,6],[866,416,6]],"brow":[[815,396,6],[821,386,5],[830,383,6],[843,377,7],[855,370,7],[870,359,9],[881,350,7],[891,340,6],[897,332,4]],"horn":[[854,380,8],[872,371,8],[895,360,7],[909,347,5],[915,333,4],[922,325,4],[930,314,3]],"beard":[[835,412,6],[854,404,10],[876,403,9],[894,399,7],[911,398,5],[933,388,4]],"mane":[[848,400,8],[865,393,9],[887,386,9],[904,381,9],[921,374,9],[937,364,9],[953,362,8]],"neck":[[886,369,8],[914,365,14],[940,358,16],[962,352,17],[984,353,17],[1004,357,18],[1019,374,19],[1014,391,18],[989,409,16],[967,421,17],[941,439,20],[905,453,19],[877,473,15],[862,478,12]],"quills":[[898,366,4],[915,353,5],[936,342,6],[949,334,6],[969,329,5],[996,330,4],[1017,338,4],[1033,346,4],[1048,356,4],[1047,368,5]],"shoulder":[[968,322,9],[1000,310,14],[1029,306,18],[1056,306,17],[1087,309,20],[1107,321,21],[1124,346,19]],"high":[[1065,208,8],[1092,207,14],[1121,211,20],[1140,216,22],[1173,221,24],[1204,234,22],[1234,244,18],[1270,254,12],[1296,263,7]],"far":[[394,389,5],[420,379,10],[446,369,11],[477,361,12],[498,351,7],[514,337,4]]}},"gain":1.6,"passStyle":"dialog.gongga-pass{\n position:fixed;inset:0;width:min(96vw,184dvh);height:min(92dvh,60vw);\n max-width:100vw;max-height:100dvh;margin:auto;border:0;border-radius:1px;\n overflow:hidden;overscroll-behavior:contain;touch-action:none;padding:0;\n background:#444f58;box-shadow:0 12px 64px #0e0a07a6;color:#ffefd2;\n font:normal clamp(17px,1.55vw,24px)/1.28 var(--serif);text-align:center;\n user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent\n}\n.gongga-pass::backdrop{background:rgba(16,21,30,.81)}\n.gongga-pass [hidden]{display:none!important}\n.gongga-pass canvas{position:absolute;inset:0;display:block;width:100%;height:100%;pointer-events:none}\n.gongga-pass .gg-cloud{filter:saturate(.23) brightness(1.63);mix-blend-mode:screen;inset:auto;transform:scaleX(-1)}\n.gongga-pass button{padding:0;margin:0;font:inherit;color:inherit;min-height:44px;background:transparent;\n border:0;border-radius:0;box-shadow:none;cursor:pointer;touch-action:none}\n.gongga-pass button:focus-visible{outline:2px solid #ffdf97;outline-offset:-4px}\n.gongga-pass .gg-storm{position:absolute;inset:0;width:100%;height:100%;cursor:grab}\n.gongga-pass[data-held=yes] .gg-storm{cursor:grabbing}\n.gongga-pass .gg-back{position:absolute;right:max(8px,env(safe-area-inset-right));top:max(6px,env(safe-area-inset-top));width:48px;height:48px;display:grid;place-items:center;filter:drop-shadow(0 1px 5px #17233891)}\n.gongga-pass .gg-back svg{width:24px;height:24px}\n.gongga-pass .gg-notice{display:flex;position:absolute;bottom:0;left:0;right:0;\n min-height:24%;padding:0 5% max(14px,env(safe-area-inset-bottom));flex-direction:column;\n justify-content:center;align-items:center;gap:6px;pointer-events:none;\n text-shadow:0 1px 4px #071725,0 0 16px #13202af2;text-wrap:balance}\n.gongga-pass .gg-choice{display:flex;justify-content:center;align-items:center;gap:24px;pointer-events:auto}\n.gongga-pass .gg-choice button{font-size:.92em;line-height:1.08;max-width:48vw;\n text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px;text-decoration-color:#ffedc8aa}\n.gongga-pass .gg-cue{font-size:.84em;color:#f6e8d1;letter-spacing:.015em}\n.gongga-pass[data-stage=finish] .gg-notice{min-height:0;gap:0;justify-content:flex-end}\n.gongga-pass[data-stage=finish] .gg-line{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n.gongga-pass[data-stage=finish] .gg-choice{\n position:relative;isolation:isolate;text-shadow:0 1px 5px #221f2c,0 1px 12px #29202b}\n.gongga-pass[data-stage=finish] .gg-choice button{text-shadow:inherit}\n.gongga-pass[data-stage=finish] .gg-choice:before{\n content:\"\";position:absolute;inset:-22px -92px -34px;pointer-events:none;z-index:-1;\n background:radial-gradient(ellipse,#151b30d9 0%,#1e2134af 32%,#28273e00 71%)}\n@media (prefers-reduced-motion:no-preference){\n .gongga-pass[data-reward=dawn] .gg-choice{animation:gg-dawn-in .7s ease-out both}\n @keyframes gg-dawn-in{from{opacity:0}to{opacity:1}}\n}\n@media (max-aspect-ratio: 5/4), (max-height:540px){\n dialog.gongga-pass{width:100vw;height:100dvh}\n .gongga-pass .gg-notice{min-height:27%;padding-bottom:max(8px,env(safe-area-inset-bottom))}\n}\n@media (max-height:445px){\n .gongga-pass .gg-notice{min-height:25%;gap:1px;padding-bottom:max(4px,env(safe-area-inset-bottom))}\n .gongga-pass .gg-back{top:0;right:max(0px,env(safe-area-inset-right))}\n .gongga-pass .gg-choice button{min-height:40px}\n}\n"}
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
const limit=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
function ease(u){u=limit(u);return u*u*(3-2*u)}
// Редкие хлопья падают всегда в одну сторону и не ускоряются от жестов.
function stormSnow(){
 const flakes=Array.from({length:104},(_,i)=>({
  u:(i*.618033989)%1,v:(i*.75487766)%1,depth:.35+(i%11)/12,seed:1.846*i
 }))
 return function(g,w,h,t){
  const count=limit(Math.floor(w*h/10200),24,flakes.length)
  g.save();g.lineCap='round';g.strokeStyle='#fffcf5'
  for(let i=0;i<count;i++){
   const {u,v,depth:z,seed:s}=flakes[i]
   const x=(u*(w+38)+4*t*z+2*Math.sin(s+t*.6)+38)%(w+38)-19
   const y=(v*(h+26)+t*(6+10*z*z))%(h+26)-13
   g.lineWidth=z*1.35;g.globalAlpha=.31+.12*Math.sin(s+t*.74)
   g.beginPath();g.moveTo(x,y);g.lineTo(x+.34*z,y+1.24*z);g.stroke()
  }
  g.restore()
 }
}

// Дыхание идёт по времени картины. Касание добавляет движение всего тела,
// но не сбрасывает фазу вдоха, моргания и колебания усов.
const bump=(t,center,r)=>ease(1-Math.abs(t-center)/r)
function light(g,x,y,w,h,alpha,color='#ffdfa1'){
 if(alpha<.005)return
 g.save();g.translate(x,y);g.scale(w,h)
 const glow=g.createRadialGradient(0,0,0,0,0,1)
 glow.addColorStop(0,color);glow.addColorStop(.4,color+'72');glow.addColorStop(1,color+'00')
 g.globalAlpha=limit(alpha);g.fillStyle=glow;g.fillRect(-1,-1,2,2)
 g.restore()
}
function wakeDragon(g,sheet,t,still,clock,pass=null){
 const wave=still?1:ease(t/.18)*ease((5.5-t)/.86)
 const inhale=pass?.inhale||0,blow=pass?.blow||0
 const sky=!!pass,quiet=still||pass?.quiet
 const breath=quiet?0:clock*1.28+.32*Math.sin(clock*.55)
 const air=Math.sin(breath)
 const idle=quiet?0:1-.73*bump(t,1.08,1.4)
 const drift=idle*Math.sin(clock*.68)
 const blink=quiet?0:Math.max(bump(clock%13.7,3.8,.22),bump(clock%13.7,10.48,.26))
 const lit=(center,width)=>still?.83:bump(t,center,width)
 const lift=(still?0:bump(t,.83,.83)+.39*bump(t,1.58,.85))+.78*inhale-.46*blow
 const bow=.14*lift-(still?0:.022*bump(t,2.13,.53))+.046*air*idle+.017*drift
 const dx=-3.3*lift+2.7*drift+1.25*idle*Math.sin(breath-.7)-4*blow
 const dy=-3.2*lift-1.6*idle*air-.8*drift
 let all=1
 function pose(x,y,a,u,v){
  g.translate(x+u,y+v);g.rotate(a);g.translate(-x,-y)
 }
 function piece(name,shine=0){
  const cell=cells[name]
  if(!cell)return
  // Восстанавливаем светлую краску поверх неба. При нулевом смещении
  // сумма лежащих рядом штрихов совпадает с исходным рисунком.
  const strength=all*(1+shine)/gain
  g.globalAlpha=limit(strength);g.drawImage(sheet,...cell)
  if(strength>1){
   g.globalAlpha=strength-1;g.drawImage(sheet,...cell)
  }
 }
 g.save()
 if(!sky){
  g.globalAlpha=1;g.drawImage(sheet,...cells.wash0)
  if(wave>0){
   g.globalAlpha=wave
   g.drawImage(sheet,...cells.wash1);g.drawImage(sheet,...cells.wash2)
  }
 }
 g.globalCompositeOperation='lighter'
 g.save();pose(653,88,bow,dx,dy)
 piece('face0',.09*lit(.62,.67))
 const jaw=-.118*lit(.91,.65)-.072*idle*Math.sin(breath-.75)-.19*blow+.08*inhale
 g.save();pose(630,108,quiet?0:jaw,0,0)
 piece('jaw0',.14*lit(.73,.65));g.restore()
 // Инерция длинных усов. Основание следует за мордой, концы отстают.
 for(const name of ['west','east','brow','mane','tuft']){
  const line=ribbons[name],west=name==='west',hair=west||name==='east'
  const [x,y]=line[0]
  for(let i=0;i<line.length;i++){
   const f=i/(line.length-1)
   const bend=still?0:bump(t-.36*f,1,.95)*Math.sin(5.5*t-f*2.35)
   g.save()
   const curl=Math.sin(breath-2.2*f+(west?.52:-.91))+.28*Math.sin(clock*2.35-f*4)
   const turn=hair?(west?1:-1)*(.18*bend+.13*idle*curl+.165*blow)*f:
    (-bow*.62+bend*.039+.035*idle*curl)*f
   pose(x,y,turn,0,0)
   piece(name+i,(hair?.55:.25)*lit(.54+f*.42,.63));g.restore()
  }
 }
 const eye=still?1:Math.max(ease((t-.05)/.33)*ease((2.44-t)/.8),inhale,blow,.22+.11*air)*(1-blink)
 g.translate(623.8,97.3);g.rotate(-.43)
 g.globalCompositeOperation='source-over'
 if(blink>0&&!sky)light(g,0,0,5.2,3.3,blink,'#675655')
 light(g,0,0,6,2.3+eye*1.7,.76*eye,'#322435')
 g.globalCompositeOperation='lighter'
 light(g,0,0,11,7,eye*.15)
 light(g,0,0,3.6,2.7*eye,eye*.91)
 light(g,0,0,1.6,1.7*eye,eye,'#fff8df')
 g.restore()
 // Крупные дуги проходят за двумя планами гор. На открытом месте
 // чешуя поднимается по нормали к спине, у края скал её ход затухает.
 for(const [name,first,last,swing] of [['neck',.87,1.84,5.8],['arch',2.46,3.46,9.5],['tail',3.56,4.85,15.2]]){
  if(name!=='neck'&&(wave===0||sky))break
  const spine=ribbons[name],end=spine.length-1
  for(let i=0;i<=end;i++){
   const f=i/end,at=first+(last-first)*f
   const [x,y]=spine[i],[x0,y0]=spine[Math.max(0,i-1)],[x1,y1]=spine[Math.min(end,i+1)]
   const length=Math.hypot(x1-x0,y1-y0)
   const free=name==='tail'?ease(f*3):Math.sin(f*Math.PI)
   const pulse=still?0:bump(t,at,.59)-.35*bump(t,at+.41,.51)
   const ripple=name==='neck'?1.9*idle*Math.sin(breath-4*f):0
   const d=free*(swing*pulse*(name==='tail'?-1:1)+ripple)
   const root=name==='neck'?ease(1-f*4):0
   g.save()
   pose(653,88,bow*root,dx*root+(y1-y0)/length*d,dy*root-(x1-x0)/length*d)
   // На дальнем витке дымка плотнее. Блик задерживается в долине.
   const shine=lit(at,name==='tail'?.83:.62)
   const gleam=still?1:ease((t-at+.35)/.48)*ease((5.38-t)/.72)
   all=name!=='neck'?wave:sky?ease((1-f)/.48):1
   piece(name+i,name==='neck'?.41*shine+.16*gleam:
    (name==='tail'?1.25:.91)*shine+.52*gleam)
   if(name!=='neck'){
    light(g,x,y,20,16,all*(shine*.061+gleam*.022),'#e7c495')
   }
   g.restore()
  }
 }
 g.restore()
}
// Снег с уступа. Каждая осыпь начинается с небольшой группы отделившихся
// комков, по мере спуска за ними остаётся тонкая пыль, которую сносит ветром.
function spindrift(){
 let seed=3187
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 const streams=[]
 for(const [x,y,at,dx,dy,r] of [
  [752,147,1.53,-35,46,6],[847,95,1.78,-42,74,9],[948,54,2.03,-48,92,9],
  [1027,61,2.35,59,65,6],[1118,120,2.74,-32,68,8],[1102,147,3.02,-52,93,13]
 ]){
  for(let i=0;i<64;i++){
   const fine=i%3!==0,z=random()
   streams.push({x:x+(random()-.5)*r*2,y:y+random()*5,at:at+random()*.31,
    life:(fine?1.33:.86)*(.8+random()*.44),r:fine?r*(.46+z*1.14):.46+z*.87,
    dx:dx*(.55+.48*random()),dy:dy*(.7+random()*.46),wind:random()*24-5,fine})
  }
 }
 const mist=document.createElement('canvas')
 mist.width=mist.height=64
 const m=mist.getContext('2d')
 for(let i=0;i<64;i++){
  const a=random()*Math.PI*2,r=23*Math.sqrt(random()),s=3+8*random()
  light(m,32+r*Math.cos(a),32+r*Math.sin(a),s,s*.81,.18,'#e1bf90')
 }
 return (g,t)=>{
  if(t<1.53||t>5.3)return
  g.save();g.fillStyle='#f0d7aa'
  for(const p of streams){
   const f=(t-p.at)/p.life
   if(f<=0||f>=1)continue
   const fall=f*(.15+.85*f),x=p.x+p.dx*fall+p.wind*f,y=p.y+p.dy*fall
   const a=ease(f*9)*ease((1-f)*2.1)
   if(p.fine){
    const s=p.r*(.48+1.9*f)
    g.globalAlpha=.28*a
    g.drawImage(mist,x-s,y-.83*s,2*s,s*1.66)
   }else{
    g.globalAlpha=.71*a
    g.beginPath();g.ellipse(x,y,p.r,p.r*(1+f),-.42,0,Math.PI*2);g.fill()
   }
  }
  g.restore()
 }
}

// Тропа на двух участках свитка. На стыке отмечена высота кромки под стопой.
const rim=[
 ...[[0,490],[52,478],[116,454],[155,448],[205,438],[253,435],[308,424],[371,402],
 [408,386],[450,390],[488,402],[540,392],[596,387],[650,380],[709,371],[768,360],
 [815,354],[863,345],[925,330],[969,329],[1034,340],[1086,348],[1140,374],[1190,383],
 [1250,400],[1315,409],[1371,420],[1430,431],[1490,427],[1550,414],[1595,411],
 [1640,418],[1690,424],[1740,445],[1789,462],[1850,481],[1910,484],[1970,494],
 [2010,500]].map(([x,y])=>[x*887/724,y*887/724]),
 [2470,610],[2500,611],[2530,607],[2560,600],[2590,601],[2620,599],[2650,598],
 ...[[180,593],[226,584],[277,573],[325,576],[385,556],
 [430,553],[466,537],[510,532],[570,542],[619,542],[692,557],[750,560],[824,555],
 [895,542],[960,520],[1028,517],[1102,501],[1178,480],[1252,479],[1310,466],[1355,477],
 [1392,471],[1440,468],[1478,465],[1539,450],[1599,444],[1664,439],[1774,426]].map(([x,y])=>[x+2500,y])
]
function snowLine(x){
 for(let i=1;i<rim.length;i++){
  const [u,v]=rim[i-1],[a,b]=rim[i]
  if(x<=a)return v+(b-v)*(x-u)/(a-u)
 }
 return rim.at(-1)[1]
}
function silkCord(g,a,b,sag,width,taut){
 g.save();g.lineCap='round'
 const mid=(a.x+b.x)*.5,depth=(a.y+b.y)*.5+sag*2
 const path=new Path2D()
 path.moveTo(a.x,a.y);path.quadraticCurveTo(mid,depth,b.x,b.y)
 g.lineWidth=width*1.6;g.strokeStyle='rgba(47,20,20,.61)';g.stroke(path)
 g.lineWidth=width;g.strokeStyle=taut?'#cf3922':'#9d281b';g.stroke(path)
 if(width>2){
  g.translate(0,-width*.26);g.lineWidth=.25*width
  g.strokeStyle='#ffae66';g.setLineDash([width*.72,width*.57]);g.stroke(path)
 }
 g.restore()
}
// Обе точки верёвки следуют за поясами. Во время срыва одна из них
// уходит вниз по дуге, напарник приседает и принимает на себя рывок.
function ropePair(g,sheet,t,lead,last,size,distance,brace,moving,stream){
 const k=size/108
 const points=[lead,last].map((p,n)=>{
  const march=distance/(.93*size)+n*.38
  const rest=Math.sin(t*2.7+n*1.8)
  const fall=p.fall>.015,crouch=!fall&&brace>.48
  const walking=moving&&!fall&&!crouch
  const step=fall?6:crouch?4:walking?Math.floor(march*4)%4:5
  const swing=walking?Math.sin(march*4*Math.PI):rest
  const y=p.y+(walking?1.6*swing*k:0)
  const turn=(p.turn||0)+(walking?.014:.023)*rest+(walking&&p.duck?.135*p.duck:0)
  const hip=(fall?90:crouch?39:57)*k
  return {x:p.x+hip*Math.sin(turn)+(fall?(n?34:-34)*k:0),y:y-hip*Math.cos(turn),ground:y,turn,step,p}
 })
 const [a,b]=points
 const fall=lead.fall||last.fall||0
 for(const {p} of points){
  if(p.fall)continue
  g.save();g.translate(p.x,p.y);g.scale(k,k)
  light(g,-4,0,38,5.8,.43,'#473c37');g.restore()
 }
 const slack=.175+.023*Math.sin(t*2.2)+(moving?.035*Math.sin(distance/21):0)
 silkCord(g,a,b,size*slack*(1-brace*.9)*(1-fall),Math.max(1.42,size*.037),brace>.55)
 for(const [i,{p,turn,step,ground}] of points.entries()){
  g.save();g.translate(p.x,ground);g.rotate(turn);g.scale(k,k)
  g.translate(-62,-103)
  if(p.duck&&step<4){g.translate(0,13*p.duck);g.scale(1,1-.126*p.duck)}
  if(step>=4)g.scale(1,1+.014*Math.sin(2.4*t+i))
  else if(p.slope)g.rotate(p.slope*.59)
  if(step===4){
   g.save();g.translate(71,40-i)
   // При перемене ветра свободный конец на мгновение ложится за плечо.
   const face=ease((stream-.09)/.78)
   g.rotate(Math.PI-.17-face*2.83)
   flyingSilk(g,sheet,t+i*.17,49+14*Math.abs(stream),15,Math.abs(stream))
   g.restore()
  }
  g.drawImage(sheet,...cells['walker'+i+'_'+step])
  g.restore()
 }
}
function ropeJourney(){
 const first=337,end=4300
 let stage,front,round,age,t,grip,fall,jerk,anchor,holdFor,safe,wind,breath,held
 let series,burst,bear,crack,runFrom,broken,miss,look,stream,turn=0
 const shelters=[null,1300,null,3093,3970]
 const radius=[0,39,0,31,26]
 const position=()=>Math.abs(front-shelters[round])<=radius[round]?'near':front<shelters[round]?'before':'past'
 // Кромка встречной метели опускается к тропе. Игра и рисунок берут высоту
 // из одной функции. Ноль означает удар по связке на уровне плеч.
 const snowGap=()=>340*(1-age/series[round].dash)
 function enter(next){
  stage=next;age=0
  if(next==='slip'){jerk=fall=0;breath=0}
  if(next==='rescue')jerk=fall
  if(next==='slide'){anchor=front;jerk=fall;held=false;breath=0}
  if(next==='rush'){runFrom=front;crack=front-218-112}
  if(next==='finish'){front=end;fall=wind=breath=bear=0;held=false}
 }
 function reset(){
  // Сосна, плечо горы, ледяная арка, вторая седловина и камень у флажков.
  // Встречи привязаны к местности. Между попытками меняется ритм ветра.
  turn++
  const wave=n=>.5+.5*Math.sin(turn*4.3+n*5.7)
  series=[
   {x:610,cue:1.75,wind:[1.36]},
   {x:1096+24*wave(1),cue:1.08+.26*wave(2),wind:[1.13,1.18,1.21],gaps:[0,.65],dash:2.22},
   {x:1900+47*wave(3),cue:.94,wind:[1.06,.87,1.6],gaps:[.57+.32*wave(4),.47],run:475},
   {x:2884+34*wave(5),cue:.83+.22*wave(6),wind:[1.1,.94,1.17,1.59],
    gaps:wave(4)>.5?[.46,0,.62]:[0,.61,.41],dash:1.94,run:545},
   {x:3764+29*wave(7),cue:.78+.28*wave(8),wind:turn%2?[.89,1.13,.91,1.34]:[1.13,.85,1.06,.91,1.3],
    gaps:turn%2?[.97,0,.43]:[.45,0,1.12,.41],dash:1.79}
  ]
  front=safe=first
  t=grip=holdFor=wind=round=burst=breath=fall=bear=0
  look=stream=0;miss='';held=broken=false;crack=null;enter('walk')
 }
 function hold(on){
  if(stage==='finish'||stage==='slide')return
  held=on
  if(on&&stage==='slip')enter('rescue')
  else if(!on&&stage==='rescue')enter('slide')
 }
 function cross(){
  round++;burst=0;safe=front;wind=breath=0;enter('walk')
 }
 function afterGust(){
  const route=series[round]
  wind=breath=fall=0
  if(burst+1<route.wind.length)enter(route.gaps[burst++]===0?'dash':'lull')
  else if(route.run)enter('rush')
  else cross()
 }
 function tick(dt){
  t+=dt;age+=dt
  grip=limit(grip+(held?1:-1)*dt*7)
  holdFor=held?holdFor+dt:0
  const route=series[round],duration=route?.wind[burst]
  // На узком экране заранее показываем камень, а перед сколом — склон за спиной.
  const forward=shelters[round]&&stage!=='rush'
  look=limit(look+dt*(forward?.77:-.50))
  const against=burst>0&&route?.gaps[burst-1]===0
  const flow=stage==='dash'?1:against?-wind:wind
  stream+=(flow-stream)*(1-Math.exp(-dt*11))
  const last=route?.run&&burst===route.wind.length-1
  // Облик меняется ещё в завесе последнего выдоха. После удара лапы
  // медведь задерживается в небе, в том числе при неудачном побеге.
  const appear=stage==='rush'&&front-runFrom<route.run-100||last&&(
   stage==='gust'&&age>duration-1.08||stage==='rescue'&&age>.22||stage==='slip'&&bear>0)
  bear=limit(bear+dt*(appear?.73:-.64))
  if(stage==='walk'){
   if(!held)front+=dt*127
   if(front>=end)enter('finish')
   else if(route&&front>=route.x)enter('inhale')
   if(bear===0)crack=null
  }else if(stage==='inhale'){
   if(!held)front+=dt*(round===4?52:78)
   breath=ease(age/route.cue)
   if(age>=route.cue)enter('gust')
  }else if(stage==='gust'){
   breath=1-ease(age/.23)
   wind=ease(age/.23)*ease((duration-age)/.36)
   if(age>.13&&age<duration-.22&&!held)enter('slip')
   else if(age>=duration)afterGust()
  }else if(stage==='lull'){
   // В ложном затишье снег снизу уже тянется обратно к морде.
   const gap=route.gaps[burst-1]
   if(!held)front+=dt*42
   breath=ease(age/gap)
   if(age>=gap)enter('gust')
  }else if(stage==='dash'){
   // Первый упирается под скалой и страхует второго. Метель идёт
   // одинаково долго, даже если путники заранее нашли укрытие.
   if(!held)front+=dt*151
   if(snowGap()<=0){
    const at=position()
    if(at==='near'&&held)enter('gust')
    else {miss=at==='past'?'past':at==='near'?'loose':'early';enter('slide')}
   }
  }else if(stage==='slip'){
   wind=1
   const deadline=round===0?1.06:round<3?.76:.59
   fall=1-Math.cos(limit(age/deadline)*Math.PI*.5)
   if(age>=deadline)enter('slide')
  }else if(stage==='rescue'){
   wind=ease((1.37-age)/1.09)
   fall=(jerk+.27*(1-jerk)*ease(age/.26))*ease((1.25-age)/.84)
   if(age>=1.35)afterGust()
  }else if(stage==='rush'){
   if(!held)front+=dt*175
   // Карниз откалывается за вторым путником.
   crack=runFrom-218-112+Math.max(0,age-.24)*(round===2?154:172)
   if(crack>=front-218){broken=true;enter('slide')}
   else if(front-runFrom>=route.run)cross()
  }else if(stage==='slide'){
   wind=ease(age/.16)*ease((1.92-age)/.82)
   front=anchor+(safe-anchor)*ease((age-.19)/1.28)
   fall=(jerk+(1-jerk)*ease(age/.34))*ease((1.23-age)/.8)
   if(age>=1.98){
    wind=fall=burst=0;miss='';held=broken=false;crack=null;enter('walk')
   }
  }
 }
 // При сокращённом движении каждому выдоху и каждому сколу соответствует
 // один выбор без таймера. Ошибка возвращает только к последнему уступу.
 function advance(step){
  if(stage==='finish')return
  const route=series[round]
  if(stage==='walk'){
   if(!step)return 'safe'
   if(!route){enter('finish');return}
   front=route.x;look=shelters[round]?1:0;breath=1;enter('inhale')
  }else if(stage==='dash'&&step){
   front=shelters[round];enter('anchor')
  }else if((stage==='inhale'||stage==='anchor')&&!step){
   afterGust()
   if(stage==='lull'){breath=1;enter('inhale')}
   else if(stage==='rush')bear=1
  }else if(stage==='rush'&&step){
   front+=route.run;bear=0;crack=null;cross()
  }else{
   const msg=stage==='rush'?'ice':stage==='dash'||stage==='anchor'?'miss':'lost'
   front=safe;breath=bear=burst=0;crack=null;enter('walk');return msg
  }
 }
 function state(){
  const progress=limit((front-first)/(end-first))
  // Первый сбавляет шаг у тура, второй догоняет его. Вместе они уходят
  // по ту сторону гребня. На последнем кадре остаётся ветер во флажках.
  const away=stage==='finish'?Math.min(260,age*114):0
  const near=limit((front-4140)/160)
  const lead=front-88*near+away,last=front-218+32*near+away
  const onSnow=x=>({x,y:snowLine(x),slope:Math.atan((snowLine(x+19)-snowLine(x-19))/38)})
  const a=onSnow(lead),b=onSnow(last)
  const ahead=!broken&&(round===1||round===3&&burst===0)
  if(fall){
   const who=ahead?a:b,dir=who===a?-1:1,dy=fall*165
   who.x+=dir*(218-Math.sqrt(Math.max(0,218**2-dy**2)))
   who.y+=dy;who.turn=dir*.18*fall;who.fall=fall
  }
  const reverse=burst>0&&series[round]?.gaps[burst-1]===0
  const anchor=stage==='dash'||stage==='anchor'?position():''
  const cover=shelters[round]?ease((radius[round]+17-Math.abs(front-shelters[round]))/20):0
  a.duck=cover
  const snow=stage==='dash'?snowGap():reverse&&['gust','slide'].includes(stage)&&age<.54?-age*318:null
  return {shelters,anchor,miss,reverse,stream,look:ease(look),snow,cover,
   stage,t,age,progress,a,b,round,burst,grip,held,holdFor,wind,breath,fall,ahead,front,
   bear:ease(bear),crack,broken,impact:stage==='rush'?ease(age/.26)*ease((1.2-age)/.85):0,
   moving:!held&&['walk','inhale','lull','dash','rush','finish'].includes(stage),distance:front-first+away}
 }
 reset()
 return {reset,state,tick,hold,advance}
}

// Все участки спины и головы остаются на своих склонах. Сначала
// из-за вершины выступает спина. По чешуе бежит отсвет, внизу тает туман.
function mountainSpirit(g,img,t,still){
 const flow=still?6.8:t,age=still?0:t-6.8
 const air=still?0:Math.sin(age*1.41)
 const rise=ease((flow-4.1)/2.34)
 const lift=(1-rise)*6.8+air*1.08
 const turn=air*.011-.042*(1-rise)
 const eye=still?1:ease((flow-5.77)/.63)*(1-bump((flow-5.9)%10.86,6.54,.18))
 const breath=still?.8:.83+.09*Math.sin(age*.69)
 const pulse=(flow-2.85)%13.8
 const points=ribbons.sunrise
 function hinge(x,y,angle){g.translate(x,y);g.rotate(angle);g.translate(-x,-y)}
 function head(){g.translate(0,lift);hinge(841,393,turn)}
 function stroke(name,i,alpha){
  const cell=cells['sky'+name+i]
  if(!cell||alpha<.004)return
  g.globalAlpha=limit(alpha);g.drawImage(img,...cell)
 }
 g.save()
 g.globalCompositeOperation='lighter'
 for(const [name,delay,len,rest] of [
  ['far',.31,.53,.73],['high',.85,.94,.79],['shoulder',1.72,.7,.88],
  ['neck',2.24,1.14,.91],['quills',2.47,.72,.92]]){
  const line=points[name]
  for(let n=0;n<line.length;n++){
   const f=n/(line.length-1)
   const phase=delay+len*(name==='far'?f:1-f)
   const wave=bump(pulse,phase,.78)
   const lit=ease((flow-1.97-phase)/1.82)
   const alpha=(rest+wave*.18+.05*air)*(.18+.82*lit)
   const [x,y]=line[n]
   g.save()
   if(name==='neck'||name==='quills'){
    const base=1-ease(f/(name==='neck'?.54:.91))
    g.translate(0,base*(lift+turn*(x-841))-.84*wave)
   }else if(!still)g.translate(0,-.69*wave)
   stroke(name,n,alpha)
   g.restore()
  }
 }
 const show=ease((flow-4.24)/1.79)
 g.save();head()
 stroke('face',0,.12+.88*show)
 g.save();hinge(832,415,-.071*air-.056*(1-rise))
 stroke('jaw',0,show*.99)
 g.restore()
 for(const name of ['west','east','brow','horn','beard','mane']){
  const line=points[name],hair=name==='west'||name==='east'
  const [a,b]=line[0]
  for(let n=0;n<line.length;n++){
   const f=n/(line.length-1)
   const bend=still?0:Math.sin(1.95*age-2.3*f)+.32*Math.sin(2.98*age-3.5*f)
   const ang=(hair?.043:name==='horn'?.005:.018)*bend*(name==='west'?-1:1)*f
   g.save();hinge(a,b,ang)
   stroke(name,n,show*(hair?1:.94))
   g.restore()
  }
 }
 g.globalCompositeOperation='source-over'
 light(g,828.3,400.8,6.3,3.8,show*(1-eye)*.93,'#564e51')
 g.globalCompositeOperation='screen'
 light(g,828.3,400.8,16,8,eye*(.12+.55*bump(flow,6.48,.61)),'#ecf6ff')
 light(g,828.3,400.8,3.8,2.4,eye*breath,'#f3fcff')
 g.restore()
 g.restore()
}

// За гребнем. Последние два участка пути дают время на загрузку живописи.
// В пошаговой версии при загрузке нужен свой вызов отрисовки.
function mountReward(redraw){
 const art=new Image(),dragon=new Image(),clouds=new Image()
 let started=false,loaded=0,failed=false
 function load(){
  if(started)return
  started=true
  for(const [img,src] of [[art,'gongga-dawn.webp?v=2'],[dragon,'gongga-flight.webp?v=3']]){
   img.onload=()=>{if(++loaded===2)redraw()}
   img.onerror=()=>{failed=true;redraw()}
   img.src='Арт/слои/'+src
  }
  clouds.src='Арт/слои/tagong-mist.webp'
 }
 return {load,get ready(){return loaded===2},get failed(){return failed},
  paint:(g,w,h,t,still)=>passSunrise(g,w,h,t,still,art,dragon,clouds),
  dispose(){art.onload=dragon.onload=art.onerror=dragon.onerror=null}}
}

function passSunrise(g,w,h,t,still,art,dragon,clouds){
 const reveal=ease((t-1.08)/1.72),open=ease((t-1.62)/3.3)
 const wide=w/h,portrait=ease((1.89-wide)/1.05)
 const k=Math.max(w/1774,h/887)*(1+.132*(1-ease((t-.85)/7.6)))
 const center=887-portrait*(26+66*(1-ease((t-2.26)/4.52)))
 const left=limit(w*.5-center*k,w-1774*k,0)
 const top=(h-887*k)*(.48-.27*ease((wide-2)/.75))
 const sunX=left+670*k,sunY=top+265*k
 const shine=ease((t-2.55)/1.72)
 g.save()
 if(reveal){
  g.globalAlpha=reveal
  g.drawImage(art,left,top,k*1774,k*887)
  g.save();g.translate(left,top);g.scale(k,k)
  // Холодная тень отступает вниз, от макушки горы к долине.
  if(t<6.45){
   const y=-140+1340*ease((t-1.85)/4.6)
   const night=g.createLinearGradient(0,y-248,0,y+186)
   night.addColorStop(0,'#1d284600');night.addColorStop(1,'#172241ba')
   g.fillStyle=night;g.fillRect(0,0,1774,887)
  }
  if(t>2.8)mountainSpirit(g,dragon,t,still)
  g.globalCompositeOperation='screen'
  // Первые лучи скользят по западной грани, затем по соседним вершинам.
  const gleam=(a,b,u,v,t0,d,rx,ry)=>{
   const p=limit((t-t0)/d)
   light(g,a+(u-a)*p,b+(v-b)*p,rx,ry,reveal*Math.sin(Math.PI*p)*.68,'#ffb441')
  }
  gleam(932,121,656,281,2.38,1.98,112,48)
  gleam(813,237,192,333,3.54,2.04,169,61)
  gleam(936,219,1529,396,3.32,2.44,208,85)
  const flare=bump(t,3.78,1.42)
  light(g,670,265,280,195,shine*(.22+.42*flare+.042*Math.sin(t*1.35)),'#ff7e2a')
  light(g,670,265,164,11,.48*flare,'#ffe497')
  light(g,670,265,50,45,shine*(.44+.25*flare),'#ffdf89')
  // Отблеск идёт по петлям нарисованной реки между облаками.
  const river=[[689,645],[739,655],[810,664],[751,682],[817,699],[749,716],
   [726,726],[778,739],[845,752],[887,758]]
  for(let i=0;i<river.length;i++){
   const [x,y]=river[i],q=t-6.02-i*.177
   const pulse=limit(.88*bump(q,.41,.62)+.25*ease(q)*(.68+.32*Math.sin(q*2.7)))
   light(g,x,y,56,17,pulse,'#ffd978')
   light(g,x,y,23,3,pulse,'#fff2ad')
  }
  g.restore()
 }
 // Путники входят в седловину. Солнце пробивается между облаками,
 // дальний слой над долиной отстаёт от переднего.
 const fog=ease((t-.48)/1.38)*(1-open)
 if(fog){
  const air=g.createLinearGradient(0,0,0,h)
  air.addColorStop(0,'#677085');air.addColorStop(.38,'#f8deb4')
  air.addColorStop(.72,'#e1d3c5');air.addColorStop(1,'#737280')
  g.globalAlpha=fog*.79;g.fillStyle=air;g.fillRect(0,0,w,h)
  light(g,sunX,sunY,w*.63,h*.61,fog*.78,'#fff1c6')
 }
 const ink=clouds.naturalWidth||(!('naturalWidth' in clouds)&&clouds.width)
 function bank(x,y,width,right,a){
  if(!ink||a<.006)return
  const cy=right?.35:.052,ch=right?.20:.283
  g.globalAlpha=a
  g.drawImage(clouds,0,cy*ink,ink,ch*ink,x,y-ch*width*.5,width,ch*width)
 }
 if(fog){
  const u=Math.max(w,h*1.62),move=ease((t-.64)/3.76)
  bank(sunX-u*(.56+.64*move),h*(.41-.34*move),u*1.07,false,.65*fog)
  bank(sunX+u*(-.96+.91*move),h*(.29+.22*move),u*1.36,true,.85*fog)
  bank(sunX-u*(1.12+move),h*(.63+.29*move),u*2.08,false,.88*fog)
  light(g,sunX,sunY,w*.43,h*.37,fog*.79,'#ffebc4')
 }
 if(reveal){
  const drift=Math.sin(t*.27),breath=Math.sin(t*.69)
  const span=Math.max(w,h*.95)
  bank(-span*(.21+.034*drift),h*(.54+.014*breath),span*.69,false,.26*open)
  // К моменту открытия глаза дальняя кромка тумана спускается под подбородок.
  const part=ease((t-4.13)/2.47)
  bank(left+(428-82*part+15*drift)*k,top+(392+60*part+6*breath)*k,514*k,
   true,open*(.62-.49*part))
  bank(left+(652+104*part+12*drift)*k,top+(424+57*part-3*breath)*k,412*k,
   false,open*(.5-.33*part))
  const banks=.34*open+.42*bump(t,4.28,1.63)
  bank(-span*(.3+.021*drift),h*(.64+.008*breath),span*.63,false,banks)
  bank(w-span*(.38+.015*breath),h*(.51+.013*drift),span*.62,true,.33*open)
 }
 g.restore()
}

// Камера следует за связкой, дух проступает поверх дальней гряды.
function gonggaPass(sheet,reduce,repaint,onCrossing){
 const dialog=document.createElement('dialog')
 dialog.className='gongga-pass'
 dialog.setAttribute('aria-label','Переход по снежному гребню')
 dialog.setAttribute('aria-describedby','gonggaLine gonggaCue')
 dialog.innerHTML='<style>'+passStyle+'</style>'+
  '<canvas class="gg-view" aria-hidden="true"></canvas>'+
  '<canvas class="gg-cloud" width="360" height="250" aria-hidden="true"></canvas>'+
  '<button class="gg-storm" type="button" data-action="hold" aria-label="Натянуть верёвку. Удерживайте, чтобы остановиться" aria-pressed="false"></button>'+
  '<div class="gg-notice"><div id="gonggaLine" class="gg-line" role="status"></div><div id="gonggaCue" class="gg-cue"></div>'+
  '<div class="gg-choice"><button type="button" data-action="step">Идти</button><button type="button" data-action="brace">Удержать верёвку</button>'+
  '<button type="button" data-action="again">Ещё раз</button><button type="button" data-action="home">К панораме</button></div></div>'+
  '<button class="gg-back" data-action="close" type="button" aria-label="Вернуться к панораме"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 4L5 2L22 20L20 22L2 4M20 2L22 4L4 22L2 20Z"/></svg></button>'
 document.body.append(dialog)
 const el=q=>dialog.querySelector(q),btn=name=>el('[data-action='+name+']')
 const hold=btn('hold'),line=el('.gg-line'),cue=el('.gg-cue'),choice=el('.gg-choice')
 const view=el('.gg-view'),g=view.getContext('2d',{alpha:false})
 const cloud=el('.gg-cloud'),sky=cloud.getContext('2d')
 const game=ropeJourney(),ridge=new Image()
 const flakes=stormSnow(),weather=passSquall(),wall=snowWall(),prize=mountReward(paint)
 let rewardStart=null,timeout=null
 let w,h,dpr,ready=false,prev=null,pointer=null,keyboard=false,help='',mode=false
 const touch=matchMedia('(pointer:coarse)')
 let introduced=false,called=false,call=false
 function resize(){
  w=dialog.clientWidth;h=dialog.clientHeight
  if(!w||!h)return
  dpr=Math.min(devicePixelRatio||1,2,1880/w)
  view.width=Math.round(w*dpr);view.height=Math.round(h*dpr)
 }
 const observer=new ResizeObserver(()=>{if(dialog.open){resize();paint()}})
 observer.observe(dialog)
 function report(s){
  const done=s.stage==='finish',manual=mode&&!done
  if(s.round>=3)prize.load()
  const was=dialog.dataset.stage
  if(was!==s.stage){
   dialog.dataset.stage=s.stage
   call=!mode&&!called&&s.stage==='dash'
   if(call)called=true
  }
  const beast=s.bear>.5||s.stage==='rush'?'bear':'dragon'
  if(dialog.dataset.beast!==beast)dialog.dataset.beast=beast
  if(dialog.dataset.round!==String(s.round))dialog.dataset.round=String(s.round)
  if(dialog.dataset.anchor!==s.anchor)dialog.dataset.anchor=s.anchor
  const progress=String(Math.round(s.progress*1000))
  if(dialog.dataset.progress!==progress)dialog.dataset.progress=progress
  const held=s.held?'yes':'no'
  if(dialog.dataset.held!==held){
   dialog.dataset.held=held;hold.setAttribute('aria-pressed',String(s.held))
  }
  if(done&&was!=='finish'){
   onCrossing()
   dialog.dataset.reward='loading'
   timeout=setTimeout(()=>{
    if(dialog.dataset.reward==='loading'){dialog.dataset.reward='fallback';paint()}
   },7000)
  }
  if(done&&dialog.dataset.reward==='loading'&&(prize.ready||prize.failed)){
   clearTimeout(timeout)
   dialog.dataset.reward=prize.ready?'dawn':'fallback'
   if(prize.ready)rewardStart=s.age
  }
  const ending=rewardStart!==null?(mode?6.8:s.age-rewardStart):null
  const controls=done&&(dialog.dataset.reward==='fallback'||ending!==null&&(mode||ending>=7.5))
  const focus=controls&&choice.hidden
  hold.hidden=manual||done;choice.hidden=!(manual||controls)
  btn('step').hidden=btn('brace').hidden=!manual
  btn('again').hidden=btn('home').hidden=!done
  let text='',hint=''
  if(!manual&&s.stage==='gust')introduced=true
  if(done)text=ending===null?'Оба добрались до перевала.':'Оба добрались до перевала. В лучах рассвета видно, как белый дракон обвил гору. Из облаков выглядывает его голова.'
  else if(manual){
   text=help||({
    inhale:s.burst?'Снег снова тянется к пасти.':'Дракон втягивает воздух.',
    dash:'К скале приближается стена снега.',
    anchor:'Первый под скалой. Ветер разворачивается.',
    rush:'Под лапой медведя треснул снег.',
    walk:'На гребне тихо. За скалой видны флажки.'
   })[s.stage]
  }else if(call&&s.stage==='dash')text='— Под скалу! Там переждём.'
  else if(s.stage==='slide'){
   text=s.miss==='past'?'Ветер подхватил путников за скалой.':s.miss==='early'?'Метель настигла путников на открытом склоне.':
    s.miss==='loose'?'Верёвка провисла в момент удара.':
    s.broken?'Карниз обрушился под ногами.':'Обоих снесло вниз по склону.'
  }else if(s.stage==='slip')text=s.ahead?'Первый сорвался!':'Второй сорвался!'
  else if(!introduced&&s.round===0&&(s.stage==='walk'||s.stage==='inhale')){
   hint=touch.matches?'Удерживайте палец на экране, чтобы натянуть верёвку':
    'Удерживайте кнопку мыши или пробел, чтобы натянуть верёвку'
  }
  if(line.textContent!==text)line.textContent=text
  if(cue.textContent!==hint){cue.textContent=hint;cue.hidden=!hint}
  if(focus)btn('again').focus({preventScroll:true})
  return ending
 }
 const fur=document.createElement('canvas')
 fur.width=360;fur.height=250
 const white=fur.getContext('2d')
 function spirit(s,x,y,scale,fade){
  const width=240*scale,height=250/1.5*scale
  const style=cloud.style
  if(Math.abs(parseFloat(style.width)-width)>.01||!style.width||Math.abs(parseFloat(style.top)-(y-105*scale))>.01){
   style.width=width+'px';style.height=height+'px'
   style.left=(x-(240-54)*scale)+'px';style.top=(y-105*scale)+'px'
  }
  sky.setTransform(1,0,0,1,0,0)
  sky.fillStyle='#000';sky.fillRect(0,0,360,250)
  if(s.bear<1){
   sky.save()
   sky.scale(1.5,1.5);sky.translate(-540,-8)
   wakeDragon(sky,sheet,-10,false,s.t,{inhale:s.breath,blow:s.wind,quiet:mode})
   sky.restore()
  }
  if(s.bear>0){
   // Один и тот же мягкий край стирает усы и проявляет шерсть. Выдох
   // сначала скрывает морду, затем за ней растворяется длинная шея.
   const v=s.bear,lift=mode?0:1.55*Math.sin(s.t*1.72)+2.4*s.impact
   white.clearRect(0,0,360,250)
   white.save();white.translate(0,lift);white.globalCompositeOperation='lighter'
   white.drawImage(sheet,...cells.bear)
   const eye=mode?.5:.23+.11*Math.sin(s.t*2)+.55*s.impact
   light(white,87.8,137.6,6,3,eye*.61)
   light(white,87.8,137.6,2,1.35,eye,'#fff9ec')
   white.translate(183,113)
   white.rotate(-.085*s.impact+(mode?0:.012*Math.cos(s.t*2.7)))
   white.translate(-183,-113)
   white.drawImage(sheet,...cells.bearPaw)
   white.restore()
   if(v<1){
    const edge=-128+v*604
    const ink=sky.createLinearGradient(edge-114,107,edge+114,159)
    ink.addColorStop(0,'#000');ink.addColorStop(1,'#0000')
    sky.fillStyle=ink;sky.fillRect(0,0,360,250)
    white.save();white.globalCompositeOperation='destination-in'
    white.fillStyle=ink;white.fillRect(0,0,360,250);white.restore()
   }
   sky.save();sky.globalCompositeOperation='lighter'
   sky.drawImage(fur,0,0)
   if(v<1){
    const sweep=4*v*(1-v)
    for(let i=0;i<6;i++)light(sky,80+v*130+35*Math.cos(i*3),130+32*Math.sin(i*2+s.t),
     116,33+i*3,.036*sweep,'#dee6ed')
   }
   sky.restore()
  }
  style.opacity=String(.88+.12*s.breath-.64*fade)
 }
 function paint(){
  if(!ready||!dialog.open||!w||!h)return
  const s=game.state()
  const ending=report(s)
  g.setTransform(dpr,0,0,dpr,0,0)
  if(ending!==null&&ending>=2.8){
   cloud.hidden=true
   prize.paint(g,w,h,ending,mode)
   return
  }
  const k=Math.max(w/1774,Math.min(w/644,h/812))
  // В портретном кадре оставляем место за последним путником. Начало
  // трещины и падающий с карниза снег должны оставаться в поле зрения.
  const center=.46+(.119-.279*s.look)*ease((954-w/k)/310)
  const offset=limit((s.front-109)*k-w*center,0,Math.max(0,4274*k-w))
  const top=(h-887*k)*.48,bottom=top+887*k
  const sz=limit(94/k,90,111)*(1-.105*ease((s.progress-.87)/.13))
  const dawn=s.stage==='finish'?(mode?1:ease(s.age/2.5)):0
  g.fillStyle='#36404a';g.fillRect(0,0,w,h)
  if(top>0){
   g.save();g.translate(-offset,top+1);g.scale(1,-1)
   g.drawImage(ridge,0,0,4274,170,0,0,4274*k,top+2);g.restore()
  }
  if(bottom<h){
   g.save();g.translate(-offset,bottom-1);g.scale(1,-1)
   g.drawImage(ridge,0,743,4274,144,0,-h+bottom-2,4274*k,h-bottom+2);g.restore()
  }
  g.drawImage(ridge,-offset,top,k*4274,k*887)
  // Ветер подхватывает дальний конец шнура у каменной пирамиды.
  if(!mode&&offset+w>4108*k){
   g.save();g.translate(-offset,top);g.scale(k,k)
   for(let i=0;i<148;i+=2){
    const f=i/148
    const dy=f*(5*Math.sin(2.85*s.t-f*5)+3.6*f*Math.sin(5.1*s.t-f*8)
     +s.wind*(10*Math.sin(11*s.t-f*6)-4)-s.breath*5)
    g.drawImage(ridge,4108+i,312,2,63,4108+i,312+dy,2.4,63)
   }
   g.restore()
  }
  g.save();g.translate(-offset,top);g.scale(k,k)
  if(!mode&&s.snow!==null)wall(g,s,offset/k,w/k)
  for(const [index,mark] of s.shelters.entries()){
   if(mark&&mark*k>offset-205*k&&mark*k<offset+w+140*k)shelter(g,sheet,s,index,mark,mode)
  }
  g.restore()
  if(dawn||s.wind){
   g.fillStyle=dawn?'rgba(246,180,89,'+dawn*.14+')':'rgba(24,46,71,'+s.wind*.24+')'
   g.fillRect(0,0,w,h)
   if(dawn){
    g.save();g.globalCompositeOperation='screen'
    light(g,w*.88,h*.24,w*.65,h*.82,dawn*.56,'#ffb84e');g.restore()
   }
  }
  const zoom=Math.min(h/360,w/506)
  const mouthX=Math.min(w*.41,zoom*244),mouthY=h*(h>w?.225:.264)
  spirit(s,mouthX,mouthY,zoom,dawn)
  g.save();g.translate(-offset,top);g.scale(k,k)
  // Следы остаются ровно на пройденной части тропы.
  const stride=sz*.43
  for(let i=118+Math.max(0,Math.floor((s.b.x-528)/stride))*stride;i<s.b.x-24;i+=stride){
   const f=limit((s.b.x-i)/410)
   light(g,i,snowLine(i),sz*.116,sz*.044,.52*(1-f),'#544a49')
  }
  if(s.crack!==null)breakEdge(g,s,mode)
  const brace=Math.max(s.grip,s.stage==='rescue'||s.stage==='slip'||s.stage==='slide'?1:0)
  if(s.stage==='slide')g.globalAlpha=1-ease(s.age/.4)*ease((1.67-s.age)/.4)
  if(s.b.x<4330&&!(mode&&s.stage==='finish'))
   ropePair(g,sheet,s.t,s.a,s.b,sz,s.distance,brace,s.moving&&!mode,s.stream)
  g.restore()
  if(s.stage==='dash'&&!mode)driftToRocks(g,s,k,offset,top)
  if(!mode&&dawn<1)flakes(g,w,h,s.t)
  weather(g,w,h,mouthX,mouthY,s,mode)
  const depth=g.createLinearGradient(0,.60*h,0,h)
  depth.addColorStop(0,'#0c182200');depth.addColorStop(.64,'#111d2eb8');depth.addColorStop(1,'#0c1726ef')
  g.fillStyle=depth;g.fillRect(0,h*.60,w,h*.4)
  if(ending!==null){
   cloud.style.opacity=String(.88*(1-ease(ending/1.76)))
   prize.paint(g,w,h,ending,mode)
  }
 }
 function setFocus(){
  if(dialog.open)btn(mode?'step':'hold').focus({preventScroll:true})
 }
 function reset(){
  clearTimeout(timeout);delete dialog.dataset.reward;rewardStart=null;cloud.hidden=false
  game.reset();help='';prev=null;pointer=null;keyboard=false
  resize();paint();setFocus()
 }
 function open(){
  mode=reduce.matches
  if(!dialog.open)dialog.showModal()
  if(ready){reset();return}
  dialog.dataset.stage='load';line.textContent='В тумане проступает тропа…'
  cue.hidden=choice.hidden=hold.hidden=cloud.hidden=true
  ridge.onload=()=>{
   ready=true;cloud.hidden=false
   if(dialog.open)reset()
  }
  ridge.onerror=()=>{
   line.textContent='Не удалось открыть рисунок перевала.'
   choice.hidden=false;btn('step').hidden=btn('brace').hidden=true
   btn('again').hidden=btn('home').hidden=false
  }
  ridge.src='Арт/слои/gongga-pass.webp?v=rope3'
 }
 function frame(time){
  if(!ready)return
  if(mode!==reduce.matches){mode=reduce.matches;reset()}
  const dt=prev===null?0:limit(time-prev,0,.1)
  prev=time
  if(!mode&&dt>0)game.tick(dt)
  paint()
 }
 function leave(){
  clearTimeout(timeout)
  if(dialog.open)dialog.close()
  pointer=null;keyboard=false;game.hold(false);prev=null
  repaint()
 }
 function tension(){
  const grip=keyboard||pointer!==null
  if(grip)introduced=true
  game.hold(grip);paint()
 }
 hold.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||pointer!==null)return
  e.preventDefault();pointer=e.pointerId
  hold.setPointerCapture(e.pointerId);tension()
 }
 hold.onpointerup=hold.onpointercancel=hold.onlostpointercapture=e=>{
  if(e.pointerId!==pointer)return
  pointer=null;tension()
 }
 hold.oncontextmenu=e=>e.preventDefault()
 function release(){pointer=null;keyboard=false;game.hold(false)}
 window.addEventListener('blur',release)
 dialog.onkeydown=dialog.onkeyup=e=>{
  e.stopPropagation()
  if(!['Space','Enter'].includes(e.code))return
  if(e.target!==hold&&!keyboard)return
  e.preventDefault()
  if(e.repeat)return
  keyboard=e.type==='keydown';tension()
 }
 hold.onclick=e=>{if(e.detail===0&&!mode){keyboard=!keyboard;tension()}}
 dialog.oncancel=e=>{e.preventDefault();leave()}
 dialog.onclick=e=>{
  if(e.target!==dialog)return
  const box=dialog.getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)leave()
 }
 btn('home').onclick=btn('close').onclick=leave
 btn('again').onclick=()=>ready?reset():open()
 for(const action of ['step','brace'])btn(action).onclick=()=>{
  const result=game.advance(action==='step')
  help=result==='miss'?'Путники остались без укрытия.':
   result==='ice'?'Снег под ногами провалился. Путники вернулись к уступу.':
   result==='lost'?'Порыв сбил обоих с ног. Они вернулись к уступу.':
   result==='safe'?'Ветер стих. Можно идти.':''
  paint()
 }
 return {open,frame,playing:()=>dialog.open,dispose(){
  clearTimeout(timeout);prize.dispose()
  observer.disconnect();window.removeEventListener('blur',release)
  ridge.onload=ridge.onerror=null;dialog.close();dialog.remove()
 }}
}

// При вдохе отдельные струйки снежной пыли сходятся к пасти.
// При выдохе ветер идёт от дракона вправо и вниз поперёк пути.
function passSquall(){
 const brush=document.createElement('canvas')
 brush.width=brush.height=80
 const m=brush.getContext('2d')
 let seed=2178
 const random=()=>{seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<96;i++){
  const a=random()*6.283,r=29*Math.sqrt(random())
  light(m,40+r*Math.cos(a),40+r*Math.sin(a),6+random()*11,5+random()*8,.133,'#fffbf2')
 }
 const dust=Array.from({length:338},()=>[random(),random(),random(),random()])
 return (g,w,h,x,y,s,quiet)=>{
  const pull=s.breath,gust=s.wind,age=quiet?.52:s.t
  const inhale=s.stage==='inhale'||s.stage==='lull'
  if(!pull&&!gust&&!inhale)return
  const p=inhale?.32+.68*pull:pull
  const d=Math.min(w*.49,h*.51)
  g.save()
  if(s.reverse){g.translate(w,0);g.scale(-1,1)}
  g.fillStyle='#fff9ed';g.strokeStyle='#fffaf2';g.lineCap='round'
  for(const [i,[a,b,c,r]] of dust.entries()){
   if(p&&i<168){
    const phase=a-age*(.81+.14*b),f=phase-Math.floor(phase)
    const px=x+d*f*(.36+b*.74),py=y+d*(f*(.93-.76*c)+Math.sin(f*6+5*b)*.069)
    const v=p*Math.sin(f*Math.PI)
    if(i<58){
     const u=d*(.024+f*.102)*(.52+r)
     g.globalAlpha=.64*v;g.drawImage(brush,px-u,py-u*.57,2*u,u*1.14)
    }else{
     g.globalAlpha=v*.95
     g.beginPath();g.ellipse(px,py,1+r*1.7,.67+r*.83,.52,0,Math.PI*2);g.fill()
    }
   }
   if(!gust)continue
   const f=(a+s.t*(.86+.44*b))%1
   const px=w*(1.46*f-.25),py=h*(b*.95+.57*f-.27)+Math.sin(c*22+s.t*4)*9
   if(i<96){
    const u=d*(.13+.44*r)
    g.globalAlpha=gust*(s.stage==='slide'?.83:.44)
    g.drawImage(brush,px-u,py-u*.44,2*u,u*.88)
   }else{
    g.globalAlpha=(.19+.44*c)*gust;g.lineWidth=.52+1.3*r
    const len=(2.5+12*r)*gust
    g.beginPath();g.moveTo(px,py);g.lineTo(px+len,py+len*.29);g.stroke()
   }
  }
  if(gust){
   g.fillStyle='rgba(202,222,239,.27)';g.globalAlpha=gust;g.fillRect(0,0,w,h)
   if(!s.reverse)for(let i=0;i<46;i++){
    const [a,b,c]=dust[i],f=(a+1.35*s.t)%1
    const u=d*(.08+f*.38),px=x+f*(w-x)*.94,py=y+f*h*(.13+b*.38)
    g.globalAlpha=.46*gust*(1-f)*(.4+c)
    g.drawImage(brush,px-u,py-u*.56,2*u,u*1.12)
   }
  }
  g.restore()
 }
}

// Сколы привязаны к тропе. Излом остаётся в одной точке картины, пока
// трещина идёт дальше. Под ним отделяются крупинки с разным временем падения.
function breakEdge(g,s,still){
 const head=s.crack,alpha=still?1:s.bear*(s.stage==='rush'?ease(s.age/.19):1)
 if(alpha<.02)return
 const reach=still?94:Math.min(295,66+Math.max(0,s.age-.19)*166)
 const first=Math.floor((head-reach)/7)
 const grain=i=>Math.sin(i*37.931)*Math.cos(i*13.84)
 g.save();g.lineCap='round';g.lineJoin='round'
 const crack=new Path2D()
 for(let i=first;i*7<head+7;i++){
  const x=Math.min(head,i*7),y=snowLine(x)+grain(i)*5+3
  if(i===first)crack.moveTo(x,y)
  else crack.lineTo(x,y)
  if(i%6===0){
   const f=limit((head-x)/46)
   crack.lineTo(x-9*f,y+7*f);crack.lineTo(x-6*f,y+12*f)
   crack.lineTo(x-19*f,y+(22+6*grain(i))*f);crack.moveTo(x,y)
  }
 }
 const ink=g.createLinearGradient(head-reach,0,head,0)
 ink.addColorStop(0,'#1c273100');ink.addColorStop(.57,'#1d2831');ink.addColorStop(1,'#344358')
 g.globalAlpha=alpha*.84
 g.lineWidth=2.6;g.strokeStyle=ink;g.stroke(crack)
 g.translate(0,-2.1);g.globalAlpha=alpha*.56;g.lineWidth=.97;g.strokeStyle='#f9f2d8'
 g.stroke(crack)
 if(!still)for(let i=0;i<78;i++){
  const q=(s.t*(1.18+.23*grain(i))+i*.618)%1
  const x=head-132*q+grain(i)*30
  const y=snowLine(x)+7-23*q+188*q*q*(1+grain(i)*.47)
  const f=alpha*ease(q*10)*ease((1-q)*1.8)
  const r=2.1+1.94*grain(i*4)
  if(i%4===0)light(g,x,y+12,15*r,14*r,f*.27,'#f3efe8')
  else{
   g.globalAlpha=f*.85;g.fillStyle=i%3?'#fbf2df':'#a8b3c2'
   g.beginPath();g.ellipse(x,y,r*.92,r*1.63,i+5*q,0,Math.PI*2);g.fill()
  }
 }
 g.restore()
}

// Снег лежит на краю каменного навеса. Просвет под ним соответствует
// зоне остановки, а углубление в камне остаётся видимым в метель.
function shelter(g,sheet,s,index,mark,still){
 const active=index===s.round,time=still?0:s.t
 const dash=active&&s.stage==='dash'
 const stream=active?(still?(dash?1:0):s.stream):0
 const reach=dash?(still?1:ease(s.age/.2)):0
 const [sx,sy,sw,sh]=cells['shelter'+index]
 const [w,h,lip,cloth]=index===1?[263,220,89,116]:index===3?[229,207,80,120]:[198,196,74,113]
 const ground=snowLine(mark),tilt=Math.atan((snowLine(mark+w-lip)-snowLine(mark-lip))/w)
 g.save();g.translate(mark,ground);g.rotate(tilt)
 light(g,16,-2,w*.65,14,.62,'#393438')
 g.drawImage(sheet,sx,sy,sw,sh,-lip,11-h,w,h)
 const shelterLight=active&&(dash||s.stage==='anchor'||s.reverse)
 if(shelterLight){
  const at=s.cover
  g.save();g.globalCompositeOperation='screen'
  light(g,-6,-37,lip*1.04,69,.15+.37*at,'#ffb353')
  light(g,-8,-6,lip,14,.28+.56*at,'#ffcb71')
  g.restore()
 }
 // Лента закреплена на кромке у входа и видна над головой даже в упоре.
 g.translate(13-lip,-cloth)
 g.rotate(1.95+.13*Math.sin(time*1.76)-stream*(stream>0?.77+1.41*reach:1.28))
 flyingSilk(g,sheet,time,54+(19+15*reach)*Math.abs(stream),26,Math.abs(stream))
 g.restore()
}
function flyingSilk(g,sheet,time,length,height,wind){
 const [sx,sy,sw,sh]=cells.tie
 for(let i=0;i<sw;i+=3){
  const f=i/sw,dx=length*f
  const flutter=f*(5*Math.sin(6*time-6*f)+3.6*Math.cos(9*time-9*f))
  const dy=flutter+wind*f*3*Math.sin(time*15-f*6)
  g.drawImage(sheet,sx+Math.max(0,sw-i-3),sy,3,sh,dx,height*(-.57+dy/23),length*3/sw+.7,height)
 }
}
function driftToRocks(g,s,k,offset,top){
 const mark=s.shelters[s.round]
 const reach=mark-s.front+160
 g.save();g.translate(-offset,top);g.scale(k,k)
 g.fillStyle='#fffaf1';g.strokeStyle='#fffaf1';g.lineCap='round'
 for(let i=0;i<100;i++){
  const t=(s.t*(.83+(i%7)*.084)+.618034*i)%1
  const x=mark-reach*(1-t),y=snowLine(x)-5-(i%13)*1.76-34*Math.sin(t*Math.PI)*(i%9)/9
  const a=ease(s.age/.16)*Math.sin(t*Math.PI)
  if(i<21)light(g,x,y,36,11,a*.35,'#fff8e4')
  else{
   g.globalAlpha=a*.91;g.lineWidth=.85+(i%4)*.33
   g.beginPath();g.moveTo(x,y);g.lineTo(x+2+(i%9)*1.7,y-.75);g.stroke()
  }
 }
 g.restore()
}

// Порыв спускается с верхнего склона. Неровные валы снежной пыли и
// видимые на их фоне хлопья движутся вместе и опускаются до самой тропы.
function snowWall(){
 const brush=document.createElement('canvas')
 brush.width=144;brush.height=90
 const c=brush.getContext('2d')
 let seed=4147
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<165;i++){
  const a=rand()*6.283,r=Math.sqrt(rand())
  light(c,72+51*r*Math.cos(a),45+26*r*Math.sin(a),11+17*rand(),6+14*rand(),.22,'#fffaf0')
 }
 const dust=Array.from({length:255},()=>[rand(),rand(),rand(),rand()])
 return (g,s,left,span)=>{
  const gap=s.snow,t=s.t,amount=ease((340-gap)/42)*ease((gap+162)/102)
  if(!amount)return
  const rim=x=>snowLine(x)-62-gap+Math.sin(x*.019+2*t)*16+Math.cos(x*.033+t*4)*8
  const x0=left-150,x1=left+span+150
  const density=limit(span/790,1,1.97)
  g.save()
  const wash=g.createLinearGradient(0,rim(s.front)-251,0,rim(s.front)+36)
  wash.addColorStop(0,'#24355300');wash.addColorStop(.55,'#2538589e');wash.addColorStop(1,'#c4d2d700')
  g.fillStyle=wash;g.globalAlpha=amount;g.fillRect(x0,rim(s.front)-251,x1-x0,287)
  for(let i=0;i<dust.length;i++){
   const [a,b,c,u]=dust[i],phase=a-t*(.117+.111*b)
   const x=x0+(x1-x0)*(phase-Math.floor(phase))
   if(i<96){
    const y=rim(x)-c*c*130-13+16*Math.sin(u*19+t*3)
    const r=36+66*b
    g.globalAlpha=amount*density*(.087+.216*(1-c))
    g.drawImage(brush,x-r,y-r*.61,r*2,r*1.22)
   }else{
    const fo=u+t*1.92
    const y=rim(x)-165*(1-(fo-Math.floor(fo)))+32
    g.globalAlpha=amount*(.31+.68*b);g.lineWidth=.85+1.7*c
    g.strokeStyle='#fffbf6';g.beginPath();g.moveTo(x,y)
    g.lineTo(x-3-10*c,y+2+8*c);g.stroke()
   }
  }
  g.restore()
 }
}

window.mountGongga=function(box,art,reduce,repaint){
 const ui=document.createElement('div'),button=document.createElement('button')
 ui.className='gongga-scene'
 ui.dataset.spirit='dragon'
 ui.style.cssText='position:fixed;pointer-events:none;overflow:hidden;z-index:3'
 button.type='button';button.dataset.act='spirit'
 button.style.cssText='position:absolute;display:block;padding:0;margin:0;border:0;background:transparent;box-shadow:none;pointer-events:auto;cursor:pointer;touch-action:manipulation;outline-color:#933329;border-radius:48%;user-select:none;-webkit-tap-highlight-color:transparent'
 const rope=button.cloneNode()
 rope.dataset.act='rope'
 rope.setAttribute('aria-label','Провести двоих путников по гребню')
 ui.append(button,rope);document.body.append(ui)
 const sheet=new Image(),snow=stormSnow(),dust=spindrift()
 let ready=false,geometry,clock=0,origin=null,start=null,seen=false,crossed=false
 const pass=gonggaPass(sheet,reduce,repaint,()=>{
  crossed=true;ui.dataset.crossed='true'
  rope.setAttribute('aria-label','Оба путника на перевале. Пройти по гребню ещё раз')
  placePair()
 })
 rope.onclick=()=>{
  if(!ready||!geometry)return
  seen=true;pass.open()
 }
 button.setAttribute('aria-label','Коснуться головы белого дракона')
 const phase=name=>{if(ui.dataset.phase!==name)ui.dataset.phase=name}
 phase('idle')
 button.onclick=()=>{
  if(!ready||!geometry)return
  if(reduce.matches){
   const on=ui.dataset.phase!=='still'
   phase(on?'still':'idle')
   button.setAttribute('aria-pressed',String(on))
  }else if(start===null)start=clock
  repaint()
 }
 function frame(w,h,ratio){
  const W=w/ratio,H=h/ratio,mobile=document.body.hasAttribute('data-sheet')
  const low=mobile&&H<300&&W>H*1.6
  const top=low?44:mobile?51:Math.min(68,Math.max(51,H*.08))
  const k=low?Math.min(W/758,Math.max(.26,(H-top-21)/316)):
   mobile?Math.min(W/740,Math.max(W/1244,(H-top-36)/336)):Math.min(W/1134,(H-top)/416)
  const sw=W/k
  return {sw,sx:1254-sw,sy:-top/k}
 }
 function background(g,ox,oy,unit){
  // Поля над вершиной и внизу продолжаем фрагментами того же свитка.
  const k=unit*480/art.width,H=g.canvas.height
  const b=art.height/2
  g.save();g.translate(ox,oy);g.scale(k,k)
  const top=oy/k,below=(H-oy)/k-b
  g.drawImage(art,0,b+1,1254,b-2,0,0,1254,b)
  // Граница совпадает с краем исходника. Выше неё мягко переходим
  // в свободную часть неба слева от дракона, сохраняя фактуру шёлка.
  g.save();g.scale(1,-1)
  g.drawImage(art,0,b+1,1254,16,0,-.5,1254,16)
  const fade=g.createLinearGradient(0,0,0,Math.min(top,15))
  fade.addColorStop(0,'#0000');fade.addColorStop(1,'#000')
  g.globalCompositeOperation='destination-out';g.fillStyle=fade;g.fillRect(0,0,1254,top+2)
  g.globalCompositeOperation='destination-over'
  const span=Math.min(top+3,91)
  g.scale(1,-1)
  g.drawImage(art,0,b+104-span,540,span,0,-top-2,736,top+3)
  g.translate(1472,0);g.scale(-1,1)
  g.drawImage(art,342,b+104-span,198,span,217,-top-2,520,top+3)
  g.restore()
  if(below>0){
   g.save();g.translate(0,b*2);g.scale(1,-1)
   g.drawImage(art,0,art.height-94,1254,92,0,b-below-1,1254,below+2);g.restore()
  }
  if(ox>0){
   g.save();g.scale(-1,1)
   g.drawImage(art,0,b+1,169,b-2,-.8,-top,ox/k+2,H/k);g.restore()
  }
  g.restore()
 }
 function fit(ox,oy,unit,dpr){
  const {left,top,width:w,height:h}=box.getBoundingClientRect()
  const k=unit*480/art.width/dpr,X=ox/dpr,Y=oy/dpr
  Object.assign(ui.style,{left:left+'px',top:top+'px',width:w+'px',height:h+'px'})
  geometry={dpr,w,h,k,X,Y}
  const bw=Math.max(52,k*202),bh=Math.max(48,k*111)
  Object.assign(button.style,{left:(X+645*k-bw/2)+'px',top:(Y+96*k-bh/2)+'px',width:bw+'px',height:bh+'px'})
  placePair()
  ui.hidden=!ready||h<132
 }
 function placePair(){
  const {k,X,Y}=geometry
  const scale=limit(k*.65,.47,.77),size=Math.max(16,(crossed?26:22)*k)
  const span=crossed?1.39*size:Math.max(31,43*k),slope=crossed?.4*size:span*.31
  const cx=X+(crossed?944:882)*k,cy=Y+(crossed?67:110)*k
  Object.assign(geometry,{cx,cy,span,size,scale,slope})
  const rw=Math.max(54,crossed?size*4.85:span+size*1.5)
  const top=cy-(crossed?Math.max(25,size*1.69):slope+size)
  const bottom=cy+(crossed?Math.max(23,size*1.27):Math.max(slope,42*scale))
  rope.style.borderRadius=crossed?'16%':'48%'
  Object.assign(rope.style,{left:(cx-rw/2)+'px',top:top+'px',width:rw+'px',height:Math.max(48,bottom-top)+'px'})
 }
 let silk=null
 function summit(g,p,size,t){
  // Верхний путник привязывает к шесту ленту. Его кисть остаётся
  // у самого узла, свободный конец поворачивается вслед за ветром.
  g.save();g.translate(p.x+size*.418,p.y-size*.868);g.scale(size,size)
  light(g,.08,.865,.63,.1,.45,'#44404a')
  // На исходном листе между шестом и грудой камней виден старый склон.
  const [sx,sy]=cells.summit
  g.save();g.translate(-.406,-.062);g.scale(.0092,.0092)
  g.beginPath();g.moveTo(11,108)
  for(const [x,y] of [[17,92],[28,91],[39,1],[52,1],[48,17],[99,23],[99,43],[46,38],
   [33,92],[44,91],[41,89],[45,79],[49,79],[49,72],[53,72],[51,70],[57,63],[61,60],
   [61,53],[65,51],[68,59],[70,65],[77,69],[76,73],[80,74],[82,86],[89,86],[99,98],
   [89,98],[77,103],[64,100],[64,97],[46,101],[34,106]])g.lineTo(x,y)
  g.clip();g.drawImage(sheet,sx,sy,106,108,0,0,106,108);g.restore()
  if(!silk){
   const [x,y,w,h]=cells.tie
   silk=document.createElement('canvas');silk.width=w;silk.height=h
   const c=silk.getContext('2d')
   c.translate(w,0);c.scale(-1,1)
   c.drawImage(sheet,x,y,w,h,0,0,w,h)
   c.globalCompositeOperation='source-atop'
   c.fillStyle='#b30f12a9';c.fillRect(0,0,w,h)
  }
  const wave=u=>u*(.21*Math.sin(t*3.1-5*u)+.088*Math.sin(t*5-8*u)-.14)
  const width=1.77+.07*Math.sin(t*2.7)
  for(let i=0;i<24;i++){
   const u=i/24,x=width*u,y=wave(u)
   g.save();g.transform(1,(wave(u+1/24)-y)*24/width,0,1,x,y)
   g.drawImage(silk,u*silk.width,0,silk.width/24+.72,silk.height,
    0,-.125,width*(1/24+.72/silk.width),.42)
   g.restore()
  }
  g.restore()
 }
 function traverse(g,t){
  const {cx,cy,k,span,size,slope,X,Y}=geometry
  const m=size/108
  // Цепочка следов идёт вдоль снега между двумя выходами скалы.
  g.save()
  g.lineCap='round'
  const count=crossed?10:14
  if(crossed){
   light(g,cx,cy-.84*size,size*4.5,size*3,.45,'#ffd3b8')
   light(g,cx,cy-.74*size,size*2.4,size*.99,.39,'#ffb898')
  }
  for(let i=0;i<count;i++){
   const x=(crossed?845:827)+i*5.2,y=(crossed?130:140)-i*(crossed?3.5:3)
   const u=X+k*(x+Math.sin(7*i)),v=Y+k*(y+1.6*(i%2)+Math.cos(i))
   if(!crossed&&i>4&&i<8)continue
   g.save();g.translate(u,v);g.rotate(-.63+.23*Math.cos(3*i))
   const r=(.89+.19*Math.sin(i*2.35))*k
   light(g,0,0,r*2.54,r*1.25,.44,'#444955')
   light(g,.27*r,r,2.4*r,.87*r,.67,'#fffaf5')
   g.restore()
  }
  const red=crossed?{x:cx-size*.28,y:cy}:{x:cx+span/2,y:cy-slope}
  const blue={x:red.x-span,y:red.y+2*slope}
  if(crossed)summit(g,red,size,t)
  g.lineWidth=Math.max(.68,.81*k)
  g.strokeStyle='rgba(120,51,39,.84)'
  g.beginPath();g.moveTo(blue.x,blue.y-52*m)
  g.quadraticCurveTo(blue.x+.54*span,blue.y-slope-(12+3*Math.sin(t*1.8))*m,red.x,red.y-56*m)
  g.stroke()
  for(const [i,p] of [red,blue].entries()){
   const feet=i?[[25,102],[73,86],[79,92]]:[[37,103],[84,79]]
   const x=p.x-62*m,y=p.y-103*m
   for(const [u,v] of feet){
    g.save();g.translate(x+u*m,y+v*m);g.rotate(-.27)
    light(g,-5*m,0,20*m,5*m,.56,'#424650');g.restore()
   }
   g.globalAlpha=.95
   g.drawImage(sheet,...cells['walker'+i+'_7'].slice(0,4),x,y,124*m,size)
   // Часть подошвы уходит в настоящий снег с этого же участка свитка.
   g.globalAlpha=.87
   for(const [u,v] of feet){
    const dx=x+(u-11)*m,dy=y+(v-3.6)*m
    g.drawImage(art,(dx-X)/k,628+(dy-Y)/k,22*m/k,6*m/k,dx,dy,22*m,6*m)
   }
  }
  g.restore()
 }
 function draw(g,time){
  if(pass.playing()){pass.frame(time);return}
  if(!ready||!geometry||ui.hidden)return
  if(origin===null)origin=time
  clock=time-origin
  const quiet=reduce.matches
  if(quiet&&start!==null){
   start=null;phase('still');button.setAttribute('aria-pressed','true')
  }else if(!quiet&&button.hasAttribute('aria-pressed')){
   button.removeAttribute('aria-pressed');phase('idle')
  }
  const age=start===null?-10:clock-start
  if(start!==null){
   if(age>=5.5){start=null;phase('idle')}
   else phase(age<1.6?'head':age<3.3?'ridge':'tail')
  }
  const {dpr,w,h,k,X,Y}=geometry
  g.save();g.scale(dpr,dpr)
  const still=ui.dataset.phase==='still'
  if(!quiet||still){
   g.save();g.translate(X,Y);g.scale(k,k*627/625);g.translate(0,-1)
   wakeDragon(g,sheet,start!==null?age:-10,still,clock)
   if(start!==null)dust(g,age)
   g.restore()
  }
  const {cx,cy,size,scale}=geometry
  traverse(g,quiet?0:clock)
  if(!quiet)snow(g,w,h,clock)
  // Рука приглашает к связке на склоне. Дракона можно обнаружить самому.
  const beat=clock%17,hint=!seen&&start===null&&(quiet||beat<6.4)
  if(hint){
   const bounce=quiet?0:3*Math.sin(beat*3.1)
   scrollHand(g,cx,cy-.19*size+6*scale+bounce,scale,quiet?.85:.91*ease((6.4-beat)/.8))
  }
  g.restore()
 }
 ui.hidden=true
 sheet.onload=()=>{ready=true;ui.hidden=!geometry||geometry.h<132;repaint()}
 sheet.src='Арт/слои/gongga-winter.webp?v=rope5'
 return {frame,background,fit,draw,playing:pass.playing,dispose(){sheet.onload=null;pass.dispose();ui.remove()}}
}

})()