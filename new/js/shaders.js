// The drawing: paper and ink. The city uses the very same paper and the very same pen lines, so one can turn into the other without a cut.
export const SHEET = /* glsl */`
float n2(vec2 p){ return texture2D(tNoise,p/64.).r; } // baked once, so phones stay smooth
#ifdef LOW
vec3 sheetAt(vec2 x, float d){ return mix(uPaper,uFibre,(n2(x*.55+3.)*.6+n2(x*1.7)*.4-.5)*.16); } // on a phone the grain is too fine to see
#else
vec3 sheetAt(vec2 x, float d){ float near=1.-smoothstep(10.,26.,d), g=n2(x*vec2(38.,46.))*.5+n2(x*vec2(9.,150.))*.28+n2(x.yx*vec2(11.,130.)+7.)*.22, blot=n2(x*.55+3.)*.6+n2(x*1.7)*.4; return mix(uPaper,uFibre,(g-.38)*.34*near+(blot-.5)*.16); }
#endif
`;
const HEAD = 'precision highp float;\nuniform float uInk, uTime; uniform vec3 uPaper, uFibre, uInkCol, uLamp; uniform sampler2D tNoise;\n' + SHEET;
export const groundVS = HEAD + 'varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }';
export const groundFS = HEAD + 'varying vec3 vW; void main(){ gl_FragColor=vec4(sheetAt(vW.xz,distance(cameraPosition,vW)),1.); }';

// One pen line is a ribbon that always faces the eye. SCL is how many units one unit of the drawing takes up: 1 on the desk, 100 in the city.
// With GROWN the line can leave the paper: a neuron stands up from where it lies, turns into bark and is lit like everything else.
export const strokeVS = /* glsl */`
uniform highp sampler2D tPts, tUp; uniform float uProj, uMinPx;
attribute vec3 aPt; // point index, side, end flag (-1 start, 1 end)
varying float vSide, vBirth, vAlpha, vKind, vId, vT; varying vec3 vW, vS;
ivec2 at(int i){ return ivec2(i & 255, i >> 8); }
vec3 where(int i, out vec4 pa, out float t){ pa=texelFetch(tPts,at(i),0); vec3 p=vec3(pa.x,.004,pa.y)*SCL; t=0.;
#ifdef GROWN
  t=rise(p.xz); vec4 u=texelFetch(tUp,at(i),0); p=u.w>.5?mix(p,u.xyz,t):vec3(p.x,p.y+2.3*t,p.z);
#endif
  return p; }
void main(){
  int i=int(aPt.x+.5); vec4 pa,_a; float t,_t; vec3 p=where(i,pa,t), a=aPt.z<-.5?p:where(i-1,_a,_t), b=aPt.z>.5?p:where(i+1,_a,_t);
  vec3 view=normalize(cameraPosition-p), d=b-a; float l=length(d); d=l>1e-6?d/l:vec3(1,0,0);
  vec3 side=cross(d,view); float sl=length(side); side=sl>1e-4?side/sl:vec3(0,0,1);
  float w=pa.w*1.2*SCL, px=w*uProj/distance(cameraPosition,p), grow=max(1.,uMinPx/max(px,1e-4)); vAlpha=pow(1./grow,.6); w*=grow; p+=side*w*aPt.y;
  vSide=aPt.y; vBirth=pa.z; vKind=texelFetch(tUp,at(i),0).w; vW=p; vS=side; vId=aPt.x; vT=t;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_Position.z-=gl_Position.w*.00035*(1.-t); if(pa.z>uInk+.02) gl_Position=vec4(2,2,2,1);
}`;
export const strokeFS = /* glsl */`
varying float vSide, vBirth, vAlpha, vKind, vId, vT; varying vec3 vW, vS;
void main(){
  if(vBirth>uInk) discard;
  float wet=smoothstep(uInk-.018,uInk,vBirth)*step(uInk,1.), e=1.-abs(vSide), aa=max(fwidth(vSide),.001), rough=.10*(n2(vec2(vId*.9,vSide*2.))-.3), a=smoothstep(0.,aa*1.4,e-rough*.6)*vAlpha;
  float run=step(vKind,-.5), s=fract(vBirth*5.-uTime*.16), sig=run*smoothstep(.93,.99,s)*smoothstep(1.,.992,s)*smoothstep(1.02,1.3,uInk); // signals run along the fibres
  vec3 c=mix(uInkCol,uLamp,sig*.95); a=mix(a,min(1.,a*1.3),wet)*.96;
#ifdef GROWN
  #ifdef LIMB
  if(vT>0.){ if(a<mix(.04,.5,smoothstep(.2,.6,vT))) discard; vec3 V=normalize(cameraPosition-vW), n=normalize(vS*vSide+V*sqrt(max(.02,1.-vSide*vSide))); float g=n2(vec2(vSide*3.+vId*.02,vW.y*.35))*.6+n2(vW.xy*.9)*.4; vec3 k=uBark*(.62+.75*g); k=mix(k,uLeaf*.8,smoothstep(.55,.8,n2(vW.xz*.3+vW.y*.11))*.5); k=k*(uSunCol*1.75*max(dot(n,uSun),0.)*sunlit(vW,n)+ambient(n)); c=mix(c,grade(air(k,vW)),smoothstep(.2,.75,vT)); a=mix(a,1.,smoothstep(0.,.2,vT)); }
  #else
  a*=1.-smoothstep(.35,.8,vT); if(a<.004) discard; // the line gives way to the street or the wall that now stands on it
  #endif
#endif
  gl_FragColor=vec4(c,a);
}`;
export const dotVS = /* glsl */`
attribute vec3 iS; uniform float uProj; varying float vA; // size, birth, seed
void main(){ vec3 p=position*SCL; float t=0.;
#ifdef GROWN
  t=rise(p.xz); p.y+=2.3*t;
#endif
  vec4 v=viewMatrix*vec4(p,1.); float px=2.*iS.x*SCL*uProj/max(-v.z,.1); vA=.95*min(1.,px/1.3)*(1.-smoothstep(.3,.7,t)); gl_PointSize=max(px,1.3); gl_Position=projectionMatrix*v; gl_Position.z-=gl_Position.w*.0004; if(iS.y>uInk||vA<=0.) gl_Position=vec4(2,2,2,1); }`;
export const dotFS = 'varying float vA; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.) discard; gl_FragColor=vec4(uInkCol,smoothstep(1.,.55,r)*vA); }';
export const INK_HEAD = HEAD;
