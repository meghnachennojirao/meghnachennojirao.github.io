import { SHEET } from '../shaders.js';
// Light, air and ink, shared by everything in the city. Colours are worked out in linear light and graded at the very end.
export const LIGHT = /* glsl */`
uniform vec3 uSun, uSunCol, uSkyTop, uSkyLow, uHaze, uHazeSun, uShadeCol, uPaper, uFibre, uInkCol, uLeafSun, uLeaf, uLeafDeep, uBlossom, uLampC; uniform float uTime, uGrow, uSoft; uniform vec3 uPetal; uniform mat4 uShadowM2; uniform highp sampler2DShadow tShadow2;
uniform mat4 uShadowM; uniform highp sampler2DShadow tShadow; uniform sampler2D tNoise, tInkMap; uniform vec4 uSeed;
`+SHEET+/* glsl */`
// How far has this spot grown? 0 is the flat drawing, 1 the finished city. It starts under the camera and runs outwards.
float grown(vec2 p){ return clamp(uGrow*(1.+uSeed.w)-min(distance(p,uSeed.xy)/uSeed.z,1.)*uSeed.w,0.,1.); }
float rise(vec2 p){ if(uGrow>=1.) return 1.; float x=grown(p); return x*x*x*(x*(x*6.-15.)+10.); }
vec3 skyCol(vec3 d){ float e=max(d.y,0.), s=max(dot(d,uSun),0.); vec3 c=mix(uSkyLow,uSkyTop,1.-exp(-e*3.6)); c=mix(c,uHazeSun,pow(s,5.)*.45*exp(-e*1.8)); return c+uSunCol*(pow(s,600.)*1.6+pow(s,60.)*.22+pow(s,9.)*.10); }
// The haze lies low, in the valley, and is the same everywhere and always: looking along the ground goes through a lot of it, looking straight down through little.
vec4 airAt(vec3 w){ vec3 v=w-cameraPosition; float l=length(v), k=abs(v.y)/95., d=l*exp(-max(min(w.y,cameraPosition.y),0.)/95.)*(k<.02?1.:(1.-exp(-k))/k), s=max(dot(v/l,uSun),0.); float f=1.-exp(-pow(d/1500.,1.25)); f=clamp(f+(1.-f)*.30*exp(-max(w.y-6.,0.)*.024)*smoothstep(260.,1300.,d),0.,1.); return vec4(mix(uHaze,uHazeSun,clamp(pow(s,3.)*.95+smoothstep(700.,2600.,d)*.35,0.,1.)),f); }
#ifdef AIRV
varying vec4 vAir;
#endif
vec3 air(vec3 c, vec3 w){
#if defined(AIRV) && defined(FRAG)
  return mix(c,vAir.rgb,vAir.a);
#else
  vec4 a=airAt(w); return mix(c,a.rgb,a.a);
#endif
}
#ifdef LOW
float tap4(highp sampler2DShadow s, vec3 p, float e){ return texture(s,p); }
#else
float tap4(highp sampler2DShadow s, vec3 p, float e){ return (texture(s,p+vec3(-e,-e*.4,0.))+texture(s,p+vec3(e*.4,-e,0.))+texture(s,p+vec3(e,e*.4,0.))+texture(s,p+vec3(-e*.4,e,0.)))*.25; }
#endif
float sunAt(vec3 w, vec3 n){ vec3 p=(uShadowM*vec4(w+n*.35,1.)).xyz; if(all(greaterThan(p,vec3(.004)))&&all(lessThan(p,vec3(.996)))){ p.z-=.0011; return tap4(tShadow,p,uSoft); } p=(uShadowM2*vec4(w+n*.8,1.)).xyz; if(any(lessThan(p,vec3(.004)))||any(greaterThan(p,vec3(.996)))) return 1.; p.z-=.0016; return tap4(tShadow2,p,uSoft*1.4); }
float sunlit(vec3 w, vec3 n){ float s=sunAt(w,n); return uGrow<1.?mix(1.,s,smoothstep(.5,1.,grown(w.xz))):s; }
vec3 grade(vec3 c){ c*=.98; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.08),0.,1.); }
uniform float uMirror;
// Colour soaks in from the pen lines. Before it arrives, things are bare paper with a little ink in their shadows.
#ifdef LOW
float soak(vec2 p){ return n2(p*.045+n2(p*.021)*4.)*.6+n2(p.yx*.13)*.4; }
#else
float soak(vec2 p){ vec2 q=vec2(n2(p*.021),n2(p.yx*.024+9.))*4.; return n2(p*.045+q)*.55+n2(p.yx*.13-q)*.45; }
#endif
vec3 paint(vec3 c, vec3 w, float thing){ if(uGrow>=1.) return c; float t=grown(w.xz); if(t>=.99) return c; float k=0.; if(t>0.) k=smoothstep(0.,1.,t*2.4-1.04+texture2D(tInkMap,w.xz/1800.+.5).r*.68+(soak(w.xz)-.5)*.7); if(k>=1.) return c; vec3 p=sheetAt(w.xz*.01,distance(w,cameraPosition)*.01); return t>0.?mix(mix(p,mix(uInkCol,p,smoothstep(-.12,.5,dot(c,vec3(.3,.59,.11)))),thing*.7*smoothstep(0.,.35,t)),c,k):p; }
vec3 dress(vec3 c, vec4 a, vec3 w){ return paint(grade(mix(c,a.rgb,a.a)),w,1.); }
#ifdef FRAG
void under(vec3 w){ if(uMirror>.5&&w.y<.02) discard; }
#else
void under(vec3 w){}
#endif
vec4 done(vec3 c, vec3 w){ under(w); return vec4(paint(grade(air(c,w)),w,1.),1.); }
vec4 soil(vec3 c, vec3 w){ under(w); return vec4(paint(grade(air(c,w)),w,0.),1.); }
vec3 ambient(vec3 n){ return mix(uLeafDeep*.9+uShadeCol*.20,uShadeCol*.72,n.y*.5+.5)+uSunCol*.05; }
`;
export const solidVS = /* glsl */`
attribute vec2 aUv; attribute vec2 aMat; varying vec3 vW, vN; varying vec2 vUv, vM;
#ifdef FAR
attribute vec4 iA; attribute vec4 iB;
#endif
void main(){ vec3 p=position, n=normal; vUv=aUv; vM=aMat;
#ifdef FAR
  float c=cos(iB.x*6.283), s=sin(iB.x*6.283); p.xz=mat2(c,s,-s,c)*p.xz; n.xz=mat2(c,s,-s,c)*n.xz; p=vec3(p.x*iA.w,p.y*iB.y,p.z*iA.w)+iA.xyz; float up=rise(iA.xz); vM=vec2(aMat.x+iB.w*.12,iB.z+iB.x*.9); vUv=aUv*vec2(iA.w,iB.y);
#else
  float up=rise(p.xz);
#endif
  p.y*=up;
  vW=p; vN=n;
#ifdef AIRV
  vAir=airAt(vW);
#endif
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const solidFS = /* glsl */`
uniform vec3 uPla, uPlb, uPlc, uPld, uRoof, uStone, uPath, uGlass, uBark; varying vec3 vW, vN; varying vec2 vUv, vM;
void main(){ vec3 n=normalize(vN), V=normalize(cameraPosition-vW); float m=floor(vM.x+.5), tone=floor(vM.y), seed=fract(vM.y); float dist=distance(cameraPosition,vW);
  vec3 pl=tone<.5?uPla:tone<1.5?uPlb:tone<2.5?uPlc:uPld, a=pl; float spec=0., glow=0., ao=1.; float g=n2(vW.xz*1.7+vW.y*2.3);
  if(m<.5){ a*=.93+.12*g; }
  else if(m<1.5){ // a floor of windows, set back under the terrace above
    float bay=2.1, u=vUv.x/bay, f=fract(u), id=floor(u), v=vUv.y; float fw=fwidth(u)*1.2+.001; float pier=1.-smoothstep(.07,.07+fw,min(f,1.-f)); float fine=clamp(1.-fw*1.4,0.,1.); pier=mix(.16,pier,fine);
    float rail=smoothstep(.36,.30,v)+smoothstep(2.62,2.7,v); float glass=(1.-pier)*(1.-clamp(rail,0.,1.)); float h=fract(sin(id*12.99+floor(vW.y/3.4)*78.2+seed*37.)*43758.5); vec3 r=reflect(-V,n); 
#ifdef LOW
    vec3 sk=mix(uSkyLow,uSkyTop,min(abs(r.y)*2.2+.2,1.));
#else
    vec3 sk=skyCol(normalize(vec3(r.x,abs(r.y)+.12,r.z)));
#endif
    vec3 gl=mix(uGlass*.55,sk*.8,.26+.5*pow(1.-max(dot(n,V),0.),3.));
    gl=mix(gl,uLeafDeep*1.6,smoothstep(.45,.7,n2(vec2(vUv.x*.9+seed*60.,vW.y*.8)))*.55); glow=glass*smoothstep(.80,.84,h)*.16; a=mix(a*.92,gl,glass); ao=mix(.52,1.,smoothstep(3.1,1.2,v));
#ifdef LOW
    // phones plant fewer real leaves on the walls, so the climbing green is painted on
    float k=floor(vW.y/3.4), gr=smoothstep(.40,.50,n2(vec2(vUv.x*.34+seed*40.,k*2.7+seed*9.))+.26*(n2(vec2(vUv.x*2.6,vW.y*1.7))-.5)+.10*(v-1.6)); a=mix(a,mix(uLeaf*.8,uLeafSun*.95,n2(vec2(vUv.x*3.1,vW.y*2.9))),gr*.94); glow*=1.-gr; ao=mix(ao,1.,gr*.6);
#endif
  }
  else if(m<2.5){ a=mix(uLeaf*.9,uLeafSun*.75,.25+.35*g+.3*n2(vW.xz*5.)); a*=.82+.3*n2(vW.xz*11.); }
  else if(m<3.5){ float t=fract(vUv.x*2.2), r=fract(vUv.y*1.8); a=uRoof*(.78+.3*g)*mix(1.,.72+.34*smoothstep(0.,.4,t)*smoothstep(1.,.7,t),clamp(2.-dist/40.,0.,1.)); a=mix(a,uLeaf,smoothstep(.62,.75,n2(vW.xz*.9+4.))*.7); }
  else if(m<4.5){ vec2 b=vec2(vUv.x/1.5+floor(vUv.y/.62)*.5,vUv.y/.62); vec2 k=smoothstep(vec2(.0),vec2(.05),fract(b))*smoothstep(vec2(1.),vec2(.95),fract(b)); a=uStone*(.74+.3*g)*mix(1.,.72+.28*k.x*k.y,clamp(2.-dist/35.,0.,1.)); a=mix(a,uLeaf*.8,smoothstep(.55,.75,n2(vUv*1.3))*.6*step(abs(n.y),.5)); }
  else if(m<5.5){ vec2 q=abs(fract(vUv)-.5); float rib=smoothstep(.43,.47,max(q.x,q.y)); vec3 r=reflect(-V,n); a=mix(mix(uGlass*.6+uLeaf*.35,skyCol(normalize(vec3(r.x,abs(r.y),r.z))),.35+.55*pow(1.-max(dot(n,V),0.),2.)),uPla,rib); spec=(1.-rib)*pow(max(dot(r,uSun),0.),120.)*3.; }
  else if(m<6.5){ float l=n2(vUv*9.+vW.y*7.), k=n2(vUv*24.+vW.y*19.); a=mix(uLeafDeep*1.4,uLeaf*1.25,l); a=mix(a,uLeafSun,smoothstep(.55,.8,k)*(.25+.5*max(n.y,0.))); ao=.55+.45*smoothstep(0.,1.5,vUv.y); }
  else if(m<7.5){ a=uBark*(.7+.6*n2(vec2(vUv.x*3.,vUv.y*1.2))); }
  else if(m>8.5){ vec2 q=vW.xz; vec3 k=normalize(vec3((n2(q*1.3+uTime*.3)-.5)*.12,1.,(n2(q*1.3-uTime*.25+9.)-.5)*.12)); vec3 r=reflect(-V,k); float fr=.12+.88*pow(1.-max(dot(V,k),0.),4.); gl_FragColor=done(mix(uGlass*.5+uLeaf*.25,skyCol(normalize(vec3(r.x,abs(r.y)+.02,r.z))),clamp(fr+.15,0.,1.)),vW); return; }
  else if(n.y>.5) a=fract(vM.x)>.3?mix(pl,uLeaf,.42)*(.8+.2*g):fract(vM.x)>.18?uRoof*(.8+.3*g):fract(vM.x)>.06?mix(uPetal,pl,.3)*(.95+.15*g):mix(uLeaf,uLeafSun,g); // roof gardens, tiles, pale plaster, or a soft mix of both on the drawn cells
  else { // far towers: whole facade in one go, with green spilling from the terraces
    float fl=vUv.y/3.6, v=fract(fl), k=floor(fl), u=vUv.x*6.283, lod=clamp(1.5-fwidth(fl)*2.2,0.,1.); float slab=smoothstep(.68,.74,v); float green=smoothstep(.20,.38,n2(vec2(u*1.4+seed*40.,k*3.1+seed*9.)))*smoothstep(.30,.72,v); float bay=smoothstep(.1,.2,abs(fract(u*.42)-.5)*2.); vec3 w=mix(uGlass*.8+uSkyLow*.10,pl*.85,1.-bay*.75); vec3 c=mix(w,pl,slab); c=mix(c,mix(uLeaf*.8,uLeafSun*.85,n2(vec2(u*5.,fl*4.))),green); a=mix(mix(pl*.62+uGlass*.12,mix(uLeaf,uLeafSun,.3)*.95,.52+.42*smoothstep(.3,.55,n2(vec2(u*1.1+seed*40.,k*2.3)))),c,lod); ao=mix(.86,mix(.62,1.,smoothstep(.0,.5,1.-abs(v-.35))),lod); }
  float s=sunlit(vW,n), d=max(dot(n,uSun),0.); vec3 c=a*(uSunCol*1.75*d*s*mix(ao,1.,.4)+ambient(n)*ao)+uSunCol*spec+uLampC*glow*.9; c+=a*uLeaf*.10*max(-n.y,0.);
  gl_FragColor=done(c,vW); }`;
// leaves: small cards that always face the eye, lit as if they sat on round clumps
export const leafVS = /* glsl */`
attribute vec4 iP; attribute vec4 iN; attribute vec4 iT;
#ifdef LIMB
attribute vec2 iL;
#endif
varying vec2 vQ; varying vec3 vW, vN; varying vec4 vT; varying float vPale; uniform float uWind;
#ifdef CORNER
varying vec3 vA, vB;
#endif
#ifdef CAST
uniform vec3 uR, uU;
#endif
void main(){ vec2 c=position.xy; float r=iT.y*6.283, q=cos(r), s=sin(r); vec2 k=mat2(q,s,-s,q)*c;
#ifdef CAST
  vec3 R=uR, U=uU; k*=.92;
#else
  vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
#endif
  vec3 p=iP.xyz;
#if defined(LIMB) && !defined(CAST)
  if(uGrow<1.){ float e=rise(iL); p=mix(vec3(iL.x,2.3*e,iL.y),p,e); k*=smoothstep(.5,1.,e); }
#elif !defined(CAST)
  { float e=rise(p.xz); p.y*=e; k*=e; }
#endif
  float w=uTime*1.1+p.x*.13+p.z*.11; p+=vec3(sin(w),.35*sin(w*1.7+p.y),cos(w*.83))*uWind*(.04+iP.w*.03);
  vPale=iT.w;
  p+=(R*k.x+U*k.y)*iP.w; vec2 o=mod(vec2(iT.x,floor(iT.x*.5+.01)),2.); vQ=(vec2(c.x,-c.y)*.5+.5)*.484+.008+o*.5; vW=p; vN=normalize(iN.xyz+(R*k.x+U*k.y)*.42); vT=vec4(iN.w,iT.zw,iT.x);
#ifdef CORNER
  { float fl=step(2.5,iT.x), s=mix(.30,1.,sunlit(iP.xyz,uSun*3.)); vec4 h=airAt(p); vA=dress(leafLit(vN,p,vec3(.35,.3,.55),iN.w,iT.z,fl,s,vPale),h,p); vB=dress(leafLit(vN,p,vec3(.95),iN.w,iT.z,fl,s,vPale),h,p); }
#endif
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const LEAFLIT = /* glsl */`
vec3 leafLit(vec3 n, vec3 w, vec3 tex, float ao, float hue, float flower, float sh, float pale){ vec3 V=normalize(w-cameraPosition); float d=dot(n,uSun), wrap=clamp(d*.62+.38,0.,1.); float through=pow(max(dot(V,uSun),0.),2.5)*(.35+.65*clamp(.5-d*.5,0.,1.)); float lum=tex.r;
  vec3 base=mix(uLeaf,uLeafSun,clamp(hue*.95+lum*.40-.34,0.,1.)); base=mix(base,uLeafDeep*1.3,clamp(.72-lum,0.,1.)*.8+clamp(.3-hue,0.,.3)); base=mix(base,mix(uBlossom,mix(uPetal,uBlossom,.35*step(.72,fract(hue*3.1)))*(.94+.14*lum),pale),flower*max(tex.b,pale*.94));
  vec3 c=base*(uSunCol*(1.85*wrap*wrap*sh)*mix(.35,1.,ao)+ambient(n)*.78*ao); c+=mix(uLeafSun,uBlossom,flower*.7)*uSunCol*through*sh*ao*.85*lum; c+=pale*flower*uPetal*vec3(1.,.74,.62)*(.10+.12*ao)*(.4+.6*sh); return c; } // pale petals pass light on among themselves, which keeps their shade warm
`;
export const leafFS = /* glsl */`
uniform sampler2D tLeaf;
#ifdef CORNER
varying vec3 vA, vB;
#endif
varying vec2 vQ; varying vec3 vW, vN; varying vec4 vT; varying float vPale;
void main(){ vec4 t=texture2D(tLeaf,vQ); 
#ifdef CAST
  if(t.a<.45) discard; gl_FragColor=vec4(1.);
#else
  float a=clamp((t.a-.42)/max(fwidth(t.a),.0001)+.5,0.,1.); if(a<.06) discard;
  #ifdef CORNER
  gl_FragColor=vec4(mix(vA,vB,clamp((t.r-.35)*1.67,0.,1.)),a); return;
  #endif
  vec3 n=normalize(vN); float fl=step(2.5,vT.w);
  #ifdef BAKE
  vec3 e=vec3(dot(n,vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])),dot(n,vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])),0.); gl_FragColor=vec4(e.xy*.5+.5,vT.x*(.35+.65*t.r),1.);
  #else
  float s=sunlit(vW,uSun*3.); vec3 c=leafLit(n,vW,t.rgb,vT.x,vT.y,fl,mix(.30,1.,s),vPale); gl_FragColor=vec4(done(c,vW).rgb,a);
  #endif
#endif
}`;
// whole trees on one card, photographed from the real ones when the page opens
export const farVS = /* glsl */`
attribute vec4 iP; attribute vec4 iQ; varying vec2 vQ; varying vec3 vW, vR, vU, vF; varying vec3 vT; varying float vPale;
#ifdef CORNER
varying vec3 vA, vB, vS;
#endif
#ifdef CAST
uniform vec3 uR, uU;
#endif
void main(){ vec2 c=position.xy; float top=0., grow=1.; vec3 base=iP.xyz; vPale=iQ.w;
#ifdef CAST
  vec3 R=uR, U=uU, F=uSun;
#else
  { float e=rise(iP.xz); base.y*=e; grow*=e; }
  vec3 F=normalize(cameraPosition-base), R=normalize(cross(vec3(0.,1.,0.),F+vec3(0.,0.,.002))), U=normalize(mix(vec3(0.,1.,0.),cross(F,R),.55)); top=step(.74,F.y); if(top>.5) U=cross(F,R);
#endif
  float flip=iQ.y<.5?-1.:1.; vec3 p=base+(R*c.x*iQ.x*.5+(top>.5?U*c.y*iQ.x*.5+vec3(0.,iP.w*.55,0.):U*(c.y*.5+.47)*iP.w))*grow; vec2 o=vec2(mod(iQ.z,4.),floor(iQ.z/4.)+top*2.); vQ=(vec2(c.x*flip,c.y)*.492+.5+o)/4.; vW=p; vR=R*flip; vU=U; vF=F; vT=vec3(iQ.y,max(top,c.y*.5+.5),step(5.5,iQ.z)*step(iQ.z,6.5));
#ifdef CORNER
  { float hue=iQ.y*.8+(n2(base.xz*.06)-.5)*.7, s=mix(.34,1.,sunlit(p+vec3(0.,1.5,0.),uSun*3.5)), h=mix(.6,1.,vT.y); vec3 n=normalize(F*.5+uSun+vec3(0.,.3,0.)); vec4 z=airAt(p); vA=dress(leafLit(n,p,vec3(.98,0.,vT.z*.9),h,hue,vT.z,s,vPale),z,p); vB=dress(leafLit(normalize(F*.6-uSun),p,vec3(.38,0.,vT.z*.5),h*.62,hue,vT.z,s,vPale),z,p); vS=vec3(dot(vR,uSun),dot(U,uSun),dot(F,uSun)); }
#endif
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const farFS = /* glsl */`
uniform sampler2D tTree;
#ifdef CORNER
varying vec3 vA, vB, vS;
#endif
varying vec2 vQ; varying vec3 vW, vR, vU, vF; varying vec3 vT; varying float vPale;
void main(){ vec4 t=texture2D(tTree,vQ);
#ifdef CAST
  if(t.a<.5) discard; gl_FragColor=vec4(1.);
#else
  float a=clamp((t.a-.40)/max(fwidth(t.a),.0001)+.5,0.,1.); if(a<.06) discard; vec2 e=(t.xy/max(t.a,.01))*2.-1.; 
  #ifdef CORNER
  { float d=e.x*vS.x+e.y*vS.y+sqrt(max(.02,1.-dot(e,e)))*vS.z, k=clamp(d*.62+.42,0.,1.)*clamp(t.b/max(t.a,.01)*1.15,0.,1.); gl_FragColor=vec4(mix(vB,vA,clamp(k*1.25,0.,1.)),a); return; }
  #endif
  vec3 n=normalize(vR*e.x+vU*e.y+vF*sqrt(max(.02,1.-dot(e,e)))); float ao=clamp(t.b/max(t.a,.01),0.,1.); float fl=vT.z; float s=mix(.34,1.,sunlit(vW+vec3(0.,1.5,0.),uSun*3.5));
  vec3 c=leafLit(n,vW,vec3(ao*1.05,0.,fl*.9),mix(.55,1.,vT.y)*(.5+.5*ao),vT.x*.8+(n2(vW.xz*.06)-.5)*.7,fl,s,vPale); gl_FragColor=vec4(done(c,vW).rgb,a);
#endif
}`;
export const landVS = `varying vec3 vW; varying vec3 vN; void main(){ vW=position; vW.y*=rise(vW.xz); vN=normal;
#ifdef AIRV
  vAir=airAt(vW);
#endif
  gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`;
export const landFS = /* glsl */`
uniform sampler2D tMap; uniform vec4 uRect; uniform vec3 uStone, uPath; varying vec3 vW, vN;
void main(){ if(uGrow<1.&&grown(vW.xz)<=0.){ gl_FragColor=vec4(sheetAt(vW.xz*.01,distance(vW,cameraPosition)*.01),1.); return; } /* still bare paper */ vec3 n=normalize(vN); vec2 q=(vW.xz-uRect.xy)/uRect.zw; float d=distance(vW,cameraPosition), a=n2(vW.xz*.11);
#ifdef LOW
  if(cameraPosition.y>180.){ // high above, most of this lies under the trees: only what can still be seen
    vec4 m=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.)>.5?texture2D(tMap,q):vec4(0.,0.,0.,.5); vec3 c=mix(mix(uLeafDeep*1.5,uLeaf*.95,a*.7+.2),mix(uLeaf*.9,uLeafSun*.62,.2+.4*n2(vW.xz*1.3)),m.g); c=mix(c,uStone*.5+uPath*.35,smoothstep(.35,.62,m.r)); float ao=mix(.38,1.,m.b);
    c*=uSunCol*1.75*uSun.y*sunlit(vW,vec3(0.,1.,0.))+ambient(vec3(0.,1.,0.))*ao*.9; gl_FragColor=soil(c,vW); return; }
#endif
  float b=n2(vW.xz*1.3);
#ifdef LOW
  float f=d<90.?n2(vW.xz*5.1):.5;
#else
  float f=n2(vW.xz*5.1);
#endif
   vec3 wild=mix(uLeafDeep*1.5,uLeaf*.95,a*.7+b*.4); float in_=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.); vec3 c=wild; float ao=.72;
  if(in_>.5){ vec4 m=texture2D(tMap,q); vec3 lawn=mix(uLeaf*1.05,uLeafSun*.68,.12+.4*b+.3*(a-.4))*(.72+.42*f); vec2 s=vec2(vW.x*.8+floor(vW.z*.8)*.5,vW.z*.8); float seam=mix(1.,.86+.14*smoothstep(0.,.08,min(fract(s.x),fract(s.y))),clamp(1.6-d/40.,0.,1.)); vec3 pave=mix(uStone*.62+uLeaf*.10,uPath*1.04,smoothstep(.66,.92,m.r))*(.80+.20*b)*seam; c=mix(wild,lawn,m.g); c=mix(c,pave,smoothstep(.35,.62,m.r+(f-.5)*.16)); ao=mix(.38,1.,m.b); }
  float s=sunlit(vW,n); c=c*(uSunCol*1.75*max(dot(n,uSun),0.)*s+ambient(n)*ao*.9); gl_FragColor=soil(c,vW); }`;
export const waterVS = `attribute float aBank; varying vec3 vW; varying float vB; void main(){ vW=position; vW.y-=.25*(1.-rise(vW.xz)); vB=aBank;
#ifdef AIRV
  vAir=airAt(vW);
#endif
  gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`;
export const waterFS = /* glsl */`
uniform sampler2D tTall, tMirror; uniform vec2 uRes; uniform float uPlanar; uniform vec4 uTallR; uniform vec3 uWater; varying vec3 vW; varying float vB;
void main(){ vec3 V=vW-cameraPosition; float d=length(V); V/=d; float near=1./(1.+d*.012); vec2 p=vW.xz; vec2 r=vec2(n2(p*.55+vec2(uTime*.22,uTime*.13))+n2(p*1.7-vec2(uTime*.3,-uTime*.2))*.5-.75,n2(p*.6+vec2(-uTime*.18,uTime*.21)+17.)+n2(p*1.9+vec2(uTime*.26,uTime*.1)+31.)*.5-.75); vec3 n=normalize(vec3(r.x*.085*(near+.12),1.,r.y*.15*(near+.12))); vec3 R=reflect(V,n); R.y=abs(R.y)+.006; vec3 sky=skyCol(normalize(R)); vec3 ref=sky; vec2 dir=R.xz; float hit=0.;
  if(uPlanar>.5){ vec2 s=gl_FragCoord.xy/uRes+n.xz*vec2(.9,-1.6)*(.35+.65*smoothstep(0.,30.,d)); vec2 e=vec2(.0012,.004)*(1.+20./(d+6.)); ref=vec3(0.); for(int i=-2;i<=2;i++) ref+=texture2D(tMirror,clamp(s+e*float(i)*vec2(.5,1.),.002,.998)).rgb; ref/=5.; hit=1.; }
  else {
#ifdef LOW
    float j=.3;
#else
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
#endif
    float t=1.2+j*1.1, last=0.; for(int i=0;i<STEPS;i++){ vec3 q=vW+R*t; vec2 u=(q.xz-uTallR.xy)/uTallR.zw; if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) break; float h=texture2D(tTall,u).a*64.; if(h>q.y+.3){ float a=last, b=t; for(int k=0;k<FINE;k++){ float m=(a+b)*.5; vec3 z=vW+R*m; texture2D(tTall,(z.xz-uTallR.xy)/uTallR.zw).a*64.>z.y+.3?b=m:a=m; } q=vW+R*b; vec4 g=texture2D(tTall,(q.xz-uTallR.xy)/uTallR.zw); vec3 k=g.rgb*g.rgb*(.72+.5*n2(q.xz*.9+q.y)); ref=air(k*(uSunCol*.42+uShadeCol*.42),q); ref=mix(ref,sky,.10); hit=1.; break; } last=t; t*=GROW+j*.06; }
  }
  if(hit<.5){ float e=smoothstep(.45,1.,abs(vB))*smoothstep(250.,700.,d); ref=mix(ref,mix(uLeaf*.55,uHaze,.35),e*.75); }
  float fr=.10+.90*pow(1.-max(dot(-V,n),0.),4.); vec3 deep=mix(uWater,uLeaf*.5,.2+.3*n2(p*.1)); float mx=clamp(fr+.06,0.,1.); vec3 body=deep*(.55+.35*sunlit(vW,vec3(0.,1.,0.))); if(uPlanar>.5){ vec4 b=soil(body,vW); float s=pow(max(dot(normalize(R),uSun),0.),500.); gl_FragColor=vec4(mix(b.rgb,ref,min(mx,.86)*(uGrow<1.?smoothstep(.55,.95,grown(vW.xz)):1.))+uSunCol*s*.5*step(1.,uGrow),1.); return; } vec3 c=mix(body,ref,mx);
  float gl=pow(max(dot(normalize(R),uSun),0.),mix(900.,160.,smoothstep(0.,500.,d))); c+=uSunCol*gl*1.6*(1.-hit); float edge=smoothstep(.975,.995,abs(vB)+(n2(p*1.4+uTime*.2)-.5)*.02); c=mix(c,uHazeSun*.8,edge*.35);
  gl_FragColor=soil(c,vW); }`;
export const skyVS = `varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`;
export const skyFS = /* glsl */`
varying vec3 vD; void main(){ vec3 d=normalize(vD); vec3 c=skyCol(d); float e=max(d.y,0.); vec2 q=d.xz/(e+.16); float a=n2(q*5.+uTime*.012), b=n2(q*12.+a*3.-uTime*.02), f=n2(q*31.+b*2.); float w=a*.55+b*.32+f*.15; float cl=smoothstep(.56,.86,w)*smoothstep(.02,.16,e); float s=max(dot(d,uSun),0.); vec3 lit=mix(vec3(1.05),uHazeSun*1.15,.4)+uSunCol*pow(s,8.)*.35; vec3 body=mix(lit,mix(uSkyTop,uHazeSun,.45)*.92,smoothstep(.62,.95,w)*.55); c=mix(c,body,cl*.62);
  c=mix(mix(uHaze,uHazeSun,clamp(pow(s,3.)*.95+.35,0.,1.)),c,smoothstep(-.005,.075,d.y)); c=grade(c); c=mix(uPaper,c,smoothstep(.30,.80,uGrow)); gl_FragColor=vec4(c,1.); }`;
