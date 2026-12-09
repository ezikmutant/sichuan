  // Value from albedo plus restrained, dynamic lighting. No baked sun.
  float luminosity = dot(diffuseColor.rgb,vec3(.24,.66,.10));
  float lit = dot(outgoingLight,vec3(.24,.66,.10));
  float value = clamp(.68*luminosity+.32*lit+.055,0.,1.);
  vec3 tone = mix(uInk,uRock,smoothstep(.02,.30,value));
  tone = mix(tone,uWash,smoothstep(.27,.56,value));
  tone = mix(tone,uPaper,smoothstep(.51,.89,value));
  float waterInk=smoothstep(.038,.148,diffuseColor.g-diffuseColor.r);
  tone=mix(tone,uRiver,waterInk*.78);
  float autumn=smoothstep(.40,.59,value)*(1.-smoothstep(.59,.78,value));
  float pool=sin(vMapUv.x*94.+sin(vMapUv.y*137.))*sin(vMapUv.y*57.+vMapUv.x*22.);
  tone=mix(tone,uAccent,autumn*smoothstep(.32,.93,pool)*uWarm);
  float low=1.-smoothstep(.011,.081,vHeight);
  float veil=low*(.69+.27*sin(vMapUv.y*109.+3.*pool+sin(vMapUv.x*23.)));
  tone=mix(tone,uPaper,veil*uHaze*(1.-waterInk));
  outgoingLight=mix(tone,vec3(.009,.015,.022)+tone*vec3(.146,.194,.245),uDark);
