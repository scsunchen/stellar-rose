/* Generated from kernel/src + kernel/shaders. Do not edit directly. */
;(window.__mcUnits=window.__mcUnits||{})["rose-stage"]=function(){
(()=>{
var ph=Object.defineProperty,fh=(e,t,i)=>t in e?ph(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i,An=(e,t,i)=>fh(e,typeof t!="symbol"?t+"":t,i);/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/var mh=0,Mo=1,gh=2,Ea=1,vh=2,Gr=3,tr=0,Ht=1,Yt=2,pr=0,Hr=1,Ti=2,yo=3,Eo=4,_h=5,fr=100,xh=101,Sh=102,Mh=103,yh=104,Eh=200,bh=201,Th=202,wh=203,bo=204,To=205,Ah=206,Rh=207,Ch=208,Ph=209,Nh=210,Lh=211,Dh=212,Ih=213,Uh=214,Rn=0,Cn=1,Pn=2,Vr=3,Nn=4,Ln=5,Dn=6,In=7,wo=0,Oh=1,Fh=2,wi=0,Ao=1,Ro=2,Co=3,Po=4,No=5,Lo=6,Do=7,Io=300,mr=301,Wr=302,Un=303,On=304,gr=1e3,Ai=1001,Fn=1002,St=1003,Bh=1004,ba=1005,wt=1006,Bn=1007,hi=1008,Kt=1009,Uo=1010,Oo=1011,Xr=1012,zn=1013,ui=1014,di=1015,pi=1016,kn=1017,Gn=1018,vr=1020,Fo=35902,Bo=35899,zo=1021,ko=1022,fi=1023,zi=1026,ki=1027,Hn=1028,Vn=1029,Ri=1030,Wn=1031,Xn=1033,Ta=33776,wa=33777,Aa=33778,Ra=33779,jn=35840,qn=35841,Yn=35842,Kn=35843,Zn=36196,Jn=37492,$n=37496,Qn=37488,es=37489,Ca=37490,ts=37491,is=37808,rs=37809,as=37810,ns=37811,ss=37812,os=37813,ls=37814,cs=37815,hs=37816,us=37817,ds=37818,ps=37819,fs=37820,ms=37821,gs=36492,vs=36494,_s=36495,xs=36283,Ss=36284,Pa=36285,Ms=36286,Na=2300,ys=2301,Es=2302,Go=2303,Ho=2400,Vo=2401,Wo=2402,zh=3200,Xo=0,kh=1,Gi="",Zt="srgb",La="srgb-linear",Da="linear",Ze="srgb",bs=7680,Gh=519,Hh=512,Vh=513,Wh=514,jo=515,Xh=516,jh=517,qo=518,Yo=519,qh=35044,Ko="300 es",ti=2e3,Ia=2001;function Yh(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Kh(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ua(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Zh(){let e=Ua("canvas");return e.style.display="block",e}var Zo={},_r=null;function Jo(...e){let t="THREE."+e.shift();_r?_r("log",t,...e):console.log(t,...e)}function $o(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ce(...e){e=$o(e);let t="THREE."+e.shift();if(_r)_r("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Le(...e){e=$o(e);let t="THREE."+e.shift();if(_r)_r("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Oa(...e){let t=e.join(" ");t in Zo||(Zo[t]=!0,Ce(...e))}function Jh(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var $h={[Rn]:Rn,[Pn]:Dn,[Nn]:Nn,[Vr]:Ln,[Cn]:Cn,[Dn]:Pn,[In]:In,[Ln]:Vr},ir=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qo=1234567,jr=Math.PI/180,qr=180/Math.PI;function xr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Dt[e&255]+Dt[e>>8&255]+Dt[e>>16&255]+Dt[e>>24&255]+"-"+Dt[t&255]+Dt[t>>8&255]+"-"+Dt[t>>16&15|64]+Dt[t>>24&255]+"-"+Dt[i&63|128]+Dt[i>>8&255]+"-"+Dt[i>>16&255]+Dt[i>>24&255]+Dt[r&255]+Dt[r>>8&255]+Dt[r>>16&255]+Dt[r>>24&255]).toLowerCase()}function ze(e,t,i){return Math.max(t,Math.min(i,e))}function Ts(e,t){return(e%t+t)%t}function Qh(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function eu(e,t,i){return e!==t?(i-e)/(t-e):0}function Yr(e,t,i){return(1-i)*e+i*t}function tu(e,t,i,r){return Yr(e,t,1-Math.exp(-i*r))}function iu(e,t=1){return t-Math.abs(Ts(e,t*2)-t)}function ru(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function au(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function nu(e,t){return e+Math.floor(Math.random()*(t-e+1))}function su(e,t){return e+Math.random()*(t-e)}function ou(e){return e*(.5-Math.random())}function lu(e){e!==void 0&&(Qo=e);let t=Qo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cu(e){return e*jr}function hu(e){return e*qr}function uu(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function du(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function el(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function pu(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),c=n((t+r)/2),h=s((t+r)/2),d=n((t-r)/2),u=s((t-r)/2),p=n((r-t)/2),m=s((r-t)/2);switch(a){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*m,l*p,o*c);break;case"YXY":e.set(l*p,o*h,l*m,o*c);break;case"ZYZ":e.set(l*m,l*p,o*h,o*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ws(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tl(e,t){if(t.constructor===Float32Array)return e;let i=ws(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function il(e,t){if(t.constructor===Float32Array)return e;let i=ws(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Mt={DEG2RAD:jr,RAD2DEG:qr,generateUUID:xr,clamp:ze,euclideanModulo:Ts,mapLinear:Qh,inverseLerp:eu,lerp:Yr,damp:tu,pingpong:iu,smoothstep:ru,smootherstep:au,randInt:nu,randFloat:su,randFloatSpread:ou,seededRandom:lu,degToRad:cu,radToDeg:hu,isPowerOfTwo:uu,ceilPowerOfTwo:du,floorPowerOfTwo:el,setQuaternionFromProperEuler:pu,normalize:il,denormalize:tl},rl=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=ze(this.x,t.x,i.x),this.y=ze(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=ze(this.x,t,i),this.y=ze(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(ze(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(ze(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rl.prototype.isVector2=!0;var Ae=rl,Hi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],d=a[n+0],u=a[n+1],p=a[n+2],m=a[n+3];if(h!==m||o!==d||l!==u||c!==p){let _=o*d+l*u+c*p+h*m;_<0&&(d=-d,u=-u,p=-p,m=-m,_=-_);let g=1-s;if(_<.9995){let f=Math.acos(_),E=Math.sin(f);g=Math.sin(g*f)/E,s=Math.sin(s*f)/E,o=o*g+d*s,l=l*g+u*s,c=c*g+p*s,h=h*g+m*s}else{o=o*g+d*s,l=l*g+u*s,c=c*g+p*s,h=h*g+m*s;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=a[n],d=a[n+1],u=a[n+2],p=a[n+3];return e[t]=s*p+c*h+o*u-l*d,e[t+1]=o*p+c*d+l*h-s*u,e[t+2]=l*p+c*u+s*d-o*h,e[t+3]=c*p-s*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(a/2),d=o(i/2),u=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"YXZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"ZXY":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"ZYX":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"YZX":this._x=d*c*h+l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h-d*u*p;break;case"XZY":this._x=d*c*h-l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h+d*u*p;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=i+s+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-o)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>s&&i>h){let u=2*Math.sqrt(1+i-s-h);this._w=(c-o)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(s>h){let u=2*Math.sqrt(1+s-i-h);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-i-s);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},al=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(nl.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(nl.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*a-o*r),h=2*(o*i-n*a),d=2*(n*r-s*i);return this.x=i+l*c+s*d-o*h,this.y=r+l*h+o*c-n*d,this.z=a+l*d+n*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=ze(this.x,t.x,i.x),this.y=ze(this.y,t.y,i.y),this.z=ze(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=ze(this.x,t,i),this.y=ze(this.y,t,i),this.z=ze(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(ze(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return As.copy(this).projectOnVector(t),this.sub(As)}reflect(t){return this.sub(As.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(ze(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};al.prototype.isVector3=!0;var F=al,As=new F,nl=new Hi,sl=class{constructor(t,i,r,a,n,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c)}set(t,i,r,a,n,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=i,h[4]=n,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],d=r[7],u=r[2],p=r[5],m=r[8],_=a[0],g=a[3],f=a[6],E=a[1],b=a[4],y=a[7],T=a[2],A=a[5],v=a[8];return n[0]=s*_+o*E+l*T,n[3]=s*g+o*b+l*A,n[6]=s*f+o*y+l*v,n[1]=c*_+h*E+d*T,n[4]=c*g+h*b+d*A,n[7]=c*f+h*y+d*v,n[2]=u*_+p*E+m*T,n[5]=u*g+p*b+m*A,n[8]=u*f+p*y+m*v,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return i*s*h-i*o*c-r*n*h+r*o*l+a*n*c-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,u=o*l-h*n,p=c*n-s*l,m=i*d+r*u+a*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(a*c-h*r)*_,t[2]=(o*r-a*s)*_,t[3]=u*_,t[4]=(h*i-a*l)*_,t[5]=(a*n-o*i)*_,t[6]=p*_,t[7]=(r*l-c*i)*_,t[8]=(s*i-r*n)*_,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),c=Math.sin(n);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-a*c,a*l,-a*(-c*s+l*o)+o+i,0,0,1),this}scale(t,i){return Oa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rs.makeScale(t,i)),this}rotate(t){return Oa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rs.makeRotation(-t)),this}translate(t,i){return Oa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rs.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sl.prototype.isMatrix3=!0;var Ue=sl,Rs=new Ue,ol=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fu(){let e={enabled:!0,workingColorSpace:La,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Ze&&(a.r=Ci(a.r),a.g=Ci(a.g),a.b=Ci(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ze&&(a.r=Sr(a.r),a.g=Sr(a.g),a.b=Sr(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Gi?Da:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[La]:{primaries:t,whitePoint:r,transfer:Da,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:t,whitePoint:r,transfer:Ze,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),e}var He=fu();function Ci(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Sr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Mr,mu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Mr===void 0&&(Mr=Ua("canvas")),Mr.width=e.width,Mr.height=e.height;let r=Mr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ua("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Ci(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gu=0,Cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Ps(r[n].image)):a.push(Ps(r[n]))}else a=Ps(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Ps(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?mu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var vu=0,Ns=new F,Jt=class Tn extends ir{constructor(t=Tn.DEFAULT_IMAGE,i=Tn.DEFAULT_MAPPING,r=Ai,a=Ai,n=wt,s=hi,o=fi,l=Kt,c=Tn.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=xr(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ns).x}get height(){return this.source.getSize(Ns).y}get depth(){return this.source.getSize(Ns).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Ce(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Ce(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Io)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gr:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Fn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gr:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Fn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null,Jt.DEFAULT_MAPPING=Io,Jt.DEFAULT_ANISOTROPY=1;var cl=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],d=s[5],u=s[9],p=s[2],m=s[6],_=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(u-m)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(u+m)<.1&&Math.abs(o+d+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,E=(d+1)/2,b=(_+1)/2,y=(l+h)/4,T=(c+p)/4,A=(u+m)/4;return f>E&&f>b?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=y/r,n=T/r):E>b?E<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(E),r=y/a,n=A/a):b<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(b),r=T/n,a=A/n),this.set(r,a,n,i),this}let g=Math.sqrt((m-u)*(m-u)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(g)<.001&&(g=1),this.x=(m-u)/g,this.y=(c-p)/g,this.z=(h-l)/g,this.w=Math.acos((o+d+_-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=ze(this.x,t.x,i.x),this.y=ze(this.y,t.y,i.y),this.z=ze(this.z,t.z,i.z),this.w=ze(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=ze(this.x,t,i),this.y=ze(this.y,t,i),this.z=ze(this.z,t,i),this.w=ze(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(ze(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cl.prototype.isVector4=!0;var ut=cl,_u=class extends ir{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Jt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends _u{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},hl=class extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=St,this.minFilter=St,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},xu=class extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=St,this.minFilter=St,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ul=class nh{constructor(t,i,r,a,n,s,o,l,c,h,d,u,p,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c,h,d,u,p,m,_,g)}set(t,i,r,a,n,s,o,l,c,h,d,u,p,m,_,g){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=m,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nh().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/yr.setFromMatrixColumn(t,0).length(),n=1/yr.setFromMatrixColumn(t,1).length(),s=1/yr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=s*h,p=s*d,m=o*h,_=o*d;i[0]=l*h,i[4]=-l*d,i[8]=c,i[1]=p+m*c,i[5]=u-_*c,i[9]=-o*l,i[2]=_-u*c,i[6]=m+p*c,i[10]=s*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,m=c*h,_=c*d;i[0]=u+_*o,i[4]=m*o-p,i[8]=s*c,i[1]=s*d,i[5]=s*h,i[9]=-o,i[2]=p*o-m,i[6]=_+u*o,i[10]=s*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,m=c*h,_=c*d;i[0]=u-_*o,i[4]=-s*d,i[8]=m+p*o,i[1]=p+m*o,i[5]=s*h,i[9]=_-u*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let u=s*h,p=s*d,m=o*h,_=o*d;i[0]=l*h,i[4]=m*c-p,i[8]=u*c+_,i[1]=l*d,i[5]=_*c+u,i[9]=p*c-m,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let u=s*l,p=s*c,m=o*l,_=o*c;i[0]=l*h,i[4]=_-u*d,i[8]=m*d+p,i[1]=d,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=p*d+m,i[10]=u-_*d}else if(t.order==="XZY"){let u=s*l,p=s*c,m=o*l,_=o*c;i[0]=l*h,i[4]=-d,i[8]=c*h,i[1]=u*d+_,i[5]=s*h,i[9]=p*d-m,i[2]=m*d-p,i[6]=o*h,i[10]=_*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Su,t,Mu)}lookAt(t,i,r){let a=this.elements;return jt.subVectors(t,i),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Vi.crossVectors(r,jt),Vi.lengthSq()===0&&(Math.abs(r.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Vi.crossVectors(r,jt)),Vi.normalize(),Fa.crossVectors(jt,Vi),a[0]=Vi.x,a[4]=Fa.x,a[8]=jt.x,a[1]=Vi.y,a[5]=Fa.y,a[9]=jt.y,a[2]=Vi.z,a[6]=Fa.z,a[10]=jt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],d=r[5],u=r[9],p=r[13],m=r[2],_=r[6],g=r[10],f=r[14],E=r[3],b=r[7],y=r[11],T=r[15],A=a[0],v=a[4],M=a[8],C=a[12],B=a[1],L=a[5],z=a[9],j=a[13],P=a[2],R=a[6],W=a[10],I=a[14],J=a[3],k=a[7],X=a[11],$=a[15];return n[0]=s*A+o*B+l*P+c*J,n[4]=s*v+o*L+l*R+c*k,n[8]=s*M+o*z+l*W+c*X,n[12]=s*C+o*j+l*I+c*$,n[1]=h*A+d*B+u*P+p*J,n[5]=h*v+d*L+u*R+p*k,n[9]=h*M+d*z+u*W+p*X,n[13]=h*C+d*j+u*I+p*$,n[2]=m*A+_*B+g*P+f*J,n[6]=m*v+_*L+g*R+f*k,n[10]=m*M+_*z+g*W+f*X,n[14]=m*C+_*j+g*I+f*$,n[3]=E*A+b*B+y*P+T*J,n[7]=E*v+b*L+y*R+T*k,n[11]=E*M+b*z+y*W+T*X,n[15]=E*C+b*j+y*I+T*$,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],m=t[3],_=t[7],g=t[11],f=t[15],E=l*p-c*u,b=o*p-c*d,y=o*u-l*d,T=s*p-c*h,A=s*u-l*h,v=s*d-o*h;return i*(_*E-g*b+f*y)-r*(m*E-g*T+f*A)+a*(m*b-_*T+f*v)-n*(m*y-_*A+g*v)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return i*(s*h-o*c)-r*(n*h-o*l)+a*(n*c-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],m=t[12],_=t[13],g=t[14],f=t[15],E=i*o-r*s,b=i*l-a*s,y=i*c-n*s,T=r*l-a*o,A=r*c-n*o,v=a*c-n*l,M=h*_-d*m,C=h*g-u*m,B=h*f-p*m,L=d*g-u*_,z=d*f-p*_,j=u*f-p*g,P=E*j-b*z+y*L+T*B-A*C+v*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/P;return t[0]=(o*j-l*z+c*L)*R,t[1]=(a*z-r*j-n*L)*R,t[2]=(_*v-g*A+f*T)*R,t[3]=(u*A-d*v-p*T)*R,t[4]=(l*B-s*j-c*C)*R,t[5]=(i*j-a*B+n*C)*R,t[6]=(g*y-m*v-f*b)*R,t[7]=(h*v-u*y+p*b)*R,t[8]=(s*z-o*B+c*M)*R,t[9]=(r*B-i*z-n*M)*R,t[10]=(m*A-_*y+f*E)*R,t[11]=(d*y-h*A-p*E)*R,t[12]=(o*C-s*L-l*M)*R,t[13]=(i*L-r*C+a*M)*R,t[14]=(_*b-m*T-g*E)*R,t[15]=(h*T-d*b+u*E)*R,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,c=n*s,h=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+r,h*l-a*s,0,c*l-a*o,h*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,h=s+s,d=o+o,u=n*c,p=n*h,m=n*d,_=s*h,g=s*d,f=o*d,E=l*c,b=l*h,y=l*d,T=r.x,A=r.y,v=r.z;return a[0]=(1-(_+f))*T,a[1]=(p+y)*T,a[2]=(m-b)*T,a[3]=0,a[4]=(p-y)*A,a[5]=(1-(u+f))*A,a[6]=(g+E)*A,a[7]=0,a[8]=(m+b)*v,a[9]=(g-E)*v,a[10]=(1-(u+_))*v,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=yr.set(a[0],a[1],a[2]).length(),o=yr.set(a[4],a[5],a[6]).length(),l=yr.set(a[8],a[9],a[10]).length();n<0&&(s=-s),ii.copy(this);let c=1/s,h=1/o,d=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,i.setFromRotationMatrix(ii),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=ti,l=!1){let c=this.elements,h=2*n/(i-t),d=2*n/(r-a),u=(i+t)/(i-t),p=(r+a)/(r-a),m,_;if(l)m=n/(s-n),_=s*n/(s-n);else if(o===ti)m=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===Ia)m=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=ti,l=!1){let c=this.elements,h=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),p=-(r+a)/(r-a),m,_;if(l)m=1/(s-n),_=s/(s-n);else if(o===ti)m=-2/(s-n),_=-(s+n)/(s-n);else if(o===Ia)m=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};ul.prototype.isMatrix4=!0;var dt=ul,yr=new F,ii=new dt,Su=new F(0,0,0),Mu=new F(1,1,1),Vi=new F,Fa=new F,jt=new F,dl=new dt,pl=new Hi,Kr=class sh{constructor(t=0,i=0,r=0,a=sh.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dl,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return pl.setFromEuler(this),this.setFromQuaternion(pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kr.DEFAULT_ORDER="XYZ";var fl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yu=0,ml=new F,Er=new Hi,Pi=new dt,Ba=new F,Zr=new F,Eu=new F,bu=new Hi,gl=new F(1,0,0),vl=new F(0,1,0),_l=new F(0,0,1),xl={type:"added"},Tu={type:"removed"},br={type:"childadded",child:null},Ls={type:"childremoved",child:null},mi=class wn extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();let t=new F,i=new Kr,r=new Hi,a=new F(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ue}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Er.setFromAxisAngle(t,i),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,i){return Er.setFromAxisAngle(t,i),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(gl,t)}rotateY(t){return this.rotateOnAxis(vl,t)}rotateZ(t){return this.rotateOnAxis(_l,t)}translateOnAxis(t,i){return ml.copy(t).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(gl,t)}translateY(t){return this.translateOnAxis(vl,t)}translateZ(t){return this.translateOnAxis(_l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Ba.copy(t):Ba.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Zr,Ba,this.up):Pi.lookAt(Ba,Zr,this.up),this.quaternion.setFromRotationMatrix(Pi),a&&(Pi.extractRotation(a.matrixWorld),Er.setFromRotationMatrix(Pi),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xl),br.child=t,this.dispatchEvent(br),br.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Tu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xl),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Eu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),u=s(t.skeletons),p=s(t.animations),m=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),p.length>0&&(r.animations=p),m.length>0&&(r.nodes=m)}return r.object=a,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mi.DEFAULT_UP=new F(0,1,0),mi.DEFAULT_MATRIX_AUTO_UPDATE=!0,mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wi=class extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},wu={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let m of e.hand.values()){let _=t.getJointPose(m,i),g=this._getHandJoint(l,m);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(wu)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},za={h:0,s:0,l:0};function Is(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=He.workingColorSpace){return this.r=e,this.g=t,this.b=i,He.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=He.workingColorSpace){if(e=Ts(e,1),t=ze(t,0,1),i=ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Is(n,a,e+1/3),this.g=Is(n,a,e),this.b=Is(n,a,e-1/3)}return He.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function i(a){a!==void 0&&parseFloat(a)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=Sl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return He.workingToColorSpace(It.copy(this),e),Math.round(ze(It.r*255,0,255))*65536+Math.round(ze(It.g*255,0,255))*256+Math.round(ze(It.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(It.copy(this),t);let i=It.r,r=It.g,a=It.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=c<=.5?h/(n+s):h/(2-n-s),n){case i:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-i)/h+2;break;case a:o=(i-r)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Zt){He.workingToColorSpace(It.copy(this),e);let t=It.r,i=It.g,r=It.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(za);let i=Yr(Xi.h,za.h,t),r=Yr(Xi.s,za.s,t),a=Yr(Xi.l,za.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new Ye;Ye.NAMES=Sl;var Au=class extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kr,this.environmentIntensity=1,this.environmentRotation=new Kr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new F,Ni=new F,Us=new F,Li=new F,Tr=new F,wr=new F,Ml=new F,Os=new F,Fs=new F,Bs=new F,zs=new ut,ks=new ut,Gs=new ut,Jr=class zr{constructor(t=new F,i=new F,r=new F){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),ri.subVectors(t,i),a.cross(ri);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){ri.subVectors(a,i),Ni.subVectors(r,i),Us.subVectors(t,i);let s=ri.dot(ri),o=ri.dot(Ni),l=ri.dot(Us),c=Ni.dot(Ni),h=Ni.dot(Us),d=s*c-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,m=(s*h-o*l)*u;return n.set(1-p-m,m,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Li.x),l.addScaledVector(s,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return zs.setScalar(0),ks.setScalar(0),Gs.setScalar(0),zs.fromBufferAttribute(t,i),ks.fromBufferAttribute(t,r),Gs.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(zs,n.x),s.addScaledVector(ks,n.y),s.addScaledVector(Gs,n.z),s}static isFrontFacing(t,i,r,a){return ri.subVectors(r,i),Ni.subVectors(t,i),ri.cross(Ni).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ri.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return zr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return zr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return zr.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return zr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return zr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Tr.subVectors(a,r),wr.subVectors(n,r),Os.subVectors(t,r);let l=Tr.dot(Os),c=wr.dot(Os);if(l<=0&&c<=0)return i.copy(r);Fs.subVectors(t,a);let h=Tr.dot(Fs),d=wr.dot(Fs);if(h>=0&&d<=h)return i.copy(a);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),i.copy(r).addScaledVector(Tr,s);Bs.subVectors(t,n);let p=Tr.dot(Bs),m=wr.dot(Bs);if(m>=0&&p<=m)return i.copy(n);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),i.copy(r).addScaledVector(wr,o);let g=h*m-p*d;if(g<=0&&d-h>=0&&p-m>=0)return Ml.subVectors(n,a),o=(d-h)/(d-h+(p-m)),i.copy(a).addScaledVector(Ml,o);let f=1/(g+_+u);return s=_*f,o=u*f,i.copy(r).addScaledVector(Tr,s).addScaledVector(wr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$r=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,ai):ai.fromBufferAttribute(a,n),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ka.copy(i.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),Ga.subVectors(this.max,Qr),Ar.subVectors(e.a,Qr),Rr.subVectors(e.b,Qr),Cr.subVectors(e.c,Qr),ji.subVectors(Rr,Ar),qi.subVectors(Cr,Rr),rr.subVectors(Ar,Cr);let t=[0,-ji.z,ji.y,0,-qi.z,qi.y,0,-rr.z,rr.y,ji.z,0,-ji.x,qi.z,0,-qi.x,rr.z,0,-rr.x,-ji.y,ji.x,0,-qi.y,qi.x,0,-rr.y,rr.x,0];return!Hs(t,Ar,Rr,Cr,Ga)||(t=[1,0,0,0,1,0,0,0,1],!Hs(t,Ar,Rr,Cr,Ga))?!1:(Ha.crossVectors(ji,qi),t=[Ha.x,Ha.y,Ha.z],Hs(t,Ar,Rr,Cr,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new F,new F,new F,new F,new F,new F,new F,new F],ai=new F,ka=new $r,Ar=new F,Rr=new F,Cr=new F,ji=new F,qi=new F,rr=new F,Qr=new F,Ga=new F,Ha=new F,ar=new F;function Hs(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){ar.fromArray(e,n);let o=a.x*Math.abs(ar.x)+a.y*Math.abs(ar.y)+a.z*Math.abs(ar.z),l=t.dot(ar),c=i.dot(ar),h=r.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ft=new F,Va=new Ae,Ru=0,gi=class extends ir{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ru++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qh,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?ws(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):il(e,this.array)}},yl=class extends gi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},El=class extends gi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Je=class extends gi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Cu=new $r,ea=new F,Vs=new F,Wa=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cu.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ea,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(Vs)),this.expandByPoint(ea.copy(e.center).sub(Vs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pu=0,$t=new dt,Ws=new mi,Pr=new F,qt=new $r,ta=new $r,bt=new F,At=class oh extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?El:yl)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new Ue().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $t.makeRotationFromQuaternion(t),this.applyMatrix4($t),this}rotateX(t){return $t.makeRotationX(t),this.applyMatrix4($t),this}rotateY(t){return $t.makeRotationY(t),this.applyMatrix4($t),this}rotateZ(t){return $t.makeRotationZ(t),this.applyMatrix4($t),this}translate(t,i,r){return $t.makeTranslation(t,i,r),this.applyMatrix4($t),this}scale(t,i,r){return $t.makeScale(t,i,r),this.applyMatrix4($t),this}lookAt(t){return Ws.lookAt(t),Ws.updateMatrix(),this.applyMatrix4(Ws.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Je(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $r);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];qt.setFromBufferAttribute(n),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wa);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let r=this.boundingSphere.center;if(qt.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(qt.min,ta.min),qt.expandByPoint(bt),bt.addVectors(qt.max,ta.max),qt.expandByPoint(bt)):(qt.expandByPoint(ta.min),qt.expandByPoint(ta.max))}qt.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)bt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(bt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bt.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(t,c),bt.add(Pr)),a=Math.max(a,r.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new gi(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(r.count);for(let C=0;C<r.count;C++)o[C]=new F,l[C]=new F;let h=new F,d=new F,u=new F,p=new Ae,m=new Ae,_=new Ae,g=new F,f=new F;function E(C,B,L){c[C]=c[B]=c[L]=1,h.fromBufferAttribute(r,C),d.fromBufferAttribute(r,B),u.fromBufferAttribute(r,L),p.fromBufferAttribute(n,C),m.fromBufferAttribute(n,B),_.fromBufferAttribute(n,L),d.sub(h),u.sub(h),m.sub(p),_.sub(p);let z=1/(m.x*_.y-_.x*m.y);isFinite(z)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(z),f.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(z),o[C].add(g),o[B].add(g),o[L].add(g),l[C].add(f),l[B].add(f),l[L].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,B=b.length;C<B;++C){let L=b[C],z=L.start,j=L.count;for(let P=z,R=z+j;P<R;P+=3)E(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new F,T=new F,A=new F,v=new F;function M(C){A.fromBufferAttribute(a,C),v.copy(A);let B=o[C];y.copy(B),y.sub(A.multiplyScalar(A.dot(B))).normalize(),T.crossVectors(v,B);let L=T.dot(l[C])<0?-1:1;s.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,B=r.count;C<B;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new gi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,p=r.count;u<p;u++)r.setXYZ(u,0,0,0);let a=new F,n=new F,s=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);a.fromBufferAttribute(i,m),n.fromBufferAttribute(i,_),s.fromBufferAttribute(i,g),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),o.fromBufferAttribute(r,m),l.fromBufferAttribute(r,_),c.fromBufferAttribute(r,g),o.add(h),l.add(h),c.add(h),r.setXYZ(m,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=i.count;u<p;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),r.setXYZ(u+0,h.x,h.y,h.z),r.setXYZ(u+1,h.x,h.y,h.z),r.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)bt.fromBufferAttribute(t,i),bt.normalize(),t.setXYZ(i,bt.x,bt.y,bt.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)u[m++]=c[p++]}return new gi(u,h,d)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new oh,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=t(l,r);i.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(a[l]=h,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(i))}let n=t.morphAttributes;for(let c in n){let h=[],d=n[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xs=new F,Nu=new F,Lu=new Ue,Yi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Xs.subVectors(i,t).cross(Nu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Xs),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lu.getNormalMatrix(e),r=this.coplanarPoint(Xs).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Du=0,ia=class extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=Hr,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=To,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Yi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ii=new F,js=new F,Xa=new F,ja=new F,bl=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){js.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),ja.copy(this.origin).sub(js);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Xa),s=ja.dot(this.direction),o=-ja.dot(Xa),l=ja.lengthSq(),c=Math.abs(1-n*n),h,d,u,p;if(c>0)if(h=n*o-s,d=n*s-o,p=a*c,h>=0)if(d>=-p)if(d<=p){let m=1/c;h*=m,d*=m,u=h*(h+n*d+2*s)+d*(n*h+d+2*o)+l}else d=a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d=-a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d<=-p?(h=Math.max(0,-(-n*a+s)),d=h>0?-a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+l):d<=p?(h=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(h=Math.max(0,-(n*a+s)),d=h>0?a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+l);else d=n>0?-a:a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(js).addScaledVector(Xa,d),u}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let i=Ii.dot(this.direction),r=Ii.dot(Ii)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),c>=0?(a=(e.min.y-d.y)*c,n=(e.max.y-d.y)*c):(a=(e.max.y-d.y)*c,n=(e.min.y-d.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,c=s.z,h=e.x-n.x,d=e.y-n.y,u=e.z-n.z,p=t.x-n.x,m=t.y-n.y,_=t.z-n.z,g=i.x-n.x,f=i.y-n.y,E=i.z-n.z,b=Math.abs(o),y=Math.abs(l),T=Math.abs(c),A,v,M,C,B,L,z,j,P,R,W,I;if(b>=y&&b>=T?(M=o,L=h,P=p,I=g,o>=0?(A=l,v=c,C=d,B=u,z=m,j=_,R=f,W=E):(A=c,v=l,C=u,B=d,z=_,j=m,R=E,W=f)):y>=T?(M=l,L=d,P=m,I=f,l>=0?(A=c,v=o,C=u,B=h,z=_,j=p,R=E,W=g):(A=o,v=c,C=h,B=u,z=p,j=_,R=g,W=E)):(M=c,L=u,P=_,I=E,c>=0?(A=o,v=l,C=h,B=d,z=p,j=m,R=g,W=f):(A=l,v=o,C=d,B=h,z=m,j=p,R=f,W=g)),M===0)return null;let J=A/M,k=v/M,X=1/M,$=C-J*L,ve=B-k*L,Z=z-J*P,ee=j-k*P,me=R-J*I,be=W-k*I,Ee=me*ee-be*Z,ne=$*be-ve*me,Oe=Z*ve-ee*$;if(r){if(Ee<0||ne<0||Oe<0)return null}else if((Ee<0||ne<0||Oe<0)&&(Ee>0||ne>0||Oe>0))return null;let Ge=Ee+ne+Oe;if(Ge===0)return null;let Re=X*(Ee*L+ne*P+Oe*I);return(Ge>0?Re<0:Re>0)?null:this.at(Re/Ge,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Iu=class extends ia{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kr,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tl=new dt,nr=new bl,qa=new Wa,wl=new F,Ya=new F,Ka=new F,Za=new F,qs=new F,Ja=new F,Al=new F,$a=new F,Ut=class extends mi{constructor(e=new At,t=new Iu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){Ja.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let c=s[o],h=a[o];c!==0&&(qs.fromBufferAttribute(h,e),n?Ja.addScaledVector(qs,c):Ja.addScaledVector(qs.sub(t),c))}t.add(Ja)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(a),nr.copy(e.ray).recast(e.near),!(qa.containsPoint(nr.origin)===!1&&(nr.intersectSphere(qa,wl)===null||nr.origin.distanceToSquared(wl)>(e.far-e.near)**2))&&(Tl.copy(a).invert(),nr.copy(e.ray).applyMatrix4(Tl),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,m=d.length;p<m;p++){let _=d[p],g=n[_.materialIndex],f=Math.max(_.start,u.start),E=Math.min(s.count,Math.min(_.start+_.count,u.start+u.count));for(let b=f,y=E;b<y;b+=3){let T=s.getX(b),A=s.getX(b+1),v=s.getX(b+2);r=Qa(this,g,e,i,l,c,h,T,A,v),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),m=Math.min(s.count,u.start+u.count);for(let _=p,g=m;_<g;_+=3){let f=s.getX(_),E=s.getX(_+1),b=s.getX(_+2);r=Qa(this,n,e,i,l,c,h,f,E,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,m=d.length;p<m;p++){let _=d[p],g=n[_.materialIndex],f=Math.max(_.start,u.start),E=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let b=f,y=E;b<y;b+=3){let T=b,A=b+1,v=b+2;r=Qa(this,g,e,i,l,c,h,T,A,v),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let _=p,g=m;_<g;_+=3){let f=_,E=_+1,b=_+2;r=Qa(this,n,e,i,l,c,h,f,E,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function Uu(e,t,i,r,a,n,s,o){let l;if(t.side===Ht?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===tr,o),l===null)return null;$a.copy(o),$a.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo($a);return c<i.near||c>i.far?null:{distance:c,point:$a.clone(),object:e}}function Qa(e,t,i,r,a,n,s,o,l,c){e.getVertexPosition(o,Ya),e.getVertexPosition(l,Ka),e.getVertexPosition(c,Za);let h=Uu(e,t,i,r,Ya,Ka,Za,Al);if(h){let d=new F;Jr.getBarycoord(Al,Ya,Ka,Za,d),a&&(h.uv=Jr.getInterpolatedAttribute(a,o,l,c,d,new Ae)),n&&(h.uv1=Jr.getInterpolatedAttribute(n,o,l,c,d,new Ae)),s&&(h.normal=Jr.getInterpolatedAttribute(s,o,l,c,d,new F),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Jr.getNormal(Ya,Ka,Za,u.normal),h.face=u,h.barycoord=d}return h}var en=class extends Jt{constructor(e=null,t=1,i=1,r,a,n,s,o,l=St,c=St,h,d){super(null,n,s,o,l,c,r,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sr=new Wa,Ou=new Ae(.5,.5),tn=new F,rn=class{constructor(e=new Yi,t=new Yi,i=new Yi,r=new Yi,a=new Yi,n=new Yi){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],h=a[5],d=a[6],u=a[7],p=a[8],m=a[9],_=a[10],g=a[11],f=a[12],E=a[13],b=a[14],y=a[15];if(r[0].setComponents(l-n,u-c,g-p,y-f).normalize(),r[1].setComponents(l+n,u+c,g+p,y+f).normalize(),r[2].setComponents(l+s,u+h,g+m,y+E).normalize(),r[3].setComponents(l-s,u-h,g-m,y-E).normalize(),i)r[4].setComponents(o,d,_,b).normalize(),r[5].setComponents(l-o,u-d,g-_,y-b).normalize();else if(r[4].setComponents(l-o,u-d,g-_,y-b).normalize(),t===ti)r[5].setComponents(l+o,u+d,g+_,y+b).normalize();else if(t===Ia)r[5].setComponents(o,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=Ou.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(tn.x=r.normal.x>0?e.max.x:e.min.x,tn.y=r.normal.y>0?e.max.y:e.min.y,tn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rl=new dt,Fu=class lh{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];Rl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new rn),r[a].setFromProjectionMatrix(Rl,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new rn),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new lh().copy(this)}},Bu=class extends ia{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cl=new dt,Ys=new bl,an=new Wa,nn=new F,ra=class extends mi{constructor(e=new At,t=new Bu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),an.copy(i.boundingSphere),an.applyMatrix4(r),an.radius+=a,e.ray.intersectsSphere(an)===!1)return;Cl.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(Cl);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,c=i.attributes.position;if(l!==null){let h=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=h,p=d;u<p;u++){let m=l.getX(u);nn.fromBufferAttribute(c,m),Pl(nn,m,o,r,e,t,this)}}else{let h=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let u=h,p=d;u<p;u++)nn.fromBufferAttribute(c,u),Pl(nn,u,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Pl(e,t,i,r,a,n,s){let o=Ys.distanceSqToPoint(e);if(o<i){let l=new F;Ys.closestPointToPoint(e,l),l.applyMatrix4(r);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;n.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Nl=class extends Jt{constructor(e=[],t=mr,i,r,a,n,s,o,l,c){super(e,t,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zu=class extends Jt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},or=class extends Jt{constructor(e,t,i=ui,r,a,n,s=St,o=St,l,c=zi,h=1){if(c!==zi&&c!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ll=class extends or{constructor(e,t=ui,i=mr,r,a,n=St,s=St,o,l=zi){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,a,n,s,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Dl=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ks=class ch extends At{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,p=0;m("z","y","x",-1,-1,r,i,t,s,n,0),m("z","y","x",1,-1,r,i,-t,s,n,1),m("x","z","y",1,1,t,r,i,a,s,2),m("x","z","y",1,-1,t,r,-i,a,s,3),m("x","y","z",1,-1,t,i,r,a,n,4),m("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(d,2));function m(_,g,f,E,b,y,T,A,v,M,C){let B=y/v,L=T/M,z=y/2,j=T/2,P=A/2,R=v+1,W=M+1,I=0,J=0,k=new F;for(let X=0;X<W;X++){let $=X*L-j;for(let ve=0;ve<R;ve++){let Z=ve*B-z;k[_]=Z*E,k[g]=$*b,k[f]=P,c.push(k.x,k.y,k.z),k[_]=0,k[g]=0,k[f]=A>0?1:-1,h.push(k.x,k.y,k.z),d.push(ve/v),d.push(1-X/M),I+=1}}for(let X=0;X<M;X++)for(let $=0;$<v;$++){let ve=u+$+R*X,Z=u+$+R*(X+1),ee=u+($+1)+R*(X+1),me=u+($+1)+R*X;l.push(ve,Z,me),l.push(Z,ee,me),J+=6}o.addGroup(p,J,C),p+=J,u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ch(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let c=i[r],h=i[r+1]-c,d=(n-c)/h;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new Ae:new F);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,r=[],a=[],n=[],s=new F,o=new dt;for(let u=0;u<=e;u++){let p=u/e;r[u]=this.getTangentAt(p,new F)}a[0]=new F,n[0]=new F;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),s.crossVectors(r[u-1],r[u]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(ze(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(s,p))}n[u].crossVectors(r[u],a[u])}if(t===!0){let u=Math.acos(ze(a[0].dot(a[e]),-1,1));u/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(u=-u);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],u*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Il=class extends Ui{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new Ae){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ku=class extends Il{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Zs(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,c){a(s,o,c*(o-n),c*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,c,h,d){let u=(s-n)/c-(o-n)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+d)+(l-o)/d;u*=h,p*=h,a(s,o,u,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var Ul=new F,Ol=new F,Js=new Zs,$s=new Zs,Qs=new Zs,Fl=class extends Ui{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,c;this.closed||s>0?l=r[(s-1)%a]:(Ol.subVectors(r[0],r[1]).add(r[0]),l=Ol);let h=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?c=r[(s+2)%a]:(Ul.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=Ul),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(c),u);m<1e-4&&(m=1),p<1e-4&&(p=m),_<1e-4&&(_=m),Js.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,p,m,_),$s.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,p,m,_),Qs.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,p,m,_)}else this.curveType==="catmullrom"&&(Js.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),$s.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),Qs.initCatmullRom(l.z,h.z,d.z,c.z,this.tension));return i.set(Js.calc(o),$s.calc(o),Qs.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bl(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Gu(e,t){let i=1-e;return i*i*t}function Hu(e,t){return 2*(1-e)*e*t}function Vu(e,t){return e*e*t}function aa(e,t,i,r){return Gu(e,t)+Hu(e,i)+Vu(e,r)}function Wu(e,t){let i=1-e;return i*i*i*t}function Xu(e,t){let i=1-e;return 3*i*i*e*t}function ju(e,t){return 3*(1-e)*e*e*t}function qu(e,t){return e*e*e*t}function na(e,t,i,r,a){return Wu(e,t)+Xu(e,i)+ju(e,r)+qu(e,a)}var Yu=class extends Ui{constructor(e=new Ae,t=new Ae,i=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ae){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(na(e,r.x,a.x,n.x,s.x),na(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ku=class extends Ui{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(na(e,r.x,a.x,n.x,s.x),na(e,r.y,a.y,n.y,s.y),na(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zu=class extends Ui{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ju=class extends Ui{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$u=class extends Ui{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(aa(e,r.x,a.x,n.x),aa(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends Ui{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(aa(e,r.x,a.x,n.x),aa(e,r.y,a.y,n.y),aa(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qu=class extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],c=r[n>r.length-2?r.length-1:n+1],h=r[n>r.length-3?r.length-1:n+2];return i.set(Bl(s,o.x,l.x,c.x,h.x),Bl(s,o.y,l.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}},ed=Object.freeze({__proto__:null,ArcCurve:ku,CatmullRomCurve3:Fl,CubicBezierCurve:Yu,CubicBezierCurve3:Ku,EllipseCurve:Il,LineCurve:Zu,LineCurve3:Ju,QuadraticBezierCurve:$u,QuadraticBezierCurve3:zl,SplineCurve:Qu}),Ki=class hh extends At{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,h=l+1,d=t/o,u=i/l,p=[],m=[],_=[],g=[];for(let f=0;f<h;f++){let E=f*u-s;for(let b=0;b<c;b++){let y=b*d-n;m.push(y,-E,0),_.push(0,0,1),g.push(b/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){let b=E+c*f,y=E+c*(f+1),T=E+1+c*(f+1),A=E+1+c*f;p.push(b,y,A),p.push(y,T,A)}this.setIndex(p),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hh(t.width,t.height,t.widthSegments,t.heightSegments)}},td=class uh extends At{constructor(t=new zl(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new F,l=new F,c=new Ae,h=new F,d=[],u=[],p=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(p,2));function _(){for(let b=0;b<i;b++)g(b);g(n===!1?i:0),E(),f()}function g(b){h=t.getPointAt(b/i,h);let y=s.normals[b],T=s.binormals[b];for(let A=0;A<=a;A++){let v=A/a*Math.PI*2,M=Math.sin(v),C=-Math.cos(v);l.x=C*y.x+M*T.x,l.y=C*y.y+M*T.y,l.z=C*y.z+M*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+r*l.x,o.y=h.y+r*l.y,o.z=h.z+r*l.z,d.push(o.x,o.y,o.z)}}function f(){for(let b=1;b<=i;b++)for(let y=1;y<=a;y++){let T=(a+1)*(b-1)+(y-1),A=(a+1)*b+(y-1),v=(a+1)*b+y,M=(a+1)*(b-1)+y;m.push(T,A,M),m.push(A,v,M)}}function E(){for(let b=0;b<=i;b++)for(let y=0;y<=a;y++)c.x=b/i,c.y=y/a,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new uh(new ed[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Nr(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(kl(a))a.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(kl(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Bt(e){let t={};for(let i=0;i<e.length;i++){let r=Nr(e[i]);for(let a in r)t[a]=r[a]}return t}function kl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function id(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Gl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:He.workingColorSpace}var rd={clone:Nr,merge:Bt},ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends ia{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=id(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ae().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ue().fromArray(r.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sd=class extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},od=class extends ia{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ld=class extends ia{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function sn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cd=class extends sa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ho,endingEnd:Ho}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Vo:a=e,s=2*t-i;break;case Wo:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Vo:n=e,o=2*i-t;break;case Wo:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-t)/(r-t),m=p*p,_=m*p,g=-d*_+2*d*m-d*p,f=(1+d)*_+(-1.5-2*d)*m+(-.5+d)*p+1,E=(-1-u)*_+(1.5+u)*m+.5*p,b=u*_-u*m;for(let y=0;y!==s;++y)a[y]=g*n[c+y]+f*n[l+y]+E*n[o+y]+b*n[h+y];return a}},hd=class extends sa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),h=1-c;for(let d=0;d!==s;++d)a[d]=n[l+d]*h+n[o+d]*c;return a}},ud=class extends sa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dd=class extends sa{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(i-t)/(r-t),m=1-p;for(let _=0;_!==s;++_)a[_]=n[l+_]*m+n[o+_]*p;return a}let d=s*2,u=e-1;for(let p=0;p!==s;++p){let m=n[l+p],_=n[o+p],g=u*d+p*2,f=h[g],E=h[g+1],b=e*d+p*2,y=c[b],T=c[b+1],A=fd(i,t,f,y,r);a[p]=Hl(A,m,E,T,_)}return a}};function Hl(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function pd(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function fd(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Hl(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=pd(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var vi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lr(t,this.TimeBufferType),this.values=Lr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Lr(e.times,Array),values:Lr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),sn(e.settings)&&(i.settings={inTangents:Lr(e.settings.inTangents,Array),outTangents:Lr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Na:t=this.InterpolantFactoryMethodDiscrete;break;case ys:t=this.InterpolantFactoryMethodLinear;break;case Es:t=this.InterpolantFactoryMethodSmooth;break;case Go:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ce("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return ys;case this.InterpolantFactoryMethodSmooth:return Es;case this.InterpolantFactoryMethodBezier:return Go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;sn(this.settings)&&(Vl(this.settings.inTangents,e),Vl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;sn(this.settings)&&(Wl(this.settings.inTangents,e),Wl(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Le("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Le("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Le("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Le("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Kh(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Le("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Es,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(r)o=!0;else{let h=s*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[u+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let h=s*i,d=n*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,sn(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Vl(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Wl(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}vi.prototype.ValueTypeName="",vi.prototype.TimeBufferType=Float32Array,vi.prototype.ValueBufferType=Float32Array,vi.prototype.DefaultInterpolation=ys;var oa=class extends vi{constructor(e,t,i){super(e,t,i)}};oa.prototype.ValueTypeName="bool",oa.prototype.ValueBufferType=Array,oa.prototype.DefaultInterpolation=Na,oa.prototype.InterpolantFactoryMethodLinear=void 0,oa.prototype.InterpolantFactoryMethodSmooth=void 0;var md=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}};md.prototype.ValueTypeName="color";var gd=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}};gd.prototype.ValueTypeName="number";var vd=class extends sa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)Hi.slerpFlat(a,0,n,l-s,n,l,o);return a}},Xl=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new vd(this.times,this.values,this.getValueSize(),e)}};Xl.prototype.ValueTypeName="quaternion",Xl.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends vi{constructor(e,t,i){super(e,t,i)}};la.prototype.ValueTypeName="string",la.prototype.ValueBufferType=Array,la.prototype.DefaultInterpolation=Na,la.prototype.InterpolantFactoryMethodLinear=void 0,la.prototype.InterpolantFactoryMethodSmooth=void 0;var _d=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}};_d.prototype.ValueTypeName="vector";var xd=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],p=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sd=new xd,Md=class{constructor(e){this.manager=e!==void 0?e:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Md.DEFAULT_MATERIAL_NAME="__DEFAULT";var on=new F,ln=new Hi,_i=new F,jl=class extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(on,ln,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(on,ln,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(on,ln,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(on,ln,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new F,ql=new Ae,Yl=new Ae,ni=class extends jl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,ql,Yl),t.subVectors(Yl,ql)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kl=class extends jl{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yd=class extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Dr=-90,Ir=1,eo=class extends mi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ni(Dr,Ir,e,t);r.layers=this.layers,this.add(r);let a=new ni(Dr,Ir,e,t);a.layers=this.layers,this.add(a);let n=new ni(Dr,Ir,e,t);n.layers=this.layers,this.add(n);let s=new ni(Dr,Ir,e,t);s.layers=this.layers,this.add(s);let o=new ni(Dr,Ir,e,t);o.layers=this.layers,this.add(o);let l=new ni(Dr,Ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=m,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ed=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},to="\\[\\]\\.:\\/",bd=new RegExp("["+to+"]","g"),io="[^"+to+"]",Td="[^"+to.replace("\\.","")+"]",wd=/((?:WC+[\/:])*)/.source.replace("WC",io),Ad=/(WCOD+)?/.source.replace("WCOD",Td),Rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",io),Cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",io),Pd=new RegExp("^"+wd+Ad+Rd+Cd+"$"),Nd=["material","materials","bones","map"],Ld=class{constructor(e,t,i){let r=i||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},lt=class kr{constructor(t,i,r){this.path=i,this.parsedPath=r||kr.parseTrackName(i),this.node=kr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new kr.Composite(t,i,r):new kr(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bd,"")}static parseTrackName(t){let i=Pd.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Nd.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=kr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){let c=i.nodeName;Le("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=Ld,lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray],lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C0=new Float32Array(1),Zl=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}};Zl.prototype.isMatrix2=!0;var P0=Zl;function Jl(e,t,i,r){let a=Dd(r);switch(i){case zo:return e*t;case Hn:return e*t/a.components*a.byteLength;case Vn:return e*t/a.components*a.byteLength;case Ri:return e*t*2/a.components*a.byteLength;case Wn:return e*t*2/a.components*a.byteLength;case ko:return e*t*3/a.components*a.byteLength;case fi:return e*t*4/a.components*a.byteLength;case Xn:return e*t*4/a.components*a.byteLength;case Ta:case wa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qn:case Kn:return Math.max(e,16)*Math.max(t,8)/4;case jn:case Yn:return Math.max(e,8)*Math.max(t,8)/2;case Zn:case Jn:case Qn:case es:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case $n:case Ca:case ts:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case is:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rs:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case as:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ns:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ss:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case os:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ls:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case cs:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case hs:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case us:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ds:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ps:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case fs:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ms:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case gs:case vs:case _s:return Math.ceil(e/4)*Math.ceil(t/4)*16;case xs:case Ss:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Pa:case Ms:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Dd(e){switch(e){case Kt:case Uo:return{byteLength:1,components:1};case Xr:case Oo:case pi:return{byteLength:2,components:1};case kn:case Gn:return{byteLength:2,components:4};case ui:case zn:case di:return{byteLength:4,components:1};case Fo:case Bo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/function $l(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Id(e){let t=new WeakMap;function i(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<d.length;p++){let m=d[u],_=d[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,m=d.length;p<m;p++){let _=d[p];e.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:a,remove:n,update:s}}var Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,Fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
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
#endif`,Wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Kd=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ap=`#define PI 3.141592653589793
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
} // validated`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Np=`PhysicalMaterial material;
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
#endif`,Lp=`uniform sampler2D dfgLUT;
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
}`,Dp=`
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,af=`#ifdef USE_NORMALMAP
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
#endif`,nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sf=`float getShadowMask() {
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
}`,Mf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yf=`#ifdef USE_SKINNING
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
#endif`,Ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bf=`#ifdef USE_SKINNING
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
#endif`,Tf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cf=`#ifdef USE_TRANSMISSION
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
#endif`,Pf=`#ifdef USE_TRANSMISSION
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Of=`uniform sampler2D t2D;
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bf=`uniform float backgroundBlurriness;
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`#include <common>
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
}`,Hf=`#if DEPTH_PACKING == 3200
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
}`,Vf=`#define DISTANCE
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
}`,Wf=`#define DISTANCE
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
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`uniform float scale;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Kf=`#include <common>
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
}`,Zf=`uniform vec3 diffuse;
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
}`,Jf=`#define LAMBERT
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
}`,$f=`#define LAMBERT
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
}`,Qf=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,im=`#define NORMAL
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
}`,rm=`#define PHONG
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
}`,am=`#define PHONG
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
}`,nm=`#define STANDARD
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
}`,sm=`#define STANDARD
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
}`,om=`#define TOON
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
}`,lm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Ud,alphahash_pars_fragment:Od,alphamap_fragment:Fd,alphamap_pars_fragment:Bd,alphatest_fragment:zd,alphatest_pars_fragment:kd,aomap_fragment:Gd,aomap_pars_fragment:Hd,batching_pars_vertex:Vd,batching_vertex:Wd,begin_vertex:Xd,beginnormal_vertex:jd,bsdfs:qd,iridescence_fragment:Yd,bumpmap_pars_fragment:Kd,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Jd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Qd,color_fragment:ep,color_pars_fragment:tp,color_pars_vertex:ip,color_vertex:rp,common:ap,defaultnormal_vertex:np,displacementmap_pars_vertex:sp,displacementmap_vertex:op,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:dp,envmap_common_pars_fragment:pp,envmap_pars_fragment:fp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:wp,envmap_vertex:gp,fog_vertex:vp,fog_pars_vertex:_p,fog_fragment:xp,fog_pars_fragment:Sp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:yp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:bp,lights_pars_begin:Tp,lights_toon_fragment:Ap,lights_toon_pars_fragment:Rp,lights_phong_fragment:Cp,lights_phong_pars_fragment:Pp,lights_physical_fragment:Np,lights_physical_pars_fragment:Lp,lights_fragment_begin:Dp,lights_fragment_maps:Ip,lights_fragment_end:Up,lightprobes_pars_fragment:Op,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:kp,map_fragment:Gp,map_pars_fragment:Hp,map_particle_fragment:Vp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:jp,morphinstance_vertex:qp,morphcolor_vertex:Yp,morphnormal_vertex:Kp,morphtarget_pars_vertex:Zp,morphtarget_vertex:Jp,normal_fragment_begin:$p,normal_fragment_maps:Qp,normal_pars_fragment:ef,normal_pars_vertex:tf,normal_vertex:rf,normalmap_pars_fragment:af,clearcoat_normal_fragment_begin:nf,clearcoat_normal_fragment_maps:sf,clearcoat_pars_fragment:of,iridescence_pars_fragment:lf,opaque_fragment:cf,packing:hf,premultiplied_alpha_fragment:uf,project_vertex:df,dithering_fragment:pf,dithering_pars_fragment:ff,roughnessmap_fragment:mf,roughnessmap_pars_fragment:gf,shadowmap_pars_fragment:vf,shadowmap_pars_vertex:_f,shadowmap_vertex:xf,shadowmask_pars_fragment:Sf,skinbase_vertex:Mf,skinning_pars_vertex:yf,skinning_vertex:Ef,skinnormal_vertex:bf,specularmap_fragment:Tf,specularmap_pars_fragment:wf,tonemapping_fragment:Af,tonemapping_pars_fragment:Rf,transmission_fragment:Cf,transmission_pars_fragment:Pf,uv_pars_fragment:Nf,uv_pars_vertex:Lf,uv_vertex:Df,worldpos_vertex:If,background_vert:Uf,background_frag:Of,backgroundCube_vert:Ff,backgroundCube_frag:Bf,cube_vert:zf,cube_frag:kf,depth_vert:Gf,depth_frag:Hf,distance_vert:Vf,distance_frag:Wf,equirect_vert:Xf,equirect_frag:jf,linedashed_vert:qf,linedashed_frag:Yf,meshbasic_vert:Kf,meshbasic_frag:Zf,meshlambert_vert:Jf,meshlambert_frag:$f,meshmatcap_vert:Qf,meshmatcap_frag:em,meshnormal_vert:tm,meshnormal_frag:im,meshphong_vert:rm,meshphong_frag:am,meshphysical_vert:nm,meshphysical_frag:sm,meshtoon_vert:om,meshtoon_frag:lm,points_vert:cm,points_frag:hm,shadow_vert:um,shadow_frag:dm,sprite_vert:pm,sprite_frag:fm},fe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},xi={basic:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Bt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Bt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Bt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Bt([fe.points,fe.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Bt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Bt([fe.common,fe.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Bt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Bt([fe.sprite,fe.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:Bt([fe.common,fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:Bt([fe.lights,fe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};xi.physical={uniforms:Bt([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var cn={r:0,b:0,g:0},mm=new dt,Ql=new Ue;Ql.set(-1,0,0,0,1,0,0,0,1);function gm(e,t,i,r,a,n){let s=new Ye(0),o=a===!0?0:1,l,c,h=null,d=0,u=null;function p(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let y=E.backgroundBlurriness>0;b=t.get(b,y)}return b}function m(E){let b=!1,y=p(E);y===null?g(s,o):y&&y.isColor&&(g(y,1),b=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,n):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(E,b){let y=p(b);y&&y.isCubeTexture?(c===void 0&&(c=new Ut(new Ks(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:Nr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ql),c.material.toneMapped=He.getTransfer(y.colorSpace)!==Ze,(h!==y||d!==y.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=e.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ut(new Ki(2,2),new mt({name:"BackgroundMaterial",uniforms:Nr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=He.getTransfer(y.colorSpace)!==Ze,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=e.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function g(E,b){E.getRGB(cn,Gl(e)),i.buffers.color.setClear(cn.r,cn.g,cn.b,b,n)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(E,b=1){s.set(E),o=b,g(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,g(s,o)},render:m,addToRenderList:_,dispose:f}}function vm(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function o(L,z,j,P,R){let W=!1,I=d(L,P,j,z);n!==I&&(n=I,c(n.object)),W=p(L,P,j,R),W&&m(L,P,j,R),R!==null&&t.update(R,e.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,y(L,z,j,P),R!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function h(L){return e.deleteVertexArray(L)}function d(L,z,j,P){let R=P.wireframe===!0,W=r[z.id];W===void 0&&(W={},r[z.id]=W);let I=L.isInstancedMesh===!0?L.id:0,J=W[I];J===void 0&&(J={},W[I]=J);let k=J[j.id];k===void 0&&(k={},J[j.id]=k);let X=k[R];return X===void 0&&(X=u(l()),k[R]=X),X}function u(L){let z=[],j=[],P=[];for(let R=0;R<i;R++)z[R]=0,j[R]=0,P[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:j,attributeDivisors:P,object:L,attributes:{},index:null}}function p(L,z,j,P){let R=n.attributes,W=z.attributes,I=0,J=j.getAttributes();for(let k in J)if(J[k].location>=0){let X=R[k],$=W[k];if($===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),X===void 0||X.attribute!==$||$&&X.data!==$.data)return!0;I++}return n.attributesNum!==I||n.index!==P}function m(L,z,j,P){let R={},W=z.attributes,I=0,J=j.getAttributes();for(let k in J)if(J[k].location>=0){let X=W[k];X===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(X=L.instanceColor));let $={};$.attribute=X,X&&X.data&&($.data=X.data),R[k]=$,I++}n.attributes=R,n.attributesNum=I,n.index=P}function _(){let L=n.newAttributes;for(let z=0,j=L.length;z<j;z++)L[z]=0}function g(L){f(L,0)}function f(L,z){let j=n.newAttributes,P=n.enabledAttributes,R=n.attributeDivisors;j[L]=1,P[L]===0&&(e.enableVertexAttribArray(L),P[L]=1),R[L]!==z&&(e.vertexAttribDivisor(L,z),R[L]=z)}function E(){let L=n.newAttributes,z=n.enabledAttributes;for(let j=0,P=z.length;j<P;j++)z[j]!==L[j]&&(e.disableVertexAttribArray(j),z[j]=0)}function b(L,z,j,P,R,W,I){I===!0?e.vertexAttribIPointer(L,z,j,R,W):e.vertexAttribPointer(L,z,j,P,R,W)}function y(L,z,j,P){_();let R=P.attributes,W=j.getAttributes(),I=z.defaultAttributeValues;for(let J in W){let k=W[J];if(k.location>=0){let X=R[J];if(X===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),X!==void 0){let $=X.normalized,ve=X.itemSize,Z=t.get(X);if(Z===void 0)continue;let ee=Z.buffer,me=Z.type,be=Z.bytesPerElement,Ee=me===e.INT||me===e.UNSIGNED_INT||X.gpuType===zn;if(X.isInterleavedBufferAttribute){let ne=X.data,Oe=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,Ge=X.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let Re=0;Re<k.locationSize;Re++)f(k.location+Re,ne.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Re=0;Re<k.locationSize;Re++)g(k.location+Re);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let Re=0;Re<k.locationSize;Re++)b(k.location+Re,ve/k.locationSize,me,$,Oe*be,(Ge+ve/k.locationSize*Re)*be,Ee)}else{if(X.isInstancedBufferAttribute){for(let ne=0;ne<k.locationSize;ne++)f(k.location+ne,X.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ne=0;ne<k.locationSize;ne++)g(k.location+ne);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let ne=0;ne<k.locationSize;ne++)b(k.location+ne,ve/k.locationSize,me,$,ve*be,ve/k.locationSize*ne*be,Ee)}}else if(I!==void 0){let $=I[J];if($!==void 0)switch($.length){case 2:e.vertexAttrib2fv(k.location,$);break;case 3:e.vertexAttrib3fv(k.location,$);break;case 4:e.vertexAttrib4fv(k.location,$);break;default:e.vertexAttrib1fv(k.location,$)}}}}E()}function T(){C();for(let L in r){let z=r[L];for(let j in z){let P=z[j];for(let R in P){let W=P[R];for(let I in W)h(W[I].object),delete W[I];delete P[R]}}delete r[L]}}function A(L){if(r[L.id]===void 0)return;let z=r[L.id];for(let j in z){let P=z[j];for(let R in P){let W=P[R];for(let I in W)h(W[I].object),delete W[I];delete P[R]}}delete r[L.id]}function v(L){for(let z in r){let j=r[z];for(let P in j){let R=j[P];if(R[L.id]===void 0)continue;let W=R[L.id];for(let I in W)h(W[I].object),delete W[I];delete R[L.id]}}}function M(L){for(let z in r){let j=r[z],P=L.isInstancedMesh===!0?L.id:0,R=j[P];if(R!==void 0){for(let W in R){let I=R[W];for(let J in I)h(I[J].object),delete I[J];delete R[W]}delete j[P],Object.keys(j).length===0&&delete r[z]}}}function C(){B(),s=!0,n!==a&&(n=a,c(n.object))}function B(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:B,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function _m(e,t,i){let r;function a(l){r=l}function n(l,c){e.drawArrays(r,l,c),i.update(c,r,1)}function s(l,c,h){h!==0&&(e.drawArraysInstanced(r,l,c,h),i.update(c,r,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function xm(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(v){return!(v!==fi&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Kt&&v!==di&&!M&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(Ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:A}}function Sm(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Yi,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||r!==0||a;return a=u,r=d.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=h(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,f=e.get(d);if(!a||m===null||m.length===0||n&&!g)n?h(null):c();else{let E=n?0:r,b=E*4,y=f.clippingState||null;l.value=y,y=h(m,u,b,p);for(let T=0;T!==b;++T)y[T]=i[T];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(d,u,p,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let f=p+_*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<f)&&(g=new Float32Array(f));for(let b=0,y=p;b!==_;++b,y+=4)s.copy(d[b]).applyMatrix4(E,o),s.normal.toArray(g,y),g[y+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var ro=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Nl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ks(5,5,5),a=new mt({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:pr});a.uniforms.tEquirect.value=t;let n=new Ut(r,a),s=t.minFilter;return t.minFilter===hi&&(t.minFilter=wt),new eo(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},ec=256,Mm=3,ym=20,tc=256,ic=16,Em=3,bm=new F,Tm=new Ye,rc=class dh{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new eo(1,10,null),this._boxMesh=new Ut(new Ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=bm}=n,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);i>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Tm));let g=new eo(r,a,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=_,i>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,i)),this._applyPMREM(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(ec,el(t))}_fromTexture(t,i){t.mapping===mr||t.mapping===Wr?this._setSize(t.image.length===0?ec:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=ac(t,!1,!1),r=Math.log2(t)-Mm;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=ac(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){let a=this._boxMesh,n=this._cubeCamera;a.material=r,n.renderTarget=t,n.activeMipmapLevel=i;let s=t.width>>i;t.viewport.set(0,0,s,s),n.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===mr||t.mapping===Wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=sc()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nc()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wm(),this._integrationMaterial=Am());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/ic);for(let s=0;s<=r;s++){let o=dh.lodToRoughness(s,r);if(s>r-Em)n.roughness.value=o,this._renderCube(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(tc*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Rm());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._renderCube(t,0,r),a.envMap.value=t.texture,this._renderCube(n,0,r)}};function ac(e,t,i){return new ro(e,{minFilter:hi,generateMipmaps:t,type:pi,colorSpace:La,depthBuffer:i})}function ca(e,t,i){return new mt({name:e,uniforms:t,vertexShader:Fe.cube_vert,fragmentShader:i,side:Ht,blending:pr,depthTest:!1,depthWrite:!1})}function wm(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tc}u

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
	`)}function Am(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ic}},`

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
	`)}function Rm(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ym}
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
	`)}function nc(){return ca("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sc(){return ca("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cm(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,p=!1){return u==null?null:p?s(u):n(u)}function n(u){if(u&&u.isTexture){let p=u.mapping;if(p===Un||p===On)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new ro(m.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===Un||p===On,_=p===mr||p===Wr;if(m||_){let g=i.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return r===null&&(r=new rc(e)),g=m?r.fromEquirectangular(u,g):r.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,i.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return m&&E&&E.height>0||_&&E&&l(E)?(r===null&&(r=new rc(e)),g=m?r.fromEquirectangular(u):r.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,i.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===Un?u.mapping=mr:p===On&&(u.mapping=Wr),u}function l(u){let p=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=i.get(p);m!==void 0&&(i.delete(p),m.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Pm(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Oa("WebGLRenderer: "+r+" extension not supported."),a}}}function Nm(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(m=>delete a[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete a[m.id],s.unregister(m);let _=n.get(m);_&&(t.remove(_),n.delete(m)),r.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,i.memory.geometries--}function c(m,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),s.register(_,_.id,_),i.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],e.ARRAY_BUFFER)}function d(m){let _=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let E=_!==null?_.array.length:g.array.length/3-1,b=g.count>=65535?El:yl,y=new b(Math.ceil(E/3)*6,1),T=y.array;if(_!==null){let v=_.array;f=_.version;for(let M=0,C=0;M<E;M+=3){let B=v[M+0],L=v[M+1],z=v[M+2];T[C++]=B,T[C++]=L,T[C++]=L,T[C++]=z,T[C++]=z,T[C++]=B}}else{f=g.version;for(let v=0,M=0;v<E;v+=3){let C=v+0,B=v+1,L=v+2;T[M++]=C,T[M++]=B,T[M++]=B,T[M++]=L,T[M++]=L,T[M++]=C}}y.version=f;let A=n.get(m);A&&t.remove(A),n.set(m,y)}function u(m){let _=n.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&d(m)}else d(m);return n.get(m)}function p(){for(let m in a){let _=a[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Lm(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,u){e.drawElements(r,u,n,d*s),i.update(u,r,1)}function c(d,u,p){p!==0&&(e.drawElementsInstanced(r,u,n,d*s,p),i.update(u,r,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,p);let m=0;for(let _=0;_<p;_++)m+=u[_];i.update(m,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dm(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Le("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Im(e,t,i){let r=new WeakMap,a=new ut;function n(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=r.get(o);if(u===void 0||u.count!==d){let p=function(){M.dispose(),r.delete(o),o.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;m===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let T=o.attributes.position.count*y,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let v=new Float32Array(T*A*4*d),M=new hl(v,T,A,d);M.type=di,M.needsUpdate=!0;let C=y*4;for(let B=0;B<d;B++){let L=f[B],z=E[B],j=b[B],P=T*A*4*B;for(let R=0;R<L.count;R++){let W=R*C;m===!0&&(a.fromBufferAttribute(L,R),v[P+W+0]=a.x,v[P+W+1]=a.y,v[P+W+2]=a.z,v[P+W+3]=0),_===!0&&(a.fromBufferAttribute(z,R),v[P+W+4]=a.x,v[P+W+5]=a.y,v[P+W+6]=a.z,v[P+W+7]=0),g===!0&&(a.fromBufferAttribute(j,R),v[P+W+8]=a.x,v[P+W+9]=a.y,v[P+W+10]=a.z,v[P+W+11]=j.itemSize===4?a.w:1)}}u={count:d,texture:M,size:new Ae(T,A)},r.set(o,u),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function Um(e,t,i,r,a){let n=new WeakMap;function s(c){let h=a.render.frame,d=c.geometry,u=t.get(c,d);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(i.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,e.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;n.get(p)!==h&&(p.update(),n.set(p,h))}return u}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:s,dispose:o}}var Om={[Ao]:"LINEAR_TONE_MAPPING",[Ro]:"REINHARD_TONE_MAPPING",[Co]:"CINEON_TONE_MAPPING",[Po]:"ACES_FILMIC_TONE_MAPPING",[Lo]:"AGX_TONE_MAPPING",[Do]:"NEUTRAL_TONE_MAPPING",[No]:"CUSTOM_TONE_MAPPING"};function Fm(e,t,i,r,a,n){let s=new Vt(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new At;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let d=new sd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ut(h,d),p=new Kl(-1,1,1,-1,0,1),m=null,_=null,g=!1,f,E=null,b=[],y=!1;this.setSize=function(T,A){s.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let v=0;v<b.length;v++){let M=b[v];M.setSize&&M.setSize(T,A)}},this.setEffects=function(T){b=T,y=b.length>0&&b[0].isRenderPass===!0;let A=s.width,v=s.height;b.length>0&&o===null&&(o=new Vt(A,v,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(A,v,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let M=a===!0&&b.some(C=>C.needsDepthTexture===!0);M!==(s.depthTexture!==null)&&(M===!0&&c===null&&(c=new or(A,v),n===!0&&(c.format=ki,c.type=vr)),s.dispose(),s.depthTexture=M?c:null,s.resolveDepthBuffer=M,s.storeMultisampledDepthBuffer=M);for(let C=0;C<b.length;C++){let B=b[C];B.setSize&&B.setSize(A,v),M&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(T,A){if(g||T.toneMapping===wi&&b.length===0)return!1;if(E=A,A!==null){let v=A.width,M=A.height;(s.width!==v||s.height!==M)&&this.setSize(v,M)}return y===!1&&T.setRenderTarget(s),f=T.toneMapping,T.toneMapping=wi,!0},this.hasRenderPass=function(){return y},this.end=function(T,A){T.toneMapping=f,g=!0;let v=s,M=o;for(let C=0;C<b.length;C++){let B=b[C];B.enabled!==!1&&(B.render(T,M,v,A),B.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(m!==T.outputColorSpace||_!==T.toneMapping){m=T.outputColorSpace,_=T.toneMapping,d.defines={},He.getTransfer(m)===Ze&&(d.defines.SRGB_TRANSFER="");let C=Om[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(E),T.render(u,p),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var oc=new Jt,lc=new or(1,1),cc=new Ll(1),hc=new hl,uc=new xu,dc=new Nl,pc=[],fc=[],mc=new Float32Array(16),gc=new Float32Array(9),vc=new Float32Array(4);function Ur(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=pc[a];if(n===void 0&&(n=new Float32Array(a),pc[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function yt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Et(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function hn(e,t){let i=fc[t];i===void 0&&(i=new Int32Array(t),fc[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Bm(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function zm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yt(i,t))return;e.uniform2fv(this.addr,t),Et(i,t)}}function km(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(yt(i,t))return;e.uniform3fv(this.addr,t),Et(i,t)}}function Gm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yt(i,t))return;e.uniform4fv(this.addr,t),Et(i,t)}}function Hm(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(yt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Et(i,t)}else{if(yt(i,r))return;vc.set(r),e.uniformMatrix2fv(this.addr,!1,vc),Et(i,r)}}function Vm(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(yt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Et(i,t)}else{if(yt(i,r))return;gc.set(r),e.uniformMatrix3fv(this.addr,!1,gc),Et(i,r)}}function Wm(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(yt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Et(i,t)}else{if(yt(i,r))return;mc.set(r),e.uniformMatrix4fv(this.addr,!1,mc),Et(i,r)}}function Xm(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function jm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yt(i,t))return;e.uniform2iv(this.addr,t),Et(i,t)}}function qm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yt(i,t))return;e.uniform3iv(this.addr,t),Et(i,t)}}function Ym(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yt(i,t))return;e.uniform4iv(this.addr,t),Et(i,t)}}function Km(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Zm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yt(i,t))return;e.uniform2uiv(this.addr,t),Et(i,t)}}function Jm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yt(i,t))return;e.uniform3uiv(this.addr,t),Et(i,t)}}function $m(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yt(i,t))return;e.uniform4uiv(this.addr,t),Et(i,t)}}function un(e){return e.version===0&&(e.compareFunction=Yo,e.needsUpdate=!0),e}function Qm(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=un(lc):n=oc,i.setTexture2D(t||n,a)}function eg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||uc,a)}function tg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=un(cc):n=dc,i.setTextureCube(t||n,a)}function ig(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||hc,a)}function rg(e){switch(e){case 5126:return Bm;case 35664:return zm;case 35665:return km;case 35666:return Gm;case 35674:return Hm;case 35675:return Vm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return jm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return Km;case 36294:return Zm;case 36295:return Jm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ig}}function ag(e,t){e.uniform1fv(this.addr,t)}function ng(e,t){let i=Ur(t,this.size,2);e.uniform2fv(this.addr,i)}function sg(e,t){let i=Ur(t,this.size,3);e.uniform3fv(this.addr,i)}function og(e,t){let i=Ur(t,this.size,4);e.uniform4fv(this.addr,i)}function lg(e,t){let i=Ur(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function cg(e,t){let i=Ur(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function hg(e,t){let i=Ur(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function ug(e,t){e.uniform1iv(this.addr,t)}function dg(e,t){e.uniform2iv(this.addr,t)}function pg(e,t){e.uniform3iv(this.addr,t)}function fg(e,t){e.uniform4iv(this.addr,t)}function mg(e,t){e.uniform1uiv(this.addr,t)}function gg(e,t){e.uniform2uiv(this.addr,t)}function vg(e,t){e.uniform3uiv(this.addr,t)}function _g(e,t){e.uniform4uiv(this.addr,t)}function xg(e,t,i){let r=this.cache,a=t.length,n=hn(i,a);yt(r,n)||(e.uniform1iv(this.addr,n),Et(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=un(lc):s=oc;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function Sg(e,t,i){let r=this.cache,a=t.length,n=hn(i,a);yt(r,n)||(e.uniform1iv(this.addr,n),Et(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||uc,n[s])}function Mg(e,t,i){let r=this.cache,a=t.length,n=hn(i,a);yt(r,n)||(e.uniform1iv(this.addr,n),Et(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=un(cc):s=dc;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function yg(e,t,i){let r=this.cache,a=t.length,n=hn(i,a);yt(r,n)||(e.uniform1iv(this.addr,n),Et(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||hc,n[s])}function Eg(e){switch(e){case 5126:return ag;case 35664:return ng;case 35665:return sg;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return pg;case 35669:case 35673:return fg;case 5125:return mg;case 36294:return gg;case 36295:return vg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return yg}}var bg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rg(t.type)}},Tg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Eg(t.type)}},wg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},ao=/(\w+)(\])?(\[|\.)?/g;function _c(e,t){e.seq.push(t),e.map[t.id]=t}function Ag(e,t,i){let r=e.name,a=r.length;for(ao.lastIndex=0;;){let n=ao.exec(r),s=ao.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){_c(i,c===void 0?new bg(o,e,t):new Tg(o,e,t));break}else{let h=i.map[o];h===void 0&&(h=new wg(o),_c(i,h)),i=h}}}var dn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);Ag(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function xc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Rg=37297,Cg=0;function Pg(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Sc=new Ue;function Ng(e){He._getMatrix(Sc,He.workingColorSpace,e);let t=`mat3( ${Sc.elements.map(i=>i.toFixed(4))} )`;switch(He.getTransfer(e)){case Da:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Mc(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Pg(e.getShaderSource(t),s)}else return a}function Lg(e,t){let i=Ng(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dg={[Ao]:"Linear",[Ro]:"Reinhard",[Co]:"Cineon",[Po]:"ACESFilmic",[Lo]:"AgX",[Do]:"Neutral",[No]:"Custom"};function Ig(e,t){let i=Dg[t];return i===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var pn=new F;function Ug(){He.getLuminanceCoefficients(pn);let e=pn.x.toFixed(4),t=pn.y.toFixed(4),i=pn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Fg(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Bg(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function ha(e){return e!==""}function yc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ec(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function no(e){return e.replace(zg,kg)}function kg(e,t){let i=Fe[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return no(i)}var Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(e){return e.replace(Gg,Hg)}function Hg(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Tc(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Vg={[Ea]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function Wg(e){return Vg[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xg={[Wr]:"ENVMAP_MODE_REFRACTION"};function jg(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Xg[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qg={[wo]:"ENVMAP_BLENDING_MULTIPLY",[Oh]:"ENVMAP_BLENDING_MIX",[Fh]:"ENVMAP_BLENDING_ADD"};function Yg(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":qg[e.combine]||"ENVMAP_BLENDING_NONE"}function Kg(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=Wg(i),c=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jg(i),d=Yg(i),u=Og(i),p=Fg(n),m=a.createProgram(),_,g,f=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(ha).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(ha).join(`
`),g.length>0&&(g+=`
`)):(_=[Tc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),g=[Tc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==wi?"#define TONE_MAPPING":"",i.toneMapping!==wi?Fe.tonemapping_pars_fragment:"",i.toneMapping!==wi?Ig("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Lg("linearToOutputTexel",i.outputColorSpace),Ug(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ha).join(`
`)),s=no(s),s=yc(s,i),s=Ec(s,i),o=no(o),o=yc(o,i),o=Ec(o,i),s=bc(s),o=bc(o),i.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",i.glslVersion===Ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=f+_+s,b=f+g+o,y=xc(a,a.VERTEX_SHADER,E),T=xc(a,a.FRAGMENT_SHADER,b);a.attachShader(m,y),a.attachShader(m,T),i.index0AttributeName!==void 0?a.bindAttribLocation(m,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(m,0,"position"),a.linkProgram(m);function A(B){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(m)||"",z=a.getShaderInfoLog(y)||"",j=a.getShaderInfoLog(T)||"",P=L.trim(),R=z.trim(),W=j.trim(),I=!0,J=!0;if(a.getProgramParameter(m,a.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,m,y,T);else{let k=Mc(a,y,"vertex"),X=Mc(a,T,"fragment");Le("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(m,a.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+P+`
`+k+`
`+X)}else P!==""?Ce("WebGLProgram: Program Info Log:",P):(R===""||W==="")&&(J=!1);J&&(B.diagnostics={runnable:I,programLog:P,vertexShader:{log:R,prefix:_},fragmentShader:{log:W,prefix:g}})}a.deleteShader(y),a.deleteShader(T),v=new dn(a,m),M=Bg(a,m)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(m,Rg)),C},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}var Zg=0,Jg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $g(e),t.set(e,i)),i}},$g=class{constructor(e){this.id=Zg++,this.code=e,this.usedTimes=0}};function Qg(e){return e===Ri||e===Ca||e===Pa}function ev(e,t,i,r,a,n){let s=new fl,o=new Jg,l=new Set,c=[],h=new Map,d=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,M,C,B,L,z){let j=B.fog,P=L.geometry,R=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?B.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,I=t.get(v.envMap||R,W),J=u[v.type],k=r.precision;v.precision!==null&&(k=r.getMaxPrecision(v.precision),k!==v.precision&&Ce("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));let X=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=X!==void 0?X.length:0,ve=0;P.morphAttributes.position!==void 0&&(ve=1),P.morphAttributes.normal!==void 0&&(ve=2),P.morphAttributes.color!==void 0&&(ve=3);let Z,ee,me,be;if(J){let xe=xi[J];Z=xe.vertexShader,ee=xe.fragmentShader}else{Z=v.vertexShader,ee=v.fragmentShader;let xe=o.getVertexShaderStage(v),at=o.getFragmentShaderStage(v);o.update(v,xe,at),me=xe.id,be=at.id}let Ee=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),Oe=L.isInstancedMesh===!0,Ge=L.isBatchedMesh===!0,Re=!!v.map,gt=!!v.matcap,vt=!!I,st=vt&&I.isPMREMTexture===!0,et=!!v.aoMap,Ot=!!v.lightMap,Ct=!!v.bumpMap&&v.wireframe===!1,rt=!!v.normalMap,_t=!!v.displacementMap,Pt=!!v.emissiveMap,Nt=!!v.metalnessMap,zt=!!v.roughnessMap,O=v.anisotropy>0,Tt=v.clearcoat>0,We=v.diffuseRoughness>0,ct=v.dispersion>0,ue=v.retroreflectivity>0,Xe=v.iridescence>0,Me=v.sheen>0,Ne=v.transmission>0,ot=O&&!!v.anisotropyMap,w=Tt&&!!v.clearcoatMap,x=Tt&&!!v.clearcoatNormalMap,H=Tt&&!!v.clearcoatRoughnessMap,ie=We&&!!v.diffuseRoughnessMap,K=Xe&&!!v.iridescenceMap,se=Xe&&!!v.iridescenceThicknessMap,le=Me&&!!v.sheenColorMap,U=Me&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ge=!!v.specularColorMap,N=!!v.specularIntensityMap,Y=Ne&&!!v.transmissionMap,te=Ne&&!!v.thicknessMap,ae=!!v.gradientMap,de=!!v.alphaMap,ce=v.alphaTest>0,Te=!!v.alphaHash,re=!!v.extensions,Ie=wi;v.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let Pe=st?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ve={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:ee,defines:v.defines,customVertexShaderID:me,customFragmentShaderID:be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:Ge,batchingColor:Ge&&L._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&L.instanceColor!==null,instancingMorph:Oe&&L.morphTexture!==null,outputColorSpace:Ee===null?e.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Re,matcap:gt,envMap:vt,envMapMode:vt&&I.mapping,envMapPMREM:st,envMapMaxLod:st?Pe.length-1:null,envMapSize:st?Pe[0].width:null,aoMap:et,lightMap:Ot,bumpMap:Ct,normalMap:rt,displacementMap:_t,emissiveMap:Pt,normalMapObjectSpace:rt&&v.normalMapType===kh,normalMapTangentSpace:rt&&v.normalMapType===Xo,packedNormalMap:rt&&v.normalMapType===Xo&&Qg(v.normalMap.format),metalnessMap:Nt,roughnessMap:zt,anisotropy:O,anisotropyMap:ot,clearcoat:Tt,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:H,diffuseRoughness:We,diffuseRoughnessMap:ie,dispersion:ct,retroreflection:ue,iridescence:Xe,iridescenceMap:K,iridescenceThicknessMap:se,sheen:Me,sheenColorMap:le,sheenRoughnessMap:U,specularMap:Q,specularColorMap:ge,specularIntensityMap:N,transmission:Ne,transmissionMap:Y,thicknessMap:te,gradientMap:ae,opaque:v.transparent===!1&&v.blending===Hr&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:ce,alphaHash:Te,combine:v.combine,mapUv:Re&&p(v.map.channel),aoMapUv:et&&p(v.aoMap.channel),lightMapUv:Ot&&p(v.lightMap.channel),bumpMapUv:Ct&&p(v.bumpMap.channel),normalMapUv:rt&&p(v.normalMap.channel),displacementMapUv:_t&&p(v.displacementMap.channel),emissiveMapUv:Pt&&p(v.emissiveMap.channel),metalnessMapUv:Nt&&p(v.metalnessMap.channel),roughnessMapUv:zt&&p(v.roughnessMap.channel),anisotropyMapUv:ot&&p(v.anisotropyMap.channel),clearcoatMapUv:w&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:se&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:U&&p(v.sheenRoughnessMap.channel),specularMapUv:Q&&p(v.specularMap.channel),specularColorMapUv:ge&&p(v.specularColorMap.channel),specularIntensityMapUv:N&&p(v.specularIntensityMap.channel),transmissionMapUv:Y&&p(v.transmissionMap.channel),thicknessMapUv:te&&p(v.thicknessMap.channel),alphaMapUv:de&&p(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(rt||O),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Re||de),fog:!!j,useFog:v.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&rt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ve,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:z.filter(xe=>xe.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Re&&v.map.isVideoTexture===!0&&He.getTransfer(v.map.colorSpace)===Ze,decodeVideoTextureEmissive:Pt&&v.emissiveMap.isVideoTexture===!0&&He.getTransfer(v.emissiveMap.colorSpace)===Ze,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Yt,flipSided:v.side===Ht,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:re&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&v.extensions.multiDraw===!0||Ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function _(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)M.push(C),M.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(M,v),f(M,v),M.push(e.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function f(v,M){s.disableAll(),M.instancing&&s.enable(0),M.instancingColor&&s.enable(1),M.instancingMorph&&s.enable(2),M.matcap&&s.enable(3),M.envMap&&s.enable(4),M.normalMapObjectSpace&&s.enable(5),M.normalMapTangentSpace&&s.enable(6),M.clearcoat&&s.enable(7),M.iridescence&&s.enable(8),M.alphaTest&&s.enable(9),M.vertexColors&&s.enable(10),M.vertexAlphas&&s.enable(11),M.vertexUv1s&&s.enable(12),M.vertexUv2s&&s.enable(13),M.vertexUv3s&&s.enable(14),M.vertexTangents&&s.enable(15),M.anisotropy&&s.enable(16),M.alphaHash&&s.enable(17),M.batching&&s.enable(18),M.dispersion&&s.enable(19),M.retroreflection&&s.enable(24),M.diffuseRoughness&&s.enable(25),M.batchingColor&&s.enable(20),M.gradientMap&&s.enable(21),M.packedNormalMap&&s.enable(22),M.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),M.numLightProbeGrids>0&&s.enable(22),M.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function E(v){let M=u[v.type],C;if(M){let B=xi[M];C=rd.clone(B.uniforms)}else C=v.uniforms;return C}function b(v,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new Kg(e,M,v,a),c.push(C),h.set(M,C)),C}function y(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:E,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:A}}function tv(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function iv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function wc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ac(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,_,g,f){let E=e[t];return E===void 0?(E={id:u.id,object:u,geometry:p,material:m,materialVariant:s(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:f},e[t]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=m,E.materialVariant=s(u),E.groupOrder=_,E.renderOrder=u.renderOrder,E.z=g,E.group=f),t++,E}function l(u,p,m,_,g,f,E){E.reversedDepth===!0&&(g=-g);let b=o(u,p,m,_,g,f);m.transmission>0?r.push(b):m.transparent===!0?a.push(b):i.push(b)}function c(u,p,m,_,g,f){let E=o(u,p,m,_,g,f);m.transmission>0?r.unshift(E):m.transparent===!0?a.unshift(E):i.unshift(E)}function h(u,p){i.length>1&&i.sort(u||iv),r.length>1&&r.sort(p||wc),a.length>1&&a.sort(p||wc)}function d(){for(let u=t,p=e.length;u<p;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:c,finish:d,sort:h}}function rv(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Ac,e.set(r,[s])):a>=n.length?(s=new Ac,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function av(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new F,color:new Ye};break;case"SpotLight":i={position:new F,direction:new F,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new F,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new F,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":i={color:new Ye,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=i,i}}}function nv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var sv=0;function ov(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function lv(e){let t=new av,i=nv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new F);let a=new F,n=new dt,s=new dt;function o(c){let h=0,d=0,u=0;for(let z=0;z<9;z++)r.probe[z].set(0,0,0);let p=0,m=0,_=0,g=0,f=0,E=0,b=0,y=0,T=0,A=0,v=0,M=0,C=0,B=0;c.sort(ov);for(let z=0,j=c.length;z<j;z++){let P=c[z],R=P.color,W=P.intensity,I=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ri?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=R.r*W,d+=R.g*W,u+=R.b*W;else if(P.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(P.sh.coefficients[k],W);B++}else if(P.isSunLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,$=i.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),r.sunShadow[m]=$,r.sunShadowMap[m]=J;let ve=X.getViewportCount();for(let Z=0;Z<ve;Z++)r.sunShadowMatrix[_+Z]=X.getMatrix(Z),r.sunShadowCascade[_+Z]=X._cascadeData[Z];_+=ve,m++}r.sun[p]=k,p++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,$=i.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,r.directionalShadow[g]=$,r.directionalShadowMap[g]=J,r.directionalShadowMatrix[g]=P.shadow.matrix,T++}r.directional[g]=k,g++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(R).multiplyScalar(W),k.distance=I,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,r.spot[E]=k;let X=P.shadow;if(P.map&&(r.spotLightMap[M]=P.map,M++,X.updateMatrices(P),P.castShadow&&C++),r.spotLightMatrix[E]=X.matrix,P.castShadow){let $=i.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,r.spotShadow[E]=$,r.spotShadowMap[E]=J,v++}E++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(R).multiplyScalar(W),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),r.rectArea[b]=k,b++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let X=P.shadow,$=i.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,r.pointShadow[f]=$,r.pointShadowMap[f]=J,r.pointShadowMatrix[f]=P.shadow.matrix,A++}r.point[f]=k,f++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(W),k.groundColor.copy(P.groundColor).multiplyScalar(W),r.hemi[y]=k,y++}}b>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=fe.LTC_FLOAT_1,r.rectAreaLTC2=fe.LTC_FLOAT_2):(r.rectAreaLTC1=fe.LTC_HALF_1,r.rectAreaLTC2=fe.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let L=r.hash;(L.sunLength!==p||L.directionalLength!==g||L.pointLength!==f||L.spotLength!==E||L.rectAreaLength!==b||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==T||L.numPointShadows!==A||L.numSpotShadows!==v||L.numSpotMaps!==M||L.numLightProbes!==B)&&(r.sun.length=p,r.directional.length=g,r.spot.length=E,r.rectArea.length=b,r.point.length=f,r.hemi.length=y,r.sunShadow.length=m,r.sunShadowMap.length=m,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.directionalShadowMatrix.length=T,r.pointShadow.length=A,r.pointShadowMap.length=A,r.pointShadowMatrix.length=A,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+M-C,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=C,r.numLightProbes=B,L.sunLength=p,L.directionalLength=g,L.pointLength=f,L.spotLength=E,L.rectAreaLength=b,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=T,L.numPointShadows=A,L.numSpotShadows=v,L.numSpotMaps=M,L.numLightProbes=B,r.version=sv++)}function l(c,h){let d=0,u=0,p=0,m=0,_=0,g=0,f=h.matrixWorldInverse;for(let E=0,b=c.length;E<b;E++){let y=c[E];if(y.isSunLight){let T=r.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),d++}else if(y.isDirectionalLight){let T=r.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(f),u++}else if(y.isSpotLight){let T=r.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(f),m++}else if(y.isRectAreaLight){let T=r.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),s.identity(),n.copy(y.matrixWorld),n.premultiply(f),s.extractRotation(n),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),_++}else if(y.isPointLight){let T=r.point[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let T=r.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:r}}function Rc(e){let t=new lv(e),i=[],r=[],a=[];function n(d){h.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(i,d)}let h={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function cv(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Rc(e),t.set(a,[o])):n>=s.length?(o=new Rc(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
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
}`,dv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],pv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Cc=new dt,ua=new F,so=new F;function fv(e,t,i){let r=new rn,a=new Ae,n=new Ae,s=new ut,o=new od,l=new ld,c={},h=i.maxTextureSize,d={[tr]:Ht,[Ht]:tr,[Yt]:Yt},u=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:hv,fragmentShader:uv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new At;m.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ut(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let f=this.type;this.render=function(A,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===vh&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ea);let C=e.getRenderTarget(),B=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),z=e.state;z.setBlending(pr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let j=f!==this.type;j&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(R=>R.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,R=A.length;P<R;P++){let W=A[P],I=W.shadow;if(I===void 0){Ce("WebGLShadowMap:",W,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;a.copy(I.mapSize);let J=I.getFrameExtents();a.multiply(J),n.copy(I.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/J.x),a.x=n.x*J.x,I.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/J.y),a.y=n.y*J.y,I.mapSize.y=n.y));let k=e.state.buffers.depth.getReversed();if(I.camera._reversedDepth=k,I.map===null||j===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Gr){if(W.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Vt(a.x,a.y,{format:Ri,type:pi,minFilter:wt,magFilter:wt,generateMipmaps:!1}),I.map.texture.name=W.name+".shadowMap",I.map.depthTexture=new or(a.x,a.y,di),I.map.depthTexture.name=W.name+".shadowMapDepth",I.map.depthTexture.format=zi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=St,I.map.depthTexture.magFilter=St}else W.isPointLight?(I.map=new ro(a.x),I.map.depthTexture=new Ll(a.x,ui)):(I.map=new Vt(a.x,a.y),I.map.depthTexture=new or(a.x,a.y,ui)),I.map.depthTexture.name=W.name+".shadowMap",I.map.depthTexture.format=zi,this.type===Ea?(I.map.depthTexture.compareFunction=k?qo:jo,I.map.depthTexture.minFilter=wt,I.map.depthTexture.magFilter=wt):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=St,I.map.depthTexture.magFilter=St);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==a.x||I.map.height!==a.y)&&I.map.setSize(a.x,a.y);let X=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();W.isPointLight!==!0&&I.updateMatrices(W,M);let $=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:M.layers;for(let ve=0;ve<X;ve++){let Z=I.getCamera(ve);if(W.isPointLight){let ee=I.camera,me=I.matrix,be=W.distance||ee.far;be!==ee.far&&(ee.far=be,ee.updateProjectionMatrix()),ua.setFromMatrixPosition(W.matrixWorld),ee.position.copy(ua),so.copy(ee.position),so.add(dv[ve]),ee.up.copy(pv[ve]),ee.lookAt(so),ee.updateMatrixWorld(),me.makeTranslation(-ua.x,-ua.y,-ua.z),Cc.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Cc,ee.coordinateSystem,ee.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)e.setRenderTarget(I.map,ve),e.clear();else{ve===0&&(e.setRenderTarget(I.map),e.clear());let ee=I.getViewport(ve);s.set(n.x*ee.x,n.y*ee.y,n.x*ee.z,n.y*ee.w),z.viewport(s)}r=I.getFrustum(ve),y(v,M,Z,W,$,this.type)}I.isPointLightShadow!==!0&&this.type===Gr&&E(I,M),I.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(C,B,L)};function E(A,v){let M=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Vt(a.x,a.y,{format:Ri,type:pi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(v,null,M,u,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(v,null,M,p,_,null)}function b(A,v,M,C){let B=null,L=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)B=L;else if(B=M.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=B.uuid,j=v.uuid,P=c[z];P===void 0&&(P={},c[z]=P);let R=P[j];R===void 0&&(R=B.clone(),P[j]=R,v.addEventListener("dispose",T)),B=R}if(B.visible=v.visible,B.wireframe=v.wireframe,C===Gr?B.side=v.shadowSide!==null?v.shadowSide:v.side:B.side=v.shadowSide!==null?v.shadowSide:d[v.side],B.alphaMap=v.alphaMap,B.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,B.map=v.map,B.clipShadows=v.clipShadows,B.clippingPlanes=v.clippingPlanes,B.clipIntersection=v.clipIntersection,B.displacementMap=v.displacementMap,B.displacementScale=v.displacementScale,B.displacementBias=v.displacementBias,B.wireframeLinewidth=v.wireframeLinewidth,B.linewidth=v.linewidth,M.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let z=e.properties.get(B);z.light=M}return B}function y(A,v,M,C,B,L){if(A.visible===!1)return;if(A.layers.test(B)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===Gr)&&(!A.frustumCulled||A.intersectsFrustum(r))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let j=t.update(A),P=A.material;if(Array.isArray(P)){let R=j.groups;for(let W=0,I=R.length;W<I;W++){let J=R[W],k=P[J.materialIndex];if(k&&k.visible){let X=b(A,k,C,L);A.onBeforeShadow(e,A,v,M,j,X,J),e.renderBufferDirect(M,null,j,X,A,J),A.onAfterShadow(e,A,v,M,j,X,J)}}}else if(P.visible){let R=b(A,P,C,L);A.onBeforeShadow(e,A,v,M,j,R,null),e.renderBufferDirect(M,null,j,R,A,null),A.onAfterShadow(e,A,v,M,j,R,null)}}let z=A.children;for(let j=0,P=z.length;j<P;j++)y(z[j],v,M,C,B,L)}function T(A){A.target.removeEventListener("dispose",T);for(let v in c){let M=c[v],C=A.target.uuid;C in M&&(M[C].dispose(),delete M[C])}}}function mv(e,t){function i(){let N=!1,Y=new ut,te=null,ae=new ut(0,0,0,0);return{setMask:function(de){te!==de&&!N&&(e.colorMask(de,de,de,de),te=de)},setLocked:function(de){N=de},setClear:function(de,ce,Te,re,Ie){Ie===!0&&(de*=re,ce*=re,Te*=re),Y.set(de,ce,Te,re),ae.equals(Y)===!1&&(e.clearColor(de,ce,Te,re),ae.copy(Y))},reset:function(){N=!1,te=null,ae.set(-1,0,0,0)}}}function r(){let N=!1,Y=!1,te=null,ae=null,de=null;return{setReversed:function(ce){if(Y!==ce){let Te=t.get("EXT_clip_control");ce?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),Y=ce;let re=de;de=null,this.setClear(re)}},getReversed:function(){return Y},setTest:function(ce){ce?ne(e.DEPTH_TEST):Oe(e.DEPTH_TEST)},setMask:function(ce){te!==ce&&!N&&(e.depthMask(ce),te=ce)},setFunc:function(ce){if(Y&&(ce=$h[ce]),ae!==ce){switch(ce){case Rn:e.depthFunc(e.NEVER);break;case Cn:e.depthFunc(e.ALWAYS);break;case Pn:e.depthFunc(e.LESS);break;case Vr:e.depthFunc(e.LEQUAL);break;case Nn:e.depthFunc(e.EQUAL);break;case Ln:e.depthFunc(e.GEQUAL);break;case Dn:e.depthFunc(e.GREATER);break;case In:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ae=ce}},setLocked:function(ce){N=ce},setClear:function(ce){de!==ce&&(de=ce,Y&&(ce=1-ce),e.clearDepth(ce))},reset:function(){N=!1,te=null,ae=null,de=null,Y=!1}}}function a(){let N=!1,Y=null,te=null,ae=null,de=null,ce=null,Te=null,re=null,Ie=null;return{setTest:function(Pe){N||(Pe?ne(e.STENCIL_TEST):Oe(e.STENCIL_TEST))},setMask:function(Pe){Y!==Pe&&!N&&(e.stencilMask(Pe),Y=Pe)},setFunc:function(Pe,Ve,xe){(te!==Pe||ae!==Ve||de!==xe)&&(e.stencilFunc(Pe,Ve,xe),te=Pe,ae=Ve,de=xe)},setOp:function(Pe,Ve,xe){(ce!==Pe||Te!==Ve||re!==xe)&&(e.stencilOp(Pe,Ve,xe),ce=Pe,Te=Ve,re=xe)},setLocked:function(Pe){N=Pe},setClear:function(Pe){Ie!==Pe&&(e.clearStencil(Pe),Ie=Pe)},reset:function(){N=!1,Y=null,te=null,ae=null,de=null,ce=null,Te=null,re=null,Ie=null}}}let n=new i,s=new r,o=new a,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,m=[],_=null,g=!1,f=null,E=null,b=null,y=null,T=null,A=null,v=null,M=new Ye(0,0,0),C=0,B=!1,L=null,z=null,j=null,P=null,R=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,J=0,k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),I=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),I=J>=2);let X=null,$={},ve=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),ee=new ut().fromArray(ve),me=new ut().fromArray(Z);function be(N,Y,te,ae){let de=new Uint8Array(4),ce=e.createTexture();e.bindTexture(N,ce),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Te=0;Te<te;Te++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(Y,0,e.RGBA,1,1,ae,0,e.RGBA,e.UNSIGNED_BYTE,de):e.texImage2D(Y+Te,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,de);return ce}let Ee={};Ee[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),Ee[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ee[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ne(e.DEPTH_TEST),s.setFunc(Vr),Ct(!1),rt(Mo),ne(e.CULL_FACE),et(pr);function ne(N){h[N]!==!0&&(e.enable(N),h[N]=!0)}function Oe(N){h[N]!==!1&&(e.disable(N),h[N]=!1)}function Ge(N,Y){return u[N]!==Y?(e.bindFramebuffer(N,Y),u[N]=Y,N===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=Y),N===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=Y),!0):!1}function Re(N,Y){let te=m,ae=!1;if(N){te=p.get(Y),te===void 0&&(te=[],p.set(Y,te));let de=N.textures;if(te.length!==de.length||te[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,Te=de.length;ce<Te;ce++)te[ce]=e.COLOR_ATTACHMENT0+ce;te.length=de.length,ae=!0}}else te[0]!==e.BACK&&(te[0]=e.BACK,ae=!0);ae&&e.drawBuffers(te)}function gt(N){return _!==N?(e.useProgram(N),_=N,!0):!1}let vt={[fr]:e.FUNC_ADD,[xh]:e.FUNC_SUBTRACT,[Sh]:e.FUNC_REVERSE_SUBTRACT};vt[Mh]=e.MIN,vt[yh]=e.MAX;let st={[Eh]:e.ZERO,[bh]:e.ONE,[Th]:e.SRC_COLOR,[bo]:e.SRC_ALPHA,[Nh]:e.SRC_ALPHA_SATURATE,[Ch]:e.DST_COLOR,[Ah]:e.DST_ALPHA,[wh]:e.ONE_MINUS_SRC_COLOR,[To]:e.ONE_MINUS_SRC_ALPHA,[Ph]:e.ONE_MINUS_DST_COLOR,[Rh]:e.ONE_MINUS_DST_ALPHA,[Lh]:e.CONSTANT_COLOR,[Dh]:e.ONE_MINUS_CONSTANT_COLOR,[Ih]:e.CONSTANT_ALPHA,[Uh]:e.ONE_MINUS_CONSTANT_ALPHA};function et(N,Y,te,ae,de,ce,Te,re,Ie,Pe){if(N===pr){g===!0&&(Oe(e.BLEND),g=!1);return}if(g===!1&&(ne(e.BLEND),g=!0),N!==_h){if(N!==f||Pe!==B){if((E!==fr||T!==fr)&&(e.blendEquation(e.FUNC_ADD),E=fr,T=fr),Pe)switch(N){case Hr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ti:e.blendFunc(e.ONE,e.ONE);break;case yo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Eo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Le("WebGLState: Invalid blending: ",N);break}else switch(N){case Hr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ti:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case yo:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eo:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",N);break}b=null,y=null,A=null,v=null,M.set(0,0,0),C=0,f=N,B=Pe}return}de=de||Y,ce=ce||te,Te=Te||ae,(Y!==E||de!==T)&&(e.blendEquationSeparate(vt[Y],vt[de]),E=Y,T=de),(te!==b||ae!==y||ce!==A||Te!==v)&&(e.blendFuncSeparate(st[te],st[ae],st[ce],st[Te]),b=te,y=ae,A=ce,v=Te),(re.equals(M)===!1||Ie!==C)&&(e.blendColor(re.r,re.g,re.b,Ie),M.copy(re),C=Ie),f=N,B=!1}function Ot(N,Y){N.side===Yt?Oe(e.CULL_FACE):ne(e.CULL_FACE);let te=N.side===Ht;Y&&(te=!te),Ct(te),N.blending===Hr&&N.transparent===!1?et(pr):et(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),n.setMask(N.colorWrite);let ae=N.stencilWrite;o.setTest(ae),ae&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Pt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):Oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(N){L!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),L=N)}function rt(N){N!==mh?(ne(e.CULL_FACE),N!==z&&(N===Mo?e.cullFace(e.BACK):N===gh?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Oe(e.CULL_FACE),z=N}function _t(N){N!==j&&(I&&e.lineWidth(N),j=N)}function Pt(N,Y,te){N?(ne(e.POLYGON_OFFSET_FILL),(P!==Y||R!==te)&&(P=Y,R=te,s.getReversed()&&(Y=-Y,te=-te),e.polygonOffset(Y,te))):Oe(e.POLYGON_OFFSET_FILL)}function Nt(N){N?ne(e.SCISSOR_TEST):Oe(e.SCISSOR_TEST)}function zt(N){N===void 0&&(N=e.TEXTURE0+W-1),X!==N&&(e.activeTexture(N),X=N)}function O(N,Y,te){te===void 0&&(X===null?te=e.TEXTURE0+W-1:te=X);let ae=$[te];ae===void 0&&(ae={type:void 0,texture:void 0},$[te]=ae),(ae.type!==N||ae.texture!==Y)&&(X!==te&&(e.activeTexture(te),X=te),e.bindTexture(N,Y||Ee[N]),ae.type=N,ae.texture=Y)}function Tt(){let N=$[X];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function We(){try{e.compressedTexImage2D(...arguments)}catch(N){Le("WebGLState:",N)}}function ct(){try{e.compressedTexImage3D(...arguments)}catch(N){Le("WebGLState:",N)}}function ue(){try{e.texSubImage2D(...arguments)}catch(N){Le("WebGLState:",N)}}function Xe(){try{e.texSubImage3D(...arguments)}catch(N){Le("WebGLState:",N)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Le("WebGLState:",N)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Le("WebGLState:",N)}}function ot(){try{e.texStorage2D(...arguments)}catch(N){Le("WebGLState:",N)}}function w(){try{e.texStorage3D(...arguments)}catch(N){Le("WebGLState:",N)}}function x(){try{e.texImage2D(...arguments)}catch(N){Le("WebGLState:",N)}}function H(){try{e.texImage3D(...arguments)}catch(N){Le("WebGLState:",N)}}function ie(N){return d[N]!==void 0?d[N]:e.getParameter(N)}function K(N,Y){d[N]!==Y&&(e.pixelStorei(N,Y),d[N]=Y)}function se(N){ee.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),ee.copy(N))}function le(N){me.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),me.copy(N))}function U(N,Y){let te=c.get(Y);te===void 0&&(te=new WeakMap,c.set(Y,te));let ae=te.get(N);ae===void 0&&(ae=e.getUniformBlockIndex(Y,N.name),e.uniformBlockBinding(Y,ae,ae),te.set(N,ae))}function Q(N,Y,te){let ae=c.get(Y).get(N);l[ae]!==te&&(e.bindBufferBase(e.UNIFORM_BUFFER,ae,te),l[ae]=te)}function ge(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},X=null,$={},u={},l={},p=new WeakMap,m=[],_=null,g=!1,f=null,E=null,b=null,y=null,T=null,A=null,v=null,M=new Ye(0,0,0),C=0,B=!1,L=null,z=null,j=null,P=null,R=null,ee.set(0,0,e.canvas.width,e.canvas.height),me.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:ne,disable:Oe,bindFramebuffer:Ge,drawBuffers:Re,useProgram:gt,setBlending:et,setMaterial:Ot,setFlipSided:Ct,setCullFace:rt,setLineWidth:_t,setPolygonOffset:Pt,setScissorTest:Nt,activeTexture:zt,bindTexture:O,unbindTexture:Tt,compressedTexImage2D:We,compressedTexImage3D:ct,texImage2D:x,texImage3D:H,pixelStorei:K,getParameter:ie,updateUBOMapping:U,uniformBlockBinding:Q,texStorage2D:ot,texStorage3D:w,texSubImage2D:ue,texSubImage3D:Xe,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ne,scissor:se,viewport:le,reset:ge}}function gv(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,_=new FinalizationRegistry(w=>m.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,x){return g?new OffscreenCanvas(w,x):Ua("canvas")}function E(w,x,H){let ie=1,K=ot(w);if((K.width>H||K.height>H)&&(ie=H/Math.max(K.width,K.height)),ie<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let se=Math.floor(ie*K.width),le=Math.floor(ie*K.height);u===void 0&&(u=f(se,le));let U=x?f(se,le):u;return U.width=se,U.height=le,U.getContext("2d").drawImage(w,0,0,se,le),Ce("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+se+"x"+le+")."),U}else return"data"in w&&Ce("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function b(w){return w.generateMipmaps}function y(w){e.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(w,x,H,ie,K,se=!1){if(w!==null){if(e[w]!==void 0)return e[w];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let le;ie&&(le=t.get("EXT_texture_norm16"),le||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=x;if(x===e.RED&&(H===e.FLOAT&&(U=e.R32F),H===e.HALF_FLOAT&&(U=e.R16F),H===e.UNSIGNED_BYTE&&(U=e.R8),H===e.UNSIGNED_SHORT&&le&&(U=le.R16_EXT),H===e.SHORT&&le&&(U=le.R16_SNORM_EXT)),x===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(U=e.R8UI),H===e.UNSIGNED_SHORT&&(U=e.R16UI),H===e.UNSIGNED_INT&&(U=e.R32UI),H===e.BYTE&&(U=e.R8I),H===e.SHORT&&(U=e.R16I),H===e.INT&&(U=e.R32I)),x===e.RG&&(H===e.FLOAT&&(U=e.RG32F),H===e.HALF_FLOAT&&(U=e.RG16F),H===e.UNSIGNED_BYTE&&(U=e.RG8),H===e.UNSIGNED_SHORT&&le&&(U=le.RG16_EXT),H===e.SHORT&&le&&(U=le.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(U=e.RG8UI),H===e.UNSIGNED_SHORT&&(U=e.RG16UI),H===e.UNSIGNED_INT&&(U=e.RG32UI),H===e.BYTE&&(U=e.RG8I),H===e.SHORT&&(U=e.RG16I),H===e.INT&&(U=e.RG32I)),x===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(U=e.RGB8UI),H===e.UNSIGNED_SHORT&&(U=e.RGB16UI),H===e.UNSIGNED_INT&&(U=e.RGB32UI),H===e.BYTE&&(U=e.RGB8I),H===e.SHORT&&(U=e.RGB16I),H===e.INT&&(U=e.RGB32I)),x===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(U=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(U=e.RGBA16UI),H===e.UNSIGNED_INT&&(U=e.RGBA32UI),H===e.BYTE&&(U=e.RGBA8I),H===e.SHORT&&(U=e.RGBA16I),H===e.INT&&(U=e.RGBA32I)),x===e.RGB&&(H===e.UNSIGNED_SHORT&&le&&(U=le.RGB16_EXT),H===e.SHORT&&le&&(U=le.RGB16_SNORM_EXT),H===e.UNSIGNED_INT_5_9_9_9_REV&&(U=e.RGB9_E5),H===e.UNSIGNED_INT_10F_11F_11F_REV&&(U=e.R11F_G11F_B10F)),x===e.RGBA){let Q=se?Da:He.getTransfer(K);H===e.FLOAT&&(U=e.RGBA32F),H===e.HALF_FLOAT&&(U=e.RGBA16F),H===e.UNSIGNED_BYTE&&(U=Q===Ze?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT&&le&&(U=le.RGBA16_EXT),H===e.SHORT&&le&&(U=le.RGBA16_SNORM_EXT),H===e.UNSIGNED_SHORT_4_4_4_4&&(U=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(U=e.RGB5_A1)}return(U===e.R16F||U===e.R32F||U===e.RG16F||U===e.RG32F||U===e.RGBA16F||U===e.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function v(w,x){let H;return w?x===null||x===ui||x===vr?H=e.DEPTH24_STENCIL8:x===di?H=e.DEPTH32F_STENCIL8:x===Xr&&(H=e.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ui||x===vr?H=e.DEPTH_COMPONENT24:x===di?H=e.DEPTH_COMPONENT32F:x===Xr&&(H=e.DEPTH_COMPONENT16),H}function M(w,x){return b(w)===!0||w.isFramebufferTexture&&w.minFilter!==St&&w.minFilter!==wt?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function C(w){let x=new WeakRef(w);r.get(w).__ref=x,m.add(x),_.register(w,x,x)}function B(w){let x=r.get(w).__ref;x!==void 0&&(m.delete(x),_.unregister(x))}function L(w){j(w.target)}function z(w){P(w.target)}function j(w){w.removeEventListener("dispose",L),B(w),W(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function P(w){w.removeEventListener("dispose",z),B(w),J(w)}function R(){for(let w of m){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?P(x):j(x))}m.clear(),d.clear()}function W(w){let x=r.get(w);if(x.__webglInit===void 0)return;let H=w.source,ie=p.get(H);if(ie){let K=ie[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&I(w),Object.keys(ie).length===0&&p.delete(H)}r.remove(w)}function I(w){let x=r.get(w);e.deleteTexture(x.__webglTexture);let H=w.source,ie=p.get(H);delete ie[x.__cacheKey],s.memory.textures--}function J(w){let x=r.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let H=w.depthTexture;if(H&&H.renderTarget===w&&j(H),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let se=0;se<x.__webglFramebuffer[K].length;se++)e.deleteFramebuffer(x.__webglFramebuffer[K][se]);else e.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)e.deleteFramebuffer(x.__webglFramebuffer[K]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ie=w.textures;for(let K=0,se=ie.length;K<se;K++){let le=r.get(ie[K]);le.__webglTexture&&(e.deleteTexture(le.__webglTexture),s.memory.textures--),r.remove(ie[K])}r.remove(w)}let k=0;function X(){k=0}function $(){return k}function ve(w){k=w}function Z(){let w=k;return w>=a.maxTextures&&Ce("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+a.maxTextures),k+=1,w}function ee(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function me(w,x){let H=r.get(w);if(w.isVideoTexture&&Me(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&H.__version!==w.version){let ie=w.image;if(ie===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(H,w,x);return}}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+x)}function be(w,x){let H=r.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){Ot(H,w,x);return}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+x)}function Ee(w,x){let H=r.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){Ot(H,w,x);return}i.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+x)}function ne(w,x){let H=r.get(w);if(w.version>0&&H.__version!==w.version){Ct(H,w,x);return}i.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+x)}let Oe={[gr]:e.REPEAT,[Ai]:e.CLAMP_TO_EDGE,[Fn]:e.MIRRORED_REPEAT},Ge={[St]:e.NEAREST,[Bh]:e.NEAREST_MIPMAP_NEAREST,[ba]:e.NEAREST_MIPMAP_LINEAR,[wt]:e.LINEAR,[Bn]:e.LINEAR_MIPMAP_NEAREST,[hi]:e.LINEAR_MIPMAP_LINEAR},Re={[Hh]:e.NEVER,[Yo]:e.ALWAYS,[Vh]:e.LESS,[jo]:e.LEQUAL,[Wh]:e.EQUAL,[qo]:e.GEQUAL,[Xh]:e.GREATER,[jh]:e.NOTEQUAL};function gt(w,x){if(x.type===di&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===wt||x.magFilter===Bn||x.magFilter===ba||x.magFilter===hi||x.minFilter===wt||x.minFilter===Bn||x.minFilter===ba||x.minFilter===hi)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,Oe[x.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,Oe[x.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,Oe[x.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,Ge[x.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,Ge[x.minFilter]),x.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Re[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===St||x.minFilter!==ba&&x.minFilter!==hi||x.type===di&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||r.get(x).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),r.get(x).__currentAnisotropy=x.anisotropy}}}function vt(w,x){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",L),C(x));let ie=x.source,K=p.get(ie);K===void 0&&(K={},p.set(ie,K));let se=ee(x);if(se!==w.__cacheKey){K[se]===void 0&&(K[se]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,H=!0),K[se].usedTimes++;let le=K[w.__cacheKey];le!==void 0&&(K[w.__cacheKey].usedTimes--,le.usedTimes===0&&I(x)),w.__cacheKey=se,w.__webglTexture=K[se].texture}return H}function st(w,x,H){return Math.floor(Math.floor(w/H)/x)}function et(w,x,H,ie){let K=w.updateRanges;if(K.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,H,ie,x.data);else{K.sort((ge,N)=>ge.start-N.start);let se=0;for(let ge=1;ge<K.length;ge++){let N=K[se],Y=K[ge],te=N.start+N.count,ae=st(Y.start,x.width,4),de=st(N.start,x.width,4);Y.start<=te+1&&ae===de&&st(Y.start+Y.count-1,x.width,4)===ae?N.count=Math.max(N.count,Y.start+Y.count-N.start):(++se,K[se]=Y)}K.length=se+1;let le=i.getParameter(e.UNPACK_ROW_LENGTH),U=i.getParameter(e.UNPACK_SKIP_PIXELS),Q=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let ge=0,N=K.length;ge<N;ge++){let Y=K[ge],te=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),de=te%x.width,ce=Math.floor(te/x.width),Te=ae;i.pixelStorei(e.UNPACK_SKIP_PIXELS,de),i.pixelStorei(e.UNPACK_SKIP_ROWS,ce),i.texSubImage2D(e.TEXTURE_2D,0,de,ce,Te,1,H,ie,x.data)}w.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,le),i.pixelStorei(e.UNPACK_SKIP_PIXELS,U),i.pixelStorei(e.UNPACK_SKIP_ROWS,Q)}}function Ot(w,x,H){let ie=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ie=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ie=e.TEXTURE_3D);let K=vt(w,x),se=x.source;i.bindTexture(ie,w.__webglTexture,e.TEXTURE0+H);let le=r.get(se);if(se.version!==le.__version||K===!0){if(i.activeTexture(e.TEXTURE0+H),!(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)){let re=He.getPrimaries(He.workingColorSpace),Ie=x.colorSpace===Gi?null:He.getPrimaries(x.colorSpace),Pe=x.colorSpace===Gi||re===Ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}i.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let U=E(x.image,!1,a.maxTextureSize);U=Ne(x,U);let Q=n.convert(x.format,x.colorSpace),ge=n.convert(x.type),N=A(x.internalFormat,Q,ge,x.normalized,x.colorSpace,x.isVideoTexture);gt(ie,x);let Y,te=x.mipmaps,ae=x.isVideoTexture!==!0,de=le.__version===void 0||K===!0,ce=se.dataReady,Te=M(x,U);if(x.isDepthTexture)N=v(x.format===ki,x.type),de&&(ae?i.texStorage2D(e.TEXTURE_2D,1,N,U.width,U.height):i.texImage2D(e.TEXTURE_2D,0,N,U.width,U.height,0,Q,ge,null));else if(x.isDataTexture)if(te.length>0){ae&&de&&i.texStorage2D(e.TEXTURE_2D,Te,N,te[0].width,te[0].height);for(let re=0,Ie=te.length;re<Ie;re++)Y=te[re],ae?ce&&i.texSubImage2D(e.TEXTURE_2D,re,0,0,Y.width,Y.height,Q,ge,Y.data):i.texImage2D(e.TEXTURE_2D,re,N,Y.width,Y.height,0,Q,ge,Y.data);x.generateMipmaps=!1}else ae?(de&&i.texStorage2D(e.TEXTURE_2D,Te,N,U.width,U.height),ce&&et(x,U,Q,ge)):i.texImage2D(e.TEXTURE_2D,0,N,U.width,U.height,0,Q,ge,U.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&de&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Te,N,te[0].width,te[0].height,U.depth);for(let re=0,Ie=te.length;re<Ie;re++)if(Y=te[re],x.format!==fi)if(Q!==null)if(ae){if(ce)if(x.layerUpdates.size>0){let Pe=Jl(Y.width,Y.height,x.format,x.type);for(let Ve of x.layerUpdates){let xe=Y.data.subarray(Ve*Pe/Y.data.BYTES_PER_ELEMENT,(Ve+1)*Pe/Y.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,Ve,Y.width,Y.height,1,Q,xe)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,U.depth,Q,Y.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,re,N,Y.width,Y.height,U.depth,0,Y.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ce&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,U.depth,Q,ge,Y.data):i.texImage3D(e.TEXTURE_2D_ARRAY,re,N,Y.width,Y.height,U.depth,0,Q,ge,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&de&&i.texStorage2D(e.TEXTURE_2D,Te,N,te[0].width,te[0].height);for(let re=0,Ie=te.length;re<Ie;re++)Y=te[re],x.format!==fi?Q!==null?ae?ce&&i.compressedTexSubImage2D(e.TEXTURE_2D,re,0,0,Y.width,Y.height,Q,Y.data):i.compressedTexImage2D(e.TEXTURE_2D,re,N,Y.width,Y.height,0,Y.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ce&&i.texSubImage2D(e.TEXTURE_2D,re,0,0,Y.width,Y.height,Q,ge,Y.data):i.texImage2D(e.TEXTURE_2D,re,N,Y.width,Y.height,0,Q,ge,Y.data)}else if(x.isDataArrayTexture)if(ae){if(de&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Te,N,U.width,U.height,U.depth),ce)if(x.layerUpdates.size>0){let re=Jl(U.width,U.height,x.format,x.type);for(let Ie of x.layerUpdates){let Pe=U.data.subarray(Ie*re/U.data.BYTES_PER_ELEMENT,(Ie+1)*re/U.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ie,U.width,U.height,1,Q,ge,Pe)}x.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,Q,ge,U.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,N,U.width,U.height,U.depth,0,Q,ge,U.data);else if(x.isData3DTexture)ae?(de&&i.texStorage3D(e.TEXTURE_3D,Te,N,U.width,U.height,U.depth),ce&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,Q,ge,U.data)):i.texImage3D(e.TEXTURE_3D,0,N,U.width,U.height,U.depth,0,Q,ge,U.data);else if(x.isFramebufferTexture){if(de)if(ae)i.texStorage2D(e.TEXTURE_2D,Te,N,U.width,U.height);else{let re=U.width,Ie=U.height;for(let Pe=0;Pe<Te;Pe++)i.texImage2D(e.TEXTURE_2D,Pe,N,re,Ie,0,Q,ge,null),re>>=1,Ie>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){let re=e.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),U.parentNode!==re){re.appendChild(U),d.add(x),re.onpaint=Ie=>{let Pe=Ie.changedElements;for(let Ve of d)Pe.includes(Ve.image)&&(Ve.needsUpdate=!0)},re.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,U);else{let Ie=e.RGBA,Pe=e.RGBA,Ve=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ie,Pe,Ve,U)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(te.length>0){if(ae&&de){let re=ot(te[0]);i.texStorage2D(e.TEXTURE_2D,Te,N,re.width,re.height)}for(let re=0,Ie=te.length;re<Ie;re++)Y=te[re],ae?ce&&i.texSubImage2D(e.TEXTURE_2D,re,0,0,Q,ge,Y):i.texImage2D(e.TEXTURE_2D,re,N,Q,ge,Y);x.generateMipmaps=!1}else if(ae){if(de){let re=ot(U);i.texStorage2D(e.TEXTURE_2D,Te,N,re.width,re.height)}ce&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Q,ge,U)}else i.texImage2D(e.TEXTURE_2D,0,N,Q,ge,U);b(x)&&x.mipmapsAutoUpdate===!0&&y(ie),le.__version=se.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Ct(w,x,H){if(x.image.length!==6)return;let ie=vt(w,x),K=x.source;i.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+H);let se=r.get(K);if(K.version!==se.__version||ie===!0){i.activeTexture(e.TEXTURE0+H);let le=He.getPrimaries(He.workingColorSpace),U=x.colorSpace===Gi?null:He.getPrimaries(x.colorSpace),Q=x.colorSpace===Gi||le===U?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=x.isCompressedTexture||x.image[0].isCompressedTexture,N=x.image[0]&&x.image[0].isDataTexture,Y=[];for(let xe=0;xe<6;xe++)!ge&&!N?Y[xe]=E(x.image[xe],!0,a.maxCubemapSize):Y[xe]=N?x.image[xe].image:x.image[xe],Y[xe]=Ne(x,Y[xe]);let te=Y[0],ae=n.convert(x.format,x.colorSpace),de=n.convert(x.type),ce=A(x.internalFormat,ae,de,x.normalized,x.colorSpace),Te=x.isVideoTexture!==!0,re=se.__version===void 0||ie===!0,Ie=K.dataReady,Pe=M(x,te);gt(e.TEXTURE_CUBE_MAP,x);let Ve;if(x.isDepthTexture){if(ce=v(x.format===ki,x.type),re)if(Te)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,ce,te.width,te.height);else for(let xe=0;xe<6;xe++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,te.width,te.height,0,ae,de,null)}else if(ge){Te&&re&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,ce,te.width,te.height);for(let xe=0;xe<6;xe++){Ve=Y[xe].mipmaps;for(let at=0;at<Ve.length;at++){let nt=Ve[at];x.format!==fi?ae!==null?Te?Ie&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at,0,0,nt.width,nt.height,ae,nt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at,ce,nt.width,nt.height,0,nt.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at,0,0,nt.width,nt.height,ae,de,nt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at,ce,nt.width,nt.height,0,ae,de,nt.data)}}}else{if(Ve=x.mipmaps,Te&&re){Ve.length>0&&Pe++;let xe=ot(Y[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,ce,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(N){Te?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Y[xe].width,Y[xe].height,ae,de,Y[xe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,Y[xe].width,Y[xe].height,0,ae,de,Y[xe].data);for(let at=0;at<Ve.length;at++){let nt=Ve[at].image[xe].image;Te?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at+1,0,0,nt.width,nt.height,ae,de,nt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at+1,ce,nt.width,nt.height,0,ae,de,nt.data)}}else{Te?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ae,de,Y[xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,ae,de,Y[xe]);for(let at=0;at<Ve.length;at++){let nt=Ve[at];Te?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at+1,0,0,ae,de,nt.image[xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at+1,ce,ae,de,nt.image[xe])}}}b(x)&&x.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),se.__version=K.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function rt(w,x,H,ie,K,se){let le=n.convert(H.format,H.colorSpace),U=n.convert(H.type),Q=A(H.internalFormat,le,U,H.normalized,H.colorSpace),ge=r.get(x),N=r.get(H);if(N.__renderTarget=x,!ge.__hasExternalTextures){let Y=Math.max(1,x.width>>se),te=Math.max(1,x.height>>se);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?i.texImage3D(K,se,Q,Y,te,x.depth,0,le,U,null):i.texImage2D(K,se,Q,Y,te,0,le,U,null)}i.bindFramebuffer(e.FRAMEBUFFER,w),Xe(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,K,N.__webglTexture,0,ue(x)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ie,K,N.__webglTexture,se),i.bindFramebuffer(e.FRAMEBUFFER,null)}function _t(w,x,H){if(e.bindRenderbuffer(e.RENDERBUFFER,w),x.depthBuffer){let ie=x.depthTexture,K=ie&&ie.isDepthTexture?ie.type:null,se=v(x.stencilBuffer,K),le=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Xe(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(x),se,x.width,x.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(x),se,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,se,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,w)}else{let ie=x.textures;for(let K=0;K<ie.length;K++){let se=ie[K],le=n.convert(se.format,se.colorSpace),U=n.convert(se.type),Q=A(se.internalFormat,le,U,se.normalized,se.colorSpace);Xe(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(x),Q,x.width,x.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(x),Q,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,Q,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Pt(w,x,H){let ie=x.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=r.get(x.depthTexture);K.__renderTarget=x;let se=ie?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||se.width!==x.width||se.height!==x.height)&&(se.width=x.width,se.height=x.height,x.depthTexture.needsUpdate=!0),ie?ne(x.depthTexture,0):me(x.depthTexture,0);let le=K.__webglTexture,U=ue(x),Q=ie?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,ge=x.depthTexture.format===ki?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===zi)Xe(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,Q,le,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,ge,Q,le,0);else if(x.depthTexture.format===ki)Xe(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,Q,le,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,ge,Q,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(w){let x=r.get(w),H=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let ie=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ie){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ie.removeEventListener("dispose",K)};ie.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=ie}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(H)for(let ie=0;ie<6;ie++)Pt(x.__webglFramebuffer[ie],w,ie);else w.texture.mipmaps.length>0?Pt(x.__webglFramebuffer[0],w,0):Pt(x.__webglFramebuffer,w,0);else if(H){x.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[ie]),x.__webglDepthbuffer[ie]===void 0)x.__webglDepthbuffer[ie]=e.createRenderbuffer(),_t(x.__webglDepthbuffer[ie],w,!1);else{let K=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,se),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,se)}}else if(w.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),_t(x.__webglDepthbuffer,w,!1);else{let ie=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,K)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function zt(w,x,H){let ie=r.get(w);x!==void 0&&rt(ie.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&Nt(w)}function O(w){let x=w.texture,H=r.get(w),ie=r.get(x);w.addEventListener("dispose",z),C(w);let K=w.textures,se=w.isWebGLCubeRenderTarget===!0,le=K.length>1;if(le||(ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture()),ie.__version=x.version,s.memory.textures++),se){H.__webglFramebuffer=[];for(let U=0;U<6;U++)if(x.mipmaps.length>0){H.__webglFramebuffer[U]=[];for(let Q=0;Q<x.mipmaps.length;Q++)H.__webglFramebuffer[U][Q]=e.createFramebuffer()}else H.__webglFramebuffer[U]=e.createFramebuffer()}else{if(x.mipmaps.length>0){H.__webglFramebuffer=[];for(let U=0;U<x.mipmaps.length;U++)H.__webglFramebuffer[U]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(le)for(let U=0,Q=K.length;U<Q;U++){let ge=r.get(K[U]);ge.__webglTexture===void 0&&(ge.__webglTexture=e.createTexture(),s.memory.textures++)}if(w.samples>0&&Xe(w)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let U=0;U<K.length;U++){let Q=K[U];H.__webglColorRenderbuffer[U]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[U]);let ge=n.convert(Q.format,Q.colorSpace),N=n.convert(Q.type),Y=A(Q.internalFormat,ge,N,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),te=ue(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,te,Y,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.RENDERBUFFER,H.__webglColorRenderbuffer[U])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),_t(H.__webglDepthRenderbuffer,w,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(se){i.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),gt(e.TEXTURE_CUBE_MAP,x);for(let U=0;U<6;U++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)rt(H.__webglFramebuffer[U][Q],w,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,Q);else rt(H.__webglFramebuffer[U],w,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);b(x)?y(e.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),i.unbindTexture()}else if(le){for(let U=0,Q=K.length;U<Q;U++){let ge=K[U],N=r.get(ge),Y=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(Y,N.__webglTexture),gt(Y,ge),rt(H.__webglFramebuffer,w,ge,e.COLOR_ATTACHMENT0+U,Y,0),b(ge)&&y(Y)}i.unbindTexture()}else{let U=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(U=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(U,ie.__webglTexture),gt(U,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)rt(H.__webglFramebuffer[Q],w,x,e.COLOR_ATTACHMENT0,U,Q);else rt(H.__webglFramebuffer,w,x,e.COLOR_ATTACHMENT0,U,0);b(x)?y(U):x.mipmaps.length>0&&e.texParameteri(U,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),i.unbindTexture()}w.depthBuffer&&Nt(w)}function Tt(w){let x=w.textures;for(let H=0,ie=x.length;H<ie;H++){let K=x[H];if(b(K)&&K.mipmapsAutoUpdate===!0){let se=T(w),le=r.get(K).__webglTexture;i.bindTexture(se,le),y(se),i.unbindTexture()}}}let We=[];function ct(w){if(w.samples>0){if(Xe(w)===!1){let x=w.textures,H=w.width,ie=w.height,K=e.COLOR_BUFFER_BIT,se=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=r.get(w),U=x.length>1;if(U)for(let Q=0;Q<x.length;Q++)i.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Q=0;Q<x.length;Q++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),U){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,le.__webglColorRenderbuffer[Q]);let ge=r.get(x[Q]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ge,0)}e.blitFramebuffer(0,0,H,ie,0,0,H,ie,K,e.NEAREST),l===!0&&(We.length=0,We.push(e.COLOR_ATTACHMENT0+Q),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&We.push(se),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,We))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),U)for(let Q=0;Q<x.length;Q++){i.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,le.__webglColorRenderbuffer[Q]);let ge=r.get(x[Q]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.TEXTURE_2D,ge,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function ue(w){return Math.min(a.maxSamples,w.samples)}function Xe(w){let x=r.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Me(w){let x=s.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Ne(w,x){let H=w.colorSpace,ie=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==La&&H!==Gi&&(He.getTransfer(H)===Ze?(ie!==fi||K!==Kt)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",H)),x}function ot(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=ve,this.setTexture2D=me,this.setTexture2DArray=be,this.setTexture3D=Ee,this.setTextureCube=ne,this.rebindTextures=zt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Xe,this.dispose=R}function vv(e,t){function i(r,a=Gi){let n,s=He.getTransfer(a);if(r===Kt)return e.UNSIGNED_BYTE;if(r===kn)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Gn)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Fo)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Bo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Uo)return e.BYTE;if(r===Oo)return e.SHORT;if(r===Xr)return e.UNSIGNED_SHORT;if(r===zn)return e.INT;if(r===ui)return e.UNSIGNED_INT;if(r===di)return e.FLOAT;if(r===pi)return e.HALF_FLOAT;if(r===zo)return e.ALPHA;if(r===ko)return e.RGB;if(r===fi)return e.RGBA;if(r===zi)return e.DEPTH_COMPONENT;if(r===ki)return e.DEPTH_STENCIL;if(r===Hn)return e.RED;if(r===Vn)return e.RED_INTEGER;if(r===Ri)return e.RG;if(r===Wn)return e.RG_INTEGER;if(r===Xn)return e.RGBA_INTEGER;if(r===Ta||r===wa||r===Aa||r===Ra)if(s===Ze)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Ta)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===wa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Aa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ra)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Ta)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===wa)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Aa)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ra)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===jn||r===qn||r===Yn||r===Kn)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===jn)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===qn)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Yn)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Kn)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Zn||r===Jn||r===$n||r===Qn||r===es||r===Ca||r===ts)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Zn||r===Jn)return s===Ze?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===$n)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Qn)return n.COMPRESSED_R11_EAC;if(r===es)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Ca)return n.COMPRESSED_RG11_EAC;if(r===ts)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===is||r===rs||r===as||r===ns||r===ss||r===os||r===ls||r===cs||r===hs||r===us||r===ds||r===ps||r===fs||r===ms)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===is)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===rs)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===as)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ns)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ss)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===os)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ls)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===cs)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===hs)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===us)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ds)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ps)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===fs)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ms)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===gs||r===vs||r===_s)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===gs)return s===Ze?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vs)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===_s)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===xs||r===Ss||r===Pa||r===Ms)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===xs)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Ss)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Pa)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ms)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===vr?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,Sv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Dl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mt({vertexShader:_v,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mv=class extends ir{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,p=null,m=typeof XRWebGLBinding<"u",_=new Sv,g={},f=t.getContextAttributes(),E=null,b=null,y=[],T=[],A=new Ae,v=null,M=null,C=new ni;C.viewport=new ut;let B=new ni;B.viewport=new ut;let L=[C,B],z=new Ed,j=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=y[Z];return ee===void 0&&(ee=new Ds,y[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=y[Z];return ee===void 0&&(ee=new Ds,y[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=y[Z];return ee===void 0&&(ee=new Ds,y[Z]=ee),ee.getHandSpace()};function R(Z){let ee=T.indexOf(Z.inputSource);if(ee===-1)return;let me=y[ee];me!==void 0&&(me.update(Z.inputSource,Z.frame,l||n),me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",I);for(let Z=0;Z<y.length;Z++){let ee=T[Z];ee!==null&&(T[Z]=null,y[Z].disconnect(ee))}j=null,P=null,_.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(E),u=null,d=null,h=null,r=null,b=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(A.width,A.height,!1),M!==null){let Z=M.camera;Z.fov=M.fov,Z.zoom=M.zoom,Z.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){s=Z,i.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",W),r.addEventListener("inputsourceschange",I),f.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(A),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,me=null,be=null;f.depth&&(be=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=f.stencil?ki:zi,me=f.stencil?vr:ui);let Ee={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(Ee),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Vt(d.textureWidth,d.textureHeight,{format:fi,type:Kt,depthTexture:new or(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Vt(u.framebufferWidth,u.framebufferHeight,{format:fi,type:Kt,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),ve.setContext(r),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function I(Z){for(let ee=0;ee<Z.removed.length;ee++){let me=Z.removed[ee],be=T.indexOf(me);be>=0&&(T[be]=null,y[be].disconnect(me))}for(let ee=0;ee<Z.added.length;ee++){let me=Z.added[ee],be=T.indexOf(me);if(be===-1){for(let ne=0;ne<y.length;ne++)if(ne>=T.length){T.push(me),be=ne;break}else if(T[ne]===null){T[ne]=me,be=ne;break}if(be===-1)break}let Ee=y[be];Ee&&Ee.connect(me)}}function J(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ee=Z.near,me=Z.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(me=_.depthFar)),z.near=B.near=C.near=ee,z.far=B.far=C.far=me,(j!==z.near||P!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),j=z.near,P=z.far),z.layers.mask=Z.layers.mask|6,C.layers.mask=z.layers.mask&-5,B.layers.mask=z.layers.mask&-3;let be=Z.parent,Ee=z.cameras;J(z,be);for(let ne=0;ne<Ee.length;ne++)J(Ee[ne],be);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),M===null&&Z.isPerspectiveCamera&&(M={camera:Z,fov:Z.fov,zoom:Z.zoom}),k(Z,z,be)};function k(Z,ee,me){me===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy(me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=qr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(Z){o=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(z)},this.getCameraTexture=function(Z){return g[Z]};let X=null;function $(Z,ee){if(c=ee.getViewerPose(l||n),p=ee,c!==null){let me=c.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let be=!1;me.length!==z.cameras.length&&(z.cameras.length=0,be=!0);for(let ne=0;ne<me.length;ne++){let Oe=me[ne],Ge=null;if(u!==null)Ge=u.getViewport(Oe);else{let gt=h.getViewSubImage(d,Oe);Ge=gt.viewport,ne===0&&(e.setRenderTargetTextures(b,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(b))}let Re=L[ne];Re===void 0&&(Re=new ni,Re.layers.enable(ne),Re.viewport=new ut,L[ne]=Re),Re.matrix.fromArray(Oe.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Oe.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),ne===0&&(z.matrix.copy(Re.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),be===!0&&z.cameras.push(Re)}let Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){h=i.getBinding();let ne=h.getDepthInformation(me[0]);ne&&ne.isValid&&ne.texture&&_.init(ne,r.renderState)}if(Ee&&Ee.includes("camera-access")&&m){e.state.unbindTexture(),h=i.getBinding();for(let ne=0;ne<me.length;ne++){let Oe=me[ne].camera;if(Oe){let Ge=g[Oe];Ge||(Ge=new Dl,g[Oe]=Ge);let Re=h.getCameraImage(Oe);Ge.sourceTexture=Re}}}}for(let me=0;me<y.length;me++){let be=T[me],Ee=y[me];be!==null&&Ee!==void 0&&Ee.update(be,ee,l||n)}X&&X(Z,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),p=null}let ve=new $l;ve.setAnimationLoop($),this.setAnimationLoop=function(Z){X=Z},this.dispose=function(){}}},yv=new dt,Pc=new Ue;Pc.set(-1,0,0,0,1,0,0,0,1);function Ev(e,t){function i(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function r(g,f){f.color.getRGB(g.fogColor.value,Gl(e)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function a(g,f,E,b,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?n(g,f):f.isMeshLambertMaterial?(n(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(n(g,f),d(g,f)):f.isMeshPhongMaterial?(n(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(n(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(n(g,f),m(g,f)):f.isMeshDepthMaterial?n(g,f):f.isMeshDistanceMaterial?(n(g,f),_(g,f)):f.isMeshNormalMaterial?n(g,f):f.isLineBasicMaterial?(s(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,E,b):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,i(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,i(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,i(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ht&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,i(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ht&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,i(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,i(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let E=t.get(f),b=E.envMap,y=E.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pc),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,g.aoMapTransform))}function s(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,i(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,E,b){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*E,g.scale.value=b*.5,f.map&&(g.map.value=f.map,i(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,i(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,i(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,i(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,E){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,i(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ht&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){let E=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function bv(e,t,i,r){let a={},n={};function s(E,b){let y=b.program;r.uniformBlockBinding(E,y,a[E.id])}function o(E,b){let y=a[E.id];y===void 0&&(m(E),y=l(E),a[E.id]=y,E.addEventListener("dispose",g));let T=b.program;r.updateUBOMapping(E,T);let A=t.render.frame;n[E.id]!==A&&(c(E),n[E.id]=A)}function l(E){let b=e.createBuffer(),y=E.__size,T=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,y,T),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function c(E){let b=a[E.id],y=E.uniforms,T=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let A=0,v=y.length;A<v;A++){let M=y[A];if(Array.isArray(M))for(let C=0,B=M.length;C<B;C++)h(M[C],A,C,T);else h(M,A,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(E,b,y,T){if(u(E,b,y,T)===!0){let A=E.__offset,v=E.value;if(Array.isArray(v)){let M=0;for(let C=0;C<v.length;C++){let B=v[C],L=_(B,!0);d(B,E.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,E.__data)}}function d(E,b,y){typeof E=="number"||typeof E=="boolean"?b[y]=E:E.isMatrix3?(b[y]=E.elements[0],b[y+1]=E.elements[1],b[y+2]=E.elements[2],b[y+3]=0,b[y+4]=E.elements[3],b[y+5]=E.elements[4],b[y+6]=E.elements[5],b[y+7]=0,b[y+8]=E.elements[6],b[y+9]=E.elements[7],b[y+10]=E.elements[8],b[y+11]=0):ArrayBuffer.isView(E)?b.set(E.subarray(0,b.length-y),y):E.toArray(b,y)}function u(E,b,y,T){let A=E.value,v=b+"_"+y;if(Array.isArray(A)){T[v]===void 0&&(T[v]=[]);let M=T[v],C=!1;for(let B=0;B<A.length;B++)p(A[B],M,B)===!0&&(C=!0);return C}return p(A,T,v)}function p(E,b,y){if(b[y]===void 0)return typeof E=="number"||typeof E=="boolean"?b[y]=E:ArrayBuffer.isView(E)?b[y]=E.slice():b[y]=E.clone(),!0;{let T=b[y];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return b[y]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(T.equals(E)===!1)return T.copy(E),!0}}return!1}function m(E){let b=E.uniforms,y=0,T=16;for(let v=0,M=b.length;v<M;v++){let C=Array.isArray(b[v])?b[v]:[b[v]];for(let B=0,L=C.length;B<L;B++){let z=C[B],j=Array.isArray(z.value)?z.value:[z.value],P=Array.isArray(b[v])||Array.isArray(z.value),R=y;for(let I=0,J=j.length;I<J;I++){let k=j[I],X=_(k,P),$=y%T,ve=$%X.boundary,Z=$+ve;y+=ve,Z!==0&&T-Z<X.storage&&(y+=T-Z),I===0&&(R=y),y+=X.storage}let W=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new W((y-R)/Float32Array.BYTES_PER_ELEMENT),z.__offset=R}}let A=y%T;return A>0&&(y+=T-A),E.__size=y,E.__cache={},this}function _(E,b){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=16,y.storage=48):E.isMatrix4?(y.boundary=16,y.storage=64):E.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(y.boundary=16,y.storage=E.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",E),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(E){let b=E.target;b.removeEventListener("dispose",g),e.deleteBuffer(a[b.id]),delete a[b.id],delete n[b.id]}function f(){for(let E in a)e.deleteBuffer(a[E]);a={},n={}}return{bind:s,update:o,dispose:f}}var Tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function wv(){return Si===null&&(Si=new en(Tv,16,16,Ri,pi),Si.name="DFG_LUT",Si.minFilter=wt,Si.magFilter=wt,Si.wrapS=Ai,Si.wrapT=Ai,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}
const __roseShaders=Object.freeze({"Nc":"uniform float time,open;\nuniform vec4 breath;\nattribute vec3 bud,budN;\nuniform vec3 warmLamp;\n#ifdef SPARK\nattribute vec2 blade;\nuniform bool capture;\nuniform vec2 resolution;\nuniform float peak,light,dissolve;\nvarying vec3 gleam;\n#else\nuniform vec2 blade;\nattribute float sideCode;\nvarying vec3 normalV,eye,local,fromCenter;\nvarying vec2 coords;\nvarying float edgeCode;\n#endif\nvoid main(){\n  float b=.038+.165*blade.x+.018*blade.y+.027*uv.y;\n  float c=breath.x-.524*blade.x-.064*blade.y;\n  float d=.5-.5*cos(c-.16*sin(c));\n  float e=.0053*(1.-.92*blade.x)*uv.y*uv.y;\n  float a=smoothstep(b,.745+.052*blade.x,open-e*breath.y*d);\n  float f=a*(1.-.075*blade.x);\n  vec3 p=mix(bud,position,f);\n  p.y+=.13*a*(1.-a)*uv.y+.017*uv.y*uv.y*sin(time*.57+blade.y*4.)*a;\n  vec4 mv=modelViewMatrix*vec4(p,1.);\n  vec3 g=mat3(modelViewMatrix)*(p-vec3(0.,1.32,0.));\n#ifdef SPARK\n  float h=float(GLINT_COUNT);\n  float i=mod(float(gl_VertexID)*5.,h);\n  float j=abs(mod(time*.87-i+.5*h,h)-.5*h);\n  vec3 k=normalize(normalMatrix*mix(budN,normal,f));\n  vec3 l=normalize(-mv.xyz);\n  float m=abs(dot(k,l));\n  float o=smoothstep(.06,.94,dot(normalize(g),warmLamp));\n  float q=max(dot(reflect(-l,k),warmLamp),1.-m);\n  float r=(1.-smoothstep(.03,.67,j))*smoothstep(.15,.81,q+.28*o);\n  r*=1.-smoothstep(0.,.16,dissolve);\n  gl_PointSize=clamp((.009+.023*r)*min(resolution.x,resolution.y),2.,76.);\n  gleam=mix(vec3(.57,.91,1.),vec3(1.,.72,.44),o)*r*light*(.92+.36*o+.28*peak);\n  mv.z+=.006;\n  if(capture||r<.002){\n    gl_Position=vec4(2.,2.,2.,1.);\n    return;\n  }\n#else\n  vec3 n=mix(budN,normal,f);\n  normalV=normalMatrix*n;\n  eye= -mv.xyz;\n  local=p;\n  fromCenter=g;\n  coords=uv;\n  edgeCode=sideCode;\n#endif\n  gl_Position=projectionMatrix*mv;\n}\n","Rv":"uniform vec2 resolution,blade,clipPlanes;\nuniform vec3 lamp,warmLamp,pointer,backlight;\nuniform vec3 petalTint,refractionTint,edgeTint;\nuniform float grade,goldStrength,clarity,dissolve;\nuniform vec4 breath;\nuniform float time,peak,charge,light,petalId,sweep,pulse,ignite,gather;\nuniform bool maskPass,capture;\nuniform sampler2D frontId,backplate,mineral,behindDepth;\nvarying vec3 normalV,eye,local,fromCenter;\nvarying vec2 coords;\nvarying float edgeCode;\nfloat e(float d,float w){\n  float a=d/w;\n  return 1./(1.+a*a);\n}\nconst vec3 ice=vec3(.42,.86,1.);\nconst vec3 gold=vec3(1.,.54,.27);\nvec3 f(vec3 ray,float exposed){\n  exposed*=goldStrength;\n  float h=dot(ray,normalize(vec3(-.38,.77,.43)))-.51;\n  float i=dot(ray,vec3(.88,.13,-.45))+.19;\n  float j=dot(ray,warmLamp);\n  float k=dot(ray,normalize(vec3(-warmLamp.y,warmLamp.x,.18)));\n  float l=ray.y+.78;\n  vec3 c=vec3(.09,.24,.51)*(.43*e(h,.23)+.44*e(i,.13));\n  c+=vec3(.74,.90,1.)*(1.18*e(h,.021)+.51*e(h-.064,.009));\n  c+=ice*(.85*e(i,.025)+.49*e(i+.058,.007));\n  c+=vec3(.33,.66,1.)*(1.32*e(1.-dot(ray,lamp),.032)+.36*e(ray.y-.41,.053));\n  c+=gold*exposed*(1.19*e(l,.042)+1.38*e(l+.098,.012));\n  c+=gold*exposed*smoothstep(.32,.86,j)*(.71*e(k,.12)+2.9*e(k,.033)+1.19*e(k-.092,.011));\n  c+=vec3(1.,.84,.67)*exposed*3.2*e(1.-j,.016);\n  return c;\n}\nvoid main(){\n  float m=0.;\n  if(dissolve>0.){\n    vec2 uv=coords*vec2(87.,122.)+blade.y*17.;\n    vec2 o=vec2(sin(uv.y*.39),cos(uv.x*.56));\n    float q=fract(sin(dot(floor(uv*1.57+o),vec2(12.13,71.37)))*1731.4);\n    float s=.5+.25*sin(uv.x*.20+uv.y*.18)+.25*sin(uv.y*.32-uv.x*.11);\n    float A=.01+.35*clamp(1.-local.y/2.65,0.,1.)+.071*mix(s,q,.42);\n    m=smoothstep(A-.022,A+.039,dissolve);\n    if(m>.995||(capture&&m>.66))discard;\n  }\n  if(maskPass){\n    gl_FragColor=vec4(petalId/255.,0.,0.,1.);\n    return;\n  }\n  if(capture&&abs(texelFetch(frontId,ivec2(gl_FragCoord.xy),0).r*255.-petalId)<.5)discard;\n  float x=coords.x*2.-1.,t=coords.y,seed=blade.y;\n  float B=mix(1.15,1.75,grade);\n  float C=min(1.-t,(1.-abs(x))*.58);\n  float D=1.-smoothstep(.0,.0018+fwidth(C),C);\n  float E=1.-smoothstep(0.,.016,C);\n  float F=step(.0001,edgeCode)*step(edgeCode,.9999);\n  float G=smoothstep(.0,.87,t);\n  vec3 v=normalize(eye);\n  vec3 H=faceforward(normalize(normalV),-v,normalize(normalV));\n  vec3 I=normalize(cross(dFdx(-eye),dFdy(-eye)));\n  vec3 J=normalize(dFdy(eye)*dFdx(coords.y)-dFdx(eye)*dFdy(coords.y)+vec3(1.e-10));\n  vec3 K=normalize(cross(H,J));\n  float u=x+.042*sin(4.6*t+seed*5.+x*2.2)+.09*sin(3.1*x)*t;\n  vec2 L=vec2(u*.337,t*.71)+vec2(.5+seed*.099,.135-.09*seed);\n  vec2 M=vec2(dot(v,J),dot(v,K));\n  vec3 N=texture2D(mineral,L).rgb;\n  vec3 O=texture2D(mineral,vec2(1.-L.y,L.x)+.047*M).rgb;\n  float P=sin(13.*u+2.*t)+.37*sin(37.*u-t)+.16*sin(81.*u+6.*t);\n  float q=sin(227.*u+2.*sin(8.*x+5.*t));\n  float Q=.27+.62*smoothstep(.22,.92,abs(x))+.12*smoothstep(.73,.96,t);\n  float R=(N.g-.82*O.g)*Q;\n  vec3 n=normalize(mix(H,I,.13+.74*F));\n  n=normalize(n+J*(.014*P+.001*q+.12*R+.024*Q*N.r)+K*(.08*O.g-.041*N.g)*Q);\n  vec3 S=mix(sign(x)*J,K,step(1.-t,(1.-abs(x))*.58));\n  n=normalize(n+.51*E*E*S);\n  n=faceforward(n,-v,n);\n  float nv=clamp(dot(n,v),0.,1.);\n  float T=.047+.953*pow(1.-nv,4.5);\n  vec3 ray=reflect(-v,n),through=refract(-v,n,.655);\n  vec3 U=normalize(mix(H,I,.32)+J*(.081*sin(6.*t+3.*x)+.19*R));\n  vec3 V=reflect(through,U);\n  float W=(.013+.072*(1.-t*t)*(.98-.74*x*x))/(.39+.61*nv);\n  float X=1.-smoothstep(.13,1.76,length(local.xz));\n  float Y=smoothstep(.12,.88,warmLamp.z);\n  vec3 Z=normalize(fromCenter);\n  float a0=smoothstep(-.04,.89,dot(Z,warmLamp));\n  float b0=smoothstep(-.06,.88,dot(Z,backlight));\n  float c0=smoothstep(.24,.87,t)*(.16+.84*(1.-X))*(.33+.67*a0);\n  c0*=1.-Y*(.23+.57*X);\n  vec3 d0=exp(-vec3(4.7,1.76,.55)*W*(.69+X*1.51)*(2.-clarity));\n  float e0=clamp(.5+.5*dot(n,warmLamp),0.,1.);\n  float f0=pow(1.-nv,1.44);\n  vec3 g0=f(ray,c0),secondary=f(V,c0)*d0;\n  float h0=pow(max(dot(n,normalize(vec3(-.47,.29,.69))),0.),6.);\n  vec3 i0=vec3(.012,.039,.115)*(.37+.58*G+.71*h0);\n  i0+=g0*(.22+.57*T+.17*E)*(.65+.35*d0);\n  i0+=secondary*(.094+.098*nv+.022*P);\n  i0+=vec3(.015,.28,.83)*(.089+.22*h0+.20*X)*(.17+.83*G);\n  if(!capture){\n    vec2 uv=gl_FragCoord.xy/resolution;\n    vec2 j0=vec2(resolution.y/resolution.x,1.);\n    float z=texture2D(behindDepth,uv).r;\n    float k0=clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,z);\n    float l0=max(0.,k0-eye.z);\n    float m0=1.-smoothstep(.006,.145,l0);\n    vec2 n0=(through.xy+v.xy)*j0*W*(.51+.28*R);\n    vec2 o0=n0*(.042+.055*f0+.055*E+.039*b0);\n    vec3 p0=vec3(texture2D(backplate,uv+n0-o0).r,texture2D(backplate,uv+n0).g,texture2D(backplate,uv+n0+o0).b);\n    i0+=p0*d0*(.59+.26*nv)*(1.-T)*clarity;\n    i0*=1.-vec3(.47,.41,.26)*m0*(.41+.59*X)*(1.-E);\n    vec2 p=(uv-pointer.xy)/j0;\n    i0+=pointer.z*exp(-dot(p,p)*66.)*(ice*(.054+.19*E)+.21*g0);\n  }\n  float q0=dot(ray,warmLamp);\n  float r0=pow(.5+.5*sin(7.*x+6.*seed+ray.y*2.+time*.29),4.);\n  float s0=e(q0-.63,.065)*c0;\n  float t0=pow(max(dot(reflect(-v,I),warmLamp),0.),7.);\n  float u0=clamp(.62*s0+.56*e0*e0+.42*f0+.18*r0,0.,1.);\n  vec3 v0=mix(ice,vec3(1.,.78,.58),smoothstep(.18,.72,u0*c0));\n  float w0=sin(4.75*local.x+3.7*local.z+4.1*V.x+time*.19)+.81*cos(local.y*3.4+V.y*2.8-time*.16);\n  float x0=w0+.32*sin(5.1*through.y+3.7*u+time*.37+seed)+.23*sin(8.*t+4.8*V.y-time*.32);\n  float y0=max(.038,.64*fwidth(x0));\n  float z0=e(x0,y0);\n  vec3 A0=vec3(e(x0-.036,y0),z0,e(x0+.048,y0));\n  i0+=A0*ice*(.11+.39*r0+.24*E)*(.038/y0);\n  float B0=u+.11*sin(3.8*t+seed*6.1+2.*x)+.047*x0+.06*M.x;\n  float C0=sin(12.8*B0+seed*3.7+2.1*t*t);\n  float D0=max(.098,.74*fwidth(C0));\n  float E0=e(C0,D0)*(.098/D0);\n  float F0=6.283185*(t+.094*B0+.17*seed)-1.28*time+.26*x0;\n  float G0=pow(.5+.5*cos(F0),5.);\n  float H0=(.14+.86*G0)*(.73+.27*r0)*smoothstep(.04,.47,t);\n  float I0=.66+.14*breath.z+.79*ignite+.45*gather+.39*peak;\n  vec3 J0=mix(vec3(.03,.42,1.),vec3(.29,.94,1.),G0);\n  i0+=J0*H0*I0*(.51*E0+.64*N.r+.22*O.r+.12*z0);\n  i0+=v0*(D*(.066+.28*r0)+F*(.067+.35*u0)+.052*E);\n  i0+=v0*Q*(N.r*(.18+.64*u0)+O.r*.30+N.g*.45+O.g*.21);\n  i0+=v0*(N.b+O.b*.58)*(.58+1.32*r0);\n  i0+=ice*e(sin(u*64.+sin(7.*x+5.*t)),.055)*(.032+.10*r0)*(.6+.4*P);\n  i0*=.36+.66*G;\n  i0*=.71+.19*nv+.14*sin(7.*n.x+5.*n.y+seed);\n  i0+=vec3(.06,.55,1.)*X*G*(.036+.095*peak+.17*charge);\n  i0+=ice*e(dot(V,normalize(vec3(.70,.5,-.52)))-.55,.045)*(.19+.36*X)*G;\n  i0.gb*=1.+.05*breath.z*X*G;\n  float K0=smoothstep(.30,.95,dot(n,warmLamp)+.42*f0);\n  float j=smoothstep(-.24,.95,dot(through,warmLamp)+.61*f0);\n  float L0=c0*(.18*K0+.74*t0+.21*s0+.19*r0*f0);\n  vec3 M0=gold*L0*(.24+.49*a0);\n  M0+=B*vec3(1.,.74,.45)*E*c0*u0*(.29+1.34*K0);\n  float N0=j*a0*c0*G;\n  M0+=gold*N0*(.18+B*(1.92*E+.80*e(C,.010))+.89*N.g);\n  M0+=vec3(1.,.74,.49)*N0*pow(r0,4.)*(.35+1.42*D);\n  float O0=pow(max(0.,dot(n,normalize(vec3(.36,-.23,.84)))),8.);\n  i0+=vec3(.054,.65,1.)*O0*(.04+.43*X)*G;\n  float P0=e(dot(ray,normalize(vec3(-.53,.26,.83)))-.93,.032);\n  i0+=vec3(.04,.58,1.)*P0*(.22+.58*X)*G;\n  float Q0=dot(ray,normalize(vec3(warmLamp.x,warmLamp.y,-.22)));\n  float R0=pow(max(0.,Q0),4.)+e(dot(n,warmLamp)-.44,.094);\n  float S0=a0*c0*smoothstep(.67,1.,t);\n  M0+=gold*S0*R0*(.25+B*(E*2.2+D*.87));\n  M0+=vec3(1.,.63,.35)*t0*c0*(.18+.38*N.g);\n  float T0=e(C,.017)+.28*e(C,.067);\n  float U0=a0*a0*G*(1.-.75*X);\n  M0+=B*gold*U0*T0*(.48+.43*K0+.26*r0);\n  i0+=vec3(.13,.72,1.)*X*G*(.15*T0+.24*e(x0,.12));\n  vec3 V0=reflect(-v,H);\n  vec3 W0=normalize(vec3(-warmLamp.y,warmLamp.x,.26));\n  float X0=dot(fromCenter,W0)+.14*dot(V0,W0)-.31*sin(time*.57+seed*.36);\n  float Y0=e(X0,.155)*(.24+.76*a0);\n  float Z0=e(C,.009+min(.012,.55*fwidth(C)))+.24*e(C,.046);\n  float a1=pow(max(dot(ray,backlight),0.),12.);\n  float b1=b0*G*(1.-.59*a0)*(.74+.26*r0);\n  float c1=dot(through,backlight)+.47*f0-.89;\n  vec3 d1=vec3(e(c1+.024,.032),e(c1,.032),e(c1-.036,.032));\n  i0+=b1*(vec3(.36,.86,1.)*(.51*Z0+.28*f0+.15*a1)+d1*vec3(.19,.27,.46)*(.25+.75*E));\n  float e1=smoothstep(-.25,.95,dot(V0,warmLamp));\n  float f1=Y0*G*(.53+.86*e1+.22*f0);\n  vec3 g1=mix(vec3(.56,.83,1.),vec3(1.,.71,.37),.26+.74*a0);\n  M0+=g1*f1*(.96*Z0+.19*E+.095*K0)*mix(1.,B,a0);\n  i0+=M0*goldStrength;\n  vec3 h1=vec3(1.,.66,.31)*goldStrength;\n  float i1=X*G*(.17+.83*a0)*(.40+.60*e1);\n  float j1=e(dot(V,warmLamp)-.64,.076);\n  float k1=i1*(.34+.66*K0)+U0*E;\n  i0.b*=1.-.23*min(1.,k1*Z0);\n  i0+=h1*i1*(.32*Z0+.083*j1*d0);\n  float l1=e(X0+.69*cos(breath.x),.19);\n  i0+=h1*breath.w*G*l1*(.25+.75*a0)*(.47*Z0+.055*f0);\n  float m1=e(length(local-vec3(0.,2.13,0.))*.58-pulse*2.5,.21);\n  i0+=vec3(.13,.47,.62)*m1*peak*G*(.19+.76*Z0+.27*z0);\n  i0+=vec3(.05,.29,.55)*X*G*(.44*ignite+.18*gather)*(.56+.44*z0);\n  float n1=.27+.31*(1.-blade.x)+.17*fromCenter.x+.08*fromCenter.y+.06*seed;\n  float o1=e(sweep-n1,.062)*smoothstep(0.,.12,sweep)*(1.-smoothstep(.83,1.,sweep));\n  i0+=goldStrength*vec3(1.,.55,.21)*o1*G*(B*1.31*Z0+.12*f0+.065*K0)*(1.-.48*X);\n  float p1=G*(.38+.62*u0)*(.51+.49*K0);\n  float q1=p1*(1.18*Z0+.48*e(C,.028)+.17*z0)*goldStrength;\n  vec3 r1=i0*vec3(1.,.81,.76)+vec3(.07,.012,.041)*max(i0.b-i0.r,0.);\n  r1+=vec3(1.,.54,.14)*q1;\n  r1.gb*=1.-vec2(.17,.52)*min(1.,q1+o1*G*.53*goldStrength);\n  float s1=smoothstep(-.06,.12,r1.b-r1.r)*(1.-smoothstep(.055,.46,q1))*(1.-smoothstep(.45,.98,r1.r))*(1.-.73*charge);\n  r1+=s1*vec3(-.07*r1.r,.05*r1.g,.155*r1.b+.032*G);\n  i0=mix(i0,r1,grade);\n  float t1=max(0.,i0.b-i0.r);\n  float u1=max(0.,i0.r-i0.b);\n  float v1=clamp(.21+.34*z0+.25*G0+.23*f0+.28*X,0.,.82);\n  float w1=t1*(1.34-.69*v1)+.17*min(i0.r,i0.b);\n  float x1=t1*.61*v1+min(i0.b,i0.g)*(.09+.29*z0+.21*X);\n  float y1=u1*1.24+min(i0.r,i0.b)*min(.68,q1+E*.32);\n  i0+=w1*(petalTint-vec3(40.,91.,218.)/255.)+x1*(refractionTint-vec3(87.,206.,255.)/255.)+y1*(edgeTint-vec3(255.,210.,150.)/255.);\n  i0=max(i0,vec3(0.));\n  i0=i0/(1.+.70*max(i0-.51,vec3(0.)));\n  i0*=light;\n  if(dissolve>0.){\n    float z1=smoothstep(.04,.32,dissolve);\n    i0+=mix(petalTint,refractionTint,.68)*z1*(.29+.26*z0+.46*Z0);\n    i0+=mix(refractionTint,edgeTint,.54)*sin(3.14159*m)*(.63+.36*Z0);\n    if(!capture)i0=mix(i0,texture2D(backplate,gl_FragCoord.xy/resolution).rgb,m);\n  }\n  gl_FragColor=vec4(i0,1.);\n}\n","Uv":"varying vec3 world,eye;\nvarying float distanceBack;\n#ifdef MINERAL\nuniform bool capture;\nattribute vec3 ore;\nvarying vec3 crystal;\nvarying vec2 facet;\n#endif\nvoid main(){\n  world=position;\n  vec4 p=modelViewMatrix*vec4(position,1.);\n  eye= -p.xyz;\n  distanceBack= -dot(position.xz,vec2(modelViewMatrix[0][2],modelViewMatrix[2][2]));\n#ifdef MINERAL\n  if(capture){\n    gl_Position=vec4(2.,2.,2.,1.);\n    return;\n  }\n  crystal=ore;\n  facet=uv;\n#endif\n  gl_Position=projectionMatrix*p;\n}\n","Dc":"uniform sampler2D strata;\nuniform float time,light,charge,peak,open;\nuniform float grade,birth,dissolve;\nuniform vec3 edgeTint,petalTint;\nvarying vec3 world,eye;\nvarying float distanceBack;\nfloat noiseAt(vec2 p){\n  return texture2D(strata,p/128.).r;\n}\nfloat haze(){\n  float high=smoothstep(.28,.74,viewMatrix[1][2]);\n  return smoothstep(.23,4.5+1.7*high,distanceBack);\n}\nvec3 horizonTint(){\n  return mix(vec3(.59,.55,.75),vec3(.13,.112,.121),grade);\n}\nvec3 reflectedEdge(){\n  return mix(vec3(1.,.72,.55),vec3(1.,.66,.32),grade)+.5*(edgeTint-vec3(255.,210.,150.)/255.);\n}\nvec3 soften(vec3 c){\n  float excess=max(max(c.r,c.g),c.b)-.46;\n  return c/(1.+.99*max(0.,excess));\n}\n","Bv":"varying vec2 offset;\nuniform float birth,dissolve;\nvoid main(){\n  float d=dot(offset,offset);\n  gl_FragColor=vec4(.044,.047,.15,.49*exp(-3.7*d)*(1.-smoothstep(.66,1.,d))*smoothstep(1.16,2.09,birth)*(1.-smoothstep(.39,.86,dissolve)));\n}\n","Hv":"varying vec3 gaze,N;\nvarying vec2 tex;\nvarying float height,front;\nuniform float light,time,peak,charge,grade,birth,dissolve;\nuniform vec3 lamp,warmLamp,petalTint,refractionTint,edgeTint;\nuniform vec2 resolution;\nuniform sampler2D backplate,mineral;\nuniform bool capture;\nfloat a(float d,float thickness){\n  float aa=max(.0001,.75*fwidth(d));\n  return 1.-smoothstep(0.,aa+thickness,abs(d));\n}\nfloat e(vec2 q){\n  vec2 f=floor(q);\n  float h=fract(sin(dot(f,vec2(21.37,57.84)))*157.61);\n  vec2 i=fract(q)-.25-.5*fract(h*vec2(7.,39.));\n  float j=pow(.5+.5*sin(31.*h+1.5*time),4.);\n  return smoothstep(.73,.99,h)*exp(-50.*dot(i,i))*(.31+j);\n}\nvoid main(){\n  vec3 k=vec3(1.,.72,.52)+.65*(edgeTint-vec3(255.,210.,150.)/255.);\n  vec3 l=vec3(.52,.84,1.)+.53*(refractionTint-vec3(87.,206.,255.)/255.);\n  vec3 m=petalTint-vec3(40.,91.,218.)/255.;\n  vec3 v=normalize(gaze);\n  vec3 o=normalize(cross(dFdx(-gaze),dFdy(-gaze)));\n  vec3 p=faceforward(normalize(N),-v,normalize(N));\n  bool w=tex.x>5.5;\n  bool A=tex.x<1.5||w;\n  bool B= !A&&tex.x<3.5;\n  if(B&&front<0.)discard;\n  float C=0.;\n  if(dissolve>0.){\n    vec2 f=floor(tex*vec2(46.,B?155.:69.));\n    float D=fract(sin(dot(f,vec2(31.71,57.21)))*1652.4);\n    float E=.20+.46*clamp(1.-height/3.48,0.,1.)+.06*D;\n    C=smoothstep(E-.016,E+.046,dissolve);\n    if(C>.995||(capture&&C>.55))discard;\n  }\n  if(capture&& !w&&A)discard;\n  vec3 n=normalize(mix(o,p,A?.91:.18));\n  vec3 r=reflect(-v,n);\n  float F=pow(max(dot(r,lamp),0.),36.);\n  float G=pow(1.-clamp(dot(n,v),0.,1.),2.);\n  float H=exp(-46.*pow(abs(.66*r.x-.41*r.y+.5*r.z-.37),2.));\n  float I=exp(-52.*pow(abs(.56*r.y+.58*r.z+.22),2.));\n  float t=tex.y;\n  vec3 c=vec3(.04,.067,.16)+vec3(.11,.17,.23)*(.5+.5*r.y);\n  if(A){\n    float u=(tex.x-(w?6.:0.))*2.-1.,x=abs(u);\n    float J=a(u,.022*(1.-t));\n    float K=a(1.-x,.014);\n    float L=7.4*(t-(.21*x+.047*x*x)*sin(2.8*t+.13))+.17*sin(8.*t)+.19*sign(u);\n    float M=a(sin(3.14159*L),.052)*(1.-smoothstep(.19,.54,fwidth(L)));\n    float O=a(sin(3.14159*(L*2.+1.67*x)),.048)*smoothstep(.26,.74,x);\n    float P=(M+.31*O)*smoothstep(.04,.15,x)*(1.-smoothstep(.79,1.,x));\n    float Q=pow(max(dot(r,warmLamp),0.),9.);\n    float R=smoothstep(.04,.86,.52+.42*r.x+.23*sin(9.*t+time*.42));\n    vec3 S=mix(l,k,R);\n    vec3 T=texture2D(mineral,vec2(.51+.28*u,.16+.66*t)+.026*r.xy).rgb;\n    float U=dot(r,vec3(.74,.54,-.4))+.22*lamp.x-.17;\n    float V=smoothstep(.32,.94,dot(n,warmLamp)+.4*G);\n    c=vec3(.018,.067,.16)+vec3(.053,.21,.36)*(.49+.46*r.y+.32*I);\n    c+=.72*c.b*m;\n    c+=l*(.14*I+.16*G+.19*F+.14*P+.28*J+.18*a(U,.044));\n    c+=S*(.36*K+.12*P+.15*J+.38*T.r+.17*T.g);\n    c+=k*(.13*H+.32*Q+.25*K*R+.5*T.b);\n    c+=k*V*(.53*K+.2*J+.17*smoothstep(.74,1.,t));\n    c*=w?.79:1.;\n    if(birth<3.84){\n      float W=front-.18*x;\n      c+=mix(l,edgeTint,.36)*exp(-48.*W*W)*(.11+.52*J+.37*P+.2*K);\n    }\n  }\n  else{\n    c+=.55*c.b*m;\n    float s=tex.x-(B?2.:4.);\n    float X=a(sin(3.14159*s*(B?10.:7.)),.034);\n    float Y=sin(31.416*s+6.*t+r.y*4.);\n    c+=l*(.11+.24*I+.24*G+.14*X+.08*Y);\n    c+=k*(.32*H+.49*F+.25*X*H);\n    c+=k*e(vec2(s,t)*(B?vec2(11.,34.):vec2(5.,10.)));\n    c+=vec3(.45,.29,.19)*exp(-abs(height)*7.4);\n    if(birth<3.12){\n      float d=front*(B?24.:4.);\n      float Z=exp(-d*d)*(1.-smoothstep(2.81,3.12,birth));\n      c+=mix(refractionTint,edgeTint,.27)*Z*(.38+.32*G+.18*X);\n    }\n  }\n  if(!capture){\n    vec2 a0=n.xy*(A?.017:.022)*vec2(resolution.y/resolution.x,1.);\n    vec3 b0=texture2D(backplate,gl_FragCoord.xy/resolution+a0).rgb;\n    c+=b0*(A?.24:.21)*(.64+G);\n    if(height<.25){\n      vec3 c0=texture2D(backplate,gl_FragCoord.xy/resolution).rgb;\n      c=mix(c,c0+vec3(.11,.06,.018),grade*(1.-smoothstep(.015,.23,height)));\n    }\n  }\n  if(birth<1.94&&B){\n    float d0=1.-smoothstep(1.52,1.94,birth);\n    c*=1.-d0*vec3(.4,.32,.21);\n  }\n  c*=light*(1.+.19*peak+.11*charge);\n  if(C>0.){\n    c+=mix(refractionTint,edgeTint,.5)*sin(3.14159*C)*.47;\n    if(!capture)c=mix(c,texture2D(backplate,gl_FragCoord.xy/resolution).rgb,C);\n  }\n  gl_FragColor=vec4(c,1.);\n}\n","co":"uniform float phase,time,peak,light,charge,open,gather;\nuniform float grade,galaxyLevel,birth;\nuniform vec3 petalTint,refractionTint,edgeTint;\nuniform bool capture;\nuniform vec2 resolution;\nuniform vec3 pointer;\nfloat dilation(){\n  return.85*(.96+.04*open+.068*peak-.034*charge-.078*gather);\n}\nvec3 orbitPoint(vec2 p,float lift){\n  return vec3(p.x,.33+.322*p.x+lift,p.y);\n}\nvec3 disc(vec2 p){\n  float banks=smoothstep(.56,2.75,abs(p.x));\n  float lift=.014*p.y+.105*sin(1.32*p.x+.78*p.y-.19*phase)+.077*cos(1.09*p.x-.84*p.y+.15*phase)+banks*.22*sin(.81*p.y-.34*p.x+.11*phase);\n  return orbitPoint(p,lift);\n}\nfloat clearance(vec2 p){\n  float nearArm=smoothstep(-.26,1.38,p.y);\n  float bank=smoothstep(.48,1.95,abs(p.x));\n  return mix(mix(.51,.075,nearArm),1.,bank);\n}\nvec2 rotateBy(vec2 p,float a){\n  float s=sin(a),c=cos(a);\n  return mat2(c,s,-s,c)*p;\n}\n","Yv":"varying vec3 color;\nvarying vec2 sprite;\nvoid main(){\n  vec2 p=gl_PointCoord-.5;\n  float r=dot(p,p);\n  float a;\n  if(sprite.y< -.5){\n    p.x+=.066*p.y;\n    p.y-=.19;\n    float b=dot(p*vec2(1.55,1.),p*vec2(1.55,1.));\n    float c=smoothstep(-.68,.03,p.y)*(1.-smoothstep(-.02,.11,p.y));\n    a=exp(-b*168.)+.32*exp(-b*36.)+c*c*(.52*exp(-p.x*p.x*1100.)+.24*exp(-p.x*p.x*141.));\n  }\n  else{\n    float d=exp(-r*119.)+.22*exp(-r*20.);\n    float e=exp(-min(abs(p.x),abs(p.y))*69.)*(1.-smoothstep(.0,.47,sqrt(r)));\n    float f=.64*exp(-r*22.)+.22*(1.-smoothstep(.087,.16,r));\n    a=mix(d,f,sprite.x)+sprite.y*e*.62;\n  }\n  gl_FragColor=vec4(color,a);\n}\n","Zv":"uniform float time,peak;\nuniform vec4 breath;\nuniform bool capture;\nvarying vec2 flow;\nvarying vec3 viewPoint;\nvarying float weight;\nvoid main(){\n  float k=float(gl_InstanceID);\n  float s=uv.x,v=uv.y*2.-1.;\n  float t=time*(.25-.046*k);\n  float a=5.8*s+3.02*k+t+.22*sin(9.*s-.83*t+2.*k);\n  float b=sin(11.*s-1.6*t+k)+.38*sin(19.*s-1.7*t+4.*k);\n  float c=.12+1.62*pow(s,1.46)+.063*b+.045*peak;\n  c*=1.+.049*breath.z*smoothstep(.06,.58,s);\n  float d=.16+.31*sin(8.*s-t+k);\n  float e=(.22+.28*s)*v*(1.+.035*breath.z);\n  c+=e*sin(d);\n  float h= -.79+.86*s+.117*b+.065*k+e*cos(d);\n  vec3 p=vec3(c*cos(a),h,c*sin(a));\n  flow=vec2(s,v);\n  weight=(1.-.21*k)*(1.-smoothstep(.02,.25,h))*smoothstep(-.93,-.62,h);\n  viewPoint=(modelViewMatrix*vec4(p,1.)).xyz;\n  gl_Position=capture?vec4(2.,2.,2.,1.):projectionMatrix*vec4(viewPoint,1.);\n}\n","Jv":"varying vec2 flow;\nvarying vec3 viewPoint;\nvarying float weight;\nuniform sampler2D vapor;\nuniform float time,light,charge,peak;\nuniform float grade,mistLevel,birth;\nuniform vec3 refractionTint;\nvec2 e(vec2 p){\n  vec2 f=fract(p);\n  return texture2D(vapor,(floor(p)+f*f*(3.-2.*f)+.5)/128.).rg-.5;\n}\nvoid main(){\n  float s=flow.x,v=flow.y;\n  vec3 g=normalize(cross(dFdx(viewPoint),dFdy(viewPoint)));\n  float h=abs(dot(g,normalize(viewPoint)));\n  float i=smoothstep(0.,.23,s)*(1.-smoothstep(.55,1.,s))*smoothstep(2.63,3.86,birth);\n  i*=weight*(1.-smoothstep(.32,1.,abs(v)))*smoothstep(.035,.66,h);\n  if(i<.002)discard;\n  vec2 p=vec2(s*11.2-.31*time,v*2.6-.14*time);\n  vec2 a=e(p);\n  vec2 b=e(p*2.1+a*1.6+vec2(.15*time,18.));\n  vec2 c=e(p*4.3+1.8*b+vec2(13.,-.12*time));\n  vec2 d=e(p*9.1+1.3*c);\n  float f=v+.72*a.x+.37*b.x+.16*c.x+.065*d.x;\n  float j=smoothstep(-.48,.5,.84*a.y+.52*b.y+.25*c.y+.12*d.y);\n  float k=exp(-4.8*f*f);\n  float l=exp(-86.*f*f);\n  float m=f-.24-.3*b.y;\n  float n=exp(-132.*m*m);\n  float o=(.43*k+.37*l+.25*n)*(.16+1.07*j);\n  vec3 q=mix(vec3(.19,.41,1.),vec3(.47,.88,1.),.4+.6*j);\n  q+=.55*(refractionTint-vec3(87.,206.,255.)/255.);\n  q*=mix(vec3(1.),vec3(1.15,.86,.57),grade);\n  gl_FragColor=vec4(q,o*i*light*mistLevel*(.45+.085*charge+.05*peak));\n}\n","Qv":"uniform bool capture;\nuniform float time,light,gather,inflow,release;\nuniform float birth,stemProgress,budScale,dissolve;\nuniform vec3 heartWorld,tipWorld,petalTint,refractionTint,edgeTint;\nuniform vec2 resolution,heights;\nattribute vec3 grain;\nvarying vec3 radiance;\nvarying float spark;\nvoid main(){\n  gl_Position=vec4(2.,2.,2.,1.);\n  gl_PointSize=1.;\n  spark=0.;\n  bool a=grain.z<0.;\n  bool b=grain.z<.5;\n  bool c=release>0.&&release<1.;\n  float d=smoothstep(.74,1.,dissolve);\n  if(capture||(a&&birth>=3.83&&d<=0.)||(!b&& !c&&gather<=0.))return;\n  float e=position.x,scatter=position.y,jitter=position.z;\n  float g=grain.x,hue=grain.y;\n  vec3 p;\n  float i;\n  if(a){\n    vec3 j=mix(tipWorld,heartWorld,smoothstep(.035,.68,budScale));\n    vec3 k=mix(petalTint,refractionTint,.8);\n    if(grain.z< -2.5){\n      float l=.87+.09*sin(9.1*birth)+.04*cos(15.*birth);\n      float m=l*(1.-smoothstep(.08,.75,budScale));\n      if(d>0.)j=vec3(.016,heights.x,.01);\n      m=mix(m*(1.-smoothstep(0.,.31,dissolve)),.91,d);\n      if(m<.001)return;\n      vec4 mv=modelViewMatrix*vec4(j,1.);\n      mv.z+=.083;\n      gl_Position=projectionMatrix*mv;\n      gl_PointSize=min(248.,resolution.y*(.15+.038*l));\n      radiance=mix(k,vec3(1.),.12)*light*m;\n      spark=1.;\n      return;\n    }\n    else if(grain.z< -1.5){\n      float n=smoothstep(-.48+.66*e,.56+.8*e,birth*(1.-d));\n      if(n>=1.)return;\n      float o=3.14159*step(.5,hue)+6.7*e+2.1*n+.24*scatter;\n      float q=(1.-n)*(.66+1.53*e+.26*jitter);\n      p=vec3(cos(o)*q,heights.x+.056+.15*(.5+g)*sin(n*3.14159)+.048*scatter,sin(o)*q);\n      i=(.28+.49*n)*(1.-smoothstep(.64,.99,n));\n    }\n    else{\n      float r=fract(e+.66*birth);\n      float s=smoothstep(1.05,1.62,birth)*(1.-smoothstep(.05,.98,budScale));\n      float o=3.14159*step(.5,hue)+7.9*r+3.6*birth+.42*scatter;\n      float q=(.048+.31*r+.08*jitter)*s;\n      p=j+vec3(cos(o)*q,-r*.89*s+.044*scatter,sin(o)*q);\n      i=.76*s*smoothstep(0.,.16,r)*(1.-smoothstep(.56,1.,r))*smoothstep(.015,.16,p.y-heights.x);\n    }\n  }\n  else if(b){\n    float h=fract(e+time*(.082+.025*hue));\n    float t=12.7*h-.46*time+.54*sin(8.*h+.28*time)+.49*scatter;\n    float q=.32+.12*sin(8.*h+1.)+.09*jitter+.14*h;\n    p=vec3(cos(t)*q,mix(heights.x,heights.y,h),sin(t)*q);\n    p.x+=.08*sin(10.*h+2.3);\n    p.y+=.084*scatter;\n    float u=smoothstep(.01,.17,h)*(1.-smoothstep(.73,.995,h));\n    float v=.55+.45*sin(24.*h-.78*time+scatter);\n    i=u*(.28+.60*v+.16*gather);\n    if(stemProgress<1.)i*=smoothstep(-.025,.16,tipWorld.y-p.y);\n  }\n  else if(c){\n    float n=(release-.21*e)/.79;\n    if(n<=0.||n>=1.||g<.065)return;\n    float f=1.-pow(1.-n,2.);\n    float w=grain.z+e*6.283185+.23*time+.48*f;\n    float q=.32+f*(1.68+.67*jitter);\n    vec3 A=vec3(cos(w)*q,scatter*(.58+1.31*f)+.32*sin(w)-.68*n,sin(w)*q);\n    p=heartWorld+A;\n    i=.68*smoothstep(0.,.22,n)*(1.-smoothstep(.27,.98,n));\n  }\n  else{\n    float n=(inflow-.48*e)/.52;\n    if(n<=0.||n>=1.)return;\n    float f=smoothstep(0.,1.,n);\n    float w=grain.z+.11*time+2.7*f+.18*scatter+.42*e;\n    float q=3.08+.36*jitter;\n    vec2 B=vec2(cos(w),sin(w))*q;\n    vec3 j=vec3(B.x,.33+.322*B.x+.19*scatter,B.y);\n    p=mix(j,heartWorld,f);\n    p.y+=sin(3.14159*n)*(.38+.29*jitter);\n    i=gather*1.02*smoothstep(0.,.21,n)*(1.-smoothstep(.46,.82,n));\n  }\n  vec4 mv=modelViewMatrix*vec4(p,1.);\n  float C=.5+.5*sin(85.*e+time*(1.1+1.6*hue));\n  float D=resolution.y/720.*clamp(12./ -mv.z,.48,1.85);\n  gl_Position=projectionMatrix*mv;\n  gl_PointSize=max(2.1,(4.1+5.6*g+1.6*C)*D);\n  vec3 E=mix(vec3(.16,.57,1.),vec3(.78,.94,1.),hue);\n  vec3 F=hue>.71?vec3(1.,.75,.48):E;\n  if(birth<4.2){\n    vec3 G=hue>.71?edgeTint:mix(petalTint,refractionTint,.51+.58*hue);\n    F=mix(G,F,smoothstep(3.35,4.2,birth));\n  }\n  i*=grain.z< -1.5?(1.-smoothstep(.12,.44,dissolve)+d):1.-smoothstep(.15,.62,dissolve);\n  radiance=F*light*i*(.32+.68*C)*(.54+.9*g);\n}\n","i0":"varying vec3 radiance;\nvarying float gleam;\nvoid main(){\n  vec2 p=gl_PointCoord-.5;\n  float r=dot(p,p);\n  vec2 q=abs(mat2(.984,.178,-.178,.984)*p);\n  float a=exp(-min(q.x,q.y)*85.)*(1.-smoothstep(.0,.48,sqrt(r)));\n  gl_FragColor=vec4(radiance,exp(-r*91.)+.22*exp(-r*21.)+.52*gleam*a);\n}\n","a0":"uniform float time,light,peak,charge;\nuniform vec2 resolution,heart;\nuniform vec3 parallax;\nuniform bool capture;\nattribute vec3 lens;\nvarying vec3 tint;\nvarying vec2 axis;\nvarying float softness;\nvoid main(){\n  gl_Position=vec4(2.,2.,2.,1.);\n  gl_PointSize=1.;\n  if(capture)return;\n  float a=position.z,seed=lens.x,speed=lens.y;\n  float b=seed*6.283185;\n  float c=fract(position.y+time*(.021+.019*speed+.012*a));\n  float d=resolution.x/resolution.y;\n  float e=.34+.66*a;\n  vec2 uv=vec2(position.x,.09+.82*c);\n  uv.x+=e*(.077*sin(6.2*c+b)+.024*sin(.37*time+b*3.));\n  uv.y+=.017*cos(.31*time+b);\n  uv+=e*vec2(-.064*parallax.x,.062*parallax.y);\n  uv+=(uv-.5)*(.12*e*parallax.z);\n  float f=smoothstep(.06,.22,c)*(1.-smoothstep(.79,.94,c));\n  f*=smoothstep(.14,.23,min(uv.y,1.-uv.y));\n  float g=smoothstep(.16,.29,abs(uv.x-.5));\n  float h=length((uv-heart)*vec2(d,1.));\n  float i=min(.19,.31*d)*(1.+.72*max(parallax.z,0.));\n  g*=smoothstep(i,i+.085*min(1.,d),h);\n  float j=f*g*(.62+.38*sin(.61*time+b*5.));\n  if(j<.002)return;\n  axis=normalize((uv-.5)*vec2(d,1.));\n  softness=a;\n  gl_Position=vec4(uv*2.-1.,0.,1.);\n  gl_PointSize=(.023+.092*a*a)*min(resolution.x,resolution.y)*(1.+.09*parallax.z);\n  vec3 k=mix(vec3(.18,.48,1.),vec3(.4,.86,1.),lens.z);\n  tint=lens.z>.86?vec3(1.,.66,.39):k;\n  tint*=j*(.31-.14*a)*light*(1.+.17*peak+.08*charge);\n}\n","n0":"varying vec3 tint;\nvarying vec2 axis;\nvarying float softness;\nvoid main(){\n  vec2 p=gl_PointCoord-.5;\n  p.y= -p.y;\n  float a=dot(p,axis);\n  float r=dot(p,p)+a*a*(.28+.65*softness);\n  float b=.52*exp(-18.*r);\n  float c=.41*(1.-smoothstep(.012,.104,r));\n  float d=.16*exp(-480.*(r-.036)*(r-.036))*smoothstep(-.1,.22,a);\n  gl_FragColor=vec4(tint,b+c+d);\n}\n","l0":"varying vec2 uvScreen;\nuniform float light,time,peak,charge,gather;\nuniform float grade;\nuniform vec3 petalTint,refractionTint;\nuniform vec2 resolution,heart;\nuniform vec3 crown,backlight;\nfloat a(vec2 p){\n  vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));\n  v+=dot(v,v.yzx+33.33);\n  return fract((v.x+v.y)*v.z);\n}\nfloat e(vec2 p){\n  vec2 i=floor(p),u=fract(p);\n  u=u*u*(3.-2.*u);\n  return mix(mix(a(i),a(i+vec2(1.,0.)),u.x),mix(a(i+vec2(0.,1.)),a(i+1.),u.x),u.y);\n}\nfloat f(vec2 p){\n  float c=0.;\n  for(int i=0; i<5; i++){\n    c+=e(p)*exp2(float(-i)-1.);\n    p=mat2(1.72,-1.13,1.13,1.72)*p+6.21;\n  }\n  return c;\n}\nvec3 g(vec2 d,float dust){\n  vec2 h=normalize(backlight.xy);\n  float j=dot(h,d);\n  float l=dot(vec2(-h.y,h.x),d);\n  float m=crown.z;\n  float n=.79+m;\n  float o=(l+.11*m)/max(.12,n-j);\n  float q=.132+.19*m;\n  float r=o/q;\n  float s=exp(-1.23*r*r)*smoothstep(-.42,.06,j)*(1.-smoothstep(.22,.71,j-m));\n  float t=e(vec2(7.*r+.046*time,.035*time+8.));\n  float w=e(vec2(36.*r-.075*time,5.+.032*time));\n  float A=.27+.88*t*t+.17*w;\n  vec2 B=(d-h*m*.89)/(.072+.59*m);\n  float C=exp(-dot(B,B)*1.48);\n  float D=s*A*(.43+1.09*dust);\n  return(vec3(.10,.27,.47)*C+vec3(.105,.24,.46)*D)*(.82+.14*gather+.22*peak-.21*charge);\n}\nvoid main(){\n  float E=resolution.x/resolution.y;\n  vec2 p=(uvScreen-.5)*vec2(E,1.);\n  float k=uvScreen.y;\n  float F=f(p*3.+vec2(.009*time,1.));\n  float G=f(p*vec2(4.8,9.)+vec2(-.014*time,F*1.8));\n  float H=exp(-pow(abs(k-.274+.1*(F-.5))*4.35,2.));\n  float I=exp(-p.x*p.x*2.25);\n  vec3 J=mix(vec3(.005,.013,.048),vec3(.037,.072,.18),F);\n  J+=vec3(.12,.15,.37)*H*(F+G*.6);\n  J+=vec3(.53,.31,.46)*exp(-pow(abs(k-.095)*4.3,2.))*I;\n  J+=vec3(.25,.32,.49)*H*G*I;\n  J+=vec3(.13,.095,.18)*exp(-length(p-vec2(.08,.045))*3.6);\n  float x=(uvScreen.x-.5)*max(.96,E);\n  float K=.023*time;\n  float L=k-.635+x*(.15-.26*x)+.26*(F-.5)+.096*(G-.5);\n  float M=e(vec2(15.*x+2.*G-K,26.*L+K));\n  float N=L+.025*(M-.5);\n  float O=exp(-60.*N*N)*smoothstep(.25,.76,.68*G+.32*M);\n  float P=N-.054+.105*(G-.5);\n  float Q=exp(-510.*P*P)*(.17+.83*M);\n  vec3 R=mix(vec3(.125,.062,.245),vec3(.031,.17,.27),smoothstep(.22,.74,F-.18*x));\n  vec2 S=(uvScreen-heart)*vec2(max(E,.72),1.);\n  float T=smoothstep(.085,.33,length(S));\n  J+=R*(O+.39*Q)*(.55+.68*M)*T*smoothstep(.40,.65,k);\n  J+=vec3(.06,.20,.43)*exp(-length(p)*5.)*(peak+.5*charge);\n  J=mix(J,J*vec3(.18,.17,.16)+vec3(.044,.027,.009)*H*G,grade);\n  J+=.32*J.b*(petalTint-vec3(40.,91.,218.)/255.);\n  vec3 U=mix(vec3(1.),vec3(.73,.405,.285),grade);\n  U+=.22*(refractionTint-vec3(87.,206.,255.)/255.);\n  J+=U*g((uvScreen-crown.xy)*vec2(E,1.),G);\n  J*=1.-.15*smoothstep(.27,.58,length(uvScreen-.5));\n  J*=mix(.62,1.,light)*(1.-.13*charge-.055*gather);\n  J+=(a(gl_FragCoord.xy)-.5)/255.;\n  gl_FragColor=vec4(J,1.);\n}\n","c0":"varying vec2 uvScreen;\nuniform vec2 resolution,heart;\nuniform sampler2D picture;\nuniform float peak,charge,pulse,ignite,gather;\nuniform float grade,glowLevel,exposureLevel;\nuniform vec3 refractionTint,edgeTint;\nuniform vec3 crown;\nvec3 a(float level){\n  vec2 px=.51*exp2(level)/resolution;\n  return.25*(textureLod(picture,uvScreen+px,level).rgb+textureLod(picture,uvScreen-px,level).rgb+textureLod(picture,uvScreen+vec2(-px.x,px.y),level).rgb+textureLod(picture,uvScreen+vec2(px.x,-px.y),level).rgb);\n}\nvoid main(){\n  vec2 p=(uvScreen-heart)*vec2(resolution.x/resolution.y,1.);\n  vec3 c=texture2D(picture,uvScreen).rgb;\n  vec3 d=c;\n  vec3 e=refractionTint-vec3(87.,206.,255.)/255.;\n  vec3 f=edgeTint-vec3(255.,210.,150.)/255.;\n  float s=clamp(log2(resolution.y/900.),-.83,1.44);\n  vec3 h=a(2.08+s),soft=a(4.13+s),wide=a(6.5+s);\n  vec3 i=.18*h*h+.23*soft*soft+.16*wide;\n  c+=(1.-c)*i*mix(.85+.32*peak+.22*charge,.51+.15*peak+.08*charge,grade);\n  float j=length(p);\n  float k=exp(-j/(.043+.28*crown.z));\n  float l=peak*exp(-pow(abs(pulse-.12)*8.,2.));\n  vec3 m=mix(vec3(.05,.70,1.)+.5*e,vec3(.82,.42,.105)+.48*f,grade);\n  c+=(1.-c)*max(m,vec3(0.))*k*(.16+.09*peak+.33*charge+.15*ignite+.07*gather+.14*l);\n  float n=j-(.66+.69*crown.z)*pulse;\n  float o=.68*exp(-n*n*1500.)+.32*exp(-n*n*132.);\n  vec3 q=mix((vec3(.18,.62,1.)+.5*e)*.34,(vec3(1.,.64,.32)+.48*f)*.14,grade);\n  c+=(1.-c)*q*o*peak*smoothstep(0.,.14,pulse);\n  c+=(1.-c)*vec3(.09,.40,.79)*l*exp(-j*j*16.)*.105;\n  c+=(1.-c)*soft*soft*soft*.31;\n  vec3 t=max(h-.50,vec3(0.))*.36+max(soft-.41,vec3(0.))*.29;\n  c+=t*(vec3(1.,.77,.62)+.4*f)*(1.-.6*c);\n  vec3 u=(c-d)*max(0.,glowLevel-1.);\n  c=mix(d,c,min(1.,glowLevel))+u*max(vec3(0.),1.-c);\n  c*=1.-.50*smoothstep(.31,.755,length(uvScreen-.5));\n  c=pow(max(c,vec3(0.)),mix(vec3(1.),vec3(1.12,1.135,1.148),grade));\n  float v=max(c.r,max(c.g,c.b));\n  c*=exposureLevel/(1.+max(0.,exposureLevel-1.)*v);\n  gl_FragColor=vec4(c,1.);\n}\n","h0":"varying vec2 uvScreen;\nvoid main(){\n  uvScreen=uv;\n  gl_Position=vec4(position.xy,0.,1.);\n}\n"});
/**
 * WebGL 渲染器（Av）
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Av = class {
  constructor(e = {}) {
    let {
      canvas: t = Zh(),
      context: i = null,
      depth: r = !0,
      stencil: a = !1,
      alpha: n = !1,
      antialias: s = !1,
      premultipliedAlpha: o = !0,
      preserveDrawingBuffer: l = !1,
      powerPreference: c = "default",
      failIfMajorPerformanceCaveat: h = !1,
      reversedDepthBuffer: d = !1,
      outputBufferType: u = Kt,
    } = e
    this.isWebGLRenderer = !0
    let p
    if (i !== null) {
      if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.")
      p = i.getContextAttributes().alpha
    } else p = n
    let m = u,
      _ = new Set([Xn, Wn, Vn]),
      g = new Set([Kt, ui, Xr, vr, kn, Gn]),
      f = new Uint32Array(4),
      E = new Int32Array(4),
      b = { textures: [], min: [], max: [], resolution: [] },
      y = null,
      T = null,
      A = [],
      v = [],
      M = null
    ;((this.domElement = t),
      (this.debug = { checkShaderErrors: !0, diagnostics: { keywords: !1 }, onShaderError: null }),
      (this.autoClear = !0),
      (this.autoClearColor = !0),
      (this.autoClearDepth = !0),
      (this.autoClearStencil = !0),
      (this.sortObjects = !0),
      (this.clippingPlanes = []),
      (this.localClippingEnabled = !1),
      (this.toneMapping = wi),
      (this.toneMappingExposure = 1),
      (this.transmissionResolutionScale = 1))
    let C = this,
      B = !1,
      L = null,
      z = null,
      j = null,
      P = null
    this._outputColorSpace = Zt
    let R = 0,
      W = 0,
      I = null,
      J = -1,
      k = null,
      X = new ut(),
      $ = new ut(),
      ve = null,
      Z = new Ye(0),
      ee = 0,
      me = t.width,
      be = t.height,
      Ee = 1,
      ne = null,
      Oe = null,
      Ge = new ut(0, 0, me, be),
      Re = new ut(0, 0, me, be),
      gt = !1,
      vt = new rn(),
      st = new Fu(),
      et = !1,
      Ot = !1,
      Ct = new dt(),
      rt = new F(),
      _t = new ut(),
      Pt = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 },
      Nt = !1
    function zt() {
      return I === null ? Ee : 1
    }
    let O = i
    function Tt(S, D) {
      return t.getContext(S, D)
    }
    let We, ct, ue, Xe, Me, Ne, ot, w, x, H, ie, K, se, le, U, Q, ge, N, Y, te, ae, de, ce
    try {
      let S = {
        alpha: !0,
        depth: r,
        stencil: a,
        antialias: s,
        premultipliedAlpha: o,
        preserveDrawingBuffer: l,
        powerPreference: c,
        failIfMajorPerformanceCaveat: h,
      }
      if (
        ("setAttribute" in t && t.setAttribute("data-engine", "three.js r187"),
        t.addEventListener("webglcontextlost", Ie, !1),
        t.addEventListener("webglcontextrestored", Pe, !1),
        t.addEventListener("webglcontextcreationerror", Ve, !1),
        O === null)
      ) {
        let D = "webgl2"
        if (((O = Tt(D, S)), O === null))
          throw Tt(D)
            ? new Error(
                "THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.",
              )
            : new Error("THREE.WebGLRenderer: Error creating WebGL context.")
      }
      Te()
    } catch (S) {
      throw (
        t.removeEventListener("webglcontextlost", Ie, !1),
        t.removeEventListener("webglcontextrestored", Pe, !1),
        t.removeEventListener("webglcontextcreationerror", Ve, !1),
        Le("WebGLRenderer: " + S.message),
        S
      )
    }
    function Te() {
      ;((We = new Pm(O)),
        We.init(),
        (ae = new vv(O, We)),
        (ct = new xm(O, We, e, ae)),
        (ue = new mv(O, We)),
        ct.reversedDepthBuffer && d && ue.buffers.depth.setReversed(!0),
        (z = O.createFramebuffer()),
        (j = O.createFramebuffer()),
        (P = O.createFramebuffer()),
        (Xe = new Dm(O)),
        (Me = new tv()),
        (Ne = new gv(O, We, ue, Me, ct, ae, Xe)),
        (ot = new Cm(C)),
        (w = new Id(O)),
        (de = new vm(O, w)),
        (x = new Nm(O, w, Xe, de)),
        (H = new Um(O, x, w, de, Xe)),
        (N = new Im(O, ct, Ne)),
        (U = new Sm(Me)),
        (ie = new ev(C, ot, We, ct, de, U)),
        (K = new Ev(C, Me)),
        (se = new rv()),
        (le = new cv(We)),
        (ge = new gm(C, ot, ue, H, p, o)),
        (Q = new fv(C, H, ct)),
        (ce = new bv(O, Xe, ct, ue)),
        (Y = new _m(O, We, Xe)),
        (te = new Lm(O, We, Xe)),
        (Xe.programs = ie.programs),
        (C.capabilities = ct),
        (C.extensions = We),
        (C.properties = Me),
        (C.renderLists = se),
        (C.shadowMap = Q),
        (C.state = ue),
        (C.info = Xe))
    }
    m !== Kt && (M = new Fm(m, t.width, t.height, s, r, a))
    let re = new Mv(C, O)
    ;((this.xr = re),
      (this.getContext = function () {
        return O
      }),
      (this.getContextAttributes = function () {
        return O.getContextAttributes()
      }),
      (this.forceContextLoss = function () {
        let S = We.get("WEBGL_lose_context")
        S && S.loseContext()
      }),
      (this.forceContextRestore = function () {
        let S = We.get("WEBGL_lose_context")
        S && S.restoreContext()
      }),
      (this.getPixelRatio = function () {
        return Ee
      }),
      (this.setPixelRatio = function (S) {
        S !== void 0 && ((Ee = S), this.setSize(me, be, !1))
      }),
      (this.getSize = function (S) {
        return S.set(me, be)
      }),
      (this.setSize = function (S, D, q = !0) {
        if (re.isPresenting) {
          Ce("WebGLRenderer: Can't change size while VR device is presenting.")
          return
        }
        ;((me = S),
          (be = D),
          (t.width = Math.floor(S * Ee)),
          (t.height = Math.floor(D * Ee)),
          q === !0 && ((t.style.width = S + "px"), (t.style.height = D + "px")),
          M !== null && M.setSize(t.width, t.height),
          this.setViewport(0, 0, S, D))
      }),
      (this.getDrawingBufferSize = function (S) {
        return S.set(me * Ee, be * Ee).floor()
      }),
      (this.setDrawingBufferSize = function (S, D, q) {
        ;((me = S),
          (be = D),
          (Ee = q),
          (t.width = Math.floor(S * q)),
          (t.height = Math.floor(D * q)),
          this.setViewport(0, 0, S, D))
      }),
      (this.setEffects = function (S) {
        if (m === Kt) {
          Le(
            "WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.",
          )
          return
        }
        if (S) {
          for (let D = 0; D < S.length; D++)
            if (S[D].isOutputPass === !0) {
              Ce(
                "WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.",
              )
              break
            }
        }
        M.setEffects(S || [])
      }),
      (this.getCurrentViewport = function (S) {
        return S.copy(X)
      }),
      (this.getViewport = function (S) {
        return S.copy(Ge)
      }),
      (this.setViewport = function (S, D, q, V) {
        ;(S.isVector4 ? Ge.set(S.x, S.y, S.z, S.w) : Ge.set(S, D, q, V),
          ue.viewport(X.copy(Ge).multiplyScalar(zt()).round()))
      }),
      (this.getScissor = function (S) {
        return S.copy(Re)
      }),
      (this.setScissor = function (S, D, q, V) {
        ;(S.isVector4 ? Re.set(S.x, S.y, S.z, S.w) : Re.set(S, D, q, V),
          ue.scissor($.copy(Re).multiplyScalar(zt()).round()))
      }),
      (this.getScissorTest = function () {
        return gt
      }),
      (this.setScissorTest = function (S) {
        ue.setScissorTest((gt = S))
      }),
      (this.setOpaqueSort = function (S) {
        ne = S
      }),
      (this.setTransparentSort = function (S) {
        Oe = S
      }),
      (this.getClearColor = function (S) {
        return S.copy(ge.getClearColor())
      }),
      (this.setClearColor = function () {
        ge.setClearColor(...arguments)
      }),
      (this.getClearAlpha = function () {
        return ge.getClearAlpha()
      }),
      (this.setClearAlpha = function () {
        ge.setClearAlpha(...arguments)
      }),
      (this.clear = function (S = !0, D = !0, q = !0) {
        let V = 0
        if (S) {
          let G = !1
          if (I !== null) {
            let oe = I.texture.format
            G = _.has(oe)
          }
          if (G) {
            let oe = I.texture.type,
              pe = g.has(oe),
              he = ge.getClearColor(),
              _e = ge.getClearAlpha(),
              we = he.r,
              ke = he.g,
              je = he.b
            pe
              ? ((f[0] = we),
                (f[1] = ke),
                (f[2] = je),
                (f[3] = _e),
                O.clearBufferuiv(O.COLOR, 0, f))
              : ((E[0] = we), (E[1] = ke), (E[2] = je), (E[3] = _e), O.clearBufferiv(O.COLOR, 0, E))
          } else V |= O.COLOR_BUFFER_BIT
        }
        ;(D && ((V |= O.DEPTH_BUFFER_BIT), this.state.buffers.depth.setMask(!0)),
          q && ((V |= O.STENCIL_BUFFER_BIT), this.state.buffers.stencil.setMask(4294967295)),
          V !== 0 && O.clear(V))
      }),
      (this.clearColor = function () {
        this.clear(!0, !1, !1)
      }),
      (this.clearDepth = function () {
        this.clear(!1, !0, !1)
      }),
      (this.clearStencil = function () {
        this.clear(!1, !1, !0)
      }),
      (this.setNodesHandler = function (S) {
        ;(S.setRenderer(this), (L = S))
      }),
      (this.dispose = function () {
        ;(t.removeEventListener("webglcontextlost", Ie, !1),
          t.removeEventListener("webglcontextrestored", Pe, !1),
          t.removeEventListener("webglcontextcreationerror", Ve, !1),
          ge.dispose(),
          se.dispose(),
          le.dispose(),
          Ne.dispose(),
          Me.dispose(),
          ot.dispose(),
          H.dispose(),
          x.dispose(),
          de.dispose(),
          ce.dispose(),
          ie.dispose(),
          re.dispose(),
          re.removeEventListener("sessionstart", Kc),
          re.removeEventListener("sessionend", Zc),
          cr.stop())
      }))
    function Ie(S) {
      ;(S.preventDefault(), Jo("WebGLRenderer: Context Lost."), (B = !0))
    }
    function Pe() {
      ;(Jo("WebGLRenderer: Context Restored."), (B = !1))
      let S = Xe.autoReset,
        D = Q.enabled,
        q = Q.autoUpdate,
        V = Q.needsUpdate,
        G = Q.type
      ;(Te(),
        (Xe.autoReset = S),
        (Q.enabled = D),
        (Q.autoUpdate = q),
        (Q.needsUpdate = V),
        (Q.type = G))
    }
    function Ve(S) {
      Le("WebGLRenderer: A WebGL context could not be created. Reason: ", S.statusMessage)
    }
    function xe(S) {
      let D = S.target
      ;(D.removeEventListener("dispose", xe), at(D))
    }
    function at(S) {
      ;(nt(S), Me.remove(S))
    }
    function nt(S) {
      let D = Me.get(S).programs
      D !== void 0 &&
        (D.forEach(function (q) {
          ie.releaseProgram(q)
        }),
        S.isShaderMaterial && ie.releaseShaderCache(S))
    }
    this.renderBufferDirect = function (S, D, q, V, G, oe) {
      D === null && (D = Pt)
      let pe = G.isMesh && G.matrixWorld.determinantAffine() < 0,
        he = w0(S, D, q, V, G)
      ue.setMaterial(V, pe)
      let _e = q.index,
        we = 1
      if (V.wireframe === !0) {
        if (((_e = x.getWireframeAttribute(q)), _e === void 0)) return
        we = 2
      }
      let ke = q.drawRange,
        je = q.attributes.position,
        Se = ke.start * we,
        Ke = (ke.start + ke.count) * we
      ;(oe !== null &&
        ((Se = Math.max(Se, oe.start * we)), (Ke = Math.min(Ke, (oe.start + oe.count) * we))),
        _e !== null
          ? ((Se = Math.max(Se, 0)), (Ke = Math.min(Ke, _e.count)))
          : je != null && ((Se = Math.max(Se, 0)), (Ke = Math.min(Ke, je.count))))
      let xt = Ke - Se
      if (xt < 0 || xt === 1 / 0) return
      de.setup(G, V, he, q, _e)
      let $e,
        Qe = Y
      if ((_e !== null && (($e = w.get(_e)), (Qe = te), Qe.setIndex($e)), G.isMesh))
        V.wireframe === !0
          ? (ue.setLineWidth(V.wireframeLinewidth * zt()), Qe.setMode(O.LINES))
          : Qe.setMode(O.TRIANGLES)
      else if (G.isLine) {
        let ht = V.linewidth
        ;(ht === void 0 && (ht = 1),
          ue.setLineWidth(ht * zt()),
          G.isLineSegments
            ? Qe.setMode(O.LINES)
            : G.isLineLoop
              ? Qe.setMode(O.LINE_LOOP)
              : Qe.setMode(O.LINE_STRIP))
      } else G.isPoints ? Qe.setMode(O.POINTS) : G.isSprite && Qe.setMode(O.TRIANGLES)
      if (G.isBatchedMesh)
        if (We.get("WEBGL_multi_draw"))
          Qe.renderMultiDraw(G._multiDrawStarts, G._multiDrawCounts, G._multiDrawCount)
        else {
          let ht = G._multiDrawStarts,
            ye = G._multiDrawCounts,
            kt = G._multiDrawCount,
            hr = _e ? w.get(_e).bytesPerElement : 1,
            ur = Me.get(V).currentProgram.getUniforms()
          for (let Ft = 0; Ft < kt; Ft++)
            (ur.setValue(O, "_gl_DrawID", Ft), Qe.render(ht[Ft] / hr, ye[Ft]))
        }
      else if (G.isInstancedMesh) Qe.renderInstances(Se, xt, G.count)
      else if (q.isInstancedBufferGeometry) {
        let ht = q._maxInstanceCount !== void 0 ? q._maxInstanceCount : 1 / 0,
          ye = Math.min(q.instanceCount, ht)
        Qe.renderInstances(Se, xt, ye)
      } else Qe.render(Se, xt)
    }
    function Yc(S, D, q, V) {
      ;(L !== null && S.isNodeMaterial && L.setObject(V, S),
        et === !0 && U.setState(S, q, !1),
        S.transparent === !0 && S.side === Yt && S.forceSinglePass === !1
          ? ((S.side = Ht),
            (S.needsUpdate = !0),
            ya(S, D, V),
            (S.side = tr),
            (S.needsUpdate = !0),
            ya(S, D, V),
            (S.side = Yt))
          : ya(S, D, V))
    }
    ;((this.compile = function (S, D, q = null) {
      ;(q === null && (q = S),
        L !== null && L.renderStart(S, D, q),
        (T = le.get(q)),
        T.init(D),
        v.push(T),
        q.traverseVisible(function (G) {
          G.isLight && G.layers.test(D.layers) && (T.pushLight(G), G.castShadow && T.pushShadow(G))
        }),
        S !== q &&
          S.traverseVisible(function (G) {
            G.isLight &&
              G.layers.test(D.layers) &&
              (T.pushLight(G), G.castShadow && T.pushShadow(G))
          }),
        T.setupLights(),
        L !== null && L.updateLights(T.state.lightsArray),
        (Ot = this.localClippingEnabled),
        (et = U.init(this.clippingPlanes, Ot)),
        et === !0 && U.setGlobalState(this.clippingPlanes, D),
        L !== null && Q.render(T.state.shadowsArray, q, D))
      let V = new Set()
      return (
        S.traverse(function (G) {
          if (!(G.isMesh || G.isPoints || G.isLine || G.isSprite)) return
          let oe = G.material
          if (oe)
            if (Array.isArray(oe))
              for (let pe = 0; pe < oe.length; pe++) {
                let he = oe[pe]
                ;(Yc(he, q, D, G), V.add(he))
              }
            else (Yc(oe, q, D, G), V.add(oe))
        }),
        (T = v.pop()),
        L !== null && L.renderEnd(),
        V
      )
    }),
      (this.compileAsync = function (S, D, q = null) {
        let V = this.compile(S, D, q)
        return new Promise((G) => {
          function oe() {
            if (
              (V.forEach(function (pe) {
                let he = Me.get(pe).currentProgram
                ;(he === void 0 || he.isReady()) && V.delete(pe)
              }),
              V.size === 0)
            ) {
              G(S)
              return
            }
            setTimeout(oe, 10)
          }
          We.get("KHR_parallel_shader_compile") !== null ? oe() : setTimeout(oe, 10)
        })
      }))
    let xo = null
    function b0(S) {
      xo && xo(S)
    }
    function Kc() {
      cr.stop()
    }
    function Zc() {
      cr.start()
    }
    let cr = new $l()
    ;(cr.setAnimationLoop(b0),
      typeof self < "u" && cr.setContext(self),
      (this.setAnimationLoop = function (S) {
        ;((xo = S), re.setAnimationLoop(S), S === null ? cr.stop() : cr.start())
      }),
      re.addEventListener("sessionstart", Kc),
      re.addEventListener("sessionend", Zc),
      (this.render = function (S, D) {
        if (D !== void 0 && D.isCamera !== !0) {
          Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.")
          return
        }
        if (B === !0) return
        L !== null && L.renderStart(S, D)
        let q = re.enabled === !0 && re.isPresenting === !0,
          V = M !== null && (I === null || q) && M.begin(C, I)
        if (
          (S.matrixWorldAutoUpdate === !0 && S.updateMatrixWorld(),
          D.parent === null && D.matrixWorldAutoUpdate === !0 && D.updateMatrixWorld(),
          re.enabled === !0 &&
            re.isPresenting === !0 &&
            (M === null || M.isCompositing() === !1) &&
            (re.cameraAutoUpdate === !0 && re.updateCamera(D), (D = re.getCamera())),
          S.isScene === !0 && S.onBeforeRender(C, S, D, I),
          (T = le.get(S, v.length)),
          T.init(D),
          (T.state.textureUnits = Ne.getTextureUnits()),
          v.push(T),
          Ct.multiplyMatrices(D.projectionMatrix, D.matrixWorldInverse),
          D.isArrayCamera
            ? st.setFromArrayCamera(D)
            : vt.setFromProjectionMatrix(Ct, ti, D.reversedDepth),
          (Ot = this.localClippingEnabled),
          (et = U.init(this.clippingPlanes, Ot)),
          (y = se.get(S, A.length)),
          y.init(),
          A.push(y),
          this.info.render.frame++,
          re.enabled === !0 && re.isPresenting === !0)
        ) {
          let oe = C.xr.getDepthSensingMesh()
          oe !== null && So(oe, D, -1 / 0, C.sortObjects)
        }
        ;(So(S, D, 0, C.sortObjects),
          y.finish(),
          L !== null && L.updateLights(T.state.lightsArray),
          C.sortObjects === !0 && y.sort(ne, Oe),
          (Nt = re.enabled === !1 || re.isPresenting === !1 || re.hasDepthSensing() === !1),
          Nt && ge.addToRenderList(y, S),
          this.info.autoReset === !0 && this.info.reset(),
          et === !0 && U.beginShadows())
        let G = T.state.shadowsArray
        if ((Q.render(G, S, D), et === !0 && U.endShadows(), (V && M.hasRenderPass()) === !1)) {
          let oe = y.opaque,
            pe = y.transmissive
          if ((T.setupLights(), D.isArrayCamera)) {
            let he = D.cameras
            if (pe.length > 0)
              for (let _e = 0, we = he.length; _e < we; _e++) {
                let ke = he[_e]
                $c(oe, pe, S, ke)
              }
            Nt && ge.render(S)
            for (let _e = 0, we = he.length; _e < we; _e++) {
              let ke = he[_e]
              Jc(y, S, ke, ke.viewport)
            }
          } else (pe.length > 0 && $c(oe, pe, S, D), Nt && ge.render(S), Jc(y, S, D))
        }
        ;(I !== null &&
          W === 0 &&
          (Ne.updateMultisampleRenderTarget(I), Ne.updateRenderTargetMipmap(I)),
          V && M.end(C),
          S.isScene === !0 && S.onAfterRender(C, S, D),
          de.resetDefaultState(),
          (J = -1),
          (k = null),
          v.pop(),
          v.length > 0
            ? ((T = v[v.length - 1]),
              Ne.setTextureUnits(T.state.textureUnits),
              et === !0 && U.setGlobalState(C.clippingPlanes, T.state.camera))
            : (T = null),
          A.pop(),
          A.length > 0 ? (y = A[A.length - 1]) : (y = null),
          L !== null && L.renderEnd())
      }))
    function So(S, D, q, V) {
      if (S.visible === !1) return
      if (S.layers.test(D.layers)) {
        if (S.isGroup) q = S.renderOrder
        else if (S.isLOD) S.autoUpdate === !0 && S.update(D)
        else if (S.isLight) (T.pushLight(S), S.castShadow && T.pushShadow(S))
        else if (S.isSprite) {
          let oe = D.isArrayCamera ? st : vt
          if (!S.frustumCulled || S.intersectsFrustum(oe)) {
            V && _t.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ct)
            let pe = H.update(S),
              he = S.material
            he.visible && y.push(S, pe, he, q, _t.z, null, D)
          }
        } else if (S.isMesh || S.isLine || S.isPoints) {
          let oe = D.isArrayCamera ? st : vt
          if (!S.frustumCulled || S.intersectsFrustum(oe)) {
            let pe = H.update(S),
              he = S.material
            if (
              (V &&
                (S.boundingSphere !== void 0
                  ? (S.boundingSphere === null && S.computeBoundingSphere(),
                    _t.copy(S.boundingSphere.center))
                  : (pe.boundingSphere === null && pe.computeBoundingSphere(),
                    _t.copy(pe.boundingSphere.center)),
                _t.applyMatrix4(S.matrixWorld).applyMatrix4(Ct)),
              Array.isArray(he))
            ) {
              let _e = pe.groups
              for (let we = 0, ke = _e.length; we < ke; we++) {
                let je = _e[we],
                  Se = he[je.materialIndex]
                Se && Se.visible && y.push(S, pe, Se, q, _t.z, je, D)
              }
            } else he.visible && y.push(S, pe, he, q, _t.z, null, D)
          }
        }
      }
      let G = S.children
      for (let oe = 0, pe = G.length; oe < pe; oe++) So(G[oe], D, q, V)
    }
    function Jc(S, D, q, V) {
      let { opaque: G, transmissive: oe, transparent: pe } = S
      ;(T.setupLightsView(q),
        et === !0 && U.setGlobalState(C.clippingPlanes, q),
        V && ue.viewport(X.copy(V)),
        G.length > 0 && En(G, D, q),
        oe.length > 0 && En(oe, D, q),
        pe.length > 0 && En(pe, D, q),
        ue.buffers.depth.setTest(!0),
        ue.buffers.depth.setMask(!0),
        ue.buffers.color.setMask(!0),
        ue.setPolygonOffset(!1))
    }
    function $c(S, D, q, V) {
      if ((q.isScene === !0 ? q.overrideMaterial : null) !== null) return
      if (T.state.transmissionRenderTarget[V.id] === void 0) {
        let je = We.has("EXT_color_buffer_half_float") || We.has("EXT_color_buffer_float")
        T.state.transmissionRenderTarget[V.id] = new Vt(1, 1, {
          generateMipmaps: !0,
          type: je ? pi : Kt,
          minFilter: hi,
          samples: Math.max(4, ct.samples),
          stencilBuffer: a,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          storeMultisampledDepthBuffer: !1,
          storeMultisampledStencilBuffer: !1,
          colorSpace: He.workingColorSpace,
        })
      }
      let G = T.state.transmissionRenderTarget[V.id],
        oe = V.viewport || X
      G.setSize(oe.z * C.transmissionResolutionScale, oe.w * C.transmissionResolutionScale)
      let pe = C.getRenderTarget(),
        he = C.getActiveCubeFace(),
        _e = C.getActiveMipmapLevel()
      ;(C.setRenderTarget(G),
        C.getClearColor(Z),
        (ee = C.getClearAlpha()),
        ee < 1 && C.setClearColor(16777215, 0.5),
        C.clear(),
        Nt && ge.render(q))
      let we = C.toneMapping
      C.toneMapping = wi
      let ke = V.viewport
      if (
        (V.viewport !== void 0 && (V.viewport = void 0),
        T.setupLightsView(V),
        et === !0 && U.setGlobalState(C.clippingPlanes, V),
        En(S, q, V),
        Ne.updateMultisampleRenderTarget(G),
        Ne.updateRenderTargetMipmap(G),
        We.has("WEBGL_multisampled_render_to_texture") === !1)
      ) {
        let je = !1
        for (let Se = 0, Ke = D.length; Se < Ke; Se++) {
          let xt = D[Se],
            { object: $e, geometry: Qe, material: ht, group: ye } = xt
          if (ht.side === Yt && $e.layers.test(V.layers)) {
            let kt = ht.side
            ;((ht.side = Ht),
              (ht.needsUpdate = !0),
              Qc($e, q, V, Qe, ht, ye),
              (ht.side = kt),
              (ht.needsUpdate = !0),
              (je = !0))
          }
        }
        je === !0 && (Ne.updateMultisampleRenderTarget(G), Ne.updateRenderTargetMipmap(G))
      }
      ;(C.setRenderTarget(pe, he, _e),
        C.setClearColor(Z, ee),
        ke !== void 0 && (V.viewport = ke),
        (C.toneMapping = we))
    }
    function En(S, D, q) {
      let V = D.isScene === !0 ? D.overrideMaterial : null
      for (let G = 0, oe = S.length; G < oe; G++) {
        let pe = S[G],
          { object: he, geometry: _e, group: we } = pe,
          ke = pe.material
        ;(ke.allowOverride === !0 && V !== null && (ke = V),
          he.layers.test(q.layers) && Qc(he, D, q, _e, ke, we))
      }
    }
    function Qc(S, D, q, V, G, oe) {
      ;(L !== null && G.isNodeMaterial && L.setObject(S, G),
        S.onBeforeRender(C, D, q, V, G, oe),
        S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse, S.matrixWorld),
        S.normalMatrix.getNormalMatrix(S.modelViewMatrix),
        G.onBeforeRender(C, D, q, V, S, oe),
        G.transparent === !0 && G.side === Yt && G.forceSinglePass === !1
          ? ((G.side = Ht),
            (G.needsUpdate = !0),
            C.renderBufferDirect(q, D, V, G, S, oe),
            (G.side = tr),
            (G.needsUpdate = !0),
            C.renderBufferDirect(q, D, V, G, S, oe),
            (G.side = Yt))
          : C.renderBufferDirect(q, D, V, G, S, oe),
        S.onAfterRender(C, D, q, V, G, oe))
    }
    function eh(S) {
      let D = 0
      for (let q of S) q.texture !== null && D++
      return D
    }
    function ya(S, D, q) {
      D.isScene !== !0 && (D = Pt)
      let V = Me.get(S),
        G = T.state.lights,
        oe = T.state.shadowsArray,
        pe = G.state.version,
        he = ie.getParameters(S, G.state, oe, D, q, T.state.lightProbeGridArray),
        _e = ie.getProgramCacheKey(he),
        we = V.programs
      ;((V.environment =
        S.isMeshStandardMaterial || S.isMeshLambertMaterial || S.isMeshPhongMaterial
          ? D.environment
          : null),
        (V.fog = D.fog))
      let ke =
        S.isMeshStandardMaterial ||
        (S.isMeshLambertMaterial && !S.envMap) ||
        (S.isMeshPhongMaterial && !S.envMap)
      ;((V.envMap = ot.get(S.envMap || V.environment, ke)),
        (V.envMapRotation =
          V.environment !== null && S.envMap === null ? D.environmentRotation : S.envMapRotation),
        we === void 0 &&
          (S.addEventListener("dispose", xe),
          (we = new Map()),
          (V.programs = we),
          (V.programVariants = new Map())))
      let je = we.get(_e)
      if (je !== void 0) {
        if (V.currentProgram === je && V.lightsStateVersion === pe) return (ih(S, he), je)
      } else
        ((he.uniforms = ie.getUniforms(S)),
          L !== null && S.isNodeMaterial && L.build(S, q, he),
          S.onBeforeCompile(he, C),
          (je = ie.acquireProgram(he, _e)),
          we.set(_e, je),
          (V.uniforms = he.uniforms))
      let Se = V.uniforms
      return (
        ((!S.isShaderMaterial && !S.isRawShaderMaterial) || S.clipping === !0) &&
          (Se.clippingPlanes = U.uniform),
        ih(S, he),
        (V.needsLights = R0(S)),
        (V.lightsStateVersion = pe),
        V.needsLights &&
          ((Se.ambientLightColor.value = G.state.ambient),
          (Se.lightProbe.value = G.state.probe),
          (Se.sunLights.value = G.state.sun),
          (Se.sunLightShadows.value = G.state.sunShadow),
          (Se.directionalLights.value = G.state.directional),
          (Se.directionalLightShadows.value = G.state.directionalShadow),
          (Se.spotLights.value = G.state.spot),
          (Se.spotLightShadows.value = G.state.spotShadow),
          (Se.rectAreaLights.value = G.state.rectArea),
          (Se.ltc_1.value = G.state.rectAreaLTC1),
          (Se.ltc_2.value = G.state.rectAreaLTC2),
          (Se.pointLights.value = G.state.point),
          (Se.pointLightShadows.value = G.state.pointShadow),
          (Se.hemisphereLights.value = G.state.hemi),
          (Se.sunShadowMatrix.value = G.state.sunShadowMatrix),
          (Se.sunShadowCascade.value = G.state.sunShadowCascade),
          (Se.directionalShadowMatrix.value = G.state.directionalShadowMatrix),
          (Se.spotLightMatrix.value = G.state.spotLightMatrix),
          (Se.spotLightMap.value = G.state.spotLightMap),
          (Se.pointShadowMatrix.value = G.state.pointShadowMatrix)),
        (V.numLightProbeGrids = eh(T.state.lightProbeGridArray)),
        (V.currentProgram = je),
        (V.uniformsList = null),
        je
      )
    }
    function T0(S, D, q, V, G) {
      let oe = Me.get(S),
        pe = oe.currentProgram.id + "," + V + "," + G,
        he = oe.programVariants.get(pe)
      return (
        he === void 0
          ? ((he = ya(S, D, q)), oe.programVariants.set(pe, he))
          : ((oe.currentProgram = he),
            (oe.uniformsList = null),
            (oe.outputColorSpace = V),
            (oe.toneMapping = G)),
        he
      )
    }
    function th(S) {
      if (S.uniformsList === null) {
        let D = S.currentProgram.getUniforms()
        S.uniformsList = dn.seqWithValue(D.seq, S.uniforms)
      }
      return S.uniformsList
    }
    function ih(S, D) {
      let q = Me.get(S)
      ;((q.outputColorSpace = D.outputColorSpace),
        (q.batching = D.batching),
        (q.batchingColor = D.batchingColor),
        (q.instancing = D.instancing),
        (q.instancingColor = D.instancingColor),
        (q.instancingMorph = D.instancingMorph),
        (q.skinning = D.skinning),
        (q.morphTargets = D.morphTargets),
        (q.morphNormals = D.morphNormals),
        (q.morphColors = D.morphColors),
        (q.morphTargetsCount = D.morphTargetsCount),
        (q.numClippingPlanes = D.numClippingPlanes),
        (q.numIntersection = D.numClipIntersection),
        (q.vertexAlphas = D.vertexAlphas),
        (q.vertexTangents = D.vertexTangents),
        (q.toneMapping = D.toneMapping))
    }
    function w0(S, D, q, V, G) {
      ;(D.isScene !== !0 && (D = Pt), Ne.resetTextureUnits())
      let oe = D.fog,
        pe =
          V.isMeshStandardMaterial || V.isMeshLambertMaterial || V.isMeshPhongMaterial
            ? D.environment
            : null,
        he =
          I === null
            ? C.outputColorSpace
            : I.isXRRenderTarget === !0
              ? I.texture.colorSpace
              : He.workingColorSpace,
        _e =
          V.isMeshStandardMaterial ||
          (V.isMeshLambertMaterial && !V.envMap) ||
          (V.isMeshPhongMaterial && !V.envMap),
        we = ot.get(V.envMap || pe, _e),
        ke = V.vertexColors === !0 && !!q.attributes.color && q.attributes.color.itemSize === 4,
        je = !!q.attributes.tangent && (!!V.normalMap || V.anisotropy > 0),
        Se = !!q.morphAttributes.position,
        Ke = !!q.morphAttributes.normal,
        xt = !!q.morphAttributes.color,
        $e = wi
      V.toneMapped && (I === null || I.isXRRenderTarget === !0) && ($e = C.toneMapping)
      let Qe = q.morphAttributes.position || q.morphAttributes.normal || q.morphAttributes.color,
        ht = Qe !== void 0 ? Qe.length : 0,
        ye = Me.get(V),
        kt = T.state.lights
      if (et === !0 && (Ot === !0 || S !== k)) {
        let tt = S === k && V.id === J
        U.setState(V, S, tt)
      }
      let hr = !1,
        ur = !1
      V.version === ye.__version
        ? (ye.needsLights && ye.lightsStateVersion !== kt.state.version) ||
          (G.isBatchedMesh && ye.batching === !1) ||
          (!G.isBatchedMesh && ye.batching === !0) ||
          (G.isBatchedMesh && ye.batchingColor === !0 && G._colorsTexture === null) ||
          (G.isBatchedMesh && ye.batchingColor === !1 && G._colorsTexture !== null) ||
          (G.isInstancedMesh && ye.instancing === !1) ||
          (!G.isInstancedMesh && ye.instancing === !0) ||
          (G.isSkinnedMesh && ye.skinning === !1) ||
          (!G.isSkinnedMesh && ye.skinning === !0) ||
          (G.isInstancedMesh && ye.instancingColor === !0 && G.instanceColor === null) ||
          (G.isInstancedMesh && ye.instancingColor === !1 && G.instanceColor !== null) ||
          (G.isInstancedMesh && ye.instancingMorph === !0 && G.morphTexture === null) ||
          (G.isInstancedMesh && ye.instancingMorph === !1 && G.morphTexture !== null) ||
          ye.envMap !== we ||
          (V.fog === !0 && ye.fog !== oe) ||
          (ye.numClippingPlanes !== void 0 &&
            (ye.numClippingPlanes !== U.numPlanes || ye.numIntersection !== U.numIntersection)) ||
          ye.vertexAlphas !== ke ||
          ye.vertexTangents !== je ||
          ye.morphTargets !== Se ||
          ye.morphNormals !== Ke ||
          ye.morphColors !== xt ||
          ye.morphTargetsCount !== ht ||
          ye.numLightProbeGrids !== eh(T.state.lightProbeGridArray)
          ? (hr = !0)
          : (ye.outputColorSpace !== he || ye.toneMapping !== $e) && (ur = !0)
        : ((hr = !0), (ye.__version = V.version))
      let Ft = ye.currentProgram
      ;(hr === !0 || ur === !0) &&
        ((Ft = ur === !0 ? T0(V, D, G, he, $e) : ya(V, D, G)),
        L && V.isNodeMaterial && L.onUpdateProgram(V, Ft, ye))
      let bn = !1,
        er = !1,
        dr = !1,
        qe = Ft.getUniforms(),
        Lt = ye.uniforms
      if (
        (ue.useProgram(Ft.program) && ((bn = !0), (er = !0), (dr = !0)),
        V.id !== J && ((J = V.id), (er = !0)),
        bn || k !== S)
      ) {
        ;(ue.buffers.depth.getReversed() &&
          S.reversedDepth !== !0 &&
          ((S._reversedDepth = !0), S.updateProjectionMatrix()),
          qe.setValue(O, "projectionMatrix", S.projectionMatrix),
          qe.setValue(O, "viewMatrix", S.matrixWorldInverse))
        let tt = qe.map.cameraPosition
        ;(tt !== void 0 && tt.setValue(O, rt.setFromMatrixPosition(S.matrixWorld)),
          ct.logarithmicDepthBuffer &&
            qe.setValue(O, "logDepthBufFC", 2 / (Math.log(S.far + 1) / Math.LN2)),
          (V.isMeshPhongMaterial ||
            V.isMeshToonMaterial ||
            V.isMeshLambertMaterial ||
            V.isMeshBasicMaterial ||
            V.isMeshStandardMaterial ||
            V.isShaderMaterial) &&
            qe.setValue(O, "isOrthographic", S.isOrthographicCamera === !0),
          k !== S && ((k = S), (er = !0), (dr = !0)))
      }
      if (
        (ye.needsLights &&
          (kt.state.sunShadowMap.length > 0 &&
            qe.setValue(O, "sunShadowMap", kt.state.sunShadowMap, Ne),
          kt.state.directionalShadowMap.length > 0 &&
            qe.setValue(O, "directionalShadowMap", kt.state.directionalShadowMap, Ne),
          kt.state.spotShadowMap.length > 0 &&
            qe.setValue(O, "spotShadowMap", kt.state.spotShadowMap, Ne),
          kt.state.pointShadowMap.length > 0 &&
            qe.setValue(O, "pointShadowMap", kt.state.pointShadowMap, Ne)),
        G.isSkinnedMesh)
      ) {
        ;(qe.setOptional(O, G, "bindMatrix"), qe.setOptional(O, G, "bindMatrixInverse"))
        let tt = G.skeleton
        tt &&
          (tt.boneTexture === null && tt.computeBoneTexture(),
          qe.setValue(O, "boneTexture", tt.boneTexture, Ne))
      }
      G.isBatchedMesh &&
        (qe.setOptional(O, G, "batchingTexture"),
        qe.setValue(O, "batchingTexture", G._matricesTexture, Ne),
        qe.setOptional(O, G, "batchingIdTexture"),
        qe.setValue(O, "batchingIdTexture", G._indirectTexture, Ne),
        qe.setOptional(O, G, "batchingColorTexture"),
        G._colorsTexture !== null && qe.setValue(O, "batchingColorTexture", G._colorsTexture, Ne))
      let ci = q.morphAttributes
      if (
        ((ci.position !== void 0 || ci.normal !== void 0 || ci.color !== void 0) &&
          N.update(G, q, Ft),
        (er || ye.receiveShadow !== G.receiveShadow) &&
          ((ye.receiveShadow = G.receiveShadow), qe.setValue(O, "receiveShadow", G.receiveShadow)),
        (V.isMeshStandardMaterial || V.isMeshLambertMaterial || V.isMeshPhongMaterial) &&
          V.envMap === null &&
          D.environment !== null &&
          (Lt.envMapIntensity.value = D.environmentIntensity),
        Lt.dfgLUT !== void 0 && (Lt.dfgLUT.value = wv()),
        er)
      ) {
        if (
          (qe.setValue(O, "toneMappingExposure", C.toneMappingExposure),
          ye.needsLights && A0(Lt, dr),
          oe && V.fog === !0 && K.refreshFogUniforms(Lt, oe),
          K.refreshMaterialUniforms(Lt, V, Ee, be, T.state.transmissionRenderTarget[S.id]),
          ye.needsLights && ye.numLightProbeGrids > 0)
        ) {
          let tt = b,
            Gt = 0
          for (let Bi of T.state.lightProbeGridArray)
            Bi.texture !== null &&
              ((tt.textures[Gt] = Bi.texture),
              (tt.min[Gt] = Bi.boundingBox.min),
              (tt.max[Gt] = Bi.boundingBox.max),
              (tt.resolution[Gt] = Bi.resolution),
              Gt++)
          for (let Bi in tt) tt[Bi].length = Gt
          ;((Lt.probesSH.value = tt.textures),
            (Lt.probesMin.value = tt.min),
            (Lt.probesMax.value = tt.max),
            (Lt.probesResolution.value = tt.resolution))
        }
        dn.upload(O, th(ye), Lt, Ne)
      }
      if (
        (V.isShaderMaterial &&
          V.uniformsNeedUpdate === !0 &&
          (dn.upload(O, th(ye), Lt, Ne), (V.uniformsNeedUpdate = !1)),
        V.isSpriteMaterial && qe.setValue(O, "center", G.center),
        qe.setValue(O, "modelViewMatrix", G.modelViewMatrix),
        qe.setValue(O, "normalMatrix", G.normalMatrix),
        qe.setValue(O, "modelMatrix", G.matrixWorld),
        V.uniformsGroups !== void 0)
      ) {
        let tt = V.uniformsGroups
        for (let Gt = 0, Bi = tt.length; Gt < Bi; Gt++) {
          let ah = tt[Gt]
          ;(ce.update(ah, Ft), ce.bind(ah, Ft))
        }
      }
      return Ft
    }
    function A0(S, D) {
      ;((S.ambientLightColor.needsUpdate = D),
        (S.lightProbe.needsUpdate = D),
        (S.sunLights.needsUpdate = D),
        (S.sunLightShadows.needsUpdate = D),
        (S.directionalLights.needsUpdate = D),
        (S.directionalLightShadows.needsUpdate = D),
        (S.pointLights.needsUpdate = D),
        (S.pointLightShadows.needsUpdate = D),
        (S.spotLights.needsUpdate = D),
        (S.spotLightShadows.needsUpdate = D),
        (S.rectAreaLights.needsUpdate = D),
        (S.hemisphereLights.needsUpdate = D))
    }
    function R0(S) {
      return (
        S.isMeshLambertMaterial ||
        S.isMeshToonMaterial ||
        S.isMeshPhongMaterial ||
        S.isMeshStandardMaterial ||
        S.isShadowMaterial ||
        (S.isShaderMaterial && S.lights === !0)
      )
    }
    ;((this.getActiveCubeFace = function () {
      return R
    }),
      (this.getActiveMipmapLevel = function () {
        return W
      }),
      (this.getRenderTarget = function () {
        return I
      }),
      (this.setRenderTargetTextures = function (S, D, q) {
        let V = Me.get(S)
        ;((V.__autoAllocateDepthBuffer = S.resolveDepthBuffer === !1),
          V.__autoAllocateDepthBuffer === !1 && (V.__useRenderToTexture = !1),
          (Me.get(S.texture).__webglTexture = D),
          (Me.get(S.depthTexture).__webglTexture = V.__autoAllocateDepthBuffer ? void 0 : q),
          (V.__hasExternalTextures = !0))
      }),
      (this.setRenderTargetFramebuffer = function (S, D) {
        let q = Me.get(S)
        ;((q.__webglFramebuffer = D), (q.__useDefaultFramebuffer = D === void 0))
      }),
      (this.setRenderTarget = function (S, D = 0, q = 0) {
        ;((I = S), (R = D), (W = q))
        let V = null,
          G = !1,
          oe = !1
        if (S) {
          let pe = Me.get(S)
          if (pe.__useDefaultFramebuffer !== void 0) {
            ;(ue.bindFramebuffer(O.FRAMEBUFFER, pe.__webglFramebuffer),
              X.copy(S.viewport),
              $.copy(S.scissor),
              (ve = S.scissorTest),
              ue.viewport(X),
              ue.scissor($),
              ue.setScissorTest(ve),
              (J = -1))
            return
          } else if (pe.__webglFramebuffer === void 0) Ne.setupRenderTarget(S)
          else if (pe.__hasExternalTextures)
            Ne.rebindTextures(
              S,
              Me.get(S.texture).__webglTexture,
              Me.get(S.depthTexture).__webglTexture,
            )
          else if (S.depthBuffer) {
            let we = S.depthTexture
            if (pe.__boundDepthTexture !== we) {
              if (
                we !== null &&
                Me.has(we) &&
                (S.width !== we.image.width || S.height !== we.image.height)
              )
                throw new Error(
                  "THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.",
                )
              Ne.setupDepthRenderbuffer(S)
            }
          }
          let he = S.texture
          ;(he.isData3DTexture || he.isDataArrayTexture || he.isCompressedArrayTexture) && (oe = !0)
          let _e = Me.get(S).__webglFramebuffer
          ;(S.isWebGLCubeRenderTarget
            ? (Array.isArray(_e[D]) ? (V = _e[D][q]) : (V = _e[D]), (G = !0))
            : S.samples > 0 && Ne.useMultisampledRTT(S) === !1
              ? (V = Me.get(S).__webglMultisampledFramebuffer)
              : Array.isArray(_e)
                ? (V = _e[q])
                : (V = _e),
            X.copy(S.viewport),
            $.copy(S.scissor),
            (ve = S.scissorTest))
        } else
          (X.copy(Ge).multiplyScalar(Ee).floor(), $.copy(Re).multiplyScalar(Ee).floor(), (ve = gt))
        if (
          (q !== 0 && (V = z),
          ue.bindFramebuffer(O.FRAMEBUFFER, V) && ue.drawBuffers(S, V),
          ue.viewport(X),
          ue.scissor($),
          ue.setScissorTest(ve),
          G)
        ) {
          let pe = Me.get(S.texture)
          O.framebufferTexture2D(
            O.FRAMEBUFFER,
            O.COLOR_ATTACHMENT0,
            O.TEXTURE_CUBE_MAP_POSITIVE_X + D,
            pe.__webglTexture,
            q,
          )
        } else if (oe) {
          let pe = D
          for (let he = 0; he < S.textures.length; he++) {
            let _e = Me.get(S.textures[he])
            O.framebufferTextureLayer(
              O.FRAMEBUFFER,
              O.COLOR_ATTACHMENT0 + he,
              _e.__webglTexture,
              q,
              pe,
            )
          }
        } else if (S !== null && q !== 0) {
          let pe = Me.get(S.texture)
          O.framebufferTexture2D(
            O.FRAMEBUFFER,
            O.COLOR_ATTACHMENT0,
            O.TEXTURE_2D,
            pe.__webglTexture,
            q,
          )
        }
        J = -1
      }))
    function rh(S) {
      let D = Me.get(S)
      return (
        (D.__readFormat !== S.format || D.__readType !== S.type) &&
          ((D.__readFormat = S.format),
          (D.__readType = S.type),
          (D.__formatReadable = ct.textureFormatReadable(S.format)),
          (D.__typeReadable = ct.textureTypeReadable(S.type))),
        D
      )
    }
    ;((this.readRenderTargetPixels = function (S, D, q, V, G, oe, pe, he = 0) {
      if (!(S && S.isWebGLRenderTarget)) {
        Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.")
        return
      }
      let _e = Me.get(S).__webglFramebuffer
      if (
        (S.isWebGLCubeRenderTarget &&
          pe !== void 0 &&
          ((_e = _e[pe]), Array.isArray(_e) && (_e = _e[0])),
        _e)
      ) {
        ue.bindFramebuffer(O.FRAMEBUFFER, _e)
        try {
          let we = S.textures[he],
            ke = we.format,
            je = we.type
          S.textures.length > 1 && O.readBuffer(O.COLOR_ATTACHMENT0 + he)
          let Se = rh(we)
          if (Se.__formatReadable === !1) {
            Le(
              "WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
            )
            return
          }
          if (Se.__typeReadable === !1) {
            Le(
              "WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
            )
            return
          }
          D >= 0 &&
            D <= S.width - V &&
            q >= 0 &&
            q <= S.height - G &&
            O.readPixels(D, q, V, G, ae.convert(ke), ae.convert(je), oe)
        } finally {
          let we = I !== null ? Me.get(I).__webglFramebuffer : null
          ue.bindFramebuffer(O.FRAMEBUFFER, we)
        }
      }
    }),
      (this.readRenderTargetPixelsAsync = async function (S, D, q, V, G, oe, pe, he = 0) {
        if (!(S && S.isWebGLRenderTarget))
          throw new Error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          )
        let _e = Me.get(S).__webglFramebuffer
        if (
          (S.isWebGLCubeRenderTarget &&
            pe !== void 0 &&
            ((_e = _e[pe]), Array.isArray(_e) && (_e = _e[0])),
          _e)
        )
          if (D >= 0 && D <= S.width - V && q >= 0 && q <= S.height - G) {
            ue.bindFramebuffer(O.FRAMEBUFFER, _e)
            let we = S.textures[he],
              ke = we.format,
              je = we.type
            S.textures.length > 1 && O.readBuffer(O.COLOR_ATTACHMENT0 + he)
            let Se = rh(we)
            if (Se.__formatReadable === !1)
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
              )
            if (Se.__typeReadable === !1)
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
              )
            let Ke = O.createBuffer()
            ;(O.bindBuffer(O.PIXEL_PACK_BUFFER, Ke),
              O.bufferData(O.PIXEL_PACK_BUFFER, oe.byteLength, O.STREAM_READ),
              O.readPixels(D, q, V, G, ae.convert(ke), ae.convert(je), 0),
              O.bindBuffer(O.PIXEL_PACK_BUFFER, null))
            let xt = I !== null ? Me.get(I).__webglFramebuffer : null
            ue.bindFramebuffer(O.FRAMEBUFFER, xt)
            let $e = O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE, 0)
            return (
              O.flush(),
              await Jh(O, $e, 4),
              O.bindBuffer(O.PIXEL_PACK_BUFFER, Ke),
              O.getBufferSubData(O.PIXEL_PACK_BUFFER, 0, oe),
              O.bindBuffer(O.PIXEL_PACK_BUFFER, null),
              O.deleteBuffer(Ke),
              O.deleteSync($e),
              oe
            )
          } else
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.",
            )
      }),
      (this.copyFramebufferToTexture = function (S, D = null, q = 0) {
        let V = Math.pow(2, -q),
          G = Math.floor(S.image.width * V),
          oe = Math.floor(S.image.height * V),
          pe = D !== null ? D.x : 0,
          he = D !== null ? D.y : 0
        ;(Ne.setTexture2D(S, 0),
          O.copyTexSubImage2D(O.TEXTURE_2D, q, 0, 0, pe, he, G, oe),
          ue.unbindTexture())
      }),
      (this.copyTextureToTexture = function (S, D, q = null, V = null, G = 0, oe = 0) {
        let pe,
          he,
          _e,
          we,
          ke,
          je,
          Se,
          Ke,
          xt,
          $e = S.isCompressedTexture ? S.mipmaps[oe] : S.image
        if (q !== null)
          ((pe = q.max.x - q.min.x),
            (he = q.max.y - q.min.y),
            (_e = q.isBox3 ? q.max.z - q.min.z : 1),
            (we = q.min.x),
            (ke = q.min.y),
            (je = q.isBox3 ? q.min.z : 0))
        else {
          let qe = Math.pow(2, -G)
          ;((pe = Math.floor($e.width * qe)),
            (he = Math.floor($e.height * qe)),
            S.isDataArrayTexture
              ? (_e = $e.depth)
              : S.isData3DTexture
                ? (_e = Math.floor($e.depth * qe))
                : (_e = 1),
            (we = 0),
            (ke = 0),
            (je = 0))
        }
        V !== null ? ((Se = V.x), (Ke = V.y), (xt = V.z)) : ((Se = 0), (Ke = 0), (xt = 0))
        let Qe = ae.convert(D.format),
          ht = ae.convert(D.type),
          ye
        ;(D.isData3DTexture
          ? (Ne.setTexture3D(D, 0), (ye = O.TEXTURE_3D))
          : D.isDataArrayTexture || D.isCompressedArrayTexture
            ? (Ne.setTexture2DArray(D, 0), (ye = O.TEXTURE_2D_ARRAY))
            : (Ne.setTexture2D(D, 0), (ye = O.TEXTURE_2D)),
          ue.activeTexture(O.TEXTURE0),
          ue.pixelStorei(O.UNPACK_FLIP_Y_WEBGL, D.flipY),
          ue.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL, D.premultiplyAlpha),
          ue.pixelStorei(O.UNPACK_ALIGNMENT, D.unpackAlignment))
        let kt = ue.getParameter(O.UNPACK_ROW_LENGTH),
          hr = ue.getParameter(O.UNPACK_IMAGE_HEIGHT),
          ur = ue.getParameter(O.UNPACK_SKIP_PIXELS),
          Ft = ue.getParameter(O.UNPACK_SKIP_ROWS),
          bn = ue.getParameter(O.UNPACK_SKIP_IMAGES)
        ;(ue.pixelStorei(O.UNPACK_ROW_LENGTH, $e.width),
          ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT, $e.height),
          ue.pixelStorei(O.UNPACK_SKIP_PIXELS, we),
          ue.pixelStorei(O.UNPACK_SKIP_ROWS, ke),
          ue.pixelStorei(O.UNPACK_SKIP_IMAGES, je))
        let er = S.isDataArrayTexture || S.isData3DTexture,
          dr = D.isDataArrayTexture || D.isData3DTexture
        if (S.isDepthTexture) {
          let qe = Me.get(S),
            Lt = Me.get(D),
            ci = Me.get(qe.__renderTarget),
            tt = Me.get(Lt.__renderTarget)
          ;(ue.bindFramebuffer(O.READ_FRAMEBUFFER, ci.__webglFramebuffer),
            ue.bindFramebuffer(O.DRAW_FRAMEBUFFER, tt.__webglFramebuffer))
          for (let Gt = 0; Gt < _e; Gt++)
            (er &&
              (O.framebufferTextureLayer(
                O.READ_FRAMEBUFFER,
                O.COLOR_ATTACHMENT0,
                Me.get(S).__webglTexture,
                G,
                je + Gt,
              ),
              O.framebufferTextureLayer(
                O.DRAW_FRAMEBUFFER,
                O.COLOR_ATTACHMENT0,
                Me.get(D).__webglTexture,
                oe,
                xt + Gt,
              )),
              O.blitFramebuffer(
                we,
                ke,
                we + pe,
                ke + he,
                Se,
                Ke,
                Se + pe,
                Ke + he,
                O.DEPTH_BUFFER_BIT,
                O.NEAREST,
              ))
          ;(ue.bindFramebuffer(O.READ_FRAMEBUFFER, null),
            ue.bindFramebuffer(O.DRAW_FRAMEBUFFER, null))
        } else if (G !== 0 || S.isRenderTargetTexture || Me.has(S)) {
          let qe = Me.get(S),
            Lt = Me.get(D)
          ;(ue.bindFramebuffer(O.READ_FRAMEBUFFER, j), ue.bindFramebuffer(O.DRAW_FRAMEBUFFER, P))
          for (let ci = 0; ci < _e; ci++)
            (er
              ? O.framebufferTextureLayer(
                  O.READ_FRAMEBUFFER,
                  O.COLOR_ATTACHMENT0,
                  qe.__webglTexture,
                  G,
                  je + ci,
                )
              : O.framebufferTexture2D(
                  O.READ_FRAMEBUFFER,
                  O.COLOR_ATTACHMENT0,
                  O.TEXTURE_2D,
                  qe.__webglTexture,
                  G,
                ),
              dr
                ? O.framebufferTextureLayer(
                    O.DRAW_FRAMEBUFFER,
                    O.COLOR_ATTACHMENT0,
                    Lt.__webglTexture,
                    oe,
                    xt + ci,
                  )
                : O.framebufferTexture2D(
                    O.DRAW_FRAMEBUFFER,
                    O.COLOR_ATTACHMENT0,
                    O.TEXTURE_2D,
                    Lt.__webglTexture,
                    oe,
                  ),
              G !== 0
                ? O.blitFramebuffer(
                    we,
                    ke,
                    we + pe,
                    ke + he,
                    Se,
                    Ke,
                    Se + pe,
                    Ke + he,
                    O.COLOR_BUFFER_BIT,
                    O.NEAREST,
                  )
                : dr
                  ? O.copyTexSubImage3D(ye, oe, Se, Ke, xt + ci, we, ke, pe, he)
                  : O.copyTexSubImage2D(ye, oe, Se, Ke, we, ke, pe, he))
          ;(ue.bindFramebuffer(O.READ_FRAMEBUFFER, null),
            ue.bindFramebuffer(O.DRAW_FRAMEBUFFER, null))
        } else
          dr
            ? S.isDataTexture || S.isData3DTexture
              ? O.texSubImage3D(ye, oe, Se, Ke, xt, pe, he, _e, Qe, ht, $e.data)
              : D.isCompressedArrayTexture
                ? O.compressedTexSubImage3D(ye, oe, Se, Ke, xt, pe, he, _e, Qe, $e.data)
                : O.texSubImage3D(ye, oe, Se, Ke, xt, pe, he, _e, Qe, ht, $e)
            : S.isDataTexture
              ? O.texSubImage2D(O.TEXTURE_2D, oe, Se, Ke, pe, he, Qe, ht, $e.data)
              : S.isCompressedTexture
                ? O.compressedTexSubImage2D(
                    O.TEXTURE_2D,
                    oe,
                    Se,
                    Ke,
                    $e.width,
                    $e.height,
                    Qe,
                    $e.data,
                  )
                : O.texSubImage2D(O.TEXTURE_2D, oe, Se, Ke, pe, he, Qe, ht, $e)
        ;(ue.pixelStorei(O.UNPACK_ROW_LENGTH, kt),
          ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT, hr),
          ue.pixelStorei(O.UNPACK_SKIP_PIXELS, ur),
          ue.pixelStorei(O.UNPACK_SKIP_ROWS, Ft),
          ue.pixelStorei(O.UNPACK_SKIP_IMAGES, bn),
          oe === 0 &&
            D.generateMipmaps === !0 &&
            D.mipmapsAutoUpdate === !0 &&
            O.generateMipmap(ye),
          ue.unbindTexture())
      }),
      (this.initRenderTarget = function (S) {
        Me.get(S).__webglFramebuffer === void 0 && Ne.setupRenderTarget(S)
      }),
      (this.initTexture = function (S) {
        ;(S.isCubeTexture
          ? Ne.setTextureCube(S, 0)
          : S.isData3DTexture
            ? Ne.setTexture3D(S, 0)
            : S.isDataArrayTexture || S.isCompressedArrayTexture
              ? Ne.setTexture2DArray(S, 0)
              : Ne.setTexture2D(S, 0),
          ue.unbindTexture())
      }),
      (this.resetState = function () {
        ;((R = 0), (W = 0), (I = null), ue.reset(), de.reset())
      }),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })))
  }
  get coordinateSystem() {
    return ti
  }
  get outputColorSpace() {
    return this._outputColorSpace
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e
    let t = this.getContext()
    ;((t.drawingBufferColorSpace = He._getDrawingBufferColorSpace(e)),
      (t.unpackColorSpace = He._getUnpackColorSpace()))
  }
}

/**
 * 花瓣几何、20 片装配、矿脉纹与几何合并
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Nc = __roseShaders.Nc
var Rv = __roseShaders.Rv
var { sin: Rt, cos: oo, abs: lo, PI: Ji } = Math
var Cv = 2 * Ji
var fn = [
  [4, 2.36, 1.78, 1.02, 0.21, 1.9],
  [4, 1.8, 2.04, 1.1, 0.89, 1.8],
  [3, 1.34, 2.32, 1.42, 0.07, 1.62],
  [3, 1.04, 2.51, 1.51, 1.04, 1.37],
  [3, 0.76, 2.61, 1.64, 0.15, 1.13],
  [2, 0.45, 2.69, 2.26, 1.44, 0.81],
  [1, 0.23, 2.76, 3.48, 0.21, 0.5],
]
var Oi = 44
var Fi = 42
var Mi = Oi + 1
var si = Mi * (Fi + 1)
var mn = (e, t, i, r, a) =>
  e * (1 - a) ** 3 + 3 * t * a * (1 - a) ** 2 + 3 * i * a * a * (1 - a) + r * a ** 3
function Pv(e, t, i) {
  let [, r, a, n, , s] = fn[e],
    o = e / (fn.length - 1),
    l = 1 + 0.06 * i(),
    c = (0.144 - 0.105 * o) * i(),
    h = 0.13 * i(),
    d = 0.16 * i(),
    u = Ji * i(),
    p = Math.max(0, oo(t + 0.14 + d)),
    m = 0.24 + 0.09 * i(),
    _ = new At(),
    g = [],
    f = []
  for (let T = 0; T <= Fi; T++)
    for (let A = 0; A <= Oi; A++) {
      let v = T === 0 || A === 0 || T === Fi || A === Oi,
        M = (A + (v ? 0 : 0.24 * i())) / Oi,
        C = (T + (v ? 0 : 0.24 * i())) / Fi
      if ((g.push(M, C), T === Fi || A === Oi)) continue
      let B = T * Mi + A,
        L = B + 1,
        z = B + Mi,
        j = z + 1
      i() > 0.03 ? f.push(B, L, z, z, L, j) : f.push(B, L, j, B, j, z)
    }
  ;(_.setIndex(f), _.setAttribute("uv", new Je(g.concat(g), 2)))
  function E(T) {
    let A = new gi(new Float32Array(6 * si), 3)
    for (let M = 0; M < si; M++) {
      let C = 2 * g[2 * M] - 1,
        B = g[2 * M + 1],
        L = lo(C),
        z = B ** 5,
        j = o ** 1.4,
        P = 1 - (0.973 - 0.94 * o) * B ** 2.82,
        R =
          n * C * (0.74 + 0.35 * Rt(Ji * 0.73 * B)) * P +
          (o * 0.91 + 0.19 + d) * B +
          0.19 * Rt(B * Ji) +
          h * z,
        W = (0.031 * Rt(C * 5 + u) * B * B + 0.028 * Rt(11 * B + 3 * C + u) * B) * (1 - 0.55 * o),
        I = 0.079 * lo(C - 0.26 * Rt(B * 5 + u)) * Rt(Ji * B),
        J = Rt(Ji * B) * L ** 3,
        k,
        X
      if (T === 0) {
        let $ = 1 - o * 0.87
        ;((k = mn(0.11 * $, 1.24 * $, 1.17 * $, 0.035 + $ * 0.033, B)),
          (X = mn(0.05 * o, 0.42, 1.84, 2.77 + c - 0.28 * o, B)),
          (k += W * 0.5 + C * 0.19 * $ * Rt(Ji * B)))
      } else {
        let $ = r * l,
          ve = a + c - p * 0.084 * (1 - j),
          Z = lo(C - 0.14 * h),
          ee = B ** 3 * L ** 2
        ;((k = mn(0.052 + 0.086 * (1 - o), s * 0.62, s * 1.14, $, B)),
          (k += C * B * (0.32 - 0.12 * o) * P + W + m * (1 - o) * z),
          (k -= L ** 2 * B * (0.32 - 0.24 * o) * P),
          (k += 0.062 * Rt(Ji * B) * (1 - o) * Rt(C * 3 + u) + 0.12 * J * Rt(C * 2.3 + u)),
          (k += I + 0.092 * ee * (1 - o)),
          (X = mn(0.04 * o, 0.14 + o * 0.67, ve * (0.56 + 0.24 * o), ve, B)),
          (X += z * (0.14 + 0.07 * Rt(u)) * (1 - j)),
          (X -= B * B * (0.24 * L * L + 0.2 * Z) * P * (1 - 0.84 * j)),
          (X += (0.28 - 0.4 * o) * C * B * B * P + W),
          (X += 0.1 * z * (1 - o) * Rt(u) + 0.048 * Rt(4 * C + u) * B * B),
          (X += 0.05 * J * oo(u + 8 * B) + 0.066 * ee * (1 - j)))
        let me = (1 - Math.min(1, 4 * o)) * z
        ;((X += me * (0.066 - 0.16 * L - 0.065 * Rt(4 * C + u))), (k += me * (0.11 - 0.145 * L)))
      }
      A.setXYZ(M, k * Rt(R), X, k * oo(R))
    }
    ;(_.setAttribute("position", A), _.computeVertexNormals())
    let v = _.getAttribute("normal")
    for (let M = 0; M < si; M++) {
      let C = g[2 * M + 1],
        B = g[2 * M] * 2 - 1,
        L = (0.004 + 0.051 * (1 - C ** 2) * (0.96 - 0.72 * B * B)) * (1 - 0.52 * o)
      ;(A.setXYZ(
        M + si,
        A.getX(M) - L * v.getX(M),
        A.getY(M) - L * v.getY(M),
        A.getZ(M) - L * v.getZ(M),
      ),
        v.setXYZ(M + si, -v.getX(M), -v.getY(M), -v.getZ(M)))
    }
    return (_.deleteAttribute("normal"), [A, v])
  }
  for (let [T, A, v] of [
    [0, "bud", "budN"],
    [1, "position", "normal"],
  ]) {
    let [M, C] = E(T)
    ;(_.setAttribute(A, M), _.setAttribute(v, C))
  }
  let b = f.concat(f.map((T) => T + si).reverse()),
    y = (T, A) => b.push(T, T + si, A, A, T + si, A + si)
  for (let T = 0; T < Oi; T++) (y(T, T + 1), y(Fi * Mi + T + 1, Fi * Mi + T))
  for (let T = 0; T < Fi; T++) (y((T + 1) * Mi, T * Mi), y(T * Mi + Oi, (T + 1) * Mi + Oi))
  return (
    _.setIndex(b),
    _.setAttribute("sideCode", new gi(new Float32Array(2 * si).fill(1, si), 1)),
    _
  )
}
function Nv(e) {
  let t = new Wi(),
    i = { position: [], bud: [], normal: [], budN: [], uv: [], blade: [] },
    r = new F(),
    a = 631,
    n = () => (a = (a * 16807) % 2147483647) / 1073741824 - 1
  fn.forEach(([l, , , , c], h) => {
    for (let d = 0; d < l; d++) {
      let u = {
          ...e,
          blade: { value: new Ae(h / (fn.length - 1), n()) },
          petalId: { value: t.children.length + 1 },
        },
        p = new mt({ uniforms: u, vertexShader: Nc, fragmentShader: Rv }),
        m = c + ((d + 0.048 * n()) * Cv) / l,
        _ = new Ut(Pv(h, m, n), p)
      if (
        (_.layers.enable(1),
        (_.rotation.y = m),
        (_.frustumCulled = !1),
        t.add(_),
        h < 3 || (h === 3 && d === 0))
      ) {
        let g = _.geometry.attributes,
          f = Fi * Mi + Math.round(Oi * (0.5 + 0.23 * Rt(7 * d + 4 * h)))
        for (let E of ["position", "bud", "normal", "budN"])
          (r.fromBufferAttribute(g[E], f).applyQuaternion(_.quaternion), i[E].push(r.x, r.y, r.z))
        ;(i.uv.push(g.uv.getX(f), g.uv.getY(f)), i.blade.push(...u.blade.value))
      }
    }
  })
  let s = new At()
  for (let [l, c] of Object.entries(i))
    s.setAttribute(l, new Je(c, ["uv", "blade"].includes(l) ? 2 : 3))
  let o = new ra(
    s,
    new mt({
      vertexShader: Nc,
      defines: { SPARK: 1, GLINT_COUNT: s.attributes.position.count },
      uniforms: e,
      fragmentShader:
        "varying vec3 gleam;void main(){vec2 p=gl_PointCoord-.5;vec2 a=abs(mat2(.951,.309,-.309,.951)*p);float b=(exp(-a.y*90.)+.32*exp(-a.x*105.))*(1.-smoothstep(.01,.46,length(p)));gl_FragColor=vec4(gleam*(.65*b+.42*exp(-length(p)*10.)+1.7*exp(-dot(p,p)*510.)),1.);}",
      transparent: !0,
      depthWrite: !1,
      blending: Ti,
    }),
  )
  return ((o.frustumCulled = !1), (o.renderOrder = 4), t.add(o), t)
}
function Lv() {
  let e = document.createElement("canvas"),
    t = 1536
  e.width = e.height = t
  let i = e.getContext("2d"),
    r = 809,
    a = () => (r = (r * 16807) % 2147483647) / 2147483647,
    n = () => 2 * a() - 1
  ;((i.fillStyle = "#000"), i.fillRect(0, 0, t, t), (i.globalCompositeOperation = "lighter"))
  function s(l, c, h, d, u, p, m) {
    let _ = [[l, c]],
      g = m ? 10 : 6
    for (let f = 0; f < g; f++) {
      let E = h + n() * 0.32,
        b = (d * (1 + n() * 0.59)) / g
      ;((l += Math.cos(E) * b),
        (c += Math.sin(E) * b),
        _.push([l, c]),
        m &&
          a() < 0.22 &&
          s(
            l,
            c,
            h + Math.sign(n()) * (0.21 + 0.64 * a()),
            d * (0.06 + 0.38 * a()),
            u * 0.62,
            p * 0.81,
            m - 1,
          ))
    }
    for (let f = 1; f <= g; f++) {
      let [E, b] = _[f - 1],
        [y, T] = _[f],
        A = Math.sin((Math.PI * (f - 0.45)) / g) ** 0.5,
        v = u * (0.4 + a()) * A
      if (
        (i.beginPath(),
        i.moveTo(E, b),
        i.lineTo(y, T),
        (i.lineWidth = 0.48 + v),
        (i.strokeStyle = `rgba(255,0,0,${p * A * (0.42 + 0.58 * a())})`),
        i.stroke(),
        f < g && m > 0)
      ) {
        let M = v * (0.6 + a() * 4) * Math.sign(n())
        ;(i.beginPath(),
          i.moveTo(E, b),
          i.lineTo(y, T),
          i.lineTo(y - M * Math.sin(h), T + M * Math.cos(h)),
          (i.fillStyle = `rgba(0,255,0,${p * 0.5})`),
          i.fill())
      }
    }
  }
  for (let l = 0; l < 105; l++) {
    let c = a() * t,
      h = a() * t,
      d = 1.57 + n() * 1.08,
      u = 55 + 385 * a() ** 2
    s(c, h, d, u, 0.8 + 1.38 * a(), 0.56 + 0.4 * a(), 2)
    for (let p = 0; p < 9; p++) {
      let m = a() * u,
        _ = c + Math.cos(d) * m + n() * 22,
        g = h + Math.sin(d) * m + n() * 22
      s(_, g, d + n() * 0.14, a() * u * 0.37, 0.47, 0.37, 0)
    }
    for (let p = 0; p < 64; p++) {
      let m = a() * u,
        _ = n() * n() * 68,
        g = c + m * Math.cos(d) - _ * Math.sin(d),
        f = h + m * Math.sin(d) + _ * Math.cos(d)
      ;(i.beginPath(),
        i.ellipse(g, f, 0.43 + a() ** 3 * 2.18, 0.51 + a() ** 3 * 1.17, d, 0, 2 * Math.PI),
        (i.fillStyle = `rgba(0,0,255,${0.18 + 0.82 * a()})`),
        i.fill())
    }
  }
  for (let l = 0; l < 390; l++) {
    let c = a() * Math.PI,
      h = a() * t,
      d = a() * t,
      u = 22 + 220 * a() ** 2,
      p = u * (0.062 + 0.38 * a()),
      m = Math.cos(c),
      _ = Math.sin(c)
    ;(i.beginPath(),
      i.moveTo(h, d),
      i.lineTo(h + u * m, d + u * _),
      i.lineTo(h + u * 0.6 * m - p * _, d + u * 0.6 * _ + p * m))
    let g = i.createLinearGradient(h, d, h - p * _, d + p * m)
    ;(g.addColorStop(0, `rgba(0,255,0,${0.12 + 0.64 * a() ** 3})`),
      g.addColorStop(1, "rgba(0,0,0,0)"),
      (i.fillStyle = g),
      i.fill())
  }
  let o = new zu(e)
  return ((o.anisotropy = 4), o)
}
function Dv(e, t = !1) {
  let i = e[0].index !== null,
    r = new Set(Object.keys(e[0].attributes)),
    a = new Set(Object.keys(e[0].morphAttributes)),
    n = {},
    s = {},
    o = e[0].morphTargetsRelative,
    l = new At()
  l.morphTargetsRelative = o
  let c = 0
  for (let h = 0; h < e.length; ++h) {
    let d = e[h],
      u = 0,
      p = 0
    if (i !== (d.index !== null))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            h +
            ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
        ),
        null
      )
    for (let m in d.attributes) {
      if (!r.has(m))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              '. All geometries must have compatible attributes; make sure "' +
              m +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        )
      ;(n[m] === void 0 && (n[m] = []), n[m].push(d.attributes[m]), u++)
    }
    if (u !== r.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            h +
            ". Make sure all geometries have the same number of attributes.",
        ),
        null
      )
    if (o !== d.morphTargetsRelative)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            h +
            ". .morphTargetsRelative must be consistent throughout all geometries.",
        ),
        null
      )
    for (let m in d.morphAttributes) {
      if (!a.has(m))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              ".  .morphAttributes must be consistent throughout all geometries.",
          ),
          null
        )
      if (d.morphAttributes[m].length !== e[0].morphAttributes[m].length)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              '. All geometries must have the same number of morph targets for the "' +
              m +
              '" morph attribute.',
          ),
          null
        )
      ;(s[m] === void 0 && (s[m] = []), s[m].push(d.morphAttributes[m]), p++)
    }
    if (p !== a.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            h +
            ". Make sure all geometries have the same number of morph attributes.",
        ),
        null
      )
    if (t) {
      let m
      if (i) m = d.index.count
      else if (d.attributes.position !== void 0) m = d.attributes.position.count
      else
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              ". The geometry must have either an index or a position attribute",
          ),
          null
        )
      ;(l.addGroup(c, m, h), (c += m))
    }
  }
  if (i) {
    let h = 0,
      d = []
    for (let u = 0; u < e.length; ++u) {
      let p = e[u].index
      for (let m = 0; m < p.count; ++m) d.push(p.getX(m) + h)
      h += e[u].attributes.position.count
    }
    l.setIndex(d)
  }
  for (let h in n) {
    let d = Lc(n[h])
    if (!d)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
            h +
            " attribute.",
        ),
        null
      )
    l.setAttribute(h, d)
  }
  for (let h in s) {
    let d = s[h][0].length
    if (d !== 0) {
      ;((l.morphAttributes = l.morphAttributes || {}), (l.morphAttributes[h] = []))
      for (let u = 0; u < d; ++u) {
        let p = []
        for (let _ = 0; _ < s[h].length; ++_) p.push(s[h][_][u])
        let m = Lc(p)
        if (!m)
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
                h +
                " morphAttribute.",
            ),
            null
          )
        l.morphAttributes[h].push(m)
      }
    }
  }
  return l
}
function Lc(e) {
  let t,
    i,
    r,
    a = -1,
    n = 0
  for (let c = 0; c < e.length; ++c) {
    let h = e[c]
    if ((t === void 0 && (t = h.array.constructor), t !== h.array.constructor))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
        ),
        null
      )
    if ((i === void 0 && (i = h.itemSize), i !== h.itemSize))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
        ),
        null
      )
    if ((r === void 0 && (r = h.normalized), r !== h.normalized))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
        ),
        null
      )
    if ((a === -1 && (a = h.gpuType), a !== h.gpuType))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
        ),
        null
      )
    n += h.count * i
  }
  let s = new t(n),
    o = new gi(s, i, r),
    l = 0
  for (let c = 0; c < e.length; ++c) {
    let h = e[c]
    if (h.isInterleavedBufferAttribute) {
      let d = l / i
      for (let u = 0, p = h.count; u < p; u++)
        for (let m = 0; m < i; m++) {
          let _ = h.getComponent(u, m)
          o.setComponent(u + d, m, _)
        }
    } else s.set(h.array, l)
    l += h.count * i
  }
  return (a !== void 0 && (o.gpuType = a), o)
}
var Wt = -2.48

/**
 * 水面、倒影与水晶底座
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
function Iv(e) {
  let t = new Uint8Array(16384)
  for (let r = 0; r < t.length; r++) t[r] = e() * 256
  let i = new en(t, 128, 128, Hn)
  return (
    (i.wrapS = i.wrapT = gr),
    (i.minFilter = hi),
    (i.magFilter = wt),
    (i.generateMipmaps = !0),
    (i.needsUpdate = !0),
    i
  )
}
var Uv = __roseShaders.Uv
var Dc = __roseShaders.Dc
var Ov =
  Dc +
  "uniform float floorLevel;uniform vec3 refractionTint;float a(float d){float width=.057+.72*fwidth(d);float e=abs(fract(d+.5)-.5);return exp(-e*e/(width*width))*.057/width;}float f(float d,float pixel,float width){float w=width+.62*pixel;vec3 x=vec3(d,d+4.4*width,d+1.3*width)/vec3(w,.7*w,7.*w);return dot(exp(-x*x),vec3(width/w,.46*width/w,.19));}void main(){vec3 g=reflectedEdge();vec2 p=world.xz;float h=length(p);float i=haze();float j=(1.-i)*(1.-smoothstep(6.,9.8,h));float t=time*.085;vec2 k=p*vec2(.81,1.28)+vec2(t,-.53*t);float l=noiseAt(k)-.5;float m=noiseAt(3.1*k.yx+vec2(t,3.6))-.5;float n=noiseAt(7.4*p+1.63*m+vec2(0.,t))-.5;float o=noiseAt(41.*p);float q=.64*l+.27*m+.08*n;float s=h*1.36+q-t*1.48;float u=floorLevel*(a(s)+.53*a(2.36*s+1.14*m+t));float v=exp(-h*h*.105);float y=smoothstep(-.24,.41,q+.5*n+.18*o);float z=floorLevel*(.44+.56*cos(6.283*s));float A=(.39*u+.12*z)*(.24+y);vec3 c=mix(vec3(.12,.12,.27),vec3(.52,.36,.50),.24+q+.31*v);c+=vec3(.115,.106,.20)*(y+.32*o);c+=vec3(.18,.115,.067)*v*(.81+.19*open);c+=g*A*(.88+.18*charge+.31*peak);vec2 B=p*vec2(.67,2.74);c=soften(c);c+=g*exp(-dot(B,B))*(.18+.056*peak);float C=exp(-h*h*.21);c+=g*C*(.095+.23*u+.085*z)*(.56+y);c*=1.-.33*smoothstep(2.45,5.9,-distanceBack);c=mix(c,horizonTint(),.74*i);if(j<.002)discard;vec3 D=c*vec3(.34,.38,.415);vec3 E=edgeTint-vec3(255.,210.,150.)/255.;D+=(vec3(1.,.72,.38)+.53*E)*((.065+.32*C)*A+.13*C*u);float F=h+.024*m-.014*sin(3.*time)-.19;D+=g*exp(-F*F*4600.)*(.32+.42*y)*floorLevel;D+=(vec3(1.,.81,.53)+.32*E)*exp(-dot(B,B)*4.)*.19;float G=smoothstep(-.04,.085,D.b-D.r);D+=G*D.b*vec3(-.025,.04,.14);c=mix(c,D,grade);c+=.35*c.b*G*(petalTint-vec3(40.,91.,218.)/255.);float H=smoothstep(.40,.94,dissolve);if(birth<2.86||(birth>5.46&&birth<6.5)||H>0.){float I=mix(1.-smoothstep(1.20,2.86,birth),1.,H);float J=smoothstep(5.46,5.63,birth)*(1.-smoothstep(6.05,6.5,birth));float r=h+smoothstep(.02,.68,h)*(.096*l+.041*m+.016*n);float pixel=fwidth(r);float K=.33+.60*y+.18*o;vec3 L=mix(petalTint,refractionTint,.72);vec3 M=mix(vec3(1.,.69,.36),edgeTint,.59);if(I>0.){float N=exp(-.68*r*r);float O=birth*(1.-H);float P=a(3.7*r+1.1*q+.077*n-.66*O);vec3 Q=vec3(.012,.017,.048)+petalTint*(.046+.14*y+.10*N);Q+=L*N*(.048+.13*y+.10*P*floorLevel);Q+=L*exp(-h*h*29.)*(.21+.08*sin(4.3*O));c=mix(c,Q,I*(1.-.68*i));float R=.72*f(r-.69-1.39*birth,pixel,.011)+.93*f(r-.21-1.27*birth,pixel,.008)+smoothstep(.39,.58,birth)*f(r-1.48*(birth-.39),pixel,.009);float S=smoothstep(.69,1.,dissolve);R=mix(R,.72*f(r-.69*S,pixel,.011)+.93*f(r-.21*S,pixel,.008),S);float T=R*K*floorLevel*exp(-.22*r);c+=I*M*(.93*T/(1.+.58*T));}if(J>0.){float U=f(r-2.64*(birth-5.46),pixel,.025);c+=J*(1.-H)*mix(L,M,.73)*U*floorLevel*K*.38*max(1.-c,vec3(0.));}}gl_FragColor=vec4(c*light,j);}"
var Fv =
  Dc +
  "uniform vec3 lamp,warmLamp;uniform sampler2D backplate;uniform vec2 resolution;varying vec3 crystal;varying vec2 facet;float a(float d,float width){float x=d/width;return 1./(1.+x*x);}void main(){vec3 b=reflectedEdge();float e=haze();float f=crystal.x,height=crystal.y,seed=crystal.z;vec3 n=normalize(cross(dFdx(-eye),dFdy(-eye)));vec3 g=normalize(eye);vec3 h=reflect(-g,n);float i=pow(1.-clamp(dot(g,n),0.,1.),3.);float j=.92-.46*i;vec2 uv=gl_FragCoord.xy/resolution;vec2 k=(refract(-g,n,.657)+g).xy*vec2(resolution.y/resolution.x,1.);float l=(.048+.035*f)*(1.-.46*height);vec3 m=texture2D(backplate,clamp(uv+k*l,.002,.998)).rgb;vec3 o=texture2D(backplate,clamp(uv-k*.036-vec2(0.,.033*height),.002,.998)).rgb;float p=noiseAt(world.xz*6.1+world.y*vec2(3.2,1.9));float q=height+world.x*.61-world.z*.45+seed*.73+.11*p;float r=a(fract(q)-.42,.059)+.39*a(fract(q)-.54,.025);vec3 s=mix(vec3(.73,.61,.91),vec3(.52,.78,.96),seed);s+=.28*(petalTint-vec3(40.,91.,218.)/255.);float t=a(h.y-.46-.27*h.x,.15);float u=facet.x;float v=1.-smoothstep(0.,max(.012,.87*fwidth(facet.y)),abs(facet.y));float w=a(dot(h,vec3(.58,.41,-.67))+.13,.14);float A=smoothstep(-.7,.82,h.x+.21*h.z);vec3 c=mix(m,o,.21+.47*r)*s*j*(.48+.57*A);float B=pow(max(0.,dot(h,lamp)),26.);float C=pow(max(0.,dot(h,warmLamp)),36.);vec3 D=s*(.05+.115*p+.17*r+.19*t);D+=vec3(.79,.95,1.)*(.48*B+.35*i+.22*w+.16*r*t);float E=pow(.5+.5*sin(seed*8.1+height*5.6+time*.62),5.);D+=b*(.56*C+.18*a(h.x-.48*h.y-.43,.055));D+=mix(s,b,.53+.42*warmLamp.x)*(u*(.14+.53*E)+v*(.14+.28*A));D+=b*max(facet.y,0.)*(.22+.52*E);c+=D*(.36+.59*height+.18*f)*light*(1.+.12*peak);c*=.67+.33*smoothstep(-.07,.24,height);c=mix(c,horizonTint()*light,.51*e);if(height<0.)discard;c*=mix(vec3(1.),vec3(.85,.79,.68),grade);gl_FragColor=vec4(c,(1.-e*e)*(.83+.15*i)*smoothstep(1.16,2.09,birth)*(1.-smoothstep(.39,.86,dissolve)));}"
var Bv = __roseShaders.Bv
function zv(e) {
  let t = [],
    i = [],
    r = [],
    a = [],
    n = [],
    s = Math.PI * 2
  function o(d, u, p, m, _, g) {
    let f = e() * s,
      E = g * m,
      b = (e() - 0.5) * 0.28 * m,
      y = 0.62 + 0.36 * e(),
      T = [],
      A = [],
      v = [],
      M = [],
      C = e(),
      B = 0.1 + 0.31 * e(),
      L = (e() - 0.5) * 0.23
    for (let j = 0; j < 6; j++) {
      let P = f + (s * (j + 0.18 * e())) / 6,
        R = p * (0.88 + 0.22 * e())
      M.push([R * Math.cos(P), R * y * Math.sin(P)])
    }
    for (let j = 0; j < 6; j++) {
      let [P, R] = M[j],
        W = 0.57 + 0.12 * _ + 0.11 * e() + (0.063 * P) / p
      for (let I of [(j + 6 - 1) % 6, (j + 1) % 6]) {
        let J = P * 0.946 + M[I][0] * 0.054,
          k = R * 0.946 + M[I][1] * 0.054,
          X = ($, ve) => [d + J * ve + E * $, Wt + m * $, u + k * ve + b * $]
        ;(T.push(X(-0.07, 1.04)), A.push(X(W, 0.8)), v.push(X(0.97 + (L * J) / p, B)))
      }
    }
    function z(j, P, R, W, I, J, k) {
      ;(t.push(...j, ...P, ...R), r.push(W, I, W, J, W, k))
      for (let X of [j, P, R]) i.push(_, (X[1] - Wt) / m, C)
    }
    for (let j = 0; j < T.length; j++) {
      let P = (j + 1) % T.length
      for (let [R, W, I] of [
        [T, A, -1],
        [A, v, 0],
      ]) {
        let J = j % 2 === 0 ? 1 : 0
        ;(z(R[j], W[j], R[P], J, I, I + 1, I), z(W[j], W[P], R[P], J, I + 1, I + 1, I))
      }
      j > 0 && P !== 0 && z(v[0], v[P], v[j], 0, 1, 1, 1)
    }
  }
  let l = [
    [-4.73, 1.04, 0.48, 0.42, 0.26, -0.36],
    [4.86, 1.32, 0.55, 0.36, 0.17, 0.54],
    [-3.47, -1.23, 0.22, 0.65, 0.68, -0.32],
    [3.89, -1.05, 0.24, 0.91, 0.89, 0.13],
    [-5.49, -2.73, 0.42, 0.49, 0.38, 0.29],
    [5.2, -2.98, 0.38, 0.39, 0.34, 0.31],
    [-2.49, 0.64, 0.14, 0.22, 0.51, 0.23],
    [2.65, 0.21, 0.12, 0.27, 0.64, -0.19],
  ]
  for (let [d, u, p, m, _, g] of l) {
    o(d, u, p, m, _, g)
    for (let f of [-1, 1]) {
      let E = 0.48 + 0.25 * e(),
        b = f * g < 0
      o(
        d + f * p * 1.09,
        u + p * (0.13 + 0.58 * e()),
        p * E,
        m * E * (b ? 1.07 : 0.66),
        _ * 0.86,
        g * 0.5 + f * (0.29 + 0.43 * e()),
      )
    }
    for (let [f, E] of [
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      (a.push(d + f * p * 3.04, Wt + 0.002, u + E * p * 1.97), n.push(f, E))
  }
  let c = new At()
  ;(c.setAttribute("position", new Je(t, 3)),
    c.setAttribute("ore", new Je(i, 3)),
    c.setAttribute("uv", new Je(r, 2)))
  let h = new At()
  return (
    h.setAttribute("position", new Je(a, 3)),
    h.setAttribute("uv", new Je(n, 2)),
    { geometry: c, shadows: h }
  )
}
function kv(e) {
  let t = 29107,
    i = () => (t = (t * 16807) % 2147483647) / 2147483647,
    r = new Wi(),
    a = {
      uniforms: { ...e, strata: { value: Iv(i) } },
      vertexShader: Uv,
      transparent: !0,
      toneMapped: !1,
    },
    n = new Ki(20, 20).rotateX(-Math.PI / 2).translate(0, Wt, 0),
    s = new Ut(n, new mt({ ...a, fragmentShader: Ov, depthWrite: !1 })),
    { geometry: o, shadows: l } = zv(i),
    c = new Ut(
      l,
      new mt({
        uniforms: { birth: e.birth, dissolve: e.dissolve },
        vertexShader:
          "varying vec2 offset;void main(){offset=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: Bv,
        transparent: !0,
        depthWrite: !1,
        toneMapped: !1,
      }),
    ),
    h = new Ut(o, new mt({ ...a, fragmentShader: Fv, defines: { MINERAL: 1 } }))
  return ((s.renderOrder = -17), (c.renderOrder = -16), (h.renderOrder = -15), r.add(s, c, h), r)
}
var lr = (...e) => new F(...e)
var gn = (e) => new Fl(e.map((t) => lr(...t)))

/**
 * 花茎、叶片、萼片与花心光晕
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
function vn(e, t, i = 0, r) {
  let { position: a, uv: n } = e.attributes,
    s = new Je(new Float32Array(a.count * 3), 3),
    o = new Je(new Float32Array(a.count * 4), 4),
    l = t,
    c = -1
  for (let h = 0; h < a.count; h++) {
    let d = n.getY(h)
    ;(r && d !== c && (l = r(d)),
      (c = d),
      s.setXYZ(h, l.x, l.y, l.z),
      o.setXYZW(h, t.x, t.y, t.z, i))
  }
  return (e.setAttribute("spine", s), e.setAttribute("pivot", o), e)
}
function Ic(e, t, i) {
  let r = t > 0.05,
    a = new td(e, r ? 52 : 14, 1, r ? 10 : 7),
    { position: n, normal: s, uv: o } = a.attributes,
    l = new F()
  for (let c = 0; c < n.count; c++) {
    let h = o.getX(c),
      d = o.getY(c),
      u = (r ? 2.15 : 0.84) * h + 0.17 * Math.sin(9 * h),
      p =
        1 + 0.052 * Math.sin(6 * Math.PI * d + 15 * h) + 0.04 * Math.cos(14 * Math.PI * d - 9 * h),
      m = r ? 0.038 * Mt.smoothstep(h, 0.88, 0.98) : 0,
      _ = (t * (1 - h) + i * h + m) * p
    ;(l.fromBufferAttribute(s, c).applyAxisAngle(e.getTangentAt(h), u),
      s.setXYZ(c, l.x, l.y, l.z),
      l.multiplyScalar(_).add(e.getPointAt(h)),
      n.setXYZ(c, l.x, l.y, l.z),
      o.setXY(c, d + (r ? 2 : 4), h))
  }
  return a
}
function Uc(e, t, i, r, a = !1) {
  let n = new Ki(1, 1, a ? 10 : 24, a ? 24 : 112),
    { position: s, uv: o } = n.attributes
  for (let l = 0; l < s.count; l++) {
    let c = o.getX(l) * 2 - 1,
      h = o.getY(l),
      d = e.getPoint(h),
      u = e.getTangent(h),
      p = (0.002 + Math.sin(h * Math.PI) ** 0.83) * t * (a ? 1.55 - 1.35 * h : 1.43 - 0.89 * h),
      m = a ? 0.32 * h : 0.16 + 0.49 * h - 0.26 * Math.sin(5.8 * h),
      _ = r
        .clone()
        .cross(u)
        .normalize()
        .applyAxisAngle(u, i * m),
      g = u.clone().cross(_),
      f = 2 * Math.PI * (13 * h + 0.24 * Math.sin(7 * h) + 0.11 * c),
      E = a ? 0 : c ** 4 * (0.029 * Math.sin(f) - 0.012 * Math.sin(2 * f)),
      b = 0.28 * Math.abs(c) - 0.11 * c * c + 0.125 * c ** 4 * Math.sin(9 * h + i)
    ;(d.addScaledVector(_, c * p * (1 + E + 0.09 * c * Math.sin(7 * h + i))),
      d.addScaledVector(g, p * (b + 0.04 * c * c * Math.sin(17 * h + i * c))),
      s.setXYZ(l, d.x, d.y, d.z),
      a && o.setX(l, o.getX(l) + 6))
  }
  return (n.computeVertexNormals(), n)
}
var Gv = `attribute vec3 spine;attribute vec4 pivot;uniform float birth,stemProgress,budScale;varying vec3 gaze,N;varying vec2 tex;varying float height,front;void main(){vec3 p=position;float t=uv.y;front=0.;if(birth<3.84){if(uv.x>5.5){p=pivot.xyz+(position-pivot.xyz)*budScale;front=budScale*1.94-.22-t;}else if(uv.x>1.5&&uv.x<3.5){float a=stemProgress-t;float b=smoothstep(0.,.042,a+.052*smoothstep(2.88,3.13,birth));p=mix(spine,position,b);front=a;}else{float c=(birth-mix(1.95,2.23,pivot.w))/mix(1.07,1.19,pivot.w);if(uv.x>3.5){float d=smoothstep(0.,.23,c);p=pivot.xyz+(position-pivot.xyz)*d;front=c/.23-t;}else{float d=smoothstep(.23,.92,c);float e=smoothstep(.26+.17*t,.76+.24*t,c);vec3 f=position-spine;p=pivot.xyz+d*(spine-pivot.xyz+f*(.14+.86*e));p.y+=1.04*d*(1.-d)*t*t+1.08*d*(1.-e)*length(f);front=(c-.25)*1.78-t;}}}vec4 mv=modelViewMatrix*vec4(p,1.);gaze= -mv.xyz;N=normalMatrix*normal;tex=uv;height=p.y-(${Wt});gl_Position=projectionMatrix*mv;}`
var Hv = __roseShaders.Hv
function Vv(e) {
  let t = new Ki(1.9, 1.9),
    i = new mt({
      uniforms: e,
      transparent: !0,
      depthWrite: !1,
      blending: Ti,
      vertexShader:
        "varying vec2 p;void main(){p=2.*uv-1.;vec4 a=modelViewMatrix*vec4(0.,0.,0.,1.);a.xy+=position.xy*vec2(1.,.24+.76*abs(viewMatrix[1][2]));a.z+=.12;gl_Position=projectionMatrix*a;}",
      fragmentShader:
        "varying vec2 p;uniform float light,peak,charge,grade,birth,dissolve;uniform vec3 edgeTint;void main(){float d=dot(p,p);vec3 c=vec3(.19,.104,.056)*exp(-5.*d)+vec3(.28,.19,.14)*exp(-32.*d);c+=vec3(.34,.23,.135)*exp(-6.*p.x*p.x-144.*p.y*p.y);c+=.45*c.r*(edgeTint-vec3(255.,210.,150.)/255.);c*=mix(1.,.52,grade)*mix(.3,1.,smoothstep(1.14,2.7,birth));c*=1.-.7*smoothstep(.55,.94,dissolve);gl_FragColor=vec4(c*light*(1.+.23*peak+.15*charge),1.);}",
    }),
    r = new Ut(t, i)
  return (r.position.set(0.016, Wt, 0.01), (r.renderOrder = -13), r)
}
function Wv(e, t, i) {
  let r = gn([
      [0.016, Wt, 0.01],
      [-0.084, -1.87, -0.072],
      [0.126, -0.9, 0.062],
      [-0.04, t - 0.49, -0.022],
      [0, t + 0.09, 0],
    ]),
    a = [vn(Ic(r, 0.087, 0.058), r.getPointAt(0), 0, (l) => r.getPointAt(l))],
    n = 0.86
  for (let [l, c, h] of [
    [0.245, -1, 0.33],
    [0.514, 1, 0.51],
  ]) {
    let d = r.getPointAt(l),
      u = new Hi().setFromAxisAngle(lr(0, 1, 0), -c * h),
      p = (y, T, A) =>
        d
          .clone()
          .add(lr(y * c, T, A).applyQuaternion(u))
          .toArray(),
      m = c < 0,
      _ = p(0.34, m ? 0.24 : 0.3, -0.045),
      g = gn([p(0, 0, 0), p(0.14, 0.15, -0.01), _])
    a.push(vn(Ic(g, 0.032, 0.016), d, m ? 0 : 1))
    let f = gn(
        m
          ? [
              _,
              p(0.65, 0.34, -0.09),
              p(1.02, 0.31, -0.02),
              p(1.29, 0.23, 0.04),
              p(1.52, 0.26, 0.08),
            ]
          : [_, p(0.63, 0.5, -0.07), p(0.96, 0.64, -0.06), p(1.22, 0.7, 0.01), p(1.43, 0.84, 0.07)],
      ),
      E = Uc(f, m ? 0.228 : 0.207, m ? -1.04 : 0.72, lr(0, 0, 1).applyQuaternion(u)),
      b = lr(..._)
    ;(E.translate(-b.x, -b.y, -b.z)
      .scale(n, n, n)
      .translate(..._),
      a.push(vn(E, b, m ? 0 : 1, (y) => f.getPoint(y).lerp(b, 1 - n))))
  }
  for (let l = 0; l < 5; l++) {
    let c = (2 * Math.PI * l) / 5 + 0.17,
      h = (p, m) => [
        Math.cos(c) * p * i,
        t + (m - 0.43 * Math.sin(c) * p) * i,
        Math.sin(c) * p * i,
      ],
      d = 1.03 + 0.11 * Math.sin(3 * c),
      u = gn([h(0.035, -0.21), h(0.22, -0.097), h(0.62, 0.004), h(d, 0.27 + 0.08 * Math.cos(c))])
    a.push(vn(Uc(u, 0.126 * i, 0.86, lr(0, 1, 0), !0), lr(0, t, 0)))
  }
  let s = new mt({ side: Yt, uniforms: e, vertexShader: Gv, fragmentShader: Hv }),
    o = new Ut(Dv(a), s)
  return ((o.o = (l, c) => r.getPointAt(l, c)), o.add(Vv(e)), o)
}

/**
 * 程序化星河与星尘
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var co = __roseShaders.co
var Xv =
  co +
  "varying vec2 plane;varying float veilLight;void main(){plane=position.xy;vec2 a=plane*dilation();veilLight=clearance(a)*mix(1.,.42,smoothstep(1.18,4.08,a.y));gl_Position=capture?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(disc(a),1.);}"
var jv =
  co +
  "varying vec2 plane;varying float veilLight;uniform sampler2D cloud;vec2 e(vec2 p){vec2 f=fract(p);return texture2D(cloud,(floor(p)+f*f*(3.-2.*f)+.5)/256.).rg-.5;}float g(float x){return exp(-x*x);}void main(){float r=length(plane);if(r<1.35||r>6.35)discard;vec2 p=rotateBy(plane,-.082*phase);vec2 q=rotateBy(p,-1.32*r);vec2 a=e(q*.86+vec2(.13*time,8.));vec2 b=e(q*2.46+a*1.6-vec2(12.,.09*time));vec2 c=e(q*6.5+1.37*b);vec2 d=e(q*18.+2.1*c);float h=.37*a.x+.16*b.y+.067*c.x+.026*d.x;float i=3.*atan(p.y,p.x)-3.96*(r-3.7)+3.2*h;float j=.5+.5*cos(i);float k=.5+.5*cos(2.*i+3.8*a.y+1.7*b.x+.36*d.y);float l=g((r-3.68+h)/1.30);float m=clamp(.72+.64*a.y+.52*b.x+.34*c.y+.23*d.y,.06,1.45);float n=pow(j,3.)*(.34+.74*pow(k,4.));float o=g((r-3.57+.28*sin(i)+h)*2.7);float s=l*m*(.30+.58*n+.22*o)+.085*l;float t=smoothstep(1.35,2.23,r)*(1.-smoothstep(4.98,6.35,r));vec3 u=mix(vec3(.20,.37,.77),vec3(.55,.46,.96),smoothstep(-.4,.4,a.x));u+=vec3(.30,.26,.15)*smoothstep(.72,1.24,m)*j;float v=(.36+.086*peak+.04*charge)*light*veilLight*smoothstep(1.42,3.44,birth);u+=.35*(petalTint-vec3(40.,91.,218.)/255.);u*=mix(vec3(1.),vec3(.93,.85,.61),grade);gl_FragColor=vec4(u,s*t*v*mix(1.,.85,grade)*galaxyLevel);}"
var qv =
  co +
  "attribute vec4 style;varying vec3 color;varying vec2 sprite;void main(){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;if(capture)return;float b=style.x,size=style.y,hue=style.z,kind=style.w;float c=b*154.;float d=.5+.5*sin(time*(1.12+b*2.7)+c);vec3 p=position;float e;float f=0.;float g=0.;if(kind<.5){float h=length(position.xz);float i=phase*(.082+.008*(3.6-h)+.006*(b-.5));vec2 j=rotateBy(position.xz,i)*dilation();p=disc(j);p.y+=position.y*(.88+.34*peak)+.032*sin(c+time*.61);e=(.20+.69*sqrt(size))*(.48+.66*d);e*=smoothstep(1.25,2.28,h)*(1.-smoothstep(4.9,6.38,h));e*=(.94-.46*smoothstep(1.18,4.08,p.z))*clearance(j);g=smoothstep(.62,1.,size)*pow(d,5.);size=2.63+4.92*size+4.2*g;}else if(kind>2.5){float a=position.x+.106*phase;vec2 k=vec2(cos(a),sin(a));float l=sin(3.*a-.083*phase+.72);float m=1.1+.41*l;float h=3.37+.49*l+.24*k.x+m*position.z;vec2 j=k*h*dilation();p=orbitPoint(j,-.07-.205*j.x+.17*l+.07*j.y+m*position.y);float n=.5+.5*cos(3.*a-.173*phase+1.3*l);float o=smoothstep(.12,.82,abs(k.x));e=(.18+.55*sqrt(size))*(.46+.63*d)*(.14+.86*o)*(.4+.6*n);e*=clearance(j)*(.88-.45*smoothstep(.68,3.15,j.y));g=smoothstep(.78,1.,size)*pow(d,5.);f=smoothstep(.84,1.,b);e*=1.-.74*f;size=2.7+4.9*size+3.7*g+13.*f;}else{p.x+=.26*sin(.31*time+c);p.y+=.29*sin(.39*time+c*1.21);p.z+=.25*cos(.23*time+c);f=smoothstep(3.,5.,p.z)+.56*smoothstep(3.5,7.,-p.z);e=(.25+.83*d)*(.48+.58*size)*(1.-.60*f);size=4.4+6.*size+f*(5.+14.*size);if(kind>1.5){float q=fract(b+time*(.043+.065*style.y));p.y=4.6-10.*q;e=(.62+.46*d)*smoothstep(0.,.21,q)*(1.-smoothstep(.55,.82,q));size=18.+35.*style.y;f=0.;}}vec4 mv=modelViewMatrix*vec4(p,1.);vec4 r=projectionMatrix*mv;vec2 s=.5*(r.xy/r.w+1.)-pointer.xy;s.x*=resolution.x/resolution.y;float t=exp(-dot(s,s)*70.)*pointer.z;mv.xy+=(s+.43*vec2(-s.y,s.x))*t*3.1;gl_Position=projectionMatrix*mv;float u=clamp(10.4/ -mv.z,.5,1.75);gl_PointSize=clamp(size*resolution.y/720.*u,1.5,154.);vec3 v=mix(vec3(.19,.53,1.),vec3(.82,.91,1.),smoothstep(.04,.67,hue));vec3 A=mix(vec3(1.,.56,.39),vec3(1.,.92,.77),smoothstep(.77,1.,hue));vec3 B=hue>.73?A:v;vec3 C=hue>.54?vec3(1.,.738,.42):mix(v,vec3(.78,.8,.93),.38);vec3 D=mix(B,C,grade);if(kind>2.5)D=mix(vec3(.35,.66,1.),vec3(.88,.69,1.),hue);else if(kind>.5&&hue<.26)D=vec3(.095,.89,1.);vec3 E=hue>.54?edgeTint-vec3(255.,210.,150.)/255.:refractionTint-vec3(87.,206.,255.)/255.;D=max(vec3(0.),D+.32*E)*mix(vec3(1.),vec3(.95,.82,.72),grade);float F=smoothstep(1.42,3.44,birth);if(kind>.5&&kind<2.5)F=.27+.73*F;color=D*e*light*galaxyLevel*F*(1.+.44*peak+.19*charge+.23*t);sprite=vec2(f,kind==2.?-1.:g);}"
var Yv = __roseShaders.Yv
function Kv(e) {
  let t = new Wi()
  t.name = "Stellar river"
  let i = 731,
    r = () => (i = (i * 16807) % 2147483647) / 2147483647,
    a = () => (r() + r() + r() + r() - 2) * 1.73,
    n = new Uint8Array(256 * 256 * 2)
  for (let _ = 0; _ < n.length; _++) n[_] = r() * 256
  let s = new en(n, 256, 256, Ri)
  ;((s.wrapS = s.wrapT = gr), (s.minFilter = s.magFilter = wt), (s.needsUpdate = !0))
  let o = { ...e, cloud: { value: s } },
    l = (_, g) =>
      new mt({
        uniforms: o,
        vertexShader: _,
        fragmentShader: g,
        transparent: !0,
        depthWrite: !1,
        blending: Ti,
        toneMapped: !1,
        side: Yt,
        forceSinglePass: !0,
      }),
    c = new Ut(new Ki(12.8, 12.8, 66, 66), l(Xv, jv))
  ;((c.renderOrder = 2), (c.frustumCulled = !1), t.add(c))
  let h = [],
    d = [],
    u = Math.PI * 2
  for (let _ = 0; _ < 16400; _++) {
    let g = _ % 3,
      f = a(),
      E = 3.74 + 1.09 * a(),
      b = _ < 9300 ? (E - 3.7) * 1.32 + (g * u) / 3 + 0.148 * f : u * r(),
      y = a() * (_ < 9300 ? 0.092 : 0.29) + 0.056 * Math.sin(4 * b + 1.6 * E),
      T = _ >= 13e3
    T ? h.push(b, 0.17 * y, 0.135 * f) : h.push(E * Math.cos(b), y, E * Math.sin(b))
    let A = r() > 0.86 ? 0.73 + 0.27 * r() : 0.73 * r()
    d.push(r(), r() ** 4.3, A, T ? 3 : 0)
  }
  for (let _ = 0; _ < 555; _++) {
    let g = (r() - 0.5) * 14,
      f = Math.abs(g) < 2.45 ? -2.7 - 4 * r() : 12 * r() - 7
    ;(h.push(g, r() * 7.7 - 3, f), d.push(r(), r() ** 2, r(), 1))
  }
  for (let _ = 0; _ < 53; _++) {
    let g = (r() - 0.5) * 12,
      f = Math.abs(g) < 2.35 ? -4 * r() - 2 : r() * 6.6 - 3.8
    ;(h.push(g, 0, f), d.push(r(), r() ** 3, 0.76 + 0.2 * r(), 2))
  }
  let p = new At()
  ;(p.setAttribute("position", new Je(h, 3)), p.setAttribute("style", new Je(d, 4)))
  let m = new ra(p, l(qv, Yv))
  return ((m.renderOrder = 3), (m.frustumCulled = !1), t.add(m), t)
}

/**
 * 薄雾与体积流光
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Zv = __roseShaders.Zv
var Jv = __roseShaders.Jv
function $v(e, t) {
  let i = new Uint8Array(32768),
    r = 921
  for (let o = 0; o < i.length; o++) i[o] = (r = (r * 16807) % 2147483647) >>> 23
  let a = new en(i, 128, 128, Ri)
  ;((a.wrapS = a.wrapT = gr), (a.minFilter = a.magFilter = wt), (a.needsUpdate = !0))
  let n = new yd().copy(new Ki(1, 1, 150, 12))
  n.instanceCount = 2
  let s = new Ut(
    n,
    new mt({
      uniforms: { ...e, vapor: { value: a } },
      vertexShader: Zv,
      fragmentShader: Jv,
      transparent: !0,
      depthWrite: !1,
      side: Yt,
      forceSinglePass: !0,
      blending: Ti,
    }),
  )
  return ((s.position.y = t), (s.renderOrder = 1), (s.frustumCulled = !1), s)
}

/**
 * 生长粒子与花瓣流光
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Qv = __roseShaders.Qv
function e0(e, t) {
  let i = 5927,
    r = () => (i = (i * 16807) % 2147483647) / 2147483647,
    a = () => r() + r() + r() - 1.5,
    n = [],
    s = []
  for (let c = 0; c < 864; c++)
    (n.push(r(), a(), a()), s.push(r() ** 3, r(), c < 264 ? 0 : 1 + ((c % 3) * 2 * Math.PI) / 3))
  for (let c = 0; c < 241; c++)
    (n.push(r(), a(), a()), s.push(r() ** 2, r(), c === 0 ? -3 : c <= 132 ? -2 : -1))
  let o = new At()
  ;(o.setAttribute("position", new Je(n, 3)), o.setAttribute("grain", new Je(s, 3)))
  let l = new ra(
    o,
    new mt({
      uniforms: { ...e, heights: { value: new Ae(Wt, t) } },
      vertexShader: Qv,
      fragmentShader:
        "varying vec3 radiance;varying float spark;void main(){vec2 p=gl_PointCoord-.5;float r=dot(p,p);if(spark>.5){vec2 q=abs(mat2(.984,.178,-.178,.984)*p);float a=exp(-q.y*225.-q.x*7.)+.67*exp(-q.x*178.-q.y*11.);float c=exp(-r*1980.);float d=.38*exp(-r*142.)+.14*exp(-r*22.);vec3 e=mix(radiance,vec3(max(radiance.r,max(radiance.g,radiance.b))),c);gl_FragColor=vec4(e,(c+d+.6*a)*(1.-smoothstep(.33,.49,length(p))));return;}gl_FragColor=vec4(radiance,exp(-78.*r)+.24*exp(-19.*r));}",
      transparent: !0,
      depthWrite: !1,
      blending: Ti,
      toneMapped: !1,
    }),
  )
  return ((l.frustumCulled = !1), (l.renderOrder = 3), l)
}

/**
 * 闪光颗粒与镜头光斑
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var t0 = `uniform bool capture;uniform float time,open,dissolve,birth,stemProgress,budScale;uniform mat4 rosePose;uniform vec3 petalTint,refractionTint,edgeTint;uniform vec2 resolution;attribute vec3 origin;attribute vec4 part,grain;varying vec3 radiance;varying float gleam;void main(){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;if(capture||dissolve<=0.||dissolve>=1.)return;const float b=${Wt};float c=grain.x,size=grain.y,hue=grain.z,phase=grain.w;float d,coverage=1.;vec3 p=position;if(part.w<0.){if(budScale<.01)return;float e=.038+.165*part.x+.018*part.y+.027*uv.y;float a=smoothstep(e,.745+.052*part.x,open);p=mix(origin,p,a*(1.-.075*part.x));p.y+=.13*a*(1.-a)*uv.y+.017*uv.y*uv.y*sin(time*.57+part.y*4.)*a;d=.01+.35*clamp(1.-p.y/2.65,0.,1.)+.071*c;p=(rosePose*vec4(p,1.)).xyz;coverage=budScale;}else{if(uv.x>5.5){coverage=budScale;p=mix(part.xyz,p,budScale);}else if(uv.x>1.5&&uv.x<3.5){if(uv.y>stemProgress)return;coverage=smoothstep(0.,.042,stemProgress-uv.y+.052*smoothstep(2.88,3.13,birth));p=mix(origin,p,coverage);}else{float f=(birth-mix(1.95,2.23,part.w))/mix(1.07,1.19,part.w);if(uv.x>3.5){coverage=smoothstep(0.,.23,f);p=mix(part.xyz,p,coverage);}else{coverage=smoothstep(.23,.92,f);float g=smoothstep(.26+.17*uv.y,.76+.24*uv.y,f);vec3 h=p-origin;p=part.xyz+coverage*(origin-part.xyz+h*(.14+.86*g));p.y+=1.04*coverage*(1.-coverage)*uv.y*uv.y+1.08*coverage*(1.-g)*length(h);}}d=.20+.46*clamp(1.-(p.y-b)/3.48,0.,1.)+.06*c;}if(coverage<.01||dissolve<=d)return;float f=(dissolve-d)/(.91+.09*phase-d);if(f>=1.)return;float i=smoothstep(.03,1.,f);float j=sin(3.141593*f);float k=f*(3.7+1.5*phase);float l=k+2.85*i+3.141593*step(.5,hue)+.77*(c-.5);vec2 m=vec2(cos(l),sin(l));vec2 n=mat2(cos(k),sin(k),-sin(k),cos(k))*p.xz;float o=(.25+.63*phase+.12*sin(11.*c))*j;p.xz=n*(1.-i)+m*o;p.xz+=vec2(sin(61.*c),cos(61.*c))*j*(.055+.29*phase*phase);p.y=mix(p.y,b+.025,i)+j*(.11+.27*c+.16*sin(phase*46.+k));vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;float q=pow(.5+.5*cos(phase*85.+11.*f),3.);gleam=smoothstep(.61,1.,size)*q;float r=resolution.y/720.*clamp(10./ -mv.z,.68,1.55);gl_PointSize=max(2.,(4.2+6.8*size+7.*gleam)*r);vec3 s=hue>.72?edgeTint:mix(petalTint,refractionTint,.54+.6*hue);float t=smoothstep(0.,.068,f)*(1.-smoothstep(.57,1.,f));radiance=mix(s,vec3(1.),.15+.28*gleam)*coverage*t*(.34+.66*q)*(.41+.71*size);}`
var i0 = __roseShaders.i0
function r0(e, t, i) {
  let r = 19871,
    a = () => (r = (r * 16807) % 2147483647) / 2147483647,
    n = { position: [], origin: [], part: [], uv: [], grain: [] },
    s = new F()
  function o(h, d) {
    let { position: u, bud: p, spine: m, pivot: _, uv: g } = h.geometry.attributes,
      f = d && h.material.uniforms.blade.value,
      E = d ? u.count / 2 : u.count
    for (let b = 0; b < E; b++) {
      let y = g.getX(b),
        T = g.getY(b),
        A = d ? (0.016 + 0.029 * T) * (1 - 0.52 * f.x) : y > 5.5 ? 0.047 : y < 1.5 ? 0.032 : 0.32
      if (a() > A) continue
      let v = (M) => s.fromBufferAttribute(M, b).applyQuaternion(h.quaternion)
      ;(v(u).toArray(n.position, n.position.length),
        v(d ? p : m).toArray(n.origin, n.origin.length),
        d ? n.part.push(f.x, f.y, 0, -1) : n.part.push(_.getX(b), _.getY(b), _.getZ(b), _.getW(b)),
        n.uv.push(y, T),
        n.grain.push(a(), a() ** 2, a(), a()))
    }
  }
  for (let h of t.children) h.isMesh && o(h, !0)
  o(i, !1)
  let l = new At()
  for (let [h, d] of Object.entries({ position: 3, origin: 3, part: 4, uv: 2, grain: 4 }))
    l.setAttribute(h, new Je(n[h], d))
  let c = new ra(
    l,
    new mt({
      uniforms: { ...e, rosePose: { value: t.matrix } },
      vertexShader: t0,
      fragmentShader: i0,
      transparent: !0,
      depthWrite: !1,
      blending: Ti,
      toneMapped: !1,
    }),
  )
  return ((c.frustumCulled = !1), (c.renderOrder = 4), c)
}
var a0 = __roseShaders.a0
var n0 = __roseShaders.n0
function s0(e) {
  let t = 36473,
    i = () => (t = (t * 16807) % 2147483647) / 2147483647,
    r = [],
    a = []
  for (let o = 0; o < 32; o++) {
    let l = o % 2 === 0 ? -1 : 1
    ;(r.push(0.5 + l * (0.23 + 0.28 * i()), i(), i()), a.push(i(), i(), i()))
  }
  let n = new At()
  ;(n.setAttribute("position", new Je(r, 3)), n.setAttribute("lens", new Je(a, 3)))
  let s = new ra(
    n,
    new mt({
      vertexShader: a0,
      fragmentShader: n0,
      uniforms: e,
      transparent: !0,
      depthWrite: !1,
      depthTest: !1,
      blending: Ti,
      toneMapped: !1,
    }),
  )
  return ((s.name = "Defocused foreground"), (s.frustumCulled = !1), (s.renderOrder = 5), s)
}

/**
 * 生长曲线、开放状态与镜头轨道
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Oc = (e) => Math.min(1, Math.max(0, e))
function Be(e, t, i) {
  let r = Oc((i - e) / (t - e))
  return r * r * (3 - 2 * r)
}
var ho = [
  [0, 0, 0.84],
  [1.5, 1.18, 0.68],
  [4.3, 2.88, 0.61],
  [5.55, 3.83, 0],
  [5.8, 3.83, 0],
  [8.8, 5.8, 0.63],
  [10, 6.5, 0.54],
]
function Fc(e) {
  for (let t = 1; t < ho.length; t++) {
    let [i, r, a] = ho[t]
    if (e >= i) continue
    let [n, s, o] = ho[t - 1],
      l = i - n,
      c = (e - n) / l
    return s + (r - s) * c * c * (3 - 2 * c) + l * c * (1 - c) * ((1 - c) * o - c * a)
  }
  return 6.5
}
function uo(e) {
  let t = e.birth
  ;((e.stemProgress = Be(1.18, 2.88, t)), (e.budScale = Be(2.8, 3.83, t)))
  let i = Oc((t - 3.83) / (5.8 - 3.83))
  ;((e.open = 0.485 - (0.485 - 0.025) * (1 - i) ** 1.65),
    (e.charge = 0.72 * Be(2.77, 3.68, t) * (1 - Be(3.74, 4.76, t))),
    (e.ignite = 0.78 * Be(3.22, 3.96, t) * (1 - Be(4.04, 5.27, t))),
    (e.gather = 0.82 * Be(2.42, 3.05, t) * (1 - Be(3.39, 3.92, t))),
    (e.inflow = Be(2.42, 3.89, t)),
    (e.peak = 0.63 * Be(5.14, 5.68, t) * (1 - Be(5.76, 6.47, t))),
    (e.pulse = Be(5.5, 6.5, t)),
    (e.sweep = Be(4.48, 5.97, t)),
    (e.release = Be(5.45, 6.5, t)),
    (e.e = 0))
}
function Bc(e, t, i, r) {
  let a = Be(0.84, 2.92, e),
    n = Be(2.36, 4.38, e),
    s = Be(5.08, 6.5, e),
    o = 0.7 * t + 0.3 * i + 0.05 - 0.35 * a + 1.68 * Be(2.65, 4.04, e),
    l = 4.36 + 0.69 * Be(0, 1.6, e) + 3.61 * a - 2.65 * n,
    c = Math.max(1, 0.8 / r),
    h = 0.401 - 0.41 * a + 0.415 * n
  return { focus: o, distance: l * c, pitch: h, wide: s }
}
function o0(e, t, i, r, a, n = !1) {
  let s = n ? 540 : 1080,
    o = n ? 810 : 1620,
    l = e.getRenderTarget(),
    c = t.clone(),
    h = i.clone(),
    d = r.map(([p]) => [p.width, p.height]),
    u = new Vt(s, o, { depthBuffer: !1 })
  try {
    ;(i.set(s, o), (t.aspect = s / o), t.updateProjectionMatrix())
    for (let [b, y] of r) b.setSize(Math.ceil(s * y), Math.ceil(o * y))
    a(u)
    let p = document.createElement("canvas")
    ;((p.width = s), (p.height = o))
    let m = p.getContext("2d"),
      _ = m.createImageData(s, o),
      g = new Uint8Array(_.data.buffer)
    if ((e.readRenderTargetPixels(u, 0, 0, s, o, g), !g[3])) throw new Error("未能读取花朵画面")
    let f = s * 4,
      E = new Uint8Array(f)
    for (let b = 0; b < o / 2; b++) {
      let y = b * f,
        T = (o - 1 - b) * f
      ;(E.set(g.subarray(y, y + f)), g.copyWithin(y, T, T + f), g.set(E, T))
    }
    return (m.putImageData(_, 0, 0), p)
  } finally {
    ;(e.setRenderTarget(l),
      u.dispose(),
      r.forEach(([p], m) => p.setSize(...d[m])),
      t.copy(c),
      i.copy(h))
  }
}

/**
 * 多通道合成、折射背板、bloom 与曝光
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var l0 = __roseShaders.l0
var c0 = __roseShaders.c0
var h0 = __roseShaders.h0
function u0(e, t, i) {
  let r = new Av({ canvas: e, alpha: !1, powerPreference: "high-performance" }),
    a = new Au(),
    n = new ni(31.4, 1, 0.1, 90),
    s = {
      ...i,
      time: { value: 0 },
      open: { value: 0.78 },
      peak: { value: 0 },
      charge: { value: 0 },
      light: { value: 1 },
      phase: { value: 0 },
      capture: { value: !1 },
      resolution: { value: new Ae() },
      pointer: { value: new F(-1, -1, 0) },
      lamp: { value: new F() },
      warmLamp: { value: new F() },
      backplate: { value: null },
      maskPass: { value: !1 },
      frontId: { value: null },
      behindDepth: { value: null },
      clipPlanes: { value: new Ae(n.near, n.far) },
      mineral: { value: Lv() },
      heart: { value: new Ae(0.5, 0.58) },
      heartWorld: { value: new F() },
      pulse: { value: 0 },
      gather: { value: 0 },
      inflow: { value: 0 },
      sweep: { value: 0 },
      ignite: { value: 0 },
      release: { value: 0 },
      parallax: { value: new F() },
      backlight: { value: new F() },
      crown: { value: new F() },
      breath: { value: new ut() },
      birth: { value: 6.5 },
      stemProgress: { value: 1 },
      budScale: { value: 1 },
      dissolve: { value: 0 },
      tipWorld: { value: new F() },
    }
  function o(J, k) {
    let X = new Ut(
      new Ki(2, 2),
      new mt({ uniforms: k, vertexShader: h0, fragmentShader: J, depthTest: !1, depthWrite: !1 }),
    )
    return ((X.frustumCulled = !1), X)
  }
  let l = o(l0, s)
  l.renderOrder = -100
  let c = 0.64,
    h = Nv(s),
    d = new F(0.94, 0.89, 0.94).multiplyScalar(c)
  ;((h.rotation.order = "XZY"), (h.rotation.y = -0.5))
  let u = Wt + 3.4,
    p = Wv(s, u, c),
    m = r0(s, h, p),
    _ = new Wi()
  _.add(h, p, m)
  let g = { ...s, birth: { value: 6.5 } }
  a.add(l, _, kv(s), Kv(g), $v(g, u), e0(s, u), s0(s))
  let f = new Vt(1, 1, { depthTexture: new or(1, 1) }),
    E = new Vt(1, 1, { minFilter: St, magFilter: St }),
    b = new Vt(1, 1, {
      samples: Math.min(4, r.capabilities.maxSamples),
      generateMipmaps: !0,
      minFilter: hi,
    }),
    y = o(c0, { ...s, picture: { value: b.texture } }),
    T = new Kl(-1, 1, 1, -1, 0, 1),
    A = new F(),
    v = p.o(0, new F()),
    M,
    C,
    B,
    L,
    z = 0,
    j = 0
  function P(J = 1) {
    let k = Math.max(1, e.clientWidth),
      X = Math.max(1, e.clientHeight),
      $ = Math.min(devicePixelRatio || 1, 2.5, Math.sqrt(4096e3 / (k * X))) * J
    ;(r.setSize(Math.floor(k * $), Math.floor(X * $), !1),
      s.resolution.value.set(e.width, e.height))
    let ve = k < 720 ? 0.62 : 0.76
    ;(f.setSize(Math.ceil(e.width * ve), Math.ceil(e.height * ve)),
      E.setSize(f.width, f.height),
      b.setSize(e.width, e.height),
      (n.aspect = k / X),
      n.updateProjectionMatrix(),
      R(X, t.offsetTop))
  }
  function R(J, k) {
    ;((z = j = 0),
      (M = 1 - Mt.smoothstep(n.aspect, 0.55, 0.94)),
      (C = 0.09 + 0.09 * M),
      (L = 13.02 + 1.55 * M))
    let X = Math.max(0.22, (k - 9) / J - 0.52)
    B = (C - Wt) * (n.projectionMatrix.elements[5] / (2 * X) - 0.08)
  }
  P()
  function W(J, k, X) {
    let $ = { portrait: M, u: C, minDistance: B, d: L, offsetX: z, offsetY: j },
      ve = [
        [f, 0.76],
        [E, 0.76],
        [b, 1],
      ]
    try {
      return o0(
        r,
        n,
        s.resolution.value,
        ve,
        (Z) => {
          R(1620, 1620)
          let ee = { ...J, time: 0, phase: 0, birth: 6.5, light: 1, dissolve: 0 }
          ;(uo(ee),
            I(
              ee,
              { ...k, yaw: 0, pitch: 0, zoom: 1, mx: 0, my: 0, hover: 0, orbit: 0, i: 0, n: 0 },
              Z,
            ))
        },
        X,
      )
    } finally {
      ;({ portrait: M, u: C, minDistance: B, d: L, offsetX: z, offsetY: j } = $)
    }
  }
  function I(J, k, X = null) {
    let {
        time: $,
        open: ve,
        charge: Z,
        e: ee,
        birth: me,
        stemProgress: be,
        budScale: Ee,
        dissolve: ne,
      } = J,
      Oe = $ - 1.2 * ne,
      Ge = Be(0.29, 0.98, ne),
      { yaw: Re, pitch: gt, zoom: vt, mx: st, my: et, hover: Ot } = k
    for (let K of [
      "light",
      "time",
      "open",
      "peak",
      "charge",
      "phase",
      "pulse",
      "gather",
      "inflow",
      "sweep",
      "ignite",
      "release",
    ])
      s[K].value = J[K]
    let Ct = s.grade.value
    if (
      ((s.light.value = Mt.lerp(J.light, 1 - 0.055 * Z, Ct)),
      (s.peak.value *= 1 - 0.76 * Ct),
      (s.ignite.value *= 1 - 0.7 * Ct),
      (s.birth.value = me),
      (s.dissolve.value = ne),
      (g.birth.value = me * (1 - Be(0.22, 0.92, ne))),
      (m.visible = ne > 0),
      ne > 0)
    ) {
      let K = 1 - Be(0, 0.42, ne)
      for (let se of ["peak", "ignite", "charge", "gather"]) s[se].value *= K
      s.light.value = Mt.lerp(1, s.light.value, K)
    }
    ;((s.stemProgress.value = be), (s.budScale.value = Ee))
    let rt = (ee * 2 * Math.PI) / 7.2,
      _t = Mt.smoothstep(ee, 0, 1.2) * (1 - Mt.smoothstep(Z, 0.02, 0.85)),
      Pt = Math.max(0, Math.sin(rt))
    ;(s.breath.value.set(rt, _t, _t * Math.cos(rt), _t * Pt * Pt),
      s.pointer.value.set(0.5 + 0.5 * st, 0.5 + 0.5 * et, Ot))
    let Nt = $ * 0.19 + st * 0.59
    s.lamp.value.set(0.74 * Math.cos(Nt), 0.59 + 0.24 * et, 0.72 * Math.sin(Nt) - 0.1).normalize()
    let zt = 0.32 * $ - 0.2 + 0.58 * st
    s.warmLamp.value
      .set(Math.cos(zt), 0.51 + 0.24 * Math.cos(2 * zt) + 0.15 * et, -Math.sin(zt))
      .normalize()
    let O = 0.79 + 0.14 * Math.sin(0.17 * $) + 0.05 * st
    ;(s.backlight.value.set(Math.cos(O), Math.sin(O), -0.84).normalize(),
      (_.rotation.y = Re + 0.054 * st + 0.076 * Math.sin(0.29 * Oe)))
    let Tt = s.tipWorld.value
    ;(p.o(be, Tt),
      _.localToWorld(Tt),
      (h.visible = Ee > 0.001 && ne < 0.48),
      h.scale.copy(d).multiplyScalar(Math.max(0.001, Ee)))
    let We = Math.sin(_.rotation.y)
    s.parallax.value.set(We, gt, vt - 1)
    let ct = 1 - Mt.smoothstep(ve, 0.05, 0.69),
      ue = Math.max(7.38, 9.62 - 4.2 * (1 - c) - ct * 1.48) + 0.5 * We * We,
      Xe = Math.max(B, L - ct * 0.54, ue / n.aspect) / vt,
      Me = 0.231 + gt + et * 0.017,
      Ne = Mt.smoothstep(vt, 1, 2.3),
      ot = Mt.lerp(C, u + 1.33 * c, Ne),
      w = We * Mt.lerp(M * 0.44, 0.84, Ne) * c
    if (me < 6.5) {
      let K = Bc(me, Tt.y, Wt, n.aspect),
        se = 1 - K.wide,
        le = Math.max(K.distance / vt, K.distance * 0.69)
      ;((Xe = 1 / Mt.lerp(1 / Xe, 1 / le, se)),
        (Me += K.pitch * se),
        (ot = Mt.lerp(ot, K.focus, se)),
        (w = Mt.lerp(w, 0.6 * Tt.x + We * 0.45 * Ee, se)))
    }
    Me = Mt.clamp(Me, 0.06, 1.3)
    let x = k.orbit
    if (ne > 0) {
      let K = Bc(0, Wt, Wt, n.aspect),
        se = Be(0.14, 0.95, ne)
      ;((ot = Mt.lerp(ot, K.focus, se)),
        (Xe = Mt.lerp(Xe, K.distance, Be(0.35, 1, ne))),
        (Me = Mt.lerp(Me, 0.231 + K.pitch, Ge)),
        (w = Mt.lerp(w, 0.6 * v.x, se)),
        (x = Mt.lerp(x, 0.35, Ge)))
    }
    let H = Math.cos(Me) * Xe
    ;(n.position.set(w + H * Math.sin(x), Math.sin(Me) * Xe + ot, H * Math.cos(x)),
      n.lookAt(w, ot, 0),
      (z !== k.i || j !== k.n) &&
        ((z = k.i),
        (j = k.n),
        (n.projectionMatrix.elements[8] = z),
        (n.projectionMatrix.elements[9] = -j),
        n.projectionMatrixInverse.copy(n.projectionMatrix).invert()),
      n.updateMatrixWorld(),
      (h.rotation.x = 0.492 + 0.019 * Math.sin(0.52 * Oe)),
      (h.rotation.z = 0.088),
      h.position.set(0, u + 0.016 * Math.sin(Oe * 0.87), 0),
      h.localToWorld(s.heartWorld.value.set(0, 2.13, 0)),
      s.heartWorld.value.lerp(Tt, 1 - Be(2.8, 3.24, me)).lerp(v, Ge),
      A.copy(s.heartWorld.value).project(n),
      s.heart.value.set(0.5 + 0.5 * A.x, 0.5 + 0.5 * A.y),
      h
        .localToWorld(A.set(0, 1.32, 0))
        .lerp(Tt, 1 - Be(2.8, 3.24, me))
        .lerp(v, Ge)
        .applyMatrix4(n.matrixWorldInverse))
    let ie =
      ((1 - Be(0.05, 0.46, ne)) * Ee * (0.97 - 0.3 * ct) * 0.5 * n.projectionMatrix.elements[5]) /
      -A.z
    ;(A.applyMatrix4(n.projectionMatrix),
      s.crown.value.set(0.5 + 0.5 * A.x, 0.5 + 0.5 * A.y, ie),
      (s.capture.value = !0),
      (s.backplate.value = null),
      (s.behindDepth.value = null),
      (s.maskPass.value = !0),
      (s.frontId.value = null),
      n.layers.set(1),
      r.setRenderTarget(E),
      r.render(a, n),
      n.layers.set(0),
      (s.maskPass.value = !1),
      (s.frontId.value = E.texture),
      r.setRenderTarget(f),
      r.render(a, n),
      (s.capture.value = !1),
      (s.backplate.value = f.texture),
      (s.behindDepth.value = f.depthTexture),
      r.setRenderTarget(b),
      r.render(a, n),
      r.setRenderTarget(X),
      r.render(y, T))
  }
  return { resize: P, render: I, artwork: W }
}

/**
 * 帧循环、截图与场景句柄
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var d0 = class {
  constructor(e) {
    ;(An(this, "enabled", !1),
      An(this, "covered", !1),
      An(this, "position", null),
      (this.button = e),
      (e.onclick = () => this.t(!this.enabled)),
      document.addEventListener("visibilitychange", () => {
        document.hidden ? this.stop() : this.enabled && this.ctx.resume().catch(() => {})
      }),
      window.addEventListener("pagehide", () => this.stop()))
  }
  t(e) {
    if (
      ((this.enabled = e),
      this.button.setAttribute("aria-pressed", String(e)),
      (this.button.title = e ? "关闭声音" : "开启声音"),
      this.button.setAttribute("aria-label", this.button.title),
      !e)
    ) {
      ;(this.stop(), (this.position = null))
      return
    }
    this.cue()
    try {
      let t = this.ctx ?? (this.ctx = new AudioContext())
      ;(t.resume().catch(() => this.t(!1)),
        !this.loading &&
          !this.buffer &&
          (this.loading = fetch("assets/rose-keys.24383c1f737b.mp3", {
            mode: "same-origin",
            credentials: "omit",
          })
            .then((i) => {
              if (!i.ok) throw new Error("Missing flower audio")
              return i.arrayBuffer()
            })
            .then((i) => t.decodeAudioData(i))
            .then((i) => {
              this.buffer = i
            })
            .catch(() => this.t(!1))
            .finally(() => {
              this.loading = null
            })))
    } catch {
      this.t(!1)
    }
  }
  stop() {
    if (!this.voice) return
    let { source: e, volume: t } = this.voice,
      i = this.ctx.currentTime
    ;((this.voice = null),
      (e.onended = null),
      t.gain.cancelScheduledValues(i),
      t.gain.setTargetAtTime(0, i, 0.006),
      e.stop(i + 0.04))
  }
  cover(e) {
    ;((this.covered = e), e && this.stop())
  }
  cue() {
    ;(this.stop(), this.enabled && (this.position = 0.62))
  }
  update(e, t, i = !1, r = !0) {
    if (!this.enabled || this.position === null) return
    if (this.covered || i || document.hidden) {
      this.stop()
      return
    }
    if (
      (t != null ? (this.position = 0.62 + t) : this.voice && (this.position += e),
      !this.buffer || this.ctx.state !== "running")
    )
      return
    if (this.position >= this.buffer.duration) {
      ;(this.stop(), (this.position = null))
      return
    }
    let a = this.ctx,
      n = a.currentTime
    if (
      (this.voice && Math.abs(n - this.voice.zero - this.position) > 0.38 && this.stop(),
      !this.voice)
    ) {
      let o = a.createBufferSource(),
        l = a.createGain()
      ;((o.buffer = this.buffer),
        o.connect(l).connect(a.destination),
        l.gain.setValueAtTime(0, n),
        (this.voice = { source: o, volume: l, zero: n - this.position }),
        (o.onended = () => {
          this.voice?.source === o && ((this.voice = null), (this.position = null))
        }),
        o.start(n, this.position))
    }
    let s = r || this.position < 19.08 || this.position > 20.88
    this.voice.audible !== s &&
      ((this.voice.audible = s), this.voice.volume.gain.setTargetAtTime(s ? 1 : 0, n, 0.006))
  }
}
function p0(e, t, i, r, a, n) {
  let s,
    o,
    l,
    c = !1,
    h = !1,
    d,
    u = () => {
      ;(cancelAnimationFrame(l), (s = null), document.body.classList.add("still"), (e.hidden = !0))
    }
  e.addEventListener("webglcontextlost", (m) => {
    ;(m.preventDefault(), u())
  })
  try {
    s = n()
  } catch {
    u()
  }
  function p(m) {
    c || !s || (o(m), (h = !0), (l = requestAnimationFrame(p)))
  }
  return {
    scene: s,
    snapshot: t.snapshot,
    start(m, _, g = !1) {
      if (((o = m), (d = _), (c = g), i.cover(c), !c)) l = requestAnimationFrame(p)
      else
        try {
          m(performance.now(), !0)
        } catch {
          u()
        }
    },
    pause(m) {
      m !== c &&
        ((c = m),
        m ? cancelAnimationFrame(l) : s && (d(), (l = requestAnimationFrame(p))),
        i.cover(m))
    },
    artwork(m = !1) {
      if (!s) return null
      t.p()
      try {
        return s.artwork(r, a, m)
      } finally {
        ;(!c || !h) && (s.render(r, a), (h = !0))
      }
    },
    muted: () => !i.enabled,
  }
}

/**
 * 色相 / 饱和度 / 明度拾色器
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Or = (e) => Math.min(1, Math.max(0, e))
function f0(e, t, i) {
  let r = (a) => {
    let n = (a + e * 6) % 6,
      s = i * (1 - t * Or(Math.min(n, 4 - n)))
    return Math.round(s * 255)
      .toString(16)
      .padStart(2, "0")
  }
  return ("#" + r(5) + r(3) + r(1)).toUpperCase()
}
function m0(e, t) {
  e.innerHTML = `
    <div class="rose-picker" role="group" aria-label="自定义颜色">
      <div class="rp-field" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100"
           aria-label="左右调节饱和度，上下调节明度"></div>
      <div class="rp-hue" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="360"
           aria-label="色相"></div>
      <label class="rp-value">
        <input type="text" aria-label="HEX 色值" autocomplete="off" autocapitalize="characters"
               spellcheck="false" maxlength="7" enterkeyhint="done">
      </label>
    </div>`
  let i = e.firstElementChild,
    r = i.querySelector(".rp-field"),
    a = i.querySelector(".rp-hue"),
    n = i.querySelector("input"),
    s = 0,
    o = 0,
    l = 1,
    c
  function h(u) {
    let p = c
    ;((c = f0(s, o, l)),
      i.style.setProperty("--rp-color", c),
      i.style.setProperty("--rp-tone", `hsl(${360 * s} 100% 50%)`),
      i.style.setProperty("--rp-h", `${100 * s}%`),
      i.style.setProperty("--rp-s", `${100 * o}%`),
      i.style.setProperty("--rp-y", `${100 * (1 - l)}%`),
      a.setAttribute("aria-valuenow", Math.round(360 * s)),
      a.setAttribute("aria-valuetext", `${Math.round(360 * s)}°`),
      r.setAttribute("aria-valuenow", Math.round(100 * o)),
      r.setAttribute(
        "aria-valuetext",
        `饱和度 ${Math.round(100 * o)}%，明度 ${Math.round(100 * l)}%`,
      ),
      (n.value = c),
      n.removeAttribute("aria-invalid"),
      u && p !== c && t(c))
  }
  function d(u, p) {
    let m = u.trim().replace(/^#/, "").toUpperCase()
    if ((/^[0-9A-F]{3}$/.test(m) && (m = m.replace(/./g, (_) => _ + _)), !/^[0-9A-F]{6}$/.test(m)))
      return !1
    if ("#" + m !== c) {
      let [_, g, f] = m.match(/../g).map((b) => parseInt(b, 16) / 255)
      l = Math.max(_, g, f)
      let E = l - Math.min(_, g, f)
      ;((o = l ? E / l : 0),
        E &&
          (s =
            (((l === _ ? (g - f) / E : l === g ? 2 + (f - _) / E : 4 + (_ - g) / E) + 6) % 6) / 6))
    }
    return (h(p), !0)
  }
  for (let u of [r, a]) {
    let p = (m) => {
      let _ = u.getBoundingClientRect(),
        g = Or((m.clientX - _.left) / _.width)
      ;(u === r ? ((o = g), (l = Or(1 - (m.clientY - _.top) / _.height))) : (s = g), h(!0))
    }
    ;((u.onpointerdown = (m) => {
      !m.isPrimary ||
        m.button !== 0 ||
        (m.preventDefault(), u.focus({ preventScroll: !0 }), u.setPointerCapture(m.pointerId), p(m))
    }),
      (u.onpointermove = (m) => {
        u.hasPointerCapture(m.pointerId) && p(m)
      }),
      (u.onkeydown = (m) => {
        let _ = +(m.key === "ArrowRight") - +(m.key === "ArrowLeft"),
          g = +(m.key === "ArrowUp") - +(m.key === "ArrowDown")
        if (!_ && !g) return
        m.preventDefault()
        let f = m.shiftKey ? 10 : 1
        ;(u === r
          ? ((o = Or(o + (_ * f) / 100)), (l = Or(l + (g * f) / 100)))
          : (s = Or(s + ((_ + g) * f) / 360)),
          h(!0))
      }))
  }
  ;((n.onfocus = () => n.select()),
    (n.oninput = () => n.removeAttribute("aria-invalid")),
    (n.onblur = () => {
      d(n.value, !0) || h(!1)
    }),
    (n.onkeydown = (u) => {
      u.isComposing ||
        (u.key === "Escape"
          ? (u.stopPropagation(), (n.value = c), n.blur())
          : u.key === "Enter" &&
            (u.preventDefault(),
            d(n.value, !0) ? n.blur() : (n.setAttribute("aria-invalid", "true"), n.select())))
    }))
  for (let u of ["pointerdown", "pointermove", "pointerup", "click", "keydown"])
    i.addEventListener(u, (p) => {
      p.key !== "Escape" && p.stopPropagation()
    })
  return (h(!1), { set: (u) => d(u, !1) })
}

/**
 * 八套配色、参数映射与本地持久化
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var zc = "stellar-rose.palette.v1"
var Fr = { petalTint: "花瓣主色", refractionTint: "折射光色", edgeTint: "边缘光色" }
var da = {
  goldStrength: ["边缘光强度", 65, 0, 1.85],
  clarity: ["玻璃通透度", 80, 0, 1.25],
  galaxyLevel: ["银河亮度", 45, 0, 2],
  glowLevel: ["辉光强度", 35, 0, 2],
  exposureLevel: ["环境曝光", 40, 0.55, 1.45],
  mistLevel: ["花间薄雾", 50, 0, 2],
  floorLevel: ["水面涟漪", 50, 0, 2],
}
var g0 = Object.fromEntries(Object.entries(da).map(([e, [, t]]) => [e, t]))
function $i(e, t, i, r, a = {}) {
  return {
    name: e,
    values: { grade: 1, petalTint: t, refractionTint: i, edgeTint: r, ...g0, ...a },
  }
}
var po = $i("星河冰蓝", "#285BDA", "#57CEFF", "#FFD296", { grade: 0 })
po.swatch = { petalTint: "#178FDA", refractionTint: "#7EFAFF", edgeTint: "#CDC4FF" }
var CR = $i("赤焰玫瑰", "#CF123D", "#FF667B", "#FFBD79", {
  grade: 1,
  goldStrength: 54,
  glowLevel: 40,
  exposureLevel: 44,
  mistLevel: 58,
  floorLevel: 66,
  galaxyLevel: 62,
})
CR.swatch = { petalTint: "#CF123D", refractionTint: "#FF667B", edgeTint: "#FFBD79" }
var v0 = [
  po,
  $i("星河蓝金", "#285BDA", "#57CEFF", "#FFD296", {
    goldStrength: 75,
    galaxyLevel: 32,
    floorLevel: 34,
  }),
  $i("紫晶幻梦", "#853EE2", "#DE9FFF", "#FFB9A9", { goldStrength: 55, glowLevel: 43 }),
  $i("翡翠秘境", "#0EAD78", "#62F7DD", "#FFE3A1", { goldStrength: 58, exposureLevel: 36 }),
  $i("绯红之心", "#CF123D", "#FF667B", "#FFBD79", { goldStrength: 55, galaxyLevel: 40 }),
  $i("粉晶蔷薇", "#F36FA6", "#FFBDDC", "#FFE2CC", {
    goldStrength: 53,
    glowLevel: 32,
    exposureLevel: 37,
  }),
  $i("月光流银", "#ABC9E7", "#E4F8FF", "#BDDFFF", { glowLevel: 28, exposureLevel: 34 }),
  $i("琥珀星辰", "#EB8719", "#FFD985", "#FFF1D3", { goldStrength: 48, exposureLevel: 36 }),
]
var _n = po.values
var pa = Object.keys(_n)
var _0 = (e) =>
  new F(
    ...e
      .slice(1)
      .match(/../g)
      .map((t) => parseInt(t, 16) / 255),
  )
function kc(e) {
  try {
    let t = e ?? JSON.parse(localStorage.getItem(zc))
    return !t ||
      ![0, 1].includes(t.grade) ||
      !Object.keys(Fr).every((i) => /^#[A-F0-9]{6}$/i.test(t[i])) ||
      !Object.keys(da).every((i) => Number.isInteger(t[i]) && t[i] >= 0 && t[i] <= 100)
      ? void 0
      : Object.fromEntries(pa.map((i) => [i, t[i]]))
  } catch {
    return
  }
}
function xn(e, t) {
  if (e in Fr) return _0(t)
  if (e === "grade") return t
  let [, i, r, a] = da[e]
  return t <= i ? r + ((1 - r) * t) / i : 1 + ((a - 1) * (t - i)) / (100 - i)
}

/**
 * 光影调色台 UI
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
function x0(e, t, i) {
  let r = (R) => document.getElementById(R),
    a = r("atelier"),
    n = r("palette"),
    s = a.querySelector(".atelier-scroll"),
    o = matchMedia("(max-width: 800px) and (orientation: portrait)"),
    l = {},
    c = {},
    h = {},
    d = new Map(),
    u = i.viewer ? null : kc(),
    p = { ...(i.look ? kc(i.look) || _n : u || _n) },
    m = null,
    _ = null,
    g
  for (let R of pa) l[R] = { value: xn(R, p[R]) }
  function f() {
    let R = (I) => I && pa.every((J) => p[J] === I[J]),
      W = [...d.keys()].find((I) => R(I.values))
    for (let [I, J] of d) J.setAttribute("aria-pressed", String(I === W))
    ;((r("look-name").textContent = W?.name || (R(u) ? "我的配色" : "自定义")),
      (r("restore-look").hidden = !u),
      r("restore-look").setAttribute("aria-pressed", String(!!R(u))))
  }
  function E(R) {
    if (R in Fr) {
      let W = c[R]
      ;(W.style.setProperty("--tone", p[R]), (W.querySelector("code").textContent = p[R]))
    } else if (R in da) {
      let W = h[R]
      ;((W.value = p[R]),
        W.style.setProperty("--amount", p[R] + "%"),
        (W.parentElement.querySelector("output").value = p[R] + "%"),
        W.setAttribute("aria-valuetext", p[R] + "%"))
    }
  }
  function b(R, W) {
    ;((p[R] = W), m?.channels.delete(R), (l[R].value = xn(R, W)), E(R), f())
  }
  let y = document.createElement("div"),
    T = m0(y, (R) => {
      _ && b(_, R)
    })
  function A(R) {
    ;(_ && (c[_].setAttribute("aria-expanded", "false"), y.remove()),
      (_ = R === _ ? null : R),
      _ &&
        (c[R].setAttribute("aria-expanded", "true"),
        c[R].after(y),
        T.set(p[R]),
        y.scrollIntoView({ block: "nearest" })))
  }
  function v(R) {
    ;(A(null), (p = { ...R }))
    let W = new Map()
    for (let I of pa) {
      let J = l[I].value
      ;(W.set(I, { start: I in Fr ? J.clone() : J, end: xn(I, p[I]) }), E(I))
    }
    ;((m = { channels: W, time: performance.now() }), f())
  }
  for (let R of v0) {
    let W = document.createElement("button"),
      { petalTint: I, refractionTint: J, edgeTint: k } = R.swatch || R.values
    ;((W.style.cssText = `--gem:${I};--shine:${J};--rim:${k}`),
      (W.innerHTML = "<i></i>"),
      (W.title = R.name),
      W.setAttribute("aria-label", R.name),
      r("looks").append(W),
      (W.onclick = () => v(R.values)),
      d.set(R, W))
  }
  for (let [R, W] of Object.entries(Fr)) {
    let I = document.createElement("button")
    ;((I.className = "tone-row"),
      I.setAttribute("aria-expanded", "false"),
      (I.innerHTML = `<i></i><span>${W}</span><code></code><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`),
      (I.onclick = () => A(R)),
      (c[R] = I),
      r("tones").append(I),
      E(R))
  }
  for (let [R, [W]] of Object.entries(da)) {
    let I = document.createElement("div")
    ;((I.className = "level-row"),
      (I.innerHTML = `<label for="${R}">${W}</label><input type="range" min="0" max="100" id="${R}"><output for="${R}"></output>`))
    let J = (h[R] = I.querySelector("input"))
    J.oninput = () => b(R, J.valueAsNumber)
    let k = ["mistLevel", "floorLevel"].includes(R)
    ;(r(k ? "extra-levels" : "levels").append(I), E(R))
  }
  ;(f(),
    (r("environment").ontoggle = () => {
      r("environment").open && (s.scrollTop = s.scrollHeight)
    }))
  function M(R) {
    ;(clearTimeout(g),
      (r("look-message").textContent = R),
      (g = setTimeout(() => {
        r("look-message").textContent = ""
      }, 1900)))
  }
  ;((r("save-look").onclick = () => {
    try {
      ;(localStorage.setItem(zc, JSON.stringify(p)), (u = { ...p }), f(), M("配色已保存"))
    } catch {
      M("浏览器未允许本地保存")
    }
  }),
    (r("restore-look").onclick = () => {
      u && v(u)
    }),
    (r("defaults").onclick = () => v(_n)))
  let C = 0,
    B = 0,
    L = 0,
    z = 0
  function j() {
    ;((L = a.hidden || o.matches ? 0 : Math.min(0.48, (a.offsetWidth + 26) / innerWidth)),
      (z = a.hidden || !o.matches ? 0 : 0.172))
  }
  function P(R) {
    ;(R || A(null),
      (a.hidden = !R),
      n.setAttribute("aria-expanded", String(R)),
      a.parentElement.classList.toggle("grading", R),
      R ? (s.scrollTop = 0) : n.focus({ preventScroll: !0 }),
      j(),
      e())
  }
  return (
    (n.onclick = () => P(a.hidden)),
    (r("atelier-close").onclick = () => P(!1)),
    window.addEventListener("resize", j),
    window.addEventListener("keydown", (R) => {
      a.hidden || R.key !== "Escape" || (R.preventDefault(), _ ? (c[_].focus(), A(null)) : P(!1))
    }),
    {
      uniforms: l,
      snapshot: () => ({ look: { ...p }, autoCycle: !1 }),
      p() {
        m = null
        for (let R of pa) l[R].value = xn(R, p[R])
      },
      update(R, W, I) {
        if (m) {
          let k = t.matches ? 1 : Math.max(0, Math.min(1, (R - m.time) / 1200)),
            X = k * k * (3 - 2 * k)
          for (let [$, { start: ve, end: Z }] of m.channels)
            $ in Fr ? l[$].value.lerpVectors(ve, Z, X) : (l[$].value = ve + (Z - ve) * X)
          k === 1 && (m = null)
        }
        let J = t.matches ? 1 : 1 - Math.exp(-W * 11)
        ;((C += J * (L - C)),
          (B += J * (z - B)),
          (I.i = Math.abs(L - C) < 1e-4 ? L : C),
          (I.n = Math.abs(z - B) < 1e-4 ? z : B))
      },
    }
  )
}

/**
 * 手势、绽放状态机、声音与全屏
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Br = (e) => document.getElementById(e)
var Qt = Br("sky")
var oi = Br("bloom")
var S0 = Br("audio")
var fo = Br("screen")
var Sn = new d0(S0)
var M0 = Br("atelier")
var fa = matchMedia("(prefers-reduced-motion: reduce)")
var ei = (e, t = 0, i = 1) => Math.max(t, Math.min(e, i))
var De = {
  open: 0.485,
  peak: 0,
  charge: 0,
  time: 0,
  phase: 0,
  light: 1,
  birth: 6.5,
  stemProgress: 1,
  budScale: 1,
  dissolve: 0,
  pulse: 0,
  gather: 0,
  inflow: 0,
  sweep: 0,
  e: 0,
  ignite: 0,
  release: 0,
}
var ma = { yaw: 0, pitch: 0, zoom: 1, mx: 0, my: 0, hover: 0, orbit: 0 }
var yi = { ...ma }
var pt = { ...ma }
var it = "idle"
var Xt = 0
var Ei = 10
var Gc
var li = null
var ga = !1
var va = !1
var Hc = 500
var Mn = 0.46
var Vc = 6.4
var Wc = 12
var bi = new Map()
var _a = !1
var yn = 0
function xa() {
  ;(clearTimeout(Gc),
    Qt.parentNode.classList.remove("quiet"),
    !(!document.fullscreenElement || !M0.hidden || it === "hold" || fa.matches) &&
      (Gc = setTimeout(() => {
        !bi.size &&
          !document.querySelector("button:focus-visible") &&
          Qt.parentNode.classList.add("quiet")
      }, 3100)))
}
function Qi(e) {
  it = e
  let t = e === "hold" ? "松开绽放" : e === "returning" ? "星尘回落" : "重新生长"
  ;((oi.dataset.mode = e), oi.setAttribute("aria-label", t), xa())
}
function mo(e = 0) {
  ;(Sn.cue(),
    (Xt = 0),
    (Ei = e),
    (De.dissolve = 0),
    Object.assign(pt, ma),
    Object.assign(yi, ma),
    (ga = !0),
    (pt.orbit = yi.orbit = 0.35),
    (De.birth = Fc(e)),
    uo(De),
    Qi("growing"))
}
function Xc() {
  if (it !== "returning") {
    if (fa.matches || De.stemProgress === 0) return mo()
    ;(Sa(), (Xt = 0), Qi("returning"))
  }
}
function Sa() {
  ga && ((ga = !1), (pt.orbit = yi.orbit))
}
function go() {
  if (it === "growing" && De.birth < 3.83) {
    va = !0
    return
  }
  if (it === "growing" || it === "playing") {
    let e = ei((0.485 - De.open) / 0.45999999999999996)
    ;((De.charge = 0.5 - Math.sin(Math.asin(1 - 2 * e) / 3)),
      (De.gather = De.peak = De.ignite = 0),
      (De.release = De.sweep = 1))
  }
  it !== "returning" && Qi("hold")
}
function vo(e, t, i) {
  li || it === "returning" || (li = { id: e, stamp: t, restart: i, timer: setTimeout(go, Hc) })
}
function Ma() {
  ;(li && clearTimeout(li.timer), (li = null), (va = !1), it === "hold" && Qi("idle"))
}
function _o(e, t) {
  if (!li || li.id !== e) return
  let i = li
  if ((clearTimeout(i.timer), (li = null), (va = !1), t - i.stamp < Hc)) {
    i.restart ? Xc() : it === "hold" && Qi("idle")
    return
  }
  De.birth < 3.83 || (it !== "hold" && go(), (Xt = De.charge * Mn), Sn.cue(), Qi("playing"))
}
function y0(e) {
  let t = fa.matches ? 0.09 : 1
  if (((De.time += e * t), it === "returning")) {
    if (((Xt += e), (De.phase += e * t), (De.dissolve = ei(Xt / 1.2)), Xt < 1.2)) {
      oi.style.setProperty("--progress", De.dissolve)
      return
    }
    ;(mo(Xt - 1.2), (e = 0))
  }
  if (
    ((De.e += e * t),
    Ei < 10 &&
      ((Ei = Math.min(10, Ei + e)),
      (De.birth = Fc(Ei)),
      ga &&
        ((pt.orbit = yi.orbit = 0.35 * (1 - Be(0.12, 5.81, De.birth))), Ei === 10 && (ga = !1))),
    it === "growing")
  )
    (uo(De), va && De.birth >= 3.83 ? ((va = !1), go()) : Ei === 10 && Qi("idle"))
  else if (it === "playing") {
    Xt += e
    let r = Xt - Mn,
      a = ei(Xt / Mn)
    De.charge = a * (1 - Be(0, 3, r))
    let n = Be(0, 1, a) * (1 - ei(r / Vc)) ** 1.65
    De.open = 0.485 - (0.485 - 0.025) * n
    let s = r - Vc
    ;((De.ignite = Be(0, 1.17, r) * (1 - Be(2.34, 5.85, r))),
      (De.peak = Be(-1.45, 0, s) * (1 - Be(0.18, 2.8, s))),
      (De.pulse = ei((s + 0.34) / 3.07)),
      (De.gather = Be(-3.9, -2.2, s) * (1 - Be(-0.65, 0.02, s))),
      (De.inflow = Be(-3.9, -0.22, s)),
      (De.sweep = Be(0.08, 2.66, s)),
      (De.release = ei((s + 0.16) / 4.19)),
      r >= 0 && s < 2.8 && (De.e = 0),
      Xt >= Wc && Qi("idle"))
  } else
    ((De.charge = ei(De.charge + e * (it === "hold" ? 1 : -1.4))),
      (De.open = 0.485 - (0.485 - 0.025) * Be(0, 1, De.charge)),
      (Xt = De.charge * Mn))
  ;((De.phase += e * t * (1 + De.peak * 3.22 + De.charge * 0.52)),
    (De.light = 1 - 0.31 * De.charge))
  let i = it === "growing" ? Ei / 10 : it === "hold" ? De.charge : Xt / Wc
  oi.style.setProperty("--progress", 1 - ei(i))
}
function jc() {
  let [e, t] = bi.values()
  return Math.hypot(e.x - t.x, e.y - t.y)
}
function qc(e) {
  ;((pt.mx = (2 * e.clientX) / innerWidth - 1),
    (pt.my = 1 - (2 * e.clientY) / innerHeight),
    (pt.hover = 1))
}
;((Qt.onpointerdown = (e) => {
  e.button === 0 &&
    (Qt.setPointerCapture(e.pointerId),
    bi.set(e.pointerId, { x: e.clientX, y: e.clientY }),
    qc(e),
    (_a = bi.size > 1),
    _a ? (Sa(), Ma(), (yn = jc())) : it === "idle" && vo(e.pointerId, e.timeStamp, !1))
}),
  (Qt.onpointermove = (e) => {
    qc(e)
    let t = bi.get(e.pointerId)
    if (!t) return
    let i = e.clientX - t.x,
      r = e.clientY - t.y
    if (!(!_a && Math.hypot(i, r) < 8))
      if (((_a = !0), Sa(), Ma(), (t.x = e.clientX), (t.y = e.clientY), bi.size > 1)) {
        let a = jc()
        ;(yn > 0 && (pt.zoom = ei((pt.zoom * a) / yn, 0.68, 2.6)), (yn = a))
      } else ((pt.yaw += i * 0.0078), (pt.pitch = ei(pt.pitch + r * 0.0047, -0.17, 1.04)))
  }),
  (Qt.onpointerup = (e) => {
    bi.delete(e.pointerId) &&
      (_a || _o(e.pointerId, e.timeStamp), e.pointerType !== "mouse" && !bi.size && (pt.hover = 0))
  }),
  (Qt.onpointercancel = (e) => {
    ;(bi.delete(e.pointerId), Ma(), (pt.hover = 0))
  }),
  (Qt.onpointerleave = () => {
    pt.hover = 0
  }),
  Qt.addEventListener(
    "wheel",
    (e) => {
      ;(e.preventDefault(),
        Sa(),
        (pt.zoom = ei(pt.zoom * Math.exp(-e.deltaY * (e.deltaMode ? 0.039 : 0.0012)), 0.68, 2.6)))
    },
    { passive: !1 },
  ),
  (Qt.oncontextmenu = oi.oncontextmenu = (e) => e.preventDefault()),
  (oi.onpointerdown = (e) => {
    e.button === 0 &&
      e.isPrimary &&
      (oi.setPointerCapture(e.pointerId), vo(e.pointerId, e.timeStamp, !0))
  }),
  (oi.onpointerup = (e) => _o(e.pointerId, e.timeStamp)),
  (oi.onpointercancel = Ma),
  (oi.onclick = (e) => {
    e.detail === 0 && !li && Xc()
  }),
  (Br("reset").onclick = () => {
    ;(Sa(), Object.assign(pt, ma, { yaw: Math.round(yi.yaw / (2 * Math.PI)) * 2 * Math.PI }))
  }),
  window.addEventListener("keydown", (e) => {
    document.getElementById("flowerPostcard") ||
      e.code !== "Space" ||
      e.target.closest("button:not(#bloom),#atelier,input,textarea,select,dialog,#shareModal") ||
      (e.preventDefault(), e.repeat || vo("Space", e.timeStamp, !0))
  }),
  window.addEventListener("keyup", (e) => {
    e.code === "Space" && li?.id === "Space" && (e.preventDefault(), _o("Space", e.timeStamp))
  }),
  window.addEventListener("blur", () => {
    ;(Ma(), bi.clear(), (pt.hover = 0))
  }))
function E0(e, t, i) {
  ;(e.setAttribute("aria-label", i), e.setAttribute("aria-pressed", t), (e.title = i))
}
;((fo.hidden = !document.fullscreenEnabled),
  (fo.onclick = async () => {
    document.fullscreenElement
      ? await document.exitFullscreen()
      : await document.documentElement.requestFullscreen()
  }),
  document.addEventListener("fullscreenchange", () => {
    let e = !!document.fullscreenElement
    ;(E0(fo, e, e ? "退出全屏" : "全屏"), xa())
  }))
for (let e of ["pointermove", "pointerdown", "pointerup", "wheel", "focusin", "keydown"])
  document.addEventListener(e, xa, { passive: !0 })

/**
 * window.$36 公共入口
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
window.$36 = function (e) {
  let t = x0(xa, fa, e),
    i = p0(Qt, t, Sn, De, yi, () => u0(Qt, oi, t.uniforms)),
    { scene: r } = i
  if (!r) return i
  fa.matches || mo()
  let a = performance.now(),
    n = a,
    s = 0,
    o = 1
  function l() {
    ;((a = n = performance.now()), (s = 0))
  }
  ;(window.addEventListener("resize", () => {
    ;(r.resize(o), l())
  }),
    document.addEventListener("visibilitychange", l))
  function c(h, d = !1) {
    let u = d ? 0 : ei((h - a) / 1e3, 0, 0.18)
    if (
      ((a = h),
      h - n > 2600 &&
        ((s * 1e3) / (h - n) < 27 &&
          o > 0.62 &&
          !document.hidden &&
          ((o = Math.max(0.62, o * 0.8)), r.resize(o)),
        (s = 0),
        (n = h)),
      s++,
      y0(u),
      t.update(h, u, yi),
      it !== "returning")
    )
      for (let m in pt) yi[m] += (pt[m] - yi[m]) * (1 - Math.exp(-u * 8))
    let p = it === "growing" ? Ei : it === "playing" ? Xt + 1.45 : null
    ;(Sn.update(u, p, it === "returning" || it === "hold"),
      r.render(De, yi),
      d || document.body.classList.toggle("in-bloom", Ei >= 8.8 && it !== "returning"))
  }
  return (xa(), i.start(c, l, e.viewer), i)
}

})();

};
