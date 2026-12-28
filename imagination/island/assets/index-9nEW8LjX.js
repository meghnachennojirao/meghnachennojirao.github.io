(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var gt=`attached`,nr=1e3,bo=1001,ul=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,ee=1033,M=33776,N=33777,te=33778,ne=33779,P=35840,F=35841,re=35842,ie=35843,ae=36196,I=37492,L=37496,oe=37488,se=37489,ce=37490,le=37491,ue=37808,R=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,et=36284,tt=36285,nt=36286,rt=2300,it=2301,at=2302,z=2303,ot=2400,st=2401,ct=2402,B=3200,lt=3201,ut=`srgb`,dt=`srgb-linear`,ft=`linear`,pt=`srgb`,mt=7680,ht=35044,e=`300 es`,_t=2e3;function vt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var yt={};function bt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function xt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function St(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in yt||(yt[t]=!0,V(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=Math.PI/180,tn=180/Math.PI;function nn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function rn(e,t,n){return Math.max(t,Math.min(n,e))}function an(e,t,n){return(1-n)*e+n*t}function on(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ln.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ln.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cn.copy(this).projectOnVector(e),this.sub(cn)}reflect(e){return this.sub(cn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cn=new U,ln=new sn,un=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dn.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dn.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dn=new un,fn=new un().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pn=new un().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mn=function(){let e={enabled:!0,workingColorSpace:dt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hn(e.r),e.g=hn(e.g),e.b=hn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ft:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[dt]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),e}();function hn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _n,vn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_n===void 0&&(_n=vt(`canvas`)),_n.width=e.width,_n.height=e.height;let t=_n.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_n}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hn(t[e]/255)*255):t[e]=hn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yn=0,bn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xn(r[t].image)):e.push(xn(r[t]))}else e=xn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Sn=0,Cn=new U,wn=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=bo,i=bo,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=nn(),this.name=``,this.source=new bn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new un,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cn).x}get height(){return this.source.getSize(Cn).y}get depth(){return this.source.getSize(Cn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x-=Math.floor(e.x);break;case bo:e.x=e.x<0?0:1;break;case ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y-=Math.floor(e.y);break;case bo:e.y=e.y<0?0:1;break;case ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null,wn.DEFAULT_MAPPING=300,wn.DEFAULT_ANISOTROPY=1;var Tn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this.w=rn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this.w=rn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},En=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tn(0,0,e,t),this.scissorTest=!1,this.viewport=new Tn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new bn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},er=class extends En{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=bo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=bo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rr.setFromMatrixColumn(e,0).length(),i=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ar,e,or)}lookAt(e,t,n){let r=this.elements;return lr.subVectors(e,t),lr.lengthSq()===0&&(lr.z=1),lr.normalize(),sr.crossVectors(n,lr),sr.lengthSq()===0&&(Math.abs(n.z)===1?lr.x+=1e-4:lr.z+=1e-4,lr.normalize(),sr.crossVectors(n,lr)),sr.normalize(),cr.crossVectors(lr,sr),r[0]=sr.x,r[4]=cr.x,r[8]=lr.x,r[1]=sr.y,r[5]=cr.y,r[9]=lr.y,r[2]=sr.z,r[6]=cr.z,r[10]=lr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=rr.set(r[0],r[1],r[2]).length(),o=rr.set(r[4],r[5],r[6]).length(),s=rr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ir.copy(this);let c=1/a,l=1/o,u=1/s;return ir.elements[0]*=c,ir.elements[1]*=c,ir.elements[2]*=c,ir.elements[4]*=l,ir.elements[5]*=l,ir.elements[6]*=l,ir.elements[8]*=u,ir.elements[9]*=u,ir.elements[10]*=u,t.setFromRotationMatrix(ir),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rr=new U,ir=new W,ar=new U(0,0,0),or=new U(1,1,1),sr=new U,cr=new U,lr=new U,ur=new W,dr=new sn,fr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-rn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(rn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ur.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ur,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dr.setFromEuler(this),this.setFromQuaternion(dr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fr.DEFAULT_ORDER=`XYZ`;var pr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mr=0,hr=new U,gr=new sn,_r=new W,vr=new U,yr=new U,br=new U,xr=new sn,Sr=new U(1,0,0),Cr=new U(0,1,0),wr=new U(0,0,1),Tr={type:`added`},Er={type:`removed`},ei={type:`childadded`,child:null},ti={type:`childremoved`,child:null},ni=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=nn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new fr,r=new sn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new un}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Sr,e)}rotateY(e){return this.rotateOnAxis(Cr,e)}rotateZ(e){return this.rotateOnAxis(wr,e)}translateOnAxis(e,t){return hr.copy(e).applyQuaternion(this.quaternion),this.position.add(hr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sr,e)}translateY(e){return this.translateOnAxis(Cr,e)}translateZ(e){return this.translateOnAxis(wr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vr.copy(e):vr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(yr,vr,this.up):_r.lookAt(vr,yr,this.up),this.quaternion.setFromRotationMatrix(_r),r&&(_r.extractRotation(r.matrixWorld),gr.setFromRotationMatrix(_r),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?St(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tr),ei.child=e,this.dispatchEvent(ei),ei.child=null):St(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Er),ti.child=e,this.dispatchEvent(ti),ti.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_r.multiply(e.parent.matrixWorld)),e.applyMatrix4(_r),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tr),ei.child=e,this.dispatchEvent(ei),ei.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,br),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,xr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ni.DEFAULT_UP=new U(0,1,0),ni.DEFAULT_MATRIX_AUTO_UPDATE=!0,ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=class extends ni{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ii={type:`move`},ai=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ii)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},si={h:0,s:0,l:0},ci={h:0,s:0,l:0};function li(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mn.workingColorSpace){return this.r=e,this.g=t,this.b=n,mn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=li(i,r,e+1/3),this.g=li(i,r,e),this.b=li(i,r,e-1/3)}return mn.colorSpaceToWorking(this,r),this}setStyle(e,t=ut){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=oi[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}copyLinearToSRGB(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return mn.workingToColorSpace(ui.copy(this),e),Math.round(rn(ui.r*255,0,255))*65536+Math.round(rn(ui.g*255,0,255))*256+Math.round(rn(ui.b*255,0,255))}getHexString(e=ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mn.workingColorSpace){mn.workingToColorSpace(ui.copy(this),t);let n=ui.r,r=ui.g,i=ui.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mn.workingColorSpace){return mn.workingToColorSpace(ui.copy(this),t),e.r=ui.r,e.g=ui.g,e.b=ui.b,e}getStyle(e=ut){mn.workingToColorSpace(ui.copy(this),e);let t=ui.r,n=ui.g,r=ui.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(ci);let n=an(si.h,ci.h,t),r=an(si.s,ci.s,t),i=an(si.l,ci.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new G;G.NAMES=oi;var di=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},fi=class extends ni{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fr,this.environmentIntensity=1,this.environmentRotation=new fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new U,mi=new U,hi=new U,gi=new U,_i=new U,vi=new U,yi=new U,bi=new U,xi=new U,Si=new U,Ci=new Tn,wi=new Tn,Ti=new Tn,Ei=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pi.subVectors(e,t),r.cross(pi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){pi.subVectors(r,t),mi.subVectors(n,t),hi.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(mi),s=pi.dot(hi),c=mi.dot(mi),l=mi.dot(hi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gi)!==null&&gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,gi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,gi.x),s.addScaledVector(a,gi.y),s.addScaledVector(o,gi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ci.setScalar(0),wi.setScalar(0),Ti.setScalar(0),Ci.fromBufferAttribute(e,t),wi.fromBufferAttribute(e,n),Ti.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ci,i.x),a.addScaledVector(wi,i.y),a.addScaledVector(Ti,i.z),a}static isFrontFacing(e,t,n,r){return pi.subVectors(n,t),mi.subVectors(e,t),pi.cross(mi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),pi.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_i.subVectors(r,n),vi.subVectors(i,n),bi.subVectors(e,n);let s=_i.dot(bi),c=vi.dot(bi);if(s<=0&&c<=0)return t.copy(n);xi.subVectors(e,r);let l=_i.dot(xi),u=vi.dot(xi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(_i,a);Si.subVectors(e,i);let f=_i.dot(Si),p=vi.dot(Si);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return yi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(yi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_i,a).addScaledVector(vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ea=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(na.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(na.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=na.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,na):na.fromBufferAttribute(r,t),na.applyMatrix4(e.matrixWorld),this.expandByPoint(na);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,na),na.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ua),da.subVectors(this.max,ua),ia.subVectors(e.a,ua),aa.subVectors(e.b,ua),oa.subVectors(e.c,ua),sa.subVectors(aa,ia),ca.subVectors(oa,aa),la.subVectors(ia,oa);let t=[0,-sa.z,sa.y,0,-ca.z,ca.y,0,-la.z,la.y,sa.z,0,-sa.x,ca.z,0,-ca.x,la.z,0,-la.x,-sa.y,sa.x,0,-ca.y,ca.x,0,-la.y,la.x,0];return!ma(t,ia,aa,oa,da)||(t=[1,0,0,0,1,0,0,0,1],!ma(t,ia,aa,oa,da))?!1:(fa.crossVectors(sa,ca),t=[fa.x,fa.y,fa.z],ma(t,ia,aa,oa,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,na).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(na).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ta)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ta=[new U,new U,new U,new U,new U,new U,new U,new U],na=new U,ra=new ea,ia=new U,aa=new U,oa=new U,sa=new U,ca=new U,la=new U,ua=new U,da=new U,fa=new U,pa=new U;function ma(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pa.fromArray(e,a);let o=i.x*Math.abs(pa.x)+i.y*Math.abs(pa.y)+i.z*Math.abs(pa.z),s=t.dot(pa),c=n.dot(pa),l=r.dot(pa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ha=new U,ga=new H,_a=0,va=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_a++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ht,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:on(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXYZ(t,ha.x,ha.y,ha.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix4(e),this.setXYZ(t,ha.x,ha.y,ha.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyNormalMatrix(e),this.setXYZ(t,ha.x,ha.y,ha.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.transformDirection(e),this.setXYZ(t,ha.x,ha.y,ha.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array)return e;let n=on(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array)return e;let n=on(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ya=class extends va{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ba=class extends va{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends va{constructor(e,t,n){super(new Float32Array(e),t,n)}},xa=new ea,Sa=new U,Ca=new U,wa=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?xa.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let t=Sa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Sa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(Ca)),this.expandByPoint(Sa.copy(e.center).sub(Ca)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ta=0,Ea=new W,eo=new ni,to=new U,no=new ea,ro=new ea,io=new U,ao=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ta++}),this.uuid=nn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ba:ya)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new un().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ea.makeRotationFromQuaternion(e),this.applyMatrix4(Ea),this}rotateX(e){return Ea.makeRotationX(e),this.applyMatrix4(Ea),this}rotateY(e){return Ea.makeRotationY(e),this.applyMatrix4(Ea),this}rotateZ(e){return Ea.makeRotationZ(e),this.applyMatrix4(Ea),this}translate(e,t,n){return Ea.makeTranslation(e,t,n),this.applyMatrix4(Ea),this}scale(e,t,n){return Ea.makeScale(e,t,n),this.applyMatrix4(Ea),this}lookAt(e){return eo.lookAt(e),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)St(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];no.setFromBufferAttribute(n),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,no.min),this.boundingBox.expandByPoint(io),io.addVectors(this.boundingBox.max,no.max),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(no.min),this.boundingBox.expandByPoint(no.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&St(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)St(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(no.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ro.setFromBufferAttribute(n),this.morphTargetsRelative?(io.addVectors(no.min,ro.min),no.expandByPoint(io),io.addVectors(no.max,ro.max),no.expandByPoint(io)):(no.expandByPoint(ro.min),no.expandByPoint(ro.max))}no.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)io.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(io));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)io.fromBufferAttribute(a,t),o&&(to.fromBufferAttribute(e,t),io.add(to)),r=Math.max(r,n.distanceToSquared(io))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&St(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){St(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new va(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new va(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)io.fromBufferAttribute(e,t),io.normalize(),e.setXYZ(t,io.x,io.y,io.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new va(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},oo=new U,so=new U,co=new un,lo=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=oo.subVectors(n,t).cross(so.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(oo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||co.getNormalMatrix(e),r=this.coplanarPoint(oo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},uo=0,fo=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=nn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mt,this.stencilZFail=mt,this.stencilZPass=mt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new lo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},po=new U,mo=new U,ho=class extends ni{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){po.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(po);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){po.setFromMatrixPosition(e.matrixWorld),mo.setFromMatrixPosition(this.matrixWorld);let n=po.distanceTo(mo)/e.zoom,r,i;for(t[0].object.visible=!0,r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},go=new U,_o=new U,vo=new U,yo=new U,n=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,go)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=go.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(go.copy(this.origin).addScaledVector(this.direction,t),go.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_o.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),yo.copy(this.origin).sub(_o);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vo),o=yo.dot(this.direction),s=-yo.dot(vo),c=yo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_o).addScaledVector(vo,d),f}intersectSphere(e,t){if(e.radius<0)return null;go.subVectors(e.center,this.origin);let n=go.dot(this.direction),r=go.dot(go)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,go)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,P=T-N*D,F=E-te*D,re=O-N*A,ie=k-te*A,ae=j-N*M,I=ee-te*M,L=ae*ie-I*re,oe=P*I-F*ae,se=re*F-ie*P;if(r){if(L<0||oe<0||se<0)return null}else if((L<0||oe<0||se<0)&&(L>0||oe>0||se>0))return null;let ce=L+oe+se;if(ce===0)return null;let le=ne*(L*D+oe*A+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xo=class extends fo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},So=new W,Co=new n,wo=new wa,To=new U,Eo=new U,es=new U,ts=new U,ns=new U,rs=new U,is=new U,as=new U,os=class extends ni{constructor(e=new ao,t=new xo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){rs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ns.fromBufferAttribute(s,e),a?rs.addScaledVector(ns,r):rs.addScaledVector(ns.sub(t),r))}t.add(rs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),Co.copy(e.ray).recast(e.near),wo.containsPoint(Co.origin)===!1&&(Co.intersectSphere(wo,To)===null||Co.origin.distanceToSquared(To)>(e.far-e.near)**2)||(So.copy(i).invert(),Co.copy(e.ray).applyMatrix4(So),(n.boundingBox===null||Co.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Co)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ss(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ss(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ss(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ss(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ss(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Eo),e.getVertexPosition(c,es),e.getVertexPosition(l,ts);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;as.copy(s),as.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(as);return c<n.near||c>n.far?null:{distance:c,point:as.clone(),object:e}}(e,t,n,r,Eo,es,ts,is);if(u){let e=new U;Ei.getBarycoord(is,Eo,es,ts,e),i&&(u.uv=Ei.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Ei.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Ei.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Ei.getNormal(Eo,es,ts,t.normal),u.face=t,u.barycoord=e}return u}var cs=new Tn,ls=new Tn,us=new Tn,ds=new Tn,fs=new W,ps=new U,ms=new wa,hs=new W,gs=new n,_s=class extends os{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=gt,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ea),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ps),this.boundingBox.expandByPoint(ps)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wa),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ps),this.boundingSphere.expandByPoint(ps)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(r),e.ray.intersectsSphere(ms)!==!1&&(hs.copy(r).invert(),gs.copy(e.ray).applyMatrix4(hs),this.boundingBox===null||gs.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,gs))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ls.fromBufferAttribute(r.attributes.skinIndex,e),us.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(cs.copy(t),t.set(0,0,0,0)):(cs.set(t.x,t.y,t.z,1),t.set(0,0,0)),cs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=us.getComponent(e);if(r!==0){let i=ls.getComponent(e);fs.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ds.copy(cs).applyMatrix4(fs),r)}}return t.isVector4&&(t.w=cs.w),t.applyMatrix4(this.bindMatrixInverse)}},vs=class extends ni{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ys=class extends wn{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bs=new W,xs=new W,Ss=class e{constructor(e=[],t=[]){this.uuid=nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:xs;bs.multiplyMatrices(i,t[r]),bs.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ys(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new vs),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Cs=class extends va{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new W,Ts=new W,Es=[],ec=new ea,tc=new W,nc=new os,rc=new wa,ic=class extends os{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ea),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ec.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),rc.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(rc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nc.geometry=this.geometry,nc.material=this.material,nc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(n),e.ray.intersectsSphere(rc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ws),Ts.multiplyMatrices(n,ws),nc.matrixWorld=Ts,nc.raycast(e,Es);for(let e=0,n=Es.length;e<n;e++){let n=Es[e];n.instanceId=i,n.object=this,t.push(n)}Es.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ys(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ac=new wa,oc=new H(.5,.5),sc=new U,cc=class{constructor(e=new lo,t=new lo,n=new lo,r=new lo,i=new lo,a=new lo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ac.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ac.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ac)}intersectsSprite(e){return ac.center.set(0,0,0),ac.radius=.7071067811865476+oc.distanceTo(e.center),ac.applyMatrix4(e.matrixWorld),this.intersectsSphere(ac)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sc.x=r.normal.x>0?e.max.x:e.min.x,sc.y=r.normal.y>0?e.max.y:e.min.y,sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lc=new W,uc=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];lc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cc),n[e].setFromProjectionMatrix(lc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dc=class extends fo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new U,pc=new U,mc=new W,hc=new n,gc=new wa,_c=new U,vc=new U,yc=class extends ni{constructor(e=new ao,t=new dc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)fc.fromBufferAttribute(t,e-1),pc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=fc.distanceTo(pc);e.setAttribute(`lineDistance`,new K(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),gc.radius+=i,e.ray.intersectsSphere(gc)===!1)return;mc.copy(r).invert(),hc.copy(e.ray).applyMatrix4(mc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=bc(this,e,hc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=bc(this,e,hc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=bc(this,e,hc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=bc(this,e,hc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(fc.fromBufferAttribute(s,i),pc.fromBufferAttribute(s,a),n.distanceSqToSegment(fc,pc,_c,vc)>r)return;_c.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(_c);if(!(c<t.near||c>t.far))return{distance:c,point:vc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var xc=new U,Sc=new U,Cc=class extends yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)xc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+xc.distanceTo(Sc);e.setAttribute(`lineDistance`,new K(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},wc=class extends fo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tc=new W,Ec=new n,el=new wa,tl=new U,nl=class extends ni{constructor(e=new ao,t=new wc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),el.radius+=i,e.ray.intersectsSphere(el)===!1)return;Tc.copy(r).invert(),Ec.copy(e.ray).applyMatrix4(Tc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);tl.fromBufferAttribute(l,n),rl(tl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)tl.fromBufferAttribute(l,a),rl(tl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function rl(e,t,n,r,i,a,o){let s=Ec.distanceSqToPoint(e);if(s<n){let n=new U;Ec.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var il=class extends wn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},al=class extends wn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ol=class extends wn{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sl=class extends ol{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cl=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ll=class e extends ao{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},r=class e extends ao{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new K(o,3)),this.setAttribute(`normal`,new K(s,3)),this.setAttribute(`uv`,new K(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},dl=class e extends ao{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fl=class e extends ao{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pl=class e extends fl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ml=class e extends ao{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},hl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(rn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(rn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gl=class extends hl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_l=class extends gl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function vl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var yl=new U,bl=new U,xl=new vl,Sl=new vl,Cl=new vl,wl=class extends hl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(bl.subVectors(n[0],n[1]).add(n[0]),s=bl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(yl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=yl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),xl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Sl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),Cl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(xl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Sl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),Cl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(xl.calc(o),Sl.calc(o),Cl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function El(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function eu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var tu=class extends hl{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(eu(e,n.x,r.x,i.x,a.x),eu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nu=class extends hl{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(eu(e,n.x,r.x,i.x,a.x),eu(e,n.y,r.y,i.y,a.y),eu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ru=class extends hl{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends hl{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends hl{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(El(e,n.x,r.x,i.x),El(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ou=class extends hl{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(El(e,n.x,r.x,i.x),El(e,n.y,r.y,i.y),El(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},su=class extends hl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Tl(a,o.x,s.x,c.x,l.x),Tl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},cu=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:wl,CubicBezierCurve:tu,CubicBezierCurve3:nu,EllipseCurve:gl,LineCurve:ru,LineCurve3:iu,QuadraticBezierCurve:au,QuadraticBezierCurve3:ou,SplineCurve:su}),lu=class extends hl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new cu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new cu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},uu=class extends lu{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ru(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new au(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new tu(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new su([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new gl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},du=class extends uu{constructor(e){super(e),this.uuid=nn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new uu().fromJSON(n))}return this}};function fu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=pu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=pu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(wu(o))}i.sort(bu);for(let e=0;e<i.length;e++)n=xu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return hu(a,o,n,s,c,l,0),o}function pu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=cd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=cd(i/r|0,e[i],e[i+1],a);return a&&nd(a,a.next)&&(ld(a),a=a.next),a}function mu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(nd(n,n.next)||td(n.prev,n,n.next)===0)){if(ld(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function hu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=Cu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?_u(e,r,i,a):gu(e))t.push(c.i,e.i,l.i),ld(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=vu(mu(e),t),hu(e,t,n,r,i,a,2)):o===2&&yu(e,t,n,r,i,a):hu(mu(e),t,n,r,i,a,1);break}}}function gu(e){let t=e.prev,n=e.next;if(td(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Eu(r,o,i,s,a,c,p.x,p.y)&&td(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _u(e,t,n,r){let i=e.prev,a=e.next;if(td(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=Cu(f,p,t,n,r),_=Cu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Eu(o,l,s,u,c,d,v.x,v.y)&&td(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Eu(o,l,s,u,c,d,y.x,y.y)&&td(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Eu(o,l,s,u,c,d,v.x,v.y)&&td(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Eu(o,l,s,u,c,d,y.x,y.y)&&td(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!nd(r,i)&&rd(r,n,n.next,i)&&od(r,i)&&od(i,r)&&(t.push(r.i,n.i,i.i),ld(n),ld(n.next),n=e=i),n=n.next}while(n!==e);return mu(n)}function yu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ed(o,e)){let s=sd(o,e);o=mu(o,o.next),s=mu(s,s.next),hu(o,t,n,r,i,a,0),hu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function bu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function xu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(nd(e,n))return n;do{if(nd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Tu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);od(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Su(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=sd(n,e);return mu(r,r.next),mu(n,n.next)}function Su(e,t){return td(e.prev,e,t.prev)<0&&td(t.next,e,e.next)<0}function Cu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function wu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Tu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Eu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Tu(e,t,n,r,i,a,o,s)}function ed(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&rd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(od(e,t)&&od(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(td(e.prev,e,t.prev)||td(e,t.prev,t))||nd(e,t)&&td(e.prev,e,e.next)>0&&td(t.prev,t,t.next)>0)}function td(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function nd(e,t){return e.x===t.x&&e.y===t.y}function rd(e,t,n,r){let i=ad(td(e,t,n)),a=ad(td(e,t,r)),o=ad(td(n,r,e)),s=ad(td(n,r,t));return!!(i!==a&&o!==s||i===0&&id(e,n,t)||a===0&&id(e,r,t)||o===0&&id(n,e,r)||s===0&&id(n,t,r))}function id(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ad(e){return e>0?1:e<0?-1:0}function od(e,t){return td(e.prev,e,e.next)<0?td(e,t,e.next)>=0&&td(e,e.prev,t)>=0:td(e,t,e.prev)<0||td(e,e.next,t)<0}function sd(e,t){let n=ud(e.i,e.x,e.y),r=ud(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function cd(e,t,n,r){let i=ud(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ld(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ud(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var dd=class{static triangulate(e,t,n=2){return fu(e,t,n)}},fd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];pd(e),md(n,e);let a=e.length;t.forEach(pd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,md(n,t[e]);let o=dd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function pd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function md(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var hd=class e extends ao{constructor(e=new du([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new K(r,3)),this.setAttribute(`uv`,new K(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?gd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!fd.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];fd.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||St(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let te;if(p===0)te=fd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=fd.triangulateShape(e,t)}let ne=te.length,P=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],P):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],P):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];ie(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;F(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];F(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function F(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);L(o[0]),L(o[1]),L(o[2])}function ae(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);L(s[0]),L(s[1]),L(s[3]),L(s[1]),L(s[2]),L(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function L(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new cu[i.type]().fromJSON(i)),new e(r,t.options)}},gd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}},_d=class e extends ml{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vd=class e extends ao{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=rn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},yd=class e extends ao{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},bd=class e extends ao{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xd=class e extends ao{constructor(e=new du([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new K(r,3)),this.setAttribute(`normal`,new K(i,3)),this.setAttribute(`uv`,new K(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;fd.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];fd.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=fd.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},Sd=class e extends ao{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cd=class e extends ml{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wd=class e extends ao{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Td=class e extends ao{constructor(e=new ou(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new cu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ed(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(tf(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(tf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ef(e){let t={};for(let n=0;n<e.length;n++){let r=Ed(e[n]);for(let e in r)t[e]=r[e]}return t}function tf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function nf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mn.workingColorSpace}var rf={clone:Ed,merge:ef},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sf=class extends fo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ed(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Tn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new un().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cf=class extends sf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},lf=class extends fo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uf=class extends lf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},df=class extends fo{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},ff=class extends fo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=B,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pf=class extends fo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var gf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_f=class extends gf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ot,endingEnd:ot}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case st:i=e,o=2*t-n;break;case ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case st:a=e,s=2*n-t;break;case ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bf=class extends gf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cf(n,t,g,y,r);i[p]=xf(x,o,_,b,m)}return i}};function xf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Sf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Sf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mf(t,this.TimeBufferType),this.values=mf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mf(e.times,Array),values:mf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hf(e.settings)&&(n.settings={inTangents:mf(e.settings.inTangents,Array),outTangents:mf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case it:t=this.InterpolantFactoryMethodLinear;break;case at:t=this.InterpolantFactoryMethodSmooth;break;case z:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return it;case this.InterpolantFactoryMethodSmooth:return at;case this.InterpolantFactoryMethodBezier:return z}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hf(this.settings)&&(Tf(this.settings.inTangents,e),Tf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hf(this.settings)&&(Ef(this.settings.inTangents,e),Ef(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(St(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(St(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){St(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){St(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){St(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===at,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ef(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wf.prototype.ValueTypeName=``,wf.prototype.TimeBufferType=Float32Array,wf.prototype.ValueBufferType=Float32Array,wf.prototype.DefaultInterpolation=it;var ep=class extends wf{constructor(e,t,n){super(e,t,n)}};ep.prototype.ValueTypeName=`bool`,ep.prototype.ValueBufferType=Array,ep.prototype.DefaultInterpolation=rt,ep.prototype.InterpolantFactoryMethodLinear=void 0,ep.prototype.InterpolantFactoryMethodSmooth=void 0;var tp=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}};tp.prototype.ValueTypeName=`color`;var np=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}};np.prototype.ValueTypeName=`number`;var rp=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)sn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ip=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rp(this.times,this.values,this.getValueSize(),e)}};ip.prototype.ValueTypeName=`quaternion`,ip.prototype.InterpolantFactoryMethodSmooth=void 0;var ap=class extends wf{constructor(e,t,n){super(e,t,n)}};ap.prototype.ValueTypeName=`string`,ap.prototype.ValueBufferType=Array,ap.prototype.DefaultInterpolation=rt,ap.prototype.InterpolantFactoryMethodLinear=void 0,ap.prototype.InterpolantFactoryMethodSmooth=void 0;var op=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}};op.prototype.ValueTypeName=`vector`;var sp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(cp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!cp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function cp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var lp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},up=class{constructor(e){this.manager=e===void 0?lp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};up.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var dp=new WeakMap,fp=class extends up{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=sp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=dp.get(a);e===void 0&&(e=[],dp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=vt(`img`);function s(){l(),t&&t(this);let n=dp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}dp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),sp.remove(`image:${e}`);let n=dp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}dp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},pp=class extends up{constructor(e){super(e)}load(e,t,n,r){let i=new wn,a=new fp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},mp=class extends ni{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hp=class extends mp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gp=new W,_p=new U,vp=new U,yp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_p.setFromMatrixPosition(e.matrixWorld),t.position.copy(_p),vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bp=new U,xp=new sn,Sp=new U,Cp=class extends ni{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bp,xp,Sp),Sp.x===1&&Sp.y===1&&Sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bp,xp,Sp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bp,xp,Sp),Sp.x===1&&Sp.y===1&&Sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bp,xp,Sp.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wp=new U,Tp=new H,Ep=new H,em=class extends Cp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wp.x,wp.y).multiplyScalar(-e/wp.z),wp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wp.x,wp.y).multiplyScalar(-e/wp.z)}getViewSize(e,t){return this.getViewBounds(e,Tp,Ep),t.subVectors(Ep,Tp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tm=class extends yp{constructor(){super(new em(90,1,.5,500)),this.isPointLightShadow=!0}},nm=class extends mp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new tm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rm=class extends Cp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},im=class extends yp{constructor(){super(new rm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},am=class extends mp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.shadow=new im}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},om=class extends ao{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},sm=-90,cm=1,lm=class extends ni{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new em(sm,cm,e,t);r.layers=this.layers,this.add(r);let i=new em(sm,cm,e,t);i.layers=this.layers,this.add(i);let a=new em(sm,cm,e,t);a.layers=this.layers,this.add(a);let o=new em(sm,cm,e,t);o.layers=this.layers,this.add(o);let s=new em(sm,cm,e,t);s.layers=this.layers,this.add(s);let c=new em(sm,cm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},um=class extends em{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=fm.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function fm(){this._document.hidden===!1&&this.reset()}var pm=RegExp(`[\\[\\]\\.:\\/]`,`g`),mm=`[^\\[\\]\\.:\\/]`,hm=`((?:WC+[\\/:])*)`.replace(`WC`,mm),gm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,mm),_m=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,mm),vm=RegExp(`^`+hm+`([^\\[\\]:\\/]+)?`+gm+_m+`$`),ym=[`material`,`materials`,`bones`,`map`],bm=class{constructor(e,t,n){let r=n||xm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pm,``)}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ym.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){St(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){St(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){St(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){St(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){St(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){St(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){St(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){St(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){St(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){St(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function Sm(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ee:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case te:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case ie:return Math.max(e,16)*Math.max(t,8)/4;case P:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case I:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case L:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case R:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}xm.Composite=bm,xm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xm.prototype.GetterByBindingType=[xm.prototype._getValue_direct,xm.prototype._getValue_array,xm.prototype._getValue_arrayElement,xm.prototype._getValue_toArray],xm.prototype.SetterByBindingTypeAndVersioning=[[xm.prototype._setValue_direct,xm.prototype._setValue_direct_setNeedsUpdate,xm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xm.prototype._setValue_array,xm.prototype._setValue_array_setNeedsUpdate,xm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xm.prototype._setValue_arrayElement,xm.prototype._setValue_arrayElement_setNeedsUpdate,xm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xm.prototype._setValue_fromArray,xm.prototype._setValue_fromArray_setNeedsUpdate,xm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Cm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function wm(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var Tm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new un},alphaMap:{value:null},alphaMapTransform:{value:new un},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new un}},envmap:{envMap:{value:null},envMapRotation:{value:new un},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new un}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new un}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new un},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new un},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new un},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new un}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new un}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new un}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new un},alphaTest:{value:0},uvTransform:{value:new un}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new un},alphaMap:{value:null},alphaMapTransform:{value:new un},alphaTest:{value:0}}},Em={basic:{uniforms:ef([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:Tm.meshbasic_vert,fragmentShader:Tm.meshbasic_frag},lambert:{uniforms:ef([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Tm.meshlambert_vert,fragmentShader:Tm.meshlambert_frag},phong:{uniforms:ef([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tm.meshphong_vert,fragmentShader:Tm.meshphong_frag},standard:{uniforms:ef([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tm.meshphysical_vert,fragmentShader:Tm.meshphysical_frag},toon:{uniforms:ef([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:Tm.meshtoon_vert,fragmentShader:Tm.meshtoon_frag},matcap:{uniforms:ef([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:Tm.meshmatcap_vert,fragmentShader:Tm.meshmatcap_frag},points:{uniforms:ef([q.points,q.fog]),vertexShader:Tm.points_vert,fragmentShader:Tm.points_frag},dashed:{uniforms:ef([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tm.linedashed_vert,fragmentShader:Tm.linedashed_frag},depth:{uniforms:ef([q.common,q.displacementmap]),vertexShader:Tm.depth_vert,fragmentShader:Tm.depth_frag},normal:{uniforms:ef([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:Tm.meshnormal_vert,fragmentShader:Tm.meshnormal_frag},sprite:{uniforms:ef([q.sprite,q.fog]),vertexShader:Tm.sprite_vert,fragmentShader:Tm.sprite_frag},background:{uniforms:{uvTransform:{value:new un},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tm.background_vert,fragmentShader:Tm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new un}},vertexShader:Tm.backgroundCube_vert,fragmentShader:Tm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tm.cube_vert,fragmentShader:Tm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tm.equirect_vert,fragmentShader:Tm.equirect_frag},distance:{uniforms:ef([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tm.distance_vert,fragmentShader:Tm.distance_frag},shadow:{uniforms:ef([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Tm.shadow_vert,fragmentShader:Tm.shadow_frag}};Em.physical={uniforms:ef([Em.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new un},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new un},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new un},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new un},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new un},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new un},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new un},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new un},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new un},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new un},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new un},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new un},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new un}}]),vertexShader:Tm.meshphysical_vert,fragmentShader:Tm.meshphysical_frag};var eh={r:0,b:0,g:0},th=new W,nh=new un;nh.set(-1,0,0,0,1,0,0,0,1);function rh(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(eh,nf(e)),n.buffers.color.setClear(eh.r,eh.g,eh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new os(new ll(1,1,1),new sf({name:`BackgroundCubeMaterial`,uniforms:Ed(Em.backgroundCube.uniforms),vertexShader:Em.backgroundCube.vertexShader,fragmentShader:Em.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(th.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nh),l.material.toneMapped=mn.getTransfer(i.colorSpace)!==pt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new os(new yd(2,2),new sf({name:`BackgroundMaterial`,uniforms:Ed(Em.background.uniforms),vertexShader:Em.background.vertexShader,fragmentShader:Em.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mn.getTransfer(i.colorSpace)!==pt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function ih(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ah(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function oh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function sh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new lo,s=new un,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ch=class extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new il(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ll(5,5,5),i=new sf({name:`CubemapFromEquirect`,uniforms:Ed(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new os(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new lm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},lh=256,uh=3,dh=20,fh=256,ph=16,mh=3,hh=new U,gh=new G,_h=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lm(1,10,null),this._boxMesh=new os(new ll(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(gh));let h=new lm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lh,function(e){return 2**Math.floor(Math.log(e)/Math.LN2)}(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?lh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vh(e,!1,!1),n=Math.log2(e)-uh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=yh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ph}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ph);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-mh)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(fh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function vh(e,t,n){return new ch(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:dt,depthBuffer:n})}function yh(e,t,n){return new sf({name:e,uniforms:t,vertexShader:Tm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function bh(){return yh(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xh(){return yh(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _h(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new _h(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ch(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Ch(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ba:ya)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Th(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Eh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:St(`WebGLInfo: Unknown draw mode:`,r)}}}}function eg(e,t,n){let r=new WeakMap,i=new Tn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new tr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function tg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ng={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function rg(e,t,n,r,i,a){let o=new er(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ao;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new os(u,d),p=new rm(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new er(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new er(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ol(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ng[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ig=new wn,ag=new ol(1,1),og=new sl(1),sg=new tr,cg=new t,lg=new il,ug=[],dg=[],fg=new Float32Array(16),pg=new Float32Array(9),mg=new Float32Array(4);function hg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ug[i];if(a===void 0&&(a=new Float32Array(i),ug[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _g(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vg(e,t){let n=dg[t];n===void 0&&(n=new Int32Array(t),dg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gg(n,t))return;e.uniform2fv(this.addr,t),_g(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gg(n,t))return;e.uniform3fv(this.addr,t),_g(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gg(n,t))return;e.uniform4fv(this.addr,t),_g(n,t)}}function Cg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_g(n,t)}else{if(gg(n,r))return;mg.set(r),e.uniformMatrix2fv(this.addr,!1,mg),_g(n,r)}}function wg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_g(n,t)}else{if(gg(n,r))return;pg.set(r),e.uniformMatrix3fv(this.addr,!1,pg),_g(n,r)}}function Tg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_g(n,t)}else{if(gg(n,r))return;fg.set(r),e.uniformMatrix4fv(this.addr,!1,fg),_g(n,r)}}function Eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gg(n,t))return;e.uniform2iv(this.addr,t),_g(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gg(n,t))return;e.uniform3iv(this.addr,t),_g(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gg(n,t))return;e.uniform4iv(this.addr,t),_g(n,t)}}function r_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function i_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gg(n,t))return;e.uniform2uiv(this.addr,t),_g(n,t)}}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gg(n,t))return;e.uniform3uiv(this.addr,t),_g(n,t)}}function o_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gg(n,t))return;e.uniform4uiv(this.addr,t),_g(n,t)}}function s_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function c_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?s_(ag):ig,n.setTexture2D(t||a,i)}function l_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||cg,i)}function u_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?s_(og):lg,n.setTextureCube(t||a,i)}function d_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sg,i)}function f_(e,t){e.uniform1fv(this.addr,t)}function p_(e,t){let n=hg(t,this.size,2);e.uniform2fv(this.addr,n)}function m_(e,t){let n=hg(t,this.size,3);e.uniform3fv(this.addr,n)}function h_(e,t){let n=hg(t,this.size,4);e.uniform4fv(this.addr,n)}function g_(e,t){let n=hg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function __(e,t){let n=hg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function v_(e,t){let n=hg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function y_(e,t){e.uniform1iv(this.addr,t)}function b_(e,t){e.uniform2iv(this.addr,t)}function x_(e,t){e.uniform3iv(this.addr,t)}function S_(e,t){e.uniform4iv(this.addr,t)}function C_(e,t){e.uniform1uiv(this.addr,t)}function w_(e,t){e.uniform2uiv(this.addr,t)}function T_(e,t){e.uniform3uiv(this.addr,t)}function E_(e,t){e.uniform4uiv(this.addr,t)}function e1(e,t,n){let r=this.cache,i=t.length,a=vg(n,i),o;gg(r,a)||(e.uniform1iv(this.addr,a),_g(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?s_(ag):ig;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function t1(e,t,n){let r=this.cache,i=t.length,a=vg(n,i);gg(r,a)||(e.uniform1iv(this.addr,a),_g(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||cg,a[e])}function n1(e,t,n){let r=this.cache,i=t.length,a=vg(n,i),o;gg(r,a)||(e.uniform1iv(this.addr,a),_g(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?s_(og):lg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function r1(e,t,n){let r=this.cache,i=t.length,a=vg(n,i);gg(r,a)||(e.uniform1iv(this.addr,a),_g(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sg,a[e])}var i1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return yg;case 35664:return bg;case 35665:return xg;case 35666:return Sg;case 35674:return Cg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Eg;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return r_;case 36294:return i_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}(t.type)}},a1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return h_;case 35674:return g_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return b_;case 35668:case 35672:return x_;case 35669:case 35673:return S_;case 5125:return C_;case 36294:return w_;case 36295:return T_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return r1}}(t.type)}},o1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},s1=/(\w+)(\])?(\[|\.)?/g;function c1(e,t){e.seq.push(t),e.map[t.id]=t}function l1(e,t,n){let r=e.name,i=r.length;for(s1.lastIndex=0;;){let a=s1.exec(r),o=s1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){c1(n,l===void 0?new i1(s,e,t):new a1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new o1(s),c1(n,e)),n=e}}}var u1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);l1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function d1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var f1=37297,p1=0,m1=new un;function h1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var g1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_1=new U;function v1(e){return e!==``}function y1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function b1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x1=/^[ \t]*#include +<([\w\d./]+)>/gm;function S1(e){return e.replace(x1,C1)}function C1(e,t){let n=Tm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return S1(n)}var w1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T1(e){return e.replace(w1,E1)}function E1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function e0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var t0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},n0={302:`ENVMAP_MODE_REFRACTION`},r0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function i0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return t0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:n0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:r0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(v1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(v1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(v1).join(`
`)).length>0&&(g+=`
`)):(h=[e0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(v1).join(`
`),g=[e0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Tm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=g1[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Tm.colorspace_pars_fragment,function(e,t){let n=function(e){mn._getMatrix(m1,mn.workingColorSpace,e);let t=`mat3( ${m1.elements.map(e=>e.toFixed(4))} )`;switch(mn.getTransfer(e)){case ft:return[t,`LinearTransferOETF`];case pt:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mn.getLuminanceCoefficients(_1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_1.x.toFixed(4)}, ${_1.y.toFixed(4)}, ${_1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(v1).join(`
`)),o=S1(o),o=y1(o,n),o=b1(o,n),s=S1(s),s=y1(s,n),s=b1(s,n),o=T1(o),s=T1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=d1(i,i.VERTEX_SHADER,v),x=d1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=h1(i,b,`vertex`),n=h1(i,x,`fragment`);St(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new u1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,f1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=p1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var a0=0,o0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new s0(e),t.set(e,n)),n}},s0=class{constructor(e){this.id=a0++,this.code=e,this.usedTimes=0}};function c0(e,t,n,r,i,a){let o=new pr,s=new o0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Em[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,P=!!x,F=P&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,L=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,R=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=le&&!!i.anisotropyMap,_e=ue&&!!i.clearcoatMap,ve=ue&&!!i.clearcoatNormalMap,ye=ue&&!!i.clearcoatRoughnessMap,be=R&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,et=!!i.specularIntensityMap,tt=he&&!!i.transmissionMap,nt=he&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,z=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:F,envMapMaxLod:F?ct.length-1:null,envMapSize:F?ct[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:I,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:ge,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:R,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:et,transmission:he,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:z,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&mn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&mn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Em[t];n=rf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new i0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function l0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function u0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||u0),r.length>1&&r.sort(t||d0),i.length>1&&i.sort(t||d0)}}}function p0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new f0,e.set(t,[i])):n>=r.length?(i=new f0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function m0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var h0=0;function g0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _0(e){let t=new m0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(g0);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=h0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function v0(e){let t=new _0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function y0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new v0(e),t.set(n,[a])):r>=i.length?(a=new v0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,S0=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],C0=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],w0=new W,T0=new U,E0=new U;function ev(e,t,n){let r=new cc,a=new H,o=new H,c=new Tn,l=new ff,u=new pf,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new sf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:b0,fragmentShader:x0}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new ao;y.setAttribute(`position`,new va(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new os(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){V(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new er(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ol(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new ch(a.x),p.map.depthTexture=new sl(a.x,h)):(p.map=new er(a.x,a.y),p.map.depthTexture=new ol(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),T0.setFromMatrixPosition(d.matrixWorld),e.position.copy(T0),E0.copy(e.position),E0.add(S0[t]),e.up.copy(C0[t]),e.lookAt(E0),e.updateMatrixWorld(),n.makeTranslation(-T0.x,-T0.y,-T0.z),w0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(w0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new er(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function tv(e,t){let n=new function(){let t=!1,n=new Tn,r=null,i=new Tn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),P=new Tn().fromArray(te),F=new Tn().fromArray(ne);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ae(e.CULL_FACE),se(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:St(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:St(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:St(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:St(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){St(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){St(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){St(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){St(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){St(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){St(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){St(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){St(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){St(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){St(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,P.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function nv(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new H,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):vt(`canvas`)}function w(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ft:mn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function N(e){ne(e.target)}function te(e){P(e.target)}function ne(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function P(t){t.removeEventListener(`dispose`,te),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let re=0;function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ce(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=mn.getPrimaries(mn.workingColorSpace),r=i.colorSpace===``?null:mn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=_e(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=k(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=j(i,h),C;if(se(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=A(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let I={[nr]:e.REPEAT,[bo]:e.CLAMP_TO_EDGE,[ul]:e.MIRRORED_REPEAT},L={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,I[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,I[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,I[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,L[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,L[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,u.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),ee(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ce(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=mn.getPrimaries(mn.workingColorSpace),r=i.colorSpace===``?null:mn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=w(i.image,!1,u.maxTextureSize);t=_e(i,t);let r=d.convert(i.format,i.colorSpace),f=d.convert(i.type),p=k(i.internalFormat,r,f,i.normalized,i.colorSpace,i.isVideoTexture);se(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,y=c.dataReady,b=j(i,t);if(i.isDepthTexture)p=A(i.format===D,i.type),v&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(i.isDataTexture){if(h.length>0){g&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);i.generateMipmaps=!1}else g?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(y){if(i.layerUpdates.size>0){let t=Sm(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,f,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{g&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=Sm(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(i.isData3DTexture)g?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(i.isFramebufferTexture){if(v){if(g)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),_.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&v){let t=ve(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);i.generateMipmaps=!1}else if(g){if(v){let r=ve(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function R(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=k(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,he(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);ge(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):ie(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(u.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):St(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=re;return e>=u.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&R(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,te),ee(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)R(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else R(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),se(l,o),R(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)R(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else R(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=R,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):ne(t))}b.clear(),_.clear()}}function rv(e,t){return{convert:function(n,r=``){let i,a=mn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ov=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sf({vertexShader:iv,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new os(new yd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sv=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new ov,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new H,k=null,A=null,j=new em;j.viewport=new Tn;let ee=new em;ee.viewport=new Tn;let M=[j,ee],N=new um,te=null,ne=null;function P(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}te=null,ne=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ai,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ai,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ai,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new er(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new ol(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new er(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(te!==N.near||ne!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,ne=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ae=null,I=new Cm;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new em,o.layers.enable(n),o.viewport=new Tn,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new cl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},cv=new W,lv=new un;lv.set(-1,0,0,0,1,0,0,0,1);function uv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(lv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,nf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function dv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pv=null,mv=class{constructor(e={}){let{canvas:t=function(){let e=vt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([ee,j,k]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[]},M=null,N=null,te=[],ne=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,re=!1,ie=null,ae=null,I=null,L=null;this._outputColorSpace=ut;let oe=0,se=0,ce=null,le=-1,ue=null,R=new Tn,de=new Tn,fe=null,pe=new G(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new Tn(0,0,he,ge),xe=new Tn(0,0,he,ge),Se=!1,Ce=new cc,we=new uc,Te=!1,Ee=!1,et=new W,tt=new U,nt=new Tn,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return ce===null?_e:1}let z=n;function ot(e,n){return t.getContext(e,n)}let st,ct,B,lt,dt,ft,pt,mt,ht,gt,yt,xt,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,H;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),z===null){let t=`webgl2`;if((z=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),St(`WebGLRenderer: `+e.message),e}function sn(){st=new Ch(z),st.init(),an=new rv(z,st),ct=new oh(z,st,e,an),B=new tv(z,st),ct.reversedDepthBuffer&&g&&B.buffers.depth.setReversed(!0),ae=z.createFramebuffer(),I=z.createFramebuffer(),L=z.createFramebuffer(),lt=new Eh(z),dt=new l0,ft=new nv(z,st,B,dt,ct,an,lt),pt=new Sh(F),mt=new wm(z),on=new ih(z,mt),ht=new wh(z,mt,lt,on),gt=new tg(z,ht,mt,on,lt),tn=new eg(z,ct,ft),Tt=new sh(dt),yt=new c0(F,pt,st,ct,on,Tt),xt=new uv(F,dt),Ct=new p0,wt=new y0(st),en=new rh(F,pt,B,gt,S,c),Et=new ev(F,gt,ct),H=new dv(z,lt,ct,B),nn=new ah(z,st,lt),rn=new Th(z,st,lt),lt.programs=yt.programs,F.capabilities=ct,F.extensions=st,F.properties=dt,F.renderLists=Ct,F.shadowMap=Et,F.state=B,F.info=lt}C!==1009&&(P=new rg(C,t.width,t.height,o,r,i));let cn=new sv(F,z);function ln(e){e.preventDefault(),bt(`WebGLRenderer: Context Lost.`),re=!0}function un(){bt(`WebGLRenderer: Context Restored.`),re=!1;let e=lt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;sn(),lt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function dn(e){St(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=dt.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial&&yt.releaseShaderCache(e))})(e),dt.remove(e)}(t)}function pn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),Te===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=cn,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){cn.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)St(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(R)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),B.viewport(R.copy(be).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),B.scissor(de.copy(xe).multiplyScalar(at()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){B.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=w.has(t)}if(e){let e=ce.texture.type,t=T.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,z.clearBufferuiv(z.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,z.clearBufferiv(z.COLOR,0,D))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),en.dispose(),Ct.dispose(),wt.dispose(),ft.dispose(),dt.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),on.dispose(),H.dispose(),yt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,gn),cn.removeEventListener(`sessionend`,_n),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=rt),ft.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ce===null?F.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:mn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=pt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(g=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=dt.get(r),x=N.state.lights;if(Te===!0&&(Ee===!0||e!==ue)){let t=e===ue&&r.id===le;Tt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Tt.numPlanes||b.numIntersection!==Tt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===wn(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=dt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):En(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(B.useProgram(w.program)&&(D=E=T=!0),r.id!==le&&(le=r.id,E=!0),T||ue!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(z,`projectionMatrix`,e.projectionMatrix),k.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(z,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&k.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(z,`sunShadowMap`,x.state.sunShadowMap,ft),x.state.directionalShadowMap.length>0&&k.setValue(z,`directionalShadowMap`,x.state.directionalShadowMap,ft),x.state.spotShadowMap.length>0&&k.setValue(z,`spotShadowMap`,x.state.spotShadowMap,ft),x.state.pointShadowMap.length>0&&k.setValue(z,`pointShadowMap`,x.state.pointShadowMap,ft)),i.isSkinnedMesh){k.setOptional(z,i,`bindMatrix`),k.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(z,`boneTexture`,e.boneTexture,ft))}i.isBatchedMesh&&(k.setOptional(z,i,`batchingTexture`),k.setValue(z,`batchingTexture`,i._matricesTexture,ft),k.setOptional(z,i,`batchingIdTexture`),k.setValue(z,`batchingIdTexture`,i._indirectTexture,ft),k.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(z,`batchingColorTexture`,i._colorsTexture,ft));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&tn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(pv===null&&(pv=new ys(fv,16,16,A,_),pv.name=`DFG_LUT`,pv.minFilter=s,pv.magFilter=s,pv.wrapS=bo,pv.wrapT=bo,pv.generateMipmaps=!1,pv.needsUpdate=!0),pv)),E){if(k.setValue(z,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&xt.refreshFogUniforms(j,a),xt.refreshMaterialUniforms(j,r,_e,ge,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}u1.upload(z,tr(b),j,ft)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(u1.upload(z,tr(b),j,ft),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(z,`center`,i.center),k.setValue(z,`modelViewMatrix`,i.modelViewMatrix),k.setValue(z,`normalMatrix`,i.normalMatrix),k.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];H.update(n,w),H.bind(n,w)}}return w}(e,t,n,r,i);B.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=ht.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;on.setup(i,r,c,n,l);let g,v=nn;if(l!==null&&(g=mt.get(l),(v=rn).setIndex(g)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*at()),v.setMode(z.LINES)):v.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*at()),i.isLineSegments?v.setMode(z.LINES):i.isLineLoop?v.setMode(z.LINE_LOOP):v.setMode(z.LINE_STRIP)}else i.isPoints?v.setMode(z.POINTS):i.isSprite&&v.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?mt.get(l).bytesPerElement:1,o=dt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),N=wt.get(n),N.init(t),ne.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),ie!==null&&ie.updateLights(N.state.lightsArray),Ee=this.localClippingEnabled,(Te=Tt.init(this.clippingPlanes,Ee))===!0&&Tt.setGlobalState(this.clippingPlanes,t),ie!==null&&Et.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),N=ne.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=dt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new Cm;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=gt.update(e),a=e.material;a.visible&&M.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,nt.z,s,t)}}else a.visible&&M.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),Te===!0&&Tt.setGlobalState(F.clippingPlanes,n),r&&B.viewport(R.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new er(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mn.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||R;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(pe),(me=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),it&&en.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),Te===!0&&Tt.setGlobalState(F.clippingPlanes,r),Sn(e,n,r),ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,d),F.setClearColor(pe,me),p!==void 0&&(r.viewport=p),F.toneMapping=f}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=rt);let r=dt.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=yt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,F),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=u1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=dt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=dt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){hn=e,cn.setAnimationLoop(e),e===null?vn.stop():vn.start()},cn.addEventListener(`sessionstart`,gn),cn.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){St(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=P!==null&&(ce===null||n)&&P.begin(F,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ce),N=wt.get(e,ne.length),N.init(t),N.state.textureUnits=ft.getTextureUnits(),ne.push(N),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,_t,t.reversedDepth),Ee=this.localClippingEnabled,Te=Tt.init(this.clippingPlanes,Ee),M=Ct.get(e,te.length),M.init(),te.push(M),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,F.sortObjects)}yn(e,t,0,F.sortObjects),M.finish(),ie!==null&&ie.updateLights(N.state.lightsArray),F.sortObjects===!0&&M.sort(ve,ye),(it=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&en.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Tt.beginShadows();let i=N.state.shadowsArray;if(Et.render(i,e,t),Te===!0&&Tt.endShadows(),(r&&P.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);it&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(M,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),it&&en.render(e),bn(M,e,t)}ce!==null&&se===0&&(ft.updateMultisampleRenderTarget(ce),ft.updateRenderTargetMipmap(ce)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),on.resetDefaultState(),le=-1,ue=null,ne.pop(),ne.length>0?(N=ne[ne.length-1],ft.setTextureUnits(N.state.textureUnits),Te===!0&&Tt.setGlobalState(F.clippingPlanes,N.state.camera)):N=null,te.pop(),M=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=dt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),dt.get(e.texture).__webglTexture=t,dt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=dt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=dt.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),R.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,B.viewport(R),B.scissor(de),B.setScissorTest(fe),le=-1;return}if(o.__webglFramebuffer===void 0)ft.setupRenderTarget(e);else if(o.__hasExternalTextures)ft.rebindTextures(e,dt.get(e.texture).__webglTexture,dt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&dt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ft.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=dt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ft.useMultisampledRTT(e)===!1?dt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,R.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else R.copy(be).multiplyScalar(_e).floor(),de.copy(xe).multiplyScalar(_e).floor(),fe=Se;if(n!==0&&(r=ae),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(R),B.scissor(de),B.setScissorTest(fe),i){let r=dt.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=dt.get(e.textures[r]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=dt.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){St(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){St(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){St(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{let e=ce===null?null:dt.get(ce).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=rr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,an.convert(l),an.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=ce===null?null:dt.get(ce).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ft.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(ft.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ft.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(ft.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=dt.get(e),r=dt.get(t),h=dt.get(n.__renderTarget),g=dt.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,dt.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,dt.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||dt.has(e)){let n=dt.get(e),r=dt.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,I),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,L);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){dt.get(e).__webglFramebuffer===void 0&&ft.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ft.setTextureCube(e,0):e.isData3DTexture?ft.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ft.setTexture2DArray(e,0):ft.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,B.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mn._getDrawingBufferColorSpace(e),t.unpackColorSpace=mn._getUnpackColorSpace()}},hv={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},gv=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},_v=new rm(-1,1,1,-1,0,1),vv=new class extends ao{constructor(){super(),this.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new K([0,2,0,0,2,0],2))}},yv=class{constructor(e){this._mesh=new os(vv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_v)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},bv=class extends gv{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof sf?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rf.clone(e.uniforms),this.material=new sf({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new yv(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},xv=class extends gv{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Sv=class extends gv{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Cv=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new er(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bv(hv),this.copyPass.material.blending=0,this.timer=new dm}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}xv!==void 0&&(r instanceof xv?n=!0:r instanceof Sv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},wv=class extends gv{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new G}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Tv={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new H},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new W},cameraProjectionMatrixInverse:{value:new W},cameraWorldMatrix:{value:new W},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new U(-1,-1,-1)},sceneBoxMax:{value:new U(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ev={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},ey={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ty(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=function(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new U(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new ys(i,t,t);return a.wrapS=nr,a.wrapT=nr,a.needsUpdate=!0,a}var ny={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:ry(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new H},cameraProjectionMatrixInverse:{value:new W},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function ry(e,t,n){let r=function(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new U(Math.cos(a),Math.sin(a),o))}return r}(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}var iy=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,x=b=0,C=S=1,w=0):(g>=v?(y=1,x=b=0,S=1):(b=y=0,S=x=1),C=0,w=1):_<v?(b=y=0,x=1,S=0,w=C=1):g<v?(y=0,b=1,S=x=0,w=C=1):(y=0,b=1,x=0,C=S=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,j=g-1+3*d,ee=_-1+3*d,M=v-1+3*d,N=c&255,te=l&255,ne=u&255,P=this.perm[N+this.perm[te+this.perm[ne]]]%12,F=this.perm[N+y+this.perm[te+b+this.perm[ne+x]]]%12,re=this.perm[N+S+this.perm[te+C+this.perm[ne+w]]]%12,ie=this.perm[N+1+this.perm[te+1+this.perm[ne+1]]]%12,ae=.6-g*g-_*_-v*v;ae<0?r=0:(ae*=ae,r=ae*ae*this._dot3(this.grad3[P],g,_,v));let I=.6-T*T-E*E-D*D;I<0?i=0:(I*=I,i=I*I*this._dot3(this.grad3[F],T,E,D));let L=.6-O*O-k*k-A*A;L<0?a=0:(L*=L,a=L*L*this._dot3(this.grad3[re],O,k,A));let oe=.6-j*j-ee*ee-M*M;return oe<0?o=0:(oe*=oe,o=oe*oe*this._dot3(this.grad3[ie],j,ee,M)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,j=w>D?4:0,ee=T>D?2:0,M=+(E>D),N=O+k+A+j+ee+M,te=+(a[N][0]>=3),ne=+(a[N][1]>=3),P=+(a[N][2]>=3),F=+(a[N][3]>=3),re=+(a[N][0]>=2),ie=+(a[N][1]>=2),ae=+(a[N][2]>=2),I=+(a[N][3]>=2),L=+(a[N][0]>=1),oe=+(a[N][1]>=1),se=+(a[N][2]>=1),ce=+(a[N][3]>=1),le=w-te+c,ue=T-ne+c,R=E-P+c,de=D-F+c,fe=w-re+2*c,pe=T-ie+2*c,me=E-ae+2*c,he=D-I+2*c,ge=w-L+3*c,_e=T-oe+3*c,ve=E-se+3*c,ye=D-ce+3*c,be=w-1+4*c,xe=T-1+4*c,Se=E-1+4*c,Ce=D-1+4*c,we=h&255,Te=g&255,Ee=_&255,et=v&255,tt=o[we+o[Te+o[Ee+o[et]]]]%32,nt=o[we+te+o[Te+ne+o[Ee+P+o[et+F]]]]%32,rt=o[we+re+o[Te+ie+o[Ee+ae+o[et+I]]]]%32,it=o[we+L+o[Te+oe+o[Ee+se+o[et+ce]]]]%32,at=o[we+1+o[Te+1+o[Ee+1+o[et+1]]]]%32,z=.6-w*w-T*T-E*E-D*D;z<0?l=0:(z*=z,l=z*z*this._dot4(i[tt],w,T,E,D));let ot=.6-le*le-ue*ue-R*R-de*de;ot<0?u=0:(ot*=ot,u=ot*ot*this._dot4(i[nt],le,ue,R,de));let st=.6-fe*fe-pe*pe-me*me-he*he;st<0?d=0:(st*=st,d=st*st*this._dot4(i[rt],fe,pe,me,he));let ct=.6-ge*ge-_e*_e-ve*ve-ye*ye;ct<0?f=0:(ct*=ct,f=ct*ct*this._dot4(i[it],ge,_e,ve,ye));let B=.6-be*be-xe*xe-Se*Se-Ce*Ce;return B<0?p=0:(B*=B,p=B*B*this._dot4(i[at],be,xe,Se,Ce)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},ay=class e extends gv{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ty(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new er(this.width,this.height,{type:_,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new sf({defines:Object.assign({},Tv.defines),uniforms:rf.clone(Tv.uniforms),vertexShader:Tv.vertexShader,fragmentShader:Tv.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new df,this.normalMaterial.blending=0,this.pdMaterial=new sf({defines:Object.assign({},ny.defines),uniforms:rf.clone(ny.uniforms),vertexShader:ny.vertexShader,fragmentShader:ny.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new sf({defines:Object.assign({},Ev.defines),uniforms:rf.clone(Ev.uniforms),vertexShader:Ev.vertexShader,fragmentShader:Ev.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new sf({uniforms:rf.clone(hv.uniforms),vertexShader:hv.vertexShader,fragmentShader:hv.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new sf({uniforms:rf.clone(ey.uniforms),vertexShader:ey.vertexShader,fragmentShader:ey.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new yv(null),this._originalClearColor=new G,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new ol;e.format=D,e.type=b,this.normalRenderTarget=new er(this.width,this.height,{minFilter:i,magFilter:i,type:_,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ry(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new iy,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new ys(r,e,e,T,u);return i.wrapS=nr,i.wrapT=nr,i.needsUpdate=!0,i}};ay.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var oy={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},sy=class e extends gv{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new G(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new er(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new er(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new er(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=oy;this.highPassUniforms=rf.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sf({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=rf.clone(hv.uniforms),this.blendMaterial=new sf({uniforms:this.copyUniforms,vertexShader:hv.vertexShader,fragmentShader:hv.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new G,this._oldClearAlpha=1,this._basic=new xo,this._fsQuad=new yv(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new sf({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new sf({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};sy.BlurDirectionX=new H(1,0),sy.BlurDirectionY=new H(0,1);var cy={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ly=class extends gv{constructor(){super(),this.isOutputPass=!0,this.uniforms=rf.clone(cy.uniforms),this.material=new cf({name:cy.name,uniforms:this.uniforms,vertexShader:cy.vertexShader,fragmentShader:cy.fragmentShader}),this._fsQuad=new yv(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},J=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Y=(e,t,n)=>e+(t-e)*n,X=(e,t,n)=>{let r=J((n-e)/(t-e));return r*r*(3-2*r)},Z=Math.PI*2;function uy(e=1){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296};return n.range=(e,t)=>e+(t-e)*n(),n.pick=e=>e[Math.floor(n()*e.length)],n}var dy=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296};function fy(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i;a=a*a*(3-2*a),o=o*o*(3-2*o);let s=n?e=>(e%n+n)%n:e=>e,c=dy(s(r),s(i)),l=dy(s(r+1),s(i)),u=dy(s(r),s(i+1)),d=dy(s(r+1),s(i+1));return c+(l-c)*a+(u-c)*o+(c-l-u+d)*a*o}function py(e,t,n=4,r=0){let i=0,a=.5,o=0;for(let s=0;s<n;s++)i+=a*fy(e,t,r),o+=a,a*=.5,e*=2,t*=2,r&&(r*=2);return i/o}function my(e,{size:t=512,bump:n=2}={},r=0){t=r||t;let i=new Float32Array(t*t),a=new Uint8ClampedArray(t*t*4),o=new Uint8ClampedArray(t*t*4);for(let n=0;n<t;n++)for(let r=0;r<t;r++){let o=n*t+r,s=e(r/t,n/t);i[o]=s[3],a[o*4]=s[0]*255,a[o*4+1]=s[1]*255,a[o*4+2]=s[2]*255,a[o*4+3]=255}let s=(e,n)=>i[(n+t)%t*t+(e+t)%t];for(let e=0;e<t;e++)for(let r=0;r<t;r++){let i=(s(r-1,e)-s(r+1,e))*n,a=(s(r,e-1)-s(r,e+1))*n,c=Math.hypot(i,a,1),l=(e*t+r)*4;o[l]=(i/c*.5+.5)*255,o[l+1]=(a/c*.5+.5)*255,o[l+2]=(1/c*.5+.5)*255,o[l+3]=255}return{C:a,N:o,size:t}}var hy=(e,t,n)=>[Y(e[0],t[0],n),Y(e[1],t[1],n),Y(e[2],t[2],n)];function gy(e,t){let n=uy(t),r=Math.round(Math.sqrt(e)),i=[];for(let e=0;e<r;e++)for(let t=0;t<r;t++)i.push([(t+.15+n()*.7)/r,(e+.15+n()*.7)/r,n()]);return(e,t)=>{let n=Math.floor(e*r),a=Math.floor(t*r),o=9,s=9,c=0;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++){let d=(n+u+r)%r,f=(a+l+r)%r,p=i[f*r+d],m=Math.abs(p[0]-e),h=Math.abs(p[1]-t);m=Math.min(m,1-m),h=Math.min(h,1-h);let g=Math.hypot(m,h)*r;g<o?(s=o,o=g,c=p[2]):g<s&&(s=g)}return[o,s,c]}}var _y=gy(1500,3),vy=gy(2400,21),yy=gy(700,9),by={floor:function(e){if(e)return my((e,t)=>{let n=py(e*7,t*7,2,7);return[.2+n*.09,.19+n*.09,.07+n*.05,n]},{},e);let t=1024,n=uy(404),r=new Float32Array(t*t*3),i=new Float32Array(t*t);for(let e=0;e<t;e++)for(let n=0;n<t;n++){let a=n/t,o=e/t,s=py(a*40,o*40,4,40),c=py(a*5,o*5,4,5),l=(e*t+n)*3,u=hy([.1,.075,.05],[.27,.2,.13],s);u=hy(u,hy([.1,.14,.04],[.21,.26,.08],s),J((c-.42)*5)),r[l]=u[0],r[l+1]=u[1],r[l+2]=u[2],i[e*t+n]=s*.5}let a=[[.5,.42,.24],[.38,.29,.16],[.24,.31,.09],[.17,.24,.07],[.31,.36,.13],[.24,.17,.1]];for(let e=0;e<15e3;e++){let o=n()*t,s=n()*t,c=n()*6.283,l=n.range(14,80),u=n.range(.7,2.1),d=a[Math.floor(n()*a.length)],f=n.range(.6,1.15),p=n.range(-.018,.018),m=.35+e/15e3*.55;for(let n=0;n<l;n++){c+=p,o+=Math.cos(c),s+=Math.sin(c);for(let a=-2;a<=2;a++){let l=Math.abs(a)/u;if(l>1)continue;let p=(Math.round(o-Math.sin(c)*a)+t*4)%t,h=(Math.round(s+Math.cos(c)*a)+t*4)%t*t+p,g=f*(1-.35*l)*(.75+.25*Math.sin(n*.4+e));r[h*3]=d[0]*g,r[h*3+1]=d[1]*g,r[h*3+2]=d[2]*g,i[h]=m*(1-.5*l*l)}}}return my((e,n)=>{let a=Math.round(n*t)*t+Math.round(e*t);return[r[a*3],r[a*3+1],r[a*3+2],i[a]]},{size:t,bump:2.6})},ground:e=>my((e,t)=>{let n=py(e*10,t*10,5,10),r=py(e*60,t*60,3,60),i=yy(e,t),a=hy([.16,.2,.08],[.33,.36,.15],n*.7+r*.4),o=+(i[2]>.86&&i[0]<.4);return o&&(a=hy(a,[.45,.33,.17],.7)),[...a,n*.6+r*.7+o*.25]},{bump:5},e),gravel:e=>my((e,t)=>{let[n,r,i]=_y(e,t),a=J((r-n)*3),o=py(e*40,t*40,3,40),s=hy([.55,.5,.44],[.76,.72,.66],i),c=(.45+.55*a)*(.8+.3*o);return[s[0]*c,s[1]*c,s[2]*c,Math.sqrt(a)*(.6+i*.4)]},{bump:3.5},e),laterite:e=>my((e,t)=>{let[n,,r]=vy(e,t),i=py(e*9,t*9,5,9),a=py(e*60,t*60,3,60),o=J((.42-n)*4)*(r>.35?1:.25),s=hy([.6,.34,.22],[.84,.56,.38],i*.75+a*.35);s=hy(s,[.88,.7,.46],J((py(e*14+5,t*14,3,14)-.58)*4));let c=1-o*.6;return[s[0]*c,s[1]*c,s[2]*c,i*.5+a*.35-o*.8]},{bump:5},e),clay:e=>my((e,t)=>{let n=py(e*14,t*14,4,14),r=py(e*90,t*90,2,90),i=.8+n*.26+(r-.5)*.2;return[i,i,i,n*.5+r*.5]},{bump:1.6},e),soil:e=>my((e,t)=>{let n=py(e*24,t*24,5,24),r=py(e*6,t*6,3,6);return[...hy([.13,.075,.045],[.34,.2,.13],n*.8+r*.2),n]},{bump:7},e),sand:e=>my((e,t)=>{let n=py(e*80,t*80,3,80),r=Math.sin((t*14+py(e*4,t*4,3,4)*1.6)*Math.PI*2)*.5+.5;return[...hy([.62,.53,.4],[.8,.72,.58],n),n*.35+r*.5]},{bump:2.2},e),wood:e=>my((e,t)=>{let n=py(e*3,+t,2,1),r=Math.sin((e*9+n*.7)*Math.PI*2)*.5+.5,i=fy(e*170,t*6,0)*.6+fy(e*80,t*4,0)*.4,a=r*.35+i*.65,o=.66+a*.36;return[o,o*.97,o*.93,a]},{bump:1.6},e),fabric:e=>my((e,t)=>{let n=Math.sin(e*128*Math.PI)*Math.sin(t*128*Math.PI),r=fy(e*200,t*200),i=.82+n*.08+r*.12;return[i,i,i,n*.5+r*.4]},{bump:1.6},e),bark:e=>my((e,t)=>{let n=py(e*26,t*5,5,0),r=Math.abs(fy(e*16,t*3)-.5)*2,i=.45+n*.5;return[i,i*.93,i*.85,r*.7+n*.5]},{bump:5},e),stone:e=>my((e,t)=>{let n=py(e*12,t*12,5,12),r=py(e*70,t*70,2,70),i=.62+n*.3+(r-.5)*.2;return[i,i,i*.98,n+r*.3]},{bump:3},e),water:e=>my((e,t)=>{let n=0;for(let[r,i,a]of[[3,5,1],[7,-4,.55],[-9,11,.4],[16,9,.26],[21,-19,.18],[-33,27,.11],[44,37,.07]])n+=a*Math.sin((e*r+t*i+fy(e*4,t*4,4)*.35)*Math.PI*2+r);return[0,0,0,n*.5+py(e*24,t*24,4,24)*.9]},{bump:6},e)},xy=new Map,Sy=(e,t,n)=>{let r=e+t;return xy.has(r)||xy.set(r,[]),xy.get(r).push(n),n},Cy=(e,t,n)=>{let r=new ys(e,t,t);return r.wrapS=r.wrapT=nr,r.generateMipmaps=!0,r.minFilter=l,r.magFilter=s,r.anisotropy=8,n&&(r.colorSpace=ut),r.needsUpdate=!0,r};function wy(e=0){let t={};for(let n in by){let{C:r,N:i,size:a}=by[n](e),o=Sy(n,`N`,Cy(i,a,!1));t[n]=n===`water`?o:{map:Sy(n,`C`,Cy(r,a,!0)),normalMap:o}}return t}function Ty(e){let t=e.clone();for(let n of xy.values())if(n.includes(e)){n.push(t);break}return t}function Ey({name:e,C:t,N:n,size:r}){for(let[i,a]of[[`C`,t],[`N`,n]]){let t=xy.get(e+i);if(t){for(let e of t)e.dispose();t[0].source.data={data:a,width:r,height:r};for(let e of t)e.needsUpdate=!0}}}function e2(e){let t=new Uint32Array(e,0,1)[0],n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t+3&-4,i={},a=({s:t,n,r:i,lo:a,k:o,at:s})=>{let c=new Uint16Array(e,r+s,n);if(a===void 0){let e=new Uint16Array(n*i);for(let t=0;t<i;t++)e.set(c,t*n);return new va(e,t)}let l=new Float32Array(n*i);for(let e=0;e<n;e++)l[e]=a+c[e]*o;for(let e=1;e<i;e++)l.copyWithin(e*n,0,n);return new va(l,t)};for(let[t,o]of Object.entries(n)){let n=i[t]=new ao;for(let e in o.a)n.setAttribute(e,a(o.a[e]));if(o.i){let{n:t,r:i,at:a}=o.i,s=new Uint16Array(e,r+a,t),c=n.attributes.position.count/i,l=new Uint16Array(t*i);for(let e=0;e<i;e++)for(let n=0;n<t;n++)l[e*t+n]=s[n]+e*c;n.setIndex(new va(l,1))}for(let e in o.m||{})n.morphAttributes[e]=o.m[e].map(a);o.rel&&(n.morphTargetsRelative=!0)}return i}function t2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ao;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=n2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=n2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function n2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new va(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var r2=uy(4711),i2={lite:!1};function a2(e,t){let n=e.attributes.position,r=e.attributes.aShell?.array,i=n.count,a=new Map,o=new Uint32Array(i),s=[],c=e.index?.array,l=c?c.length:i,u=[];for(let e=0;e<i;e++){let i=`${Math.round(n.getX(e)/t)},${Math.round(n.getY(e)/t)},${Math.round(n.getZ(e)/t)},${r?r[e].toFixed(3):0}`,c=a.get(i);c===void 0&&(a.set(i,c=s.length),s.push(e)),o[e]=c}for(let e=0;e<l;e+=3){let[t,n,r]=[0,1,2].map(t=>o[c?c[e+t]:e+t]);t!==n&&n!==r&&t!==r&&u.push(t,n,r)}let d=new ao;for(let t in e.attributes){let n=e.attributes[t],r=n.itemSize,i=new n.array.constructor(s.length*r);s.forEach((e,t)=>{for(let a=0;a<r;a++)i[t*r+a]=n.array[e*r+a]}),d.setAttribute(t,new va(i,r,n.normalized))}return d.setIndex(u),d}var o2=new ll(1,1,1);function s2(e,t,n,r=r2){let i=new ao,a=o2.attributes,o=a.position.array,s=a.normal.array,c=a.position.count,l=new Float32Array(c*3),u=new Float32Array(c*2),d=e>=t&&e>=n?0:t>=n?1:2,f=r()*7,p=r()*7;for(let r=0;r<c;r++){let i=r*3;l[i]=o[i]*e,l[i+1]=o[i+1]*t,l[i+2]=o[i+2]*n;let a=s[i]?0:s[i+1]?1:2,c=a===d?+(a===0):d,m=3-a-c;u[r*2]=l[i+m]+f,u[r*2+1]=l[i+c]+p}return i.setAttribute(`position`,new va(l,3)),i.setAttribute(`normal`,a.normal),i.setAttribute(`uv`,new va(u,2)),i.setIndex(o2.index),i}var c2=class{constructor(){this.parts=new Map}add(e,t,{at:n=[0,0,0],rot:r=[0,0,0],scale:i=1,tint:a=0xffffff,vary:o=0,r:s=r2}={}){let c=Array.isArray(i)?i:[i,i,i],l=new W().compose(new U(...n),new sn().setFromEuler(new fr(...r,`YXZ`)),new U(...c)),u=new G(a);if(o){let e=1+(s()-.5)*2*o;u.multiplyScalar(e)}return this.parts.has(e)||this.parts.set(e,[]),this.parts.get(e).push({g:t,m:l,c:u}),this}box(e,t,n,r,i,a,o,s={}){return this.add(e,s2(t,n,r,s.r),{at:[i,a,o],...s})}bar(e,t,n,r,i={}){let a=new U(...t),o=new U(...n),s=a.distanceTo(o),c=i.round?new fl(i.t2??r,r,s,i.seg??10):s2(r,s,i.depth??r),l=new fr().setFromQuaternion(new sn().setFromUnitVectors(new U(0,1,0),o.clone().sub(a).normalize()),`YXZ`);return this.add(e,c,{...i,at:a.add(o).multiplyScalar(.5).toArray(),rot:[l.x,l.y,l.z]})}build(e,t,{cast:n=!0,receive:r=!0}={}){let i={};for(let[a,o]of this.parts){let s=new os(l2(o),e[a]);s.name=a,s.castShadow=n&&!e[a].transparent,s.receiveShadow=r,t.add(s),i[a]=s}return i}};function l2(e){let t=0,n=0;for(let{g:r}of e)t+=r.attributes.position.count,n+=r.index?r.index.count:r.attributes.position.count;let r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*2),o=new Float32Array(t*3),s=t>65535?new Uint32Array(n):new Uint16Array(n),c=new un,l=0,u=0;for(let{g:t,m:n,c:d}of e){let{position:e,normal:f,uv:p}=t.attributes,m=e.array,h=f.array,g=e.count,_=n.elements,v=c.getNormalMatrix(n).elements;for(let e=0;e<g;e++){let t=e*3,n=(l+e)*3,a=m[t],s=m[t+1],c=m[t+2],u=h[t],f=h[t+1],p=h[t+2];r[n]=_[0]*a+_[4]*s+_[8]*c+_[12],r[n+1]=_[1]*a+_[5]*s+_[9]*c+_[13],r[n+2]=_[2]*a+_[6]*s+_[10]*c+_[14];let g=v[0]*u+v[3]*f+v[6]*p,y=v[1]*u+v[4]*f+v[7]*p,b=v[2]*u+v[5]*f+v[8]*p,x=Math.sqrt(g*g+y*y+b*b)||1;i[n]=g/x,i[n+1]=y/x,i[n+2]=b/x,o[n]=d.r,o[n+1]=d.g,o[n+2]=d.b}if(p&&a.set(p.array,l*2),t.index){let e=t.index.array;for(let t=0;t<e.length;t++)s[u++]=e[t]+l}else for(let e=0;e<g;e++)s[u++]=l+e;l+=g}let d=new ao;for(let[e,t,n]of[[`position`,r,3],[`normal`,i,3],[`uv`,a,2],[`color`,o,3]])d.setAttribute(e,new va(t,n));return d.setIndex(new va(s,1)),d}function u2(e){let t=new Uint32Array(e,0,1)[0],n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r={};for(let[t,{N:i,T:a,lo:o,hi:s,at:c}]of Object.entries(n)){let n=new Uint16Array(e,c[0],i*3),l=new Int16Array(e,c[1],i*3),u=new Uint16Array(e,c[2],i),d=new Uint8Array(e,c[5],i*4),f=new Float32Array(i*4);for(let e=0;e<i;e++){let t=d[e*4]+d[e*4+1]+d[e*4+2]+d[e*4+3];for(let n=0;n<4;n++)f[e*4+n]=d[e*4+n]/t}r[t]={P:Float32Array.from(n,(e,t)=>o[t%3]+e/65535*(s[t%3]-o[t%3])),nor:Float32Array.from(l,e=>e/32767),len:Float32Array.from(u,e=>e/65535*4),I:new Uint16Array(e,c[3],a),si:Uint16Array.from(new Uint8Array(e,c[4],i*4)),sw:f}}return r}function d2({P:e,I:t,nor:n,si:r,sw:i,len:a},o){let s=e.length/3,c=new Map,l=new Uint32Array(s),u=[],d=[],f=[],p=[],m=[],h=[];for(let t=0;t<s;t++){let s=Math.round(e[t*3]/o)+500+1e3*(Math.round(e[t*3+1]/o)+500+1e3*(Math.round(e[t*3+2]/o)+500)),g=c.get(s);if(g===void 0){c.set(s,g=u.length),u.push(0),d.push(0,0,0),f.push(0,0,0),h.push(0);for(let e=0;e<4;e++)p.push(r[t*4+e]),m.push(i[t*4+e])}l[t]=g,u[g]++,h[g]+=a[t];for(let r=0;r<3;r++)d[g*3+r]+=e[t*3+r],f[g*3+r]+=n[t*3+r]}for(let e=0;e<u.length;e++){let t=Math.hypot(f[e*3],f[e*3+1],f[e*3+2])||1;h[e]/=u[e];for(let n=0;n<3;n++)d[e*3+n]/=u[e],f[e*3+n]/=t}let g=[];for(let e=0;e<t.length;e+=3){let n=l[t[e]],r=l[t[e+1]],i=l[t[e+2]];n!==r&&r!==i&&n!==i&&g.push(n,r,i)}return{P:Float32Array.from(d),I:g,nor:Float32Array.from(f),si:Uint16Array.from(p),sw:Float32Array.from(m),len:Float32Array.from(h)}}function f2({bones:e,caps:t,cell:n,blend:r,coat:i,fur:a,sculpt:o,fine:s,hole:c},l){let u=(e,t,n,r)=>{if(e.e){let i=t-e.e[0],a=n-e.e[1],o=r-e.e[2],[s,c,l]=e.r,u=Math.hypot(i/s,a/c,o/l),d=Math.hypot(i/s/s,a/c/c,o/l/l);return d<1e-6?-Math.min(s,c,l):u*(u-1)/d}let i=e.b[0]-e.a[0],a=e.b[1]-e.a[1],o=e.b[2]-e.a[2],s=i*i+a*a+o*o||1e-9,c=J(((t-e.a[0])*i+(n-e.a[1])*a+(r-e.a[2])*o)/s),l=t-e.a[0]-i*c,u=n-e.a[1]-a*c,d=r-e.a[2]-o*c,f=e.ra+(e.rb-e.ra)*c;if(e.w){let t=Math.hypot(l,u,d/e.w),n=Math.hypot(l,u,d/e.w/e.w);return n<1e-6?-f*Math.min(1,e.w):t*(t-f)/n}return Math.hypot(l,u,d)-f},d=(e,n,i)=>{let a=9;for(let o of t){let t=u(o,e,n,i),s=o.k??r,c=Math.max(s-Math.abs(a-(o.cut?-t:t)),0)/s;a=o.cut?Math.max(a,-t)+c*c*c*s/6:Math.min(a,t)-c*c*c*s/6}return o?o(e,n,i,a):a},{P:f,I:p,nor:m,si:h,sw:g,len:_}=l||{P:[],I:[]};if(!l){let e=[9,9,9],i=[-9,-9,-9];for(let n of t)if(!n.cut)for(let[t,a]of n.e?[[n.e,Math.max(...n.r)]]:[[n.a,n.ra],[n.b,n.rb]])for(let n=0;n<3;n++)e[n]=Math.min(e[n],t[n]-a-r),i[n]=Math.max(i[n],t[n]+a+r);let a=e.map((e,t)=>Math.ceil((i[t]-e)/n)+1),o=new Float32Array(a[0]*a[1]*a[2]),l=(e,t,n)=>e+a[0]*(t+a[1]*n);for(let t=0;t<a[2];t++)for(let r=0;r<a[1];r++)for(let i=0;i<a[0];i++)o[l(i,r,t)]=d(e[0]+i*n,e[1]+r*n,e[2]+t*n);let u=new Int32Array(o.length).fill(-1);for(let t=0;t<a[2]-1;t++)for(let r=0;r<a[1]-1;r++)for(let i=0;i<a[0]-1;i++){let a=0,s=0,c=0,d=0,p=(e,n,a)=>o[l(i+e,r+n,t+a)],m=(e,t)=>{let n=p(...e),r=p(...t);if(n<0==r<0)return;let i=n/(n-r);a+=e[0]+(t[0]-e[0])*i,s+=e[1]+(t[1]-e[1])*i,c+=e[2]+(t[2]-e[2])*i,d++};for(let e=0;e<2;e++)for(let t=0;t<2;t++)m([0,e,t],[1,e,t]),m([e,0,t],[e,1,t]),m([e,t,0],[e,t,1]);d&&(u[l(i,r,t)]=f.length/3,f.push(e[0]+(i+a/d)*n,e[1]+(r+s/d)*n,e[2]+(t+c/d)*n))}for(let e=1;e<a[2]-1;e++)for(let t=1;t<a[1]-1;t++)for(let n=1;n<a[0]-1;n++){let r=o[l(n,t,e)]<0,i=(e,t,n,r,i)=>{let a=[u[e],u[t],u[n],u[r]];a.some(e=>e<0)||(i?p.push(a[0],a[1],a[2],a[0],a[2],a[3]):p.push(a[0],a[2],a[1],a[0],a[3],a[2]))};r!==o[l(n+1,t,e)]<0&&i(l(n,t-1,e-1),l(n,t,e-1),l(n,t,e),l(n,t-1,e),r),r!==o[l(n,t+1,e)]<0&&i(l(n-1,t,e-1),l(n-1,t,e),l(n,t,e),l(n,t,e-1),r),r!==o[l(n,t,e+1)]<0&&i(l(n-1,t-1,e),l(n,t-1,e),l(n,t,e),l(n-1,t,e),r)}if(s){let e=e=>{for(let t=0;t<3;t++){let t=3e-4,n=f[e*3],r=f[e*3+1],i=f[e*3+2],a=d(n,r,i),o=[d(n+t,r,i)-d(n-t,r,i),d(n,r+t,i)-d(n,r-t,i),d(n,r,i+t)-d(n,r,i-t)].map(e=>e/(2*t)),s=J(a/Math.max(.2,o[0]**2+o[1]**2+o[2]**2),-.0012,.0012);for(let t=0;t<3;t++)f[e*3+t]-=o[t]*s}};for(let t=0;t<f.length/3;t++)s(f[t*3],f[t*3+1],f[t*3+2])<n&&e(t);for(let t=0;t<3;t++){let t=new Map,n=(n,r)=>{let i=n<r?n*4194304+r:r*4194304+n,a=t.get(i);if(a!==void 0)return a;let o=[0,1,2].map(e=>(f[n*3+e]+f[r*3+e])/2),c=Math.hypot(...[0,1,2].map(e=>f[n*3+e]-f[r*3+e]));return a=-1,c>s(...o)*1.45&&(a=f.length/3,f.push(...o),e(a)),t.set(i,a),a},r=[];for(let e=0;e<p.length;e+=3){let[t,i,a]=[p[e],p[e+1],p[e+2]],[o,s,c]=[n(t,i),n(i,a),n(a,t)],l=(o>=0)+(s>=0)+(c>=0);if(!l)r.push(t,i,a);else if(l===3)r.push(t,o,c,o,i,s,c,s,a,o,s,c);else{for(;l===1?o<0:c>=0;)[t,i,a,o,s,c]=[i,a,t,s,c,o];l===1?r.push(t,o,a,o,i,a):r.push(o,i,s,t,o,s,t,s,a)}}if(r.length===p.length)break;p.length=0;for(let e of r)p.push(e)}}if(c){let e=0;for(let t=0;t<p.length;t+=3)[0,1,2].every(e=>c(f[p[t+e]*3],f[p[t+e]*3+1],f[p[t+e]*3+2]))||(p[e++]=p[t],p[e++]=p[t+1],p[e++]=p[t+2]);p.length=e}}let v=e.map(e=>e.n),y=(e,n,i)=>{let a=new Map,o=t.map(t=>t.cut?9:u(t,e,n,i)),s=Math.min(...o);t.forEach((e,t)=>{if(e.cut)return;let n=Math.exp(-(o[t]-s)/(r*.55)),i=v.indexOf(e.n);a.set(i,Math.max(a.get(i)||0,n))});let c=[...a].sort((e,t)=>t[1]-e[1]).slice(0,4),l=c.reduce((e,t)=>e+t[1],0);return c.map(([e,t])=>[e,t/l])},b=f.length/3,x=n*.5;if(l||(m=new Float32Array(b*3),h=new Uint16Array(b*4),g=new Float32Array(b*4),_=new Float32Array(b)),!l)for(let e=0;e<b;e++){let[t,n,r]=[f[e*3],f[e*3+1],f[e*3+2]],i=s?Math.min(x,s(t,n,r)*.5):x,o=[d(t+i,n,r)-d(t-i,n,r),d(t,n+i,r)-d(t,n-i,r),d(t,n,r+i)-d(t,n,r-i)],c=Math.hypot(...o)||1;m.set(o.map(e=>e/c),e*3),y(t,n,r).forEach(([t,n],r)=>{h[e*4+r]=t,g[e*4+r]=n}),_[e]=a?a(t,n,r):0}let S=e=>{let t=new ao,n=e+1,r=(e,t,r)=>{let i=new t(e.length*n);for(let t=0;t<n;t++)i.set(e,t*e.length);return new va(i,r)};t.setAttribute(`position`,r(new Float32Array(f),Float32Array,3)),t.setAttribute(`normal`,r(m,Float32Array,3)),t.setAttribute(`skinIndex`,r(h,Uint16Array,4)),t.setAttribute(`skinWeight`,r(g,Float32Array,4)),t.setAttribute(`aLen`,r(_,Float32Array,1));let i=new Float32Array(b*n);for(let t=0;t<n;t++)i.fill(e?t/e:0,t*b,(t+1)*b);t.setAttribute(`aShell`,new va(i,1));let a=new Uint32Array(p.length*n);for(let e=0;e<n;e++)for(let t=0;t<p.length;t++)a[e*p.length+t]=p[t]+e*b;return t.setIndex(new va(a,1)),t.userData={N:b,L:n},t},C={},w=(e,t)=>{let{L:n}=e.userData,r=(e=>C[e]||=(()=>{let t=new Float32Array(b*3),n=new G;for(let r=0;r<b;r++)n.set(i(f[r*3],f[r*3+1],f[r*3+2],e)),t[r*3]=n.r,t[r*3+1]=n.g,t[r*3+2]=n.b;return t})())(t),a=new Float32Array(r.length*n),o=new ao;for(let e=0;e<n;e++)a.set(r,e*r.length);o.setIndex(e.index);for(let t in e.attributes)o.setAttribute(t,e.attributes[t]);return o.setAttribute(`color`,new va(a,3)),o.userData=e.userData,o},T=()=>{let t={},n=e.map(n=>{let r=new vs;r.name=n.n;let i=e.find(e=>e.n===n.p);return r.position.set(...n.at.map((e,t)=>e-(i?i.at[t]:0))),t[n.n]=r,i&&t[n.p].add(r),r});return{map:t,list:n,root:n[0]}},E=new Map,D=(e,t)=>{let n=e+`|`+t;return E.has(n)||E.set(n,O(e,t)),[...E.get(n)]},O=(e,t)=>{let n=0,r=Math.hypot(...t);for(;n<.3&&d(e[0]+t[0]/r*n,e[1]+t[1]/r*n,e[2]+t[2]/r*n)<0;)n+=4e-4;return e.map((e,i)=>e+t[i]/r*n)};return{make:S,colour:w,skeleton:T,surface:D,weigh:y,fur:a,dist:d,verts:b,raw:{P:f,I:p,nor:m,si:h,sw:g,len:_}}}var p2=e=>{let t=new ff({depthPacking:lt});return t.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed-=normal*${e};`)},t.customProgramCacheKey=()=>`inset`+e,t},m2=p2(`.016`),h2=p2(`.004`);function g2(e,{length:t=.011,density:n=420,rough:r=.85,deep:i=.58,sag:a=.35,stretch:o=1,coat:s=``,flow:c=``,atlas:l=null}={}){let u=new lf({vertexColors:!0,roughness:r,envMapIntensity:.6}),d=n.toFixed(1),f=(e,t,n)=>e.replace(`#include <${t}>`,n),p=s?`vec3 fl=flow(position); fl-=normal*dot(fl,normal)*.7; vec3 comb=normalize(normal+fl*(.35+1.05*aShell));`:`vec3 comb=normalize(normal+vec3(-.75,-${a.toFixed(2)},0.)*aShell);`;return u.onBeforeCompile=r=>{s&&(r.uniforms.uCoat={value:l}),r.uniforms.uSun=e.dir,r.uniforms.uSunC=e.color,r.vertexShader=f(f(f(r.vertexShader,`common`,`#include <common>
attribute float aShell,aLen; varying float vSh,vLn; varying vec3 vR,vWq;`+(s?` attribute vec4 aSkin; varying vec4 vSkin;`+c:``)),`begin_vertex`,`#include <begin_vertex>
      vR=position; vSh=aShell; vLn=aLen; ${s?`vSkin=aSkin;`:``} ${p} transformed+=comb*aShell*aLen*${t.toFixed(4)};`),`project_vertex`,`#include <project_vertex>
vWq=(modelMatrix*vec4(transformed,1.)).xyz;`);let a=f(r.fragmentShader,`common`,`#include <common>
      varying float vSh,vLn; varying vec3 vR,vWq; uniform vec3 uSun,uSunC; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}${s?`varying vec4 vSkin;`+c+s:``}`);a=f(a,`color_fragment`,s?`#include <color_fragment>
      if(vSh>0.&&vLn<.04) discard; float T=mix(150.,95.,smoothstep(.6,1.1,vLn)), pull=.3*vSh*smoothstep(.15,.6,vLn); vec3 tc=floor(vR*T); vec3 mid=(tc+.3+.4*vec3(h3(tc),h3(tc+7.),h3(tc+13.)))/T; vec3 root=(vR-mid*pull)/(1.-pull);
      // seen from further away several hairs share a pixel: then their average is drawn instead of a random one
      float fw=max(length(dFdx(vR)),length(dFdy(vR))), far=smoothstep(.55,1.5,fw*${d}); vec3 fd=normalize(flow(tc/T)+.35*(vec3(h3(tc+1.),h3(tc+9.),h3(tc+15.))-.5)), q=mat3(.80,.36,-.48,-.60,.48,-.64,0.,.80,.60)*(root-fd*dot(root,fd)*.85)*${d}, c=floor(q); float h=h3(c), d=length(fract(q)-.5-.22*(vec3(h3(c+3.),h3(c+5.),h3(c+9.))-.5)), rr=.74*(1.-vSh*.68), aa=clamp(fw*${d}*.6,.04,.4), cov=vSh>0.?mix(step(vSh*.86,h)*smoothstep(rr+aa,rr-aa,d),(1.-vSh*.86)*min(1.,2.*rr*rr),far):1.; if(cov<.06) discard; float w, tuft=h3(tc+2.);
      vec3 hr=transpose(mat3(.80,.36,-.48,-.60,.48,-.64,0.,.80,.60))*(c+.5)/${d}; hr+=fd*dot(hr,fd)*5.6667; float hv=h3(c+21.); if(vSh<=0.){ hv=mix(V(q*1.4),.5,.25); hr=root+(vec3(V(q+5.),V(q+17.),V(q+29.))-.5)*.0014; } else hr+=(vec3(h3(c+51.),h3(c+57.),h3(c+63.))-.5)*.0011; // the under-coat is drawn soft, single hairs stand on it
      diffuseColor.rgb=coat(hr,mix(hv,.5,far),mix(vSh/max(h,.35),.6,far*.7),max(0.,log2(fw*4200.)),w); diffuseColor.rgb*=mix(1.,mix(mix(${i.toFixed(2)},.55,w),1.05,smoothstep(0.,.8,vSh)),smoothstep(.04,.5,vLn))*(.95+.08*tuft)*mix(1.,.76+.48*V(q*.23+3.),mix(.3,.9,w))*mix(1.,.80+.36*V(q*vec3(.075)+9.),smoothstep(.2,.8,vLn)*(.45+.35*w)); // strands that lie together keep their shape when single hairs are too fine to see
      diffuseColor.rgb=diffuseColor.rgb*vSkin.a+vSkin.rgb; diffuseColor.a=cov;`:`#include <color_fragment>
      if(vSh>0.&&vLn<.04) discard; vec3 q=vR*vec3(${(n*o).toFixed(1)},${d},${d}); vec3 c=floor(q); float h=h3(c); float d=length(fract(q)-.5); if(vSh>0.&&(h<vSh*.9||d>.8*(1.-vSh*.72))) discard; float tuft=h3(floor(vR*${(n/6).toFixed(1)}+3.)); diffuseColor.rgb*=mix(1.,mix(${i.toFixed(2)},1.12,vSh),smoothstep(.04,.5,vLn))*(.88+.2*h)*(.94+.12*tuft);`),s&&(a=f(a,`normal_fragment_maps`,`#include <normal_fragment_maps>
normal=normalize(normal+((vec3(h3(c+31.),h3(c+37.),h3(c+41.))-.5)*.34+(vec3(h3(tc+4.),h3(tc+6.),h3(tc+8.))-.5)*.4)*smoothstep(.05,.5,vLn)*smoothstep(0.,.5,vSh));`)),r.fragmentShader=f(a,`opaque_fragment`,`float rim=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.); vec3 vd=normalize(vWq-cameraPosition); outgoingLight+=diffuseColor.rgb*uSunC*rim*(.1+.5*pow(max(dot(vd,uSun),0.),2.));
      #include <opaque_fragment>`)},s&&(u.alphaToCoverage=!0,u.userData.coat={coat:s,atlas:l}),u.customProgramCacheKey=()=>`fur`+[t,n,i,a,o,s.length],u}var _2=(e,t)=>[{n:`sh`+e,a:[.115,.215,t*.8],b:[.103,.13,t],ra:.036,rb:.02},{n:`el`+e,a:[.103,.13,t],b:[.118,.04,t],ra:.02,rb:.0145},{n:`wr`+e,a:[.118,.034,t],b:[.136,.016,t],ra:.0145,rb:.0158},...[-1.5,-.5,.5,1.5].map(n=>({n:`wr`+e,a:[.137,.0115,t+n*.0074],b:[.1475-Math.abs(n)*.002,.0095,t+n*.0078],ra:.0075,rb:.0066,k:.004})),{n:`hp`+e,a:[-.135,.205,t*.85],b:[-.098,.125,t*1.1],ra:.05,rb:.028},{n:`kn`+e,a:[-.098,.125,t*1.1],b:[-.162,.065,t*1.05],ra:.026,rb:.0145},{n:`hk`+e,a:[-.162,.062,t*1.05],b:[-.136,.015,t*1.05],ra:.0145,rb:.0152},...[-1.5,-.5,.5,1.5].map(n=>({n:`hk`+e,a:[-.134,.0112,t*1.05+n*.0072],b:[-.1235-Math.abs(n)*.002,.0093,t*1.05+n*.0076],ra:.0074,rb:.0065,k:.004}))],v2=[[-.195,.248,0],[-.265,.262,0],[-.335,.272,0],[-.4,.3,0],[-.448,.345,0]],y2={cell:.0062,blend:.03,bones:[{n:`hips`,at:[-.13,.225,0]},{n:`belly`,p:`hips`,at:[-.03,.232,0]},{n:`chest`,p:`belly`,at:[.07,.238,0]},{n:`neck`,p:`chest`,at:[.145,.262,0]},{n:`head`,p:`neck`,at:[.198,.308,0]},{n:`t0`,p:`hips`,at:v2[0]},{n:`t1`,p:`t0`,at:v2[1]},{n:`t2`,p:`t1`,at:v2[2]},{n:`t3`,p:`t2`,at:v2[3]},...[`L`,`R`].flatMap((e,t)=>{let n=t?-.04:.04;return[{n:`sh`+e,p:`chest`,at:[.115,.215,n]},{n:`el`+e,p:`sh`+e,at:[.103,.13,n]},{n:`wr`+e,p:`el`+e,at:[.118,.036,n]},{n:`hp`+e,p:`hips`,at:[-.135,.205,n]},{n:`kn`+e,p:`hp`+e,at:[-.098,.125,n*1.1]},{n:`hk`+e,p:`kn`+e,at:[-.162,.063,n]}]})],caps:[{n:`hips`,a:[-.155,.228,0],b:[-.05,.226,0],ra:.058,rb:.062},{n:`belly`,a:[-.05,.226,0],b:[.05,.228,0],ra:.062,rb:.061},{n:`chest`,a:[.05,.228,0],b:[.13,.242,0],ra:.061,rb:.056},{n:`neck`,a:[.14,.258,0],b:[.195,.3,0],ra:.044,rb:.039},{n:`head`,a:[.206,.327,0],b:[.221,.326,0],ra:.0425,rb:.0405,k:.022},...[1,-1].flatMap(e=>[{n:`head`,a:[.208,.324,e*.013],b:[.216,.322,e*.013],ra:.037,rb:.035,k:.016},{n:`head`,a:[.222,.307,e*.0215],b:[.234,.306,e*.017],ra:.021,rb:.017,k:.018},{n:`head`,a:[.244,.3075,e*.0085],b:[.2525,.3065,e*.0078],ra:.0125,rb:.0112,k:.009},{n:`head`,a:[.204,.355,e*.027],b:[.203,.37,e*.031],ra:.0145,rb:.009,k:.016}]),{n:`head`,a:[.232,.328,0],b:[.253,.3165,0],ra:.0165,rb:.0088,k:.014},{n:`head`,a:[.243,.2965,0],b:[.249,.2965,0],ra:.0095,rb:.0078,k:.01},...v2.slice(0,4).map((e,t)=>({n:`t`+t,a:e,b:v2[t+1],ra:.0165-t*8e-4,rb:t===3?.0125:.0157-t*8e-4,k:t?.012:.03})),..._2(`L`,.04),..._2(`R`,-.04)],fur(e,t,n){let r=Math.hypot(e-.254,t-.3305,Math.abs(n)-.0195);return e>.19&&t>.28?Math.min(J((r-.0125)*22,.02,.6),e>.235?.05+J((.262-e)*9,0,.25):1,t>.362?.35:1):e>.13&&t<.29&&t>.17?1.35:t<.05?.22:e<-.2&&t>.2?1.35:t<.12?.5:1},coat(e,t,n,r){let i=fy(e*28+7,t*24+n*30+5),a=fy(e*11+3,t*11+n*13+r.length),o=e>.19,s=t<.172+i*.022&&e>-.1&&Math.abs(n)<.045&&t>.14,c=t<.045+i*.02,l=e>.236&&t<.3135+i*.005,u=e>.12&&e<.25&&t<.285+i*.02&&t>.17&&Math.abs(n)<.04,d=Math.sin(e*95+Math.abs(n)*40+i*3.2)*.5+.5,f=(e,t,n)=>`#`+new G(e).lerp(new G(t),J(n)).getHexString(),p=Math.hypot(e-.254,t-.3305,Math.abs(n)-.0195);if(o&&p<(r===`white`?.0112:.0119))return r===`black`?986381:r===`white`?9269094:2760988;if(o&&p<.021&&t>.32&&r!==`black`&&r!==`tux`)return r===`white`?0xfaf7f0:0xeadcc4;let m=Math.sin(Math.abs(n)*420+e*60)*.5+.5,h=Math.sin((t-Math.abs(n)*.35)*330)*.5+.5,g=(o?t>.342?X(.55,.85,m):Math.abs(n)>.026?X(.6,.85,h)*.8:0:X(.52,.8,d))*X(.02,.1,t);return r===`ginger`?s||c||l||u?0xf6ead8:f(0xe0954a,0xb4622a,g*.9):r===`tabby`?l||u?0xd9cdb8:f(0x9c8b72,3879208,g):r===`silver`?l||u||s?0xf3f2ee:f(0xb5b8b8,4869456,g):r===`black`?f(1907484,2828070,i):r===`tux`?l||u||c||s||o&&Math.abs(n)<.008&&t<.36?0xf7f5f0:1776156:r===`white`?f(0xfaf8f3,0xf3eee5,a*.6):r===`cream`?f(0xefdcbd,o&&e>.23?0xc4a07c:0xe2c79d,o?X(.23,.25,e):i):r===`calico`?s||c||l||u||a<.4?0xf8f3ea:a<.6?0xd98d45:2761762:0x999999}},b2=(e,t)=>[{n:`f`+e,a:[.07,.09,t*.8],b:[.09,.012,t*.8],ra:.022,rb:.012},{n:`h`+e,a:[-.06,.08,t],b:[-.03,.045,t*1.25],ra:.05,rb:.028},{n:`h`+e,a:[-.075,.016,t*1.2],b:[.01,.013,t*1.2],ra:.014,rb:.012}],x2={cell:.006,blend:.028,bones:[{n:`body`,at:[-.05,.09,0]},{n:`chest`,p:`body`,at:[.04,.105,0]},{n:`head`,p:`chest`,at:[.1,.145,0]},{n:`earL`,p:`head`,at:[.105,.19,.016]},{n:`earR`,p:`head`,at:[.105,.19,-.016]},...[`L`,`R`].flatMap((e,t)=>[{n:`f`+e,p:`chest`,at:[.07,.09,t?-.03:.03]},{n:`h`+e,p:`body`,at:[-.06,.08,t?-.04:.04]}])],caps:[{n:`body`,a:[-.065,.098,0],b:[-.01,.1,0],ra:.075,rb:.066},{n:`chest`,a:[-.01,.1,0],b:[.07,.11,0],ra:.066,rb:.046},{n:`head`,a:[.1,.15,0],b:[.145,.138,0],ra:.037,rb:.021},{n:`body`,a:[-.145,.1,0],b:[-.15,.105,0],ra:.024,rb:.022,k:.01},...[1,-1].map(e=>({n:e>0?`earL`:`earR`,a:[.1,.18,e*.015],b:[.07,.265,e*.026],ra:.0125,rb:.0085,k:.008})),...b2(`L`,.036),...b2(`R`,-.036)],fur:(e,t)=>t>.18?.35:1,coat(e,t,n,r){let i=fy(e*30+4,t*26+n*30);if(e<-.135||t<.05&&r!==`white`)return 0xf4efe4;let a=(e,t)=>new G(e).lerp(new G(t),i).getHex();return r===`white`?a(0xffffff,0xeee7da):r===`grey`?a(9078915,6184025):a(0xa9855c,7623994)}},S2={cell:.0085,blend:.032,bones:[{n:`body`,at:[0,.03,0]},{n:`neck`,p:`body`,at:[.12,.08,0]},{n:`head`,p:`neck`,at:[.155,.2,0]}],caps:[{n:`body`,a:[-.1,.045,0],b:[.08,.035,0],ra:.066,rb:.08},{n:`body`,a:[-.16,.075,0],b:[-.225,.105,0],ra:.04,rb:.01},...[1,-1].map(e=>({n:`body`,a:[.05,.065,e*.052],b:[-.15,.08,e*.038],ra:.042,rb:.016,k:.014})),{n:`neck`,a:[.12,.08,0],b:[.15,.185,0],ra:.045,rb:.028},{n:`head`,a:[.158,.21,0],b:[.172,.212,0],ra:.037,rb:.034},...[1,-1].map(e=>({n:`head`,a:[.205,.202,e*.005],b:[.25,.192,e*.008],ra:.013,rb:.009,k:.008}))],fur:()=>.3,coat(e,t,n,r){let i=fy(e*50,t*40+n*60);return e>.202?0xe0a22e:r===`white`?i>.6?0xf1ece0:0xffffff:r===`drake`?t>.168?1923644:t>.15?0xf4f2ea:e>.07?5977126:e<-.15?2039584:i>.5?0xb9b4a9:0x9b968c:i>.52?0xa98458:6243888}},C2=[.161,.272,0],w2=[.545,.838,0],T2=[.838,-.545,0],E2=(e,t)=>Math.exp(-((e/t)**2)),e4=e=>[1,-1].flatMap(e),t4=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},n4=[.198,.308,0],r4={at:[.2362,.3322,.0152],r:.012,face:t4([.84,.08,.5]),rim:[[10.9,3],[10.2,5],[8.2,6.2],[4.5,6.9],[.9,7],[-2.2,6.4],[-5,5],[-7.1,2.8],[-8.4,-.2],[-9,-3.8],[-7.6,-5.2],[-5,-5.7],[-2.4,-5.6],[.3,-4.9],[3.9,-3.4],[7.1,-1.2],[9.7,1.1]]},i4=e=>{let t=[r4.face[0],r4.face[1],e*r4.face[2]],n=t4([-t[2]*e,0,e*t[0]]);return{E:[r4.at[0],r4.at[1],e*r4.at[2]],F:t,O:n,U:[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]].map(t=>t*e)}},a4=e=>{let t=r4.rim,n=t.length,r=(e%1+1)%1*n,i=Math.floor(r),a=r-i,o=[-1,0,1,2].map(e=>t[(i+e+n)%n]);return[0,1].map(e=>5e-4*(2*o[1][e]+(o[2][e]-o[0][e])*a+(2*o[0][e]-5*o[1][e]+4*o[2][e]-o[3][e])*a*a+(3*o[1][e]-o[0][e]-3*o[2][e]+o[3][e])*a**3))},o4=Array.from({length:90},(e,t)=>{let[n,r]=a4(t/90);return[Math.atan2(r,n),Math.hypot(n,r)]}),s4=i4(1),c4=(e,t,n)=>{let r=[e-s4.E[0],t-s4.E[1],Math.abs(n)-s4.E[2]],i=e=>r[0]*e[0]+r[1]*e[1]+r[2]*e[2],a=i(s4.O),o=i(s4.U),s=Math.atan2(o,a);if(i(s4.F)<-.006||a*a+o*o>2e-4)return!1;let c=9,l=0;for(let[e,t]of o4){let n=Math.abs(Math.atan2(Math.sin(s-e),Math.cos(s-e)));n<c&&(c=n,l=t)}return Math.hypot(a,o)<l+.0045},l4=e=>.0014+.0034*X(.3078,.3118,e)+.0033*X(.311,.3158,e),u4=(e,t)=>Math.min((l4(e)-t)*.85,.3172-.0011*(t/.0075)**2+4e-4*E2(t-.0042,.0018)-e,(e-.3066)*1.2),d4=(e,t)=>{let n=u4(e,t),r=J(((t-.0031)*.0043+(e-.3114)*.0036)/3145e-8),i=Math.hypot(t-.0031-.0043*r,e-.3114-.0036*r);return Math.max(X(.0016,.0032,n),X(3e-4,.001,n)*Math.max(X(.0026,.0016,i),X(.0016,8e-4,t)*X(.311,.309,e)))},f4=.0034,p4=[{n:`head`,e:[.198,.331,0],r:[.0415,.0308,.0365],k:.02},{n:`head`,e:[.2215,.3375,0],r:[.024,.0222,.025],k:.014},...e4(e=>[{n:`head`,e:[.2,.3485,e*.0155],r:[.021,.0145,.0165],k:.014}]),...e4(e=>[{n:`head`,e:[.213,.3225,e*.0202],r:[.0275,.0238,.0202],k:.014},{n:`head`,e:[.236,.315,e*.0128],r:[.019,.013,.0128],k:.012},{n:`head`,a:[.243,.299,e*.005],b:[.208,.3055,e*.021],ra:.0085,rb:.0156,k:.012}]),{n:`head`,a:[.237,.3368,0],b:[.2563,.3165,0],ra:.0118,rb:.0074,k:.01},...e4(e=>({n:`head`,e:r4.at.map((t,n)=>n===2?e*t:t),r:[.0112,.0112,.0112],k:.012})),{n:`head`,e:[.25,.2965,0],r:[.0102,.0066,.0092],k:.007},{n:`head`,e:[.2595,.3128,0],r:[.0068,.0062,.0076],k:.006},...e4(e=>({n:`head`,e:[.251,.3047,e*.0078],r:[.0132,.0084,.0098],k:.0045}))],m4={mid:[[`hips`,null,-.127,.2205],[`loin`,`hips`,-.0786,.2288],[`belly`,`loin`,-.0266,.2346],[`rib`,`belly`,.02,.2391],[`chest`,`rib`,.0698,.2426],[`neck`,`chest`,.1462,.2612],[`nape`,`neck`,.1714,.2958],[`head`,`nape`,.198,.308],[`t0`,`hips`,-.2087,.2587],[`t1`,`t0`,-.2326,.2525],[`t2`,`t1`,-.2696,.2563],[`t3`,`t2`,-.3102,.2697],[`t4`,`t3`,-.3431,.2739],[`t5`,`t4`,-.3733,.2898],[`t6`,`t5`,-.4088,.3099]],limb:[[`sh`,`chest`,.1113,.215,.0379],[`el`,`sh`,.1018,.141,.0351],[`wr`,`el`,.121,.036,.0402],[`hp`,`hips`,-.1265,.2028,.0394],[`kn`,`hp`,-.1035,.1424,.036],[`hk`,`kn`,-.1722,.081,.0485],[`ft`,`hk`,-.1265,.0145,.039]],trunk:[[`hips`,-.162,.2225,-.12,.2244,.0461,.0587,.852,.012],[`hips`,-.12,.2244,-.08,.216,.0587,.0699,.852,.012],[`loin`,-.08,.216,-.03,.2224,.0715,.0707,.85,.012],[`belly`,-.03,.2224,.02,.2264,.0695,.0633,.85,.012],[`rib`,.02,.2264,.07,.2238,.0637,.0598,.825,.012],[`chest`,.07,.2238,.105,.2271,.0594,.0616,.774,.012],[`chest`,.105,.2271,.138,.2432,.0616,.0474,.733,.012],[`neck`,.1462,.2612,.1714,.2958,.0374,.0411,.95,.03],[`nape`,.1714,.2958,.194,.312,.0422,.0307,.95,.02],[`t0`,-.2087,.2587,-.2326,.2525,.0131,.0111,1,.025],[`t1`,-.2326,.2525,-.2696,.2563,.0105,.0103,1,.008],[`t2`,-.2696,.2563,-.3102,.2697,.0103,.0099,1,.008],[`t3`,-.3102,.2697,-.3431,.2739,.0101,.0105,1,.008],[`t4`,-.3431,.2739,-.3733,.2898,.0107,.0089,1,.008],[`t5`,-.3733,.2898,-.4088,.3099,.0093,.0093,1,.008],[`t6`,-.4088,.3099,-.4441,.341,.0111,.0074,1,.008]],legs:[[`sh`,.1113,.215,.0379,.1066,.178,.0365,.0238,.0233,.617,.026],[`sh`,.1066,.178,.0365,.1018,.141,.0351,.0233,.0173,.785,.01],[`el`,.1018,.141,.0351,.121,.036,.0402,.0202,.0106,1,.008],[`wr`,.121,.036,.0402,.1368,.015,.0402,.0108,.0118,1.12,.008],[`wr`,.1423,.011,.0279,.1497,.0094,.0271,.0084,.008,1,.0014],[`wr`,.1423,.0122,.0361,.1531,.0106,.0358,.0084,.008,1,.0014],[`wr`,.1423,.0122,.0443,.1531,.0106,.0445,.0084,.008,1,.0014],[`wr`,.1423,.011,.0525,.1497,.0094,.0532,.0084,.008,1,.0014],[`hp`,-.1265,.2028,.0394,-.1207,.1715,.0377,.0363,.0349,.716,.024],[`hp`,-.1233,.1856,.0385,-.1147,.1675,.0377,.0492,.0492,.45,.05],[`hp`,-.1307,.1675,.0377,-.1275,.1504,.036,.0332,.0282,.62,.03],[`hp`,-.104,.188,.0367,-.084,.173,.0367,.0362,.0262,.46,.045],[`hp`,-.1207,.1715,.0377,-.1035,.1424,.036,.0349,.0288,.716,.012],[`kn`,-.1035,.1424,.036,-.1722,.081,.0485,.0276,.0088,.846,.01],[`kn`,-.1155,.1284,.036,-.1293,.0946,.0429,.026,.019,.6,.026],[`hk`,-.1722,.081,.0485,-.1245,.015,.039,.0099,.0124,1,.008],[`ft`,-.1246,.0103,.0273,-.1164,.0091,.0266,.0079,.0075,1,.0014],[`ft`,-.1246,.0113,.0351,-.114,.0101,.0349,.0079,.0075,1,.0014],[`ft`,-.1246,.0113,.0429,-.114,.0101,.0432,.0079,.0075,1,.0014],[`ft`,-.1246,.0103,.0507,-.1164,.0091,.0515,.0079,.0075,1,.0014]]},h4={sit:{y:.0814,hips:1.145,loin:-.173,belly:-.246,rib:-.212,chest:-.283,neck:.071,nape:-.155,fixed:{t0:[-.1978,-.3008,-.5127,.7794],t1:[.0406,-.2708,.1425,.9512],t2:[.0066,-.1487,.0439,.9879],t3:[.0139,-.1757,.0776,.9813],t4:[.0306,-.2295,.1287,.9643],t5:[.079,-.2614,.2785,.9208],t6:[.0256,-.1034,.2394,.9651],shL:[-.0816,-.1492,-.2222,.9601],elL:[0,0,.0163,.9999],wrL:[0,0,-.0081,1],hpL:[-.2132,.008,-.0626,.975],knL:[0,0,-.6497,.7602],hkL:[0,0,.5332,.846],ftL:[0,0,-.4198,.9076],shR:[-.1713,-.0299,-.183,.9676],elR:[0,0,-.0127,.9999],wrR:[0,0,-.1769,.9842],hpR:[-.2908,.0086,.1629,.9428],knR:[0,0,-.6408,.7677],hkR:[0,0,.3481,.9374],ftR:[0,0,-.2896,.9572]}},side:{y:.0739,hips:0,loin:0,belly:0,rib:0,chest:0,neck:0,nape:0,fixed:{hips:[.6568,.0597,.017,.7515],loin:[-.3604,-.0303,-.1305,.9231],belly:[-.1749,-.0123,-.0182,.9843],rib:[.331,-.0416,.0226,.9424],chest:[.1173,-.0859,-.0116,.9893],neck:[.0665,-.1131,-.121,.9839],nape:[-.1449,.0358,-.154,.9767],head:[-.1428,.2205,.2139,.9409],t0:[.069,.2035,.0447,.9756],t1:[.1394,-.1477,-.0021,.9792],t2:[.1447,-.1233,.0661,.9795],t3:[.1795,-.1388,-.035,.9733],t4:[.1492,-.1581,-.0056,.9761],t5:[.0841,-.1317,-.024,.9874],t6:[.1206,-.1001,.1151,.9809],shL:[.2499,.0815,-.2256,.9381],elL:[-.0116,.1738,.318,.932],wrL:[-.283,-.0501,-.6043,.7431],hpL:[.2965,.2224,-.2848,.884],knL:[-.1321,.0218,.1776,.975],hkL:[-.0834,-.2269,-.0609,.9684],ftL:[.081,-.1296,-.0557,.9867],shR:[-.2641,.182,.3877,.8642],elR:[.0716,.0582,.1505,.9843],wrR:[.0206,.0762,-.1272,.9887],hpR:[-.1643,-.2556,-.3981,.8656],knR:[-.01,-.0265,.306,.9516],hkR:[-.1283,-.0773,-.3292,.9323],ftR:[-.023,.0476,.2433,.9685]}}},g4={...y2,cell:.0042,bones:[...m4.mid.map(([e,t,n,r])=>({n:e,p:t,at:[n,r,0]})),...[`L`,`R`].flatMap((e,t)=>m4.limb.map(([n,r,i,a,o])=>({n:n+e,p:r.length>2?r:r+e,at:[i,a,t?-o:o]})))],caps:[...m4.trunk.map(([e,t,n,r,i,a,o,s,c])=>({n:e,a:[t,n,0],b:[r,i,0],ra:a,rb:o,w:s,k:c})),...[`L`,`R`].flatMap((e,t)=>m4.legs.map(([n,r,i,a,o,s,c,l,u,d,f])=>({n:n+e,a:[r,i,t?-a:a],b:[o,s,t?-c:c],ra:l,rb:u,w:d,k:f}))),...p4],hole:c4,sculpt(e,t,n,r){if(e<.232||t>.319||t<.29||(f4&&e>.254&&Math.abs(n)<.01&&(r+=f4*d4(t,Math.abs(n))),t>.31))return r;let i=Math.abs(n),a=X(.236,.244,e);return r+a*(5e-4*E2(t-(.3036-.0046*X(0,.0065,i)+.0055*X(.0085,.022,i)),8e-4)*X(.024,.017,i)+5e-4*E2(n,7e-4)*X(.3015,.304,t))},fine(e,t,n){return e>.255&&t>.305&&t<.319&&Math.abs(n)<.0095?75e-5:e>.17&&t>.283?e>.236&&t<.322?.0011:e>.225?.0016:.0026:t<.024?e>.13||e>-.135&&e<-.1?.0014:.0024:.0042},fur(e,t,n){let[r,i]=[(e-C2[0])*w2[0]+(t-C2[1])*w2[1],(e-C2[0])*T2[0]+(t-C2[1])*T2[1]];if(e>.176&&t>.29&&r>0){let r=Math.hypot(e-.264,t-.312,n),i=Math.hypot(e-.245,t-.3325,Math.abs(n)-.0195);return Math.min(.05+.23*X(.012,.062,r)+.14*X(.31,.335,.645-t)*X(.05,.075,r),.035+J((i-.0115)*26,0,1))}let a=y2.fur(e,t,n);return e<-.2&&(a=1.05*X(-.452,-.425,e)+.12),t<.05&&(a=.05+.2*X(.004,.012,t)*(t<.022&&(e>.136||e>-.13&&e<0)?.62:1)),e<.19&&e>.1&&(a=Math.min(a,.9),Math.abs(r)<.0075?a=.12:i>.015&&r<0&&r>-.055&&Math.abs(n)<.045&&(a=.5)),a},coat:()=>0xf6f1e8};function _4(e,t,n,{len:r,bare:i,layers:a=10,closed:o=!1,shut:s=[]}){let c=o?e:e+1,l=c*(t+1),u=a+1,d=new Float32Array(l*3*u),f=d.slice(),p=new Float32Array(l*u),m=p.slice(),h=new Float32Array(l*4*u),g=[],_=new ao,v=r=>{let i=new Float32Array(l*3),a=new Float32Array(l*3);for(let a=0;a<c;a++)for(let o=0;o<=t;o++)i.set(n(a/e,o/t,r),(a*(t+1)+o)*3);let o=new ao;return o.setAttribute(`position`,new va(i,3)),o.setIndex(g),o.computeVertexNormals(),a.set(o.attributes.normal.array),[i,a]};for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,i=(n+1)%c*(t+1)+e;g.push(r,i,r+1,r+1,i,i+1)}let[y,b]=v(0),x=[];for(let n=0;n<u;n++){d.set(y,n*l*3),f.set(b,n*l*3),m.fill(n/a,n*l,(n+1)*l);for(let e of g)x.push(e+n*l);for(let a=0;a<c;a++)for(let o=0;o<=t;o++){let s=n*l+a*(t+1)+o,c=i(a/e,o/t);p[s]=r(a/e,o/t,y.subarray((a*(t+1)+o)*3)),h.set([c[0]*c[3],c[1]*c[3],c[2]*c[3],1-c[3]],s*4)}}let S=(e,t,n)=>_.setAttribute(e,new va(t,n));if(S(`position`,d,3),S(`normal`,f,3),S(`aLen`,p,1),S(`aShell`,m,1),S(`aSkin`,h,4),S(`color`,new Float32Array(l*3*u).fill(1),3),_.setIndex(x),_.userData.L=u,s.length){_.morphTargetsRelative=!0;let e=s.map(e=>{let[t,n]=v(e),r=new Float32Array(d.length),i=r.slice();for(let e=0;e<u;e++)for(let a=0;a<l*3;a++)r[e*l*3+a]=t[a]-y[a],i[e*l*3+a]=n[a]-b[a];return[new va(r,3),new va(i,3)]});_.morphAttributes.position=e.map(e=>e[0]),_.morphAttributes.normal=e.map(e=>e[1])}return _}var v4=e=>{let t=new G(e);return[t.r,t.g,t.b]};function y4(e,t){let n=r4.r,r=r4.rim.length,{E:i,F:a,O:o,U:s}=i4(t),c=e=>t>0?e:1-e,l=Array.from({length:76},(e,t)=>a4(t/76)),u=l.filter((e,t)=>t/76>9/r),d=e=>{let t=0,n=0;for(let[r,i]of u){let a=E2(r-e,.0012)+1e-9;t+=a,n+=a*i}return n/t+.0011},f=l.map((e,t)=>{let[n,r]=[l[(t+1)%76],l[(t+76-1)%76]],i=Math.hypot(n[0]-r[0],n[1]-r[1])||1;return[(n[1]-r[1])/i,(r[0]-n[0])/i]}),p=f.map((e,t)=>{let n=0,r=0;for(let e=-2;e<=2;e++){let i=f[(t+e+76)%76];n+=i[0]*(3-Math.abs(e)),r+=i[1]*(3-Math.abs(e))}let i=Math.hypot(n,r)||1;return[n/i,r/i]}),m=[-7e-4,0,5e-4,.0011,.0019,.003,.0044,.006,.0078,.0098],h=(e,t,n)=>i.map((r,i)=>r+o[i]*e+s[i]*t+a[i]*n),g=new Map,_=(t,n)=>{let r=Math.round(t*2e4)*4096+Math.round(n*2e4);if(g.has(r))return g.get(r);let i=.017;for(;i>-.02&&e.dist(...h(t,n,i))>0;)i-=2e-4;return g.set(r,i),i},v=(e,t,r)=>{let i=Math.round(c(e)*76)%76,a=Math.round(t*9),[o,s]=l[i],u=Math.hypot(o,s),f=m[a],g=.65*X(.001,.008,f),v=p[i][0]*o+p[i][1]*s<0?-1:1,y=t4([Y(p[i][0]*v,o/u,g),Y(p[i][1]*v,s/u,g)]),b=o+y[0]*f,x=s+y[1]*f;x+=r*(d(o)-s)*(1-J(f/.0098))**1.3;let S=n+[-2e-4,7e-4,.0011,.0012,.0012,.0011,8e-4,4e-4,-5e-4,-.0015][a],C=b*b+x*x,w=C<S*S?Math.sqrt(S*S-C):-Math.sqrt(C-S*S)*2,T=a<2?-9:_(b,x),E=Math.max(.004-Math.abs(w-T),0)/.004;return h(b,x,Math.max(w,T)+E*E*E*.004/6-(a===9?9e-4:a===8?3e-4:0))},y=v4(t>0?4863277:1511695),b=v4(0xb98078),x=t>0?.45:1.15;return _4(76,9,v,{closed:!0,shut:[.5,1],len:(t,n,r)=>n<.3?0:e.fur(...r)*X(.3,.6,n),bare:(e,n)=>{let r=Math.round(n*9),[i,a]=l[Math.round(c(e)*76)%76],o=X(-.0055,-.0085,i),s=a<0?1:.75;return[...y.map((e,n)=>Y(e,b[n],o*(t>0?.75:.15))),[1,1,t>0?.72:.95,.5*x*s+.35*o,.12*x*s+.45*o,.3*o,.12*o,0,0,0][r]]}})}var b4={1:[[[.212,.3635,.0165],[.212,.3682,.0188],[.211,.3761,.0262],[.2095,.3855,.0338],[.207,.3912,.0405],[.205,.3932,.0442],[.2035,.3937,.0478]],[[.197,.333,.0405],[.196,.3385,.0442],[.194,.3467,.0477],[.1935,.3583,.0502],[.195,.3689,.0533],[.198,.3799,.0543],[.2005,.3885,.0532],[.2022,.3923,.0514],[.2035,.3937,.0478]]],[-1]:[[[.212,.363,.0145],[.212,.3676,.0162],[.211,.3732,.023],[.2095,.3795,.0335],[.207,.3828,.0425],[.2035,.3827,.0502]],[[.197,.333,.0405],[.196,.3405,.0433],[.194,.3509,.046],[.1945,.3581,.0477],[.197,.3684,.0502],[.2,.3775,.0524],[.202,.3811,.0521],[.2035,.3827,.0502]]]},x4=[.203,.357,.031];function S4(e){let[t,n]=b4[e].map(e=>new wl(e.map(e=>new U(...e)))),r=new U,i=new U;return{at:(a,o,s=0,c=0)=>{t.getPoint(o,r),n.getPoint(o,i);let l=a*2-1,u=r.distanceTo(i),d=Math.max(0,1-l*l)**.7*u*(.42-.16*o)+s,f=a+.06*Math.sin(a*Math.PI);return[Y(r.x,i.x,f)-d*.86,Y(r.y,i.y,f)-d*.3*(1-o)+c,e*(Y(r.z,i.z,f)-d*.36)]},M:t,L:n}}function C4(e,t,n,r,i){let a=t.head,o=new ri;o.position.set(...n4.map(e=>-e)),a.add(o);let s=(e,t,n=o)=>{let r=new os(e,t);return r.receiveShadow=!0,n.add(r),r},c={lids:[],ears:[],eyes:[]},l=C4.made||={lids:{},ears:{}};for(let t of[1,-1]){let i=s(l.ball||=new Sd(r4.r,40,30),r);i.position.set(r4.at[0],r4.at[1],t*r4.at[2]),i.scale.z=t,i.userData.rest=[-t*.4,.25],i.rotation.set(0,-t*.4,.25,`YZX`),c.eyes.push(i),c.lids.push(s(l.lids[t]||=y4(e,t),n.patch));let a=x4.map((e,n)=>n===2?e*t:e),u=new ri,d=new ri;u.position.set(...a),d.position.set(...a.map(e=>-e)),u.add(d),o.add(u),c.ears.push([u,t,0]);let f=l.ears[t]||=(()=>{let e=S4(t),n=t>0,r=e=>n?1-e:e,i=_4(34,30,(t,n)=>e.at(r(t),n,.0011*Math.min(1,6*t*(1-t)+.1),1),{layers:12,len:(e,t)=>.2*(1-.65*t)*X(.03,.16,e*(1-e))*X(1,.93,t),bare:(e,t)=>[0,0,0,0]}),a=(e,n)=>[(640+(t<0?192:0)+4+e*184)/1024,(516+(1-n)*184)/1024],o=e3(34,30,(t,r)=>e.at(n?t:1-t,r),(e,t)=>a(n?e:1-e,t));{let t=o.attributes.position,n=o.attributes.normal,r=e.at(.5,.3,.004),i=e.at(.5,.3),a=n.getX(536)*(i[0]-r[0])+n.getY(536)*(i[1]-r[1])+n.getZ(536)*(i[2]-r[2])>0?1:-1;for(let e=0;e<=34;e++){let r=7e-4*a*X(0,.12,e/34*(1-e/34));for(let i=0;i<=30;i++){let a=e*31+i;t.setXYZ(a,t.getX(a)+n.getX(a)*r,t.getY(a)+n.getY(a)*r,t.getZ(a)+n.getZ(a)*r)}}}let s=e3(22,12,(t,n)=>{let r=.17+.2*t,i=Math.sin(t*Math.PI)**.5,a=n*Z,o=e.at(.965,r,-.0012),s=t4(e.at(.8,r,-.0012).map((e,t)=>e-o[t]));return[o[0]+(.0011*Math.sin(a)+6e-4)*i+s[0]*Math.cos(a)*.0017*i,o[1]+s[1]*Math.cos(a)*.0017*i,o[2]+s[2]*Math.cos(a)*.0017*i]},(e,t)=>a(.93+.03*Math.cos(t*Z),.17+e*.2)),c=[],l=[],u=uy(t+5),d=new G;for(let t=0;t<1300;t++){let n=t<420,r=n?u()*.13+.02:.04+.62*u()**1.2,i=n?.08+u()*.62:.02+.4*u()**1.7,a=(n?u.range(.008,.016):u.range(.009,.0175))*(1-r*.6),o=e.at(i,r,-4e-4),s=t4(e.at(Math.min(.96,i+(n?u.range(-.1,.18):.4)),r+(n?.3:.12+u()*.12),n?-.009:-.007).map((e,t)=>e-o[t])),f=u.range(8e-4,.002);d.set(u.pick([0xd6c3a6,0xb79c7c,0xe4d6bf,8677711,6113334])).multiplyScalar(u.range(.28,.6));let p=o;for(let e=1;e<=3;e++){let t=e/3,n=o.map((e,n)=>e+s[n]*a*t+[f*t*t,-f*.6*t*t,0][n]),r=75e-6*(1-(e-1)/3),i=75e-6*(1-t);c.push(p[0],p[1]-r,p[2],p[0],p[1]+r,p[2],n[0],n[1]+i,n[2],p[0],p[1]-r,p[2],n[0],n[1]+i,n[2],n[0],n[1]-i,n[2]);for(let e=0;e<6;e++)l.push(d.r,d.g,d.b);p=n}}let f=new ao;return f.setAttribute(`position`,new K(c,3)),f.setAttribute(`normal`,new K(c.map((e,n)=>[.75,.55,.35*t][n%3]),3)),f.setAttribute(`color`,new K(l,3)),{back:i,inner:o,pocket:s,hairs:f}})();s(f.back,n.patch,d).position.y=-1;for(let e of d.children)e.castShadow=!0;s(f.inner,n.ear[t],d),s(f.pocket,n.ear[t],d),s(f.hairs,n.hair,d)}return s(l.nose||=function(e){let t=[],n=[],r=[],i=[],a=new G,o=new G(0xcf9c90),s=new G(0xc67d6e),c=new G(3938839),l=new G(0xc48377),u=(t,n)=>{let r=.272;for(;r>.23&&e.dist(r,t,n)>0;)r-=1e-4;return r};f4=0;for(let e=0;e<=64;e++)for(let r=0;r<=52;r++){let d=(e/64*2-1)*.0088,f=.3062+r/52*.0118,p=Math.abs(d),m=u4(f,p),h=X(-4e-4,8e-4,m),g=J(((p-.0031)*.0043+(f-.3114)*.0036)/3145e-8),_=Math.hypot(p-.0031-.0043*g,f-.3114-.0036*g-5e-4*Math.sin(g*Math.PI)),v=Math.exp(-(((p-.0032)/.00125)**2)-((f-.3115)/95e-5)**2),y=Math.exp(-((_/42e-5)**2))*(1-.75*g),b=E2(d,35e-5)*X(.3125,.3095,f);i.push(m),t.push(u(f,d)+Y(-.0012,.0011,h)+5e-4*h*E2(p-.0048,.0018)*E2(f-.3146,.0016)-.0018*v-8e-4*y-5e-4*b+7e-5*h*(fy(d*4200,f*4200)-.5),f,d),a.copy(o).lerp(s,X(.3125,.3085,f)*.8).lerp(l,J(.75-m*700,0,.75)+.12*fy(d*900+3,f*900)).lerp(c,J(v*1.05+y*.75+b*.5)),n.push(a.r,a.g,a.b)}f4=.0034;for(let e=0;e<64;e++)for(let t=0;t<52;t++){let n=e*53+t,a=n+52+1;Math.max(i[n],i[n+1],i[a],i[a+1])>-2e-4&&r.push(n,n+1,a,n+1,a+1,a)}let d=new ao;return d.setAttribute(`position`,new K(t,3)),d.setAttribute(`color`,new K(n,3)),d.setIndex(r),E4(d)}(e),n.nose),s(l.whiskers||=function(e){let t=[],n=[],r=[],i=uy(21),a=(e,i,a,o,s,c)=>{let l=t=>{let n=e.map((e,n)=>e+i[n]*a*t-(n===1?o*t*t:0)),r=s*(1-t)**.8+8e-6;return[0,1,2].map(e=>{let t=e/3*Z,a=[.35*Math.cos(t),Math.sin(t),.94*Math.cos(t)*(Math.abs(i[0])>.7?1:.4)];return[n.map((e,t)=>e+a[t]*r),a]})},u=l(0);for(let e=1;e<=10;e++){let i=l(e/10);for(let e=0;e<3;e++){let a=(e+1)%3;for(let[o,s]of[u[e],i[e],u[a],u[a],i[e],i[a]])t.push(...o),n.push(...s),r.push(c,c,c*.97)}u=i}};for(let t of[1,-1]){for(let n=0;n<4;n++)for(let r=0;r<5;r++){if(n===3&&r>3)continue;let o=.3088-n*.0026+i.range(-4e-4,4e-4),s=t*(.0095+r*.0018+i.range(-4e-4,4e-4));a(e.surface([.247,o,s*.55],[1,0,s*28]),t4([.24-(.05+r*.13+i.range(-.06,.06)),.24-n*.17+i.range(-.07,.07),t]),i.range(.03,.045)+(n===1||n===2?.014:0)+(r>1?.008:0),i.range(.005,.013),i.range(5e-5,8e-5),i.range(.8,1))}for(let n=0;n<5;n++)a(e.surface([.23,.342,t*(.008+n*.0014)],[.7,.8,t*.15]),t4([.5-n*.12,1,t*(.15+n*.16)]),i.range(.018,.034),i.range(.002,.006),6e-5,.95)}let o=new ao;for(let[e,i]of[[`position`,t],[`normal`,n],[`color`,r]])o.setAttribute(e,new K(i,3));return o}(e),n.hair),c}new U;var w4=(()=>{let e;return()=>e||=(()=>{let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#8d8d8d`,t.fillRect(0,0,256,256),t.lineCap=`round`;for(let e=-1;e<=8;e++)for(let n=0;n<8;n++)for(let r of[-1,1])for(let[i,a]of[[.44,70],[.34,88],[.18,98]])t.strokeStyle=`hsl(0 0% ${a}%)`,t.lineWidth=32*i,t.beginPath(),t.moveTo((n+.5+r*.3)*32,e*32),t.quadraticCurveTo((n+.5+r*.24)*32,(e+.6)*32,(n+.5+r*.07)*32,(e+1)*32),t.stroke();let n=new al(e);n.wrapS=n.wrapT=nr,n.colorSpace=ut,n.anisotropy=8;let r=new al(e);return r.wrapS=r.wrapT=nr,r.anisotropy=8,{m:n,b:r}})()})(),T4=(e,t=1)=>{let{m:n,b:r}=w4(),[i,a]=[n,r].map(e=>{let n=e.clone();return n.repeat.set(t,t),n.needsUpdate=!0,n});return new uf({color:e,map:i,bumpMap:a,bumpScale:1.6,roughness:.92,sheen:.7,sheenRoughness:.55,sheenColor:new G(e).lerp(new G(0xffffff),.5),side:2})},E4=e=>{e.computeVertexNormals();let t=e.attributes.normal,n=e=>t.getX(e)**2+t.getY(e)**2+t.getZ(e)**2<.25;for(let r=0;r<3;r++)for(let r=0;r<e.index.count;r+=3){let i=[0,1,2].map(t=>e.index.getX(r+t)),a=i.find(e=>!n(e));if(a!==void 0)for(let e of i)n(e)&&t.setXYZ(e,t.getX(a),t.getY(a),t.getZ(a))}return e},e3=(e,t,n,r)=>{let i=[],a=[],o=[];for(let o=0;o<=e;o++)for(let s=0;s<=t;s++)i.push(...n(o/e,s/t)),a.push(...r(o/e,s/t));for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,i=r+t+1;o.push(r,i,r+1,r+1,i,i+1)}let s=new ao;return s.setAttribute(`position`,new K(i,3)),s.setAttribute(`uv`,new K(a,2)),s.setIndex(o),E4(s)};function t3(e){let t=(e,t,n)=>[C2[0]+w2[0]*t+T2[0]*n,C2[1]+w2[1]*t+T2[1]*n,e],n=[],r=(n,r)=>{let i=[T2[0]*Math.cos(n),T2[1]*Math.cos(n),Math.sin(n)],a=t(0,r,0),o=e.surface(a,i);return Math.hypot(...o.map((e,t)=>e-a[t]))},i=[-.0075,0,.0075].map(e=>{let t=Array.from({length:72},(t,n)=>r(n/72*Z,e));return t.map((e,n)=>(t[(n+72-1)%72]+2*t[n]+t[(n+1)%72])/4)}),a=(e,t)=>{let n=e*72,r=Math.floor(n)%72,a=n-Math.floor(n),o=e=>Y(e[r],e[(r+1)%72],a),s=J(t/.0075,-1,1);return Y(o(i[1]),o(s<0?i[0]:i[2]),Math.abs(s))},o=t=>{let r=t.attributes.position,i=r.count,a=new Uint16Array(i*4),o=new Float32Array(i*4);for(let t=0;t<i;t++)e.weigh(r.getX(t),r.getY(t),r.getZ(t)).forEach(([e,n],r)=>{a[t*4+r]=e,o[t*4+r]=n});t.setAttribute(`skinIndex`,new va(a,4)),t.setAttribute(`skinWeight`,new va(o,4)),n.push(t)};o(e3(144,16,(e,n)=>{let r=e*Z,i=n*Z,o=Math.sin(i)*.0066+6e-4*Math.sin(r*5+1),s=a(e%1,o)+.0034+Math.cos(i)*.0032;return t(Math.sin(r)*s,o,Math.cos(r)*s)},(e,t)=>[+t,e*4.6]));let s=a(0,0),c=(n,r)=>(i,a)=>{let o=a*2-1,c=.0035*i*i,l=.8+o*.5*X(-.15,.55,i),u=.0035+.0485*i*(1-.12*o*o+.03*Math.sin(o*5+n)),d=n*(Math.sin(l)*u+.0025),f=-Math.cos(l)*u-o*.0042*(1-i)*-1-c,p=s+.0065+.0035*Math.sin(Math.PI*Math.min(1,i*1.05))+.0031*Math.cos(o*Math.PI*3+.4*n)*i**.6*(1-.25*i);for(let n=0;n<80&&e.dist(...t(d,f,p))<.0085;n++)p+=8e-4;for(let r=0;r<80&&i>.2&&e.dist(...t(d,f,p-8e-4))>.0125+.0026*Math.cos(o*Math.PI*3+.4*n);r++)p-=8e-4;let m=Math.max(Math.abs(o),i>.88?(i-.88)/.12:0);return t(d,f,p+(r?-1:1)*.0027*Math.sqrt(Math.max(0,1-m**4)))};for(let e of[-1,1])for(let t of[0,1])o(e3(34,46,c(e,t),(e,t)=>[t*1.7,e*1.5]));return o(e3(28,28,(e,n)=>{let r=e*Z,i=(n-.5)*Math.PI,a=Math.max(0,Math.cos(i))**.4;return t(Math.cos(r)*.0088*a,Math.sin(i)*.0118,s+.0072+Math.sin(r)*.0074*a)},(e,t)=>[e*1.5,t*.85])),n}function n3(e,t,n){let r=T4(0xf7cbca);n&&(r.onBeforeCompile=e=>{e.uniforms.uSunC=n.color,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSunC;`).replace(`#include <opaque_fragment>`,`outgoingLight+=diffuseColor.rgb*vec3(1.,.8,.76)*uSunC*.13*(1.-smoothstep(.12,.6,dot(outgoingLight,vec3(.33))));
#include <opaque_fragment>`)});let i=new ri;i.name=`bow`,t.add(i);for(let n of n3.made||=t3(e)){let e=new _s(n,r);e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,i.add(e),e.bind(t.skeleton,t.bindMatrix)}return i}var r3=e=>{if(!e.nose)return;let t=t=>({back:e[`back`+t],inner:e[`inner`+t],pocket:e[`pocket`+t],hairs:e[`hairs`+t]});C4.made={lids:{1:e.lid1,[-1]:e[`lid-1`]},ears:{1:t(1),[-1]:t(-1)},nose:e.nose,whiskers:e.whiskers},n3.made=Object.keys(e).filter(e=>e.startsWith(`bow`)).sort().map(t=>e[t])},Q={x:-166,z:206},i3={x:-146,z:206,size:220},a3={u0:-3.4,u1:3.4,v0:-8,v1:8},o3={u0:3.4,u1:6.9,v0:-2.7,v1:-.4},s3={u0:6.9,u1:12.1,v0:-7,v1:1.4},c3=[{w:1.7,p:[[5.2,.4],[5.6,5],[8,10],[14,14],[24,17],[38,20],[58,30],[76,42]]},{w:1.25,p:[[8,10],[5,16],[1,20],[-6,24],[-13,30],[-16,40]]},{w:1.25,p:[[24,17],[28,8],[27,-4],[20,-14],[9,-19],[-2,-19],[-12,-22]]},{w:1.1,p:[[27,-4],[38,-8],[50,-14]]},{w:1.1,p:[[-8.6,2],[-20,3],[-34,1],[-50,2]]},{w:1.1,p:[[-8.6,-6],[-12,-14],[-12,-22],[-20,-30]]}],l3={u:-3,v:-31,r:8.2},u3={u:6,v:34,r:15},d3={u:45,v:-22,r:15},f3={u:38,v:7},p3={u:-19.5,v:13,r:4.6},m3=(e,t,n,r)=>{let i=r[0]-n[0],a=r[1]-n[1],o=J(((e-n[0])*i+(t-n[1])*a)/(i*i+a*a));return Math.hypot(e-n[0]-i*o,t-n[1]-a*o)},h3=[[60,30.5,.06],[66,25,.7],[77,14,1.7],[86,0,2.7],[88,-16,3.6],[79,-32,3.7],[63,-44,3.2],[44,-51,2.6],[25,-53,1.9],[9,-48,1.1],[-3,-44,.6],[-14,-38,.25],[-19,-31.5,.05]];function g3(e,t){let n=99;for(let r of c3)for(let i=1;i<r.p.length;i++)n=Math.min(n,m3(e,t,r.p[i-1],r.p[i])-r.w/2);return n+(py(e*1.7,t*1.7,2)-.5)*.28}function _3(e,t){let n=Math.atan2(t-l3.v,e-l3.u),r=l3.r*(1+.16*Math.sin(n*2+.6)+.09*Math.sin(n*3+2));return Math.hypot((e-l3.u)*.82,t-l3.v)-r}var v3=(e,t,n,r=0)=>Math.max(n.u0-r-e,e-n.u1-r,n.v0-r-t,t-n.v1-r),y3={u0:-8.4,u1:-3.4,v0:-8,v1:11.4},b3={u0:-3.4,u1:3.4,v0:8,v1:11.4},x3=(e,t)=>Math.min(v3(e,t,a3),v3(e,t,o3),v3(e,t,s3),v3(e,t,y3),v3(e,t,b3),Math.hypot(e-p3.u+1.5,t-p3.v)-1.22),S3=[{u:15.6,v:17.4,a:3.4,b:1.4},{u:5.4,v:-11.4,a:5,b:1.1},{u:29.8,v:23.2,a:4.4,b:1.7},{u:45,v:21,a:4.2,b:1.5},{u:52,v:31,a:4,b:1.6},{u:25.4,v:10.8,a:1.3,b:3.2},{u:24.4,v:-11.6,a:1.6,b:2.2},{u:14.8,v:-18.6,a:3.4,b:1.1},{u:3.2,v:-16.6,a:3.8,b:1.1},{u:-8,v:-17,a:2,b:2.6},{u:-19,v:6,a:4.6,b:1.2},{u:-30,v:-1.8,a:5,b:1.2},{u:-40,v:3.2,a:5,b:1.1},{u:-10.4,v:29,a:1.2,b:3.4},{u:-3,v:26,a:1.7,b:1.2},{u:38,v:-4.6,a:4,b:1.1},{u:44,v:8,a:1.3,b:3.6},{u:13.6,v:-2.5,a:1.1,b:5},{u:2,v:13.4,a:4.6,b:1.1},{u:10.2,v:5,a:2.4,b:2.4},{u:18,v:11,a:4.2,b:1.5},{u:21,v:22,a:4.6,b:1.9},{u:9,v:-14.6,a:6.4,b:1.7},{u:21.5,v:-6,a:1.9,b:4.2},{u:-11,v:19,a:2.6,b:1.8},{u:33,v:13,a:3.6,b:1.3},{u:-22.8,v:10.2,a:1.1,b:.8},{u:-22.6,v:15.9,a:1.2,b:.8},{u:31.5,v:-3,a:1.4,b:3}],C3=(e,t)=>{let n=99;for(let r of S3)n=Math.min(n,(Math.hypot((e-r.u)/r.a,(t-r.v)/r.b)-1)*Math.min(r.a,r.b));return n};function w3(e){let t=new Uint8Array(e),n=0,r=e=>t.subarray(n,n+=e),i=e=>{let t=e*e,n=r(t),i=r(t),a=new Int32Array(t),o=new Float32Array(t);for(let r=0;r<t;r++){let t=n[r]|i[r]<<8,s=r%e,c=r>=e;a[r]=(t>>1^-(t&1))+(s?a[r-1]:0)+(c?a[r-e]:0)-(s&&c?a[r-e-1]:0),o[r]=a[r]*.002}return o},a=i(768),o=i(441),s=new Uint8Array(2359296);for(let e=0;e<4;e++){let t=r(589824),n=0;for(let r=0;r<t.length;r++)s[r*4+e]=n=n+t[r]&255}return{H:a,Y:o,M:s,near:r(194481),far:t.subarray(n)}}var T3=Object.fromEntries(Object.entries({0:7301708,1:5003818,2:7039541,3:7635516,4:0x9a9a4e,5:0x9a7f66,6:0xc9b48e,7:6189904,8:4868660}).map(([e,t])=>[e,new G(t)])),E3=class e extends os{constructor(){let t=e.SkyShader,n=new sf({name:t.name,uniforms:rf.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new ll(1,1,1),n),this.isSky=!0}};E3.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var e6=e=>new G(e),t6=[[-18,e6(1056051),e6(9415128),0],[-6,e6(2831696),e6(0xd08a6a),0],[0,e6(0xb98a72),e6(0xff9a55),.5],[6,e6(0xd8b592),e6(0xffb878),2],[18,e6(0xc9cfcd),e6(0xffe0b8),3.4],[50,e6(0xb7cddb),e6(0xfff3e2),4.2],[90,e6(0xb7cddb),e6(0xfff6ea),4.4]],n6=class{constructor(e,t,n){this.renderer=e,this.scene=t,this.lat=n.map.lat0*Math.PI/180,this.sun=new U,this.light=new am(0xffffff,3),this.light.castShadow=!0;let r=this.light.shadow;r.camera.near=1,r.camera.far=320,r.bias=-25e-5,r.normalBias=.035,r.radius=2.5,this.hemi=new hp(0xbfd4e6,7170634,.4),t.add(this.light,this.light.target,this.hemi),this.sky=new E3,this.sky.scale.setScalar(9e3),t.add(this.sky),this.sky2=new E3,this.sky2.scale.setScalar(100),this.envScene=new fi,this.envScene.add(this.sky2),this.floor=new os(new dl(60,24).rotateX(-Math.PI/2).translate(0,-3,0),new xo),this.envScene.add(this.floor),this.nightDome=new os(new Sd(60,16,12),new xo({color:726568,side:1,transparent:!0,blending:2,depthWrite:!1})),this.envScene.add(this.nightDome);for(let e of[this.sky,this.sky2]){let t=e.material.uniforms;t.turbidity.value=6,t.rayleigh.value=2,t.mieCoefficient.value=.004,t.mieDirectionalG.value=.82,t.cloudCoverage&&(t.cloudCoverage.value=.42,t.cloudDensity.value=.45,t.cloudElevation.value=.55)}for(let e of[this.sky,this.sky2])e.material.fragmentShader=e.material.fragmentShader.replace(/gl_FragColor = vec4\( (\w+), 1\.0 \);/,`float lum=dot($1,vec3(.3,.59,.11)); float el=clamp(normalize(vWorldPosition-cameraPosition).y,0.,1.); vec3 dk=mix(vec3(.030,.052,.105),vec3(.007,.015,.045),pow(el,.45)); gl_FragColor=vec4(min(mix(vec3(lum),$1,SAT)*GAIN,vec3(CAP))*(1.-uNight*.85)+dk*uNight,1.);`).replace(`void main() {`,`uniform float uNight; void main() {`).replace(`GAIN`,e===this.sky?`1.05`:`1.`).replace(`SAT`,e===this.sky?`.96`:`.6`).replace(`CAP`,e===this.sky?`3.4`:`6.`);for(let e of[this.sky,this.sky2])e.material.uniforms.uNight={value:0};this.sky2.material.uniforms.showSunDisc&&(this.sky2.material.uniforms.showSunDisc.value=!1);let i=uy(77),a=[],o=[];for(let e=0;e<2600;e++){let e=i()*6.283,t=i.range(.02,1),n=Math.sqrt(1-t*t),r=i()**5*.9+.1;a.push(Math.cos(e)*n*4e3,t*4e3,Math.sin(e)*n*4e3);let s=i();o.push(r*(.8+s*.2),r*.92,r*(1.1-s*.25))}let s=new ao;s.setAttribute(`position`,new K(a,3)),s.setAttribute(`color`,new K(o,3)),this.stars=new nl(s,new wc({size:2.4,sizeAttenuation:!1,vertexColors:!0,transparent:!0,fog:!1,depthWrite:!1,blending:2})),t.add(this.stars),this.moonDir=new U(-.55,.62,.35).normalize(),this.moon=new os(new Sd(38,24,16),new xo({color:e6(0xfff4dc).multiplyScalar(2.2),fog:!1})),t.add(this.moon),t.fog=new di(0xffffff,26e-5),this.pm=new _h(e),this.hour=-1,this.extent=0,this.setShadow(4096,62)}setShadow(e,t){let n=this.light.shadow;n.mapSize.set(e,e),n.map?.dispose(),n.map=null,Object.assign(n.camera,{left:-t,right:t,top:t,bottom:-t}),n.camera.updateProjectionMatrix(),this.extent=t}set(e){if(e===this.hour)return;this.hour=e;let t=(e-12)/24*Math.PI*2,n=Math.asin(Math.cos(this.lat)*Math.cos(t)),r=n*180/Math.PI;this.sun.set(-Math.sin(t),Math.sin(n),Math.sin(this.lat)*Math.cos(t)).normalize(),this.alt=r;let i=1;for(;i<t6.length-1&&r>t6[i][0];)i++;let a=t6[i-1],o=t6[i],s=J((r-a[0])/(o[0]-a[0])),c=this.night=1-X(-9,2,r),l=r>-1.5;this.scene.fog.color.lerpColors(a[1],o[1],s),this.light.color.lerpColors(a[2],o[2],s),this.light.intensity=Y(a[3],o[3],s),this.dir=l?this.sun:this.moonDir,l||(this.light.color.set(0x9db8ec),this.light.intensity=1.15*X(-1.5,-8,r)),this.dir=this.dir.clone(),l&&(this.dir.y=Math.max(this.dir.y,.06),this.dir.normalize()),this.hemi.intensity=Y(.35,.6,c),this.hemi.color.set(c>.5?3821688:0xd8dcd6),this.hemi.groundColor.set(c>.5?1053724:7827532),this.stars.material.opacity=X(-5,-13,r),this.stars.visible=r<-4,this.moon.visible=r<2;for(let e of[this.sky,this.sky2])e.material.uniforms.sunPosition.value.copy(this.sun),e.material.uniforms.uNight.value=c;this.nightDome.material.opacity=c,this.floor.material.color.copy(this.scene.fog.color).multiplyScalar(Y(.45,.5,c)),this.exposure=r<-4?Y(.62,.95,X(-4,-12,r)):Y(.74,.6,X(-4,25,r));let u=this.rt;this.rt=this.pm.fromScene(this.envScene,0,.1,200),this.scene.environment=this.rt.texture,this.scene.environmentIntensity=Y(.55,1.5,c),u?.dispose()}update(e,t,n){let r=this.sky.material.uniforms;r.time&&(r.time.value=e*6),this.sky.position.set(t.position.x,0,t.position.z),this.stars.position.copy(t.position),this.moon.position.copy(t.position).addScaledVector(this.moonDir,3800);let i=this.stride||this.extent*2/this.light.shadow.mapSize.x*8,a=Math.round(n.x/i)*i,o=Math.round(n.z/i)*i;this.light.target.position.set(a,n.y,o),this.light.position.set(a,n.y,o).addScaledVector(this.dir,150)}},r6=class extends os{constructor(e,t={}){super(e),this.isWater=!0;let n=this,r=t.textureWidth===void 0?512:t.textureWidth,i=t.textureHeight===void 0?512:t.textureHeight,a=t.clipBias===void 0?0:t.clipBias,o=t.alpha===void 0?1:t.alpha,s=t.time===void 0?0:t.time,c=t.waterNormals===void 0?null:t.waterNormals,l=t.sunDirection===void 0?new U(.70707,.70707,0):t.sunDirection,u=new G(t.sunColor===void 0?0xffffff:t.sunColor),d=new G(t.waterColor===void 0?8355711:t.waterColor),f=t.eye===void 0?new U(0,0,0):t.eye,p=t.distortionScale===void 0?20:t.distortionScale,m=t.side===void 0?0:t.side,h=t.fog!==void 0&&t.fog,g=new lo,v=new U,y=new U,b=new U,x=new W,S=new U(0,0,-1),C=new Tn,w=new U,T=new U,E=new Tn,D=new W,O=new em,k=new er(r,i,{type:_}),A={name:`MirrorShader`,uniforms:rf.merge([q.fog,q.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new W},sunColor:{value:new G(8355711)},sunDirection:{value:new U(.70707,.70707,0)},eye:{value:new U},waterColor:{value:new G(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.02;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), reflectionSample + specularLight, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},j=new sf({name:A.name,uniforms:rf.clone(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,lights:!0,side:m,fog:h});j.uniforms.mirrorSampler.value=k.texture,j.uniforms.textureMatrix.value=D,j.uniforms.alpha.value=o,j.uniforms.time.value=s,j.uniforms.normalSampler.value=c,j.uniforms.sunColor.value=u,j.uniforms.waterColor.value=d,j.uniforms.sunDirection.value=l,j.uniforms.distortionScale.value=p,j.uniforms.eye.value=f,n.material=j,n.onBeforeRender=function(e,t,r){if(y.setFromMatrixPosition(n.matrixWorld),b.setFromMatrixPosition(r.matrixWorld),x.extractRotation(n.matrixWorld),v.set(0,0,1),v.applyMatrix4(x),w.subVectors(y,b),w.dot(v)>0)return;w.reflect(v).negate(),w.add(y),x.extractRotation(r.matrixWorld),S.set(0,0,-1),S.applyMatrix4(x),S.add(b),T.subVectors(y,S),T.reflect(v).negate(),T.add(y),O.position.copy(w),O.up.set(0,1,0),O.up.applyMatrix4(x),O.up.reflect(v),O.lookAt(T),O.far=r.far,O.updateMatrixWorld(),O.projectionMatrix.copy(r.projectionMatrix),D.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),D.multiply(O.projectionMatrix),D.multiply(O.matrixWorldInverse),g.setFromNormalAndCoplanarPoint(v,y),g.applyMatrix4(O.matrixWorldInverse),C.set(g.normal.x,g.normal.y,g.normal.z,g.constant);let i=O.projectionMatrix;E.x=(Math.sign(C.x)+i.elements[8])/i.elements[0],E.y=(Math.sign(C.y)+i.elements[9])/i.elements[5],E.z=-1,E.w=(1+i.elements[10])/i.elements[14],C.multiplyScalar(2/C.dot(E)),i.elements[2]=C.x,i.elements[6]=C.y,i.elements[10]=C.z+1-a,i.elements[14]=C.w,f.setFromMatrixPosition(r.matrixWorld);let o=e.getRenderTarget(),s=e.xr.enabled,c=e.shadowMap.autoUpdate;n.visible=!1,e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(k),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,O),n.visible=!0,e.xr.enabled=s,e.shadowMap.autoUpdate=c,e.setRenderTarget(o);let l=r.viewport;l!==void 0&&e.state.viewport(l)}}},i6=(e,t,n)=>new U(e,t,n),a6={levels:3,fork:[6,4,3],trunk:4.4,girth:.3,shrink:.63,spread:.7,twist:.13,up:.42,leaves:58,leaf:.3,wide:.42,puff:.85,hue:.27,sat:.42,light:.16,bark:[.5,.44,.37]},o6={jamun:{...a6,trunk:5,hue:.285,light:.13,leaf:.27},mavu:{...a6,trunk:3,girth:.42,spread:.8,leaf:.36,wide:.27,hue:.265,light:.15,puff:.75,bark:[.42,.37,.32]},jackfruit:{...a6,trunk:3.4,girth:.36,spread:.6,leaf:.25,wide:.55,hue:.275,light:.14,fruit:9},punnaga:{...a6,trunk:1.9,girth:.34,spread:.92,up:.25,leaf:.23,wide:.55,hue:.29,light:.12,flower:{p:.3,n:4,color:0xfffdf4,eye:0xf2b431,size:.8}},palash:{...a6,trunk:2.7,girth:.24,twist:.22,leaves:15,leaf:.27,wide:.75,hue:.22,light:.2,flower:{p:1,n:17,color:0xf0521c,eye:9184272,size:1.5}},kakke:{...a6,trunk:2.5,girth:.17,spread:.74,leaves:21,leaf:.27,wide:.42,hue:.24,light:.22,hang:{p:.95,n:30,len:.75,color:0xf6c51e,size:1}},ashoka:{...a6,trunk:1.7,girth:.2,spread:.72,leaves:58,leaf:.36,wide:.24,hue:.285,light:.13,flower:{p:.45,n:9,color:0xf58a2b,eye:0xd9391f,size:1.05}},banyan:{...a6,trunk:2.6,girth:.72,fork:[8,4,3],spread:1.02,shrink:.78,up:.3,leaf:.24,wide:.62,puff:.95,hue:.27,light:.14,bark:[.55,.51,.45],roots:26}};function s6(e,t,n=0){let r=o6[e],i=200+Object.keys(o6).indexOf(e)*7+n*41,a=r.flower,o=r.hang,s=x6(i,t===3?{...r,fine:4,leaves:Math.round(r.leaves*3.2),leaf:r.leaf*.6,puff:r.puff*1.1,minRad:.005,flower:a&&{...a,n:Math.round(a.n*2.4),size:(a.size||1)*.72},hang:o&&{...o,n:o.n*2,size:.62}}:t===2?{...r,fine:3}:t===1?{...r,leaves:Math.ceil(r.leaves*.42),leaf:r.leaf*1.45,flower:a&&{...a,n:Math.ceil(a.n/2),size:(a.size||1)*1.35},hang:o&&{...o,n:12,size:1.7},minRad:.02}:{...r,leaves:Math.ceil(r.leaves*.14),leaf:r.leaf*2.5,wide:.6,flower:a&&{...a,n:Math.ceil(a.n/5),size:(a.size||1)*2.3},hang:o&&{...o,n:5,size:2.8},minRad:.06}),c=uy(i+9),l=[];if(r.fruit)for(let e=0;e<r.fruit;e++){let e=c()*Z,n=.7+c()*2.6,r=c.range(.13,.23),i=new _d(1,t?5:1),a=i.attributes.position;for(let e=0;e<a.count;e++){let n=1+(t?.05*fy(a.getX(e)*22+a.getZ(e)*13,a.getY(e)*22+a.getZ(e)*9):0);a.setXYZ(e,a.getX(e)*n,a.getY(e)*n*1.55,a.getZ(e)*n)}i.computeVertexNormals(),i.scale(r,r,r),i.translate(Math.cos(e)*(.38+r*.6),n,Math.sin(e)*(.38+r*.6)),l.push(_6(i,c.pick([0x9aa04a,9081920,0xb09a45])))}if(r.roots)for(let e=0;e<r.roots;e++){let n=c()*Z,r=e<9?c.range(.5,1.1):c.range(1.6,5.6),i=e<9?c.range(1.6,2.8):c.range(3,4.8),a=t>1?9:4,o=e>8&&c()<.35?c.range(1,2.2):-.2,s=c.range(.02,.07)*(e%5?1:2.2);l.push(m6(Array.from({length:a},(t,s)=>{let c=s/(a-1);return i6(Math.cos(n)*r*(e<9?.55+.45*c:1)+Math.sin(s*2.1+e)*.06,Y(i,o,c),Math.sin(n)*r*(e<9?.55+.45*c:1)+Math.cos(s*1.7+e)*.06)}),Array.from({length:a},(e,t)=>s*(1.25-.5*Math.sin(t/(a-1)*Math.PI))),t>1?7:4,[.5,.45,.38]))}return{wood:l.length?b6([s.wood,...l]):s.wood,leaves:s.leaves}}function c6(e,t){let n=uy(333+ +!!t),r=new p6(e>1?5:0),i=new G,a=new G(7175999);for(let e=0;e<(t?12:9);e++){let o=e*2.4+n()*.5,s=n.range(.45,.95)*(t?1.15:1),c=i6(Math.cos(o),0,Math.sin(o)),l=i6(-c.z,0,c.x),u=c.clone().multiplyScalar(s*.42).add(i6(0,s,0));i.setHSL(n.range(.24,.29),.45,n.range(.17,.27)),r.leaf(i6(0,0,0),u.clone().normalize(),l,u.length(),.028,a,.3,0),t?r.leaf(u.clone().multiplyScalar(.45),c.clone().multiplyScalar(.5).add(i6(0,.85,0)).normalize(),l,.75,.17,i,.6,.18):r.leaf(u.clone().addScaledVector(c,-.1),c.clone().multiplyScalar(.8).add(i6(0,-.5,0)).normalize(),l,n.range(.36,.55),n.range(.27,.38),i,.7,.1,i6(c.x*.4,.9,c.z*.4).normalize())}return{leaves:r.geo()}}var l6={H:[8,13],slim:.45,len:.5,fronds:.42,lean:.35},u6=Object.assign(Object.fromEntries(Object.keys(o6).map(e=>[e,(t,n)=>s6(e,t,n)])),{bamboo:function(e){let t=uy(311),n=[],r=new p6(e>1?3:0),i=new G,a=e?20:11;for(let o=0;o<a;o++){let a=t()*Z,o=Math.sqrt(t())*.8,s=t.range(7,12.5),c=t.range(.7,3.4),l=e>1?30:e?12:5,u=t()<.16,d=Array.from({length:l+1},(e,t)=>{let n=t/l;return i6(Math.cos(a)*(o+c*n*n),s*n*(1-.13*n*n)-.1,Math.sin(a)*(o+c*n*n))});n.push(m6(d,d.map((e,t)=>Y(.05,.012,t/l)),e>1?8:4,u?[1.1,.9,.5]:[.62,.76,.32],e>1?.14:0));let f=e===3?330:e===2?170:e?70:20,p=e>1?1:e?1.55:2.9;for(let e=0;e<f;e++){let e=.28+.72*t()**.7,n=Math.min(l,Math.round(e*l)),a=t()*Z,o=i6(Math.cos(a),t.range(-.75,.15),Math.sin(a)).normalize(),s=d[n].clone().addScaledVector(o,t()*.75*(1.3-e));i.setHSL(t.range(.2,.26),.5,t.range(.17,.3)),r.leaf(s,o,i6(-Math.sin(a),0,Math.cos(a)),t.range(.16,.27)*p,.032*p,i,.4+e*.6,.12,i6(o.x*.5,.8,o.z*.5).normalize())}}return{wood:b6(n),leaves:r.geo()}},pandan:function(e){let t=uy(322),n=[],r=new p6,i=new G;for(let e=0;e<9;e++){let r=e/9*Z+t()*.4;n.push(m6([i6(0,.95,0),i6(Math.cos(r)*.3,.55,Math.sin(r)*.3),i6(Math.cos(r)*.62,-.15,Math.sin(r)*.62)],[.045,.035,.03],5,[.85,.75,.6]))}n.push(m6([i6(0,.6,0),i6(.05,1.6,0),i6(0,2.1,.05)],[.1,.085,.07],7,[.85,.77,.63]));for(let a=0;a<4;a++){let o=a*1.7,s=i6(Math.cos(o)*(a?.75:0),2.2+a*.18,Math.sin(o)*(a?.75:0));n.push(m6([i6(0,1.7,0),s],[.07,.05],6,[.85,.77,.63]));for(let n=0;n<(e?34:13);n++){let a=n*1.98,o=Y(1.3,.1,n/(e?34:13)),c=i6(Math.cos(a),0,Math.sin(a)),l=i6(-c.z,0,c.x),u=t.range(.9,1.4);i.setHSL(.25+t()*.03,.4,t.range(.17,.27));let d=s.clone();for(let t=0;t<4;t++){let n=o-t*.42,a=d.clone().addScaledVector(c,u/4*Math.cos(n)).add(i6(0,u/4*Math.sin(n),0)),s=(e?.035:.07)*(1-t/4),f=(e?.035:.07)*(1-(t+1)/4),p=i6(-c.x*.3,.9,-c.z*.3).normalize(),m=d.clone().addScaledVector(l,s),h=d.clone().addScaledVector(l,-s),g=a.clone().addScaledVector(l,f),_=a.clone().addScaledVector(l,-f);r.tri(m,h,g,p,i,t/4),r.tri(h,_,g,p,i,t/4),d=a}}}return{wood:b6(n),leaves:r.geo()}},taro:e=>c6(e,!1),turmeric:e=>c6(e,!0),adike:e=>g6(37,e>1?1:e?.6:0,l6)}),d6={value:0},$=(e,t,n)=>new U(e,t,n);function f6(e,{rough:t=.74,sway:n=.12,glow:r=.8,color:i=0xffffff}={}){let a=new lf({vertexColors:!0,side:2,roughness:t,color:i,alphaToCoverage:!0});return a.onBeforeCompile=t=>{Object.assign(t.uniforms,{uT:d6,uSun:e.dir,uSunC:e.color}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aBend; attribute vec2 aLeaf; uniform float uT; varying vec3 vWp; varying vec2 vLf; varying float vTree;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vec3 wo=vec3(0.); vLf=aLeaf;
      #ifdef USE_INSTANCING
      wo=instanceMatrix[3].xyz;
      #endif
      vTree=fract(sin(dot(floor(wo.xz*7.),vec2(12.99,78.23)))*43758.5);
      float ph=wo.x*.31+wo.z*.23; float gust=.55+.45*sin(uT*.45+wo.x*.03+wo.z*.02);
      transformed.x+=aBend*${n.toFixed(3)}*gust*(sin(uT*1.3+ph+position.y*.4)+.4*sin(uT*4.1+position.z*3.+ph));
      transformed.z+=aBend*${(n*.7).toFixed(3)}*gust*sin(uT*1.7+ph*1.3+position.x*2.);`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
      vec4 ww=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      ww=instanceMatrix*ww;
      #endif
      vWp=(modelMatrix*ww).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSun,uSunC; varying vec3 vWp; varying vec2 vLf; varying float vTree; float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace(`#include <color_fragment>`,`#include <color_fragment>
      { float id=floor(vLf.x), t=fract(vLf.x), s=vLf.y, own=hh(vec2(id,vTree)); diffuseColor.rgb*=mix(vec3(.86,.92,.8),vec3(1.16,1.07,1.),vTree)*(.8+.4*own);
      if(s>1.6&&s<4.4){ float q=s-3., z=abs(q), p=t*46.-z*1.3, k=floor(p), f=abs(fract(p)-.5)*2., px=max(fwidth(p)*2.,.001), h=hh(vec2(k,id+(q>0.?50.:0.))), w=mix(.95,.3,z*z)*(.75+.35*h);
        float thin=clamp((w-f)/px+.5,0.,1.), far=smoothstep(.8,2.4,px); float end=.72+.28*h, tip=clamp((end-z)/max(fwidth(z),.02)+.5,0.,1.); diffuseColor.a=mix(thin,mix(1.,.62,z),far)*tip;
        diffuseColor.rgb*=mix(.72+.5*h,1.,far*.6)*mix(.7,1.1,smoothstep(0.,.5,t))*(1.-.3*(1.-far)*smoothstep(w*.4,w,f)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.20,.05),(1.-smoothstep(.02,.05,z))*.7); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.13,.05),step(.85,own)*smoothstep(.45,1.,z)*.8); }
      else if(s>5.&&s<7.){ vec3 w=vWp; float a=vn(w.xz*1.05+w.y*.7+vTree*40.), b=vn(w.xz*3.6-w.y*2.9+9.), c=vn(w.xz*13.+w.y*11.), far=smoothstep(.02,.35,fwidth(w.x)+fwidth(w.z)); float d=a*.5+b*.34+c*.16*(1.-far*.7); diffuseColor.rgb*=mix(.18,1.75,smoothstep(.27,.72,d)); float rim=abs(dot(normalize(cross(dFdx(w),dFdy(w))),normalize(cameraPosition-w))); if(rim<.5&&b*.6+c*.4>rim*1.7+.12) discard; }
      else if(abs(s)<1.5){ float px=fwidth(s)+fwidth(vLf.x)*2., sharp=1.-smoothstep(.12,.7,px); if(sharp>0.){ float n=vn(vec2(t*9.+id*3.,s*3.)), rib=1.-smoothstep(.03,.13,abs(s)), vein=smoothstep(.72,.98,sin((t-abs(s)*.2)*62.)*.5+.5); vec3 c=diffuseColor.rgb; c*=1.+sharp*((n-.5)*.42-.12*vein); c=mix(c,c*1.55+vec3(.02,.03,.0),rib*.55*sharp); float old=step(.86,own), worn=smoothstep(.62,.8,n+old*.22+abs(s)*.12+smoothstep(.75,1.,t)*.16); c=mix(c,vec3(.24,.16,.06)*(.6+n),worn*sharp*(.35+.5*old)); if(n>.86&&own>.55&&sharp>.6) discard; diffuseColor.rgb=c; } } }`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.indirectSpecular*=.18;`).replace(`#include <opaque_fragment>`,`vec3 vd=normalize(vWp-cameraPosition); float back=pow(max(dot(vd,uSun),0.),3.)*.8+.16;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
      back*=.25+.75*getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowIntensity,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);
      #endif
      outgoingLight+=diffuseColor.rgb*diffuseColor.rgb*uSunC*back*${r.toFixed(2)};
      #include <opaque_fragment>`)},a.customProgramCacheKey=()=>`leaf`+n+r,a}var p6=class{constructor(e=0){this.p=[],this.n=[],this.c=[],this.b=[],this.l=[],this.fine=e}tri(e,t,n,r,i,a,o=null){this.l.push(...o||[0,9,0,9,0,9]);for(let a of[e,t,n])this.p.push(a.x,a.y,a.z),this.n.push(r.x,r.y,r.z),this.c.push(i.r,i.g,i.b);this.b.push(...Array.isArray(a)?a:[a,a,a])}leaf(e,t,n,r,i,a,o,s=.25,c=null){let l=c||n.clone().cross(t).normalize(),u=a.clone().multiplyScalar(.9),d=Math.floor(this.p.length/18)%97;if(this.fine){let c=this.fine,f=(a,o)=>{let c=Math.sin(Math.PI*a**.72)**.85*i*.5*(1+.07*Math.sin(a*17+d));return e.clone().addScaledVector(t,r*a).addScaledVector(n,o*c).addScaledVector(l,Math.abs(o)*c*s*1.6-r*.2*a*a+(o?i*.05*Math.sin(a*11+d*o):0))};for(let e=0;e<c;e++){let t=e/c,n=(e+1)/c;for(let r of[1,-1]){let i=f(t,0),s=f(t,r),p=f(n,r),m=f(n,0),h=r>0?a:u;e&&this.tri(i,s,p,l,h,o,[t+d,0,t+d,r,n+d,r]),e<c-1?this.tri(i,p,m,l,h,o,[t+d,0,n+d,r,n+d,0]):e&&this.tri(i,s,m,l,h,o,[t+d,0,t+d,r,n+d-.001,0])}}return}let f=e.clone().addScaledVector(t,r*.45),p=e.clone().addScaledVector(t,r),m=f.clone().addScaledVector(n,i/2).addScaledVector(l,i*s),h=f.clone().addScaledVector(n,-i/2).addScaledVector(l,i*s);p.addScaledVector(l,-r*.08),this.tri(e,m,p,l,a,o,[d,0,d+.45,1,d+.999,0]),this.tri(e,p,h,l,u,o,[d,0,d+.999,0,d+.45,-1])}geo(){let e=new ao;return e.setAttribute(`position`,new K(this.p,3)),e.setAttribute(`normal`,new K(this.n,3)),e.setAttribute(`color`,new K(this.c,3)),e.setAttribute(`aBend`,new K(this.b,1)),e.setAttribute(`aLeaf`,new K(this.l,2)),e}};function m6(e,t,n=8,r=[1,1,1],i=0){let a=[],o=[],s=[],c=[],l=[],u=0,d=$(),f=$(),p=$();e.forEach((m,h)=>{p.subVectors(e[Math.min(h+1,e.length-1)],e[Math.max(0,h-1)]).normalize(),d.crossVectors(p,Math.abs(p.y)>.9?$(1,0,0):$(0,1,0)).normalize(),f.crossVectors(p,d),h&&(u+=m.distanceTo(e[h-1]));for(let e=0;e<=n;e++){let l=e/n*Z,p=d.clone().multiplyScalar(Math.cos(l)).addScaledVector(f,Math.sin(l)),g=t[h]*(i&&h%2?1+i:1);a.push(m.x+p.x*g,m.y+p.y*g,m.z+p.z*g),o.push(p.x,p.y,p.z),s.push(e/n,u*.4);let _=i&&h%2?.75:1;c.push(r[0]*_,r[1]*_,r[2]*_)}if(h)for(let e=0;e<n;e++){let t=(h-1)*(n+1)+e,r=t+n+1;l.push(t,t+1,r,t+1,r+1,r)}});let m=new ao;return m.setAttribute(`position`,new K(a,3)),m.setAttribute(`normal`,new K(o,3)),m.setAttribute(`uv`,new K(s,2)),m.setAttribute(`color`,new K(c,3)),m.setIndex(l),m}function h6(e,t){let n=uy(e),r=n.range(8.5,13),i=n.range(.4,2.4),a=n()*Z,o=i*t*t*(1.3-.3*t);return $(Math.cos(a)*o,r*t-.2,Math.sin(a)*o)}function g6(e,t=1,n={}){let r=uy(e),i=r.range(...n.H||[8.5,13]),a=r.range(.4,2.4)*(n.lean??1),o=n.slim||1,s=r()*Z,c=[],l=[],u=t===1,d=u?46:t>0?14:3;for(let e=0;e<=d;e++){let t=e/d,n=a*t*t*(1.3-.3*t);c.push($(Math.cos(s)*n,i*t-.2,Math.sin(s)*n)),l.push((Y(.17,.1,t)+.13*(1-t)**9)*o)}let f=[m6(c,l,u?12:t>0?6:3,[.62,.54,.45],u?.06:0)],p=new p6,m=c[d],h=Math.round((u||t>0?31:t===0?27:t>-2?17:9)*(n.fronds||1)),g=new G;$(0,1,0);for(let e=0;e<h;e++){let i=e/h,a=i>.93,o=e*2.399+r()*.42,s=Y(1.32,-.5,i**.8)+r.range(-.17,.17)-(a?.55:0),c=r.range(3.3,4.7)*(i<.1?.7:1)*(n.len||1),l=Y(.55,1.6,i)*r.range(.8,1.25),d=r.range(-.35,.35),_=u?34:t>0?9:t===0?4:t>-2?2:1,v=[];for(let e=0;e<=_;e++){let t=e/_,n=o+d*t*t;v.push(m.clone().add($(Math.cos(n)*c*t*Math.cos(s)*(1-.14*t),c*(t*Math.sin(s)-l*t*t*.55),Math.sin(n)*c*t*Math.cos(s)*(1-.14*t))))}g.setHSL(a?.085:Y(.245,.185,i*i)+r.range(-.015,.012),a?.42:Y(.6,.52,i),a?.2:Y(.125,.155,i)*r.range(.8,1.25)),u&&f.push(m6(v.filter((e,t)=>t%4==0),v.filter((e,t)=>t%4==0).map((e,t,n)=>Y(.035,.005,t/n.length)),5,a?[.7,.5,.3]:[.72,.72,.35]));let y=$(-Math.sin(o),0,Math.cos(o)),b=e=>(u?.92:.7)*(Math.sin(Math.PI*J(e*.86+.12))+.08)*(n.len?n.len*1.25:1),x=.45+.75*i+(a?.6:0);if(u)for(let e=3;e<=_;e++){let t=e/_,n=v[e].clone().sub(v[e-1]).normalize();for(let i of[-1,1]){if(r()<.05+(a?.35:0))continue;let o=y.clone().multiplyScalar(i).addScaledVector(n,.5+t*.7).add($(0,-x-r()*.35,0)).normalize();p.leaf(v[e],o,n,b(t)*r.range(.85,1.12),.06,g,t*.9+.1,.1,$(y.x*i*.4,.85,y.z*i*.4).normalize())}}else for(let t=1;t<=_;t++)for(let n of[-1,1]){let r=(t-1)/_,i=t/_,a=b(Math.max(r,.08)),o=t===_?.05:b(i),s=v[t].clone().sub(v[t-1]).normalize(),c=(e,t)=>e.clone().addScaledVector(y,n*t*.8).addScaledVector(s,t*.42).add($(0,-t*x,0)),l=c(v[t-1],a),u=c(v[t],o),d=$(y.x*n*.42,.85,y.z*n*.42).normalize(),f=e;p.tri(v[t-1],l,v[t],d,g,r,[f+r*.99,3,f+r*.99,3+n,f+i*.99,3]),p.tri(l,u,v[t],d,g,i,[f+r*.99,3+n,f+i*.99,3+n,f+i*.99,3])}}if(u&&!n.H)for(let e=0;e<9;e++){let t=r()*Z,n=new Sd(.14,10,8).scale(1,1.2,1).translate(m.x+Math.cos(t)*.3,m.y-.25-r()*.25,m.z+Math.sin(t)*.3);_6(n,e%3?7174709:0x9a6f38),f.push(n)}return{wood:b6(f),leaves:p.geo(),height:i}}var _6=(e,t)=>{let n=new G(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n.r,n.g,n.b],e*3);return e.setAttribute(`color`,new va(i,3)),e},v6=new WeakMap;function y6(e,t,n){let r=(e.index?e.index.count:e.attributes.position.count)/3;if(r<=t*1.15)return e;let i=v6.get(e)||new Map;if(v6.set(e,i),i.has(t))return i.get(t);let a=e.index?.array,o=e=>a?a[e]:e,s=e.attributes.position.array,c=e.attributes.aLeaf?.array,l=[],u=null,d=-1,f=null;for(let e=0;e<r;e++){let t=o(e*3),r=o(e*3+1),i=o(e*3+2),a=n?Math.floor(c[t*2]+1e-4):0;(!u||(n?a!==f||u.n>=24:Math.min(t,r,i)>d))&&l.push(u={t:e,n:0}),u.n++,f=a,d=Math.max(d,t,r,i)}let p=l,m=1;if(n){let e=r/t;p=[];for(let t=0;t<l.length;t+=e)p.push(l[Math.floor(t)]);m=Math.min(2.6,Math.sqrt(e)*.95)}else{let e=e=>{let t=0,n=o(e.t*3)*3;for(let r=0;r<e.n*3;r++){let i=o(e.t*3+r)*3;t=Math.max(t,Math.hypot(s[i]-s[n],s[i+1]-s[n+1],s[i+2]-s[n+2]))}return t};for(let t of l)t.size=e(t);let n=[...l].sort((e,t)=>t.size-e.size);p=[];let r=0;for(let e of n)r&&r+e.n>t||(p.push(e),r+=e.n)}let h=new Map,g=[],_=[],v=[];for(let e of p){let t=o(e.t*3);for(let n=0;n<e.n*3;n++){let r=o(e.t*3+n);h.has(r)||(h.set(r,g.length),g.push(r),_.push(t)),v.push(h.get(r))}}let y=new ao;for(let t in e.attributes){let r=e.attributes[t],i=r.itemSize,a=new Float32Array(g.length*i);g.forEach((e,o)=>{for(let c=0;c<i;c++)a[o*i+c]=t===`position`&&n?s[_[o]*3+c]+(s[e*3+c]-s[_[o]*3+c])*m:r.array[e*i+c]}),y.setAttribute(t,new va(a,i))}return y.setIndex(new va(g.length>65535?Uint32Array.from(v):Uint16Array.from(v),1)),i.set(t,y),y}var b6=e=>t2(e.map(e=>(e.index||e.setIndex(Array.from({length:e.attributes.position.count},(e,t)=>t)),e)));function x6(e,t){let n=uy(e),r=uy(e+500),i=[],a=new p6(t.fine),o=new G,s=(e,c,l,u,d)=>{let f=d===0?7:4,p=[e.clone()],m=[u*(d===0?1.5:1)],h=e.clone(),g=c.clone();for(let e=1;e<=f;e++)g.add($(n.range(-1,1),n.range(-.3,1)*t.up,n.range(-1,1)).multiplyScalar(t.twist)).normalize(),h=h.clone().addScaledVector(g,l/f),p.push(h),m.push(Y(u,u*.62,e/f));if(u>(t.minRad||.012)&&i.push(m6(p,m,d<2?t.minRad>.03?5:9:t.minRad>.03?3:5,t.bark)),d===t.levels-1&&t.levels>2&&!t.flower?.bare){let e=Math.ceil(t.leaves*.55);for(let n=0;n<e;n++){let e=p[Math.min(f,1+Math.floor(r()*f))],n=r()*Z,i=$(Math.cos(n),r.range(-.4,.7),Math.sin(n)).normalize(),s=t.leaf*r.range(.7,1.2);o.setHSL(t.hue+r.range(-.02,.025),t.sat,t.light*r.range(.7,1.15)),a.leaf(e.clone().addScaledVector(i,r()*t.puff),i,$(-Math.sin(n),0,Math.cos(n)),s,s*t.wide,o,.5,.18,$(i.x*.5,.85,i.z*.5).normalize())}}if(d>=t.levels){for(let e=0;e<t.leaves;e++){let e=r(),n=p[Math.min(f,1+Math.floor(e*f))],i=r()*Z,s=$(Math.cos(i),r.range(-.55,.7),Math.sin(i)).normalize(),c=s.clone().addScaledVector(g,t.along??.4).normalize(),l=$().crossVectors(c,$(0,1,0)).normalize(),u=t.leaf*r.range(.7,1.2);o.setHSL(t.hue+r.range(-.02,.025),t.sat,t.light*r.range(.75,1.25));let d=n.clone().addScaledVector(s,r()*t.puff);a.leaf(d,c,l,u,u*t.wide,o,.5+r()*.5,.18,$(s.x*.5,.85,s.z*.5).normalize())}if(t.flower&&r()<t.flower.p)for(let e=0;e<t.flower.n;e++){let e=h.clone().add($(r.range(-1,1),r.range(0,1),r.range(-1,1)).multiplyScalar(.14)),n=new G(t.flower.eye),i=new G(t.flower.color);for(let r=0;r<5;r++){let o=r/5*Z,s=$(Math.cos(o),.45,Math.sin(o)).normalize(),c=$(-Math.sin(o),0,Math.cos(o)),l=t.flower.size||1;a.leaf(e,s,c,.075*l,.055*l,i,.6,.1),a.leaf(e,s,c,.03*l,.03*l,n,.6,.2)}}if(t.hang&&r()<t.hang.p){let e=new G;for(let n=0;n<t.hang.n;n++){let i=n/t.hang.n,o=n*2.4,s=.1*(1-i*.75),c=$(Math.cos(o),-.35,Math.sin(o)).normalize();e.set(t.hang.color).multiplyScalar(r.range(.8,1.15)),a.leaf(h.clone().add($(Math.cos(o)*s*.4,-i*t.hang.len,Math.sin(o)*s*.4)),c,$(-Math.sin(o),0,Math.cos(o)),s*(t.hang.size||1),s*.8*(t.hang.size||1),e,.9,.2)}}return}let _=t.fork[d];for(let e=0;e<_;e++){let r=e/_*Z+n()*.9,i=t.spread*n.range(.7,1.25),a=$().crossVectors(g,$(.3,1,.2)).normalize(),o=$().crossVectors(g,a),c=g.clone().multiplyScalar(Math.cos(i)).addScaledVector(a,Math.sin(i)*Math.cos(r)).addScaledVector(o,Math.sin(i)*Math.sin(r)).normalize();s(d===0&&e?p[f-e%3]:h,c,l*t.shrink*n.range(.8,1.15),u*.62,d+1)}};s($(0,-.2,0),$(n.range(-.12,.12),1,n.range(-.12,.12)).normalize(),t.trunk,t.girth,0);let c=a.geo();if(t.levels>2){c.computeBoundingBox();let e=c.boundingBox,t=e.getCenter($()),n=e.getSize($()).multiplyScalar(.5),r=c.attributes.position,i=c.attributes.normal,a=c.attributes.color,o=$(),s=$();for(let e=0;e<r.count;e++){o.set((r.getX(e)-t.x)/n.x,(r.getY(e)-t.y+n.y*.35)/n.y,(r.getZ(e)-t.z)/n.z);let c=.34+.74*X(.3,.95,o.length())*(.72+.28*X(-.6,.7,o.y));s.fromBufferAttribute(i,e).multiplyScalar(.45).add(o.normalize()).normalize(),i.setXYZ(e,s.x,s.y,s.z),a.setXYZ(e,a.getX(e)*c,a.getY(e)*c,a.getZ(e)*c)}}return{wood:b6(i),leaves:c}}var S6={levels:4,fork:[5,4,3,3],trunk:2.6,girth:.3,shrink:.72,spread:.72,twist:.13,up:.4,leaves:84,leaf:.3,wide:.3,puff:.62,hue:.27,sat:.42,light:.18,bark:[.95,.85,.74]},C6={levels:3,fork:[3,3,3],trunk:1.5,girth:.17,shrink:.68,spread:.7,twist:.12,up:.5,leaves:34,leaf:.36,wide:.32,puff:.1,along:.8,hue:.26,sat:.45,light:.24,bark:[.98,.93,.84],flower:{p:.75,n:6,color:0xfffaf0,eye:0xf7b733}},w6=e=>({levels:2,fork:[7,4],trunk:.35,girth:.03,shrink:1.1,spread:.7,twist:.2,up:.5,leaves:26,leaf:.085,wide:.55,puff:.16,hue:.28,sat:.42,light:.2,bark:[.8,.68,.55],flower:{p:.4,n:2,color:e,eye:0xf4d35e}});function T6(e,t=15,n=15){let r=uy(e),i=new p6,a=new G;for(let e=0;e<t;e++){let t=e*2.4+r()*.4,o=r.range(.8,1.35),s=r.range(.5,.85),c=$(Math.cos(t),0,Math.sin(t)),l=$(-c.z,0,c.x);a.setHSL(.26+r()*.03,.5,r.range(.22,.32));let u=e=>c.clone().multiplyScalar(s*e*Math.cos(o)*1.15).add($(0,s*(e*Math.sin(o)-.42*e*e),0));for(let e=1;e<n;e++){let t=e/n,r=u(t),o=.16*Math.sin(Math.PI*t**.7)+.015;for(let e of[-1,1])i.leaf(r,l.clone().multiplyScalar(e).addScaledVector(c,.4).normalize(),c,o,.42/n,a,t,.05,$(c.x*.5,.8,c.z*.5).normalize())}}return i.geo()}function E6(e,t){let n=uy(e),r=new p6,i=new G,a=new G;for(let e=0;e<t.stems;e++){let e=n()*Z,o=Math.sqrt(n())*t.radius,s=$(Math.cos(e)*o,0,Math.sin(e)*o),c=t.height*n.range(.7,1.15),l=s.clone().multiplyScalar(1.6).add($(0,c,0)),u=l.clone().sub(s).normalize(),d=$(-Math.sin(e),0,Math.cos(e));i.setHSL(.27+n()*.03,.35,n.range(.25,.36)),r.leaf(s,u,d,c,.012,i,.4,0);for(let e=0;e<t.foliage;e++){let e=s.clone().lerp(l,n()*.6),a=n()*Z;r.leaf(e,$(Math.cos(a),.7,Math.sin(a)).normalize(),$(-Math.sin(a),0,Math.cos(a)),t.fl,t.fl*.4,i,.4)}if(a.set(n.pick(t.colors)).multiplyScalar(n.range(.85,1.1)),t.spike)for(let e=0;e<14;e++){let t=.55+e/14*.47,n=s.clone().lerp(l,t),i=e*2.4;r.leaf(n,$(Math.cos(i),.8,Math.sin(i)).normalize(),$(-Math.sin(i),0,Math.cos(i)),.03*(1.25-e/14*.7),.022,a,.9,.2)}else{let e=new G(t.eye);for(let n=0;n<11;n++){let i=n/11*Z,o=$(Math.cos(i),.25,Math.sin(i)).normalize(),s=$(-Math.sin(i),0,Math.cos(i));r.leaf(l,o,s,t.petal,t.petal*.42,a,.9,.05,$(0,1,0)),r.leaf(l.clone().add($(0,.004,0)),o,s,t.petal*.3,t.petal*.2,e,.9,.3,$(0,1,0))}}}return r.geo()}function eb(e,t,n,r,i,a,o){n=Math.round(n*.72*.72);let s=uy(n),c=new om,l=[],u=[],d=i2.lite||o>1?2:5;for(let e=0;e<o;e++){let t=l.length/4;for(let t=0;t<=d;t++){let n=t/d,r=(1-n**(o>1?2:2.6))*.5;t===d?l.push(0,1,e,0):l.push(-r,n,e,0,r,n,e,0)}for(let e=0;e<d-1;e++){let n=t+e*2;u.push(n,n+1,n+2,n+1,n+3,n+2)}let n=t+(d-1)*2;u.push(n,n+1,n+2)}let f=[],p=[];for(let e=0;e<l.length;e+=4)f.push(l[e],l[e+1],0),p.push(l[e+2]);c.setAttribute(`position`,new K(f,3)),c.setAttribute(`normal`,new K(f.map((e,t)=>+(t%3==1)),3)),c.setAttribute(`aB`,new K(p,1)),c.setIndex(u);let m=new Float32Array(n*4);for(let e=0;e<n;e++)m.set([s(),s(),s(),s()],e*4);c.setAttribute(`aO`,new Cs(m,4)),c.instanceCount=n;let h=new lf({side:2,roughness:.75,envMapIntensity:.5}),g={uT:d6,uEye:{value:$(0,0,0)},uMid:{value:$(0,0,0)},uH:{value:e.hTex},uM:{value:e.mTex},uPatch:{value:e.patch},uSun:t.dir,uSunC:t.color};h.onBeforeCompile=e=>{Object.assign(e.uniforms,g),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 aO; attribute float aB; uniform float uT; uniform vec3 uEye,uMid; uniform sampler2D uH,uM; uniform vec4 uPatch; varying vec3 vC,vWp; varying float vTip,vS,vId; float gh(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);} float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}`).replace(`#include <beginnormal_vertex>`,`float L=${r.toFixed(1)}; float K=L*${.72.toFixed(2)}; vec2 c=aO.xy*K; vec2 wp=c+floor((uMid.xz-c)/K+.5)*K; vec2 tuft=floor(wp/.31); vec2 tc=(tuft+.5+.7*(vec2(gh(tuft),gh(tuft+7.))-.5))*.31; wp=mix(wp,tc,.55*gh(tuft+3.)); float id=gh(wp*3.7+aB), kind=gh(tuft+13.); float an=aO.z*6.283+aB*2.1; vec2 dr=vec2(cos(an),sin(an));
      wp+=dr*aB*${(o>1?.09:0).toFixed(2)}; vec2 q=(wp-uPatch.xy)/uPatch.z; vec4 mk=texture2D(uM,q); float ins=step(.003,q.x)*step(q.x,.997)*step(.003,q.y)*step(q.y,.997);
      float ds=distance(wp,uEye.xz); float gr=mk.r*ins*(1.-smoothstep(L*.36,L*.495,ds)); float low=gn(wp*.8+4.), wide2=gn(wp*.21+31.); float bare=smoothstep(.2,.36,gn(wp*1.7+51.)); float dead=step(.87,id); float tall=gr*(.28+.95*aO.w*aO.w+.55*kind*low)*mix(.35,1.,bare)*mix(1.,.6,dead)*${a.toFixed(2)}; if(gr<.04) tall=0.;
      vec3 objectNormal=normalize(vec3(dr.y*.55,1.,-dr.x*.55));`).replace(`#include <begin_vertex>`,`float t=position.y; float gy=texture2D(uH,q).r; float bend=gh(wp*9.1); float lean=(.12+1.0*bend*bend+dead*1.3)*tall*t*t; float snap=step(.91,bend)*(1.-dead), st=max(0.,t-.52); lean+=snap*st*tall*1.5; float g1=sin(uT*1.1+wp.x*.22+wp.y*.13)*.5+.5; float w2=(sin(uT*2.6+wp.x*1.3+wp.y*.9+aO.w*5.)*.35+g1)*.22*tall*t*t;
      float rise=tall*(t*(1.-(.12+.4*bend*bend)*t)-snap*st*1.55)*mix(1.,.32,dead); float tw=(id-.5)*2.6*t, ct=cos(tw), sn=sin(tw); vec3 transformed=vec3(wp.x,gy-.01,wp.y)+vec3(dr.x*lean+w2,rise,dr.y*lean+w2*.4)+(vec3(-dr.y,0.,dr.x)*ct+vec3(dr.x*.6,.35*sn,dr.y*.6)*sn)*position.x*(.4+1.15*id*id)*${(i*(i2.lite?1.5:1)).toFixed(4)}*(.7+.6*aO.z)*step(.001,tall);
      vS=sign(position.x); vId=id*31.+aB; vec3 dry=vec3(.36,.29,.13),lush=vec3(.06,.115,.018),fresh=vec3(.15,.225,.032),blue=vec3(.075,.13,.045); vec3 g0=mix(lush,fresh,.65*aO.z+.35*low); g0=mix(g0,blue,smoothstep(.45,.75,wide2)*.7); g0=mix(g0,dry,smoothstep(.62,1.,gh(wp*5.3+2.))*.5+.22*smoothstep(.5,.8,gn(wp*.45+77.))); g0=mix(g0,dry*(.55+.5*aO.z),dead);
      vC=g0*(1.05+.6*gh(tuft+21.))*mix(.26,1.18,smoothstep(0.,.75,t)); vTip=t; vWp=transformed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vC,vWp; varying float vTip,vS,vId; uniform vec3 uSun,uSunC; float bh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float bn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bh(i),bh(i+vec2(1,0)),f.x),mix(bh(i+vec2(0,1)),bh(i+vec2(1,1)),f.x),f.y);}`).replace(`#include <color_fragment>`,`vec3 bc=vC; { float px=fwidth(vS), near=1.-smoothstep(.1,.6,px); if(near>0.){ float z=abs(vS), n=bn(vec2(vTip*22.+vId*7.,vS*2.+vId)), id=fract(vId*7.13); bc*=1.+near*(.16*sin(vS*15.)-.1+.34*(n-.5)); bc=mix(bc,bc*1.5+vec3(.02,.03,0.),near*.5*(1.-smoothstep(.05,.2,z))); float tip=smoothstep(.72+.2*n,1.,vTip)*step(.45,id); bc=mix(bc,vec3(.34,.25,.11),near*max(tip,step(.8,n)*step(.6,id)*.75)); if(near>.5&&id>.72&&z>.45&&n>.7) discard; } } diffuseColor.rgb=bc;`).replace(`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;`,`float faceDirection = 1.0;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.indirectSpecular*=.15*vTip;`).replace(`#include <opaque_fragment>`,`vec3 vd=normalize(vWp-cameraPosition); float back=pow(max(dot(vd,uSun),0.),4.)*vTip;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
      back*=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowIntensity,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);
      #endif
      outgoingLight+=vC*uSunC*back*.55;
      #include <opaque_fragment>`)},h.customProgramCacheKey=()=>`grass`+r;let _=new os(c,h);return _.frustumCulled=!1,_.receiveShadow=!0,_.userData.eye=g.uEye.value,_.userData.mid=g.uMid.value,_.userData.size=r,_.userData.full=n,_}function tb(e,t,n,r,i,a={}){r=Math.round(r*.72*.72);let o=uy(r+5),s=new om;s.index=n.index;for(let e in n.attributes)s.setAttribute(e,n.attributes[e]);let c=new Float32Array(r*4);for(let e=0;e<c.length;e++)c[e]=o();s.setAttribute(`aO`,new Cs(c,4)),s.instanceCount=r;let l=f6(t,{sway:a.sway??0,glow:a.glow??.5,rough:a.rough??.8}),u={value:$(0,0,0)},d={value:$(0,0,0)},f=l.onBeforeCompile;l.onBeforeCompile=t=>{f(t),Object.assign(t.uniforms,{uEye:u,uMid:d,uH:{value:e.hTex},uM:{value:e.mTex},uPatch:{value:e.patch}}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aO; uniform vec3 uEye,uMid; uniform sampler2D uH,uM; uniform vec4 uPatch; float lh(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);} float ln(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(lh(i),lh(i+vec2(1,0)),f.x),mix(lh(i+vec2(0,1)),lh(i+vec2(1,1)),f.x),f.y);}`).replace(`#include <beginnormal_vertex>`,`float L=${i.toFixed(1)}; float K=L*${.72.toFixed(2)}; vec2 lc=aO.xy*K; vec2 wp=lc+floor((uMid.xz-lc)/K+.5)*K; vec2 q=(wp-uPatch.xy)/uPatch.z; vec4 mk=texture2D(uM,q); float an=aO.z*6.283, ca=cos(an), sa=sin(an); mat3 ro=mat3(ca,0.,sa,0.,1.,0.,-sa,0.,ca); float patchy=smoothstep(${(a.lo??.4).toFixed(2)},${((a.lo??.4)+.14).toFixed(2)},ln(wp*${(a.freq??.6).toFixed(2)}+${(r%97).toFixed(1)})); float sz=(.55+.9*aO.w*aO.w)*step(.02,min(min(q.x,q.y),min(1.-q.x,1.-q.y)))*step(.12,${a.mask||`mk.r`})*step(.02,patchy)*(1.-smoothstep(L*.4,L*.49,distance(wp,uEye.xz))); vec3 objectNormal=ro*normal;`).replace(`vec3 wo=vec3(0.); vLf=aLeaf;`,`vec3 wo=vec3(wp.x,0.,wp.y); vLf=aLeaf; vTree=lh(wp*3.1); transformed=ro*(transformed*sz)+vec3(wp.x,texture2D(uH,q).r,wp.y);`).replace(`position.y*.4`,`0.`).replace(`position.z*3.`,`0.`).replace(`position.x*2.`,`0.`)},l.customProgramCacheKey=()=>`litter`+r+i;let p=new os(s,l);return p.frustumCulled=!1,p.receiveShadow=!0,p.userData.eye=u.value,p.userData.mid=d.value,p.userData.size=i,p.userData.full=r,p}var nb={clover(){let e=new p6(3),t=uy(3),n=new G,r=new G(7308352);for(let i=0;i<6;i++){let i=t.range(-.07,.07),a=t.range(-.07,.07),o=t.range(.03,.085),s=$(i*1.3,o,a*1.3);n.setHSL(t.range(.25,.3),.45,t.range(.14,.23)),e.leaf($(i,0,a),s.clone().sub($(i,0,a)).normalize(),$(1,0,0),o,.002,r,.1,0);let c=t()*Z;for(let r=0;r<3;r++){let i=c+r/3*Z;e.leaf(s,$(Math.cos(i),t.range(-.1,.35),Math.sin(i)).normalize(),$(-Math.sin(i),0,Math.cos(i)),.021,.02,n,.2,.12)}}return e.geo()},weed(){let e=new p6(4),t=uy(4),n=new G,r=new G(0xcfd6ff),i=new G(0xf0c93a);for(let r=0;r<11;r++){let i=r*2.4,a=t.range(.15,.8);n.setHSL(t.range(.22,.28),.42,t.range(.15,.25)),e.leaf($(0,0,0),$(Math.cos(i),a,Math.sin(i)).normalize(),$(-Math.sin(i),0,Math.cos(i)),t.range(.06,.13),t.range(.022,.035),n,.2,.12)}for(let a=0;a<2;a++){let a=$(t.range(-.05,.05),t.range(.13,.2),t.range(-.05,.05));e.leaf($(0,0,0),a.clone().normalize(),$(1,0,0),a.length(),.003,n,.3,0);for(let t=0;t<6;t++){let n=t*1.05;e.leaf(a,$(Math.cos(n),.3,Math.sin(n)).normalize(),$(-Math.sin(n),0,Math.cos(n)),.012,.008,t%2?r:r.clone().multiplyScalar(.9),.3,.1)}e.leaf(a.clone().add($(-.002,.002,0)),$(1,.4,0).normalize(),$(0,0,1),.005,.005,i,.3,.1)}return e.geo()},seed(){let e=new p6,t=uy(5),n=new G;for(let r=0;r<3;r++){let r=t()*Z,i=$(Math.cos(r)*t.range(.1,.4),1,Math.sin(r)*t.range(.1,.4)).normalize(),a=t.range(.4,.72),o=$(-Math.sin(r),0,Math.cos(r));n.setHSL(.13,.4,t.range(.32,.45)),e.leaf($(0,0,0),i,o,a,.0035,n,.6,0);for(let t=0;t<24;t++){let r=.68+.32*t/24,o=t*2.4;e.leaf(i.clone().multiplyScalar(a*r),$(Math.cos(o)*.5,1,Math.sin(o)*.5).normalize(),$(-Math.sin(o),0,Math.cos(o)),.02*(1.4-r),.0055,n,r,.2)}}return e.geo()},fallen(){let e=new p6(4),t=uy(6),n=new G;for(let r=0;r<3;r++){let r=t()*Z,i=$(Math.cos(r),t.range(-.05,.3),Math.sin(r)).normalize();n.setHSL(t.range(.05,.12),t.range(.3,.55),t.range(.12,.3)),e.leaf($(t.range(-.25,.25),t.range(.006,.03),t.range(-.25,.25)),i,$(-Math.sin(r),t.range(-.4,.4),Math.cos(r)).normalize(),t.range(.07,.17),t.range(.03,.055),n,0,t.range(-.3,.45))}return e.geo()},twig(){let e=uy(7),t=[];for(let n=0;n<2;n++){let n=e()*Z,r=Array.from({length:6},(t,r)=>$(Math.cos(n)*(r-2.5)*.045+e.range(-.012,.012),.012+e()*.012,Math.sin(n)*(r-2.5)*.045+e.range(-.012,.012)));t.push(m6(r,r.map((e,t)=>.0055-t*7e-4),5,[.2,.15,.1]))}let n=b6(t),r=n.attributes.position.count;return n.setAttribute(`aBend`,new K(new Float32Array(r),1)),n.setAttribute(`aLeaf`,new K(new Float32Array(r*2).fill(9),2)),n.deleteAttribute(`uv`),n},stone(){let e=new _d(.016,i2.lite?0:2),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=.75+.5*fy(t.getX(e)*90+3,t.getZ(e)*90+t.getY(e)*60);t.setXYZ(e,t.getX(e)*n*1.3,t.getY(e)*n*.7,t.getZ(e)*n)}return e.computeVertexNormals(),_6(e,7037528),e.setAttribute(`aBend`,new K(new Float32Array(t.count),1)),e.setAttribute(`aLeaf`,new K(new Float32Array(t.count*2).fill(9),2)),e.deleteAttribute(`uv`),e}};async function rb(e,t,n,r,i=null,a=!1){let o=`leaf`,s=`soft`,c=`bark`,l=`small`,u=new W,d=new sn,f=new fr,p=e=>{let t=Math.sin(e.x*12.9898+e.z*78.233)*43758.5453;return t-Math.floor(t)},m=e=>{let t;return()=>t||=e()},h=new Map,g=(e,n,r,o={})=>{if(a&&o.into!==`far`){let t=n!==c,r=o.into===l?[900,480,150]:t?[2600,1100,380]:[1500,500,170],i=o.low||e,a=(e,n)=>y6(e,n,t);o={...o,fine:null,mid:a(e,r[1]),midAt:o.into===l?30:40,low:a(i===e||!o.low?e:i,r[2]),at:o.into===l?70:130},e=a(e,r[0])}a&&o.into===`far`&&(e=y6(e,n===c?120:300,n!==c)),o.fine&&i&&(e=o.fine());let s;if(o.fine&&!i&&r.length&&(s=e,h.has(e)||h.set(e,o.fine)),!r.length)return;if((o.into===`far`||o.into===l)&&(r=[...r].sort((e,t)=>p(e)-p(t))),i&&o.full!==null)for(let t of r)i.push([o.full||e,n===c?`bark`:`leaf`,t,o.name]);let m=new ic(e,void 0,r.length);r.forEach((e,t)=>{d.setFromEuler(f.set(e.tx||0,e.r||0,e.tz||0)),m.setMatrixAt(t,u.compose($(e.x,e.y,e.z),d,$(e.s,e.sy||e.s,e.s)))}),m.computeBoundingSphere(),t({geo:e,fine:!!s,mat:n,into:o.into||`near`,cast:o.cast??!0,places:m.instanceMatrix.array,ball:[...m.boundingSphere.center,m.boundingSphere.radius],swap:!!(o.low||o.gone),mid:o.mid,midAt:o.midAt??16,low:o.low,at:o.at??60,gone:o.gone??1/0})},_=uy(2024),v=e=>Q.x+e,y=e=>Q.z+e,b=(t,n,r=1,i={})=>({x:v(t),z:y(n),y:e.height(v(t),y(n)),s:r,r:_()*Z,...i}),x=e=>Object.values(e.reduce((e,t)=>((e[Math.floor(t.x/(a?48:26))+`|`+Math.floor(t.z/(a?48:26))]||=[]).push(t),e),{})),S=[],C=(e,t,n)=>S.every(r=>Math.hypot(r[0]-e,r[1]-t)>n+r[2]),w=(e,t,r,i)=>{S.push([e,t,r]),i&&n.push({x:v(e),z:y(t),r:i})},T=[[u3.u+1,u3.v+1,1],[-20,-13,.85],[24,33,.9],[36,-14.5,.8],[48,14,.95],[30,-13.5,1.05],[-24,24,.95],[18,-26,1.1],[44,30,1.1],[58,4,1.15],[-26,-34,1],[30,42,1.05]],E=[[14.5,7.4,1],[20.6,5.6,.9],[-26,7.4,.9],[17.5,-7,.85],[41,-1.6,.9],[-6.5,28.5,.85],[31,26.5,.9],[-12.5,13.8,.95],[16.4,-11.4,1.05],[-12,-11,.9],[22,26,1],[33.6,1.2,.95],[6,-41,1]];T.forEach(e=>w(e[0],e[1],3.6,.42*e[2])),E.forEach(e=>w(e[0],e[1],2,.24)),[11,12].forEach((e,t)=>{let n=m(()=>x6(e,S6)),r=x6(e,{...S6,leaves:30,leaf:.5}),i=T.filter((e,n)=>n%2===t).map(e=>b(e[0],e[1],e[2]));for(let e of x(i))g(r.wood,c,e),g(r.leaves,o,e,{fine:()=>n().leaves,mid:r.leaves,midAt:14,low:r.leaves,at:40})}),[21,22].forEach((e,t)=>{let n=x6(e,C6),r=E.filter((e,n)=>n%2===t).map(e=>b(e[0],e[1],e[2]));for(let e of x(r))g(n.wood,c,e),g(n.leaves,s,e)});let D=[[],[]],O=[[],[],[]],k=[[],[]],A=i3.size/2-3,j=i3.x-Q.x,ee=i3.z-Q.z,M=(e,t)=>Math.min(g3(e,t)-.6,_3(e,t)-.8,x3(e,t)-3,function(e,t){let n=99;for(let r=1;r<h3.length;r++)n=Math.min(n,m3(e,t,h3[r-1],h3[r])-.8);return Math.min(n,Math.hypot(e-88,t+14)-3.4)}(e,t)-.7,C3(e,t)-.4,Math.hypot(e-u3.u,t-u3.v)-u3.r-1,Math.hypot(e-d3.u,t-d3.v)-d3.r-1,Math.hypot(e-f3.u,t-f3.v)-7,Math.hypot(e-p3.u,t-p3.v)-p3.r-1.2),N={},te=(e,t,n,r,i,a)=>{(N[e]||=[]).push(b(t,n,r)),w(t,n,i,a)},ne=[`jamun`,`jackfruit`,`kakke`,`mavu`,`banyan`,`jamun`,`palash`,`ashoka`,`mavu`,`punnaga`,`jackfruit`,`jamun`];for(let t of c3)for(let n=1;n<t.p.length;n++){let[r,i]=[t.p[n-1],t.p[n]],a=Math.hypot(i[0]-r[0],i[1]-r[1]);for(let n=_.range(1,6);n<a;n+=_.range(6,13)){let o=_()<.5?-1:1,s=n/a,c=t.w/2+_.range(2,3.6),l=Y(r[0],i[0],s)-(i[1]-r[1])/a*c*o,u=Y(r[1],i[1],s)+(i[0]-r[0])/a*c*o;M(l,u)<.6||x3(l,u)<6.5||l<0&&Math.abs(u-2)<10||!C(l,u,3.4)||e.height(v(l),y(u))<.8||te(_.pick([`kakke`,`ashoka`,`palash`,`kakke`]),l,u,_.range(.62,.92),1.6,.2)}}for(let t=0;t<15e3;t++){let r=j+_.range(-A,A),i=ee+_.range(-A,A),a=v(r),o=y(i),s=e.height(a,o);if(s<.55||M(r,i)<0)continue;let c=Math.hypot(r-14,i-2),l=r<2&&Math.abs(i-2)<11-r*.24,u=i<-20&&Math.abs(r-(l3.u+(i-l3.v)*.12))<5;if((l||u)&&_()>.006)continue;let d=py(r*.045+5,i*.045+2,3);if(c<46&&d<.46&&_()>.07)continue;let f=_();if(s<.95)f<.2&&C(r,i,2.2)?te(`pandan`,r,i,_.range(.75,1.25),.8,.5):f>.93&&C(r,i,4.2)&&te(`punnaga`,r,i,_.range(.7,1),1.8,.4);else if(f<.44){let e=fy(r*.034+9,i*.034+3),t=ne[Math.floor(J(e+_.range(-.16,.16),0,.999)*ne.length)],n=t===`banyan`,a=_()**.7*.62+(n?.85:.62);if(x3(r,i)<(n?14:7)||!C(r,i,n?6.5:2.6+a*1.3))continue;te(t,r,i,a,n?3.4:1.6,.45*a)}else if(f<.6){if(!C(r,i,3.3))continue;w(r,i,.4,.2);let e={...b(r,i,_.range(.7,1.22)),tx:_.range(-.06,.06),tz:_.range(-.06,.06)};O[t%3].push(e),n.at(-1).palm={...e,seed:31+t%3}}else if(f<.7){if(!C(r,i,2.2))continue;for(let e=0,t=2+Math.floor(_()*4);e<t;e++){let e=r+_.range(-1.5,1.5),t=i+_.range(-1.5,1.5);M(e,t)>0&&C(e,t,.45)&&te(`adike`,e,t,_.range(.7,1.15),.25,.12)}}else if(f<.76){if(fy(r*.06+2,i*.06+7)<.52||!C(r,i,3))continue;te(`bamboo`,r,i,_.range(.7,1.05),1.1,.85)}else if(f<.86){if(!C(r,i,1.5))continue;w(r,i,.6,.14),k[t%2].push(b(r,i,_.range(.8,1.35)))}else C(r,i,.6)&&(N[_()<.6?`taro`:`turmeric`]||=[]).push(b(r,i,_.range(.7,1.5)))}let P=(e,t=55,n=a&&t<60?t*1.7:t)=>Object.values(e.reduce((e,t)=>((e[Math.floor(t.x/n)+`|`+Math.floor(t.z/n)]||=[]).push(t),e),{})),F=e=>Math.hypot(e.x-Q.x-8,e.z-Q.z-4)<46;O.forEach((e,t)=>{let n=m(()=>g6(31+t)),r=g6(31+t,.6),a=g6(31+t,0),s=e.filter(F);for(let e of P(s,30))g(r.wood,c,e,{fine:()=>n().wood,mid:r.wood,midAt:20,low:a.wood,at:85}),g(r.leaves,o,e,{fine:()=>n().leaves,mid:r.leaves,midAt:20,low:a.leaves,at:85});for(let t of P(e.filter(e=>!F(e)),40))g(r.wood,c,t,{full:i&&n().wood,low:a.wood,at:85}),g(r.leaves,o,t,{full:i&&n().leaves,low:a.leaves,at:85})});for(let[e,t]of Object.entries(N)){let[n,r]=[0,1].map(t=>u6[e](t)),i=m(()=>u6[e](2)),a=!r.wood;for(let u of P(t,a?16:24))r.wood&&g(r.wood,c,u,{fine:()=>i().wood,name:e,mid:r.wood,midAt:13,low:n.wood,at:42}),g(r.leaves,e===`bamboo`||a?s:o,u,a?{fine:()=>i().leaves,name:e,cast:!1,into:l,mid:r.leaves,midAt:7,low:n.leaves,at:26,gone:100}:{fine:()=>i().leaves,name:e,mid:r.leaves,midAt:13,low:n.leaves,at:42});a||D[0].push(...t.filter(t=>![`bamboo`,`pandan`,`adike`,`kakke`,`ashoka`].includes(e)))}{let e=new p6,t=new G;for(let n=0;n<210;n++){let n=_()*Z,r=_()**1.3*4.6,i=$(Math.cos(n),0,Math.sin(n)),a=_.range(.14,.3);t.setHSL(_.range(.23,.3),.5,_.range(.16,.3)),e.leaf(i.clone().multiplyScalar(.19).add($(0,r,0)),$(i.x*.7,-.75,i.z*.7).normalize(),$(-i.z,0,i.x),a,a*.72,t,.3,.1,$(i.x*.8,.6,i.z*.8).normalize())}let n=e.geo();for(let e of P([...O.flat(),...D.flat()].filter(e=>!F(e)&&_()<.42),40))g(n,s,e.map(e=>({...e,s:D.flat().includes(e)?1.6:1,sy:e.s})),{cast:!1,into:l,gone:90})}k.forEach((e,t)=>{let n=function(e){let t=uy(e),n=new p6,r=[$(0,-.1,0),$(.03,.9,0),$(.02,1.9,.04)],i=[m6(r,[.13,.1,.06],10,[.55,.62,.35])],a=new G;for(let e=0;e<9;e++){let i=e*2.4,o=Y(1.3,.35,e/9),s=t.range(1.5,2.1),c=$(Math.cos(i),0,Math.sin(i)),l=$(-c.z,0,c.x),u=r[2].clone();a.setHSL(.25+t()*.02,.55,.3);for(let i=1;i<=16;i++){let d=i/16,f=r[2].clone().addScaledVector(c,s*d*Math.cos(o)).add($(0,s*(d*Math.sin(o)-d*d*.75),0)),p=.26*Math.sin(Math.PI*((i-1)/16)**.6),m=.26*Math.sin(Math.PI*d**.6)*(t()<.14?.55:1);for(let t of[-1,1]){let r=u.clone().addScaledVector(l,t*p).add($(0,p*.35,0)),o=f.clone().addScaledVector(l,t*m).add($(0,m*.35,0)),s=$(-l.x*t*.3,1,-l.z*t*.3).normalize(),c=(i-1)/16*.99,h=d*.99;n.tri(u,r,f,s,a,d,[e+c,0,e+c,t,e+h,0]),n.tri(r,o,f,s,a,d,[e+c,t,e+h,t,e+h,0])}u=f}}return{wood:b6(i),leaves:n.geo()}}(41+t);for(let t of P(e))g(n.wood,c,t),g(n.leaves,s,t)});let re=[],ie=[],ae=[],I=[],L=[],oe=[[],[],[]];for(let e of S3){let t=Math.round(e.a*e.b*17);for(let n=0;n<t;n++){let t=_()*Z,r=Math.sqrt(_()),i=e.u+Math.cos(t)*e.a*r,a=e.v+Math.sin(t)*e.b*r;if(g3(i,a)<.15||x3(i,a)<.35)continue;let o=fy(i*.55+5,a*.55),s=b(i,a,_.range(.75,1.2));r<.55&&_()<.13?oe[n%3].push({...s,s:_.range(.75,1.1)}):o<.42?(n%2?re:ie).push(s):o<.6?ae.push(s):o<.74?I.push(s):L.push(s)}}for(let t=0;t<900;t++){let t=j+_.range(-A,A),n=ee+_.range(-A,A);if(e.height(v(t),y(n))<.9||M(t,n)<0)continue;let r=py(t*.06,n*.06+3,3);r>.55?ae.push(b(t,n,_.range(.7,1.1))):r<.42&&_()<.6&&L.push(b(t,n,_.range(.9,1.6)))}for(let e=0;e<90;e++){let e=_()*Z,t=_.range(9.5,11.5),n=l3.u+Math.cos(e)*t*1.15,r=l3.v+Math.sin(e)*t,i=_3(n,r);i>.3&&i<1.8&&g3(n,r)>.4&&L.push(b(n,r,_.range(.9,1.5)))}for(let e=0;e<26;e++){let t=e/26*Z+_.range(-.06,.06),n=u3.r-2.6+_.range(-.7,.4),r=u3.u+Math.cos(t)*n,i=u3.v+Math.sin(t)*n;g3(r,i)>.5&&re.push(b(r,i,1.35),b(r+.4,i+.2,1.1))}let se=[],ce=[[],[]];for(let t=0;t<9500;t++){let n=j+_.range(-A,A),r=ee+_.range(-A,A);if(e.height(v(n),y(r))<.8||M(n,r)<.3)continue;let i=Math.hypot(n-14,r-2),a=n<0&&Math.abs(r-2)<14-n*.3,o=py(n*.09+7,r*.09,3);(a?_()>.05:i<44?_()>.09:o<.3)||(_()<.7?se.push(b(n,r,_.range(1.1,2.3))):ce[0].length+ce[1].length<1500&&ce[t%2].push(b(n,r,_.range(1.3,2.6))))}let le={cast:!0,into:l,gone:130};{let e=T6(6,9,8),t={cast:!1,into:l,gone:95};for(let n of P(se,36))g(e,s,n,t);[[91,0xf3e3ea],[92,0xe07a34]].forEach(([e,n],r)=>{let i=w6(n),a=x6(e,{...i,flower:{...i.flower,p:.1,n:1},sat:.5,light:r?.13:.16,hue:r?.25:.28,fork:[5,3],leaves:15,leaf:.13,puff:.2});for(let e of P(ce[r],36))g(a.wood,c,e,t),g(a.leaves,s,e,t)})}t(null,`garden`);for(let[e,n]of h)t({finer:n(),geo:e});let{leafy:ue=[],sod:R=[],vines:de=[]}=await r;for(let[e,t]of[[0xd6337c,de.filter((e,t)=>t%3!=2)],[0xfff4f8,de.filter((e,t)=>t%3==2)]]){let n=new p6,r=new G,i=new G;for(let t=0;t<150;t++){let t=_()*Z,a=_.range(-.8,1),o=$(Math.cos(t),a,Math.sin(t)).normalize(),s=o.clone().multiplyScalar(_.range(.05,.3)),c=$(-Math.sin(t),0,Math.cos(t));if(_()<.55){i.set(e).multiplyScalar(_.range(.75,1.15));for(let e=0;e<3;e++){let r=t+e*2.1;n.leaf(s,$(Math.cos(r),.5,Math.sin(r)).normalize(),$(-Math.sin(r),0,Math.cos(r)),.045,.04,i,.7,.15,$(o.x*.4,.9,o.z*.4))}}else r.setHSL(.27,.45,_.range(.17,.27)),n.leaf(s,o,c,.09,.055,r,.6,.15,$(o.x*.4,.9,o.z*.4))}t.length&&g(n.geo(),s,t.map(e=>({...e,r:_()*Z})),le)}let fe=(e,t,n,r)=>{for(let i of P(n,22))g(e,t,i,r)};fe(E6(1,{stems:26,radius:.16,height:.42,foliage:5,fl:.035,spike:!0,colors:[9404368,0xa08ce0,8023236]}),s,re,le),fe(E6(2,{stems:22,radius:.17,height:.5,foliage:5,fl:.035,spike:!0,colors:[0xb48fd8,0x9a7fce,0xd0a8e0]}),s,ie,le),fe(E6(3,{stems:11,radius:.13,height:.34,foliage:6,fl:.05,petal:.026,colors:[0xffffff,0xfdf6ea,0xffe9f0],eye:0xf2b632}),s,ae,le),fe(E6(4,{stems:13,radius:.13,height:.3,foliage:8,fl:.05,petal:.028,colors:[0xf79a1c,0xf5b52e,0xee7b20],eye:0xb5561a}),s,I,le),fe(T6(5),s,L,le),[0xd8344a,0xf6b9c4,0xfbe3a1].forEach((e,t)=>{let n=x6(51+t,w6(e));fe(n.wood,c,oe[t],le),fe(n.leaves,s,oe[t],le)});let pe=[],me=[];for(let t=0;t<90&&pe.length<46;t++){let t=_()*Z,n=_.range(2,8),r=l3.u+Math.cos(t)*n*1.1,i=l3.v+Math.sin(t)*n;if(_3(r,i)>-.6||fy(r*.35,i*.35)<.45)continue;let a={x:v(r),z:y(i),y:e.pondY+.012,s:_.range(.7,1.35),r:_()*Z};pe.push(a),_()<.24&&me.push({...a,s:1.1})}g(function(){let e=new p6,t=new G(5208634);for(let n=0;n<18;n++){let r=.2+n/18*(Z-.4),i=.2+(n+1)/18*(Z-.4);e.tri($(0,0,0),$(Math.cos(i)*.24,.008,Math.sin(i)*.24),$(Math.cos(r)*.24,.008,Math.sin(r)*.24),$(0,1,0),n%2?t:t.clone().multiplyScalar(.9),0)}return e.geo()}(),s,pe,le),g(function(){let e=new p6,t=new G(0xf4b9cf),n=new G(0xf6cf57);for(let n=0;n<3;n++)for(let r=0;r<9;r++){let i=r/9*Z+n*.35,a=.35+n*.45;e.leaf($(0,.03,0),$(Math.cos(i)*Math.cos(a),Math.sin(a),Math.sin(i)*Math.cos(a)),$(-Math.sin(i),0,Math.cos(i)),.15-n*.02,.07,t,0,.2)}for(let t=0;t<9;t++){let r=t/9*Z;e.leaf($(0,.05,0),$(Math.cos(r)*.4,1,Math.sin(r)*.4).normalize(),$(-Math.sin(r),0,Math.cos(r)),.05,.02,n,0)}return e.geo()}(),s,me,le);{let e=x6(71,{...w6(0xffffff),flower:null,leaf:.13,wide:.5,leaves:18}),t=ue.map(e=>({...e,s:e.s*.75,r:_()*Z}));g(e.wood,c,t,le),g(e.leaves,s,t,le)}{let e=new p6,t=new G;for(let n=0;n<16;n++){let n=_()*Z,r=_()*.12;t.setHSL(_.range(.17,.27),.4,_.range(.2,.36)),e.leaf($(Math.cos(n)*r,0,Math.sin(n)*r),$(Math.cos(n)*.4,1,Math.sin(n)*.4).normalize(),$(-Math.sin(n),0,Math.cos(n)),_.range(.14,.3),.014,t,.8,.1,$(0,1,0))}R.length&&g(e.geo(),s,R.map(e=>({...e,r:_()*Z})),{cast:!1,into:l})}let he=e.map,ge=uy(5),_e={},ve=[g6(61,-1),g6(62,-1)],ye=(e,t,n,r=1)=>{let i=new _d(1,r).toNonIndexed(),a=i.attributes.position,o=[],s=new G,c=$();for(let r=0;r<a.count;r++){c.fromBufferAttribute(a,r);let i=.42+1.1*py(c.x*2.4+e,c.z*2.2+c.y*1.7+e,3);c.multiplyScalar(i),c.y*=t,a.setXYZ(r,c.x,c.y+t,c.z),s.setHSL(n,.42,.11+.12*X(-.4,1,c.y/t)+fy(r,e)*.03),o.push(s.r,s.g,s.b)}i.setAttribute(`color`,new K(o,3)),i.setAttribute(`aBend`,new K(new Float32Array(a.count),1)),i.setAttribute(`aLeaf`,new K(Float32Array.from({length:a.count*2},(e,t)=>t%2?6:0),2)),i.deleteAttribute(`uv`),i.computeVertexNormals();{let e=i.attributes.normal,n=$(),r=$();for(let i=0;i<a.count;i++)n.set(a.getX(i),(a.getY(i)-t)/t,a.getZ(i)).normalize(),r.fromBufferAttribute(e,i).multiplyScalar(.35).add(n).normalize(),e.setXYZ(i,r.x,r.y,r.z)}return i},be=(e,t)=>{let n=e+`|`+Math.floor(t.x/640)+`|`+Math.floor(t.z/640);(_e[n]||=[]).push(t)};for(let t=he.z0+6;t<-he.z0-6;t+=10.5)for(let n=he.x0+6;n<-he.x0-6;n+=10.5){let r=n+ge.range(-5,5),i=t+ge.range(-5,5),a=e.coverAt(r,i);if(Math.max(Math.abs(r-i3.x),Math.abs(i-i3.z))<i3.size/2-1)continue;let o=e.coarse(r,i);if(o<.25)continue;let s=ge();if(a===1?s<.97:a===5?s<.3:(a===3||a===4)&&s<.09){let e=r<500;a===1&&ge()<.75&&be(`d`,{x:r+ge.range(-5,5),y:o-.3,z:i+ge.range(-5,5),s:ge.range(2.2,3.6),sy:ge.range(1.6,2.9),r:ge()*Z}),ge()<(e?.52:.36)?be(`p`+(s<.3?0:1),{x:r,y:o,z:i,s:ge.range(.75,1.15),r:ge()*Z}):be(Math.hypot(r-Q.x,i-Q.z)<420?`t`:`d`,{x:r,y:o+1,z:i,s:ge.range(3.2,5.4),sy:ge.range(3,5),r:ge()*Z})}else a===8&&s<.95&&be(Math.hypot(r-Q.x,i-Q.z)<420?`r`:`m`,{x:r,y:o-.2,z:i,s:ge.range(3.4,5.2),sy:ge.range(1.7,2.7),r:ge()*Z})}let xe={d:ye(3,1,.27),m:ye(8,1,.24)},Se={d:ye(3,1,.27,0),m:ye(8,1,.24,0)},Ce=[g6(61,-2),g6(62,-2)],we=(e,t)=>{let n=e.clone();t.computeBoundingBox();let r=t.boundingBox,i=r.getCenter($()),a=r.getSize($());return n.scale(a.x*.46,a.y*.46,a.z*.46).translate(i.x,r.min.y+a.y*.04,i.z)},Te=x6(81,{...S6,levels:2,fork:[6,4],trunk:2.2,leaves:22,leaf:.95,wide:.42,puff:.95,girth:.22}),Ee=x6(82,{...S6,levels:2,fork:[6,4],trunk:.9,girth:.12,spread:.9,leaves:22,leaf:.6,wide:.45,puff:.7,hue:.235,light:.2}),et=[];for(let e=0;e<11;e++){let t=e*.571+_()*.3,n=_.range(.7,1.5);et.push(m6([$(0,_.range(.5,.9),0),$(Math.cos(t)*n*.55,.42,Math.sin(t)*n*.55),$(Math.cos(t)*n,-.5,Math.sin(t)*n)],[.035,.028,.02],4,[.7,.6,.5]))}Ee.wood=b6([Ee.wood,...et]);let tt=we(xe.d,Te.leaves),nt=we(xe.m,Ee.leaves);for(let[e,t]of Object.entries(_e)){if(e[0]===`t`||e[0]===`r`){let n=e[0]===`t`?Te:Ee,r=t.map(t=>({...t,y:t.y-(e[0]===`t`?1:-.35),s:t.s*(e[0]===`t`?.3:.42),sy:void 0})),i=e[0]===`t`?tt:nt;for(let e of P(r,a?220:90))g(n.wood,c,e,{cast:!1,into:`far`,gone:230}),g(n.leaves,o,e,{cast:!1,into:`far`,low:i,at:120});continue}let n=e.split(`|`)[0];if(n[0]===`p`){let e=ve[+n[1]],r=Ce[+n[1]];for(let n of P(t,a?460:210))g(e.wood,c,n,{cast:!1,into:`far`,full:null,low:r.wood,at:220,gone:1400}),g(e.leaves,o,n,{cast:!1,into:`far`,full:null,low:r.leaves,at:220})}else for(let e of P(t,a?460:210))g(xe[n],o,e,{cast:!1,into:`far`,full:null,low:Se[n],at:190})}t(null,`all`)}var ib=new U;function ab(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ib.copy(t),ib[r]=0,ib.normalize();let l=.5*o/(o+s),u=1-ib.angleTo(e)/c;return Math.sign(ib[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ob=class e extends ll{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ab(m,c,`z`,`y`,i,n),f[a+1]=1-ab(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ab(m,c,`z`,`y`,i,n),f[a+1]=1-ab(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ab(m,c,`x`,`z`,i,e),f[a+1]=ab(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ab(m,c,`x`,`z`,i,e),f[a+1]=1-ab(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ab(m,c,`x`,`y`,i,e),f[a+1]=1-ab(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ab(m,c,`x`,`y`,i,e),f[a+1]=1-ab(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function sb(e=.232,t=.405){let n=[[-.5,.004],[-.47,.022],[-.42,.024],[-.375,.006],[-.3,0],[-.1,.002],[-.055,.014],[0,.018],[.055,.014],[.1,.002],[.3,0],[.4,.004],[.44,.017],[.5,.016]],r=[],i=[],a=[[-.5,0],[.42,.013],[.5,.016]],o=n.length;for(let[i,o]of a)for(let[a,s]of n)r.push(a*e,s+o,i*t);for(let[i,a]of n)r.push(i*e,a-.012,.5*t);for(let e=0;e<a.length;e++)for(let t=0;t<o-1;t++){let n=e*o+t,r=n+o;i.push(n,r,n+1,n+1,r,r+1)}let s=new ao;s.setAttribute(`position`,new K(r,3)),s.setAttribute(`uv`,new K(r.flatMap((e,t)=>t%3?[]:[r[t]*2,r[t+2]*2]),2)),s.setIndex(i);let c=s.toNonIndexed();return c.computeVertexNormals(),c}function cb(e=.232,t=.405){let n=[[-.5,.008],[-.44,.024],[-.33,0],[0,.014],[.33,0],[.5,.018]],r=[],i=[],a=n.length;for(let[i,a]of n)r.push(i*e,a,-.5*t);for(let[i,a]of n)r.push(i*e,a+.016,.5*t);for(let[i,a]of n)r.push(i*e,a-.012,.5*t);for(let e=0;e<2;e++)for(let t=0;t<a-1;t++){let n=e*a+t,r=n+a;i.push(n,r,n+1,n+1,r,r+1)}let o=new ao;o.setAttribute(`position`,new K(r,3)),o.setAttribute(`uv`,new K(r.flatMap((e,t)=>t%3?[]:[r[t]*2,r[t+2]*2]),2)),o.setIndex(i);let s=o.toNonIndexed();return s.computeVertexNormals(),s}var lb=class{constructor(e=5){this.list=[],this.r=uy(e)}slope(e,t,n,r=1,i=.5){let a=new U(...e),o=new U(...t).sub(a),s=a.clone().sub(new U(...n)),c=o.length(),l=s.length();o.normalize(),s.normalize();let u=s.clone().cross(o),d=1;u.y<0&&(u.negate(),d=-1);let f=.2*r,p=.325*r,m=Math.round(c/f),h=Math.round(l/p),g=new W,_=new sn,v=o.clone().multiplyScalar(d),y=new W().makeBasis(v,u,s),b=new sn().setFromRotationMatrix(y),x=this.r,S=new fr;for(let e=0;e<h;e++)for(let t=0;t<m;t++){let n=a.clone().addScaledVector(o,(t+.5)*(c/m)).addScaledVector(s,-(e+.42)*(l/h));_.setFromEuler(S.set((x()-.5)*.03,(x()-.5)*.028,(x()-.5)*.02)),n.addScaledVector(u,x()*.004*r);let d=fy(n.x*.7+3,n.z*.7+n.y),f=new G().setHSL(.032+x()*.022+d*.012,.52+x()*.14,.27+x()*.1+d*.05),p=J((fy(n.x*1.6+9,n.z*1.6-n.y)-.62)*3+(1-e/h)*.12)*i;f.lerp(new G(3947052),p),x()<.05&&f.multiplyScalar(.66),this.list.push([g.clone().compose(n,b.clone().multiply(_),new U(+r,r,r)),f])}return this}build(e,t){let n=new ic(sb(),t,this.list.length);return this.list.forEach(([e,t],r)=>{n.setMatrixAt(r,e),n.setColorAt(r,t)}),n.castShadow=n.receiveShadow=!0,n.computeBoundingSphere(),e.add(n),n.userData.plain=cb(),n}};function ub(e,t,n,r=1,i=()=>.5){let a=new U(...t),o=new U(...n),s=Math.round(a.distanceTo(o)/(.36*r)),c=o.clone().sub(a).normalize(),l=Math.atan2(c.x,c.z);for(let t=0;t<s;t++){let n=a.clone().lerp(o,(t+.5)/s);e.add(`clay`,new fl(.125*r,.14*r,.4*r,14,1,!0,-Math.PI/2,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2*0),{at:[n.x,n.y,n.z],rot:[0,l,0],tint:i()<.2?9060648:0xa8512f,vary:.14,r:i})}for(let[t,n]of[[a,-1],[o,1]]){let i=t.clone().addScaledVector(c,-n*-.02),a=new vd([[0,0],[.09,0],[.095,.03],[.05,.06],[.04,.1],[.075,.15],[.07,.2],[.03,.25],[.022,.3],[0,.38]].map(([e,t])=>new H(e*r,t*r)),18);e.add(`clay`,a,{at:[i.x,i.y+.1*r,i.z],tint:0xa04c2c})}}var db=e=>Math.atan2(Math.sin(e),Math.cos(e)),fb={stand:{y:.225,hips:0,belly:0,chest:0,neck:0,fx:.118,fy:.036,hx:-.162,hy:.063,hd:0,t0:-.1,t1:-.25,t2:-.45,t3:-.4},sit:{y:.077,hips:.66,belly:.05,chest:-.05,neck:.12,fx:.082,fy:.034,hx:-.142,hy:.021,hd:.98,t0:.8,t1:.16,t2:.42,t3:.76},eat:{y:.2,hips:-.05,belly:-.05,chest:-.16,neck:-.62,fx:.112,fy:.034,hx:-.15,hy:.05,hd:.2,t0:.1,t1:.2,t2:.1,t3:-.2},scratch:{y:.185,hips:.4,belly:.14,chest:.06,neck:-.05,fx:.215,fy:.3,hx:-.15,hy:.05,hd:.3,t0:.3,t1:.2,t2:0,t3:-.3},proud:{y:.24,hips:-.2,belly:-.03,chest:.05,neck:.1,fx:.135,fy:.034,hx:-.15,hy:.066,hd:-.1,t0:-1,t1:-1.35,t2:-1.45,t3:-1.7},loaf:{y:.074,hips:.02,belly:.03,chest:.05,neck:.12,fx:.142,fy:.021,hx:-.16,hy:.021,hd:.98,t0:1,t1:.5,t2:.42,t3:.76}};{let e=e=>g4.bones.find(t=>t.n===e).at,t=e=>({loin:0,rib:0,nape:0,...e});Object.assign(g4,{spine:[`hips`,`loin`,`belly`,`rib`,`chest`],tail:7,poses:{stand:t({...fb.stand,y:e(`hips`)[1],fx:e(`wrL`)[0],hx:e(`hkL`)[0],hy:e(`hkL`)[1]}),sit:{...fb.sit,...h4.sit},loaf:t({...fb.loaf,hy:.024}),side:{...fb.loaf,...h4.side}},fix:()=>Object.fromEntries([`sit`,`side`].map(e=>[e,{w:0,sway:e===`sit`,q:Object.fromEntries(Object.entries(h4[e].fixed).map(([e,t])=>[e,new sn(...t)]))}]))})}var pb=[-.75,-1.15,-1.3,-.9],mb=(e,t,n)=>[e*Math.cos(n)-t*Math.sin(n),e*Math.sin(n)+t*Math.cos(n)],hb=(e,t,n,r,i,a,o)=>{let s=Math.hypot(...i),c=Math.hypot(...a),l=n-e,u=r-t,d=J(Math.hypot(l,u),Math.abs(s-c)+.002,s+c-8e-4),f=Math.acos(J((s*s+d*d-c*c)/(2*s*d),-1,1))*o,p=Math.atan2(u,l)+f,m=e+Math.cos(p)*s,h=t+Math.sin(p)*s;return[p-Math.atan2(i[1],i[0]),Math.atan2(t+u/Math.hypot(l,u)*d-h,e+l/Math.hypot(l,u)*d-m)-Math.atan2(a[1],a[0])]};async function gb(e,t,n,r,i,a,o={},s=()=>{},c=12){let l=uy(404),u=[],d=(e,t,n)=>new U(e,t,n),f=c,p={},m={value:.3},h=e=>p[e]||=(()=>{let t=new uf({color:0xffffff,roughness:.08,clearcoat:1,clearcoatRoughness:.015,envMapIntensity:1.3}),n=new G(e);return t.onBeforeCompile=e=>{e.uniforms.uC={value:n},e.uniforms.uSlit=m,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vE,vC;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vE=normalize(position); vC=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz/length(position)-vE;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vE,vC; uniform vec3 uC; uniform float uSlit;`).replace(`#include <color_fragment>`,`
      // light bends at the wet front and meets the iris a little deeper, so the pupil shifts as you walk past
      vec3 o=normalize(vE), q=refract(-normalize(vC),o,.75); vec2 e=(o+q*max(0.,(o.x-.68)/max(.05,-q.x))).zy/.733; if(o.x<.68) e=o.zy/.733; float d=length(e), a=atan(e.y,e.x), fib=.5+.5*sin(a*61.+sin(a*23.)*2.2+d*7.), fib2=.5+.5*sin(a*29.+sin(a*9.)*3.);
      vec3 iris=mix(uC*vec3(1.16,1.,.74),uC*vec3(.8,.92,.8),smoothstep(.3,.92,d))*(.91+.07*fib*fib2*smoothstep(.22,.5,d)+.08*fib2)*(1.-.3*e.y)*mix(.5,1.,smoothstep(.62,.1,o.y)); iris=mix(iris,vec3(.022,.018,.013),smoothstep(.88,1.04,d)*.96); float p=length(e/vec2(uSlit*(1.-.35*abs(e.y)/.6),.46+.3*uSlit)); iris=mix(iris*.55,iris,smoothstep(.98,1.35,p)); iris*=smoothstep(.93,1.04,p); iris=mix(iris,vec3(.22,.10,.085),smoothstep(1.02,1.2,d)*smoothstep(-.45,-.7,o.z)); if(o.x<-.1) iris=vec3(.02); diffuseColor.rgb=iris;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*.06;`)},t.customProgramCacheKey=()=>`eye`,t})(),g={},_=e=>g[e]||=new lf({color:e,roughness:.9,side:2}),v=new uf({color:0xc9837b,roughness:.42,clearcoat:.35}),y=new uf({color:2366749,roughness:.42,clearcoat:.35}),b=new lf({color:2890263,roughness:.8}),x=new lf({vertexColors:!0,roughness:.9,side:2}),S={},C=(e,t)=>S[e]||=(()=>{let n=[],r=[],i=[],a=new G,o=new G(t.coat(.2,.372,.035,e)),s=new G(e===`black`?4864053:0xe0a698),c=new G(e===`black`?5591120:0xf3e8dc);for(let e=0;e<2;e++)for(let t=0;t<=14;t++)for(let i=0;i<=14;i++){let l=t/14,u=i/14*2-1,d=.0225*(1-l)**.72+8e-4,f=.011*(1-l*.75)*(1-u*u);n.push(-f-.004*l*l+(e?.0011:0),l*.043,u*d),a.copy(e?s:o),e?a.lerp(c,J(Math.abs(u)*1.5-.7)*.5).multiplyScalar(.72+.35*l):a.multiplyScalar(.8+.25*fy(u*9,l*14)),r.push(a.r,a.g,a.b)}for(let e=0;e<2;e++)for(let t=0;t<14;t++)for(let n=0;n<14;n++){let r=e*225+t*15+n,a=r+14+1;i.push(r,a,r+1,r+1,a,a+1)}let l=uy(3);for(let e=0;e<46;e++){let e=l()<.5?-1:1,t=l()*.5,a=n.length/3,o=t*.043,s=e*.0205*(1-t)**.72,u=l.range(.008,.016);n.push(.001,o,s,.001,o+.0012,s,.006,o+u*.55,s-e*u*.8);for(let e=0;e<3;e++)r.push(c.r,c.g,c.b);i.push(a,a+1,a+2)}let u=new ao;return u.setAttribute(`position`,new K(n,3)),u.setAttribute(`color`,new K(r,3)),u.setIndex(i),u.computeVertexNormals(),u})(),w=new uf({color:328965,roughness:.08,clearcoat:1}),T=function(e){let t=new pp().load(`./data/pingu.webp`);t.colorSpace=ut,t.flipY=!1,t.anisotropy=4,t.premultiplyAlpha=!1;let n=(t,n)=>(t.onBeforeCompile=t=>{t.uniforms.uSun=e.dir,t.uniforms.uSunC=e.color,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWn;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
vWn=normalize(mat3(modelMatrix)*objectNormal);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWn; uniform vec3 uSun,uSunC;`).replace(`#include <opaque_fragment>`,`outgoingLight+=diffuseColor.rgb*vec3(1.,.42,.26)*uSunC*pow(abs(dot(normalize(vWn),uSun)),1.5)*${n.toFixed(2)};
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>`thin`+n,t),r=n(new uf({map:t,roughness:.62,sheen:.35,sheenRoughness:.6,sheenColor:0xffe2d2,side:2}),.3);return{fur:{length:.0135,density:3300,deep:.88,rough:.8,coat:`
  uniform sampler2D uCoat;
  float V(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
  float tailY(float x){ float u=-.2-x; return .2572+u*(-.0884+u*(1.1857+u*2.3197)); }
  float near(vec2 p,vec2 a,vec2 b){ b-=a; return length(p-a-b*clamp(dot(p-a,b)/dot(b,b),0.,1.)); }
  vec2 place(vec3 p){
    if(p.x>.17&&p.y>.285){ vec3 d=normalize(p-vec3(.205,.33,0.)); return vec2(clamp(atan(d.z,d.x)/5.4+.5,.002,.998),clamp((1.-(asin(d.y)+1.)/2.5)*.5,.002,.498)); }
    if(p.x<-.196&&abs(p.y-tailY(p.x))<.024) return vec2(clamp((p.x+.46)/.28,.004,.996)*.625,.8945+.0938*(.5-clamp((p.y-tailY(p.x))/.036,-.48,.48)));
    return vec2(clamp((p.x+.2)/.4,.002,.998)*.625,.5+clamp(1.-(atan(p.y-.23,-p.z)+.6)/2.5,.002,.997)*.3906);
  }
  // returns the colour; w is how much of a banded, dark hair this is
  vec3 coat(vec3 p,float hair,float up,float px,out float w){
    float n=V(p*70.+11.); vec3 white=mix(vec3(.70,.68,.635),vec3(.60,.565,.505),V(p*24.)*.6+n*.2)*(.90+.14*hair), pig; float m=0.; w=0.;
    if(p.y>1.){ m=1.; pig=mix(vec3(.105,.075,.05),vec3(.032,.025,.02),smoothstep(.35,.7,V(p*vec3(150.,60.,150.)))*.7); }
    else if(p.y<.2&&(p.x<-.1||p.y<.165)&&!(p.x<-.196&&abs(p.y-tailY(p.x))<.02)){ float az=abs(p.z), e=(n-.5)*.7+(V(p*190.+4.)-.5)*.45;
      if(p.x<-.06&&p.y>.07){ float d=min(near(p.xy,vec2(-.170,.212),vec2(-.150,.150)),near(p.xy,vec2(-.150,.150),vec2(-.184,.084))), strip=smoothstep(.0125,.006,d+e*.007)*smoothstep(.058,.047,az)*(p.z>0.?smoothstep(.026,.036,az):1.), bars=p.z>0.?smoothstep(.026,.018,d+e*.012)*smoothstep(.040,.032,az)*smoothstep(-.05,.35,sin(p.y*300.+p.x*150.+n*4.)+.3)*smoothstep(.078,.09,p.y)*smoothstep(.128,.114,p.y):0.; m=max(strip,bars); pig=mix(vec3(.12,.10,.08),vec3(.035,.03,.026),max(strip*.8,.5)); } // the backs of the hind legs are dark, and the inside of the right one is barred
      if(length(vec3(p.x-.109,p.y-.044,(az-.0402)*.8)/vec3(.0065,.0075,.0075))+(n-.5)*.5<1.){ m=1.; pig=vec3(.03,.025,.022); } // a dark spot at the back of each wrist
      if(p.y<.0035){ m=0.; white=p.z>0.&&p.x>.116&&p.x<.1415?vec3(.045,.035,.035):vec3(.62,.30,.26); } } // pads: pink, but the large one of her right front paw is black
    else { vec2 u=place(p); vec4 t=u.x<0.||(p.x>-.196&&p.y<.285&&(p.x>.165||(p.z>.03&&p.y<.27)||p.y-.23<.66*p.z))?vec4(0.):textureLod(uCoat,u,px); m=clamp((t.a-.25)/.75,0.,1.); pig=t.rgb*(p.x<.165?.30:mix(.24,1.,smoothstep(.025,.17,dot(t.rgb,vec3(.3,.59,.11))))); if(p.x<-.196) pig*=(.55+1.1*smoothstep(-.1,.7,sin(p.x*240.+n*2.5)))*mix(.22,1.,smoothstep(-.425,-.385,p.x)); } // rings on the tail, ending in a black tip
    if(p.x>.23&&p.y>.285&&p.y<.34){ float az=abs(p.z); white=mix(white,vec3(.66,.42,.37),.55*exp(-pow(length(vec3(p.x-.2525,p.y-.3262,az-.0085))/.0045,2.))+.5*exp(-pow(length(vec3(p.x-.266,(p.y-.3125)*.8,p.z*.7))/.0062,2.))); // skin shines through at the tear corner and round the nose
      float my=.3036-.0046*smoothstep(0.,.0065,az)+.0055*smoothstep(.0085,.022,az); white=mix(white,vec3(.30,.15,.12),smoothstep(.0012,.0001,abs(p.y-my))*smoothstep(.0205,.008,az)*step(.24,p.x)*.5); }
    m=mix(smoothstep(.42,.58,m+(hair-.5)*.55),m,clamp(px*.5,0.,1.)); if(m<.01) return white;
    // agouti: each dark hair is pale for a stretch below its dark tip
    float k=fract(hair*7.31+.17), band=smoothstep(.34,.5,up)*(1.-smoothstep(.70,.88,up))*step(.38,k), l=dot(pig,vec3(.3,.59,.11)); pig*=.60; vec3 c=pig*(.62+.5*hair); c=mix(c,mix(pig*1.9,vec3(.40,.33,.255),.28),band*(p.x<.165?(.10+.26*smoothstep(.35,.8,V(p*vec3(300.,520.,520.)+2.)))*smoothstep(-.43,-.38,p.x):.62-.52*smoothstep(.055,.012,l))); w=m; return mix(white,c*mix(1.,1.12,1.-px*.3),m);
  }`,flow:`vec3 flow(vec3 p){ return p.y>1.?vec3(-.25,1.,0.):p.x>.185&&p.y>.28?normalize(p-vec3(.268,.318,0.))*1.1:p.y<.15?vec3(-.18,-1.,0.):p.x<-.2?vec3(-1.,.05,0.):vec3(-.95,-.42,0.); }`,atlas:t},skins:{ear:{1:r,[-1]:r},hair:new lf({vertexColors:!0,roughness:.62,envMapIntensity:.7,side:2}),nose:n(new uf({vertexColors:!0,roughness:.46,clearcoat:.22,clearcoatRoughness:.45,specularIntensity:.6}),.06)}}}(n),E=T.fur,D={pingu:f2(g4,o.pingu),cat:f2(y2,o.cat),rabbit:f2(x2,o.rabbit),duck:f2(S2,o.duck)},O={fluffy:g2(n,{length:.026,density:640,deep:.74,sag:.75}),pingu:g2(n,E),cat:g2(n,{length:.0125,density:780}),rabbit:g2(n,{length:.013,density:720}),duck:g2(n,{length:.004,density:520,rough:.6})},k={},A=[.008,.015,.03],j={},ee={pingu:g4,cat:y2,rabbit:x2,duck:S2},M=(e,t,n,r)=>k[e+t+n+`/`+r]||=(j[e+r]||=f2(ee[e],d2(D[e].raw,A[r]))).colour(k[e+n+`/`+r]||=j[e+r].make(n),t),N=(e,t,n)=>k[e+t+n]||=D[e].colour(k[e+n]||=D[e].make(n),t),te=(t,r,i)=>{let a=i.body||t,o=ee[a],s=D[a].skeleton(),c=new _s(i2.lite?M(a,r,0,2):N(a,r,0),O[i.fur||t]);c.add(s.root),c.updateMatrixWorld(!0),c.bind(new Ss(s.list)),c.castShadow=c.receiveShadow=!0,c.onBeforeShadow=()=>{let e=c.geometry;e.setDrawRange(0,e.index.count/e.userData.L)},c.onAfterShadow=()=>c.geometry.setDrawRange(0,1/0),c.frustumCulled=!0,c.customDepthMaterial=a===`pingu`?h2:m2,c.geometry.computeBoundingSphere(),c.boundingSphere=new wa(d(0,.2,0),.75);let f=s.map,p={};for(let e in f)p[e]=f[e].position.clone();let m=(e,n,r,i,a=[1,1,1])=>{let o=new os(new Sd(r,18,14),i),s=ee[t].bones.find(t=>t.n===e).at;return o.position.set(n[0]-s[0],n[1]-s[1],n[2]-s[2]),o.scale.set(...a),f[e].add(o),o},g={lids:[],ears:[]};if(a===`pingu`){for(let e=0;e<42;e++)l();T.skins.patch||=g2(n,T.fur),g=C4(D.pingu,f,T.skins,h(i.eye))}else if(t===`cat`){let e=[.198,.308,0],t=(t,n,r,i)=>(t.position.set(n-e[0],r-e[1],i),f.head.add(t),t),n=e=>new G(o.coat(.24,.35,e*.015,r)).lerp(new G(0xa97f74),r===`white`?.4:.12).getHex(),s=.0112;for(let e of[-1,1]){let[c,l,u]=D[a].surface([.215,.329,e*.0165],[1,.03,e*.085]),d=t(new ri,c-s*.86,l,u-e*s*.1);d.rotation.set(0,-e*.36,.06);let f=new os(new Sd(s,28,20),h(i.eye));d.add(f);let p=new os(new Sd(s*1.045,24,10,0,Z,0,Math.PI/2),_(n(e))),m=new os(new Sd(s*1.035,24,10,0,Z,Math.PI/2,Math.PI/2),_(n(e))),v=new ri;v.rotation.x=-e*.2,d.add(v),v.add(p,m);for(let[e,t]of[[p,1.046],[m,1.036]]){let n=new os(new wd(s*t,5e-4,6,30).rotateX(Math.PI/2),b);e.add(n)}g.lids.push([p,m]);let y=t(new os(C(r,o),x),.2065,.3585,e*.0285);y.rotation.set(e*.3,-e*.42,.1),y.castShadow=!0,g.ears.push([y,e])}let c=D[a].surface([.235,.3165,0],[1,-.02,0]),l=t(new os(new Sd(1,20,14),r===`black`||r===`tux`?y:v),c[0]-4e-4,c[1]-6e-4,0);l.scale.set(.0036,.0036,.0056);{let e=l.geometry.attributes.position;for(let t=0;t<e.count;t++)e.setZ(t,e.getZ(t)*(e.getY(t)>0?1:1+e.getY(t)*.75));l.geometry.computeVertexNormals()}let u=(t,n)=>{let r=D[a].surface([.236,t,n],[1,0,n*12]);return new U(r[0]-e[0]+7e-4,r[1]-e[1],r[2])};for(let e of[-1,1])f.head.add(new os(new Td(new wl([u(.3125,0),u(.3055,0),u(.302,e*.0035),u(.3002,e*.0075),u(.2996,e*.0112)]),16,42e-5,5),b))}if(a===`pingu`&&n3(D.pingu,c,n),o.face?.(m,w,y),t===`rabbit`)for(let e of[-1,1])m(`head`,[.121,.157,e*.0305],.0075,w);if(t===`duck`)for(let e of[-1,1])m(`head`,[.18,.219,e*.0305],.0055,w);if(t===`cat`&&a!==`pingu`){let e=[],t=(t,n,r,i)=>{let a=t;for(let o=1;o<=7;o++){let s=o/7,c=[t[0]+n[0]*r*s,t[1]+n[1]*r*s-i*s*s,t[2]+n[2]*r*s];e.push(...a,...c),a=c}};for(let e of[-1,1]){for(let n=0;n<9;n++){let r=(n%5-2)*.17+l.range(-.05,.05);t([.054-(n>4?.004:0),-.001-n%5*.0016+.002,e*(.0135+(n>4?.003:0))],[.2-(n>4?.22:0),Math.sin(r),e],l.range(.045,.066),.008)}for(let n=0;n<3;n++)t([.038,.04,e*(.017+n*.002)],[.35,.75,e*(.3+n*.2)],l.range(.024,.036),.004)}let n=new ao;n.setAttribute(`position`,new K(e,3));let i=new Cc(n,new dc({color:r===`black`?9079434:0xffffff,transparent:!0,opacity:.7}));f.head.add(i)}let S={body:a,face:g,poses:o.poses??fb,up:o.up??pb,k:o.stride??1,pace:o.pace,spine:o.spine??[`hips`,`belly`,`chest`],tail:o.tail??4,fix:o.fix?.(),blink:l.range(1,6),name:i.name,kind:t,coat:r,m:c,b:f,rest:p,s:i.s??1,x:i.x,z:i.z,y:i.y??0,a:i.a??l()*Z,state:i.state,t:l()*6,ph:l()*9,w:0,pose:{},home:i.home,bed:i.bed,perch:i.perch,sp:0,look:0,lookY:0,n:0};return c.scale.setScalar(S.s),(i.into??e).add(c),u.push(S),S},ne=(e,t)=>[Q.x+e,Q.z+t],P=[`ginger`,`tabby`,`tux`,`white`,`calico`,`silver`,`black`,`cream`],F={ginger:0xc99a2e,tabby:0x9fae3c,tux:0xb9b23a,white:6268612,calico:0xc08b2c,silver:8367706,black:0xd8b02c,cream:5936072},re=0,ie=e=>{let t=e.coat||P[re++%P.length];return te(`cat`,t,{eye:F[t],fur:t===`white`?`fluffy`:void 0,s:l.range(.94,1.1),...e})};for(let[e,t]of r.entries())ie({x:t.x,z:t.z,y:t.y,perch:!0,state:t.kind===`pier`||e%3==1?`sit`:`loaf`,a:t.face}),await s();let ae=t.houseY+.45;for(let[e,t,n,r,i]of[[-5,1.2,-.04,`sit`,Math.PI],[-6.1,4.45,.36,`loaf`,2.8],[1.05,3.6,.6,`loaf`,2.6],[11.55,-3.4,.42,`loaf`,.4],[9.4,-.1,.13,`loaf`,1.5],[-1.9,-.75,.03,`loaf`,1.7]])ie({x:Q.x+e,z:Q.z+t,y:ae+n,perch:!0,state:r,a:i}),await s();for(let[e,t,n]of[[6,24,9],[u3.u-4,u3.v,11],[f3.u,f3.v,8],[f3.u-2,f3.v+3,8],[9,9.5,6],[-14,6,9],[22,20,8]]){let[r,i]=ne(e,t);ie({x:r,z:i,home:[r,i,n],state:`sit`}),await s()}for(let e=0;e<3;e++){let[t,n]=ne(u3.u-1+e*.7,28+e*.5);ie({x:t,z:n,s:.58,home:[t,n,3],state:`sit`,kitten:1}),await s()}{let[e,t]=ne(p3.u-1.5,p3.v),[n,r]=ne(p3.u,p3.v);ie({name:`Pingu`,body:`pingu`,coat:`pingu`,fur:`pingu`,eye:8751975,s:1.02,x:e,z:t,a:.25,home:[n,r,3.4],bed:[e,t],state:`loaf`}).wait=14,await s()}for(let[e,t,n,r]of[[11,11.5,6,6268612],[u3.u+5,u3.v-4,7,0xc99a2e],[f3.u+1,f3.v-2,6,6268612],[-12,5,6,0x9fae3c]]){let[i,a]=ne(e,t);ie({coat:`white`,eye:r,x:i,z:a,home:[i,a,n],state:`sit`}),await s()}for(let e=0;e<9;e++){let t=l()*Z,n=l()*6,[r,i]=ne(d3.u+Math.cos(t)*n,d3.v+Math.sin(t)*n);te(`rabbit`,[`brown`,`white`,`grey`][e%3],{x:r,z:i,s:l.range(.9,1.2),home:[...ne(d3.u,d3.v),8],state:`graze`}),await s()}for(let e=0;e<7;e++){let n=l()*Z,[r,i]=ne(l3.u+Math.cos(n)*4,l3.v+Math.sin(n)*4);te(`duck`,[`drake`,`hen`,`white`,`hen`,`drake`,`white`,`hen`][e],{x:r,z:i,y:t.pondY-.015,s:l.range(.95,1.1),state:`swim`}),await s()}let I=[`L`,`R`];d(0,0,0);let L=new sn,oe=new sn,se=new sn,ce=d(1,0,0),le=d(0,1,0),ue=d(0,0,1),R=(e,t,n)=>{let r=e.state===`walk`,i=e.poses[r?`stand`:e.state],a=e.pose,o=a.y===void 0,s=o?1:1-Math.exp(-t*(r?6:3.2)),c=e.b;for(let e in i)e!==`fixed`&&(a[e]=a[e]===void 0?i[e]:Y(a[e],i[e],s));e.w=Y(e.w,+!!r,s);let u=e.w,d=Math.sin(e.t*2.1+e.ph)*.012,f=e.n*Z,p=a.y+u*(Math.sin(f*2)*.004-.006)+d*.1,m=e.rest,h=0,g=0,_=m.hips.x,v=p;for(let t of e.spine){if(t!==`hips`){let[e,n]=mb(m[t].x,m[t].y,g);_+=e,v+=n}let e=a[t]+(t===`hips`?u*Math.sin(f*2+1)*.02:t===`chest`?d:0);c[t].rotation.set(0,0,e),g+=e,t===`hips`&&(h=g)}c.hips.position.y=p,c.belly.rotation.y=Math.sin(f)*.08*u,c.chest.rotation.y=-Math.sin(f)*.05*u,c.hips.rotation.x=Math.sin(f)*.05*u;{let[e,t]=mb(m.shL.x,m.shL.y,g);_+=e,v+=t}let[y,b]=mb(m.hpL.x,m.hpL.y,h),x=m.hips.x+y,S=p+b,C=.165*e.k,w=e=>[m[e].x,m[e].y],T=t=>{if((t-=Math.floor(t))<.62)return[C*(.5-t/.62),0];let n=(t-.62)/.38,r=n*n*(3-2*n);return[C*(r-.5),Math.sin(Math.PI*n)*.036*e.k]};I.forEach((t,n)=>{let r=e.state===`scratch`?e.t*6+n*Math.PI:null,i=T(r===null?e.n+(n?.75:.25):0),o=r===null?[0,0]:[Math.sin(r)*.012,Math.cos(r)*.035],s=T(e.n+(n?.5:0)),[l,d]=hb(_,v,a.fx+i[0]*u+o[0],a.fy+i[1]*u+o[1],w(`elL`),w(`wrL`),-1);c[`sh`+t].rotation.z=l-g,c[`el`+t].rotation.z=d-l,c[`wr`+t].rotation.z=-d-i[1]*u*14;let[f,p]=hb(x,S,a.hx+s[0]*u,a.hy+s[1]*u,w(`knL`),w(`hkL`),1),m=a.hd-s[1]*u*12;c[`hp`+t].rotation.z=f-h,c[`kn`+t].rotation.z=p-f,c[`hk`+t].rotation.z=m-p,c[`ft`+t]&&(c[`ft`+t].rotation.z=-m*(1-.6*u))});let E=e.ph>4.5?1:-1,D=e.up,O=0;L.setFromAxisAngle(ue,h).invert();let k=e.tail;for(let t=0;t<k;t++){let n=t/(k-1)*3,r=k===4?t:n,i=e=>k===4?e[t]:Y(e[Math.floor(n)],e[Math.min(3,Math.floor(n)+1)],n%1),o=4/k,s=Y(i([a.t0,a.t1,a.t2,a.t3]),i(D),u*(e.s<.7?1:.85)),l=e.state===`loaf`?i([.5,.8,.85,.7]):e.state===`sit`?i([.55,.85,.85,.6]):0;O+=(l*E*(1-u)+Math.sin(e.t*(.7+u)+e.ph-r*.8)*(.02+r*(r===3?.1:.03)+u*.07))*o,oe.setFromAxisAngle(le,O).multiply(se.setFromAxisAngle(ue,s)),c[`t`+t].quaternion.copy(L).multiply(oe),L.copy(oe).invert()}let A=n.x-e.x,j=n.z-e.z,ee=Math.hypot(A,j),M=Math.sin(e.t*.23+e.ph)*.45,N=0;if(ee<7&&!e.film){let t=db(Math.atan2(-j,A)-e.a);Math.abs(t)<1.9&&(M=J(t,-1.15,1.15),N=J(Math.atan2(n.y-(e.y+.3),ee),-.5,.7))}e.film&&([M,N]=e.film);let te=1-Math.exp(-t*2.4);if(e.look=Y(e.look,M,te),e.lookY=Y(e.lookY,N,te),c.neck.rotation.z=a.neck+e.lookY*.25,c.neck.rotation.y=e.look*(c.nape?.3:.4),c.nape&&c.nape.rotation.set(0,e.look*.3,a.nape),L.setFromAxisAngle(ue,g).multiply(c.neck.quaternion),c.nape&&L.multiply(c.nape.quaternion),L.invert(),oe.setFromAxisAngle(le,e.look).multiply(se.setFromAxisAngle(ue,.02+e.lookY*.85+Math.sin(f*2)*.02*u)).multiply(se.setFromAxisAngle(ce,(e.film?.[2]??0)+Math.sin(e.t*.4+e.ph)*.05)),c.head.quaternion.copy(L).multiply(oe),e.fix)for(let n in e.fix){let r=e.fix[n];if(r.w=Y(r.w,+(e.state===n),o?1:1-Math.exp(-t*3.2)),r.w>.002)for(let t in r.q)c[t].quaternion.slerp(t[0]===`t`&&r.sway?se.copy(r.q[t]).multiply(oe.setFromAxisAngle(le,Math.sin(e.t*.7-t[1]*.8)*.012*t[1])):r.q[t],r.w)}e.blink-=t,e.blink<-.42&&(e.blink=l.range(2.5,9));let ne=e.blink<0?Math.sin(-e.blink/.42*Math.PI):0,P=e.state===`side`?1:e.state===`loaf`?(e.name?.14:.3)+.3*(Math.sin(e.t*.13+e.ph)>.45):.17;e.lid=Y(e.lid??P,P,.03);let F=Math.min(1,e.lid+ne*(1-e.lid));if(e.face.eyes){let t=J((F-.17)/.83),n=[t<.5?t*2:2-t*2,t<.5?0:t*2-1],r=J((M-e.look)*.6,-.3,.3);for(let t of e.face.lids)t.morphTargetInfluences[0]=n[0],t.morphTargetInfluences[1]=n[1];for(let t of e.face.eyes)t.rotation.set(0,t.userData.rest[0]+r,t.userData.rest[1])}else for(let[t,n]of e.face.lids)t.rotation.z=Y(.82,-.12,F),n.rotation.z=Y(-.72,-.13,F);e.face.ears.forEach(([t,n,r],i)=>{let a=Math.sin(e.t*.5+e.ph+i*2.4)>.93?Math.sin(e.t*26)*.12:0;t.rotation.y=-n*((r??.42)+(r===void 0?.22:.1)*Math.sin(e.t*.31+i*1.7+e.ph))+a})},de=(e,t,n)=>{let r=e.to[0]-e.x,i=e.to[1]-e.z,o=Math.hypot(r,i);if(o<.15)return!0;let s=db(Math.atan2(-i,r)-e.a);e.a+=J(s,-t*2.4,t*2.4);let c=n*J(1.2-Math.abs(s))*(o<.5?.6:1),l=e.x+Math.cos(e.a)*c*t,u=e.z-Math.sin(e.a)*c*t;return!(e.can??a)(l,u)||(e.x=l,e.z=u,e.n+=c*t/(.266*e.s*e.k),!1)},fe=e=>{let t=e.can??a;if(e.then=null,e.plan?.(e))return!0;if(e.bed&&l()<.45&&Math.hypot(e.x-e.bed[0],e.z-e.bed[1])>1)return e.to=e.bed,!0;for(let n=0;n<12;n++){let n=l()*Z,r=Math.sqrt(l())*e.home[2],i=e.home[0]+Math.cos(n)*r,a=e.home[1]+Math.sin(n)*r,o=!0;for(let n=1;n<=12&&o;n++)o=t(Y(e.x,i,n/12),Y(e.z,a,n/12));if(o)return e.to=[i,a],!0}return!1},pe=i2.lite&&new ic(new yd(1,1).rotateX(-Math.PI/2),new sf({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,vertexShader:`varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; void main(){ float d=1.-smoothstep(.15,1.,length(v)); gl_FragColor=vec4(0.,0.,0.,d*.5); }`}),u.length+12),me=new W,he=new U,ge=new U;if(pe){pe.frustumCulled=!1,pe.renderOrder=1,e.add(pe);for(let e of u)e.name&&(e.near=[],e.m.traverse(t=>{t!==e.m&&t.geometry&&(t.geometry.index?t.geometry.index.count:t.geometry.attributes.position.count)>2400&&e.near.push([t,t.geometry,a2(t.geometry,.0045)])})),e.bits=[],e.m.traverse(t=>{t.isMesh&&!t.isSkinnedMesh&&e.bits.push([t,t.material===x?400:e.name?700:100])})}let _e=0,ve=()=>{},ye=(e,t)=>{let n=t<9?0:t<81?1:2,r=e.kind===`duck`?t<36?3:0:t<9?f:t<81?Math.min(4,f):t<400?2:0,i=n*100+r+1e3;e.L!==i&&(e.L=i,e.m.geometry=M(e.body,e.coat,r,e.name&&n?n-1:n))},be=(e,t)=>{if(i2.lite&&f<10)return ye(e,t);let n=t<16?e.name&&f>20?40:f:t<64?f>20?e.name?40:f:Math.min(f<10?4:8,f):t<500?Math.min(f<10?2:4,f):0;e.L!==n&&(e.L=n,e.m.geometry=N(e.body,e.coat,e.kind===`duck`?Math.min(4,n):n))};return{all:u,spawn:te,enrol(e,t,r,i){ee[e]=t,D[e]=f2(t,r),O[e]=g2(n,i)},still:e=>{R(e,.016,d(99,0,99)),e.m.updateMatrixWorld(!0),e.m.skeleton.update()},canStand:a,standAt:i,async settle(e,t){for(let n of u)be(n,(e.x-n.x)**2+(e.z-n.z)**2+(e.y-n.y)**2),await t()},setFur(e){f=e},setLight(e){m.value=Y(.15,.62,e)},update(e,n,r){_e++;for(let e of u){let a=(r.x-e.x)**2+(r.z-e.z)**2+(r.y-e.y)**2,o=n;if(pe&&f<10){let t=e.m.skeleton;if(e.nr??=u.indexOf(e),a>80&&(_e+e.nr)%3){e.owed=(e.owed||0)+o,t.update=ve;continue}delete t.update,o+=e.owed||0,e.owed=0}let s=a>8100;if(be(e,a),e.m.visible=a<48400,e.m.castShadow=f>20||a<900&&!(pe&&f<10),e.near)for(let[t,n,r]of e.near)t.geometry=a<4||f>9?n:r;if(e.bits)for(let[t,n]of e.bits)t.visible=a<n||f>9;if(e.t+=o,e.wait=(e.wait??l.range(1,8))-o,e.kind!==`rabbit`&&e.kind!==`duck`){if(!e.perch&&!e.held){if(e.state===`walk`){if(de(e,o,e.hurry??e.pace??(e.s<.7?.55:.42))){let t=e.bed&&Math.hypot(e.x-e.bed[0],e.z-e.bed[1])<.4;e.state=t||l()>.7?`loaf`:`sit`,e.wait=l.range(5,16)+(t?18:0),e.then&&Math.hypot(e.x-e.to[0],e.z-e.to[1])<.4&&Object.assign(e,e.then),e.then=null}}else if(e.wait<0)e.face_=void 0,e.film=void 0,fe(e)&&(e.state=`walk`),e.wait=3;else if(e.face_!==void 0){let t=db(e.face_-e.a);e.a+=J(t,-o*2.4,o*2.4)}}if(!e.perch){let t=(e.floor??i)(e.x,e.z)+(e.bed?.035*J((1.3-Math.hypot(e.x-e.bed[0],e.z-e.bed[1]))*6)+.07*J((.6-Math.hypot(e.x-e.bed[0],e.z-e.bed[1]))*6):0);e.y=Y(e.y||t,t,.3)}s||R(e,o,r)}else if(e.kind===`rabbit`){let t=e.b;if(e.state===`hop`){e.hop=(e.hop||0)+o*2.4;let n=e.hop%1,r=Math.sin(Math.PI*J(n*1.5));n<.66&&de(e,o,.95)&&(e.state=`graze`,e.wait=l.range(3,11)),e.lift=r*.09,t.body.rotation.z=Math.cos(Math.PI*J(n*1.5))*.28*(r>0);for(let e of I)t[`h`+e].rotation.z=-r*.9,t[`f`+e].rotation.z=r*.8}else{e.lift=Y(e.lift||0,0,.2),t.body.rotation.z*=.85;for(let e of I)t[`h`+e].rotation.z*=.8,t[`f`+e].rotation.z*=.8;e.wait<0&&(fe(e)&&(e.state=`hop`),e.wait=2)}let n=Math.sin(e.t*.35+e.ph)>0;t.head.rotation.z=Y(t.head.rotation.z,n&&e.state!==`hop`?-.75+Math.sin(e.t*14)*.025:.1,.06),t.chest.rotation.z=t.head.rotation.z*.25,t.earL.rotation.z=Math.sin(e.t*.7+e.ph)*.12+(e.state===`hop`?.35:0),t.earR.rotation.z=Math.sin(e.t*.9+e.ph+2)*.12+(e.state===`hop`?.35:0),e.y=i(e.x,e.z)+e.lift}else{let n=e.x-Q.x,r=e.z-Q.z;if(!e.to||e.wait<0){for(let t=0;t<20;t++){let t=l()*Z,n=l()*7,r=l3.u+Math.cos(t)*n,i=l3.v+Math.sin(t)*n;if(_3(r,i)<-1.3){e.to=[Q.x+r,Q.z+i];break}}e.wait=l.range(9,22)}let i=e.to[0]-e.x,a=e.to[1]-e.z,s=Math.hypot(i,a),c=s>.4?.16:.015;e.a+=J(db(Math.atan2(-a,i)-e.a),-o*.7,o*.7)*+(s>.4);let u=n+Math.cos(e.a)*c*o,d=r-Math.sin(e.a)*c*o;_3(u,d)<-.7?(e.x=Q.x+u,e.z=Q.z+d):e.wait=-1,e.y=t.pondY-.018+Math.sin(e.t*1.6+e.ph)*.004;let f=Math.sin(e.t*.27+e.ph)>.93;e.b.neck.rotation.z=Y(e.b.neck.rotation.z,f?-1.5:Math.sin(e.t*1.6)*.03,.05),e.b.head.rotation.y=Math.sin(e.t*.5+e.ph)*.5,e.m.rotation.x=Math.sin(e.t*1.3+e.ph)*.02}e.m.position.set(e.x,e.y,e.z),e.m.rotation.y=e.a}pe&&(pe.visible=f<10,pe.count=Math.min(u.length,pe.instanceMatrix.count),u.forEach((e,t)=>{let n=e.kind===`duck`?0:e.s*(e.kind===`cat`?1:.62);pe.setMatrixAt(t,me.compose(ge.set(e.x,e.y+.012,e.z),e.m.quaternion,he.set(.5*n,1,.3*n)))}),pe.instanceMatrix.needsUpdate=!0)}}}var _b=(e,t,n)=>new G(e).lerp(new G(t),J(n)).getHex(),vb=e=>({cell:e.cell,blend:e.blend,fur:()=>.5,bones:[{n:`body`,at:[0,0,0]},{n:`neck`,p:`body`,at:e.neck},{n:`head`,p:`neck`,at:e.head}],caps:e.caps,coat:e.coat}),yb={kingfisher:{body:vb({cell:.0036,blend:.016,neck:[.03,.035,0],head:[.042,.062,0],caps:[{n:`body`,a:[-.035,-.012,0],b:[.022,.022,0],ra:.027,rb:.03},{n:`neck`,a:[.028,.035,0],b:[.04,.058,0],ra:.026,rb:.025},{n:`head`,a:[.04,.066,0],b:[.054,.068,0],ra:.026,rb:.022},{n:`body`,a:[-.05,-.016,0],b:[-.125,-.024,0],ra:.014,rb:.007,k:.01},...[1,-1].map(e=>({n:`body`,a:[.012,.018,e*.021],b:[-.062,-.036,e*.012],ra:.017,rb:.006,k:.006}))],coat:(e,t,n)=>e>.2?0xc8321e:e>.012&&t<.052&&t>-.01&&Math.abs(n)<.019?0xf7f3ea:t>.036||t<-.004&&Math.abs(n)<.02&&e>-.05?_b(6171162,7878690,fy(e*90,t*90)):_b(1415620,815016,fy(e*80,t*80+n*50))}),beak:[.068,.067,.064,-.05,.0098,0xc8321e],eye:[.058,.074,.0185,.0046],span:.2,wing:[1545666,1384490,7024672],legs:[0xc8402a,.012,.0016],sit:.043,s:1},egret:{body:vb({cell:.0062,blend:.026,neck:[.09,.05,0],head:[.13,.215,0],caps:[{n:`body`,a:[-.09,-.01,0],b:[.06,.02,0],ra:.042,rb:.052},{n:`body`,a:[-.12,-.015,0],b:[-.2,-.045,0],ra:.026,rb:.01},{n:`neck`,a:[.09,.045,0],b:[.128,.1,0],ra:.027,rb:.016},{n:`neck`,a:[.128,.1,0],b:[.108,.16,0],ra:.015,rb:.013},{n:`neck`,a:[.108,.16,0],b:[.128,.212,0],ra:.013,rb:.013},{n:`head`,a:[.13,.222,0],b:[.15,.223,0],ra:.0175,rb:.0145},{n:`head`,a:[.118,.225,0],b:[.06,.2,0],ra:.005,rb:.0014,k:.006}],coat:(e,t)=>e>.169&&t>.19?1841946:e>.159&&t>.19?0xd9cf6a:0xfbfaf6}),beak:[.158,.222,.09,-.07,.0068,1841946],eye:[.156,.2265,.0118,.0034],iris:0xf0d84a,span:.5,wing:[0xfbfaf6,0xf3f2ee,0xffffff],legs:[1841946,.235,.0035],sit:.255,s:1},parakeet:{body:vb({cell:.0044,blend:.018,neck:[.045,.018,0],head:[.064,.034,0],caps:[{n:`body`,a:[-.05,-.01,0],b:[.03,.008,0],ra:.024,rb:.029},{n:`neck`,a:[.045,.018,0],b:[.062,.032,0],ra:.024,rb:.022},{n:`head`,a:[.066,.038,0],b:[.076,.037,0],ra:.021,rb:.018},{n:`head`,a:[.09,.036,0],b:[.1,.024,0],ra:.0095,rb:.003,k:.006},{n:`body`,a:[-.07,-.014,0],b:[-.25,-.03,0],ra:.014,rb:.0045,k:.02}],coat:(e,t,n)=>e>.0925?0xc9252c:e>.047&&e<.056+t*.12&&t<.05?t>.02?0xe58a9a:1777178:e<-.13?4168314:_b(5878588,8177994,fy(e*60,t*60+n*40))}),eye:[.082,.042,.0155,.0038],iris:0xf6ead0,span:.23,wing:[5220408,3043130,7126854],legs:[9077624,.01,.002],sit:.04,s:1},kite:{body:vb({cell:.0072,blend:.03,neck:[.09,.012,0],head:[.13,.024,0],caps:[{n:`body`,a:[-.09,-.006,0],b:[.06,.004,0],ra:.04,rb:.054},{n:`neck`,a:[.09,.01,0],b:[.126,.022,0],ra:.041,rb:.035},{n:`head`,a:[.132,.026,0],b:[.15,.026,0],ra:.032,rb:.027},{n:`head`,a:[.176,.022,0],b:[.196,.006,0],ra:.0105,rb:.003,k:.007}],coat:(e,t,n)=>e>.179?0xb8b4a0:e>.028?_b(0xfbf8f2,0xe9e2d6,fy(e*40,t*40)*(Math.abs(n)>.03?1:.4)):_b(9059612,0xa4512a,fy(e*30,t*40+n*20))}),eye:[.16,.034,.0235,.0052],iris:8014374,span:.62,wing:[0x9a4822,2825238,0xb0602e],tail:0xa4512a,legs:null,sit:0,s:1},myna:{body:vb({cell:.0042,blend:.018,neck:[.04,.026,0],head:[.054,.05,0],caps:[{n:`body`,a:[-.045,-.006,0],b:[.024,.012,0],ra:.026,rb:.032},{n:`neck`,a:[.036,.024,0],b:[.052,.046,0],ra:.024,rb:.021},{n:`head`,a:[.054,.053,0],b:[.066,.053,0],ra:.021,rb:.017},{n:`body`,a:[-.065,-.012,0],b:[-.13,-.032,0],ra:.015,rb:.009,k:.012},...[1,-1].map(e=>({n:`body`,a:[.014,.014,e*.023],b:[-.066,-.018,e*.014],ra:.017,rb:.007,k:.006}))],coat:(e,t,n)=>e>.083||e>.066&&t<.062&&Math.abs(n)>.011?0xf0b429:t>.026&&e>.022?2104606:e<-.12||Math.abs(n)>.031&&e<-.012&&t<.004?0xf1ece2:_b(7226929,8738878,fy(e*50,t*60))}),beak:[.079,.051,.024,-.12,.0062,0xf0b429],eye:[.07,.057,.0142,.0038],iris:5909018,span:.22,wing:[7226929,2301211,0xf1ece2],legs:[0xe8a92c,.036,.0019],sit:.063,s:1}};function bb(e,t){let n=[],r=[],i=[],[a,o,s]=e.wing.map(e=>new G(e)),c=new G,l=e.span/2,u=uy(t?5:6),d=(e,t,a,o,s,l)=>{let d=[-t[1],t[0]],f=n.length/3;for(let p=0;p<=6;p++){let m=p/6,h=o*(p===6?.12:Math.sin(Math.PI*Math.min(1,.22+m*.62)))*.5;for(let i of[-1,0,1])n.push(e[0]+t[0]*a*m+d[0]*h*i,l+(i?0:.0012)-.004*m,e[1]+t[1]*a*m+d[1]*h*i),c.copy(s).multiplyScalar((i?1:.72)*(.86+.14*u())*(i>0?1.08:.95)),r.push(c.r,c.g,c.b);if(p)for(let e of[0,1]){let t=f+(p-1)*3+e;i.push(t,t+3,t+1,t+1,t+3,t+4)}}},f=t?10:8;for(let e=0;e<f;e++){let n=(e+.5)/f,r=t?Y(-1.45,-.22,n**.9):-1.5+n*.06;d([-l*.04*n,l*(t?n*.42:n*.92)],[Math.sin(r),Math.cos(r)],l*(t?Y(.62,.68,Math.sin(n*2.6)):.6),l*.2,o,.001*e)}for(let e=0;e<3;e++)for(let n=0;n<11;n++){let r=(n+.5)/11;d([l*(.05-e*.05)*(t?1-r*.6:1),l*r*(t?.62*(1-e*.13):.97)],[Math.sin(-1.42+(t?r*.9:0)),Math.cos(-1.42+(t?r*.9:0))],l*(.3-e*.05-(t?r*.1:0)),l*.15,e>1?s.clone().lerp(a,.75):a,.004+(2-e)*.0016)}let p=new ao;return p.setAttribute(`position`,new K(n,3)),p.setAttribute(`color`,new K(r,3)),p.setIndex(i),p.computeVertexNormals(),p}async function xb(e,t,n,r={},i=()=>{}){let a=new ri;e.add(a);let o=uy(808),s=g2(n,{length:.0042,density:1250,rough:.55,stretch:.2,deep:.8,sag:.1}),c=new lf({vertexColors:!0,side:2,roughness:.6}),l=new uf({color:657415,roughness:.06,clearcoat:1}),u={},d=[],f=(e,t)=>{let{k:n,b:i,g:f,wi:p,wo:m}=(e=>u[e]||=(()=>{let t=yb[e],n=f2(t.body,r[e]),i=i2.lite?f2(t.body,d2(n.raw,t.span/60)):n;return{k:t,b:i,g:i.colour(i.make(8),e),wi:bb(t,!1),wo:bb(t,!0)}})())(e),h=i.skeleton(),g=new _s(f,s),_=new ri;g.add(h.root),g.updateMatrixWorld(!0),g.bind(new Ss(h.list)),g.castShadow=!0,g.boundingSphere=new wa(new U(0,.05,0),.6),_.add(g);let v=[];{let e=f.index.count/9,t=new U,n=t=>f.setDrawRange(0,e*t),r=()=>f.setDrawRange(0,1/0);g.onBeforeShadow=()=>n(1),g.onAfterShadow=r,g.onAfterRender=r,g.onBeforeRender=(e,r,i)=>{let a=t.setFromMatrixPosition(g.matrixWorld).distanceTo(i.position);if(n(a<5?i2.lite?5:9:a<14?i2.lite?3:5:1),i2.lite)for(let e of v)e.visible=a<16}}let y=n.body.bones[2].at;for(let e of[-1,1]){let[t,r,i,a]=n.eye,o=new os(new Sd(a,14,10),n.iris?new lf({color:n.iris,roughness:.3}):l);if(o.position.set(t-y[0],r-y[1],e*i),h.map.head.add(o),n.iris){let n=new os(new Sd(a*.72,12,8),l);n.position.set(t-y[0]+a*.08,r-y[1],e*(i+a*.42)),h.map.head.add(n)}}if(n.beak){let[e,t,r,i,a,o]=n.beak,s=new pl(a,r,16,6).translate(0,r/2,0).rotateZ(-Math.PI/2),c=s.attributes.position;for(let e=0;e<c.count;e++)c.setZ(e,c.getZ(e)*.78);s.computeVertexNormals();let l=new os(s,new uf({color:o,roughness:.35,clearcoat:.3}));l.position.set(e-y[0],t-y[1],0),l.rotation.z=i,l.castShadow=!0,h.map.head.add(l);let u=new os(new ll(r*.9,5e-4,a*1.5).translate(r*.45,0,0),new lf({color:1707274}));u.scale.z=.95,l.add(u)}let b=n.span/2,x=[1,-1].map(e=>{let t=new ri,r=new ri;return t.position.set(b*.12,n.span*.045,e*n.span*.06),t.scale.z=e,t.add(new os(p,c)),r.position.z=b*.92,r.add(new os(m,c)),t.add(r),t.traverse(e=>e.castShadow=!0),_.add(t),[t,r]});if(n.tail){let e=new ri;for(let t=-3;t<=3;t++){let r=new os(new yd(.17,.034,5,2).translate(-.085,0,0).rotateX(-Math.PI/2),new lf({color:n.tail,roughness:.7,side:2}));r.rotation.y=t*.13,r.position.y=-Math.abs(t)*.001,e.add(r)}e.position.set(-.11,-.004,0),_.add(e)}let S=[];if(n.legs){let[e,t,r]=n.legs,i=new lf({color:e,roughness:.6});for(let e of[-1,1]){let a=new ri,o=new os(new fl(r,r*.85,t,8).translate(0,-t/2,0),i);a.add(o);for(let e of[-.5,0,.5,Math.PI]){let n=new os(new fl(r*.7,r*.35,t*.12+.016,6).translate(0,(t*.12+.016)/2,0).rotateZ(-Math.PI/2),i);n.position.y=-t+.003,n.rotation.y=e,a.add(n)}a.position.set(-.005,-(n.sit-t),e*n.span*.04),_.add(a),S.push(a)}}i2.lite&&(v.push(...S),h.map.head.traverse(e=>e.isMesh&&v.push(e))),a.add(_);let C={name:e,k:n,root:_,m:g,bones:h.map,wings:x,legs:S,t:o()*20,ph:o()*Z,...t};return _.scale.setScalar((t.s??1)*o.range(.95,1.06)),d.push(C),C},p=(e,t)=>[Q.x+e,Q.z+t],m=Math.max(t.height(...p(-50,2))+.12,1.15);{let[e,t]=p(-77.07999999999998,2-2.35);f(`kingfisher`,{mode:`perch`,x:e,y:m+.75+.043,z:t,a:2.6})}{let n=l3.u;for(;_3(n,l3.v-2)<.4;)n+=.1;let[r,i]=p(n,l3.v-2),a=t.height(r,i),o=new os(new fl(.03,.04,1.3,10).translate(0,.55,0),new lf({color:6244917,roughness:.95}));o.position.set(r,a,i),o.castShadow=!0,e.add(o),f(`kingfisher`,{mode:`perch`,x:r,y:a+1.2+.043,z:i,a:Math.PI})}let h=0;for(let e=0;e<4e3&&h<7;e++){let[e,n]=p(o.range(-95,-30),o.range(-90,90)),r=t.height(e,n);r<-.02||r>.12||d.some(t=>Math.hypot(t.x-e,t.z-n)<5)||(f(`egret`,{mode:`wade`,x:e,y:r+.255,z:n,a:o()*Z}),h++,await i())}for(let e=0;e<9;e++){let[e,n]=p(o.range(10,20),o.range(1.5,6));f(`myna`,{mode:`hop`,x:e,z:n,y:t.height(e,n)+.063,a:o()*Z,home:[e,n]}),await i()}for(let e=0;e<11;e++)f(`parakeet`,{mode:`flock`,i:e,off:[o.range(-3.4,3.4),o.range(-1.2,1.2),o.range(-3,3)]}),await i();for(let e=0;e<3;e++)await i(),f(`kite`,{mode:`soar`,c:p([-60,30,-10][e],[-20,-60,90][e]),rad:[38,55,46][e],h:[34,52,43][e],dir:e%2?1:-1});let g=new U,_=new U,v=(e,n)=>{let r=e*.115;return n.set(Q.x+12+Math.cos(r)*62+Math.sin(r*2.3)*16,12.5+Math.sin(r*3.1)*3.2+t.houseY,Q.z+Math.sin(r)*58+Math.cos(r*1.7)*14)},y=(e,t)=>e.wings.forEach(([e])=>e.visible=!t);return{group:a,all:d,flight:v,update(e,n,r,i){for(let r of d){r.t+=n;let{root:a,bones:s}=r;if(a.visible=!(i>.8&&(r.mode===`soar`||r.mode===`flock`)),a.visible){if(r.mode===`soar`){let t=e*7.5*r.dir/r.rad+r.ph,n=r.c[0]+Math.cos(t)*r.rad,i=r.c[1]+Math.sin(t)*r.rad;a.position.set(n,r.h+Math.sin(e*.13+r.ph)*5,i);let o=J(Math.sin(e*.37+r.ph)*6-4.6),s=Math.sin(e*9)*.42*o;a.rotation.set(-.32*r.dir,-t-Math.PI/2*r.dir,.03,`YXZ`),r.wings.forEach(([e,t])=>{e.rotation.x=-(.1+s)*e.scale.z,t.rotation.x=-(-.06+s*.8)})}else if(r.mode===`flock`){let t=e+r.i*.09;v(t,_),v(t+.06,g);let n=1+.25*Math.sin(e*.6+r.ph);a.position.set(_.x+r.off[0]*n,_.y+r.off[1]*n+Math.sin(e*1.3+r.ph)*.3,_.z+r.off[2]*n);let i=Math.atan2(-(g.z-_.z),g.x-_.x);a.rotation.set(.25,i,Math.atan2(g.y-_.y,Math.hypot(g.x-_.x,g.z-_.z)),`YXZ`);let o=Math.sin(e*41+r.ph)*.85+.12;r.wings.forEach(([t,n])=>{t.rotation.x=-o*t.scale.z,n.rotation.x=-(Math.sin(e*41+r.ph-.9)*.55)})}else{y(r,!0);let e=Math.sin(r.t*.5+r.ph),i=(fy(Math.floor(r.t*.8+r.ph)*3.7,r.ph)-.5)*2.4;if(r.look=Y(r.look||0,i,1-Math.exp(-n*14)),s.head.rotation.y=r.look*(r.mode===`wade`?.5:.9),r.mode===`wade`){let e=J(Math.sin(r.t*.35+r.ph)*5-4),i=J(Math.sin(r.t*.21+r.ph*2)*3-1);if(s.neck.rotation.z=-.2-e*1.25,s.head.rotation.z=.12+e*.15,i>0&&e<.05){let e=r.x+Math.cos(r.a)*.13*i*n,a=r.z-Math.sin(r.a)*.13*i*n,o=t.height(e,a);o>-.05&&o<.2?(r.x=e,r.z=a,r.y=o+.255):r.a+=n*1.4}r.legs.forEach((e,t)=>e.rotation.z=Math.sin(r.t*2.2+t*Math.PI)*.28*i)}else if(r.mode===`hop`){r.wait=(r.wait??o.range(.5,4))-n,r.wait<0&&!r.j&&(r.j=.001,r.a=Math.hypot(r.x-r.home[0],r.z-r.home[1])>3?Math.atan2(-(r.home[1]-r.z),r.home[0]-r.x):r.a+o.range(-.8,.8)),r.j&&(r.j+=n*5,r.x+=Math.cos(r.a)*n*1.1,r.z-=Math.sin(r.a)*n*1.1,r.j>=1&&(r.j=0,r.wait=o()<.6?.12:o.range(1,5)));let e=!r.j&&Math.sin(r.t*.9+r.ph)>.55?Math.abs(Math.sin(r.t*7)):0;s.body.rotation.z=-e*.5,s.neck.rotation.z=-e*.5,r.y=t.height(r.x,r.z)+.063+(r.j?Math.sin(Math.PI*r.j)*.045:0)}else s.body.rotation.z=.05+e*.02,s.head.rotation.z=-.1+e*.08;a.position.set(r.x,r.y,r.z),a.rotation.y=r.a}}}}}}var Sb=class{constructor(e,t,n){this.cam=e,this.w=n,this.mode=`walk`,this.keys=new Set,this.yaw=0,this.pitch=0,this.pos=new U,this.vel=new U,this.roll=0,this.tilt=0,this.bob=0,this.speed=1,this.eye=1.66,this.stick={l:[0,0],r:[0,0]},this.fov=62,this.bobOn=!matchMedia(`(prefers-reduced-motion: reduce)`).matches,addEventListener(`keydown`,e=>{(e=>e.target.closest?.(`input,textarea,select`))(e)||e.metaKey||e.ctrlKey||e.altKey||(this.keys.add(e.code),[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&!e.target.closest?.(`button`)&&e.preventDefault(),(e.code.startsWith(`Key`)||e.code.startsWith(`Arrow`))&&this.onMove?.())}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.keys.clear()),this.turn=[0,0],this.lean=0;let r=null,i=new Map;this.dom=t;let a=(e,t)=>{let n=.0023*this.speed;this.turn[0]-=e*n,this.turn[1]-=t*n};t.addEventListener(`pointerdown`,e=>{if(e.pointerType===`touch`){let n=e.clientX<innerWidth/2;i.set(e.pointerId,{left:n,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY}),t.setPointerCapture(e.pointerId),this.onMove?.()}else{r={x:e.clientX,y:e.clientY,moved:0};try{t.setPointerCapture(e.pointerId)}catch{}}}),t.addEventListener(`pointermove`,e=>{let n=i.get(e.pointerId);if(n){let t=[J((e.clientX-n.x)/60,-1,1),J((e.clientY-n.y)/60,-1,1)];n.left?this.stick.l=t:this.mode===`drone`?this.stick.r=t:a((e.clientX-n.lx)*2,(e.clientY-n.ly)*2),n.lx=e.clientX,n.ly=e.clientY}else document.pointerLockElement===t?a(e.movementX,e.movementY):r&&(r.moved+=Math.abs(e.movementX)+Math.abs(e.movementY),a(e.movementX*1.4,e.movementY*1.4))}),t.addEventListener(`pointerup`,e=>{let n=i.get(e.pointerId);n?(i.delete(e.pointerId),n.left?this.stick.l=[0,0]:this.stick.r=[0,0]):(r&&r.moved<4&&t.requestPointerLock?.()?.catch?.(()=>{}),r=null)}),t.addEventListener(`pointercancel`,e=>{i.delete(e.pointerId),this.stick={l:[0,0],r:[0,0]},r=null})}place(e,t,n=this.yaw,r=0){this.pos.set(e,this.w.standAt(e,t,99)+this.eye,t),this.yaw=n,this.pitch=r,this.vel.set(0,0,0)}set(e){if(e!==this.mode){if(this.mode=e,this.hold=null,this.vel.set(0,0,0),this.stick={l:[0,0],r:[0,0]},e===`drone`)this.vel.y=7,this.pitch=J(this.pitch,-.5,.2);else{let[e,t]=this.w.nearestStand(this.pos.x,this.pos.z);this.drop=this.pos.y,this.pos.x=e,this.pos.z=t,this.roll=0,this.pitch=J(this.pitch,-.4,.4)}}}key(...e){return+!!e.some(e=>this.keys.has(e))}update(e){let t=(...e)=>this.key(...e),n=Math.sin(this.yaw),r=Math.cos(this.yaw),i=this.stick.l,a=this.stick.r,o=this.pos,s=this.fov;{let t=1-Math.exp(-e*(this.mode===`walk`?17:11)),n=this.turn[0]*t;this.yaw+=n,this.pitch=J(this.pitch+this.turn[1]*t,-1.45,1.45),this.turn[0]-=n,this.turn[1]*=1-t}if(this.hold)this.hold(e),this.vel.set(0,0,0),this.cam.position.copy(o),this.cam.rotation.set(this.pitch,this.yaw,0,`YXZ`);else if(this.mode===`walk`){this.yaw+=(t(`ArrowLeft`,`KeyQ`)-t(`ArrowRight`,`KeyE`))*e*1.7;let a=t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`)-i[1],s=t(`KeyD`)-t(`KeyA`)+i[0],c=Math.max(1,Math.hypot(a,s)),l=t(`ShiftLeft`,`ShiftRight`)?4.6:1.9,u=(-n*a+r*s)/c*l,d=(-r*a-n*s)/c*l,f=1-Math.exp(-e*(a||s?4.6:6.5));this.vel.x=Y(this.vel.x,u,f),this.vel.z=Y(this.vel.z,d,f);let p=o.y-this.eye,m=o.x+this.vel.x*e,h=o.z+this.vel.z*e;this.w.canWalk(m,h,p)?(o.x=m,o.z=h):this.w.canWalk(m,o.z,p)?(o.x=m,this.vel.z=0):this.w.canWalk(o.x,h,p)?(o.z=h,this.vel.x=0):this.vel.set(0,0,0),this.drop!==void 0&&(this.drop=null,delete this.drop);let g=this.w.standAt(o.x,o.z,o.y-this.eye+.5)+this.eye;o.y=Y(o.y,g,1-Math.exp(-e*(o.y>g+1?3:11)));let _=Math.hypot(this.vel.x,this.vel.z);this.bob+=_*e*3.4;let v=this.bobOn?Math.min(1,_/1.9):0;this.tilt=Y(this.tilt,0,.1);let y=(this.vel.x*r-this.vel.z*n)*-.0075;this.roll=Y(this.roll,v?y+Math.sin(this.bob)*.0022*v:0,1-Math.exp(-e*5)),this.cam.position.set(o.x+r*Math.sin(this.bob)*.012*v,o.y+Math.abs(Math.sin(this.bob))*.028*v,o.z-n*Math.sin(this.bob)*.012*v),this.cam.rotation.set(this.pitch,this.yaw,this.roll,`YXZ`)}else{let c=t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`)-a[1],l=t(`KeyD`)-t(`KeyA`)+a[0],u=t(`KeyQ`,`ArrowLeft`)-t(`KeyE`,`ArrowRight`)-i[0],d=t(`Space`,`KeyR`)-t(`ShiftLeft`,`KeyF`,`KeyC`)-i[1];this.yaw+=u*e*1.9-this.roll*-0;let f=1-Math.exp(-e*4.2);this.tilt=Y(this.tilt,-c*.42,f),this.roll=Y(this.roll,-l*.5+u*.22*Math.min(1,this.vel.length()/8),f);let p=-n*-this.tilt-r*this.roll*.9,m=-r*-this.tilt+n*this.roll*.9,h=Math.sin(this.pitch)*c*13;this.vel.x+=p*24*1.9*e,this.vel.z+=m*24*1.9*e,this.vel.y=Y(this.vel.y,d*9+h,1-Math.exp(-e*2.6));let g=Math.exp(-e*.85);this.vel.x*=g,this.vel.z*=g,o.addScaledVector(this.vel,e);let _=this.w.edge;o.x=J(o.x,_.x0,_.x1),o.z=J(o.z,_.z0,_.z1);let v=Math.max(this.w.roofAt(o.x,o.z),0)+.6;o.y<v&&(o.y=Y(o.y,v,.35),this.vel.y=Math.max(0,this.vel.y)),o.y>420&&(o.y=420);let y=this.vel.length(),b=performance.now()/1e3,x=this.bobOn?.0016+y*5e-5:0;this.cam.position.copy(o),this.cam.rotation.set(this.pitch+this.tilt*.42+Math.sin(b*9.1)*x,this.yaw+Math.sin(b*7.3)*x,this.roll+Math.sin(b*5.7)*x,`YXZ`),s=this.fov+26+Math.min(12,y*.35)}Math.abs(this.cam.fov-s)>.02&&(this.cam.fov=Y(this.cam.fov,s,1-Math.exp(-e*4)),this.cam.updateProjectionMatrix())}},Cb=(e,t,n,r)=>{e.fillText(t,n,r),e.fillText(t,n,r)},wb=()=>{let e=getComputedStyle(document.documentElement);return t=>e.getPropertyValue(t).trim()},Tb=e=>({dot:e(`--hud-dot`),dim:e(`--hud-dim`),line:e(`--hud-line`),hot:e(`--hud-hot`),ink:e(`--ink`),ink2:e(`--ink2`),you:e(`--accent`),font:e(`--font`),veil:e(`--hud-veil`),clear:e(`--hud-clear`),shade:e(`--veil`)}),Eb=e=>e<950?`${Math.round(e/50)*50} m`:`${(e/1e3).toFixed(+(e<9500))} km`,e8=class{constructor(e,t){this.land=e,this.seg=t.coast.flatMap(e=>e.slice(1).map((t,n)=>[...e[n],...t])),this.rows=new Map;let n=this.seg.flatMap(e=>[e[1],e[3]]);this.z0=Math.min(...n)+60,this.z1=Math.max(...n)-60}is(e,t){let{x0:n,z0:r}=this.land.map;if(Math.abs(e)<-n-20&&Math.abs(t)<-r-20)return this.land.coarse(e,t)>.1;t=J(t,this.z0,this.z1);let i=this.rows.get(t);i||(i=this.seg.filter(([,e,,n])=>e>t!=n>t).map(([e,n,r,i])=>e+(t-n)/(i-n)*(r-e)),this.rows.size>4e3&&this.rows.clear(),this.rows.set(t,i));let a=0;for(let t of i)t>e&&a++;return a%2==0}},t8=(e,t,n,r)=>{e.beginPath();for(let i of t)i.forEach((t,i)=>i?e.lineTo(n(t[0]),r(t[1])):e.moveTo(n(t[0]),r(t[1])));e.stroke()},n8=[];function r8(e,t,n,r,i){for(let[a,o,s]of n8)e.strokeStyle=t.hot,e.lineWidth=1.6,e.beginPath(),e.arc(n(Q.x+a),r(Q.z+o),s*i,0,7),e.stroke();if(!(i<.12)){e.strokeStyle=t.dim,e.lineWidth=Math.max(1,1.3*i),e.lineJoin=`round`,i>.35&&t8(e,c3.map(e=>e.p.map(([e,t])=>[Q.x+e,Q.z+t])),n,r),e.fillStyle=t.dot;for(let[t,a,o,s]of[[-3.4,-8,3.4,8],[6.9,-7,12.1,1.4]])e.fillRect(n(Q.x+t),r(Q.z+a),Math.max(3,(o-t)*i),Math.max(3,(s-a)*i));e.strokeStyle=t.dot,e.lineWidth=1.4;for(let[t,a]of[[l3,8],[u3,u3.r],[p3,p3.r],[d3,d3.r],[f3,7]])e.beginPath(),e.arc(n(Q.x+t.u),r(Q.z+t.v),Math.max(2,a*i),0,7),e.stroke()}}var i8=[`Udupi`,`Kinnigoli`,`Mangaluru`],a8=class{constructor(e,t,n){this.b=e,this.c=e.querySelector(`canvas`),this.x=this.c.getContext(`2d`),this.land=t,this.zoom=1,this.last=0,this.col=Tb(wb()),this.rim=i8.map(e=>n.places.find(t=>t[0]===e)).filter(Boolean)}draw(e,t,n){if(e-this.last<50)return;this.last=e;let{c:r,x:i,land:a,col:o}=this,s=r.clientWidth,c=Math.min(2,devicePixelRatio||1);if(!s)return;r.width!==Math.round(s*c)&&(r.width=r.height=Math.round(s*c));let l=t.mode===`drone`?Math.min(620,150+t.pos.y*4):62;this.zoom=this.zoom===1?l:this.zoom+(l-this.zoom)*.12;let u=s/2,d=u*.8,f=d/this.zoom,p=t.pos.x,m=t.pos.z,h=this.zoom*1.05,g=[4,8,16,32,64].find(e=>e*f>=5)||64;i.setTransform(c,0,0,c,0,0),i.clearRect(0,0,s,s);let _=i.createRadialGradient(u,u,0,u,u,d);_.addColorStop(0,o.veil),_.addColorStop(.55,o.veil),_.addColorStop(1,o.clear),i.fillStyle=_,i.fillRect(0,0,s,s),i.save(),i.translate(u,u),i.rotate(t.yaw);let v=e=>(e-p)*f,y=e=>(e-m)*f;for(let e=Math.ceil((m-h)/g)*g;e<m+h;e+=g)for(let t=Math.ceil((p-h)/g)*g;t<p+h;t+=g){let n=Math.hypot(t-p,e-m)/this.zoom;if(n>1||Math.abs(t)>-a.map.x0||Math.abs(e)>-a.map.z0||a.coarse(t,e)<=.1)continue;let r=a.coarse(t-g,e)<=0||a.coarse(t+g,e)<=0||a.coarse(t,e-g)<=0||a.coarse(t,e+g)<=0,s=(r?2.3:1.35)*(1-n*.35);i.fillStyle=r?o.dot:o.dim,i.beginPath(),i.arc(v(t),y(e),s/2+.2,0,7),i.fill()}r8(i,o,v,y,f),i.fillStyle=o.hot;for(let e of n.all)e.kind===`cat`&&Math.hypot(e.x-p,e.z-m)<this.zoom&&(i.beginPath(),i.arc(v(e.x),y(e.z),1.8,0,7),i.fill());i.restore(),(_=i.createRadialGradient(u,u,4,u,u,d*.62)).addColorStop(0,o.you),_.addColorStop(1,o.clear),i.globalAlpha=.42,i.fillStyle=_,i.beginPath(),i.moveTo(u,u),i.arc(u,u,d*.62,-Math.PI/2-.5,-Math.PI/2+.5),i.fill(),i.globalAlpha=1,i.globalCompositeOperation=`destination-in`,(_=i.createRadialGradient(u,u,d*.5,u,u,d)).addColorStop(0,`#000`),_.addColorStop(1,`transparent`),i.fillStyle=_,i.fillRect(0,0,s,s),i.globalCompositeOperation=`source-over`,i.fillStyle=o.ink,i.beginPath(),i.arc(u,u,3.6,0,7),i.fill(),i.textAlign=`center`,i.textBaseline=`middle`,i.shadowColor=o.shade,i.shadowBlur=6,i.lineCap=`round`;for(let e=0;e<72;e++){let n=e/72*Math.PI*2+t.yaw,r=Math.sin(n),a=-Math.cos(n),s=e%18==0;i.strokeStyle=s?o.dot:o.dim,i.globalAlpha=s?1:.5,i.lineWidth=s?1.8:1,i.beginPath(),i.moveTo(u+r*d*(s?.86:.89),u+a*d*(s?.86:.89)),i.lineTo(u+r*d*.92,u+a*d*.92),i.stroke()}i.globalAlpha=1;for(let[e,n,r]of this.rim){let a=n-p,c=r-m,l=Math.atan2(a,-c)+t.yaw,f=Math.sin(l),h=-Math.cos(l),g=u-13,_=u+f*g,v=u+h*g;i.fillStyle=o.hot,i.beginPath(),i.arc(u+f*d*.89,u+h*d*.89,2.4,0,7),i.fill(),i.font=`600 11px ${o.font}`;let y=i.measureText(e).width/2+2;_=J(_,y,s-y),i.fillStyle=o.ink,Cb(i,e,_,v-5),i.font=`500 9.5px ${o.font}`,i.fillStyle=o.ink,Cb(i,Eb(Math.hypot(a,c)),_,v+7)}i.shadowBlur=0}},o8=class{constructor(e,t,n,r,i,a){Object.assign(this,{el:e,hud:t,land:n,region:r,rig:i,onToggle:a}),this.c=e.querySelector(`canvas`),this.x=this.c.getContext(`2d`),this.shore=new e8(n,r),this.col=Tb(wb()),this.v={x:0,z:0,s:1},this.to=null,this.vel=[0,0],this.dirty=!0,this.ptr=new Map;let o=this.c,s=e=>{let t=o.getBoundingClientRect();return[e.clientX-t.left-t.width/2,e.clientY-t.top-t.height/2]};o.addEventListener(`pointerdown`,e=>{o.setPointerCapture(e.pointerId),this.ptr.set(e.pointerId,s(e)),this.to=null,this.vel=[0,0]}),o.addEventListener(`pointermove`,e=>{let t=this.ptr.get(e.pointerId);if(!t)return;let n=s(e);if(this.ptr.size===1){let e=(t[0]-n[0])/this.v.s,r=(t[1]-n[1])/this.v.s;this.v.x+=e,this.v.z+=r,this.vel=[e,r],this.moved=performance.now()}else{let r=[...this.ptr.entries()].find(([t])=>t!==e.pointerId)[1],i=Math.hypot(t[0]-r[0],t[1]-r[1]),a=Math.hypot(n[0]-r[0],n[1]-r[1]);this.at((n[0]+r[0])/2,(n[1]+r[1])/2,a/Math.max(20,i))}this.ptr.set(e.pointerId,n),this.dirty=!0});let c=e=>{this.ptr.delete(e.pointerId),performance.now()-(this.moved||0)>60&&(this.vel=[0,0])};o.addEventListener(`pointerup`,c),o.addEventListener(`pointercancel`,c),o.addEventListener(`wheel`,e=>{e.preventDefault(),this.to=null,this.at(...s(e),Math.exp(-J(e.deltaY,-120,120)*(e.ctrlKey?.012:.0032)))},{passive:!1}),o.addEventListener(`dblclick`,e=>{let t=s(e),n=this.v;this.to={x:n.x+t[0]/n.s*.6,z:n.z+t[1]/n.s*.6,s:this.lim(n.s*2.5)}}),e.addEventListener(`keydown`,e=>{let t=this.v,n=90/t.s,r={ArrowLeft:[-n,0],ArrowRight:[n,0],ArrowUp:[0,-n],ArrowDown:[0,n]}[e.key];if(e.stopPropagation(),r)this.to={x:t.x+r[0],z:t.z+r[1],s:t.s};else if(e.key===`+`||e.key===`=`)this.to={...t,s:this.lim(t.s*1.7)};else if(e.key===`-`)this.to={...t,s:this.lim(t.s/1.7)};else if(e.key===`Escape`||e.key===`m`)this.show(!1);else return;e.preventDefault()}),e.querySelectorAll(`[data-go]`).forEach(e=>e.onclick=()=>this.go(e.dataset.go)),e.querySelector(`.close`).onclick=()=>this.show(!1),addEventListener(`resize`,()=>this.dirty=!0)}get open(){return!this.el.hidden}lim(e){return J(e,.007,6)}at(e,t,n){let r=this.v,i=this.lim(r.s*n),a=r.x+e/r.s,o=r.z+t/r.s;r.s=i,r.x=a-e/i,r.z=o-t/i,this.dirty=!0}frame(e){let t=Math.min(innerHeight,innerWidth*1.5),n=this.rig.pos;return e===`here`?{x:n.x,z:n.z,s:innerHeight/330}:e===`island`?{x:-40,z:130,s:t/1500}:{x:3500,z:-8500,s:t/72e3}}go(e){this.to=this.frame(e),this.which=e,this.el.querySelectorAll(`[data-go]`).forEach(t=>t.setAttribute(`aria-pressed`,t.dataset.go===e))}show(e){if(e===this.open)return;let t=this.hud.b.getBoundingClientRect(),n=`${t.left+t.width/2}px ${t.top+t.height/2}px`,r=`circle(${t.width*.4}px at ${n})`,i=`circle(${Math.hypot(innerWidth,innerHeight)}px at ${n})`,a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o={duration:a?1:620,easing:`cubic-bezier(.3,.7,.2,1)`};if(e){this.el.hidden=!1;let e=this.rig.pos,n=t.width*.4/this.hud.zoom;this.v={x:e.x+(innerWidth/2-t.left-t.width/2)/n,z:e.z+(innerHeight/2-t.top-t.height/2)/n,s:n},this.go(`island`),this.el.animate([{clipPath:r,opacity:.4},{clipPath:i,opacity:1}],o),this.el.querySelector(`.close`).focus({preventScroll:!0}),this.dirty=!0}else this.el.animate([{clipPath:i,opacity:1},{clipPath:r,opacity:0}],{...o,duration:a?1:420}).onfinish=()=>{this.el.hidden=!0,this.hud.b.focus({preventScroll:!0})};this.onToggle?.(e)}draw(e,t,n){if(!this.open)return;let r=this.v,i=1-Math.exp(-t*5.2);if(this.to)r.s=Math.exp(Y(Math.log(r.s),Math.log(this.to.s),i)),r.x=Y(r.x,this.to.x,i),r.z=Y(r.z,this.to.z,i),Math.abs(Math.log(r.s/this.to.s))<.002&&(this.to=null);else if(!this.ptr.size&&Math.hypot(...this.vel)*r.s>.05){r.x+=this.vel[0],r.z+=this.vel[1];let e=Math.exp(-t*4.5);this.vel=this.vel.map(t=>t*e)}r.x=J(r.x,-3e4,32e3),r.z=J(r.z,-48e3,3e4);let{c:a,x:o,col:s,region:c,shore:l}=this,u=a.clientWidth,d=a.clientHeight,f=Math.min(2,devicePixelRatio||1);(a.width!==Math.round(u*f)||a.height!==Math.round(d*f))&&(a.width=Math.round(u*f),a.height=Math.round(d*f));let p=r.s,m=e=>u/2+(e-r.x)*p,h=e=>d/2+(e-r.z)*p;o.setTransform(f,0,0,f,0,0),o.clearRect(0,0,u,d);let g=9/p,_=2**Math.ceil(Math.log2(g)),v=J(2-_/g),y=r.x-u/2/p,b=r.z-d/2/p;o.fillStyle=s.dim;for(let e=Math.ceil(b/_)*_;e<b+d/p;e+=_)for(let t=Math.ceil(y/_)*_;t<y+u/p;t+=_){if(!l.is(t,e))continue;if(p>.09){let n=this.land.coarse;if(n(t-_,e)<=.1||n(t+_,e)<=.1||n(t,e-_)<=.1||n(t,e+_)<=.1){o.fillStyle=s.dot,o.fillRect(m(t)-1.6,h(e)-1.6,3.2,3.2),o.fillStyle=s.dim;continue}}let n=!(Math.round(t/_)%2)&&!(Math.round(e/_)%2)?1.15:.55+.6*v;o.fillRect(m(t)-n,h(e)-n,n*2,n*2)}if(o.lineJoin=`round`,o.strokeStyle=s.dot,o.lineWidth=1.3,p<.09&&t8(o,c.coast,m,h),o.strokeStyle=s.hot,o.globalAlpha=.75,o.lineWidth=1.4,t8(o,c.road,m,h),o.globalAlpha=1,p>.06&&(o.strokeStyle=s.dim,o.lineWidth=1,t8(o,this.land.map.roads.map(e=>e.p),m,h)),o.setLineDash([2,6]),o.strokeStyle=s.ink2,o.lineWidth=1.2,t8(o,c.border,m,h),o.setLineDash([]),r8(o,s,m,h,p),p>.7){o.fillStyle=s.hot;for(let e of n.all)e.kind===`cat`&&(o.beginPath(),o.arc(m(e.x),h(e.z),e.name?5:3,0,7),o.fill())}let x=[],S=this.rig.pos,C=m(S.x),w=h(S.z);o.textBaseline=`middle`;let T=(e,t,n,r={})=>{o.font=`${r.w||500} ${r.f||13}px ${s.font}`;let i=o.measureText(e).width,a=r.mid?t-i/2:t+9,c=[a-5,n-10,a+i+5,n+10];return!r.force&&x.some(e=>e[0]<c[2]&&e[2]>c[0]&&e[1]<c[3]&&e[3]>c[1])?!1:(x.push(c),o.textAlign=`left`,o.lineWidth=4,o.strokeStyle=s.solid||=wb()(`--veil`),o.strokeText(e,a,n),o.fillStyle=r.c||s.ink,o.fillText(e,a,n),!0)};if(x.push([0,0,0,0],[C-14,w-14,C+14,w+14]),p>2)for(let e of n.all)e.name&&T(e.name,m(e.x),h(e.z),{w:600});if(T(`You are here`,C,w-26,{w:600,f:14,c:s.you,mid:1,force:1}),T(`Pingu Island, Sasihitlu`,C,w+26,{w:500,f:13,mid:1,force:1}),p>.55)for(let[e,t,n,r]of[[`House`,4,0,12],[`Pond`,l3.u,l3.v,9],[`Pingu’s garden`,p3.u,p3.v,p3.r],[`Cat garden`,u3.u,u3.v,u3.r],[`Rabbit meadow`,d3.u,d3.v,d3.r],[`Cat cottages`,f3.u,f3.v,8]])T(e,m(Q.x+t),h(Q.z+n+r)+13,{mid:1});p<.05&&(T(`Udupi district`,m(7600),h(-14500),{mid:1,c:s.ink2}),T(`Dakshina Kannada`,m(8200),h(9500),{mid:1,c:s.ink2})),p<.9&&T(`Arabian Sea`,m(-Math.max(1500,90/p)),h(r.z*.4+1200),{mid:1,c:s.ink2});for(let[e,t,n,r]of c.places){if(!e||(r===`suburb`?p<.03:r===`village`&&p<.02))continue;let i=m(t),a=h(n);if(i<-80||i>u+20||a<-20||a>d+20)continue;let c=r===`city`;T(e+(c||r===`town`?`  ${Eb(Math.hypot(t-S.x,n-S.z))}`:``),i,a,{w:c?600:500,f:c?15:12.5})&&(o.fillStyle=s.hot,o.beginPath(),o.arc(i,a,c?4:2.6,0,7),o.fill())}let E=o.createRadialGradient(C,w,3,C,w,54);E.addColorStop(0,s.you),E.addColorStop(1,s.clear),o.globalAlpha=.5,o.fillStyle=E,o.beginPath(),o.moveTo(C,w);let D=-Math.PI/2-this.rig.yaw;o.arc(C,w,54,D-.5,D+.5),o.fill();let O=e/2400%1;o.globalAlpha=1-O,o.strokeStyle=s.you,o.lineWidth=1.5,o.beginPath(),o.arc(C,w,7+O*18,0,7),o.stroke(),o.globalAlpha=1,o.fillStyle=s.you,o.beginPath(),o.arc(C,w,6.5,0,7),o.fill()}},s8=class{constructor(e,t,n){this.el=e,this.lat=t,this.on=n,this.hour=12,this.grab=null,Object.assign(this,{W:420,H:132,L:84});let r=e=>[14+e/24*392,this.y(e)],i=(e,t)=>{let n=``;for(let i=0;i<=60;i++){let[a,o]=r(e+(t-e)*i/60);n+=(i?`L`:`M`)+a.toFixed(1)+` `+o.toFixed(1)}return n};e.innerHTML=`<svg viewBox="0 0 420 132"><path class="hz" d="M0 84H420"/><path class="night" d="${i(0,6)}"/><path class="day" d="${i(6,18)}"/><path class="night" d="${i(18,24)}"/><path class="gone"/><g class="orb"><circle class="hit" r="30"/><circle class="halo" r="21"/><g class="rays">${Array.from({length:12},(e,t)=>`<path d="M0 -15V-19" transform="rotate(${t*30})"/>`).join(``)}</g><circle class="disc" r="10.5"/><path class="moon" d="M3 -9.5A10 10 0 1 0 9.5 5A8.3 8.3 0 0 1 3 -9.5Z"/></g></svg>`,this.orb=e.querySelector(`.orb`),this.gone=e.querySelector(`.gone`),this.pt=r,this.run=i;let a=t=>{let n=e.getBoundingClientRect();return[(t.clientX-n.left)/n.width*420,(t.clientY-n.top)/n.height*132]};e.addEventListener(`pointerdown`,t=>{let n=a(t),[r]=this.pt(this.hour);this.grab=Math.hypot(n[0]-r,n[1]-this.y(this.hour))<40?r-n[0]:0,e.setPointerCapture(t.pointerId),e.classList.add(`held`),this.move(n[0]),t.preventDefault(),e.focus({preventScroll:!0})}),e.addEventListener(`pointermove`,e=>{this.grab!==null&&this.move(a(e)[0])});let o=()=>{this.grab=null,e.classList.remove(`held`)};e.addEventListener(`pointerup`,o),e.addEventListener(`pointercancel`,o),e.addEventListener(`keydown`,e=>{let t={ArrowRight:.25,ArrowUp:.25,ArrowLeft:-.25,ArrowDown:-.25,PageUp:1,PageDown:-1}[e.key];if(t)this.on(J(this.hour+t,0,24));else if(e.key===`Home`)this.on(6);else if(e.key===`End`)this.on(18);else return;e.preventDefault(),e.stopPropagation()})}y(e){let t=Math.asin(Math.cos(this.lat)*Math.cos((e-12)/24*Math.PI*2))/(Math.PI/2);return this.L-t*(t>0?66:32)}move(e){this.on(J((e+this.grab-14)/(this.W-28)*24,0,24))}set(e,t){this.hour=e;let[n,r]=this.pt(e),i=e>5.9&&e<18.1;this.orb.setAttribute(`transform`,`translate(${n.toFixed(1)} ${r.toFixed(1)})`),this.el.classList.toggle(`dark`,!i),this.gone.setAttribute(`d`,i?this.run(6,Math.max(6.01,e)):``),this.el.setAttribute(`aria-valuenow`,e.toFixed(2)),this.el.setAttribute(`aria-valuetext`,t)}},c8=`modulepreload`,l8={},u8={},d8=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},f8=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return d8(l8,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?u8[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:c8,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete u8[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(u8[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},p8=e=>document.getElementById(e),m8=matchMedia(`(pointer: coarse)`).matches,h8=new URLSearchParams(location.search),g8={get:(e,t)=>{try{return localStorage.getItem(`island.`+e)??t}catch{return t}},set:(e,t)=>{try{localStorage.setItem(`island.`+e,t)}catch{}}},_8=h8.has(`film`)||h8.has(`world`),v8={code:5,files:14,ground:10,house:12,garden:12,look:22,plants:25},y8={},b8=0,x8=(e,t=1)=>{y8[e]=Math.max(y8[e]||0,t),t===1&&performance.mark(`load `+e);let n=Object.entries(v8).reduce((e,[t,n])=>e+n*(y8[t]||0),0);b8=Math.max(b8,Math.min(99,Math.round(n))),p8(`pct`).textContent=b8+`%`,p8(`bar`).firstChild.style.transform=`scaleX(${n/100})`,p8(`bar`).setAttribute(`aria-valuenow`,b8)},S8=performance.now(),C8=40,w8=()=>performance.now()-S8<C8?void 0:new Promise(e=>setTimeout(()=>{S8=performance.now(),e()})),T8=async(e,t=`arrayBuffer`)=>{let n=await fetch(`./data/`+e+`?2`);if(!n.ok)throw Error(e+` did not arrive`);return n[t]()},E8=[`ground`,`floor`,`wood`,`gravel`,`laterite`,`clay`,`stone`,`soil`,`sand`,`bark`,`fabric`,`water`],ex=[],tx={q:[],shapes:new Map,trunks:[],finer:[],stage:``,n:0,fail:null},nx=_8?[]:[0,1].map(e=>{let t=new Worker(new URL(new URL(`textures.worker-B7K618fL.js`,import.meta.url).href,``+import.meta.url),{type:`module`});return t.onmessage=({data:e})=>ex.push(e),t}),rx=()=>nx.slice(0,2).forEach((e,t)=>e.postMessage(E8.filter((e,n)=>n%2===t))),ix=_8?null:new Worker(new URL(new URL(`plants.worker-C-AUTa1I.js`,import.meta.url).href,``+import.meta.url),{type:`module`});ix&&(nx.push(ix),ix.onerror=e=>{tx.fail=e.message||`plants`,tx.stage||rx()},ix.onmessage=({data:e})=>{if(e.stage){tx.trunks.push(...e.trunks),tx.stage||rx(),tx.stage=e.stage,performance.mark(`plants `+e.stage);return}for(let{id:t,a:n,i:r,ball:i}of e.shapes){let e=new ao;for(let t in n)e.setAttribute(t,new va(...n[t]));r&&e.setIndex(new va(r,1)),e.boundingSphere=new wa(new U(i[0],i[1],i[2]),i[3]),tx.shapes.set(t,e)}let t=e=>tx.shapes.get(e),n=e.q;e.finer?tx.finer.push(e.finer.map(t)):(tx.q.push({...n,geo:t(n.geo),mid:t(n.mid),low:t(n.low)}),tx.n++)});var ax={light:{ratio:1,shadow:1536,grass:.14,far:.35,mirror:0,ao:!1,fur:6,msaa:0,lod:.2,skip:1,every:0,thin:.45,reach:30},high:{ratio:1.5,shadow:4096,grass:.75,far:1,mirror:768,ao:.5,fur:14,msaa:4,lod:.8,skip:2,every:3},ultra:{ratio:2,shadow:8192,grass:1,far:1,mirror:1536,ao:1,fur:26,msaa:4,lod:3.5,skip:1,every:1}},ox=[{grass:1,far:1,lod:1,every:1,skip:1,ao:!0,scale:1},{grass:.9,far:1,lod:.75,every:2,skip:2,ao:!0,scale:.86},{grass:.75,far:.85,lod:.55,every:2,skip:3,ao:!1,scale:.74},{grass:.6,far:.7,lod:.42,every:3,skip:4,ao:!1,scale:.64},{grass:.45,far:.55,lod:.32,every:4,skip:6,ao:!1,scale:.56}];(async function(){i2.lite=(h8.get(`detail`)||g8.get(`detail`,m8?`light`:`high`))===`light`&&!h8.has(`film`)&&!h8.has(`world`);let e=p8(`view`),t=new mv({canvas:e,powerPreference:`high-performance`,antialias:!1});t.shadowMap.enabled=!0,t.shadowMap.type=1,t.toneMapping=4,t.info.autoReset=!1;let n=new fi,r=new em(62,1,.08,12e3);x8(`code`);let i=0,a=e=>e.then(e=>(x8(`files`,++i/4),e)),[o,c,l,u]=await Promise.all([a(T8(`map.json`,`json`)),a(T8(`ground.bin`)),a(T8(`region.json`,`json`)),a(T8(`fine.bin`).then(w3))]),d=function(e,t){let n=e.nx*e.ny,r=new Int16Array(t,0,n),i=new Uint8Array(t,n*2,n),a=(t,n)=>{let i=J((t-e.x0)/e.cell,0,e.nx-1.001),a=J((n-e.z0)/e.cell,0,e.ny-1.001),o=i|0,s=a|0,c=i-o,l=a-s,u=s*e.nx+o;return Y(Y(r[u],r[u+1],c),Y(r[u+e.nx],r[u+e.nx+1],c),l)/100},o={map:e,cover:i,coarse:a,coverAt:(t,n)=>{let r=Math.round((t-e.x0)/e.cell),a=Math.round((n-e.z0)/e.cell);return r<0||a<0||r>=e.nx||a>=e.ny?0:i[a*e.nx+r]},raw:r};return o.houseY=a(Q.x,Q.z)+.1,o.pondY=a(Q.x+l3.u,Q.z+l3.v)-.1,o.height=(e,t)=>{let n=a(e,t),r=i3.size/2-Math.max(Math.abs(e-i3.x),Math.abs(t-i3.z));if(r<=0)return n;let i=e-Q.x,s=t-Q.z,c=X(1,14,r),l=X(.1,.8,n);n+=c*l*((py(e*.07+40,t*.07,3)-.5)*.55+(fy(e*.6,t*.6)-.5)*.07),n=Y(o.houseY,n,X(.5,7,x3(i,s)));let u=_3(i,s);return u<7&&(n=Y(u<0?o.pondY+.1-1.15*X(0,3.4,-u):o.pondY+.1+.04*u,n,X(1,7,u))),n-=.05*c*(1-X(-.15,.2,g3(i,s))),n+=.11*(1-X(-.7,.05,C3(i,s)))},o.normal=(e,t,n)=>n.set(o.height(e-.35,t)-o.height(e+.35,t),.7,o.height(e,t-.35)-o.height(e,t+.35)).normalize(),o}(o,c),f=d.normal;d.normal=(e,t,n=new U)=>f(e,t,n),ix?.postMessage({map:o,ground:c,lite:i2.lite});let p=Promise.all([T8(`bodies.bin`).then(u2).catch(()=>({})),T8(`face.bin`).then(e2).then(r3).catch(()=>{})]);await w8();let m=wy(_8?0:32),h=new n6(t,n,d),v={dir:{value:new U(0,1,0)},color:{value:new G}},y=function(e,t,n,r){let{map:i}=t,a=i3.size,{H:o,Y:c,M:l}=r,u=new ys(o,768,768,O,g);u.minFilter=u.magFilter=s,u.needsUpdate=!0;let d=new ys(l,768,768);d.minFilter=d.magFilter=s,d.needsUpdate=!0;let f=new Tn(i3.x-a/2,i3.z-a/2,a,0),p=e=>{let t=new lf({vertexColors:!0,roughness:1});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,{uMask:{value:d},uPatch:{value:f}});for(let e of[`ground`,`gravel`,`soil`,`sand`,`floor`])t.uniforms[`c_`+e]={value:n[e].map},t.uniforms[`n_`+e]={value:n[e].normalMap};t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vW; uniform vec4 uPatch; uniform sampler2D uMask,c_ground,c_gravel,c_soil,c_sand,c_floor,n_floor,n_ground,n_gravel,n_soil,n_sand; vec3 gN; float gWet;
        vec4 two(sampler2D t,vec2 p,float a){return ${i2.lite?`texture2D(t,p*a)`:`mix(texture2D(t,p*a),texture2D(t,p.yx*a*.37+.3),.38)`};}`).replace(`#include <color_fragment>`,`vec2 p=vW.xz; vec2 q=(p-uPatch.xy)/uPatch.z; vec3 nn=vec3(0.);
        ${e?`vec4 m=texture2D(uMask,q);`:`if(q.x>.004&&q.x<.996&&q.y>.004&&q.y<.996) discard; vec4 m=vec4(.5,0.,0.,1.-smoothstep(.2,.8,vW.y));`}
        vec3 col=two(c_ground,p,.45).rgb*3.1; nn=two(n_ground,p,.45).xyz;
        col*=mix(vec3(1.),vColor.rgb*2.3,${e?`.35`:`.85`}); float big=texture2D(c_ground,p*.013).g; col*=.65+1.5*big;
        ${e?`float cl=1.-smoothstep(9.,26.,distance(cameraPosition,vW)); vec3 fl=mix(texture2D(c_floor,p*.62).rgb,texture2D(c_floor,p.yx*.39+.3).rgb,smoothstep(.4,.6,texture2D(c_ground,p*.21).g))*2.1; float green=smoothstep(.1,.42,m.r); col=mix(col,fl,cl*mix(.92,.4,green)); col*=mix(1.,1.5,green*cl); /* under grass the ground is green with moss and short shoots, not bare */ nn=mix(nn,texture2D(n_floor,p*.62).xyz,cl);`:``} vec3 sd=two(c_sand,p,.3).rgb; col=mix(col,sd*${e?`.8`:`1.`},m.a);${i2.lite?``:` nn=mix(nn,two(n_sand,p,.3).xyz,m.a);`}
        col=mix(col,two(c_soil,p,.6).rgb*1.15,m.b);${i2.lite?``:` nn=mix(nn,two(n_soil,p,.6).xyz,m.b);`}
        col=mix(col,two(c_gravel,p,.55).rgb,m.g);${i2.lite?``:` nn=mix(nn,two(n_gravel,p,.55).xyz,m.g);`}
        gWet=1.-smoothstep(.02,.38,vW.y); col*=mix(1.,.45,gWet); gN=nn*2.-1.; diffuseColor.rgb=col;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=mix(.96,.42,gWet);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.indirectSpecular*=mix(.25,1.,gWet);`).replace(`#include <normal_fragment_maps>`,`normal=normalize(normal+(viewMatrix*vec4(gN.x,0.,gN.y,0.)).xyz*.9);`)},t.customProgramCacheKey=()=>`land`+e,t},m=(e,t,n,r,i,a)=>{let o=new Float32Array(e*t*3),s=new Float32Array(e*t*3),c=new Uint32Array((e-1)*(t-1)*6),l=0;for(let c=0;c<t;c++)for(let t=0;t<e;t++){let l=(c*e+t)*3,u=n(t),d=r(c);o[l]=u,o[l+1]=i(u,d,t,c),o[l+2]=d;let f=T3[a[l/3]];s[l]=f.r,s[l+1]=f.g,s[l+2]=f.b}for(let n=0;n<t-1;n++)for(let t=0;t<e-1;t++){let r=n*e+t,i=r+1,a=r+e,o=a+1;c[l++]=r,c[l++]=a,c[l++]=i,c[l++]=i,c[l++]=a,c[l++]=o}let u=new ao;return u.setAttribute(`position`,new va(o,3)),u.setAttribute(`color`,new va(s,3)),u.setIndex(new va(c,1)),u.computeVertexNormals(),u},h=new os(m(i.nx,i.ny,e=>i.x0+e*i.cell,e=>i.z0+e*i.cell,(e,n,r,a)=>t.raw[a*i.nx+r]/100,r.far),p(!1)),_=new os(m(441,441,e=>f.x+e/440*a,e=>f.y+e/440*a,(e,t,n,r)=>c[r*441+n],r.near),p(!0));h.receiveShadow=_.receiveShadow=!0;let v=(e,t,n,r)=>{let i=e.geometry,a=i.index.array,o=[];for(let s=0;s<n-1;s+=r)for(let c=0;c<t-1;c+=r){let l=Math.min(r,t-1-c),u=Math.min(r,n-1-s),d=new Uint32Array(l*u*6);for(let e=0;e<u;e++){let n=((s+e)*(t-1)+c)*6;d.set(a.subarray(n,n+l*6),e*l*6)}let f=new ao;for(let e in i.attributes)f.setAttribute(e,i.attributes[e]);f.setIndex(new va(d,1));let p=new ea,m=new U;for(let e=0;e<d.length;e+=3)p.expandByPoint(m.fromBufferAttribute(i.attributes.position,d[e])).expandByPoint(m.fromBufferAttribute(i.attributes.position,d[e+2]));f.boundingBox=p,f.boundingSphere=p.getBoundingSphere(new wa),f.boundingSphere.radius+=1;let h=new os(f,e.material);if(h.receiveShadow=!0,i2.lite&&l===r&&u===r&&r%4==0){let e=r===88?4:2,n=[];for(let r=0;r<u;r+=e)for(let i=0;i<l;i+=e){let a=(s+r)*t+c+i,o=a+e*t;n.push(a,o,a+e,a+e,o,o+e)}let a=new ao;for(let e in i.attributes)a.setAttribute(e,i.attributes[e]);a.setIndex(n),a.boundingBox=f.boundingBox,a.boundingSphere=f.boundingSphere,h.userData.rough=[a,r===88?130:1100]}o.push(h)}return o},y=[...v(h,i.nx,i.ny,i2.lite?96:48),...v(_,441,441,i2.lite?88:40)];e.add(...y);let b=new Float32Array(t.raw.length);for(let e=0;e<b.length;e++)b[e]=t.raw[e]/100;let x=new ys(b,i.nx,i.ny,O,g);return x.minFilter=x.magFilter=s,x.needsUpdate=!0,{near:_,far:h,parts:y,hTex:u,mTex:d,dTex:x,patch:f}}(n,d,m,u);await w8(),function(e,t,n){let r={trunk:11,secondary:7,tertiary:6,unclassified:4,residential:4,living_street:3.5,service:3,trunk_link:6,track:2.5,path:1.5},i=[],a=[],o=[];for(let e of t.map.roads){let n=[];for(let t=1;t<e.p.length;t++){let[r,i]=[e.p[t-1],e.p[t]],a=Math.max(1,Math.ceil(Math.hypot(i[0]-r[0],i[1]-r[1])/6));for(let e=t===1?0:1;e<=a;e++)n.push([Y(r[0],i[0],e/a),Y(r[1],i[1],e/a)])}let s=(r[e.k]||4)/2,c=e.k===`trunk`||e.k===`secondary`?.16:.27,l=-1;n.forEach(([r,u],d)=>{if(Math.max(Math.abs(r-i3.x),Math.abs(u-i3.z))<i3.size/2){l=-1;return}let f=n[Math.max(0,d-1)],p=n[Math.min(n.length-1,d+1)],m=Math.hypot(p[0]-f[0],p[1]-f[1])||1,h=-(p[1]-f[1])/m*s,g=(p[0]-f[0])/m*s,_=Math.max(t.coarse(r+h,u+g),t.coarse(r-h,u-g),e.b?4.5:.7)+.18,v=i.length/3;i.push(r+h,_,u+g,r-h,_,u-g);for(let e=0;e<2;e++)a.push(c,c*.97,c*.92);l>=0&&o.push(l,l+1,v,v,l+1,v+1),l=v})}let s=new ao;s.setAttribute(`position`,new K(i,3)),s.setAttribute(`color`,new K(a,3)),s.setIndex(o),s.computeVertexNormals();let c=new os(s,new lf({vertexColors:!0,roughness:.95,side:2,polygonOffset:!0,polygonOffsetFactor:-2}));return e.add(c),c}(n,d,m),x8(`ground`),await w8();let b=function(e){let t=e=>new lf({vertexColors:!0,...e}),n=(n,r=.6)=>t({map:e.wood.map,normalMap:e.wood.normalMap,normalScale:new H(r,r),roughness:n}),r=(e,t)=>{let n=Ty(e.map),r=Ty(e.normalMap);return n.repeat.set(t,t),r.repeat.set(t,t),n.needsUpdate=r.needsUpdate=!0,{map:n,normalMap:r}};return{clad:n(.86,1),larch:n(.74,.9),oak:n(.46,.4),deck:n(.78,1),laterite:t({...r(e.laterite,1.15),normalScale:new H(1.1,1.1),roughness:.96}),clay:t({...r(e.clay,1),roughness:.8}),tile:new lf({...r(e.clay,1),roughness:.78,side:2}),oxide:t({...r(e.clay,.35),normalScale:new H(.12,.12),roughness:.42,envMapIntensity:.3}),brass:t({roughness:.28,metalness:1}),plaster:t({roughness:.93}),metal:t({roughness:.42,metalness:.75}),roof:t({roughness:.5,metalness:.55}),paint:t({roughness:.55}),stone:t({...r(e.stone,.6),roughness:.9}),fabric:t({...r(e.fabric,3),roughness:1}),soil:t({...r(e.soil,1),roughness:1}),glass:new uf({color:0xdfeef0,vertexColors:!1,roughness:.03,metalness:0,transparent:!0,opacity:.13,envMapIntensity:1.7,side:2,depthWrite:!1,specularIntensity:1}),glow:new lf({color:0xfff1da,emissive:0xffc27a,emissiveIntensity:0,roughness:.6}),fire:new xo({color:0xff8a30})}}(m),x=[],S=[],C=[],w=tx.trunks,T=function(e,t,n,r,i,a){let o=new ri,s=t.houseY+.45;o.position.set(Q.x,s,Q.z),e.add(o);let c=new c2,l=uy(7),u=(e,t,n,i,a=-1,o=3)=>r.push({x0:Q.x+e,x1:Q.x+t,z0:Q.z+n,z1:Q.z+i,y0:s+a,y1:s+o}),d,f=(e,t,n,r,a=0)=>i.push({x0:Q.x+e,x1:Q.x+t,z0:Q.z+n,z1:Q.z+r,y:s+a}),p=(e,t,n,r,i,a,o,{mat:s=`clad`,tint:u=2499615,inner:d=0xf1ede4,thick:f=.24,base:p=-.32}={})=>{let g=(n,r,i)=>e===`u`?[n,r,t+i*a]:[t+i*a,r,n],_=Math.round((r-n)/.154),v=(r-n)/_;if(s===`laterite`){for(let t=p,a=0;t<8;t+=.2,a++){let s=t+.1,u=[],d=null;for(let e=n;e<=r+.02;e+=.02){let t=e<=r&&i(e)-.05>s&&!o.some(t=>e>t.s0-.01&&e<t.s1+.01&&s>t.y0-.02&&s<(typeof t.y1==`function`?t.y1(e):t.y1));t&&d===null&&(d=e),!t&&d!==null&&(u.push([d,Math.min(e,r)]),d=null)}if(!u.length&&s>3)break;for(let[t,n]of u){let r=Math.floor(t/.4)*.4-a%2*.2;for(;r<n;r+=.4){let i=Math.max(t,r),a=Math.min(n,r+.4);if(a-i<.05)continue;let o=.075+l()*.012,u=a-i-.014,d=g((i+a)/2,s,o/2-.02);c.add(`laterite`,s2(e===`u`?u:o,.186,e===`u`?o:u,l),{at:d,tint:0xffffff,vary:.2,r:l})}}}for(let t of o)typeof t.y1!=`function`&&c.box(`larch`,e===`u`?t.s1-t.s0+.4:.14,.17,e===`u`?.14:t.s1-t.s0+.4,...g((t.s0+t.s1)/2,t.y1+.085,.02),{tint:8014890,r:l})}else for(let t=0;t<_;t++){let r=n+(t+.5)*v,a=[[p,i(r)-.04]];for(let e of o)if(r>e.s0-.02&&r<e.s1+.02){let t=e.y0,n=typeof e.y1==`function`?e.y1(r):e.y1;a=a.flatMap(([e,r])=>[[e,Math.min(r,t)],[Math.max(e,n),r]]).filter(([e,t])=>t-e>.03)}let d=t%2?.014:0;for(let[t,n]of a){let i=n-t,a=g(r,(t+n)/2,.018+d/2);c.box(s,e===`u`?v-.012:.03+d,i,e===`u`?.03+d:v-.012,...a,{tint:u,vary:.22,r:l})}}let y=new du;y.moveTo(n,p),y.lineTo(r,p);for(let e=12;e>=0;e--){let t=Y(n,r,e/12);y.lineTo(t,i(t)-.06)}{let e=(n+r)/2;i(e)>i(n)+.2&&(y.curves.length=0,y.currentPoint.set(0,0),y.moveTo(n,p),y.lineTo(r,p),y.lineTo(r,i(r)-.06),y.lineTo(e,i(e)-.06),y.lineTo(n,i(n)-.06))}for(let e of o){let t=new uu,n=t=>typeof e.y1==`function`?e.y1(t):e.y1,r=Math.max(e.y0,p+.002),i=(e.s0+e.s1)/2;t.moveTo(e.s0,r),t.lineTo(e.s0,n(e.s0)),typeof e.y1==`function`&&t.lineTo(i,n(i)),t.lineTo(e.s1,n(e.s1)),t.lineTo(e.s1,r),t.closePath(),y.holes.push(t)}let b=new hd(y,{depth:f,bevelEnabled:!1});e===`v`&&b.rotateY(-Math.PI/2);let x=new W;e===`u`?x.makeTranslation(0,0,a>0?t-f:t):x.makeTranslation(a>0?t:t+f,0,0),b.applyMatrix4(x),c.add(`plaster`,b,{tint:d});for(let n of o)n.bare||h(e,t-a*.1,n,a);let S=n;for(let n of[...o].filter(e=>e.walk).sort((e,t)=>e.walk[0]-t.walk[0]))m(e,t,S,n.walk[0],a,f),S=n.walk[1];m(e,t,S,r,a,f)},m=(e,t,n,r,i,a)=>{if(r-n<.02)return;let o=Math.min(t,t-i*a)-.02,s=Math.max(t,t-i*a)+.02;e===`u`?u(n,r,o,s):u(o,s,n,r)},h=(e,t,n,r)=>{let i=n.dark?1842203:0xc9a472,a=n.dark?`metal`:`oak`,o=(n,i,a=0)=>e===`u`?[n,i,t+a*r]:[t+a*r,i,n],s=e=>typeof n.y1==`function`?n.y1(e):n.y1,u=Math.max(n.y0,0),d=(e,t,n,r,s=.055)=>c.bar(a,o(e,n),o(t,r),s,{depth:.11,tint:i,vary:.08,r:l}),f=typeof n.y1==`function`,p=(n.s0+n.s1)/2;d(n.s0,n.s0,u,s(n.s0)),d(n.s1,n.s1,u,s(n.s1)),d(n.s0,n.s1,u+.02,u+.02),f?(d(n.s0,p,s(n.s0),s(p)),d(p,n.s1,s(p),s(n.s1))):d(n.s0,n.s1,s(0)-.02,s(0)-.02);let m=n.n||1;for(let e=1;e<m;e++){let t=Y(n.s0,n.s1,e/m);d(t,t,u,s(t),.045)}n.bar&&d(n.s0,n.s1,n.bar,n.bar,.05);let h=(e,t,n)=>{let r=[o(e,n),o(t,n),o(t,s(t)),o(e,s(e))],i=new ao,a=[];((...e)=>e.forEach(e=>a.push(...r[e])))(0,1,2,0,2,3),i.setAttribute(`position`,new K(a,3)),i.computeVertexNormals(),i.setAttribute(`uv`,new K(Array(12).fill(0),2)),c.add(`glass`,i)};for(let e=0;e<m;e++){let t=Y(n.s0,n.s1,e/m),r=Y(n.s0,n.s1,(e+1)/m);n.walk&&t>n.walk[0]-.1&&r<n.walk[1]+.1?n.bar&&h(t,r,n.bar):f&&t<p-.01&&r>p+.01?(h(t,p,u),h(p,r,u)):h(t,r,u)}if(n.shut)for(let t of[-1,1]){let i=Math.min(.62,(n.s1-n.s0)/2),a=(t<0?n.s0:n.s1)+t*(i/2+.05),s=(t,n,r,i=0,s=.12)=>{let u=o(a+i,n,s+.1);c.box(`larch`,e===`u`?t:.035,r,e===`u`?.035:t,...u,{tint:8212011,vary:.1,r:l})},d=n.y1-u;for(let e of[-i/2+.035,i/2-.035])s(.07,u+d/2,d,e);for(let e of[.04,d/2,d-.04])s(i,u+e,.08);for(let t=.11;t<d-.1;t+=.055)c.box(`larch`,e===`u`?i-.14:.012,.05,e===`u`?.012:i-.14,...o(a,u+t,.215),{rot:e===`u`?[-.6*r,0,0]:[0,0,.6*r],tint:9067059,vary:.08,r:l})}!n.dark&&n.y0>.2&&c.box(`oak`,e===`u`?n.s1-n.s0:.26,.035,e===`u`?.26:n.s1-n.s0,...o(p,n.y0-.015,-.12),{tint:0xd8b482,r:l})},g=e=>()=>e,_=e=>6.428-Math.abs(e)*.92,v={mat:`laterite`,inner:0xf3efe6},y=e=>_(e)-.62;p(`v`,a3.u0,-8,8,g(3.3),-1,[{s0:-2.6,s1:7.4,y0:0,y1:2.62,n:8,dark:1,walk:[1.15,3.65]},{s0:-7.4,s1:-3.4,y0:0,y1:2.62,n:3,dark:1}],v),p(`v`,a3.u1,-8,8,g(3.3),1,[{s0:-2.3,s1:-.8,y0:0,y1:2.2,bare:1,walk:[-2.3,-.8]},{s0:.2,s1:2.6,y0:1,y1:2.2,n:2},{s0:3.3,s1:7.4,y0:0,y1:2.62,n:3,dark:1},{s0:-6.6,s1:-5,y0:.9,y1:2.2,shut:1}],v),p(`u`,a3.v1,-3.4,3.4,_,1,[{s0:-2.75,s1:2.75,y0:0,y1:y,n:4,bar:2.3,dark:1,walk:[-1.375,1.375]}],v),p(`u`,a3.v0,-3.4,3.4,_,-1,[{s0:-2.75,s1:2.75,y0:0,y1:y,n:4,bar:2.3,dark:1}],v);let b=(s3.u0+s3.u1)/2,x=(s3.u1-s3.u0)/2,S=e=>2.55+(x-Math.abs(e-b))*.72,C={mat:`larch`,tint:0x9a683c};p(`v`,s3.u1,s3.v0,s3.v1,g(2.55),1,[{s0:-6.7,s1:1.1,y0:0,y1:2.3,n:6}],C),p(`v`,s3.u0,s3.v0,s3.v1,g(2.55),-1,[{s0:-2.3,s1:-.8,y0:0,y1:2.2,bare:1,walk:[-2.3,-.8]},{s0:-6,s1:-4.6,y0:1,y1:2.1}],C),p(`u`,s3.v1,s3.u0,s3.u1,S,1,[{s0:b-2.2,s1:b+2.2,y0:0,y1:2.3,n:4,walk:[b,b+1.1]}],C),p(`u`,s3.v0,s3.u0,s3.u1,S,-1,[{s0:b-2.2,s1:b+2.2,y0:0,y1:2.3,n:4}],C);let w=(e,t,n,r,i,a,o,s,u)=>{let d=Math.hypot(t-e,r-n),f=Math.atan2(r-n,t-e);return c.box(s,d,o,a-i,(e+t)/2,(n+r)/2,(i+a)/2,{rot:[0,0,f],r:l,...u}),[d,f]},T=new lb,E=(e,t,n=.13,r=9067059)=>{let i=new U(...e),a=new U(...t),o=Math.round(i.distanceTo(a)/.15),s=a.clone().sub(i).normalize(),u=Math.atan2(-s.z,s.x),d=Math.asin(s.y);c.bar(`larch`,e,t,.1,{depth:.03,tint:r,r:l});let f=new du;f.moveTo(-.075,0),f.lineTo(.075,0),f.lineTo(.075,-.03),f.absarc(0,-.03,.073,0,Math.PI,!0),f.lineTo(-.075,0);let p=new uu;p.absarc(0,-.035,.022,0,7),f.holes.push(p);let m=new hd(f,{depth:.022,bevelEnabled:!1,curveSegments:i2.lite?3:8}).translate(0,0,-.011).scale(1,n/.105,1);for(let e=0;e<o;e++){let t=i.clone().lerp(a,(e+.5)/o);c.add(`larch`,m,{at:[t.x,t.y-.045,t.z],rot:[0,u,d],tint:r,vary:.06,r:l})}};for(let e of[-1,1]){let t=3.95;{let n=Math.hypot(t,t*.92)/31,r=Math.atan2(-e*.92,1);for(let i=0;i<31;i++){let a=(i+.5)/31,o=-8.6-l()*2;for(;o<8.6;){let i=Math.min(8.6,o+l.range(2.4,4)),s=Math.max(o,-8.6);i-s>.05&&c.box(`oak`,n-.007,.03,i-s-.005,e*t*(1-a),2.8939999999999997+a*3.6340000000000003,(s+i)/2,{rot:[0,0,r],tint:0xe8cda2,vary:.1,r:l}),o=i}}}w(e*t,0,2.9639999999999995,6.598,-8.62,8.62,.05,`larch`,{tint:5911072}),T.slope([e*4.05,2.9239999999999995,-8.72],[e*4.05,2.9239999999999995,8.72],[0,6.653,-8.72]),E([e*3.98,2.8839999999999995,-8.6],[e*3.98,2.8839999999999995,8.6]);for(let n of[-8.66,8.66])E([e*t,2.9139999999999997,n],[0,6.548,n],.16);for(let t=-8.2;t<=8.3;t+=1.02)c.bar(`larch`,[e*3.3,3.412,t],[e*3.93,2.8139999999999996,t],.09,{depth:.06,tint:9067059,r:l});let n=S(b+x+.45),r=b+e*(x+.45);w(r,b,n+.08,S(b)+.08,s3.v0-.5,s3.v1+.5,.06,`larch`,{tint:0xc9a06c}),T.slope([r+e*.06,n+.09,s3.v0-.56],[r+e*.06,n+.09,s3.v1+.56],[b,S(b)+.15,s3.v0-.56]),E([r,n+.05,s3.v0-.5],[r,n+.05,s3.v1+.5]);for(let e of[s3.v0-.52,s3.v1+.52])E([r,n+.08,e],[b,S(b)+.08,e],.14)}ub(c,[0,6.628,-8.7],[0,6.628,8.7],1,l),ub(c,[b,S(b)+.13,s3.v0-.55],[b,S(b)+.13,s3.v1+.55],.9,l),c.box(`laterite`,.62,1.5,.62,-1.9,5.808,-1.9,{tint:0xf0e4da}),c.box(`stone`,.74,.07,.74,-1.9,6.548,-1.9,{tint:0xb9b3a6});for(let e of[-.25,.25])for(let t of[-.25,.25])c.box(`laterite`,.1,.22,.1,-1.9+e,6.678,-1.9+t);c.box(`clay`,.72,.05,.72,-1.9,6.808,-1.9,{tint:0xa8512f});{let e=-3.62,t=-7.55,n=-7.2;w(t,e,2.24,2.98,-8.3,8.3,.04,`larch`,{tint:0xc9a06c}),T.slope([-7.6499999999999995,2.2750000000000004,-8.4],[-7.6499999999999995,2.2750000000000004,8.4],[-3.5700000000000003,3.05,-8.4]),E([t,2.22,-8.3],[t,2.22,8.3],.17);for(let n of[-8.3,8.3])E([t,2.24,n],[e,2.98,n],.13);for(let t=-7.8;t<=7.9;t+=.78)c.bar(`larch`,[e,2.91,t],[-7.5,2.18,t],.09,{depth:.055,tint:0x9a683c,vary:.06,r:l});c.box(`larch`,.15,.17,16.2,n,2.16,0,{tint:8014890,r:l});let r=new vd([[.085,0],[.085,.12],[.06,.16],[.095,.24],[.1,.32],[.065,.42],[.058,.5],[.072,1],[.06,1.42],[.09,1.48],[.062,1.55],[.098,1.64],[.07,1.72],[.07,1.8]].map(([e,t])=>new H(e,t)),26);for(let e of[-7.9,-4.9,-1.2,5,7.9]){c.box(`stone`,.34,.2,.34,n,.06,e,{tint:0xa7a197}),c.add(`larch`,r,{at:[n,.16,e],tint:9066546}),c.box(`larch`,.17,.14,.17,n,2.02,e,{tint:8014890,r:l});for(let t of[-1,1]){let r=new ou(new U(n,1.72,e+t*.07),new U(n,1.98,e+t*.12),new U(n,2.08,e+t*.46));Math.abs(e+t*.46)<8.2&&c.add(`larch`,new Td(r,10,.028,8),{tint:9066546})}u(-7.33,-7.07,e-.13,e+.13)}c.box(`oxide`,4.25,.05,16,-5.52,-.02,0,{tint:0x9e2f1a}),c.box(`oxide`,.16,.052,16,-7.55,-.019,0,{tint:3024418}),c.box(`oxide`,.1,.053,16,-7.32,-.0185,0,{tint:0xd9c9a3});let i=-5.3;c.box(`larch`,.72,.055,1.75,i,.5,-3.05,{tint:9066546,r:l}),d=[i,-3.05];for(let t of[-.29,.29])for(let n of[-.78,.78]){let r=2.98-(i+t-e)/-3.9299999999999997*.74-.1;for(let e=.54;e<r;e+=.047)c.add(`brass`,new wd(.02,.0055,i2.lite?3:6,i2.lite?6:12).scale(.7,1.35,1).rotateY(Math.round(e/.047)%2*Math.PI/2),{at:[i+t,e,-3.05+n],tint:0xc9983f})}u(-5.7,-4.8999999999999995,-3.9499999999999997,-2.15,-1,.7);for(let e of[-6.4,1.9,6.5])c.bar(`brass`,[-5.4,2.42,e],[-5.4,2.62,e],.006,{round:!0,seg:6,tint:0xc9983f}),c.add(`brass`,new vd([[.02,.16],[.05,.13],[.1,.05],[.11,.03],[.02,0]].map(([e,t])=>new H(e,t)),24),{at:[-5.4,2.29,e],tint:0xc9983f}),c.add(`glow`,new Sd(.05,16,12),{at:[-5.4,2.27,e]})}T.build(o,n.tile);for(let e of[o3.v0,o3.v1])for(let t=0;t<=3;t++)c.box(`metal`,.05,2.32,.05,Y(3.5,6.85,t/3),1.14,e,{tint:1842203});for(let e of[o3.v0,o3.v1]){c.box(`metal`,3.4,.07,.07,5.15,2.31,e,{tint:1842203}),c.box(`metal`,3.4,.05,.07,5.15,.02,e,{tint:1842203});for(let t=0;t<3;t++)(e!==o3.v1||t!==1)&&c.box(`glass`,1.07,2.24,.012,Y(3.5,6.85,(t+.5)/3),1.15,e)}c.box(`glass`,3.4,.02,2.3,5.15,2.36,-1.55);for(let e=0;e<=3;e++)c.box(`metal`,.05,.08,2.34,Y(3.5,6.85,e/3),2.33,-1.55,{tint:1842203});u(3.4,6.9,o3.v0-.05,o3.v0+.05),u(3.4,4.62,o3.v1-.05,o3.v1+.05),u(5.75,6.9,o3.v1-.05,o3.v1+.05);let D=(e,t,n,r,i,a,o,s,u,d=`v`)=>{let f=d===`v`?t:r,p=d===`v`?n:i,m=d===`v`?r:t,h=d===`v`?i:n,g=Math.round((p-f)/o),_=(p-f)/g;for(let t=0;t<g;t++){let n=m-l()*1.6;for(;n<h;){let r=Math.min(h,n+l.range(1.8,3)),i=Math.max(n,m),o=f+(t+.5)*_;r-i>.05&&(d===`v`?c.box(e,_-.006,.03,r-i-.004,o,a-.015,(i+r)/2,{tint:s,vary:u,r:l}):c.box(e,r-i-.004,.03,_-.006,(i+r)/2,a-.015,o,{tint:s,vary:u,r:l})),n=r}}};D(`oak`,-3.2,3.2,-7.8,7.8,0,.19,0xd9b98a,.13),D(`oak`,3.2,7.1,-2.7,-.4,0,.19,0xd9b98a,.13,`u`),D(`oak`,7.1,11.9,-6.8,1.2,0,.19,0xdcc096,.12),D(`deck`,y3.u0,y3.u1-.06,y3.v0,y3.v1,-.04,.142,0xa98d6c,.16),D(`deck`,b3.u0-.06,b3.u1,b3.v0+.06,b3.v1,-.04,.142,0xa98d6c,.16),c.box(`stone`,7,.6,16.2,0,-.36,0,{tint:9210242}),c.box(`stone`,5.4,.6,8.6,b,-.36,-2.8,{tint:9210242}),c.box(`stone`,3.6,.5,2.4,5.15,-.29,-1.55,{tint:9210242}),c.box(`deck`,.05,.24,19.4,y3.u0,-.17,1.7,{tint:9270358,r:l}),c.box(`deck`,11.8,.24,.05,-2.5,-.17,y3.v1,{tint:9270358,r:l}),c.box(`deck`,.05,.24,3.4,b3.u1,-.17,9.7,{tint:9270358,r:l}),c.box(`deck`,5,.24,.05,-5.9,-.17,y3.v0,{tint:9270358,r:l});for(let e of[2,-6])for(let t=0;t<3;t++)c.box(`deck`,.42,.05,2.6,y3.u0-.2-t*.4,-.2-t*.15,e,{tint:0xa98d6c,vary:.12,r:l}),f(y3.u0-.41-t*.4,y3.u0-t*.4,e-1.3,e+1.3,-.175-t*.15);for(let e=0;e<2;e++)c.box(`stone`,1.9,.18,.55,5.2,-.16-e*.17,0+e*.5,{tint:0xb3aea4}),f(4.25,6.15,-.3+e*.5,.28+e*.5,-.07-e*.17),c.box(`stone`,2.4,.18,.55,3.75+e*.5,-.2-e*.16,9.7,{tint:0xb3aea4,scale:[.23,1,5]}),f(3.4+e*.5,4+e*.5,8.3,11.1,-.11-e*.16),c.box(`stone`,2.6,.18,.5,b,-.16-e*.17,1.75+e*.45,{tint:0xb3aea4}),f(b-1.3,b+1.3,1.4+e*.45,2+e*.45,-.07-e*.17);f(-3.45,3.45,-8,8),f(3.3,7,-2.7,-.4),f(6.9,12.1,-7,1.42),f(y3.u0,y3.u1,y3.v0,y3.v1,-.04),f(b3.u0,b3.u1,b3.v0,b3.v1,-.04);for(let e=-7;e<=7.1;e+=2){c.box(`oak`,6.4,.16,.09,0,3.28,e,{tint:0xdcbc8c,vary:.06,r:l});for(let t of[-1,1])c.bar(`oak`,[t*3.2,3.28,e],[0,6.308,e],.14,{depth:.08,tint:0xdcbc8c,r:l})}let O=0xf4f0e8;c.box(`plaster`,4.3,2.75,.12,-1.05,1.37,-3,{tint:O}),c.box(`plaster`,1.1,2.75,.12,2.65,1.37,-3,{tint:O}),c.box(`plaster`,1,.6,.12,1.6,2.45,-3,{tint:O}),u(-3.2,1.1,-3.08,-2.92),u(2.1,3.2,-3.08,-2.92);let k=(e,t,n,r,i,a,o,s=.06,l={})=>c.add(`fabric`,new ob(e,t,n,i2.lite?1:4,Math.min(s,t/2.05,e/2.05,n/2.05)),{at:[r,i,a],tint:o,...l}),A=(e,t,n,r,i=.02,a=0xc79f6b)=>c.bar(`oak`,[e,t,r],[e,n,r],i,{round:!0,tint:a});k(.62,.07,1.6,d[0],.56,d[1],0xeae2d0,.033),k(.16,.36,.36,d[0]+.1,.76,d[1]+.55,0xb5543a,.07,{rot:[.3,.4,0]}),k(.16,.34,.34,d[0]+.08,.75,d[1]-.52,0xd9a94c,.07,{rot:[-.3,-.3,0]}),k(.92,.2,2.5,1.15,.32,3.1,0x9aa39a,.05);for(let e of[-.62,.62])k(.78,.18,1.2,1.0799999999999998,.5,3.1+e,0xa9b1a7,.08);k(.2,.55,2.5,1.5499999999999998,.62,3.1,0x9aa39a,.08);for(let e of[-1.24,1.24])k(.9,.36,.16,1.15,.52,3.1+e,0x9aa39a,.07);[[-.85,0xd9a94c],[-.45,0xe9e2d2],[.88,7178129]].forEach(([e,t])=>k(.16,.42,.42,1.3299999999999998,.78,3.1+e,t,.075,{rot:[.1,0,-.35]}));for(let e of[-.38,.38])for(let t of[-1.1,1.1])A(1.15+e,0,.24,3.1+t,.022);k(.7,.035,.9,1.25,.61,4,0xeae3d4,.017),u(.66,1.68,1.8,4.4,-1,.8),k(2.7,.03,3.4,-.5,.012,3.1,0xe8e1d2,.012);for(let e=0;e<9;e++)k(2.5,.032,.035,-.5,.014,1.6+e*.375,0xb9b2a3,.012);c.add(`oak`,new fl(.48,.48,.035,40),{at:[-.35,.38,3.2],tint:0xc99f68});for(let e=0;e<3;e++){let t=e*2.1;A(-.35+Math.cos(t)*.33,0,.37,3.2+Math.sin(t)*.33)}c.add(`paint`,new fl(.05,.035,.08,20),{at:[-.2,.44,3.1],tint:0xe7e2d8}),c.box(`paint`,.2,.025,.28,-.5,.41,3.32,{tint:5599354,rot:[0,.4,0]}),u(-.75,.05,2.8,3.6,-1,.4);for(let[e,t,n]of[[-1.7,1.2,.9],[-1.5,5.1,2.4]]){let r={rot:[0,n,0]},i=(r,i)=>[e+r*Math.cos(n)+i*Math.sin(n),t-r*Math.sin(n)+i*Math.cos(n)],a=i(0,0),o=i(-.28,0);k(.62,.12,.62,a[0],.4,a[1],0xcdb89a,.05,r),k(.12,.55,.6,o[0],.72,o[1],0xcdb89a,.05,{rot:[0,n,.22]});for(let e of[-.36,.36]){let t=i(.3,e),n=i(-.32,e);c.bar(`oak`,[t[0],0,t[1]],[t[0],.58,t[1]],.02,{round:!0,tint:0xb98a55}),c.bar(`oak`,[n[0],0,n[1]],[n[0],.66,n[1]],.02,{round:!0,tint:0xb98a55}),c.bar(`oak`,[t[0],.58,t[1]],[n[0],.62,n[1]],.026,{round:!0,tint:0xb98a55})}u(e-.35,e+.35,t-.35,t+.35,-1,.9)}c.add(`metal`,new fl(.27,.27,.85,40),{at:[-1.9,.6,-1.9],tint:1710618}),c.add(`metal`,new fl(.3,.3,.04,40),{at:[-1.9,1.05,-1.9],tint:1315860}),c.add(`metal`,new fl(.32,.36,.16,40),{at:[-1.9,.1,-1.9],tint:1315860}),c.add(`metal`,new fl(.075,.075,4.0280000000000005,20),{at:[-1.9,3.064,-1.9],tint:1710618}),c.add(`fire`,new fl(.275,.275,.36,24,1,!0,-.5,1),{at:[-1.9,.66,-1.9]}),c.add(`stone`,new fl(.75,.75,.03,40),{at:[-1.9,.012,-1.9],tint:7170919}),u(-2.25,-1.55,-2.25,-1.55,-1,1.1);for(let e=0;e<26;e++)c.add(`larch`,new fl(.055,.055,.34,9).rotateX(Math.PI/2),{at:[-2.98+e%5*.115+(e/5|0)%2*.055,.08+(e/5|0)*.1,-2.7],tint:0xb08a5e,vary:.2,r:l});c.box(`oak`,.62,.86,3.1,2.86,.45,.95,{tint:0xd9b582,r:l}),c.box(`stone`,.68,.045,3.16,2.85,.9,.95,{tint:0xf1efe9});for(let e=0;e<4;e++)c.box(`metal`,.012,.02,.4,2.54,.76,-.2+e*.77,{tint:2236962});for(let e=1;e<4;e++)c.box(`metal`,.008,.82,.008,2.546,.45,-.6+e*.775,{tint:8020546});u(2.5,3.2,-.6,2.5,-1,1),c.box(`oak`,.24,.03,1.8,3.06,2.42,1.4,{tint:0xd9b582});for(let e=0;e<8;e++)c.add(`paint`,new fl(.045,.035,l.range(.08,.16),18),{at:[3.05,2.5,.65+e*.21],tint:l.pick([0xe9e4d8,0xc7d0cb,0xd2b48c,9413536])});c.bar(`metal`,[2.95,.92,1.9],[2.95,1.2,1.9],.012,{round:!0,tint:2236962}),c.bar(`metal`,[2.95,1.2,1.9],[2.72,1.2,1.9],.012,{round:!0,tint:2236962});for(let e=0;e<5;e++){c.box(`oak`,2.3,.03,.27,-.2,.2+e*.42,-2.78,{tint:0xd9b582,r:l});let t=-1.3;for(;e<4&&t<.85;){if(l()<.12){c.add(`paint`,new Sd(.08,18,14),{at:[t+.1,.3+e*.42,-2.78],tint:0xe3ddd0,scale:[1,1.1,1]}),t+=.26;continue}let n=l.range(.018,.045),r=l.range(.2,.32);c.box(`paint`,n,r,l.range(.15,.21),t+n/2,.215+e*.42+r/2,-2.78,{tint:l.pick([4481131,0xd9d2c0,0xb65f45,8359786,0xe0b25a,3095362,0xc8c2b4,9133650]),rot:[0,0,l()<.1?.14:0]}),t+=n+.004}}for(let e of[-1.35,.95])c.box(`oak`,.03,1.95,.27,e,.97,-2.78,{tint:0xd9b582,r:l});u(-1.4,1,-2.95,-2.6,-1,2),c.add(`oak`,new ob(2.3,.04,.95,3,.018),{at:[.9,.74,6.2],tint:0xd2a970});for(let e of[-1,1])for(let t of[-.38,.38])c.bar(`oak`,[.9+e,0,6.2+t*1.1],[.9+e*.9,.73,6.2+t],.028,{round:!0,tint:0xc79a60});for(let[e,t]of[[.25,-1],[.95,-1],[1.6,-1],[.25,1],[.95,1],[1.6,1]]){let n=6.2+t*.74;c.add(`oak`,new fl(.21,.2,.03,28),{at:[e,.45,n],tint:0xd9b27a});for(let t of[-.15,.15])for(let r of[-.15,.15])c.bar(`oak`,[e+t*1.25,0,n+r*1.25],[e+t,.44,n+r],.014,{round:!0,tint:0xc79a60});c.add(`oak`,new wd(.22,.016,10,24,Math.PI).rotateX(-Math.PI/2).rotateY(t>0?Math.PI:0),{at:[e,.76,n],tint:0xc79a60});for(let r=-2;r<=2;r++)c.bar(`oak`,[e+r*.07,.46,n+t*.17],[e+r*.085,.76,n+t*(.22-Math.abs(r)*.025)],.007,{round:!0,seg:6,tint:0xc79a60})}c.add(`paint`,new fl(.075,.05,.2,24),{at:[.9,.86,6.2],tint:0xdfe5df}),u(-.3,2.1,5.3,7.1,-1,.9);for(let e of[.25,.9,1.55])c.bar(`metal`,[e,1.75,6.2],[e,6.128-Math.abs(e)*.92,6.2],.004,{round:!0,seg:5,tint:2236962}),c.add(`paint`,new Sd(.17,32,14,0,Math.PI*2,0,Math.PI/2),{at:[e,1.62,6.2],tint:0xf3efe6}),c.add(`glow`,new Sd(.055,16,12),{at:[e,1.64,6.2]});k(1.7,.24,2.05,-1.9,.42,-6.2,0xf3efe7,.08),c.box(`oak`,1.8,.2,2.15,-1.9,.24,-6.2,{tint:0xd3ab74,r:l}),c.box(`oak`,1.8,.7,.05,-1.9,.7,-7.3,{tint:0xd3ab74,r:l}),k(1.74,.1,1.3,-1.9,.55,-5.75,9149842,.045);for(let e of[-2.32,-1.5])k(.68,.16,.4,e,.62,-6.95,0xfaf7f0,.075,{rot:[-.25,0,0]});u(-2.85,-1,-7.4,-5.1,-1,.7),c.box(`oak`,.6,2.2,1.9,2.85,1.1,-4,{tint:0xe0c090,r:l}),c.box(`metal`,.008,2.1,.01,2.545,1.1,-4,{tint:8020546}),u(2.5,3.2,-5,-3.05),c.box(`oak`,.42,.42,.42,-.68,.22,-7.1,{tint:0xd3ab74}),c.add(`glow`,new Sd(.11,20,14),{at:[-.68,.55,-7.1]});for(let e=0;e<9;e++){let t=e/8;c.box(`oak`,.62,.035,.27,7.5+t*3.8,.5+Math.sin(t*5)*.5+t*.7,-6.62,{tint:0xd7b27c,r:l}),k(.5,.03,.22,7.5+t*3.8,.53+Math.sin(t*5)*.5+t*.7,-6.62,l.pick([0xb9c0b2,0xd8c6a4,0x9fb0b3]),.014)}c.add(`fabric`,new fl(.09,.09,2.1,24),{at:[11.2,1.05,-5.2],tint:0xc9ab7c});for(let[e,t]of[[.7,0],[1.3,2],[1.9,4]])c.add(`fabric`,new fl(.3,.3,.05,32),{at:[11.2+Math.cos(t)*.12,e,-5.2+Math.sin(t)*.12],tint:0xb7bfb0});c.add(`fabric`,new fl(.4,.42,.05,32),{at:[11.2,.03,-5.2],tint:0xb7bfb0});for(let[e,t,n]of[[8.1,-4.6,0xc9a26a],[9.4,-.1,0xb98d58],[8,.4,0xc9a26a]])c.add(`fabric`,new wd(.29,.085,14,36).rotateX(Math.PI/2),{at:[e,.09,t],tint:n,scale:[1,1.2,1]}),k(.52,.09,.52,e,.07,t,0xf0eadc,.043);k(.62,.1,5.4,11.6,.36,-2.8,0xcfc6b2,.045),c.box(`oak`,.62,.3,5.5,11.6,.15,-2.8,{tint:0xd7b27c,r:l}),u(11.2,11.9,-5.6,0,-1,.42);for(let[e,t]of[[-6.1,3],[-6.1,6.3]]){for(let n=0;n<9;n++)c.box(`larch`,.085,.02,.6,e-.55+n*.1,.24+n*.012,t,{tint:0xc49a66,vary:.1,r:l});for(let n=0;n<8;n++)c.box(`larch`,.02,.085,.6,e+.42+n*.045,.4+n*.09,t,{rot:[0,0,-.45],tint:0xc49a66,vary:.1,r:l});for(let n of[-.32,.32])c.box(`larch`,1.05,.045,.035,e,.24,t+n,{tint:0xb88c58,r:l}),c.bar(`larch`,[e-.5,-.04,t+n],[e-.5,.5,t+n],.035,{tint:0xb88c58,r:l}),c.bar(`larch`,[e+.3,-.04,t+n],[e+.6,.95,t+n],.035,{tint:0xb88c58,r:l}),c.box(`larch`,1,.025,.09,e-.05,.51,t+n*1.1,{tint:0xc49a66,r:l});k(.85,.07,.52,e-.1,.32,t,0xe9e2d2,.032),u(e-.55,e+.6,t-.4,t+.4,-1,.7)}c.box(`larch`,.42,.38,.42,-6.1,.15,3.85,{tint:0xb88c58,r:l});for(let[e,t,n]of[[-3.95,-1.35,.3],[-3.95,7.4,.3],[2.7,10.7,.34],[-7.9,10.9,.36],[-6.6,-7.2,.3],[7.6,1.95,.24],[12.5,2,.3]])c.add(`stone`,new fl(n,n*.78,n*1.7,36),{at:[e,n*.85-(e>7?.42:.04),t],tint:0xc9c2b4}),c.add(`soil`,new fl(n*.9,n*.9,.03,24),{at:[e,n*1.7-(e>7?.44:.06),t],tint:6968380}),u(e-n,e+n,t-n,t+n,-1,.7),a.push({x:Q.x+e,y:s+n*1.65-(e>7?.42:.04),z:Q.z+t,s:n*3});for(let[e,t]of[[-1.05,.5],[2.9,4.1],[2.9,7.3]])c.add(`stone`,new fl(.17,.14,.3,28),{at:[e<0?-2.9:e,.15,t],tint:0xe2dccf}),a.push({x:Q.x+(e<0?-2.9:e),y:s+.28,z:Q.z+t,s:.95});for(let e=0;e<7;e++)for(let t=0;t<22;t++)c.add(`larch`,new fl(.06,.06,.4,8).rotateX(Math.PI/2),{at:[-2.95+t*.112+e%2*.05+(t>9?3.6:0),0+e*.105-.3,-8.36],tint:0xa98660,vary:.25,r:l,rot:[l.range(-.04,.04),0,0]});let j=[],ee=(e,t,n)=>{c.box(`metal`,.17,.02,.17,e,t+.01,n,{tint:1776410}),c.box(`metal`,.17,.02,.17,e,t+.3,n,{tint:1776410});for(let r of[-.075,.075])for(let i of[-.075,.075])c.box(`metal`,.012,.29,.012,e+r,t+.155,n+i,{tint:1776410});c.add(`glow`,new fl(.032,.032,.13,16),{at:[e,t+.09,n]})};[[-7.95,.4],[-7.95,3.6],[-3.1,11.1],[3.1,11.1],[-8.1,-4.4]].forEach(([e,t])=>ee(e,-.04,t));for(let e of[-2.75])c.add(`glow`,new ll(.02,.22,.09),{at:[-3.5,1.9,e]});c.add(`glow`,new ll(.09,.22,.03),{at:[7.6,1.8,1.44]});let M=(e,t,n,r,i)=>{let a=new nm(0xffb469,0,i,1.7);a.position.set(e,t,n),a.userData.i=r,o.add(a),j.push(a)};M(.9,1.9,5.4,26,13),M(-.6,2.3,.8,18,12),M(9.4,1.9,-2.6,16,11),M(-6,1.1,1.5,7,9),M(-1.5,1.6,-5.4,9,8);let N=c.build(n,o);return N.glass.renderOrder=3,N.fire.castShadow=!1,N.glow.castShadow=!1,{group:o,Y:s,sod:[],night(e){n.glow.emissiveIntensity=Y(.3,4.2,e);for(let t of j)t.intensity=t.userData.i*J(.22+e*1.2)}}}(n,d,b,x,S,C),E=function(e,t,n){let r=[],i=[],a=[],o=uy(909),s=new G(0xffb35c),c=new G(0xfff0d2),l=new G,u=t.map,d=(e,t)=>Math.abs(e)<-u.x0-10&&Math.abs(t)<-u.z0-10,f=(e,n)=>d(e,n)?t.coarse(e,n):7,p=(e,t)=>Math.abs(e-i3.x)<i3.size&&Math.abs(t-i3.z)<i3.size,m=(e,t,n,u,d)=>{r.push(e,t,n),l.copy(s).lerp(c,d).multiplyScalar(o.range(.6,1.1)),i.push(l.r,l.g,l.b),a.push(u*o.range(.7,1.25))},h=(e,t,n,r,i,a)=>{let s=0;for(let c=1;c<e.length;c++){let[l,u]=e[c-1],[d,h]=e[c],g=Math.hypot(d-l,h-u),_=t-s;for(;_<g;_+=t){let e=_/g,t=n&&o()<.5?-1:1,s=l+(d-l)*e-(h-u)/g*5*t,c=u+(h-u)*e+(d-l)/g*5*t;p(s,c)||Math.hypot(s,c)>17e3||f(s,c)>-.5&&m(s,Math.max(1,f(s,c))+r,c,i,a)}s=(s+g)%t}};for(let e of n.road)h(e,42,1,9,1.5,.35);for(let e of u.roads)[`path`,`track`,`service`,`trunk`].includes(e.k)||h(e.p,e.k===`secondary`||e.k===`tertiary`?48:70,1,6,1,.2);for(let e=0;e<u.ny;e++)for(let n=0;n<u.nx;n++)if(t.cover[e*u.nx+n]===5&&o()<.16){let r=u.x0+n*u.cell,i=u.z0+e*u.cell;p(r,i)||m(r+o.range(-4,4),Math.max(1,t.coarse(r,i))+o.range(2,5),i+o.range(-4,4),.55,o())}let g={Manipal:75,Udupi:28,Mangaluru:25,Surathkal:18},_={city:1e5,town:12e3,suburb:5e3,village:1500};for(let[e,t,r,i,a]of n.places){let n=a||_[i],s=Math.min(900,Math.round(n/(i===`city`?150:55))),c=i===`city`?2300:i===`town`?800:420;if(!d(t,r))for(let n=0;n<s;n++){let n=o()*Z,i=Math.sqrt(-2*Math.log(1-o()*.98))*c,a=t+Math.cos(n)*i*.7,s=r+Math.sin(n)*i;d(a,s)||m(a,(g[e]||9)+o.range(3,16),s,1,o()*.8)}}let v=new ao;v.setAttribute(`position`,new K(r,3)),v.setAttribute(`color`,new K(i,3)),v.setAttribute(`aS`,new K(a,1));let y={uN:{value:0},uPx:{value:1},uT:{value:0}},b=new nl(v,new sf({uniforms:y,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float aS; varying vec3 vC; uniform float uN,uPx,uT;
      void main(){ vec3 d=position-cameraPosition; float r=length(d.xz); d.y-=r*r*6.8e-8; float k=min(1.,8200./r); vec4 mv=viewMatrix*vec4(cameraPosition+d*k,1.); gl_Position=projectionMatrix*mv;
      float s=aS*3400./r; float tw=1.+.16*sin(uT*3.+position.x*7.+position.z)*smoothstep(1500.,6000.,r); gl_PointSize=uPx*clamp(s*1.6,2.1,30.); vC=color*uN*tw*clamp(s*1.1,.1,2.6); }`,fragmentShader:`varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*9.)+.16*exp(-d*3.2)*(1.-smoothstep(.7,1.,d)); gl_FragColor=vec4(vC*a*1.5,1.); }`}));b.frustumCulled=!1,b.renderOrder=3,e.add(b);let x=new ri;e.add(x);let S=new yd(1,1),C=[];for(let[e,t,r,i,a]of n.places){let e=a||_[i],n=Math.hypot(t,r)/1e3,o=Math.sqrt(e/1e3)/n**.95;if(i===`village`||o<.18)continue;let s=J((i===`city`?9e3:3e3)/(n*1e3)*7800,900,5200),c=new os(S,new sf({uniforms:{uA:{value:0}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 q; void main(){ q=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 q; uniform float uA; void main(){ float d=dot(q,q); gl_FragColor=vec4(vec3(1.,.62,.3)*uA*exp(-d*4.2)*(1.-smoothstep(.75,1.,d)),1.); }`}));c.scale.set(s,s*.34,1),c.userData={a:Math.atan2(t,-r),k:Math.min(.2,o*.05)},c.frustumCulled=!1,x.add(c),C.push(c)}return{points:b,glows:x,count:a.length,night(e){y.uN.value=X(.25,.75,e),b.visible=x.visible=e>.25;for(let t of C)t.material.uniforms.uA.value=t.userData.k*X(.5,1,e)},update(e,t,n){if(y.uT.value=e,y.uPx.value=n,x.visible)for(let e of C)e.position.set(t.position.x+Math.sin(e.userData.a)*7800,40,t.position.z-Math.cos(e.userData.a)*7800),e.lookAt(t.position.x,40,t.position.z)}}}(n,d,l);x8(`house`),await w8();let D=function(e,t,n,r,i,a){let o=new c2,s=uy(99),c=e=>Q.x+e,l=e=>Q.z+e,u=(e,n)=>t.height(c(e),l(n)),d=[],f=[],p=new lb(8),m=(e,t,n,i,a)=>r.push({x0:c(e-n),x1:c(e+n),z0:l(t-n),z1:l(t+n),y0:i,y1:a}),h=(e,t,n,r=.6,i=0x9b968c,a=null)=>{let d=new _d(1,i2.lite?2:4),f=d.attributes.position,p=new U,m=s()*99;for(let e=0;e<f.count;e++){p.fromBufferAttribute(f,e);let t=.75+.35*fy(p.x*1.6+m,p.z*1.6+p.y*1.3+m)+.08*fy(p.x*6+m,p.y*6+p.z*5);p.multiplyScalar(t),f.setXYZ(e,p.x,p.y*r,p.z)}d.computeVertexNormals(),o.add(`stone`,d,{at:[c(e),(a??u(e,t))+n*r*.25,l(t)],scale:n,rot:[0,s()*Z,0],tint:i})},g=new wl([[1.5,11.5,0],[2.6,15,.7],[-.6,19,1.5],[-3.2,24,2],[-1.5,29,2.3],[2.6,32.4,2.5],[6,38.8,2.45],[11,37.4,2.4],[12.6,32,2.2],[15.4,28,2],[19,26.2,1.6],[20.8,29.6,1],[18,33,.35]].map(([e,t,n],r)=>new U(c(e),(r?u(e,t):a-.08)+n,l(t))),!1,`centripetal`),_=g.getLength(),v=Math.round(_/.13),y=new U,b=new U(0,1,0),x=[],S=[];for(let e=0;e<=v;e++){let t=g.getPointAt(e/v),n=g.getTangentAt(e/v);y.crossVectors(n,b).normalize(),x.push(t),S.push(y.clone()),o.box(`larch`,.42,.025,.115,t.x,t.y,t.z,{rot:[-Math.asin(n.y),Math.atan2(n.x,n.z),0],tint:0xc79c67,vary:.13,r:s})}for(let e=0;e+6<=v;e+=6)for(let t of[-.16,.16])o.bar(`larch`,x[e].clone().addScaledVector(S[e],t).add({x:0,y:-.045,z:0}).toArray(),x[e+6].clone().addScaledVector(S[e+6],t).add({x:0,y:-.045,z:0}).toArray(),.04,{depth:.06,tint:0xa97f4f,r:s});for(let e=16;e<v;e+=17){let n=x[e],r=t.height(n.x,n.z);n.y-r<.25||(o.bar(`larch`,[n.x,r-.2,n.z],[n.x,n.y-.06,n.z],.045,{round:!0,tint:0x9a7348,r:s}),o.bar(`larch`,n.clone().addScaledVector(S[e],-.2).add({x:0,y:-.07,z:0}).toArray(),n.clone().addScaledVector(S[e],.2).add({x:0,y:-.07,z:0}).toArray(),.05,{tint:0x9a7348,r:s}))}let C=(e,n)=>{let r=g.getPointAt(e),i=Math.round(e*v),a=r.clone().addScaledVector(S[i],.62),c=t.height(a.x,a.z);o.add(`larch`,new fl(.46,.46,.04,40),{at:[a.x,a.y,a.z],tint:0xc79c67}),o.add(`fabric`,new fl(.34,.36,.07,32),{at:[a.x,a.y+.05,a.z],tint:s.pick([0xe9e2d2,0xb9c4b6,0xd8b98c])}),o.bar(`fabric`,[a.x,c-.1,a.z],[a.x,a.y,a.z],.075,{round:!0,seg:18,tint:0xc8ab7d});for(let e=c+.05;e<a.y-.05;e+=.05)o.add(`fabric`,new wd(.076,.013,i2.lite?4:6,i2.lite?9:18).rotateX(Math.PI/2),{at:[a.x,e,a.z],tint:0xbd9e6e});if(n){for(let e=0;e<4;e++){let t=e*Z/4+.78;o.bar(`larch`,[a.x+Math.cos(t)*.42,a.y,a.z+Math.sin(t)*.42],[a.x+Math.cos(t)*.42,a.y+.5,a.z+Math.sin(t)*.42],.03,{tint:0xa97f4f,r:s})}o.add(`clay`,new pl(.66,.34,4).rotateY(Math.PI/4),{at:[a.x,a.y+.66,a.z],tint:0xa8512f})}d.push({x:a.x,y:a.y+.085,z:a.z,kind:`nest`})};C(.27,!0),C(.47,!1),C(.62,!0),C(.8,!1),d.push(...[.36,.7].map(e=>{let t=g.getPointAt(e);return{x:t.x,y:t.y+.015,z:t.z,kind:`rail`}}));for(let e=0;e<64;e++){let t=e/64*Z,n=(e+1)/64*Z,r=u3.u+Math.cos(t)*u3.r,i=u3.v+Math.sin(t)*u3.r,a=u3.u+Math.cos(n)*u3.r,d=u3.v+Math.sin(n)*u3.r;if(Math.min(g3(r,i),g3(a,d))<.4||r<4&&r>-2&&i<24)continue;let f=u(r,i),p=u(a,d);o.bar(`larch`,[c(r),f-.2,l(i)],[c(r),f+.62,l(i)],.03,{round:!0,tint:9399623,vary:.2,r:s});for(let e=0;e<5;e++)o.bar(`larch`,[c(r),f+.1+e*.11,l(i)],[c(a),p+.1+e*.11,l(d)],.017,{round:!0,seg:6,tint:0xa68355,vary:.25,r:s})}[[10.5,28,.75],[1,36.5,.95],[.2,37.8,.5],[13,40,.8],[7.6,41.5,.55]].forEach(([e,t,n])=>{h(e,t,n,.55,0xa8a297),m(e,t,n*.7,-9,99),d.push({x:c(e),y:u(e,t)+n*.6,z:l(t),kind:`rock`})}),o.add(`larch`,new fl(.24,.29,2.8,22).rotateZ(Math.PI/2),{at:[c(3.2),u(3.2,40)+.24,l(40)],rot:[0,.5,0],tint:9138e3}),o.add(`larch`,new fl(.2,.2,1.3,26,1,!0).rotateZ(Math.PI/2),{at:[c(13.4),u(13.4,35)+.22,l(35)],rot:[0,-.7,0],tint:0xb58c5a});{let t=p3,n=(e,n)=>[t.u+Math.cos(e)*n,t.v+Math.sin(e)*n];for(let e=0;e<46;e++){let r=e/46*Z,i=r+Z/46*1.75;if(Math.cos(r+.12-.1)>.985)continue;let[a,d]=n(r,t.r),[f,p]=n(i,t.r),m=[c(a),u(a,d)-.08,l(d)],h=[c(f),u(f,p)-.08,l(p)],g=e=>{let t=e/12;return new U(Y(m[0],h[0],t),Y(m[1],h[1],t)+Math.sin(Math.PI*t)**.62*.46,Y(m[2],h[2],t))};o.add(`larch`,new Td(new wl(Array.from({length:13},(e,t)=>g(t))),22,.011,7),{tint:0xc9a36c,vary:.18,r:s})}let r=[-.17,.17].map(e=>{let[r,i]=n(e,t.r);return[c(r),u(r,i),l(i)]});for(let e of r)o.bar(`larch`,[e[0],e[1]-.2,e[2]],[e[0],e[1]+1.02,e[2]],.034,{round:!0,tint:0xa97f4f,r:s});o.add(`larch`,new Td(new wl(Array.from({length:15},(e,t)=>{let n=t/14;return new U(Y(r[0][0],r[1][0],n),Y(r[0][1],r[1][1],n)+1+Math.sin(Math.PI*n)*.34,Y(r[0][2],r[1][2],n))})),30,.026,10),{tint:0xa97f4f});let i=document.createElement(`canvas`);i.width=1024,i.height=352;let a=i.getContext(`2d`);a.fillStyle=`hsl(33 44% 62%)`,a.fillRect(0,0,1024,352);for(let e=0;e<150;e++){a.strokeStyle=`hsl(28 40% ${34+s()*26}% / .16)`,a.lineWidth=1+s()*3;let e=s()*352;a.beginPath(),a.moveTo(0,e),a.bezierCurveTo(340,e+s.range(-14,14),680,e+s.range(-14,14),1024,e),a.stroke()}let d=()=>{a.font=`600 208px Poppins, system-ui, sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`hsl(24 45% 16%)`,a.shadowColor=`hsl(38 70% 84% / .8)`,a.shadowOffsetY=4,a.fillText(`Pingu`,512,186)},f=new al(i);f.colorSpace=ut,f.anisotropy=8,(document.fonts?.load?.(`600 208px Poppins`)||Promise.resolve()).then(d,d).then(()=>f.needsUpdate=!0);let g=r[0].map((e,t)=>(e+r[1][t])/2),_=new os(new ll(.64,.22,.022),[0,0,0,0,1,1].map(e=>new lf(e?{map:f,roughness:.75}:{color:0x9a6f42,roughness:.85})));_.position.set(g[0],g[1]+1.13,g[2]),_.rotation.y=Math.PI/2,_.castShadow=!0,e.add(_);for(let e of[-.24,.24])o.bar(`metal`,[g[0],g[1]+1.23,g[2]+e],[g[0],g[1]+1.33,g[2]+e],.004,{round:!0,tint:2762790});let[v,y]=[t.u-1.5,t.v],b=u(v,y);o.add(`stone`,new fl(1.24,1.3,.3,48),{at:[c(v),b-.115,l(y)],tint:0xb4694a});let x=new vd([[.05,0],[.05,.1],[.032,.14],[.044,.2],[.028,.3],[.032,.6],[.028,.78],[.046,.84],[.034,.88],[.052,.96]].map(([e,t])=>new H(e,t)),20);for(let e of[-1,1])for(let t of[-1,1])o.add(`larch`,x,{at:[c(v+e*.74),b+.03,l(y+t*.86)],tint:8210986}),m(v+e*.74,y+t*.86,.05,-9,99);for(let e of[-1,1])o.box(`larch`,1.78,.07,.06,c(v),b+.98,l(y+e*.86),{tint:8210986,r:s});for(let e of[-1,1])o.box(`larch`,.06,.07,1.92,c(v+e*.74),b+.98,l(y),{tint:8210986,r:s});for(let e of[-1,1]){p.slope([c(v-.74-.24),b+.98-.06,l(y+e*1.1)],[c(v+.74+.24),b+.98-.06,l(y+e*1.1)],[c(v-.74-.24),b+1.52,l(y)],.55,.35);let t=Math.hypot(1.1,.54+.06);o.add(`larch`,new ll(1.9,.018,t),{at:[c(v),b+1.22-.03,l(y+e*1.1/2)],rot:[e*Math.atan2(.54+.06,1.1),0,0],tint:0x9a6238})}ub(o,[c(v-.74-.22),b+1.52-.02,l(y)],[c(v+.74+.22),b+1.52-.02,l(y)],.5,s),function(e,t,n){let r=new ri,i=uy(77),a=new lf({vertexColors:!0,roughness:.62}),o=(e,t,n=0,i=0,a=0)=>{let o=new os(e,t);return o.position.set(n,i,a),o.castShadow=o.receiveShadow=!0,r.add(o),o},s=(e,t,n,r)=>{let s=new Td(new class extends hl{getPoint(t,n=new U){return n.set(...e(t))}},t,n,6),c=s.attributes.position.count,l=new Float32Array(c*3),u=new G,d=i()*99;for(let e=0;e<c;e++)u.set(r).multiplyScalar(.78+.4*fy(e*.013+d,d)),l.set([u.r,u.g,u.b],e*3);s.setAttribute(`color`,new va(l,3)),o(s,a)};for(let e=0;e<9;e++){let t=.045+e*.0125,n=.475+.022*Math.sin(e/9*2.6);s(r=>{let i=r*Z,a=n+.0068*Math.sin(i*30+e%2*Math.PI);return[Math.cos(i)*a,t,Math.sin(i)*a]},420,.0066,i.pick([0xc79a5e,0xb98a4f,0xd0a86d]))}for(let e=0;e<60;e++){let t=(e+.5)/60*Z;s(e=>{let n=.475+.022*Math.sin(e*2.6);return[Math.cos(t)*n,.035+e*.125,Math.sin(t)*n]},6,.0044,0x9c7040)}for(let e=0;e<3;e++)s(t=>{let n=t*Z,r=n*34+e/3*Z,i=.487+.0105*Math.cos(r);return[Math.cos(n)*i,.166+.0105*Math.sin(r),Math.sin(n)*i]},640,.0088,[0xc99c60,0xb58650,0xd6b078][e]);let c=document.createElement(`canvas`);c.width=c.height=256;{let e=c.getContext(`2d`);for(let t=0;t<64;t++)for(let n=0;n<64;n++)e.fillStyle=`hsl(0 0% ${((t+n)%2?80:94)+i()*6}%)`,e.fillRect(t*4,n*4,4,4)}let l=new al(c);l.wrapS=l.wrapT=nr,l.repeat.set(9,9),l.anisotropy=8;let u=new uf({color:9674892,map:l,bumpMap:l,bumpScale:.6,roughness:.95,sheen:.4,sheenColor:0xdfe6d8}),d=e=>.437+.004*Math.sin(e*3+1)+.003*fy(Math.cos(e)*5+4,Math.sin(e)*5+4),f=e=>.109+.004*fy(Math.cos(e)*3+7,Math.sin(e)*3+7),p=(e,t)=>{let n=Math.cos(e)*t,r=Math.sin(e)*t,i=Math.sqrt(Math.max(0,1-X(.74,1,t)**2)),a=Math.hypot(n*.8+.02,r*1.25);return f(e)+i*(.015+.016*X(.25,.78,t)-.009*X(.62,.1,a))+.0045*(fy(n*3.4+9,r*3.4+9)-.5)+.0022*(fy(n*9+3,r*9+3)-.5)+(.0042*fy(Math.cos(e)*15+20,Math.sin(e)*15+20)+.002*fy(Math.cos(e)*34+50,Math.sin(e)*34+50))*X(.55,.92,t)*X(1,.95,t)};o(e3(56,240,(e,t)=>{let n=-t*Z,r=e*d(n);return[Math.cos(n)*r,p(n,e),Math.sin(n)*r]},(e,t)=>[.5+Math.cos(-t*Z)*e*.5,.5+Math.sin(-t*Z)*e*.5]),u),o(e3(14,160,(e,t)=>{let n=-t*Z,r=e*Math.PI*.62,i=d(n)+.014*Math.sin(r*1.6)-.03*e*e;return[Math.cos(n)*i,f(n)-.055*e,Math.sin(n)*i]},(e,t)=>[t*3,e*.08]),u),o(new Td(new class extends hl{getPoint(e,t=new U){let n=e*Z,r=d(n)+.002;return t.set(Math.cos(n)*r,f(n)+8e-4,Math.sin(n)*r)}},260,.0036,8,!0),new lf({color:7635823,roughness:.9}));let m=document.createElement(`canvas`);m.width=m.height=1024;{let e=m.getContext(`2d`);e.fillStyle=`hsl(24 14% 40%)`,e.fillRect(0,0,1024,1024);for(let t=-1;t<18;t++)for(let n=-1;n<16;n++){let r=(n+(t%2?.5:0))*44*1.732,a=t*44*1.5;e.fillStyle=`hsl(${11+i()*8} ${40+i()*12}% ${36+i()*11}%)`,e.beginPath();for(let t=0;t<6;t++){let n=t/6*Z+Math.PI/6;e.lineTo(r+Math.cos(n)*41.5,a+Math.sin(n)*41.5)}e.fill()}for(let t=0;t<9e3;t++)e.fillStyle=`hsl(18 30% ${i()<.5?18:66}% / .1)`,e.fillRect(i()*1024,i()*1024,1+i()*3,1+i()*3)}let h=new al(m);h.colorSpace=ut,h.anisotropy=12,o(new dl(1.235,72).rotateX(-Math.PI/2),new lf({map:h,bumpMap:h,bumpScale:1.2,roughness:.72}),0,.0375,0);let g=T4(0xe9b0ba,2),_=new uf({color:0xe6aab5,roughness:.95,sheen:.6,sheenColor:0xffe6ea});o(new Sd(.04,28,20),g,.42,.082,-.72);for(let e=0;e<34;e++)o(new wd(.0412,.0021,5,44),_,.42,.082,-.72).rotation.set(i()*6,i()*6,i()*6);o(new Td(new wl([[.42,.041,-.7],[.33999999999999997,.041,-.63],[.39999999999999997,.041,-.5499999999999999],[.26,.041,-.52],[.18,.041,-.59]].map(e=>new U(...e))),60,.0021,5),_);let v=new lf({color:9276038,roughness:1});o(new Sd(.026,24,16),v,.55,.056,.62).scale.set(1.7,.78,.95);for(let e of[-1,1])o(new fl(.0105,.0105,.002,18),g,.5740000000000001,.078,.62+e*.014).rotation.set(e*.5,0,1.2);o(new Td(new wl([[.51,.05,.62],[.47000000000000003,.042,.64],[.43000000000000005,.042,.605]].map(e=>new U(...e))),20,.002,5),_);let y=new dl(.011,10);y.rotateX(-Math.PI/2);{let e=y.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,(e.getX(t)**2+e.getZ(t)**2)*22);y.computeVertexNormals()}let b=new ic(y,new lf({roughness:.7,side:2}),46),x=new ni;for(let e=0;e<46;e++){let t=i()*Z,n=.56+i()*.62;x.position.set(Math.cos(t)*n,.04,Math.sin(t)*n),x.rotation.set(i.range(-.25,.25),i()*Z,i.range(-.25,.25)),x.scale.set(i.range(.6,1.15),1,i.range(.8,1.5)),x.updateMatrix(),b.setMatrixAt(e,x.matrix),b.setColorAt(e,new G(i.pick([0xf0c3cc,0xf7e4e4,0xe59fb0,0xf6efe2])))}b.receiveShadow=!0,r.add(b);let S=new ho;if(S.addLevel(r,0),i2.lite){let e=r.clone();e.traverse(e=>{let t=e.geometry;!t||(t.index||t.attributes.position).count<600||(t.boundingSphere||t.computeBoundingSphere(),e.geometry=a2(t,Math.min(.0048,t.boundingSphere.radius/22)))});let t=new Map,n=new ri;r.updateMatrixWorld(!0),e.updateMatrixWorld(!0),e.traverse(e=>{if(!e.isMesh||Array.isArray(e.material))return;let n=e.geometry.clone().applyMatrix4(e.matrixWorld);n.index||n.setIndex([...Array(n.attributes.position.count).keys()]);let r=e.material.uuid+Object.keys(n.attributes).sort();t.has(r)||t.set(r,[e.material,[]]),t.get(r)[1].push(n)});for(let[e,r]of t.values()){let t=new os(r.length>1?t2(r):r[0],e);t.castShadow=t.receiveShadow=!0,n.add(t)}S.addLevel(n,3.5)}return S.addLevel(new ni,34),S.position.set(t[0],n,t[1]),e.add(S),S}(e,[c(v),l(y)],b);{let[e,n]=[t.u+.6,t.v+2.7],r=u(e,n);o.bar(`fabric`,[c(e),r-.1,l(n)],[c(e),r+.72,l(n)],.06,{round:!0,seg:18,tint:0xc8ab7d});for(let t=.03;t<.7;t+=.03)o.add(`fabric`,new wd(.061,.0095,6,18).rotateX(Math.PI/2),{at:[c(e),r+t,l(n)],tint:0xbd9e6e});o.add(`larch`,new fl(.17,.17,.035,32),{at:[c(e),r+.73,l(n)],tint:0xc79c67}),m(e,n,.1,-9,99)}{let[e,n]=[t.u-.1,t.v-1.5],r=u(e,n);o.add(`stone`,new fl(.15,.12,.07,36),{at:[c(e),r+.03,l(n)],tint:0xe9e4da}),o.add(`glass`,new fl(.13,.13,.006,36),{at:[c(e),r+.062,l(n)]}),m(e,n,.1,-9,99)}h(t.u+.9,t.v-2.6,.5,.42,0xc9c3b7),m(t.u+.9,t.v-2.6,.4,-9,99);for(let e=0;e<240;e++){let e=s(),n=Y(t.u-.1,t.u+t.r+.7,e),r=t.v+Math.sin(e*3)*.16+s.range(-.24,.24);o.add(`stone`,new _d(1,+!i2.lite),{at:[c(n),u(n,r)+.008,l(r)],rot:[0,s()*6,0],scale:[s.range(.025,.055),.016,s.range(.025,.045)],tint:s.pick([0xe8e2d6,0xd9d2c4,0xc7bfb2,0xf2eee6])})}}[0x9c3328,0xe9e4d6,4086371,0xc98a2c,6189909,0x9c3328,2828582].forEach((e,t)=>{let n=Y(-2.05,1,t/6),r=f3.u+Math.cos(n)*5.6,i=f3.v+Math.sin(n)*5.6,a=u(r,i),f=-n+Math.PI,h=new W().compose(new U(c(r),a,l(i)),new sn().setFromAxisAngle(b,f),new U(1,1,1)),g=(e,t,n,r,i,a,c,l,u=0,d=0)=>{let f=new ll(t,n,r);(u||d)&&f.applyMatrix4(new W().makeRotationFromEuler(new fr(u,0,d))),f.translate(i,a,c),f.applyMatrix4(h),o.add(e,f,{tint:l,vary:e===`larch`?.1:0,r:s})};for(let t=0;t<9;t++){let n=-.31+(t+.5)*.62/9,r=.66+.34*(1-Math.abs(n)/.31)-.02,i=Math.abs(n)<.15;g(`larch`,.02,r-(i?.5:.14),.62/9-.006,.41,i?(r+.5)/2:(r+.14)/2,n,e),g(`larch`,.02,r-.14,.62/9-.006,-.41,(r+.14)/2,n,e)}for(let t of[-1,1]){for(let n=0;n<6;n++)g(`larch`,.82,.5/6-.006,.02,0,.16+(n+.5)*.5/6,t*.62/2,e);let n=Math.hypot(.41000000000000003,.34*1.32)+.02,r=Math.atan2(.34,.31);g(`larch`,1.06,.02,n,0,.8300000000000001,t*.185,5911072,t*r);{let e=(e,t,n)=>new U(e,t,n).applyMatrix4(h).toArray(),n=t*.44;p.slope(e(-.54,.545,n),e(.54,.545,n),e(-.54,1.04,0),.4,.3),t>0&&ub(o,e(-.53,1.0250000000000001,0),e(.53,1.0250000000000001,0),.36,s)}for(let e of[-1,1])g(`paint`,.035,.5,.035,e*.82/2,.41000000000000003,t*.62/2,0xf6f2e8),g(`paint`,.022,.05,n,e*.525,.8300000000000001,t*.185,0xf6f2e8,t*r);g(`paint`,.18,.18,.012,.02,.46,t*.322,0xf6f2e8),g(`glow`,.14,.14,.014,.02,.46,t*.324,0xffffff),g(`paint`,.012,.14,.018,.02,.46,t*.324,0xf6f2e8),g(`paint`,.03,.38,.035,.42,.33,t*.165,0xf6f2e8)}g(`paint`,.03,.035,.36,.42,.52,0,0xf6f2e8),g(`larch`,1.3199999999999998,.035,.78,.16,.14,0,0xc09a68),g(`stone`,.9199999999999999,.2,.62,0,.03,0,9407364),g(`fabric`,.72,.06,.54,0,.19,0,0xe9dfc9),t%2&&g(`stone`,.1,.24,.1,-.16,1,.1,0xa0563e),m(r,i,.45,-9,99);let _=new U(.61,.16,0).applyMatrix4(h);t%2==0&&d.push({x:_.x,y:_.y,z:_.z,kind:`porch`,face:f})}),h(f3.u-.6,f3.v-.4,.5,.5),o.add(`stone`,new fl(.42,.34,.24,40),{at:[c(f3.u+.7),u(f3.u+.7,f3.v)+.1,l(f3.v)],tint:0xb9b3a6}),o.add(`glass`,new fl(.36,.36,.01,40),{at:[c(f3.u+.7),u(f3.u+.7,f3.v)+.2,l(f3.v)]});for(let e=0;e<74;e++){let n=e/74*Z+s.range(-.03,.03),r=4;for(;_3(l3.u+Math.cos(n)*r,l3.v+Math.sin(n)*r)<.15+s.range(-.1,.25);)r+=.05;let i=l3.u+Math.cos(n)*r,a=l3.v+Math.sin(n)*r;n>.95&&n<1.45||h(i,a,s.range(.16,.5),s.range(.45,.75),s.pick([0x9b968c,9078397,0xaaa598,8355189]),t.pondY-.02)}for(let e=0;e<8;e++){let n=e/7,r=Y(-11.4,3.6,n),a=-33.4+Math.sin(n*5)*1.4;o.add(`stone`,new fl(.42+s()*.1,.36,.5,9),{at:[c(r),t.pondY-.14,l(a)],rot:[0,s()*3,0],tint:0xa29d92}),i.push({x0:c(r-.42),x1:c(r+.42),z0:l(a-.42),z1:l(a+.42),y:t.pondY+.11})}{let e=t.pondY+.42;for(let t=0;t<36;t++)o.box(`deck`,1.7,.03,.13,c(.6),e,l(-20.6-t*.142),{tint:0xa98d6c,vary:.15,r:s});for(let t of[-.15,1.35]){o.box(`deck`,.08,.14,5.1,c(t),e-.09,l(-23.1),{tint:9270358,r:s});for(let n of[-21,-23.2,-25.4])o.bar(`deck`,[c(t),e-1.7,l(n)],[c(t),e+(n<-25?.5:-.03),l(n)],.06,{round:!0,tint:8218186,r:s})}i.push({x0:c(-.25),x1:c(1.45),z0:l(-25.75),z1:l(-20.5),y:e+.015});for(let t=0;t<4;t++)o.box(`larch`,1.5,.03,.09,c(.6),e+.45,l(-22-t*.105),{tint:0xc49a66,r:s});for(let t of[.05,1.15])o.box(`larch`,.06,.44,.36,c(t),e+.22,l(-22.16),{tint:0xb48755,r:s});d.push({x:c(.6),y:e+.02,z:l(-25.3),kind:`pier`,face:Math.PI/2})}for(let e=0;e<34;e++){let t=e/34*Z,n=(e+1)/34*Z,r=d3,i=r.u+Math.cos(t)*r.r,a=r.v+Math.sin(t)*r.r,d=r.u+Math.cos(n)*r.r,f=r.v+Math.sin(n)*r.r,p=u(i,a),m=u(d,f);if(o.bar(`larch`,[c(i),p-.2,l(a)],[c(i),p+.85,l(a)],.09,{tint:0x9a7a55,vary:.15,r:s}),!(Math.abs(t-2.1)<.12))for(let e of[.28,.52,.76])o.bar(`larch`,[c(i),p+e+s.range(-.02,.02),l(a)],[c(d),m+e+s.range(-.02,.02),l(f)],.045,{depth:.07,tint:0xa98660,vary:.18,r:s})}for(let[e,t]of[[43,-26],[49,-23.5],[46,-17.5]]){let n=new Sd(1,32,16,0,Z,0,Math.PI/2);o.add(`laterite`,n,{at:[c(e),u(e,t)-.05,l(t)],scale:[1.1,.5,.9],tint:0xb9a06a}),o.add(`paint`,new Sd(.17,20,14),{at:[c(e-.95),u(e,t)+.12,l(t+.25)],tint:1248521,scale:[.4,1,1]}),h(e+.9,t+.9,.3)}{let e=Math.max(t.height(c(-50),l(2))+.12,1.15);for(let t=0;t<190;t++){let n=-50-t*.142;o.box(`deck`,.13,.035,1.7,c(n),e,l(2),{tint:0xa08668,vary:.17,r:s})}let n=-50-190*.142;for(let t=0;t<26;t++)o.box(`deck`,.13,.035,5,c(n-t*.142),e,l(2),{tint:0xa08668,vary:.17,r:s});for(let t of[1.3,2.7]){o.box(`deck`,190*.142,.16,.08,c(-63.489999999999995),e-.1,l(t),{tint:8218186,r:s});for(let r=-50;r>n;r-=3)o.bar(`deck`,[c(r),e-4,l(t)],[c(r),e-.02,l(t)],.08,{round:!0,tint:7166016,r:s})}for(let t of[-.3500000000000001,4.35])for(let n of[-77.07999999999998,-80.47999999999999])o.bar(`deck`,[c(n),e-5,l(t)],[c(n),e+.735,l(t)],.085,{round:!0,seg:30,tint:6247492,r:s}),o.add(`deck`,new fl(.074,.085,.015,30),{at:[c(n),e+.7425,l(t)],tint:7037008});o.box(`deck`,3.7,.18,.08,c(-78.82999999999998),e-.11,l(-.4500000000000002),{tint:8218186,r:s}),o.box(`deck`,3.7,.18,.08,c(-78.82999999999998),e-.11,l(4.45),{tint:8218186,r:s}),i.push({x0:c(-77.07999999999998),x1:c(-49.4),z0:l(1.15),z1:l(2.85),y:e+.018},{x0:c(-80.72999999999999),x1:c(-76.88),z0:l(-.5),z1:l(4.5),y:e+.018}),d.push({x:c(-80.27999999999999),y:e+.02,z:l(2.8),kind:`pier`,face:Math.PI}),o.y=e}{let e=[12.4,13],n=[24.6,17.3],i=Math.hypot(n[0]-e[0],n[1]-e[1]),d=(n[0]-e[0])/i,p=(n[1]-e[1])/i,m=(t,n,r)=>{let a=e[0]+d*i*t-p*n,o=e[1]+p*i*t+d*n;return[c(a),u(e[0]+d*i*t,e[1]+p*i*t)+r,l(o)]};for(let e=0;e<6;e++){let n=e/5;for(let e of[-1.45,1.45]){let i=m(n,e,0);o.bar(`larch`,m(n,e,-.3),m(n,e,2.5),.12,{tint:9066546,r:s}),o.box(`stone`,.24,.34,.24,i[0],t.height(i[0],i[2])+.08,i[2],{tint:0xa7a197}),r.push({x0:i[0]-.1,x1:i[0]+.1,z0:i[2]-.1,z1:i[2]+.1,y0:-9,y1:99});for(let t=0;t<9;t++)if(s()<.8){let r=m(n,e+s.range(-.15,.15),.5+t*.25);f.push({x:r[0],y:r[1],z:r[2],s:s.range(.7,1.15)})}}o.bar(`larch`,m(n,-1.85,2.62),m(n,1.85,2.62),.1,{depth:.08,tint:9066546,r:s})}for(let e of[-1.45,1.45])o.bar(`larch`,m(-.04,e,2.52),m(1.04,e,2.52),.12,{depth:.09,tint:8014890,r:s});for(let e=0;e<7;e++){let t=-1.45+e/6*2*1.45;o.bar(`larch`,m(-.03,t,2.7),m(1.03,t,2.7),.045,{tint:0x9a683c,r:s})}for(let e=0;e<330;e++){let e=s(),t=s.range(-1.75,1.75);if(fy(e*9,t*1.3+4)<.36)continue;let n=m(e,t,2.72+s()*.24-(s()<.16?s()*.55:0));f.push({x:n[0],y:n[1],z:n[2],s:s.range(.75,1.35)})}for(let[e,t]of[[-7.2,-7.9],[-7.2,7.9],[-7.2,-4.9]])for(let n=0;n<17;n++)f.push({x:c(e)+s.range(-.13,.13),y:a+.15+n*.125,z:l(t)+s.range(-.13,.13),s:s.range(.45,.8)});for(let e=0;e<60;e++)f.push({x:c(-7.6)+s.range(-.1,.25),y:a+2.3+s.range(-.12,.2),z:l(s()<.5?s.range(-8.4,-5.2):s.range(6.2,8.4)),s:s.range(.6,1.1)})}let w=[];for(let e of c3){let t=0;for(let n=1;n<e.p.length;n++){let[r,i]=[e.p[n-1],e.p[n]],a=Math.hypot(i[0]-r[0],i[1]-r[1]);for(let n=5-t;n<a;n+=6.5){let t=n/a,s=w.length%2?1:-1,d=Y(r[0],i[0],t)-(i[1]-r[1])/a*s*(e.w/2+.25),f=Y(r[1],i[1],t)+(i[0]-r[0])/a*s*(e.w/2+.25);if(g3(d,f)<.08)continue;let p=u(d,f);w.push([d,f]),o.bar(`metal`,[c(d),p-.1,l(f)],[c(d),p+.5,l(f)],.022,{round:!0,tint:1776410}),o.add(`metal`,new fl(.09,.09,.02,24),{at:[c(d),p+.56,l(f)],tint:1776410}),o.add(`glow`,new fl(.045,.045,.05,16),{at:[c(d),p+.525,l(f)]})}t=a%6.5}}let T=document.createElement(`canvas`);T.width=T.height=128;let E=T.getContext(`2d`),D=E.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,`rgba(255,190,110,1)`),D.addColorStop(.35,`rgba(255,170,90,.35)`),D.addColorStop(1,`rgba(255,160,80,0)`),E.fillStyle=D,E.fillRect(0,0,128,128);let O=new ic(new yd(3.4,3.4).rotateX(-Math.PI/2),new xo({map:new al(T),transparent:!0,blending:2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,fog:!1}),w.length),k=new W,A=new sn;w.forEach(([e,n],r)=>{A.setFromUnitVectors(b,t.normal(c(e),l(n))),k.compose(new U(c(e),u(e,n)+.05,l(n)),A,new U(1,1,1)),O.setMatrixAt(r,k)}),e.add(O),p.build(e,n.tile);let j=o.build(n,e);return j.glass&&(j.glass.renderOrder=2),j.glow.castShadow=!1,{perches:d,vines:f,way:g,night(e){O.visible=e>.05,O.material.opacity=e*.55}}}(n,d,b,x,S,T.Y);ix?.postMessage({late:{leafy:C,sod:T.sod,vines:D.vines}}),x8(`garden`,.7),await w8();let k=function(e,t,n,r){let i=nb,a=f6(r),o=f6(r,{sway:.05,glow:.7}),s=new lf({map:n.bark.map,normalMap:n.bark.normalMap,vertexColors:!0,roughness:.95}),c={leaf:a,soft:o,bark:s},l=[],u=[],d=[],f=[],p=[],m=[1,1,1],h=eb(t,r,21e4,9,.0052,.2,1),g=eb(t,r,17e4,24,.0075,.46,1),_=eb(t,r,11e4,92,.02,.6,3);if(e.add(h,g,_),i2.lite){let e=nb;i={clover:()=>y6(e.clover(),150,!0),weed:()=>y6(e.weed(),90,!0),seed:()=>y6(e.seed(),90,!0),fallen:()=>y6(e.fallen(),60,!0),twig:()=>y6(e.twig(),60,!1),stone:e.stone}}let v=[tb(t,r,i.clover(),5200,22,{lo:.5,freq:.5}),tb(t,r,i.weed(),1500,22,{lo:.42,freq:.7}),tb(t,r,i.seed(),1300,30,{lo:.45,freq:.35,sway:.05}),tb(t,r,i.fallen(),3400,26,{lo:.36,freq:.3,mask:`max(mk.r,mk.g*.5)`}),tb(t,r,i.twig(),700,24,{lo:.35}),tb(t,r,i.stone(),2600,20,{lo:.4,mask:`max(mk.r,mk.g)`})];e.add(...v);let y=0,b=(e,t)=>{let n=e.c||e.m.boundingSphere,r=n.center.distanceTo(t)-n.radius;if(e.m.visible=r<e.gone*x.lod,e.low){let t=r>e.at*x.lod?e.low:e.mid&&r>e.midAt*x.lod?e.mid:e.hi;e.m.geometry!==t&&(e.m.geometry=t)}},x={lod:1,near:l,small:u,far:d,mats:c,grass:[h,g,_,...v],leaf:a,bark:s,swap:f,full:p,refine(e,t){for(let n of f)n.fine&&n.hi===e&&(n.hi=t,n.fine=!1)},add(t,n){let r=new ic(t.geo,c[t.mat],0);if(r.instanceMatrix=new Cs(t.places,16),r.count=r.userData.full=t.places.length/16,r.castShadow=t.cast,r.receiveShadow=!0,r.boundingSphere=new wa(new U(...t.ball),t.ball[3]),{near:l,small:u,far:d}[t.into].push(r),t.swap){let e={m:r,fine:t.fine,hi:t.geo,mid:t.mid,midAt:t.midAt,low:t.low,at:t.at,gone:t.gone};f.push(e),n&&b(e,n)}return t.into===`small`&&(r.count=Math.ceil(r.count*m[2])),t.into===`far`&&(r.count=Math.round(r.count*m[1])),e.add(r),r},plain(e){let t=f.map(e=>[e.m.geometry,e.m.visible]);for(let e of f)e.low?e.m.geometry=e.low:e.gone<200&&(e.m.visible=!1);e(),f.forEach((e,n)=>[e.m.geometry,e.m.visible]=t[n])},update(e,t,n){if(d6.value=e,y++%8==0)for(let e of f)b(e,t);for(let e of x.grass){let r=e.userData;r.eye.copy(t),r.mid.copy(t),n&&r.mid.addScaledVector(n,r.size*.25)}},setAmount(e,t,n=1){m.splice(0,3,e,t,n);for(let e of u)e.count=Math.ceil(e.userData.full*n);for(let t of x.grass)t.geometry.instanceCount=Math.round(t.userData.full*e);for(let e of d)e.count=Math.round(e.userData.full*t)}};return x}(n,y,m,v);await w8();let A=function(e,t,n,r){let i=new c2,a=uy(808),o=new wl(h3.map(([e,n,r])=>{let i=Q.x+e,a=Q.z+n;return i6(i,t.height(i,a)+r,a)}),!1,`centripetal`),s=o.getLength(),c=Math.round(s/.16),l=i6(0,1,0),u=new Map,d=(e,t)=>Math.floor(e*3)+`|`+Math.floor(t*3),f=[],p=[],m=(e,t,n)=>u.set(d(e,t),Math.max(u.get(d(e,t))??-99,n));for(let e=0;e<=c;e++){let t=o.getPointAt(e/c),n=o.getTangentAt(e/c),r=i6().crossVectors(n,l).normalize();f.push(t),p.push(r);let s=a.range(-.03,.03);i.box(`larch`,1.56+a.range(-.05,.05),.035,.142,t.x+r.x*s,t.y-.018+a.range(-.003,.003),t.z+r.z*s,{rot:[-Math.asin(n.y),Math.atan2(n.x,n.z)+a.range(-.012,.012),0],tint:a()<.08?9139029:0xa88a63,vary:.24,r:a});for(let e=-5;e<=5;e++)m(t.x+r.x*.78*e/5,t.z+r.z*.78*e/5,t.y)}for(let e=0;e+8<=c;e+=8)for(let t of[-.66,.66])i.bar(`larch`,f[e].clone().addScaledVector(p[e],t).add(i6(0,-.1,0)).toArray(),f[e+8].clone().addScaledVector(p[e+8],t).add(i6(0,-.1,0)).toArray(),.05,{depth:.12,tint:8217667,r:a});let h=[];for(let e=0;e<=c;e+=13)for(let n of[-.78,.78]){let r=f[e].clone().addScaledVector(p[e],n),o=t.height(r.x,r.z),s=r.y-o;i.bar(`larch`,[r.x,o-.3,r.z],[r.x,r.y+(s>.45?1:.05),r.z],.05,{round:!0,tint:8414794,vary:.2,r:a}),h.push({i:e,s:n,p:r,high:s>.45})}for(let e of[-.78,.78]){let t=h.filter(t=>t.s===e);for(let e=1;e<t.length;e++)if(t[e].high&&t[e-1].high)for(let n of[.95,.52]){let r=t[e-1].p,a=t[e].p,o=r.clone().lerp(a,.5);i.add(`fabric`,new Td(new ou(r.clone().add(i6(0,n,0)),o.add(i6(0,n-.16,0)),a.clone().add(i6(0,n,0))),7,.013,5),{tint:0xb49a6c})}}let g=f[Math.round(c*.4)];for(let e=-15;e<=15;e++){let t=e*.147,n=Math.sqrt(Math.max(0,2.3*2.3-t*t));n>.3&&i.box(`larch`,n*2,.035,.138,g.x,g.y-.02,g.z+t,{tint:0xa88a63,vary:.22,r:a});for(let e=-7;e<=7;e++)Math.hypot(e*.3,t)<2.3&&m(g.x+e*.3,g.z+t,g.y)}for(let e=0;e<14;e++){let n=e/14*Z,r=g.x+Math.cos(n)*2.2199999999999998,o=g.z+Math.sin(n)*2.2199999999999998;if(f.some(e=>Math.hypot(e.x-r,e.z-o)<1))continue;i.bar(`larch`,[r,t.height(r,o)-.3,o],[r,g.y+1,o],.055,{round:!0,tint:8414794,r:a});let s=n+Z/14,c=g.x+Math.cos(s)*2.2199999999999998,l=g.z+Math.sin(s)*2.2199999999999998;if(!f.some(e=>Math.hypot(e.x-c,e.z-l)<1))for(let e of[.95,.5])i.bar(`larch`,[r,g.y+e,o],[c,g.y+e,l],.022,{round:!0,seg:6,tint:0xa88a63,r:a})}return i.build(n,e),{at:(e,t)=>u.get(d(e,t)),curve:o,look:g}}(n,d,b,w);x8(`garden`),_8&&await rb(d,e=>e&&k.add(e),w,{leafy:C,sod:T.sod,vines:D.vines},k.full);for(let e of y.parts)e.userData.rough&&k.swap.push({m:e,c:e.geometry.boundingSphere,hi:e.geometry,low:e.userData.rough[0],at:e.userData.rough[1],gone:1/0});_8||n.traverse(e=>{if(e.userData.plain){e.updateWorldMatrix(!0,!1);let t=e.userData.plain,n=e.boundingSphere.clone().applyMatrix4(e.matrixWorld);k.swap.push({m:e,c:n,hi:e.geometry,low:t,at:9,gone:1/0})}});let j=i3.size/2-4,ee=(e,t,n,r=0)=>t>e.x0-r&&t<e.x1+r&&n>e.z0-r&&n<e.z1+r,M=(e,t,n=99)=>{let r=d.height(e,t);for(let i of S)i.y>r&&i.y<=n&&ee(i,e,t)&&(r=i.y);let i=A.at(e,t);return i>r&&i<=n&&(r=i),r},N=(e,t,n,r=.24)=>{if(Math.abs(e-i3.x)>j||Math.abs(t-i3.z)>j)return!1;let i=M(e,t,n+.5);if(i<.05||i-n>.5||n-i>.8||_3(e-Q.x,t-Q.z)<-.7&&i<d.pondY)return!1;for(let n of x)if(ee(n,e,t,r)&&i<n.y1&&i+1.5>n.y0)return!1;for(let n of w)if(Math.hypot(n.x-e,n.z-t)<n.r+r)return!1;return!0},te={standAt:M,canWalk:N,edge:{x0:d.map.x0+60,x1:-d.map.x0-60,z0:d.map.z0+60,z1:-d.map.z0-60},roofAt:(e,t)=>{let n=e-Q.x,r=t-Q.z,i=Math.abs(e-i3.x)<112&&Math.abs(t-i3.z)<112?d.height(e,t):d.coarse(e,t);return v3(n,r,a3,.7)<0&&(i=Math.max(i,T.Y+6.9-Math.abs(n)*.92)),v3(n,r,s3,.6)<0&&(i=Math.max(i,T.Y+4.6)),v3(n,r,o3)<0&&(i=Math.max(i,T.Y+2.5)),i},nearestStand:(e,t)=>{e=J(e,i3.x-j+1,i3.x+j-1),t=J(t,i3.z-j+1,i3.z+j-1);for(let n=0;n<160;n+=.8)for(let r=0;r<6.28;r+=n?.5/Math.max(1,n*.4):9){let i=e+Math.cos(r)*n,a=t+Math.sin(r)*n;if(N(i,a,M(i,a,99),.4))return[i,a]}return[Q.x-6,Q.z+9]}},ne=(e,t)=>{let n=d.height(e,t);return N(e,t,n,.12)&&M(e,t,n+.6)-n<.05},P=12,F={all:[],update(){},setFur(e){P=e},setLight(){}},re={all:[],update(){}},ie=async()=>{let[e]=await p,t=new ri,n=new ri,i=await gb(t,d,v,D.perches,(e,t)=>d.height(e,t),ne,e,w8,P);return await i.settle?.(r.position,w8),{a:i,b:await xb(n,d,v,e,w8),crowd:t,flock:n}},ae=function(e,t,n,r,i){let a=t.map,o=a.nx*a.cell,s=a.ny*a.cell,c=new r6(new yd(14e3,14e3),{textureWidth:1024,textureHeight:1024,waterNormals:n.water,waterColor:1919560,distortionScale:2.2,fog:!0,alpha:1});c.rotation.x=-Math.PI/2;let l=c.material;l.transparent=!0,Object.assign(l.uniforms,{uDepth:{value:r.dTex},uFine:{value:r.hTex},uPatch:{value:r.patch},uBox:{value:new Tn(a.x0,a.z0,o,s)},uLight:{value:1},uMirror:{value:1},uSky:{value:new G}}),l.fragmentShader=l.fragmentShader.replace(`uniform sampler2D mirrorSampler;`,`uniform sampler2D mirrorSampler,uDepth,uFine; uniform vec4 uBox,uPatch; uniform float uLight,uMirror; uniform vec3 uSky;`).replace(`vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );`,`vec3 reflectionSample = mix(uSky,texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ).rgb,uMirror);`).replace(/vec4 getNoise\( vec2 uv \) \{[\s\S]*?\n\t\t\t\t\}/,`vec4 getNoise(vec2 p){ float t=time;
      vec4 n=texture2D(normalSampler,p/5.3+vec2(t*.018,t*.011))+texture2D(normalSampler,p/11.7-vec2(t*.013,-t*.016))+texture2D(normalSampler,p/47.+vec2(t*.006,-t*.004))+texture2D(normalSampler,p/2.1+vec2(-t*.03,t*.022));
      return n*.5-1.; }`).replace(`vec4 noise = getNoise( worldPosition.xz * size );`,`vec4 noise = getNoise( worldPosition.xz * size );
      vec2 bq=(worldPosition.xz-uBox.xy)/uBox.zw; vec2 pq=(worldPosition.xz-uPatch.xy)/uPatch.z; float bed=-5.5;
      if(bq.x>0.&&bq.x<1.&&bq.y>0.&&bq.y<1.) bed=texture2D(uDepth,bq).r;
      if(pq.x>0.&&pq.x<1.&&pq.y>0.&&pq.y<1.) bed=texture2D(uFine,pq).r;
      float dep=max(0.,-bed); float calm=smoothstep(-900.,-300.,worldPosition.x); noise.xy*=mix(1.,.34,calm)*mix(.35,1.,smoothstep(0.,.7,dep));`).replace(`vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;`,`vec3 body=mix(vec3(.30,.36,.24),waterColor,smoothstep(.1,2.4,dep)); vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * body*uLight;`).replace(`vec3 outgoingLight = albedo;`,`float lap=dep+.05*sin(time*1.1+worldPosition.x*.7+worldPosition.z*.5)+noise.x*.05; float foam=(1.-smoothstep(.0,.075,lap))*.55;
      vec3 outgoingLight=mix(albedo,vec3(.85)*uLight,foam);`).replace(`gl_FragColor = vec4( outgoingLight, alpha );`,`gl_FragColor=vec4(outgoingLight,clamp(smoothstep(0.,1.3,dep)*.86+.1+reflectance+foam,0.,.985));`);let u=!0,d=null,f=c.onBeforeRender;d=l.uniforms.mirrorSampler.value.renderTarget;let p={skip:1},m=0;c.onBeforeRender=(e,t,n)=>{if(!u||m++%p.skip)return;let r=i(),a=r.map(e=>e.visible);r.forEach(e=>e.visible=!1),p.plain&&p.skip>1?p.plain(()=>f.call(c,e,t,n)):f.call(c,e,t,n),r.forEach((e,t)=>e.visible=a[t])},e.add(c);let h=[0,0,0],g=[];for(let e=0;e<96;e++){let t=e/96*Math.PI*2,n=4;for(;_3(l3.u+Math.cos(t)*n,l3.v+Math.sin(t)*n)<.35;)n+=.05;h.push(Math.cos(t)*n,0,Math.sin(t)*n),g.push(0,1+(e+1)%96,1+e)}let _=new ao;_.setAttribute(`position`,new K(h,3)),_.setAttribute(`uv`,new K(h.filter((e,t)=>t%3!=1).map(e=>e/3),2)),_.setIndex(g),_.computeVertexNormals();let v=Ty(n.water);v.needsUpdate=!0;let y=new os(_,new uf({color:1849904,roughness:.05,metalness:0,transparent:!0,opacity:.8,normalMap:v,normalScale:new H(.1,.1),clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6}));return y.position.set(Q.x+l3.u,t.pondY,Q.z+l3.v),y.receiveShadow=!0,e.add(y),Object.assign(p,{water:c,pond:y,setMirror(e){(u=e>0)&&d.setSize(e,e),l.uniforms.uMirror.value=+!!u},update(e,t){let n=l.uniforms;n.time.value=e,n.uSky.value.copy(t.scene.fog.color),n.sunDirection.value.copy(t.dir),n.sunColor.value.copy(t.light.color).multiplyScalar(Math.min(1.3,t.light.intensity*.45)),n.uLight.value=Math.max(.05,Math.min(1,.12+t.light.intensity*.3)*(1-t.night*.85)),v.offset.set(e*.008,e*.005)}})}(n,d,m,y,()=>[...k.grass,...k.small,...F.all.map(e=>e.m)]);ae.plain=k.plain;let I=new er(4,4,{type:_,samples:4,depthTexture:new ol(4,4)}),L=new Cv(t,I);L.addPass(new wv(n,r));let oe=new ay(n,r,4,4);oe.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:.7,scale:1.15,samples:16,screenSpaceRadius:!1}),oe.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),oe.blendIntensity=.85,oe.setGBuffer(I.depthTexture);{let e=oe.render.bind(oe);oe.render=(t,n,r,...i)=>{oe.gtaoMaterial.uniforms.tDepth.value=oe.pdMaterial.uniforms.tDepth.value=r.depthTexture,e(t,n,r,...i)}}L.addPass(oe);let se=new sy(new H(4,4),.09,.5,2.2);L.addPass(se);let ce=new ly,le=function(){let e=new bv({name:`Lens`,defines:{TAPS:30,SMOOTH:0},uniforms:{tDiffuse:{value:null},uBlur:{value:1},uSize:{value:new H(1,1)},uBand:{value:new H(.3,.52)},uT:{value:0},uGrain:{value:0},uFade:{value:1}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D tDiffuse; uniform float uBlur,uT,uGrain,uFade; uniform vec2 uSize,uBand;
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      float lu(vec3 c){ return dot(c,vec3(.3,.59,.11)); }
      // edges smoothed in the finished picture: on a phone far cheaper than drawing every edge several times
      vec3 even(vec2 u){ vec3 m=texture2D(tDiffuse,u).rgb; vec2 p=1./uSize; float a=lu(texture2D(tDiffuse,u+p*vec2(-.5,-.5)).rgb), b=lu(texture2D(tDiffuse,u+p*vec2(.5,-.5)).rgb), c=lu(texture2D(tDiffuse,u+p*vec2(-.5,.5)).rgb), d=lu(texture2D(tDiffuse,u+p*vec2(.5,.5)).rgb), k=lu(m), lo=min(k,min(min(a,b),min(c,d))), hi=max(k,max(max(a,b),max(c,d)));
        if(hi-lo<max(.03,hi*.1)) return m; vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d)); g=clamp(g/(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03,.008)),-6.,6.)*p;
        vec3 s=.5*(texture2D(tDiffuse,u-g/6.).rgb+texture2D(tDiffuse,u+g/6.).rgb), t=s*.5+.25*(texture2D(tDiffuse,u-g*.5).rgb+texture2D(tDiffuse,u+g*.5).rgb); float q=lu(t); return q<lo||q>hi?s:t; }
      void main(){ float e=smoothstep(uBand.x,uBand.y,abs(v.y-.5)); float R=e*uBlur*uSize.y*.0125; vec4 c=texture2D(tDiffuse,v);
        #if SMOOTH==1
        c.rgb=even(v);
        #endif
       
        if(R>.6){ vec3 s=c.rgb; float w=1.; float j=h(v*uSize)*6.283; for(int i=1;i<TAPS;i++){ float f=float(i); float r=sqrt(f/float(TAPS-1)); float a=f*2.39996+j; vec3 q=texture2D(tDiffuse,v+vec2(cos(a),sin(a))*r*R/uSize).rgb; float k=1.+2.*smoothstep(.75,1.,max(q.r,max(q.g,q.b))); s+=q*k; w+=k; } c.rgb=s/w; }
        vec2 d=(v-.5)*vec2(uSize.x/uSize.y,1.); float vg=1.-.2*smoothstep(.35,1.15,length(d)); float l=dot(c.rgb,vec3(.3,.59,.11));
        c.rgb=mix(c.rgb,c.rgb*mix(vec3(.965,.99,1.045),vec3(1.035,1.,.955),smoothstep(.15,.75,l)),.8); c.rgb=max(mix(vec3(l),c.rgb,1.13),0.); c.rgb=mix(c.rgb,c.rgb*c.rgb*(3.-2.*c.rgb),.34);
        c.rgb*=vg; c.rgb+=(h(v*uSize+fract(uT)*91.)-.5)*uGrain; gl_FragColor=vec4(c.rgb*uFade,1.); }`});return e.material.toneMapped=!1,e.tune=t=>{let n=e.material.defines;n.TAPS=t?9:30,n.SMOOTH=+!!t,e.material.needsUpdate=!0},e}();if(L.addPass(ce),L.addPass(le),_8){let e=await ie();n.add(e.crowd,e.flock),F=e.a,re=e.b}let ue=new Sb(r,e,te),R=ax.high,de=1,fe=0,pe=0,me=0,he=1,ge=-1,_e=0,ve=()=>{let e=innerWidth,n=innerHeight,i=Math.min(devicePixelRatio||1,R.ratio)*de;t.setPixelRatio(i),t.setSize(e,n,!1),L.setPixelRatio(i),L.setSize(e,n),le.uniforms.uSize.value.set(e*i,n*i),R.ao<1&&oe.setSize(e*i*R.ao,n*i*R.ao),r.aspect=e/n,r.updateProjectionMatrix(),ue.fov=e<n?74:62},ye=``,be=e=>{ye=``,se.enabled=!0,R=ax[e]||ax.high,de=1,pe=0,fe=me=0,he=R.every,ge=-1,h.setShadow(R.shadow,R.reach||60),h.stride=R.every?0:4,le.tune(!R.every),k.setAmount(R.grass,R.far,R.thin),k.lod=R.lod,ae.skip=R.skip,t.shadowMap.autoUpdate=R.every===1,t.shadowMap.needsUpdate=!0,oe.enabled=!!R.ao,ae.setMirror(R.mirror),F.setFur(R.fur),I.samples=R.msaa,L.renderTarget1.samples=L.renderTarget2.samples=R.msaa,L.renderTarget1.dispose(),L.renderTarget2.dispose(),ve()},xe=e=>{me=e;let t=ox[e];de=R===ax.light?Math.max(.8,t.scale):t.scale,k.setAmount(R.grass*t.grass,R.far*t.far,R.thin),k.lod=R.lod*t.lod,he=R.every*t.every,ae.skip=R.skip*t.skip,oe.enabled=!!R.ao&&t.ao,ht.step=e,ve()},Se=!_8,Ce=e=>{Se?pe=0:R===ax.ultra||document.hidden||++pe<6||(_e&&!--_e&&(ge=-1),(fe=e<25?Math.max(0,fe)+(e<14?2:1):e>41?Math.min(0,fe)-1:e>28.5?Math.min(0,fe)-.4:0)>2&&me<ox.length-1?(ge=me,_e=60,fe=0,pe=3,xe(Math.min(ox.length-1,me+(e<14?2:1)))):fe<-4&&me>0&&me-1!==ge&&(fe=0,pe=3,xe(me-1)))};addEventListener(`resize`,()=>{h8.has(`film`)||ve()});let we=12,Te=null,Ee=new s8(p8(`arc`),h.lat,e=>{Te=e}),et=e=>{h.set(J(e,0,24)%24),v.dir.value.copy(h.dir),v.color.value.copy(h.light.color).multiplyScalar(h.light.intensity*.32),T.night(h.night),F.setLight(h.night),D.night(h.night),E.night(h.night),t.toneMappingExposure=h.exposure;let n=Math.round(e*60)%1440;p8(`hour`).textContent=`${String(n/60|0).padStart(2,`0`)}:${String(n%60).padStart(2,`0`)}`,we=e,Ee.set(e,p8(`hour`).textContent)},tt={walk:m8?`Left thumb walks, right thumb looks around`:`W A S D to walk, drag to look around`,drone:m8?`Left thumb climbs and turns, right thumb flies`:`W A S D to fly, Space and Shift for height, drag to look`},nt,rt=(e,t=5200)=>{p8(`hint`).textContent=e,p8(`hint`).classList.add(`on`),clearTimeout(nt),nt=setTimeout(()=>p8(`hint`).classList.remove(`on`),t)},it=0;ue.onMove=()=>{it++||setTimeout(()=>p8(`hint`).classList.remove(`on`),1200)};let at=e=>{ue.set(e);for(let t of[`walk`,`drone`])p8(t).setAttribute(`aria-pressed`,t===e);it=0,p8(`clock`).hidden&&rt(tt[e])},z=(e,t,n)=>{p8(e).hidden=!n,p8(t).setAttribute(`aria-expanded`,n)};p8(`walk`).onclick=()=>at(`walk`),p8(`drone`).onclick=()=>at(`drone`),p8(`time`).onclick=()=>{p8(`hint`).classList.remove(`on`),z(`clock`,`time`,p8(`clock`).hidden)},p8(`open`).onclick=()=>z(`settings`,`open`,p8(`settings`).hidden),e.addEventListener(`pointerdown`,()=>{z(`settings`,`open`,!1),z(`clock`,`time`,!1)}),p8(`speed`).value=ue.speed=+g8.get(`speed`,1),p8(`speed`).oninput=e=>{ue.speed=+e.target.value,g8.set(`speed`,ue.speed)};let ot=e=>{le.uniforms.uBlur.value=+!!e,p8(`showblur`).checked=e};ot(g8.get(`blur`,m8?`0`:`1`)===`1`),p8(`showblur`).onchange=e=>{ot(e.target.checked),g8.set(`blur`,e.target.checked?`1`:`0`)};let st=e=>{p8(`map`).hidden=!e,p8(`showmap`).checked=e};st(g8.get(`map`,`1`)===`1`),p8(`showmap`).onchange=e=>{st(e.target.checked),g8.set(`map`,e.target.checked?`1`:`0`)};let ct=h8.get(`detail`)||g8.get(`detail`,m8?`light`:`high`);be(ct),(document.querySelector(`[name=detail][value=${ct}]`)||{}).checked=!0,p8(`detail`).onchange=e=>{g8.set(`detail`,e.target.value),be(e.target.value)},p8(`keys`).innerHTML=(m8?[[`Walk`,`Left thumb moves, right thumb looks`],[`Drone`,`Left: height and turn. Right: fly`]]:[[`W A S D`,`Move`],[`Drag`,`Look; click to hold the pointer`],[`Shift`,`Walk faster, or sink the drone`],[`Space`,`Climb`],[`Q E`,`Turn`],[`1 2 3`,`Walk, drone, time`],[`M`,`Open the map`],[`H`,`Hide everything, for filming`]]).map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``),addEventListener(`keydown`,e=>{e.metaKey||e.ctrlKey||e.altKey||(e.key===`1`&&at(`walk`),e.key===`2`&&at(`drone`),e.key===`3`&&p8(`time`).click(),e.key===`h`&&document.body.classList.toggle(`film`),e.key===`Escape`&&(z(`settings`,`open`,!1),z(`clock`,`time`,!1)))}),et(+(h8.get(`t`)??16.9)),ue.place(Q.x-26.5,Q.z+18.6,-.98,0);let B=new a8(p8(`map`),d,l),lt=new o8(p8(`atlas`),B,d,l,ue);p8(`map`).onclick=()=>lt.show(!0),addEventListener(`keydown`,e=>{e.key!==`m`||lt.open||e.metaKey||e.ctrlKey||lt.show(!0)});let dt=new U,ft=performance.now(),pt=0,mt=0,ht={fps:0,n:0,t:ft},gt=(e,n,i=!0)=>{let a=n??J((e-ft)/1e3,0,.05);if(ft=e,pt+=a,Te!==null){let e=Te-we;Math.abs(e)<.01?(et(Te),Te=null):et(we+e*(1-Math.exp(-a*11)))}if(lt.open&&ue.keys.clear(),ue.update(a),E.update(pt,r,t.getPixelRatio()),le.uniforms.uT.value=pt,k.update(pt,r.position,r.getWorldDirection(dt).setY(0)),F.update(pt,a,r.position),vt?.update(pt,a),re.update(pt,a,r.position,h.night),h.update(pt,r,{x:ue.pos.x-Math.sin(ue.yaw)*22,y:Math.min(ue.pos.y,12),z:ue.pos.z-Math.cos(ue.yaw)*22}),ae.update(pt,h),b.fire.color.setHSL(.06+Math.sin(pt*7)*.006,1,.5+Math.sin(pt*11)*.05+Math.sin(pt*23)*.03),i){if(!t.shadowMap.autoUpdate){if(he)t.shadowMap.needsUpdate=mt++%he===0;else{let e=h.light.target.position,n=h.dir,r=`${e.x},${e.z},${n.x.toFixed(3)},${n.y.toFixed(3)},${Se&&mt++>>5}`;r!==ye&&(ye=r,t.shadowMap.needsUpdate=!0),se.enabled=h.night>.02}}t.info.reset(),L.render(a),lt.open?lt.draw(e,Math.min(a,.05),F):p8(`map`).hidden||B.draw(e,ue,F),ht.n++,e-ht.t>1e3&&(ht.fps=ht.n*1e3/(e-ht.t),ht.n=0,ht.t=e,Ce(ht.fps))}},_t={hint:rt,solids:x,floors:S,trunks:w,sun:v,refresh:()=>ye=``,get ready(){return!Se},walk:A,tx:m,ter:y,mats:b,atlas:lt,hud:B,garden:D,sun:v,lights:E,lens:le,comp:L,passes:{ao:oe,bloom:se,out:ce},target:I,setTimeSoon:e=>Te=e,rig:ue,land:d,heaven:h,get extras(){return vt},get animals(){return F},get birds(){return re},plants:k,renderer:t,scene:n,cam:r,stats:ht,setTime:et,detail:be,relax:xe,tick:gt,water:ae,house:T,HOUSE:Q,world:te,look:(e,t,n,i,a,o)=>{ue.update=()=>{r.position.set(e,t,n),r.lookAt(i,a,o)},ue.pos.set(e,t,n)}};(h8.has(`debug`)||h8.has(`film`)||h8.has(`world`))&&(window.island=_t);let vt=null,yt=null,bt=[`court`,`tasks`,`friends`],xt=e=>p8(`x-`+e).checked,V=async e=>{if((vt||bt.some(xt))&&!Se){yt??=((e,t,n)=>f8(e,t,n).then(e=>e?.()))(()=>import(`./extras-Dx4dqQwa.js`).then(e=>()=>e.buildExtras(_t,g8,T8)),[],import.meta.url);try{vt=await yt,await vt.set(Object.fromEntries(bt.map(e=>[e,xt(e)])),e)}catch(e){console.error(e),yt=null,rt(`The extras could not load. Check the connection and try again.`)}}};if(!_8)for(let e of bt)p8(`x-`+e).checked=g8.get(`x.`+e,`0`)===`1`,p8(`x-`+e).onchange=t=>{e===`tasks`&&t.target.checked&&(p8(`x-court`).checked=!0),e===`court`&&!t.target.checked&&(p8(`x-tasks`).checked=!1);for(let e of bt)g8.set(`x.`+e,xt(e)?`1`:`0`);t.target.checked&&rt(Se?`This arrives as soon as the island has loaded`:`Arriving…`,9e3),V(!0)};if(_8&&(p8(`veil`).hidden=!0),h8.has(`world`)){let{bakeWorld:e}=await f8(async()=>{let{bakeWorld:e}=await import(`./bake-CKML2ZVl.js`);return{bakeWorld:e}},[],import.meta.url);await e(_t),document.title=`world baked`;return}if(h8.has(`film`)){p8(`veil`).hidden=!0,p8(`more`).hidden=!0,document.body.classList.add(`film`);let{shoot:e}=await f8(async()=>{let{shoot:e}=await import(`./film-DfshTovA.js`);return{shoot:e}},[],import.meta.url);return e(_t,h8)}let St=async e=>{t.setRenderTarget(I);let i=t.compileAsync(e,r,n);t.setRenderTarget(null),await i},Ct=e=>Math.hypot(e.ball[0]-r.position.x,e.ball[2]-r.position.z)-e.ball[3],wt=[],Tt=(e,t=1/0)=>{let n=performance.now();for(let e of wt.splice(0))e.frustumCulled=!0;tx.sorted!==tx.n&&(tx.q.sort((e,t)=>Ct(t)-Ct(e)),tx.sorted=tx.n);let i=0;for(;tx.q.length&&Ct(tx.q.at(-1))<t&&(!i||performance.now()-n<e);){let e=k.add(tx.q.pop(),r.position);e.visible&&t===1/0&&(e.frustumCulled=!1,wt.push(e)),i++}return i};ue.update(.001),r.updateMatrixWorld();{let e=new ao().setAttribute(`position`,new K(new Float32Array(9),3));for(let[t,r]of Object.entries(k.mats)){let i=new ic(e,r,1);i.name=`early `+t,n.add(i),wt.push(i)}let t=St(n);for(let e of wt.splice(0))n.remove(e);await t}for(x8(`look`,.6);tx.stage===``&&!tx.fail;)x8(`plants`,Math.min(.9,tx.n/260)),await new Promise(e=>setTimeout(e,30));for(tx.fail&&console.warn(`plants did not come:`,tx.fail);Tt(20,48);)await w8();x8(`plants`),gt(performance.now(),.016);{let e=t.getContext();e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4))}x8(`look`),addEventListener(`pagehide`,()=>{for(let e of nx)e.terminate();t.setAnimationLoop(null),t.forceContextLoss(),n.clear()}),addEventListener(`pageshow`,e=>e.persisted&&location.reload()),p8(`pct`).textContent=`100%`,ht.n=0,ht.t=ft=performance.now(),performance.mark(`load first view`),p8(`veil`).classList.add(`off`),setTimeout(()=>p8(`veil`).hidden=!0,900),rt(tt.walk,7e3),C8=6,S8=performance.now();let Et=0,en=0,tn=0,nn=()=>new Promise(e=>requestAnimationFrame(e)),rn=async(e,t,r)=>{let i=[...e.children],a=i.length;for(let e=0;e<a;){let o=i.slice(e,e+=e<4?1:4);for(let e of o)await St(e);await nn();for(let e of o)e.userData.cull=e.frustumCulled,e.frustumCulled=!1,n.add(e);await nn();for(let e of o)e.frustumCulled=e.userData.cull;Et=t+r*Math.min(e,a)/a}};ie().then(async({a:e,b:t,crowd:n,flock:i})=>{e.setLight(h.night),e.update(pt,.016,r.position),t.update(pt,.016,r.position,h.night),F=e,re=t;let a=e=>e.position.distanceToSquared(r.position);n.children.sort((e,t)=>a(e)-a(t)),Et=.3,await rn(n,.3,.5),await rn(i,.8,.2),Et=1}).catch(e=>{console.error(e),Et=1}),t.setAnimationLoop(e=>{if(Se){if(ex.length)Ey(ex.shift()),tn++;else if(!Tt(3))for(let[e,t]of tx.finer.splice(0,2))k.refine(e,t);en=Math.max(en,tx.stage===`all`?tx.n:700);let e=tn/E8.length*.3+(tx.n-tx.q.length)/en*.4+Et*.3;if(p8(`more`).textContent=`Loading the rest ${Math.min(99,Math.round(e*100))}%`,(tx.stage===`all`||tx.fail)&&!tx.q.length&&!tx.finer.length&&tn===E8.length&&Et===1&&!wt.length){Se=!1;for(let e of nx)e.terminate();p8(`more`).hidden=!0,performance.mark(`load everything`),V()}}gt(e)})})().catch(e=>{console.error(e),p8(`veil`).hidden=!1,p8(`veil`).classList.remove(`off`),p8(`veil`).className=`sad`,p8(`veil`).innerHTML=`<h1>The island could not load</h1><p>Check that this browser allows WebGL, then reload the page.</p>`});export{lf as $,ll as A,ys as B,Z as C,uy as D,fy as E,wl as F,ri as G,K as H,dl as I,ic as J,_ as K,G as L,Cp as M,al as N,X as O,r as P,xo as Q,pl as R,t2 as S,Y as T,g as U,fr as V,e as W,W as X,vd as Y,os as Z,_2 as _,U as _t,b6 as a,cf as at,i2 as b,m6 as c,fi as ct,i3 as d,xd as dt,ni as et,p3 as f,Sd as ft,v2 as g,H as gt,y2 as h,Td as ht,x6 as i,T as it,ao as j,yv as k,u6 as l,sf as lt,_3 as m,wd as mt,n8 as n,ou as nt,g6 as o,bd as ot,l3 as p,Cd as pt,_d as q,nb as r,sn as rt,h6 as s,ut as st,f8 as t,yd as tt,Q as u,du as ut,u2 as v,er as vt,J as w,a2 as x,c2 as y,fl as z};