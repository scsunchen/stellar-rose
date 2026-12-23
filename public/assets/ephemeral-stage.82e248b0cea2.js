;(window.__mcUnits=window.__mcUnits||{})["ephemeral-stage"]=function(){
(()=>{var Sc=Object.defineProperty,Mc=(e,t,i)=>t in e?Sc(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i,yn=(e,t,i)=>Mc(e,typeof t!="symbol"?t+"":t,i);/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/var yc=0,_o=1,Ec=2,Ma=1,Tc=2,kr=3,ji=0,Gt=1,Zt=2,lr=0,Vr=1,En=2,xo=3,So=4,bc=5,ur=100,Ac=101,wc=102,Rc=103,Cc=104,Pc=200,Lc=201,Nc=202,Ic=203,Mo=204,yo=205,Uc=206,Dc=207,Oc=208,Fc=209,Bc=210,zc=211,Hc=212,Gc=213,kc=214,Tn=0,bn=1,An=2,Wr=3,wn=4,Rn=5,Cn=6,Pn=7,Eo=0,Vc=1,Wc=2,vi=0,To=1,bo=2,Ao=3,wo=4,Ro=5,Co=6,Po=7,Lo=300,cr=301,Xr=302,Ln=303,Nn=304,ya=1e3,_i=1001,In=1002,At=1003,Xc=1004,Ea=1005,Ut=1006,Un=1007,si=1008,Xt=1009,No=1010,Io=1011,jr=1012,Dn=1013,$t=1014,Qt=1015,oi=1016,On=1017,Fn=1018,hr=1020,Uo=35902,Do=35899,Oo=1021,Fo=1022,li=1023,Pi=1026,Li=1027,Bn=1028,zn=1029,Ni=1030,Hn=1031,Gn=1033,Ta=33776,ba=33777,Aa=33778,wa=33779,kn=35840,Vn=35841,Wn=35842,Xn=35843,jn=36196,qn=37492,Yn=37496,Kn=37488,Jn=37489,Ra=37490,Zn=37491,$n=37808,Qn=37809,es=37810,ts=37811,is=37812,rs=37813,as=37814,ns=37815,ss=37816,os=37817,ls=37818,us=37819,cs=37820,hs=37821,ds=36492,ps=36494,fs=36495,ms=36283,gs=36284,Ca=36285,vs=36286,Pa=2300,_s=2301,xs=2302,Bo=2303,zo=2400,Ho=2401,Go=2402,jc=3200,ko=0,qc=1,Ii="",jt="srgb",La="srgb-linear",Na="linear",Ye="srgb",Ss=7680,Yc=519,Kc=512,Jc=513,Zc=514,Vo=515,$c=516,Qc=517,Wo=518,Xo=519,eh=35044,jo="300 es",ei=2e3,Ia=2001;function th(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ih(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ua(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function rh(){let e=Ua("canvas");return e.style.display="block",e}var qo={},dr=null;function Yo(...e){let t="THREE."+e.shift();dr?dr("log",t,...e):console.log(t,...e)}function Ko(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ce(...e){e=Ko(e);let t="THREE."+e.shift();if(dr)dr("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ne(...e){e=Ko(e);let t="THREE."+e.shift();if(dr)dr("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Da(...e){let t=e.join(" ");t in qo||(qo[t]=!0,Ce(...e))}function ah(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var nh={[Tn]:Tn,[An]:Cn,[wn]:wn,[Wr]:Rn,[bn]:bn,[Cn]:An,[Pn]:Pn,[Rn]:Wr},qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jo=1234567,qr=Math.PI/180,Yr=180/Math.PI;function pr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Pt[e&255]+Pt[e>>8&255]+Pt[e>>16&255]+Pt[e>>24&255]+"-"+Pt[t&255]+Pt[t>>8&255]+"-"+Pt[t>>16&15|64]+Pt[t>>24&255]+"-"+Pt[i&63|128]+Pt[i>>8&255]+"-"+Pt[i>>16&255]+Pt[i>>24&255]+Pt[r&255]+Pt[r>>8&255]+Pt[r>>16&255]+Pt[r>>24&255]).toLowerCase()}function Fe(e,t,i){return Math.max(t,Math.min(i,e))}function Ms(e,t){return(e%t+t)%t}function sh(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function oh(e,t,i){return e!==t?(i-e)/(t-e):0}function Kr(e,t,i){return(1-i)*e+i*t}function lh(e,t,i,r){return Kr(e,t,1-Math.exp(-i*r))}function uh(e,t=1){return t-Math.abs(Ms(e,t*2)-t)}function ch(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function hh(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function dh(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ph(e,t){return e+Math.random()*(t-e)}function fh(e){return e*(.5-Math.random())}function mh(e){e!==void 0&&(Jo=e);let t=Jo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gh(e){return e*qr}function vh(e){return e*Yr}function _h(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function xh(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Zo(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Sh(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),u=n((t+r)/2),c=s((t+r)/2),d=n((t-r)/2),h=s((t-r)/2),f=n((r-t)/2),m=s((r-t)/2);switch(a){case"XYX":e.set(o*c,l*d,l*h,o*u);break;case"YZY":e.set(l*h,o*c,l*d,o*u);break;case"ZXZ":e.set(l*d,l*h,o*c,o*u);break;case"XZX":e.set(o*c,l*m,l*f,o*u);break;case"YXY":e.set(l*f,o*c,l*m,o*u);break;case"ZYZ":e.set(l*m,l*f,o*c,o*u);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ys(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $o(e,t){if(t.constructor===Float32Array)return e;let i=ys(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Qo(e,t){if(t.constructor===Float32Array)return e;let i=ys(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Qe={DEG2RAD:qr,RAD2DEG:Yr,generateUUID:pr,clamp:Fe,euclideanModulo:Ms,mapLinear:sh,inverseLerp:oh,lerp:Kr,damp:lh,pingpong:uh,smoothstep:ch,smootherstep:hh,randInt:dh,randFloat:ph,randFloatSpread:fh,seededRandom:mh,degToRad:gh,radToDeg:vh,isPowerOfTwo:_h,ceilPowerOfTwo:xh,floorPowerOfTwo:Zo,setQuaternionFromProperEuler:Sh,normalize:Qo,denormalize:$o},el=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Fe(this.x,t.x,i.x),this.y=Fe(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Fe(this.x,t,i),this.y=Fe(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Fe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Fe(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};el.prototype.isVector2=!0;var Re=el,Ui=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],u=i[r+2],c=i[r+3],d=a[n+0],h=a[n+1],f=a[n+2],m=a[n+3];if(c!==m||o!==d||l!==h||u!==f){let _=o*d+l*h+u*f+c*m;_<0&&(d=-d,h=-h,f=-f,m=-m,_=-_);let g=1-s;if(_<.9995){let p=Math.acos(_),E=Math.sin(p);g=Math.sin(g*p)/E,s=Math.sin(s*p)/E,o=o*g+d*s,l=l*g+h*s,u=u*g+f*s,c=c*g+m*s}else{o=o*g+d*s,l=l*g+h*s,u=u*g+f*s,c=c*g+m*s;let p=1/Math.sqrt(o*o+l*l+u*u+c*c);o*=p,l*=p,u*=p,c*=p}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],u=i[r+3],c=a[n],d=a[n+1],h=a[n+2],f=a[n+3];return e[t]=s*f+u*c+o*h-l*d,e[t+1]=o*f+u*d+l*c-s*h,e[t+2]=l*f+u*h+s*d-o*c,e[t+3]=u*f-s*c-o*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),u=s(r/2),c=s(a/2),d=o(i/2),h=o(r/2),f=o(a/2);switch(n){case"XYZ":this._x=d*u*c+l*h*f,this._y=l*h*c-d*u*f,this._z=l*u*f+d*h*c,this._w=l*u*c-d*h*f;break;case"YXZ":this._x=d*u*c+l*h*f,this._y=l*h*c-d*u*f,this._z=l*u*f-d*h*c,this._w=l*u*c+d*h*f;break;case"ZXY":this._x=d*u*c-l*h*f,this._y=l*h*c+d*u*f,this._z=l*u*f+d*h*c,this._w=l*u*c-d*h*f;break;case"ZYX":this._x=d*u*c-l*h*f,this._y=l*h*c+d*u*f,this._z=l*u*f-d*h*c,this._w=l*u*c+d*h*f;break;case"YZX":this._x=d*u*c+l*h*f,this._y=l*h*c+d*u*f,this._z=l*u*f-d*h*c,this._w=l*u*c-d*h*f;break;case"XZY":this._x=d*u*c-l*h*f,this._y=l*h*c-d*u*f,this._z=l*u*f+d*h*c,this._w=l*u*c+d*h*f;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],u=t[6],c=t[10],d=i+s+c;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-o)*h,this._y=(a-l)*h,this._z=(n-r)*h}else if(i>s&&i>c){let h=2*Math.sqrt(1+i-s-c);this._w=(u-o)/h,this._x=.25*h,this._y=(r+n)/h,this._z=(a+l)/h}else if(s>c){let h=2*Math.sqrt(1+s-i-c);this._w=(a-l)/h,this._x=(r+n)/h,this._y=.25*h,this._z=(o+u)/h}else{let h=2*Math.sqrt(1+c-i-s);this._w=(n-r)/h,this._x=(a+l)/h,this._y=(o+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,u=t._w;return this._x=i*u+n*s+r*l-a*o,this._y=r*u+n*o+a*s-i*l,this._z=a*u+n*l+i*o-r*s,this._w=n*u-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tl=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(il.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(il.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,u=2*(s*a-o*r),c=2*(o*i-n*a),d=2*(n*r-s*i);return this.x=i+l*u+s*d-o*c,this.y=r+l*c+o*u-n*d,this.z=a+l*d+n*c-s*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Fe(this.x,t.x,i.x),this.y=Fe(this.y,t.y,i.y),this.z=Fe(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Fe(this.x,t,i),this.y=Fe(this.y,t,i),this.z=Fe(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Fe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Es.copy(this).projectOnVector(t),this.sub(Es)}reflect(t){return this.sub(Es.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Fe(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tl.prototype.isVector3=!0;var D=tl,Es=new D,il=new Ui,rl=class{constructor(t,i,r,a,n,s,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,u)}set(t,i,r,a,n,s,o,l,u){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],u=r[1],c=r[4],d=r[7],h=r[2],f=r[5],m=r[8],_=a[0],g=a[3],p=a[6],E=a[1],b=a[4],y=a[7],A=a[2],C=a[5],v=a[8];return n[0]=s*_+o*E+l*A,n[3]=s*g+o*b+l*C,n[6]=s*p+o*y+l*v,n[1]=u*_+c*E+d*A,n[4]=u*g+c*b+d*C,n[7]=u*p+c*y+d*v,n[2]=h*_+f*E+m*A,n[5]=h*g+f*b+m*C,n[8]=h*p+f*y+m*v,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],u=t[7],c=t[8];return i*s*c-i*o*u-r*n*c+r*o*l+a*n*u-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],u=t[7],c=t[8],d=c*s-o*u,h=o*l-c*n,f=u*n-s*l,m=i*d+r*h+a*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(a*u-c*r)*_,t[2]=(o*r-a*s)*_,t[3]=h*_,t[4]=(c*i-a*l)*_,t[5]=(a*n-o*i)*_,t[6]=f*_,t[7]=(r*l-u*i)*_,t[8]=(s*i-r*n)*_,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),u=Math.sin(n);return this.set(r*l,r*u,-r*(l*s+u*o)+s+t,-a*u,a*l,-a*(-u*s+l*o)+o+i,0,0,1),this}scale(t,i){return Da("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ts.makeScale(t,i)),this}rotate(t){return Da("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ts.makeRotation(-t)),this}translate(t,i){return Da("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ts.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};rl.prototype.isMatrix3=!0;var Ue=rl,Ts=new Ue,al=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nl=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mh(){let e={enabled:!0,workingColorSpace:La,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Ye&&(a.r=xi(a.r),a.g=xi(a.g),a.b=xi(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ye&&(a.r=fr(a.r),a.g=fr(a.g),a.b=fr(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ii?Na:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[La]:{primaries:t,whitePoint:r,transfer:Na,toXYZ:al,fromXYZ:nl,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:t,whitePoint:r,transfer:Ye,toXYZ:al,fromXYZ:nl,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),e}var ze=Mh();function xi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function fr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var mr,yh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mr===void 0&&(mr=Ua("canvas")),mr.width=e.width,mr.height=e.height;let r=mr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ua("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=xi(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xi(t[i]/255)*255):t[i]=xi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eh=0,bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(As(r[n].image)):a.push(As(r[n]))}else a=As(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function As(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?yh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var Th=0,ws=new D,qt=class Sn extends qi{constructor(t=Sn.DEFAULT_IMAGE,i=Sn.DEFAULT_MAPPING,r=_i,a=_i,n=Ut,s=si,o=li,l=Xt,u=Sn.DEFAULT_ANISOTROPY,c=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=pr(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ws).x}get height(){return this.source.getSize(ws).y}get depth(){return this.source.getSize(ws).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Ce(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Ce(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ya:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case In:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ya:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case In:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=Lo,qt.DEFAULT_ANISOTROPY=1;var sl=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],u=s[8],c=s[1],d=s[5],h=s[9],f=s[2],m=s[6],_=s[10];if(Math.abs(l-c)<.01&&Math.abs(u-f)<.01&&Math.abs(h-m)<.01){if(Math.abs(l+c)<.1&&Math.abs(u+f)<.1&&Math.abs(h+m)<.1&&Math.abs(o+d+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let p=(o+1)/2,E=(d+1)/2,b=(_+1)/2,y=(l+c)/4,A=(u+f)/4,C=(h+m)/4;return p>E&&p>b?p<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(p),a=y/r,n=A/r):E>b?E<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(E),r=y/a,n=C/a):b<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(b),r=A/n,a=C/n),this.set(r,a,n,i),this}let g=Math.sqrt((m-h)*(m-h)+(u-f)*(u-f)+(c-l)*(c-l));return Math.abs(g)<.001&&(g=1),this.x=(m-h)/g,this.y=(u-f)/g,this.z=(c-l)/g,this.w=Math.acos((o+d+_-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Fe(this.x,t.x,i.x),this.y=Fe(this.y,t.y,i.y),this.z=Fe(this.z,t.z,i.z),this.w=Fe(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Fe(this.x,t,i),this.y=Fe(this.y,t,i),this.z=Fe(this.z,t,i),this.w=Fe(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Fe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sl.prototype.isVector4=!0;var pt=sl,bh=class extends qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new qt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dt=class extends bh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ol=class extends qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=At,this.minFilter=At,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ll=class extends qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=At,this.minFilter=At,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ul=class hc{constructor(t,i,r,a,n,s,o,l,u,c,d,h,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,u,c,d,h,f,m,_,g)}set(t,i,r,a,n,s,o,l,u,c,d,h,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=i,p[8]=r,p[12]=a,p[1]=n,p[5]=s,p[9]=o,p[13]=l,p[2]=u,p[6]=c,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hc().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/gr.setFromMatrixColumn(t,0).length(),n=1/gr.setFromMatrixColumn(t,1).length(),s=1/gr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),u=Math.sin(a),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let h=s*c,f=s*d,m=o*c,_=o*d;i[0]=l*c,i[4]=-l*d,i[8]=u,i[1]=f+m*u,i[5]=h-_*u,i[9]=-o*l,i[2]=_-h*u,i[6]=m+f*u,i[10]=s*l}else if(t.order==="YXZ"){let h=l*c,f=l*d,m=u*c,_=u*d;i[0]=h+_*o,i[4]=m*o-f,i[8]=s*u,i[1]=s*d,i[5]=s*c,i[9]=-o,i[2]=f*o-m,i[6]=_+h*o,i[10]=s*l}else if(t.order==="ZXY"){let h=l*c,f=l*d,m=u*c,_=u*d;i[0]=h-_*o,i[4]=-s*d,i[8]=m+f*o,i[1]=f+m*o,i[5]=s*c,i[9]=_-h*o,i[2]=-s*u,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let h=s*c,f=s*d,m=o*c,_=o*d;i[0]=l*c,i[4]=m*u-f,i[8]=h*u+_,i[1]=l*d,i[5]=_*u+h,i[9]=f*u-m,i[2]=-u,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let h=s*l,f=s*u,m=o*l,_=o*u;i[0]=l*c,i[4]=_-h*d,i[8]=m*d+f,i[1]=d,i[5]=s*c,i[9]=-o*c,i[2]=-u*c,i[6]=f*d+m,i[10]=h-_*d}else if(t.order==="XZY"){let h=s*l,f=s*u,m=o*l,_=o*u;i[0]=l*c,i[4]=-d,i[8]=u*c,i[1]=h*d+_,i[5]=s*c,i[9]=f*d-m,i[2]=m*d-f,i[6]=o*c,i[10]=_*d+h}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ah,t,wh)}lookAt(t,i,r){let a=this.elements;return Vt.subVectors(t,i),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Di.crossVectors(r,Vt),Di.lengthSq()===0&&(Math.abs(r.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Di.crossVectors(r,Vt)),Di.normalize(),Oa.crossVectors(Vt,Di),a[0]=Di.x,a[4]=Oa.x,a[8]=Vt.x,a[1]=Di.y,a[5]=Oa.y,a[9]=Vt.y,a[2]=Di.z,a[6]=Oa.z,a[10]=Vt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],u=r[12],c=r[1],d=r[5],h=r[9],f=r[13],m=r[2],_=r[6],g=r[10],p=r[14],E=r[3],b=r[7],y=r[11],A=r[15],C=a[0],v=a[4],M=a[8],w=a[12],B=a[1],I=a[5],z=a[9],K=a[13],R=a[2],P=a[6],W=a[10],O=a[14],Z=a[3],V=a[7],q=a[11],$=a[15];return n[0]=s*C+o*B+l*R+u*Z,n[4]=s*v+o*I+l*P+u*V,n[8]=s*M+o*z+l*W+u*q,n[12]=s*w+o*K+l*O+u*$,n[1]=c*C+d*B+h*R+f*Z,n[5]=c*v+d*I+h*P+f*V,n[9]=c*M+d*z+h*W+f*q,n[13]=c*w+d*K+h*O+f*$,n[2]=m*C+_*B+g*R+p*Z,n[6]=m*v+_*I+g*P+p*V,n[10]=m*M+_*z+g*W+p*q,n[14]=m*w+_*K+g*O+p*$,n[3]=E*C+b*B+y*R+A*Z,n[7]=E*v+b*I+y*P+A*V,n[11]=E*M+b*z+y*W+A*q,n[15]=E*w+b*K+y*O+A*$,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],u=t[13],c=t[2],d=t[6],h=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15],E=l*f-u*h,b=o*f-u*d,y=o*h-l*d,A=s*f-u*c,C=s*h-l*c,v=s*d-o*c;return i*(_*E-g*b+p*y)-r*(m*E-g*A+p*C)+a*(m*b-_*A+p*v)-n*(m*y-_*C+g*v)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],u=t[6],c=t[10];return i*(s*c-o*u)-r*(n*c-o*l)+a*(n*u-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],u=t[7],c=t[8],d=t[9],h=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],E=i*o-r*s,b=i*l-a*s,y=i*u-n*s,A=r*l-a*o,C=r*u-n*o,v=a*u-n*l,M=c*_-d*m,w=c*g-h*m,B=c*p-f*m,I=d*g-h*_,z=d*p-f*_,K=h*p-f*g,R=E*K-b*z+y*I+A*B-C*w+v*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=(o*K-l*z+u*I)*P,t[1]=(a*z-r*K-n*I)*P,t[2]=(_*v-g*C+p*A)*P,t[3]=(h*C-d*v-f*A)*P,t[4]=(l*B-s*K-u*w)*P,t[5]=(i*K-a*B+n*w)*P,t[6]=(g*y-m*v-p*b)*P,t[7]=(c*v-h*y+f*b)*P,t[8]=(s*z-o*B+u*M)*P,t[9]=(r*B-i*z-n*M)*P,t[10]=(m*C-_*y+p*E)*P,t[11]=(d*y-c*C-f*E)*P,t[12]=(o*w-s*I-l*M)*P,t[13]=(i*I-r*w+a*M)*P,t[14]=(_*b-m*A-g*E)*P,t[15]=(c*A-d*b+h*E)*P,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,u=n*s,c=n*o;return this.set(u*s+r,u*o-a*l,u*l+a*o,0,u*o+a*l,c*o+r,c*l-a*s,0,u*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,u=n+n,c=s+s,d=o+o,h=n*u,f=n*c,m=n*d,_=s*c,g=s*d,p=o*d,E=l*u,b=l*c,y=l*d,A=r.x,C=r.y,v=r.z;return a[0]=(1-(_+p))*A,a[1]=(f+y)*A,a[2]=(m-b)*A,a[3]=0,a[4]=(f-y)*C,a[5]=(1-(h+p))*C,a[6]=(g+E)*C,a[7]=0,a[8]=(m+b)*v,a[9]=(g-E)*v,a[10]=(1-(h+_))*v,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=gr.set(a[0],a[1],a[2]).length(),o=gr.set(a[4],a[5],a[6]).length(),l=gr.set(a[8],a[9],a[10]).length();n<0&&(s=-s),ti.copy(this);let u=1/s,c=1/o,d=1/l;return ti.elements[0]*=u,ti.elements[1]*=u,ti.elements[2]*=u,ti.elements[4]*=c,ti.elements[5]*=c,ti.elements[6]*=c,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,i.setFromRotationMatrix(ti),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=ei,l=!1){let u=this.elements,c=2*n/(i-t),d=2*n/(r-a),h=(i+t)/(i-t),f=(r+a)/(r-a),m,_;if(l)m=n/(s-n),_=s*n/(s-n);else if(o===ei)m=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===Ia)m=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=ei,l=!1){let u=this.elements,c=2/(i-t),d=2/(r-a),h=-(i+t)/(i-t),f=-(r+a)/(r-a),m,_;if(l)m=1/(s-n),_=s/(s-n);else if(o===ei)m=-2/(s-n),_=-(s+n)/(s-n);else if(o===Ia)m=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};ul.prototype.isMatrix4=!0;var Ze=ul,gr=new D,ti=new Ze,Ah=new D(0,0,0),wh=new D(1,1,1),Di=new D,Oa=new D,Vt=new D,cl=new Ze,hl=new Ui,Jr=class dc{constructor(t=0,i=0,r=0,a=dc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],u=a[5],c=a[9],d=a[2],h=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Fe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cl,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return hl.setFromEuler(this),this.setFromQuaternion(hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jr.DEFAULT_ORDER="XYZ";var dl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rh=0,pl=new D,vr=new Ui,Si=new Ze,Fa=new D,Zr=new D,Ch=new D,Ph=new Ui,fl=new D(1,0,0),ml=new D(0,1,0),gl=new D(0,0,1),vl={type:"added"},Lh={type:"removed"},_r={type:"childadded",child:null},Rs={type:"childremoved",child:null},ui=class Mn extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mn.DEFAULT_UP.clone();let t=new D,i=new Jr,r=new Ui,a=new D(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Ue}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return vr.setFromAxisAngle(t,i),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,i){return vr.setFromAxisAngle(t,i),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(fl,t)}rotateY(t){return this.rotateOnAxis(ml,t)}rotateZ(t){return this.rotateOnAxis(gl,t)}translateOnAxis(t,i){return pl.copy(t).applyQuaternion(this.quaternion),this.position.add(pl.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(fl,t)}translateY(t){return this.translateOnAxis(ml,t)}translateZ(t){return this.translateOnAxis(gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Fa.copy(t):Fa.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Zr,Fa,this.up):Si.lookAt(Fa,Zr,this.up),this.quaternion.setFromRotationMatrix(Si),a&&(Si.extractRotation(a.matrixWorld),vr.setFromRotationMatrix(Si),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vl),_r.child=t,this.dispatchEvent(_r),_r.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Lh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vl),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Ch),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Ph,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let d=l[u];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),u=s(t.textures),c=s(t.images),d=s(t.shapes),h=s(t.skeletons),f=s(t.animations),m=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),u.length>0&&(r.textures=u),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),h.length>0&&(r.skeletons=h),f.length>0&&(r.animations=f),m.length>0&&(r.nodes=m)}return r.object=a,r;function s(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ui.DEFAULT_UP=new D(0,1,0),ui.DEFAULT_MATRIX_AUTO_UPDATE=!0,ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nh={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let m of e.hand.values()){let _=t.getJointPose(m,i),g=this._getHandJoint(l,m);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let u=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=u.position.distanceTo(c.position),h=.02,f=.005;l.inputState.pinching&&d>h+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Nh)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},_l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Ps(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,ze.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ze.workingColorSpace){if(e=Ms(e,1),t=Fe(t,0,1),i=Fe(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Ps(n,a,e+1/3),this.g=Ps(n,a,e),this.b=Ps(n,a,e-1/3)}return ze.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function i(a){a!==void 0&&parseFloat(a)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=_l[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return ze.workingToColorSpace(Lt.copy(this),e),Math.round(Fe(Lt.r*255,0,255))*65536+Math.round(Fe(Lt.g*255,0,255))*256+Math.round(Fe(Lt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ze.workingColorSpace){ze.workingToColorSpace(Lt.copy(this),t);let i=Lt.r,r=Lt.g,a=Lt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,u=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=u<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=ze.workingColorSpace){return ze.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=jt){ze.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,i=Lt.g,r=Lt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Ba);let i=Kr(Oi.h,Ba.h,t),r=Kr(Oi.s,Ba.s,t),a=Kr(Oi.l,Ba.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new je;je.NAMES=_l;var Ih=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jr,this.environmentIntensity=1,this.environmentRotation=new Jr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new D,yi=new D,Ls=new D,Ei=new D,xr=new D,Sr=new D,xl=new D,Ns=new D,Is=new D,Us=new D,Ds=new pt,Os=new pt,Fs=new pt,$r=class Hr{constructor(t=new D,i=new D,r=new D){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),ii.subVectors(t,i),a.cross(ii);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){ii.subVectors(a,i),yi.subVectors(r,i),Ls.subVectors(t,i);let s=ii.dot(ii),o=ii.dot(yi),l=ii.dot(Ls),u=yi.dot(yi),c=yi.dot(Ls),d=s*u-o*o;if(d===0)return n.set(0,0,0),null;let h=1/d,f=(u*l-o*c)*h,m=(s*c-o*l)*h;return n.set(1-f-m,m,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ei.x),l.addScaledVector(s,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return Ds.setScalar(0),Os.setScalar(0),Fs.setScalar(0),Ds.fromBufferAttribute(t,i),Os.fromBufferAttribute(t,r),Fs.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Ds,n.x),s.addScaledVector(Os,n.y),s.addScaledVector(Fs,n.z),s}static isFrontFacing(t,i,r,a){return ii.subVectors(r,i),yi.subVectors(t,i),ii.cross(yi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),ii.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Hr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Hr.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Hr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;xr.subVectors(a,r),Sr.subVectors(n,r),Ns.subVectors(t,r);let l=xr.dot(Ns),u=Sr.dot(Ns);if(l<=0&&u<=0)return i.copy(r);Is.subVectors(t,a);let c=xr.dot(Is),d=Sr.dot(Is);if(c>=0&&d<=c)return i.copy(a);let h=l*d-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return s=l/(l-c),i.copy(r).addScaledVector(xr,s);Us.subVectors(t,n);let f=xr.dot(Us),m=Sr.dot(Us);if(m>=0&&f<=m)return i.copy(n);let _=f*u-l*m;if(_<=0&&u>=0&&m<=0)return o=u/(u-m),i.copy(r).addScaledVector(Sr,o);let g=c*m-f*d;if(g<=0&&d-c>=0&&f-m>=0)return xl.subVectors(n,a),o=(d-c)/(d-c+(f-m)),i.copy(a).addScaledVector(xl,o);let p=1/(g+_+h);return s=_*p,o=h*p,i.copy(r).addScaledVector(xr,s).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,ri):ri.fromBufferAttribute(a,n),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),za.copy(i.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),Ha.subVectors(this.max,Qr),Mr.subVectors(e.a,Qr),yr.subVectors(e.b,Qr),Er.subVectors(e.c,Qr),Fi.subVectors(yr,Mr),Bi.subVectors(Er,yr),Ki.subVectors(Mr,Er);let t=[0,-Fi.z,Fi.y,0,-Bi.z,Bi.y,0,-Ki.z,Ki.y,Fi.z,0,-Fi.x,Bi.z,0,-Bi.x,Ki.z,0,-Ki.x,-Fi.y,Fi.x,0,-Bi.y,Bi.x,0,-Ki.y,Ki.x,0];return!Bs(t,Mr,yr,Er,Ha)||(t=[1,0,0,0,1,0,0,0,1],!Bs(t,Mr,yr,Er,Ha))?!1:(Ga.crossVectors(Fi,Bi),t=[Ga.x,Ga.y,Ga.z],Bs(t,Mr,yr,Er,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new D,new D,new D,new D,new D,new D,new D,new D],ri=new D,za=new Yi,Mr=new D,yr=new D,Er=new D,Fi=new D,Bi=new D,Ki=new D,Qr=new D,Ha=new D,Ga=new D,Ji=new D;function Bs(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Ji.fromArray(e,n);let o=a.x*Math.abs(Ji.x)+a.y*Math.abs(Ji.y)+a.z*Math.abs(Ji.z),l=t.dot(Ji),u=i.dot(Ji),c=r.dot(Ji);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var ft=new D,ka=new Re,Uh=0,bi=class extends qi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=eh,this.updateRanges=[],this.gpuType=Qt,this.version=0,this._normalizationScale=e!==void 0?ys(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$o(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qo(e,this.array)}},Sl=class extends bi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ml=class extends bi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},vt=class extends bi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Dh=new Yi,ea=new D,zs=new D,Tr=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Dh.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ea,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(zs)),this.expandByPoint(ea.copy(e.center).sub(zs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Oh=0,Yt=new Ze,Hs=new ui,br=new D,Wt=new Yi,ta=new Yi,yt=new D,ai=class pc extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(th(t)?Ml:Sl)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new Ue().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yt.makeRotationFromQuaternion(t),this.applyMatrix4(Yt),this}rotateX(t){return Yt.makeRotationX(t),this.applyMatrix4(Yt),this}rotateY(t){return Yt.makeRotationY(t),this.applyMatrix4(Yt),this}rotateZ(t){return Yt.makeRotationZ(t),this.applyMatrix4(Yt),this}translate(t,i,r){return Yt.makeTranslation(t,i,r),this.applyMatrix4(Yt),this}scale(t,i,r){return Yt.makeScale(t,i,r),this.applyMatrix4(Yt),this}lookAt(t){return Hs.lookAt(t),Hs.updateMatrix(),this.applyMatrix4(Hs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new vt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Wt.setFromBufferAttribute(n),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let r=this.boundingSphere.center;if(Wt.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Wt.min,ta.min),Wt.expandByPoint(yt),yt.addVectors(Wt.max,ta.max),Wt.expandByPoint(yt)):(Wt.expandByPoint(ta.min),Wt.expandByPoint(ta.max))}Wt.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)yt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(yt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)yt.fromBufferAttribute(o,u),l&&(br.fromBufferAttribute(t,u),yt.add(br)),a=Math.max(a,r.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new bi(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],u=new Uint8Array(r.count);for(let w=0;w<r.count;w++)o[w]=new D,l[w]=new D;let c=new D,d=new D,h=new D,f=new Re,m=new Re,_=new Re,g=new D,p=new D;function E(w,B,I){u[w]=u[B]=u[I]=1,c.fromBufferAttribute(r,w),d.fromBufferAttribute(r,B),h.fromBufferAttribute(r,I),f.fromBufferAttribute(n,w),m.fromBufferAttribute(n,B),_.fromBufferAttribute(n,I),d.sub(c),h.sub(c),m.sub(f),_.sub(f);let z=1/(m.x*_.y-_.x*m.y);isFinite(z)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(z),p.copy(h).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(z),o[w].add(g),o[B].add(g),o[I].add(g),l[w].add(p),l[B].add(p),l[I].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let w=0,B=b.length;w<B;++w){let I=b[w],z=I.start,K=I.count;for(let R=z,P=z+K;R<P;R+=3)E(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new D,A=new D,C=new D,v=new D;function M(w){C.fromBufferAttribute(a,w),v.copy(C);let B=o[w];y.copy(B),y.sub(C.multiplyScalar(C.dot(B))).normalize(),A.crossVectors(v,B);let I=A.dot(l[w])<0?-1:1;s.setXYZW(w,y.x,y.y,y.z,I)}for(let w=0,B=r.count;w<B;++w)u[w]&&M(w);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new bi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let h=0,f=r.count;h<f;h++)r.setXYZ(h,0,0,0);let a=new D,n=new D,s=new D,o=new D,l=new D,u=new D,c=new D,d=new D;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);a.fromBufferAttribute(i,m),n.fromBufferAttribute(i,_),s.fromBufferAttribute(i,g),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),o.fromBufferAttribute(r,m),l.fromBufferAttribute(r,_),u.fromBufferAttribute(r,g),o.add(c),l.add(c),u.add(c),r.setXYZ(m,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(g,u.x,u.y,u.z)}else for(let h=0,f=i.count;h<f;h+=3)a.fromBufferAttribute(i,h+0),n.fromBufferAttribute(i,h+1),s.fromBufferAttribute(i,h+2),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),r.setXYZ(h+0,c.x,c.y,c.z),r.setXYZ(h+1,c.x,c.y,c.z),r.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)yt.fromBufferAttribute(t,i),yt.normalize(),t.setXYZ(i,yt.x,yt.y,yt.z)}toNonIndexed(){function t(o,l){let u=o.array,c=o.itemSize,d=o.normalized,h=new u.constructor(l.length*c),f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*c;for(let p=0;p<c;p++)h[m++]=u[f++]}return new bi(h,c,d)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new pc,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],u=t(l,r);i.setAttribute(o,u)}let n=this.morphAttributes;for(let o in n){let l=[],u=n[o];for(let c=0,d=u.length;c<d;c++){let h=u[c],f=t(h,r);l.push(f)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let u=s[o];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let u=r[l];t.data.attributes[l]=u.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let d=0,h=u.length;d<h;d++){let f=u[d];c.push(f.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let u in a){let c=a[u];this.setAttribute(u,c.clone(i))}let n=t.morphAttributes;for(let u in n){let c=[],d=n[u];for(let h=0,f=d.length;h<f;h++)c.push(d[h].clone(i));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let u=0,c=s.length;u<c;u++){let d=s[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gs=new D,Fh=new D,Bh=new Ue,zi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Gs.subVectors(i,t).cross(Fh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Gs),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Bh.getNormalMatrix(e),r=this.coplanarPoint(Gs).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zh=0,ia=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=Vr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=yo,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new zi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ai=new D,ks=new D,Va=new D,Wa=new D,yl=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ks.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),Wa.copy(this.origin).sub(ks);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Va),s=Wa.dot(this.direction),o=-Wa.dot(Va),l=Wa.lengthSq(),u=Math.abs(1-n*n),c,d,h,f;if(u>0)if(c=n*o-s,d=n*s-o,f=a*u,c>=0)if(d>=-f)if(d<=f){let m=1/u;c*=m,d*=m,h=c*(c+n*d+2*s)+d*(n*c+d+2*o)+l}else d=a,c=Math.max(0,-(n*d+s)),h=-c*c+d*(d+2*o)+l;else d=-a,c=Math.max(0,-(n*d+s)),h=-c*c+d*(d+2*o)+l;else d<=-f?(c=Math.max(0,-(-n*a+s)),d=c>0?-a:Math.min(Math.max(-a,-o),a),h=-c*c+d*(d+2*o)+l):d<=f?(c=0,d=Math.min(Math.max(-a,-o),a),h=d*(d+2*o)+l):(c=Math.max(0,-(n*a+s)),d=c>0?a:Math.min(Math.max(-a,-o),a),h=-c*c+d*(d+2*o)+l);else d=n>0?-a:a,c=Math.max(0,-(n*d+s)),h=-c*c+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(ks).addScaledVector(Va,d),h}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let i=Ai.dot(this.direction),r=Ai.dot(Ai)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(a=(e.min.y-d.y)*u,n=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,n=(e.min.y-d.y)*u),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,u=s.z,c=e.x-n.x,d=e.y-n.y,h=e.z-n.z,f=t.x-n.x,m=t.y-n.y,_=t.z-n.z,g=i.x-n.x,p=i.y-n.y,E=i.z-n.z,b=Math.abs(o),y=Math.abs(l),A=Math.abs(u),C,v,M,w,B,I,z,K,R,P,W,O;if(b>=y&&b>=A?(M=o,I=c,R=f,O=g,o>=0?(C=l,v=u,w=d,B=h,z=m,K=_,P=p,W=E):(C=u,v=l,w=h,B=d,z=_,K=m,P=E,W=p)):y>=A?(M=l,I=d,R=m,O=p,l>=0?(C=u,v=o,w=h,B=c,z=_,K=f,P=E,W=g):(C=o,v=u,w=c,B=h,z=f,K=_,P=g,W=E)):(M=u,I=h,R=_,O=E,u>=0?(C=o,v=l,w=c,B=d,z=f,K=m,P=g,W=p):(C=l,v=o,w=d,B=c,z=m,K=f,P=p,W=g)),M===0)return null;let Z=C/M,V=v/M,q=1/M,$=w-Z*I,xe=B-V*I,Y=z-Z*R,ee=K-V*R,ge=P-Z*O,Ee=W-V*O,Me=ge*ee-Ee*Y,oe=$*Ee-xe*ge,De=Y*xe-ee*$;if(r){if(Me<0||oe<0||De<0)return null}else if((Me<0||oe<0||De<0)&&(Me>0||oe>0||De>0))return null;let He=Me+oe+De;if(He===0)return null;let Te=q*(Me*I+oe*R+De*O);return(He>0?Te<0:Te>0)?null:this.at(Te/He,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hh=class extends ia{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jr,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},El=new Ze,Zi=new yl,Xa=new Tr,Tl=new D,ja=new D,qa=new D,Ya=new D,Vs=new D,Ka=new D,bl=new D,Ja=new D,Ot=class extends ui{constructor(e=new ai,t=new Hh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){Ka.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let u=s[o],c=a[o];u!==0&&(Vs.fromBufferAttribute(c,e),n?Ka.addScaledVector(Vs,u):Ka.addScaledVector(Vs.sub(t),u))}t.add(Ka)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(a),Zi.copy(e.ray).recast(e.near),!(Xa.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Xa,Tl)===null||Zi.origin.distanceToSquared(Tl)>(e.far-e.near)**2))&&(El.copy(a).invert(),Zi.copy(e.ray).applyMatrix4(El),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,c=a.attributes.normal,d=a.groups,h=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,m=d.length;f<m;f++){let _=d[f],g=n[_.materialIndex],p=Math.max(_.start,h.start),E=Math.min(s.count,Math.min(_.start+_.count,h.start+h.count));for(let b=p,y=E;b<y;b+=3){let A=s.getX(b),C=s.getX(b+1),v=s.getX(b+2);r=Za(this,g,e,i,l,u,c,A,C,v),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let f=Math.max(0,h.start),m=Math.min(s.count,h.start+h.count);for(let _=f,g=m;_<g;_+=3){let p=s.getX(_),E=s.getX(_+1),b=s.getX(_+2);r=Za(this,n,e,i,l,u,c,p,E,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,m=d.length;f<m;f++){let _=d[f],g=n[_.materialIndex],p=Math.max(_.start,h.start),E=Math.min(o.count,Math.min(_.start+_.count,h.start+h.count));for(let b=p,y=E;b<y;b+=3){let A=b,C=b+1,v=b+2;r=Za(this,g,e,i,l,u,c,A,C,v),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let f=Math.max(0,h.start),m=Math.min(o.count,h.start+h.count);for(let _=f,g=m;_<g;_+=3){let p=_,E=_+1,b=_+2;r=Za(this,n,e,i,l,u,c,p,E,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function Gh(e,t,i,r,a,n,s,o){let l;if(t.side===Gt?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===ji,o),l===null)return null;Ja.copy(o),Ja.applyMatrix4(e.matrixWorld);let u=i.ray.origin.distanceTo(Ja);return u<i.near||u>i.far?null:{distance:u,point:Ja.clone(),object:e}}function Za(e,t,i,r,a,n,s,o,l,u){e.getVertexPosition(o,ja),e.getVertexPosition(l,qa),e.getVertexPosition(u,Ya);let c=Gh(e,t,i,r,ja,qa,Ya,bl);if(c){let d=new D;$r.getBarycoord(bl,ja,qa,Ya,d),a&&(c.uv=$r.getInterpolatedAttribute(a,o,l,u,d,new Re)),n&&(c.uv1=$r.getInterpolatedAttribute(n,o,l,u,d,new Re)),s&&(c.normal=$r.getInterpolatedAttribute(s,o,l,u,d,new D),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:l,c:u,normal:new D,materialIndex:0};$r.getNormal(ja,qa,Ya,h.normal),c.face=h,c.barycoord=d}return c}var Al=class extends qt{constructor(e=null,t=1,i=1,r,a,n,s,o,l=At,u=At,c,d){super(null,n,s,o,l,u,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wl=class extends bi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new Ze,Rl=new Ze,$a=[],Cl=new Yi,kh=new Ze,ra=new Ot,aa=new Tr,Vh=class extends Ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,kh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),Cl.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Cl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),aa.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),e.ray.intersectsSphere(aa)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ar),Rl.multiplyMatrices(i,Ar),ra.matrixWorld=Rl,ra.raycast(e,$a);for(let n=0,s=$a.length;n<s;n++){let o=$a[n];o.instanceId=a,o.object=this,t.push(o)}$a.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Al(new Float32Array(r*this.count),r,this.count,Bn,Qt));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$i=new Tr,Wh=new Re(.5,.5),Qa=new D,en=class{constructor(e=new zi,t=new zi,i=new zi,r=new zi,a=new zi,n=new zi){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],u=a[4],c=a[5],d=a[6],h=a[7],f=a[8],m=a[9],_=a[10],g=a[11],p=a[12],E=a[13],b=a[14],y=a[15];if(r[0].setComponents(l-n,h-u,g-f,y-p).normalize(),r[1].setComponents(l+n,h+u,g+f,y+p).normalize(),r[2].setComponents(l+s,h+c,g+m,y+E).normalize(),r[3].setComponents(l-s,h-c,g-m,y-E).normalize(),i)r[4].setComponents(o,d,_,b).normalize(),r[5].setComponents(l-o,h-d,g-_,y-b).normalize();else if(r[4].setComponents(l-o,h-d,g-_,y-b).normalize(),t===ei)r[5].setComponents(l+o,h+d,g+_,y+b).normalize();else if(t===Ia)r[5].setComponents(o,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=Wh.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Qa.x=r.normal.x>0?e.max.x:e.min.x,Qa.y=r.normal.y>0?e.max.y:e.min.y,Qa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pl=new Ze,Xh=class fc{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];Pl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new en),r[a].setFromProjectionMatrix(Pl,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new en),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new fc().copy(this)}},jh=class extends ia{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ll=new Ze,Ws=new yl,tn=new Tr,rn=new D,Nl=class extends ui{constructor(e=new ai,t=new jh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tn.copy(i.boundingSphere),tn.applyMatrix4(r),tn.radius+=a,e.ray.intersectsSphere(tn)===!1)return;Ll.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(Ll);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,u=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let h=c,f=d;h<f;h++){let m=l.getX(h);rn.fromBufferAttribute(u,m),Il(rn,m,o,r,e,t,this)}}else{let c=Math.max(0,n.start),d=Math.min(u.count,n.start+n.count);for(let h=c,f=d;h<f;h++)rn.fromBufferAttribute(u,h),Il(rn,h,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Il(e,t,i,r,a,n,s){let o=Ws.distanceSqToPoint(e);if(o<i){let l=new D;Ws.closestPointToPoint(e,l),l.applyMatrix4(r);let u=a.ray.origin.distanceTo(l);if(u<a.near||u>a.far)return;n.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Ul=class extends qt{constructor(e=[],t=cr,i,r,a,n,s,o,l,u){super(e,t,i,r,a,n,s,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qh=class extends qt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qi=class extends qt{constructor(e,t,i=$t,r,a,n,s=At,o=At,l,u=Pi,c=1){if(u!==Pi&&u!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,n,s,o,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Dl=class extends Qi{constructor(e,t=$t,i=cr,r,a,n=At,s=At,o,l=Pi){let u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,i,r,a,n,s,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ol=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xs=class mc extends ai{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],u=[],c=[],d=[],h=0,f=0;m("z","y","x",-1,-1,r,i,t,s,n,0),m("z","y","x",1,-1,r,i,-t,s,n,1),m("x","z","y",1,1,t,r,i,a,s,2),m("x","z","y",1,-1,t,r,-i,a,s,3),m("x","y","z",1,-1,t,i,r,a,n,4),m("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(d,2));function m(_,g,p,E,b,y,A,C,v,M,w){let B=y/v,I=A/M,z=y/2,K=A/2,R=C/2,P=v+1,W=M+1,O=0,Z=0,V=new D;for(let q=0;q<W;q++){let $=q*I-K;for(let xe=0;xe<P;xe++){let Y=xe*B-z;V[_]=Y*E,V[g]=$*b,V[p]=R,u.push(V.x,V.y,V.z),V[_]=0,V[g]=0,V[p]=C>0?1:-1,c.push(V.x,V.y,V.z),d.push(xe/v),d.push(1-q/M),O+=1}}for(let q=0;q<M;q++)for(let $=0;$<v;$++){let xe=h+$+P*q,Y=h+$+P*(q+1),ee=h+($+1)+P*(q+1),ge=h+($+1)+P*q;l.push(xe,Y,ge),l.push(Y,ee,ge),Z+=6}o.addGroup(f,Z,w),f+=Z,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let u=i[r],c=i[r+1]-u,d=(n-u)/c;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new Re:new D);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,r=[],a=[],n=[],s=new D,o=new Ze;for(let h=0;h<=e;h++){let f=h/e;r[h]=this.getTangentAt(f,new D)}a[0]=new D,n[0]=new D;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),c=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),n[h]=n[h-1].clone(),s.crossVectors(r[h-1],r[h]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(Fe(r[h-1].dot(r[h]),-1,1));a[h].applyMatrix4(o.makeRotationAxis(s,f))}n[h].crossVectors(r[h],a[h])}if(t===!0){let h=Math.acos(Fe(a[0].dot(a[e]),-1,1));h/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(h=-h);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],h*f)),n[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fl=class extends wi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new Re){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let u=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=o-this.aX,h=l-this.aY;o=d*u-h*c+this.aX,l=d*c+h*u+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yh=class extends Fl{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function js(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,u){a(s,o,u*(o-n),u*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,u,c,d){let h=(s-n)/u-(o-n)/(u+c)+(o-s)/c,f=(o-s)/c-(l-s)/(c+d)+(l-o)/d;h*=c,f*=c,a(s,o,h,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var Bl=new D,zl=new D,qs=new js,Ys=new js,Ks=new js,Hl=class extends wi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,u;this.closed||s>0?l=r[(s-1)%a]:(zl.subVectors(r[0],r[1]).add(r[0]),l=zl);let c=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?u=r[(s+2)%a]:(Bl.subVectors(r[a-1],r[a-2]).add(r[a-1]),u=Bl),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(c),h),m=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(u),h);m<1e-4&&(m=1),f<1e-4&&(f=m),_<1e-4&&(_=m),qs.initNonuniformCatmullRom(l.x,c.x,d.x,u.x,f,m,_),Ys.initNonuniformCatmullRom(l.y,c.y,d.y,u.y,f,m,_),Ks.initNonuniformCatmullRom(l.z,c.z,d.z,u.z,f,m,_)}else this.curveType==="catmullrom"&&(qs.initCatmullRom(l.x,c.x,d.x,u.x,this.tension),Ys.initCatmullRom(l.y,c.y,d.y,u.y,this.tension),Ks.initCatmullRom(l.z,c.z,d.z,u.z,this.tension));return i.set(qs.calc(o),Ys.calc(o),Ks.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gl(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Kh(e,t){let i=1-e;return i*i*t}function Jh(e,t){return 2*(1-e)*e*t}function Zh(e,t){return e*e*t}function na(e,t,i,r){return Kh(e,t)+Jh(e,i)+Zh(e,r)}function $h(e,t){let i=1-e;return i*i*i*t}function Qh(e,t){let i=1-e;return 3*i*i*e*t}function ed(e,t){return 3*(1-e)*e*e*t}function td(e,t){return e*e*e*t}function sa(e,t,i,r,a){return $h(e,t)+Qh(e,i)+ed(e,r)+td(e,a)}var id=class extends wi{constructor(e=new Re,t=new Re,i=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Re){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(sa(e,r.x,a.x,n.x,s.x),sa(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kl=class extends wi{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(sa(e,r.x,a.x,n.x,s.x),sa(e,r.y,a.y,n.y,s.y),sa(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rd=class extends wi{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends wi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends wi{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(na(e,r.x,a.x,n.x),na(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends wi{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(na(e,r.x,a.x,n.x),na(e,r.y,a.y,n.y),na(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],u=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(Gl(s,o.x,l.x,u.x,c.x),Gl(s,o.y,l.y,u.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Re().fromArray(r))}return this}},od=Object.freeze({__proto__:null,ArcCurve:Yh,CatmullRomCurve3:Hl,CubicBezierCurve:id,CubicBezierCurve3:kl,EllipseCurve:Fl,LineCurve:rd,LineCurve3:ad,QuadraticBezierCurve:nd,QuadraticBezierCurve3:Vl,SplineCurve:sd}),er=class gc extends ai{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),u=o+1,c=l+1,d=t/o,h=i/l,f=[],m=[],_=[],g=[];for(let p=0;p<c;p++){let E=p*h-s;for(let b=0;b<u;b++){let y=b*d-n;m.push(y,-E,0),_.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let b=E+u*p,y=E+u*(p+1),A=E+1+u*(p+1),C=E+1+u*p;f.push(b,y,C),f.push(y,A,C)}this.setIndex(f),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.width,t.height,t.widthSegments,t.heightSegments)}},Wl=class vc extends ai{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),u=0,c=[],d=new D,h=new D,f=[],m=[],_=[],g=[];for(let p=0;p<=r;p++){let E=[],b=p/r,y=s+b*o,A=t*Math.cos(y),C=Math.sqrt(t*t-A*A),v=0;p===0&&s===0?v=.5/i:p===r&&l===Math.PI&&(v=-.5/i);for(let M=0;M<=i;M++){let w=M/i,B=a+w*n;d.x=-C*Math.cos(B),d.y=A,d.z=C*Math.sin(B),m.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),g.push(w+v,1-b),E.push(u++)}c.push(E)}for(let p=0;p<r;p++)for(let E=0;E<i;E++){let b=c[p][E+1],y=c[p][E],A=c[p+1][E],C=c[p+1][E+1];(p!==0||s>0)&&f.push(b,y,C),(p!==r-1||l<Math.PI)&&f.push(y,A,C)}this.setIndex(f),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Xl=class _c extends ai{constructor(t=new Vl(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new D,l=new D,u=new Re,c=new D,d=[],h=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(f,2));function _(){for(let b=0;b<i;b++)g(b);g(n===!1?i:0),E(),p()}function g(b){c=t.getPointAt(b/i,c);let y=s.normals[b],A=s.binormals[b];for(let C=0;C<=a;C++){let v=C/a*Math.PI*2,M=Math.sin(v),w=-Math.cos(v);l.x=w*y.x+M*A.x,l.y=w*y.y+M*A.y,l.z=w*y.z+M*A.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=i;b++)for(let y=1;y<=a;y++){let A=(a+1)*(b-1)+(y-1),C=(a+1)*b+(y-1),v=(a+1)*b+y,M=(a+1)*(b-1)+y;m.push(A,C,M),m.push(C,v,M)}}function E(){for(let b=0;b<=i;b++)for(let y=0;y<=a;y++)u.x=b/i,u.y=y/a,f.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new _c(new od[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function wr(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(jl(a))a.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(jl(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Ft(e){let t={};for(let i=0;i<e.length;i++){let r=wr(e[i]);for(let a in r)t[a]=r[a]}return t}function jl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ld(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function ql(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var ud={clone:wr,merge:Ft},cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends ia{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new je().setHex(r.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ue().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dd=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pd=class extends ia{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fd=class extends ia{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function an(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var oa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},md=class extends oa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zo,endingEnd:zo}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Ho:a=e,s=2*t-i;break;case Go:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Ho:n=e,o=2*i-t;break;case Go:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*u,this._offsetNext=n*u}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,u=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,h=this._weightNext,f=(i-t)/(r-t),m=f*f,_=m*f,g=-d*_+2*d*m-d*f,p=(1+d)*_+(-1.5-2*d)*m+(-.5+d)*f+1,E=(-1-h)*_+(1.5+h)*m+.5*f,b=h*_-h*m;for(let y=0;y!==s;++y)a[y]=g*n[u+y]+p*n[l+y]+E*n[o+y]+b*n[c+y];return a}},gd=class extends oa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,u=(i-t)/(r-t),c=1-u;for(let d=0;d!==s;++d)a[d]=n[l+d]*c+n[o+d]*u;return a}},vd=class extends oa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_d=class extends oa{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,u=this.inTangents,c=this.outTangents;if(!u||!c){let f=(i-t)/(r-t),m=1-f;for(let _=0;_!==s;++_)a[_]=n[l+_]*m+n[o+_]*f;return a}let d=s*2,h=e-1;for(let f=0;f!==s;++f){let m=n[l+f],_=n[o+f],g=h*d+f*2,p=c[g],E=c[g+1],b=e*d+f*2,y=u[b],A=u[b+1],C=Sd(i,t,p,y,r);a[f]=Yl(C,m,E,A,_)}return a}};function Yl(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function xd(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function Sd(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Yl(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=xd(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var ci=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),an(e.settings)&&(i.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new md(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _d(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case xs:t=this.InterpolantFactoryMethodSmooth;break;case Bo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ce("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return xs;case this.InterpolantFactoryMethodBezier:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;an(this.settings)&&(Kl(this.settings.inTangents,e),Kl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;an(this.settings)&&(Jl(this.settings.inTangents,e),Jl(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Ne("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Ne("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&ih(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===xs,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],u=e[s+1];if(l!==u&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,d=c-i,h=c+i;for(let f=0;f!==i;++f){let m=t[c+f];if(m!==t[d+f]||m!==t[h+f]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,d=n*i;for(let h=0;h!==i;++h)t[d+h]=t[c+h]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,an(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Kl(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Jl(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}ci.prototype.ValueTypeName="",ci.prototype.TimeBufferType=Float32Array,ci.prototype.ValueBufferType=Float32Array,ci.prototype.DefaultInterpolation=_s;var la=class extends ci{constructor(e,t,i){super(e,t,i)}};la.prototype.ValueTypeName="bool",la.prototype.ValueBufferType=Array,la.prototype.DefaultInterpolation=Pa,la.prototype.InterpolantFactoryMethodLinear=void 0,la.prototype.InterpolantFactoryMethodSmooth=void 0;var Md=class extends ci{constructor(e,t,i,r){super(e,t,i,r)}};Md.prototype.ValueTypeName="color";var yd=class extends ci{constructor(e,t,i,r){super(e,t,i,r)}};yd.prototype.ValueTypeName="number";var Ed=class extends oa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let u=l+s;l!==u;l+=4)Ui.slerpFlat(a,0,n,l-s,n,l,o);return a}},Zl=class extends ci{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ed(this.times,this.values,this.getValueSize(),e)}};Zl.prototype.ValueTypeName="quaternion",Zl.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends ci{constructor(e,t,i){super(e,t,i)}};ua.prototype.ValueTypeName="string",ua.prototype.ValueBufferType=Array,ua.prototype.DefaultInterpolation=Pa,ua.prototype.InterpolantFactoryMethodLinear=void 0,ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Td=class extends ci{constructor(e,t,i,r){super(e,t,i,r)}};Td.prototype.ValueTypeName="vector";var bd=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){s++,a===!1&&r.onStart!==void 0&&r.onStart(u,n,s),a=!0},this.itemEnd=function(u){n++,r.onProgress!==void 0&&r.onProgress(u,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,c){return l.push(u,c),this},this.removeHandler=function(u){let c=l.indexOf(u);return c!==-1&&l.splice(c,2),this},this.getHandler=function(u){for(let c=0,d=l.length;c<d;c+=2){let h=l[c],f=l[c+1];if(h.global&&(h.lastIndex=0),h.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ad=new bd,wd=class{constructor(e){this.manager=e!==void 0?e:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wd.DEFAULT_MATERIAL_NAME="__DEFAULT";var nn=new D,sn=new Ui,hi=new D,$l=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nn,sn,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nn,sn,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(nn,sn,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nn,sn,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hi=new D,Ql=new Re,eu=new Re,Kt=class extends $l{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Ql,eu),t.subVectors(eu,Ql)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tu=class extends $l{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=u*this.view.offsetY,o=s-u*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cr=-90,Pr=1,Js=class extends ui{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let a=new Kt(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let n=new Kt(Cr,Pr,e,t);n.layers=this.layers,this.add(n);let s=new Kt(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let o=new Kt(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let l=new Kt(Cr,Pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,u]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=m,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,d,h),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Rd=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Zs="\\[\\]\\.:\\/",Cd=new RegExp("["+Zs+"]","g"),$s="[^"+Zs+"]",Pd="[^"+Zs.replace("\\.","")+"]",Ld=/((?:WC+[\/:])*)/.source.replace("WC",$s),Nd=/(WCOD+)?/.source.replace("WCOD",Pd),Id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$s),Ud=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$s),Dd=new RegExp("^"+Ld+Nd+Id+Ud+"$"),Od=["material","materials","bones","map"],Fd=class{constructor(e,t,i){let r=i||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},lt=class Gr{constructor(t,i,r){this.path=i,this.parsedPath=r||Gr.parseTrackName(i),this.node=Gr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Gr.Composite(t,i,r):new Gr(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cd,"")}static parseTrackName(t){let i=Dd.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Od.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Gr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let s=t[a];if(s===void 0){let u=i.nodeName;Ne("PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=Fd,lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray],lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S0=new Float32Array(1),iu=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}};iu.prototype.isMatrix2=!0;var M0=iu;function ru(e,t,i,r){let a=Bd(r);switch(i){case Oo:return e*t;case Bn:return e*t/a.components*a.byteLength;case zn:return e*t/a.components*a.byteLength;case Ni:return e*t*2/a.components*a.byteLength;case Hn:return e*t*2/a.components*a.byteLength;case Fo:return e*t*3/a.components*a.byteLength;case li:return e*t*4/a.components*a.byteLength;case Gn:return e*t*4/a.components*a.byteLength;case Ta:case ba:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Aa:case wa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Vn:case Xn:return Math.max(e,16)*Math.max(t,8)/4;case kn:case Wn:return Math.max(e,8)*Math.max(t,8)/2;case jn:case qn:case Kn:case Jn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Yn:case Ra:case Zn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case $n:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case es:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ts:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case is:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case rs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case as:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ns:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ss:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case os:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ls:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case us:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case cs:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case hs:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ds:case ps:case fs:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ms:case gs:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ca:case vs:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Bd(e){switch(e){case Xt:case No:return{byteLength:1,components:1};case jr:case Io:case oi:return{byteLength:2,components:1};case On:case Fn:return{byteLength:2,components:4};case $t:case Dn:case Qt:return{byteLength:4,components:1};case Uo:case Do:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/function au(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function zd(e){let t=new WeakMap;function i(o,l){let u=o.array,c=o.usage,d=u.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,u,c),o.onUploadCallback();let f;if(u instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=e.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=e.SHORT;else if(u instanceof Uint32Array)f=e.UNSIGNED_INT;else if(u instanceof Int32Array)f=e.INT;else if(u instanceof Int8Array)f=e.BYTE;else if(u instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,u){let c=l.array,d=l.updateRanges;if(e.bindBuffer(u,o),d.length===0)e.bufferSubData(u,0,c);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];e.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=t.get(o);if(u===void 0)t.set(o,i(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,o,l),u.version=o.version}}return{get:a,remove:n,update:s}}var Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jd=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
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
#endif`,Kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,ep=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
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
}`,Bp=`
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kp=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tf=`#ifdef USE_MORPHTARGETS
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
#endif`,rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uf=`#ifdef USE_NORMALMAP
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
#endif`,cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,df=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bf=`float getShadowMask() {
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
}`,Af=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Rf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cf=`#ifdef USE_SKINNING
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
#endif`,Pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,If=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uf=`#ifdef USE_TRANSMISSION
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
#endif`,Df=`#ifdef USE_TRANSMISSION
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gf=`uniform sampler2D t2D;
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
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`uniform float backgroundBlurriness;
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`#include <common>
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
}`,qf=`#if DEPTH_PACKING == 3200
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
}`,Yf=`#define DISTANCE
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
}`,Kf=`#define DISTANCE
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
}`,Jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`uniform float scale;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,rm=`#define LAMBERT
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
}`,am=`#define MATCAP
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
}`,nm=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,om=`#define NORMAL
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
}`,lm=`#define PHONG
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
}`,um=`#define PHONG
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
}`,cm=`#define STANDARD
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
}`,hm=`#define STANDARD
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
}`,dm=`#define TOON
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
}`,pm=`#define TOON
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
}`,fm=`uniform float size;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,_m=`uniform float rotation;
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
}`,xm=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Hd,alphahash_pars_fragment:Gd,alphamap_fragment:kd,alphamap_pars_fragment:Vd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:jd,aomap_pars_fragment:qd,batching_pars_vertex:Yd,batching_vertex:Kd,begin_vertex:Jd,beginnormal_vertex:Zd,bsdfs:$d,iridescence_fragment:Qd,bumpmap_pars_fragment:ep,clipping_planes_fragment:tp,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:np,color_pars_fragment:sp,color_pars_vertex:op,color_vertex:lp,common:up,defaultnormal_vertex:cp,displacementmap_pars_vertex:hp,displacementmap_vertex:dp,emissivemap_fragment:pp,emissivemap_pars_fragment:fp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:vp,envmap_common_pars_fragment:_p,envmap_pars_fragment:xp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Lp,envmap_vertex:Mp,fog_vertex:yp,fog_pars_vertex:Ep,fog_fragment:Tp,fog_pars_fragment:bp,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:wp,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Cp,lights_pars_begin:Pp,lights_toon_fragment:Np,lights_toon_pars_fragment:Ip,lights_phong_fragment:Up,lights_phong_pars_fragment:Dp,lights_physical_fragment:Op,lights_physical_pars_fragment:Fp,lights_fragment_begin:Bp,lights_fragment_maps:zp,lights_fragment_end:Hp,lightprobes_pars_fragment:Gp,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:jp,map_pars_fragment:qp,map_particle_fragment:Yp,map_particle_pars_fragment:Kp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Zp,morphinstance_vertex:$p,morphcolor_vertex:Qp,morphnormal_vertex:ef,morphtarget_pars_vertex:tf,morphtarget_vertex:rf,normal_fragment_begin:af,normal_fragment_maps:nf,normal_pars_fragment:sf,normal_pars_vertex:of,normal_vertex:lf,normalmap_pars_fragment:uf,clearcoat_normal_fragment_begin:cf,clearcoat_normal_fragment_maps:hf,clearcoat_pars_fragment:df,iridescence_pars_fragment:pf,opaque_fragment:ff,packing:mf,premultiplied_alpha_fragment:gf,project_vertex:vf,dithering_fragment:_f,dithering_pars_fragment:xf,roughnessmap_fragment:Sf,roughnessmap_pars_fragment:Mf,shadowmap_pars_fragment:yf,shadowmap_pars_vertex:Ef,shadowmap_vertex:Tf,shadowmask_pars_fragment:bf,skinbase_vertex:Af,skinning_pars_vertex:wf,skinning_vertex:Rf,skinnormal_vertex:Cf,specularmap_fragment:Pf,specularmap_pars_fragment:Lf,tonemapping_fragment:Nf,tonemapping_pars_fragment:If,transmission_fragment:Uf,transmission_pars_fragment:Df,uv_pars_fragment:Of,uv_pars_vertex:Ff,uv_vertex:Bf,worldpos_vertex:zf,background_vert:Hf,background_frag:Gf,backgroundCube_vert:kf,backgroundCube_frag:Vf,cube_vert:Wf,cube_frag:Xf,depth_vert:jf,depth_frag:qf,distance_vert:Yf,distance_frag:Kf,equirect_vert:Jf,equirect_frag:Zf,linedashed_vert:$f,linedashed_frag:Qf,meshbasic_vert:em,meshbasic_frag:tm,meshlambert_vert:im,meshlambert_frag:rm,meshmatcap_vert:am,meshmatcap_frag:nm,meshnormal_vert:sm,meshnormal_frag:om,meshphong_vert:lm,meshphong_frag:um,meshphysical_vert:cm,meshphysical_frag:hm,meshtoon_vert:dm,meshtoon_frag:pm,points_vert:fm,points_frag:mm,shadow_vert:gm,shadow_frag:vm,sprite_vert:_m,sprite_frag:xm},fe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},di={basic:{uniforms:Ft([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Ft([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Ft([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Ft([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Ft([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new je(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Ft([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Ft([fe.points,fe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Ft([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Ft([fe.common,fe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Ft([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Ft([fe.sprite,fe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Ft([fe.common,fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Ft([fe.lights,fe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};di.physical={uniforms:Ft([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var on={r:0,b:0,g:0},Sm=new Ze,nu=new Ue;nu.set(-1,0,0,0,1,0,0,0,1);function Mm(e,t,i,r,a,n){let s=new je(0),o=a===!0?0:1,l,u,c=null,d=0,h=null;function f(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let y=E.backgroundBlurriness>0;b=t.get(b,y)}return b}function m(E){let b=!1,y=f(E);y===null?g(s,o):y&&y.isColor&&(g(y,1),b=!0);let A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,n):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(E,b){let y=f(b);y&&y.isCubeTexture?(u===void 0&&(u=new Ot(new Xs(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:wr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(nu),u.material.toneMapped=ze.getTransfer(y.colorSpace)!==Ye,(c!==y||d!==y.version||h!==e.toneMapping)&&(u.material.needsUpdate=!0,c=y,d=y.version,h=e.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ot(new er(2,2),new Nt({name:"BackgroundMaterial",uniforms:wr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ze.getTransfer(y.colorSpace)!==Ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||d!==y.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,c=y,d=y.version,h=e.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function g(E,b){E.getRGB(on,ql(e)),i.buffers.color.setClear(on.r,on.g,on.b,b,n)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(E,b=1){s.set(E),o=b,g(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,g(s,o)},render:m,addToRenderList:_,dispose:p}}function ym(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=h(null),n=a,s=!1;function o(I,z,K,R,P){let W=!1,O=d(I,R,K,z);n!==O&&(n=O,u(n.object)),W=f(I,R,K,P),W&&m(I,R,K,P),P!==null&&t.update(P,e.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,y(I,z,K,R),P!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return e.createVertexArray()}function u(I){return e.bindVertexArray(I)}function c(I){return e.deleteVertexArray(I)}function d(I,z,K,R){let P=R.wireframe===!0,W=r[z.id];W===void 0&&(W={},r[z.id]=W);let O=I.isInstancedMesh===!0?I.id:0,Z=W[O];Z===void 0&&(Z={},W[O]=Z);let V=Z[K.id];V===void 0&&(V={},Z[K.id]=V);let q=V[P];return q===void 0&&(q=h(l()),V[P]=q),q}function h(I){let z=[],K=[],R=[];for(let P=0;P<i;P++)z[P]=0,K[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:K,attributeDivisors:R,object:I,attributes:{},index:null}}function f(I,z,K,R){let P=n.attributes,W=z.attributes,O=0,Z=K.getAttributes();for(let V in Z)if(Z[V].location>=0){let q=P[V],$=W[V];if($===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),q===void 0||q.attribute!==$||$&&q.data!==$.data)return!0;O++}return n.attributesNum!==O||n.index!==R}function m(I,z,K,R){let P={},W=z.attributes,O=0,Z=K.getAttributes();for(let V in Z)if(Z[V].location>=0){let q=W[V];q===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(q=I.instanceColor));let $={};$.attribute=q,q&&q.data&&($.data=q.data),P[V]=$,O++}n.attributes=P,n.attributesNum=O,n.index=R}function _(){let I=n.newAttributes;for(let z=0,K=I.length;z<K;z++)I[z]=0}function g(I){p(I,0)}function p(I,z){let K=n.newAttributes,R=n.enabledAttributes,P=n.attributeDivisors;K[I]=1,R[I]===0&&(e.enableVertexAttribArray(I),R[I]=1),P[I]!==z&&(e.vertexAttribDivisor(I,z),P[I]=z)}function E(){let I=n.newAttributes,z=n.enabledAttributes;for(let K=0,R=z.length;K<R;K++)z[K]!==I[K]&&(e.disableVertexAttribArray(K),z[K]=0)}function b(I,z,K,R,P,W,O){O===!0?e.vertexAttribIPointer(I,z,K,P,W):e.vertexAttribPointer(I,z,K,R,P,W)}function y(I,z,K,R){_();let P=R.attributes,W=K.getAttributes(),O=z.defaultAttributeValues;for(let Z in W){let V=W[Z];if(V.location>=0){let q=P[Z];if(q===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let $=q.normalized,xe=q.itemSize,Y=t.get(q);if(Y===void 0)continue;let ee=Y.buffer,ge=Y.type,Ee=Y.bytesPerElement,Me=ge===e.INT||ge===e.UNSIGNED_INT||q.gpuType===Dn;if(q.isInterleavedBufferAttribute){let oe=q.data,De=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,He=q.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Te=0;Te<V.locationSize;Te++)p(V.location+Te,oe.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Te=0;Te<V.locationSize;Te++)g(V.location+Te);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let Te=0;Te<V.locationSize;Te++)b(V.location+Te,xe/V.locationSize,ge,$,De*Ee,(He+xe/V.locationSize*Te)*Ee,Me)}else{if(q.isInstancedBufferAttribute){for(let oe=0;oe<V.locationSize;oe++)p(V.location+oe,q.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let oe=0;oe<V.locationSize;oe++)g(V.location+oe);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let oe=0;oe<V.locationSize;oe++)b(V.location+oe,xe/V.locationSize,ge,$,xe*Ee,xe/V.locationSize*oe*Ee,Me)}}else if(O!==void 0){let $=O[Z];if($!==void 0)switch($.length){case 2:e.vertexAttrib2fv(V.location,$);break;case 3:e.vertexAttrib3fv(V.location,$);break;case 4:e.vertexAttrib4fv(V.location,$);break;default:e.vertexAttrib1fv(V.location,$)}}}}E()}function A(){w();for(let I in r){let z=r[I];for(let K in z){let R=z[K];for(let P in R){let W=R[P];for(let O in W)c(W[O].object),delete W[O];delete R[P]}}delete r[I]}}function C(I){if(r[I.id]===void 0)return;let z=r[I.id];for(let K in z){let R=z[K];for(let P in R){let W=R[P];for(let O in W)c(W[O].object),delete W[O];delete R[P]}}delete r[I.id]}function v(I){for(let z in r){let K=r[z];for(let R in K){let P=K[R];if(P[I.id]===void 0)continue;let W=P[I.id];for(let O in W)c(W[O].object),delete W[O];delete P[I.id]}}}function M(I){for(let z in r){let K=r[z],R=I.isInstancedMesh===!0?I.id:0,P=K[R];if(P!==void 0){for(let W in P){let O=P[W];for(let Z in O)c(O[Z].object),delete O[Z];delete P[W]}delete K[R],Object.keys(K).length===0&&delete r[z]}}}function w(){B(),s=!0,n!==a&&(n=a,u(n.object))}function B(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:w,resetDefaultState:B,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function Em(e,t,i){let r;function a(l){r=l}function n(l,u){e.drawArrays(r,l,u),i.update(u,r,1)}function s(l,u,c){c!==0&&(e.drawArraysInstanced(r,l,u,c),i.update(u,r,c))}function o(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,u,0,c);let d=0;for(let h=0;h<c;h++)d+=u[h];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function Tm(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(v){return!(v!==li&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Xt&&v!==Qt&&!M&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=i.precision!==void 0?i.precision:"highp",c=l(u);c!==u&&(Ce("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:y,maxSamples:A,samples:C}}function bm(e){let t=this,i=null,r=0,a=!1,n=!1,s=new zi,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||r!==0||a;return a=h,r=d.length,f},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,h){i=c(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=e.get(d);if(!a||m===null||m.length===0||n&&!g)n?c(null):u();else{let E=n?0:r,b=E*4,y=p.clippingState||null;l.value=y,y=c(m,h,b,f);for(let A=0;A!==b;++A)y[A]=i[A];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function u(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,h,f,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,E=h.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=f;b!==_;++b,y+=4)s.copy(d[b]).applyMatrix4(E,o),s.normal.toArray(g,y),g[y+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Qs=class extends Dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ul(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xs(5,5,5),a=new Nt({name:"CubemapFromEquirect",uniforms:wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:lr});a.uniforms.tEquirect.value=t;let n=new Ot(r,a),s=t.minFilter;return t.minFilter===si&&(t.minFilter=Ut),new Js(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},su=256,Am=3,wm=20,ou=256,lu=16,Rm=3,Cm=new D,Pm=new je,uu=class xc{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Js(1,10,null),this._boxMesh=new Ot(new Xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=Cm}=n,l=this._renderer;this._setSize(s);let u=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Pm));let g=new Js(r,a,c);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,i)),this._applyPMREM(u),u}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(su,Zo(t))}_fromTexture(t,i){t.mapping===cr||t.mapping===Xr?this._setSize(t.image.length===0?su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=cu(t,!1,!1),r=Math.log2(t)-Am;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=cu(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){let a=this._boxMesh,n=this._cubeCamera;a.material=r,n.renderTarget=t,n.activeMipmapLevel=i;let s=t.width>>i;t.viewport.set(0,0,s,s),n.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===cr||t.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=du()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hu()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lm(),this._integrationMaterial=Nm());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/lu);for(let s=0;s<=r;s++){let o=xc.lodToRoughness(s,r);if(s>r-Rm)n.roughness.value=o,this._renderCube(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(ou*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Im());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._renderCube(t,0,r),a.envMap.value=t.texture,this._renderCube(n,0,r)}};function cu(e,t,i){return new Qs(e,{minFilter:si,generateMipmaps:t,type:oi,colorSpace:La,depthBuffer:i})}function ca(e,t,i){return new Nt({name:e,uniforms:t,vertexShader:Oe.cube_vert,fragmentShader:i,side:Gt,blending:lr,depthTest:!1,depthWrite:!1})}function Lm(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ou}u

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
	`)}function Nm(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lu}},`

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
	`)}function Im(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wm}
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
	`)}function hu(){return ca("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function du(){return ca("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Um(e){let t=new WeakMap,i=new WeakMap,r=null;function a(h,f=!1){return h==null?null:f?s(h):n(h)}function n(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ln||f===Nn)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let _=new Qs(m.height);return _.fromEquirectangularTexture(e,h),t.set(h,_),h.addEventListener("dispose",u),o(_.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===Ln||f===Nn,_=f===cr||f===Xr;if(m||_){let g=i.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return r===null&&(r=new uu(e)),g=m?r.fromEquirectangular(h,g):r.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,i.set(h,g),g.texture;if(g!==void 0)return g.texture;{let E=h.image;return m&&E&&E.height>0||_&&E&&l(E)?(r===null&&(r=new uu(e)),g=m?r.fromEquirectangular(h):r.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,i.set(h,g),h.addEventListener("dispose",c),g.texture):null}}}return h}function o(h,f){return f===Ln?h.mapping=cr:f===Nn&&(h.mapping=Xr),h}function l(h){let f=0,m=6;for(let _=0;_<m;_++)h[_]!==void 0&&f++;return f===m}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=i.get(f);m!==void 0&&(i.delete(f),m.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Dm(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Da("WebGLRenderer: "+r+" extension not supported."),a}}}function Om(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(m=>delete a[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete a[m.id],s.unregister(m);let _=n.get(m);_&&(t.remove(_),n.delete(m)),r.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,i.memory.geometries--}function u(m,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),s.register(_,_.id,_),i.memory.geometries++),_}function c(m){let _=m.attributes;for(let g in _)t.update(_[g],e.ARRAY_BUFFER)}function d(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let E=_!==null?_.array.length:g.array.length/3-1,b=g.count>=65535?Ml:Sl,y=new b(Math.ceil(E/3)*6,1),A=y.array;if(_!==null){let v=_.array;p=_.version;for(let M=0,w=0;M<E;M+=3){let B=v[M+0],I=v[M+1],z=v[M+2];A[w++]=B,A[w++]=I,A[w++]=I,A[w++]=z,A[w++]=z,A[w++]=B}}else{p=g.version;for(let v=0,M=0;v<E;v+=3){let w=v+0,B=v+1,I=v+2;A[M++]=w,A[M++]=B,A[M++]=B,A[M++]=I,A[M++]=I,A[M++]=w}}y.version=p;let C=n.get(m);C&&t.remove(C),n.set(m,y)}function h(m){let _=n.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&d(m)}else d(m);return n.get(m)}function f(){for(let m in a){let _=a[m].deref();_!==void 0&&l(_)}}return{get:u,update:c,getWireframeAttribute:h,dispose:f}}function Fm(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,h){e.drawElements(r,h,n,d*s),i.update(h,r,1)}function u(d,h,f){f!==0&&(e.drawElementsInstanced(r,h,n,d*s,f),i.update(h,r,f))}function c(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,h,0,n,d,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_];i.update(m,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function Bm(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Ne("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function zm(e,t,i){let r=new WeakMap,a=new pt;function n(s,o,l){let u=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,h=r.get(o);if(h===void 0||h.count!==d){let f=function(){M.dispose(),r.delete(o),o.removeEventListener("dispose",f)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;m===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let A=o.attributes.position.count*y,C=1;A>t.maxTextureSize&&(C=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let v=new Float32Array(A*C*4*d),M=new ol(v,A,C,d);M.type=Qt,M.needsUpdate=!0;let w=y*4;for(let B=0;B<d;B++){let I=p[B],z=E[B],K=b[B],R=A*C*4*B;for(let P=0;P<I.count;P++){let W=P*w;m===!0&&(a.fromBufferAttribute(I,P),v[R+W+0]=a.x,v[R+W+1]=a.y,v[R+W+2]=a.z,v[R+W+3]=0),_===!0&&(a.fromBufferAttribute(z,P),v[R+W+4]=a.x,v[R+W+5]=a.y,v[R+W+6]=a.z,v[R+W+7]=0),g===!0&&(a.fromBufferAttribute(K,P),v[R+W+8]=a.x,v[R+W+9]=a.y,v[R+W+10]=a.z,v[R+W+11]=K.itemSize===4?a.w:1)}}h={count:d,texture:M,size:new Re(A,C)},r.set(o,h),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:n}}function Hm(e,t,i,r,a){let n=new WeakMap;function s(u){let c=a.render.frame,d=u.geometry,h=t.get(u,d);if(n.get(h)!==c&&(t.update(h),n.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),n.get(u)!==c&&(i.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&i.update(u.instanceColor,e.ARRAY_BUFFER),n.set(u,c))),u.isSkinnedMesh){let f=u.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return h}function o(){n=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:o}}var Gm={[To]:"LINEAR_TONE_MAPPING",[bo]:"REINHARD_TONE_MAPPING",[Ao]:"CINEON_TONE_MAPPING",[wo]:"ACES_FILMIC_TONE_MAPPING",[Co]:"AGX_TONE_MAPPING",[Po]:"NEUTRAL_TONE_MAPPING",[Ro]:"CUSTOM_TONE_MAPPING"};function km(e,t,i,r,a,n){let s=new Dt(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,c=new ai;c.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new vt([0,2,0,0,2,0],2));let d=new dd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ot(c,d),f=new tu(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,E=null,b=[],y=!1;this.setSize=function(A,C){s.setSize(A,C),o!==null&&o.setSize(A,C),l!==null&&l.setSize(A,C);for(let v=0;v<b.length;v++){let M=b[v];M.setSize&&M.setSize(A,C)}},this.setEffects=function(A){b=A,y=b.length>0&&b[0].isRenderPass===!0;let C=s.width,v=s.height;b.length>0&&o===null&&(o=new Dt(C,v,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new Dt(C,v,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let M=a===!0&&b.some(w=>w.needsDepthTexture===!0);M!==(s.depthTexture!==null)&&(M===!0&&u===null&&(u=new Qi(C,v),n===!0&&(u.format=Li,u.type=hr)),s.dispose(),s.depthTexture=M?u:null,s.resolveDepthBuffer=M,s.storeMultisampledDepthBuffer=M);for(let w=0;w<b.length;w++){let B=b[w];B.setSize&&B.setSize(C,v),M&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(u)}},this.begin=function(A,C){if(g||A.toneMapping===vi&&b.length===0)return!1;if(E=C,C!==null){let v=C.width,M=C.height;(s.width!==v||s.height!==M)&&this.setSize(v,M)}return y===!1&&A.setRenderTarget(s),p=A.toneMapping,A.toneMapping=vi,!0},this.hasRenderPass=function(){return y},this.end=function(A,C){A.toneMapping=p,g=!0;let v=s,M=o;for(let w=0;w<b.length;w++){let B=b[w];B.enabled!==!1&&(B.render(A,M,v,C),B.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(m!==A.outputColorSpace||_!==A.toneMapping){m=A.outputColorSpace,_=A.toneMapping,d.defines={},ze.getTransfer(m)===Ye&&(d.defines.SRGB_TRANSFER="");let w=Gm[_];w&&(d.defines[w]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(E),A.render(h,f),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var pu=new qt,fu=new Qi(1,1),mu=new Dl(1),gu=new ol,vu=new ll,_u=new Ul,xu=[],Su=[],Mu=new Float32Array(16),yu=new Float32Array(9),Eu=new Float32Array(4);function Lr(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=xu[a];if(n===void 0&&(n=new Float32Array(a),xu[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function _t(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function xt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function ln(e,t){let i=Su[t];i===void 0&&(i=new Int32Array(t),Su[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Vm(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Wm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(_t(i,t))return;e.uniform2fv(this.addr,t),xt(i,t)}}function Xm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(_t(i,t))return;e.uniform3fv(this.addr,t),xt(i,t)}}function jm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(_t(i,t))return;e.uniform4fv(this.addr,t),xt(i,t)}}function qm(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(_t(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),xt(i,t)}else{if(_t(i,r))return;Eu.set(r),e.uniformMatrix2fv(this.addr,!1,Eu),xt(i,r)}}function Ym(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(_t(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),xt(i,t)}else{if(_t(i,r))return;yu.set(r),e.uniformMatrix3fv(this.addr,!1,yu),xt(i,r)}}function Km(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(_t(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),xt(i,t)}else{if(_t(i,r))return;Mu.set(r),e.uniformMatrix4fv(this.addr,!1,Mu),xt(i,r)}}function Jm(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Zm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(_t(i,t))return;e.uniform2iv(this.addr,t),xt(i,t)}}function $m(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(_t(i,t))return;e.uniform3iv(this.addr,t),xt(i,t)}}function Qm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(_t(i,t))return;e.uniform4iv(this.addr,t),xt(i,t)}}function eg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function tg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(_t(i,t))return;e.uniform2uiv(this.addr,t),xt(i,t)}}function ig(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(_t(i,t))return;e.uniform3uiv(this.addr,t),xt(i,t)}}function rg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(_t(i,t))return;e.uniform4uiv(this.addr,t),xt(i,t)}}function un(e){return e.version===0&&(e.compareFunction=Xo,e.needsUpdate=!0),e}function ag(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=un(fu):n=pu,i.setTexture2D(t||n,a)}function ng(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||vu,a)}function sg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=un(mu):n=_u,i.setTextureCube(t||n,a)}function og(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||gu,a)}function lg(e){switch(e){case 5126:return Vm;case 35664:return Wm;case 35665:return Xm;case 35666:return jm;case 35674:return qm;case 35675:return Ym;case 35676:return Km;case 5124:case 35670:return Jm;case 35667:case 35671:return Zm;case 35668:case 35672:return $m;case 35669:case 35673:return Qm;case 5125:return eg;case 36294:return tg;case 36295:return ig;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return og}}function ug(e,t){e.uniform1fv(this.addr,t)}function cg(e,t){let i=Lr(t,this.size,2);e.uniform2fv(this.addr,i)}function hg(e,t){let i=Lr(t,this.size,3);e.uniform3fv(this.addr,i)}function dg(e,t){let i=Lr(t,this.size,4);e.uniform4fv(this.addr,i)}function pg(e,t){let i=Lr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function fg(e,t){let i=Lr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function mg(e,t){let i=Lr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function gg(e,t){e.uniform1iv(this.addr,t)}function vg(e,t){e.uniform2iv(this.addr,t)}function _g(e,t){e.uniform3iv(this.addr,t)}function xg(e,t){e.uniform4iv(this.addr,t)}function Sg(e,t){e.uniform1uiv(this.addr,t)}function Mg(e,t){e.uniform2uiv(this.addr,t)}function yg(e,t){e.uniform3uiv(this.addr,t)}function Eg(e,t){e.uniform4uiv(this.addr,t)}function Tg(e,t,i){let r=this.cache,a=t.length,n=ln(i,a);_t(r,n)||(e.uniform1iv(this.addr,n),xt(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=un(fu):s=pu;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function bg(e,t,i){let r=this.cache,a=t.length,n=ln(i,a);_t(r,n)||(e.uniform1iv(this.addr,n),xt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||vu,n[s])}function Ag(e,t,i){let r=this.cache,a=t.length,n=ln(i,a);_t(r,n)||(e.uniform1iv(this.addr,n),xt(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=un(mu):s=_u;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function wg(e,t,i){let r=this.cache,a=t.length,n=ln(i,a);_t(r,n)||(e.uniform1iv(this.addr,n),xt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||gu,n[s])}function Rg(e){switch(e){case 5126:return ug;case 35664:return cg;case 35665:return hg;case 35666:return dg;case 35674:return pg;case 35675:return fg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return vg;case 35668:case 35672:return _g;case 35669:case 35673:return xg;case 5125:return Sg;case 36294:return Mg;case 36295:return yg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return wg}}var Cg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lg(t.type)}},Pg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rg(t.type)}},Lg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},eo=/(\w+)(\])?(\[|\.)?/g;function Tu(e,t){e.seq.push(t),e.map[t.id]=t}function Ng(e,t,i){let r=e.name,a=r.length;for(eo.lastIndex=0;;){let n=eo.exec(r),s=eo.lastIndex,o=n[1],l=n[2]==="]",u=n[3];if(l&&(o=o|0),u===void 0||u==="["&&s+2===a){Tu(i,u===void 0?new Cg(o,e,t):new Pg(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new Lg(o),Tu(i,c)),i=c}}}var cn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);Ng(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function bu(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Ig=37297,Ug=0;function Dg(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Au=new Ue;function Og(e){ze._getMatrix(Au,ze.workingColorSpace,e);let t=`mat3( ${Au.elements.map(i=>i.toFixed(4))} )`;switch(ze.getTransfer(e)){case Na:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function wu(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Dg(e.getShaderSource(t),s)}else return a}function Fg(e,t){let i=Og(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bg={[To]:"Linear",[bo]:"Reinhard",[Ao]:"Cineon",[wo]:"ACESFilmic",[Co]:"AgX",[Po]:"Neutral",[Ro]:"Custom"};function zg(e,t){let i=Bg[t];return i===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var hn=new D;function Hg(){ze.getLuminanceCoefficients(hn);let e=hn.x.toFixed(4),t=hn.y.toFixed(4),i=hn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function kg(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Vg(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function ha(e){return e!==""}function Ru(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function to(e){return e.replace(Wg,Xg)}function Xg(e,t){let i=Oe[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return to(i)}var jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(e){return e.replace(jg,qg)}function qg(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Lu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Yg={[Ma]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function Kg(e){return Yg[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jg={[Xr]:"ENVMAP_MODE_REFRACTION"};function Zg(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Jg[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $g={[Eo]:"ENVMAP_BLENDING_MULTIPLY",[Vc]:"ENVMAP_BLENDING_MIX",[Wc]:"ENVMAP_BLENDING_ADD"};function Qg(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":$g[e.combine]||"ENVMAP_BLENDING_NONE"}function ev(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=Kg(i),u=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Zg(i),d=Qg(i),h=Gg(i),f=kg(n),m=a.createProgram(),_,g,p=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(ha).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(ha).join(`
`),g.length>0&&(g+=`
`)):(_=[Lu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),g=[Lu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==vi?"#define TONE_MAPPING":"",i.toneMapping!==vi?Oe.tonemapping_pars_fragment:"",i.toneMapping!==vi?zg("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Fg("linearToOutputTexel",i.outputColorSpace),Hg(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ha).join(`
`)),s=to(s),s=Ru(s,i),s=Cu(s,i),o=to(o),o=Ru(o,i),o=Cu(o,i),s=Pu(s),o=Pu(o),i.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",i.glslVersion===jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=p+_+s,b=p+g+o,y=bu(a,a.VERTEX_SHADER,E),A=bu(a,a.FRAGMENT_SHADER,b);a.attachShader(m,y),a.attachShader(m,A),i.index0AttributeName!==void 0?a.bindAttribLocation(m,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(m,0,"position"),a.linkProgram(m);function C(B){if(e.debug.checkShaderErrors){let I=a.getProgramInfoLog(m)||"",z=a.getShaderInfoLog(y)||"",K=a.getShaderInfoLog(A)||"",R=I.trim(),P=z.trim(),W=K.trim(),O=!0,Z=!0;if(a.getProgramParameter(m,a.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,m,y,A);else{let V=wu(a,y,"vertex"),q=wu(a,A,"fragment");Ne("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(m,a.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+R+`
`+V+`
`+q)}else R!==""?Ce("WebGLProgram: Program Info Log:",R):(P===""||W==="")&&(Z=!1);Z&&(B.diagnostics={runnable:O,programLog:R,vertexShader:{log:P,prefix:_},fragmentShader:{log:W,prefix:g}})}a.deleteShader(y),a.deleteShader(A),v=new cn(a,m),M=Vg(a,m)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(m,Ig)),w},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=A,this}var tv=0,iv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new rv(e),t.set(e,i)),i}},rv=class{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}};function av(e){return e===Ni||e===Ra||e===Ca}function nv(e,t,i,r,a,n){let s=new dl,o=new iv,l=new Set,u=[],c=new Map,d=r.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,M,w,B,I,z){let K=B.fog,R=I.geometry,P=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?B.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=t.get(v.envMap||P,W),Z=h[v.type],V=r.precision;v.precision!==null&&(V=r.getMaxPrecision(v.precision),V!==v.precision&&Ce("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,$=q!==void 0?q.length:0,xe=0;R.morphAttributes.position!==void 0&&(xe=1),R.morphAttributes.normal!==void 0&&(xe=2),R.morphAttributes.color!==void 0&&(xe=3);let Y,ee,ge,Ee;if(Z){let _e=di[Z];Y=_e.vertexShader,ee=_e.fragmentShader}else{Y=v.vertexShader,ee=v.fragmentShader;let _e=o.getVertexShaderStage(v),at=o.getFragmentShaderStage(v);o.update(v,_e,at),ge=_e.id,Ee=at.id}let Me=e.getRenderTarget(),oe=e.state.buffers.depth.getReversed(),De=I.isInstancedMesh===!0,He=I.isBatchedMesh===!0,Te=!!v.map,ut=!!v.matcap,mt=!!O,St=mt&&O.isPMREMTexture===!0,ct=!!v.aoMap,Rt=!!v.lightMap,Tt=!!v.bumpMap&&v.wireframe===!1,st=!!v.normalMap,it=!!v.displacementMap,bt=!!v.emissiveMap,rt=!!v.metalnessMap,Bt=!!v.roughnessMap,F=v.anisotropy>0,kt=v.clearcoat>0,Xe=v.diffuseRoughness>0,ot=v.dispersion>0,ue=v.retroreflectivity>0,Ke=v.iridescence>0,we=v.sheen>0,Le=v.transmission>0,Mt=F&&!!v.anisotropyMap,T=kt&&!!v.clearcoatMap,x=kt&&!!v.clearcoatNormalMap,G=kt&&!!v.clearcoatRoughnessMap,ie=Xe&&!!v.diffuseRoughnessMap,J=Ke&&!!v.iridescenceMap,le=Ke&&!!v.iridescenceThicknessMap,se=we&&!!v.sheenColorMap,U=we&&!!v.sheenRoughnessMap,Q=!!v.specularMap,me=!!v.specularColorMap,L=!!v.specularIntensityMap,j=Le&&!!v.transmissionMap,te=Le&&!!v.thicknessMap,ae=!!v.gradientMap,de=!!v.alphaMap,ce=v.alphaTest>0,be=!!v.alphaHash,re=!!v.extensions,Ie=vi;v.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let Pe=St?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ge={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Y,fragmentShader:ee,defines:v.defines,customVertexShaderID:ge,customFragmentShaderID:Ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:He,batchingColor:He&&I._colorsTexture!==null,instancing:De,instancingColor:De&&I.instanceColor!==null,instancingMorph:De&&I.morphTexture!==null,outputColorSpace:Me===null?e.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Te,matcap:ut,envMap:mt,envMapMode:mt&&O.mapping,envMapPMREM:St,envMapMaxLod:St?Pe.length-1:null,envMapSize:St?Pe[0].width:null,aoMap:ct,lightMap:Rt,bumpMap:Tt,normalMap:st,displacementMap:it,emissiveMap:bt,normalMapObjectSpace:st&&v.normalMapType===qc,normalMapTangentSpace:st&&v.normalMapType===ko,packedNormalMap:st&&v.normalMapType===ko&&av(v.normalMap.format),metalnessMap:rt,roughnessMap:Bt,anisotropy:F,anisotropyMap:Mt,clearcoat:kt,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:Xe,diffuseRoughnessMap:ie,dispersion:ot,retroreflection:ue,iridescence:Ke,iridescenceMap:J,iridescenceThicknessMap:le,sheen:we,sheenColorMap:se,sheenRoughnessMap:U,specularMap:Q,specularColorMap:me,specularIntensityMap:L,transmission:Le,transmissionMap:j,thicknessMap:te,gradientMap:ae,opaque:v.transparent===!1&&v.blending===Vr&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:ce,alphaHash:be,combine:v.combine,mapUv:Te&&f(v.map.channel),aoMapUv:ct&&f(v.aoMap.channel),lightMapUv:Rt&&f(v.lightMap.channel),bumpMapUv:Tt&&f(v.bumpMap.channel),normalMapUv:st&&f(v.normalMap.channel),displacementMapUv:it&&f(v.displacementMap.channel),emissiveMapUv:bt&&f(v.emissiveMap.channel),metalnessMapUv:rt&&f(v.metalnessMap.channel),roughnessMapUv:Bt&&f(v.roughnessMap.channel),anisotropyMapUv:Mt&&f(v.anisotropyMap.channel),clearcoatMapUv:T&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:se&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:U&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:me&&f(v.specularColorMap.channel),specularIntensityMapUv:L&&f(v.specularIntensityMap.channel),transmissionMapUv:j&&f(v.transmissionMap.channel),thicknessMapUv:te&&f(v.thicknessMap.channel),alphaMapUv:de&&f(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(st||F),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(Te||de),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&st===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:oe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:xe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:z.filter(_e=>_e.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Te&&v.map.isVideoTexture===!0&&ze.getTransfer(v.map.colorSpace)===Ye,decodeVideoTextureEmissive:bt&&v.emissiveMap.isVideoTexture===!0&&ze.getTransfer(v.emissiveMap.colorSpace)===Ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Zt,flipSided:v.side===Gt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:re&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&v.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function _(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let w in v.defines)M.push(w),M.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(g(M,v),p(M,v),M.push(e.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function p(v,M){s.disableAll(),M.instancing&&s.enable(0),M.instancingColor&&s.enable(1),M.instancingMorph&&s.enable(2),M.matcap&&s.enable(3),M.envMap&&s.enable(4),M.normalMapObjectSpace&&s.enable(5),M.normalMapTangentSpace&&s.enable(6),M.clearcoat&&s.enable(7),M.iridescence&&s.enable(8),M.alphaTest&&s.enable(9),M.vertexColors&&s.enable(10),M.vertexAlphas&&s.enable(11),M.vertexUv1s&&s.enable(12),M.vertexUv2s&&s.enable(13),M.vertexUv3s&&s.enable(14),M.vertexTangents&&s.enable(15),M.anisotropy&&s.enable(16),M.alphaHash&&s.enable(17),M.batching&&s.enable(18),M.dispersion&&s.enable(19),M.retroreflection&&s.enable(24),M.diffuseRoughness&&s.enable(25),M.batchingColor&&s.enable(20),M.gradientMap&&s.enable(21),M.packedNormalMap&&s.enable(22),M.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),M.numLightProbeGrids>0&&s.enable(22),M.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function E(v){let M=h[v.type],w;if(M){let B=di[M];w=ud.clone(B.uniforms)}else w=v.uniforms;return w}function b(v,M){let w=c.get(M);return w!==void 0?++w.usedTimes:(w=new ev(e,M,v,a),u.push(w),c.set(M,w)),w}function y(v){if(--v.usedTimes===0){let M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),c.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function C(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:E,acquireProgram:b,releaseProgram:y,releaseShaderCache:A,programs:u,dispose:C}}function sv(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function ov(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Nu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Iu(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,_,g,p){let E=e[t];return E===void 0?(E={id:h.id,object:h,geometry:f,material:m,materialVariant:s(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},e[t]=E):(E.id=h.id,E.object=h,E.geometry=f,E.material=m,E.materialVariant=s(h),E.groupOrder=_,E.renderOrder=h.renderOrder,E.z=g,E.group=p),t++,E}function l(h,f,m,_,g,p,E){E.reversedDepth===!0&&(g=-g);let b=o(h,f,m,_,g,p);m.transmission>0?r.push(b):m.transparent===!0?a.push(b):i.push(b)}function u(h,f,m,_,g,p){let E=o(h,f,m,_,g,p);m.transmission>0?r.unshift(E):m.transparent===!0?a.unshift(E):i.unshift(E)}function c(h,f){i.length>1&&i.sort(h||ov),r.length>1&&r.sort(f||Nu),a.length>1&&a.sort(f||Nu)}function d(){for(let h=t,f=e.length;h<f;h++){let m=e[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:u,finish:d,sort:c}}function lv(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Iu,e.set(r,[s])):a>=n.length?(s=new Iu,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function uv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new D,color:new je};break;case"SpotLight":i={position:new D,direction:new D,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new D,color:new je,distance:0,decay:0};break;case"HemisphereLight":i={direction:new D,skyColor:new je,groundColor:new je};break;case"RectAreaLight":i={color:new je,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=i,i}}}function cv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var hv=0;function dv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function pv(e){let t=new uv,i=cv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new D);let a=new D,n=new Ze,s=new Ze;function o(u){let c=0,d=0,h=0;for(let z=0;z<9;z++)r.probe[z].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,E=0,b=0,y=0,A=0,C=0,v=0,M=0,w=0,B=0;u.sort(dv);for(let z=0,K=u.length;z<K;z++){let R=u[z],P=R.color,W=R.intensity,O=R.distance,Z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ni?Z=R.shadow.map.texture:Z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)c+=P.r*W,d+=P.g*W,h+=P.b*W;else if(R.isLightProbe){for(let V=0;V<9;V++)r.probe[V].addScaledVector(R.sh.coefficients[V],W);B++}else if(R.isSunLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,$=i.get(R);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),r.sunShadow[m]=$,r.sunShadowMap[m]=Z;let xe=q.getViewportCount();for(let Y=0;Y<xe;Y++)r.sunShadowMatrix[_+Y]=q.getMatrix(Y),r.sunShadowCascade[_+Y]=q._cascadeData[Y];_+=xe,m++}r.sun[f]=V,f++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,$=i.get(R);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,r.directionalShadow[g]=$,r.directionalShadowMap[g]=Z,r.directionalShadowMatrix[g]=R.shadow.matrix,A++}r.directional[g]=V,g++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(P).multiplyScalar(W),V.distance=O,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,r.spot[E]=V;let q=R.shadow;if(R.map&&(r.spotLightMap[M]=R.map,M++,q.updateMatrices(R),R.castShadow&&w++),r.spotLightMatrix[E]=q.matrix,R.castShadow){let $=i.get(R);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,r.spotShadow[E]=$,r.spotShadowMap[E]=Z,v++}E++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(P).multiplyScalar(W),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),r.rectArea[b]=V,b++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let q=R.shadow,$=i.get(R);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,r.pointShadow[p]=$,r.pointShadowMap[p]=Z,r.pointShadowMatrix[p]=R.shadow.matrix,C++}r.point[p]=V,p++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(W),V.groundColor.copy(R.groundColor).multiplyScalar(W),r.hemi[y]=V,y++}}b>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=fe.LTC_FLOAT_1,r.rectAreaLTC2=fe.LTC_FLOAT_2):(r.rectAreaLTC1=fe.LTC_HALF_1,r.rectAreaLTC2=fe.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=h;let I=r.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==E||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==A||I.numPointShadows!==C||I.numSpotShadows!==v||I.numSpotMaps!==M||I.numLightProbes!==B)&&(r.sun.length=f,r.directional.length=g,r.spot.length=E,r.rectArea.length=b,r.point.length=p,r.hemi.length=y,r.sunShadow.length=m,r.sunShadowMap.length=m,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=A,r.directionalShadowMap.length=A,r.directionalShadowMatrix.length=A,r.pointShadow.length=C,r.pointShadowMap.length=C,r.pointShadowMatrix.length=C,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+M-w,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=w,r.numLightProbes=B,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=E,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=A,I.numPointShadows=C,I.numSpotShadows=v,I.numSpotMaps=M,I.numLightProbes=B,r.version=hv++)}function l(u,c){let d=0,h=0,f=0,m=0,_=0,g=0,p=c.matrixWorldInverse;for(let E=0,b=u.length;E<b;E++){let y=u[E];if(y.isSunLight){let A=r.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let A=r.directional[h];A.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(p),h++}else if(y.isSpotLight){let A=r.spot[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let A=r.rectArea[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),s.identity(),n.copy(y.matrixWorld),n.premultiply(p),s.extractRotation(n),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(s),A.halfHeight.applyMatrix4(s),_++}else if(y.isPointLight){let A=r.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let A=r.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:r}}function Uu(e){let t=new pv(e),i=[],r=[],a=[];function n(d){c.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function u(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:l,setupLightsView:u,pushLight:s,pushShadow:o}}function fv(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Uu(e),t.set(a,[o])):n>=s.length?(o=new Uu(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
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
}`,vv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],_v=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Du=new Ze,da=new D,io=new D;function xv(e,t,i){let r=new en,a=new Re,n=new Re,s=new pt,o=new pd,l=new fd,u={},c=i.maxTextureSize,d={[ji]:Gt,[Gt]:ji,[Zt]:Zt},h=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new ai;m.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ot(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let p=this.type;this.render=function(C,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;this.type===Tc&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ma);let w=e.getRenderTarget(),B=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),z=e.state;z.setBlending(lr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let K=p!==this.type;K&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(P=>P.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,P=C.length;R<P;R++){let W=C[R],O=W.shadow;if(O===void 0){Ce("WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;a.copy(O.mapSize);let Z=O.getFrameExtents();a.multiply(Z),n.copy(O.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/Z.x),a.x=n.x*Z.x,O.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/Z.y),a.y=n.y*Z.y,O.mapSize.y=n.y));let V=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||K===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===kr){if(W.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Dt(a.x,a.y,{format:Ni,type:oi,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),O.map.texture.name=W.name+".shadowMap",O.map.depthTexture=new Qi(a.x,a.y,Qt),O.map.depthTexture.name=W.name+".shadowMapDepth",O.map.depthTexture.format=Pi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=At,O.map.depthTexture.magFilter=At}else W.isPointLight?(O.map=new Qs(a.x),O.map.depthTexture=new Dl(a.x,$t)):(O.map=new Dt(a.x,a.y),O.map.depthTexture=new Qi(a.x,a.y,$t)),O.map.depthTexture.name=W.name+".shadowMap",O.map.depthTexture.format=Pi,this.type===Ma?(O.map.depthTexture.compareFunction=V?Wo:Vo,O.map.depthTexture.minFilter=Ut,O.map.depthTexture.magFilter=Ut):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=At,O.map.depthTexture.magFilter=At);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==a.x||O.map.height!==a.y)&&O.map.setSize(a.x,a.y);let q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();W.isPointLight!==!0&&O.updateMatrices(W,M);let $=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let xe=0;xe<q;xe++){let Y=O.getCamera(xe);if(W.isPointLight){let ee=O.camera,ge=O.matrix,Ee=W.distance||ee.far;Ee!==ee.far&&(ee.far=Ee,ee.updateProjectionMatrix()),da.setFromMatrixPosition(W.matrixWorld),ee.position.copy(da),io.copy(ee.position),io.add(vv[xe]),ee.up.copy(_v[xe]),ee.lookAt(io),ee.updateMatrixWorld(),ge.makeTranslation(-da.x,-da.y,-da.z),Du.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Du,ee.coordinateSystem,ee.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,xe),e.clear();else{xe===0&&(e.setRenderTarget(O.map),e.clear());let ee=O.getViewport(xe);s.set(n.x*ee.x,n.y*ee.y,n.x*ee.z,n.y*ee.w),z.viewport(s)}r=O.getFrustum(xe),y(v,M,Y,W,$,this.type)}O.isPointLightShadow!==!0&&this.type===kr&&E(O,M),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,e.setRenderTarget(w,B,I)};function E(C,v){let M=t.update(_);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new Dt(a.x,a.y,{format:Ni,type:oi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),h.uniforms.shadow_pass.value=C.map.depthTexture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(v,null,M,h,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(v,null,M,f,_,null)}function b(C,v,M,w){let B=null,I=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)B=I;else if(B=M.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=B.uuid,K=v.uuid,R=u[z];R===void 0&&(R={},u[z]=R);let P=R[K];P===void 0&&(P=B.clone(),R[K]=P,v.addEventListener("dispose",A)),B=P}if(B.visible=v.visible,B.wireframe=v.wireframe,w===kr?B.side=v.shadowSide!==null?v.shadowSide:v.side:B.side=v.shadowSide!==null?v.shadowSide:d[v.side],B.alphaMap=v.alphaMap,B.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,B.map=v.map,B.clipShadows=v.clipShadows,B.clippingPlanes=v.clippingPlanes,B.clipIntersection=v.clipIntersection,B.displacementMap=v.displacementMap,B.displacementScale=v.displacementScale,B.displacementBias=v.displacementBias,B.wireframeLinewidth=v.wireframeLinewidth,B.linewidth=v.linewidth,M.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let z=e.properties.get(B);z.light=M}return B}function y(C,v,M,w,B,I){if(C.visible===!1)return;if(C.layers.test(B)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&I===kr)&&(!C.frustumCulled||C.intersectsFrustum(r))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);let K=t.update(C),R=C.material;if(Array.isArray(R)){let P=K.groups;for(let W=0,O=P.length;W<O;W++){let Z=P[W],V=R[Z.materialIndex];if(V&&V.visible){let q=b(C,V,w,I);C.onBeforeShadow(e,C,v,M,K,q,Z),e.renderBufferDirect(M,null,K,q,C,Z),C.onAfterShadow(e,C,v,M,K,q,Z)}}}else if(R.visible){let P=b(C,R,w,I);C.onBeforeShadow(e,C,v,M,K,P,null),e.renderBufferDirect(M,null,K,P,C,null),C.onAfterShadow(e,C,v,M,K,P,null)}}let z=C.children;for(let K=0,R=z.length;K<R;K++)y(z[K],v,M,w,B,I)}function A(C){C.target.removeEventListener("dispose",A);for(let v in u){let M=u[v],w=C.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}function Sv(e,t){function i(){let L=!1,j=new pt,te=null,ae=new pt(0,0,0,0);return{setMask:function(de){te!==de&&!L&&(e.colorMask(de,de,de,de),te=de)},setLocked:function(de){L=de},setClear:function(de,ce,be,re,Ie){Ie===!0&&(de*=re,ce*=re,be*=re),j.set(de,ce,be,re),ae.equals(j)===!1&&(e.clearColor(de,ce,be,re),ae.copy(j))},reset:function(){L=!1,te=null,ae.set(-1,0,0,0)}}}function r(){let L=!1,j=!1,te=null,ae=null,de=null;return{setReversed:function(ce){if(j!==ce){let be=t.get("EXT_clip_control");ce?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),j=ce;let re=de;de=null,this.setClear(re)}},getReversed:function(){return j},setTest:function(ce){ce?oe(e.DEPTH_TEST):De(e.DEPTH_TEST)},setMask:function(ce){te!==ce&&!L&&(e.depthMask(ce),te=ce)},setFunc:function(ce){if(j&&(ce=nh[ce]),ae!==ce){switch(ce){case Tn:e.depthFunc(e.NEVER);break;case bn:e.depthFunc(e.ALWAYS);break;case An:e.depthFunc(e.LESS);break;case Wr:e.depthFunc(e.LEQUAL);break;case wn:e.depthFunc(e.EQUAL);break;case Rn:e.depthFunc(e.GEQUAL);break;case Cn:e.depthFunc(e.GREATER);break;case Pn:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ae=ce}},setLocked:function(ce){L=ce},setClear:function(ce){de!==ce&&(de=ce,j&&(ce=1-ce),e.clearDepth(ce))},reset:function(){L=!1,te=null,ae=null,de=null,j=!1}}}function a(){let L=!1,j=null,te=null,ae=null,de=null,ce=null,be=null,re=null,Ie=null;return{setTest:function(Pe){L||(Pe?oe(e.STENCIL_TEST):De(e.STENCIL_TEST))},setMask:function(Pe){j!==Pe&&!L&&(e.stencilMask(Pe),j=Pe)},setFunc:function(Pe,Ge,_e){(te!==Pe||ae!==Ge||de!==_e)&&(e.stencilFunc(Pe,Ge,_e),te=Pe,ae=Ge,de=_e)},setOp:function(Pe,Ge,_e){(ce!==Pe||be!==Ge||re!==_e)&&(e.stencilOp(Pe,Ge,_e),ce=Pe,be=Ge,re=_e)},setLocked:function(Pe){L=Pe},setClear:function(Pe){Ie!==Pe&&(e.clearStencil(Pe),Ie=Pe)},reset:function(){L=!1,j=null,te=null,ae=null,de=null,ce=null,be=null,re=null,Ie=null}}}let n=new i,s=new r,o=new a,l={},u=new WeakMap,c={},d={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,E=null,b=null,y=null,A=null,C=null,v=null,M=new je(0,0,0),w=0,B=!1,I=null,z=null,K=null,R=null,P=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=Z>=2);let q=null,$={},xe=e.getParameter(e.SCISSOR_BOX),Y=e.getParameter(e.VIEWPORT),ee=new pt().fromArray(xe),ge=new pt().fromArray(Y);function Ee(L,j,te,ae){let de=new Uint8Array(4),ce=e.createTexture();e.bindTexture(L,ce),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let be=0;be<te;be++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,ae,0,e.RGBA,e.UNSIGNED_BYTE,de):e.texImage2D(j+be,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,de);return ce}let Me={};Me[e.TEXTURE_2D]=Ee(e.TEXTURE_2D,e.TEXTURE_2D,1),Me[e.TEXTURE_CUBE_MAP]=Ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[e.TEXTURE_2D_ARRAY]=Ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Me[e.TEXTURE_3D]=Ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),oe(e.DEPTH_TEST),s.setFunc(Wr),Tt(!1),st(_o),oe(e.CULL_FACE),ct(lr);function oe(L){c[L]!==!0&&(e.enable(L),c[L]=!0)}function De(L){c[L]!==!1&&(e.disable(L),c[L]=!1)}function He(L,j){return h[L]!==j?(e.bindFramebuffer(L,j),h[L]=j,L===e.DRAW_FRAMEBUFFER&&(h[e.FRAMEBUFFER]=j),L===e.FRAMEBUFFER&&(h[e.DRAW_FRAMEBUFFER]=j),!0):!1}function Te(L,j){let te=m,ae=!1;if(L){te=f.get(j),te===void 0&&(te=[],f.set(j,te));let de=L.textures;if(te.length!==de.length||te[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,be=de.length;ce<be;ce++)te[ce]=e.COLOR_ATTACHMENT0+ce;te.length=de.length,ae=!0}}else te[0]!==e.BACK&&(te[0]=e.BACK,ae=!0);ae&&e.drawBuffers(te)}function ut(L){return _!==L?(e.useProgram(L),_=L,!0):!1}let mt={[ur]:e.FUNC_ADD,[Ac]:e.FUNC_SUBTRACT,[wc]:e.FUNC_REVERSE_SUBTRACT};mt[Rc]=e.MIN,mt[Cc]=e.MAX;let St={[Pc]:e.ZERO,[Lc]:e.ONE,[Nc]:e.SRC_COLOR,[Mo]:e.SRC_ALPHA,[Bc]:e.SRC_ALPHA_SATURATE,[Oc]:e.DST_COLOR,[Uc]:e.DST_ALPHA,[Ic]:e.ONE_MINUS_SRC_COLOR,[yo]:e.ONE_MINUS_SRC_ALPHA,[Fc]:e.ONE_MINUS_DST_COLOR,[Dc]:e.ONE_MINUS_DST_ALPHA,[zc]:e.CONSTANT_COLOR,[Hc]:e.ONE_MINUS_CONSTANT_COLOR,[Gc]:e.CONSTANT_ALPHA,[kc]:e.ONE_MINUS_CONSTANT_ALPHA};function ct(L,j,te,ae,de,ce,be,re,Ie,Pe){if(L===lr){g===!0&&(De(e.BLEND),g=!1);return}if(g===!1&&(oe(e.BLEND),g=!0),L!==bc){if(L!==p||Pe!==B){if((E!==ur||A!==ur)&&(e.blendEquation(e.FUNC_ADD),E=ur,A=ur),Pe)switch(L){case Vr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case En:e.blendFunc(e.ONE,e.ONE);break;case xo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case So:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ne("WebGLState: Invalid blending: ",L);break}else switch(L){case Vr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case En:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case xo:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case So:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",L);break}b=null,y=null,C=null,v=null,M.set(0,0,0),w=0,p=L,B=Pe}return}de=de||j,ce=ce||te,be=be||ae,(j!==E||de!==A)&&(e.blendEquationSeparate(mt[j],mt[de]),E=j,A=de),(te!==b||ae!==y||ce!==C||be!==v)&&(e.blendFuncSeparate(St[te],St[ae],St[ce],St[be]),b=te,y=ae,C=ce,v=be),(re.equals(M)===!1||Ie!==w)&&(e.blendColor(re.r,re.g,re.b,Ie),M.copy(re),w=Ie),p=L,B=!1}function Rt(L,j){L.side===Zt?De(e.CULL_FACE):oe(e.CULL_FACE);let te=L.side===Gt;j&&(te=!te),Tt(te),L.blending===Vr&&L.transparent===!1?ct(lr):ct(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),n.setMask(L.colorWrite);let ae=L.stencilWrite;o.setTest(ae),ae&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):De(e.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(L){I!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),I=L)}function st(L){L!==yc?(oe(e.CULL_FACE),L!==z&&(L===_o?e.cullFace(e.BACK):L===Ec?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):De(e.CULL_FACE),z=L}function it(L){L!==K&&(O&&e.lineWidth(L),K=L)}function bt(L,j,te){L?(oe(e.POLYGON_OFFSET_FILL),(R!==j||P!==te)&&(R=j,P=te,s.getReversed()&&(j=-j,te=-te),e.polygonOffset(j,te))):De(e.POLYGON_OFFSET_FILL)}function rt(L){L?oe(e.SCISSOR_TEST):De(e.SCISSOR_TEST)}function Bt(L){L===void 0&&(L=e.TEXTURE0+W-1),q!==L&&(e.activeTexture(L),q=L)}function F(L,j,te){te===void 0&&(q===null?te=e.TEXTURE0+W-1:te=q);let ae=$[te];ae===void 0&&(ae={type:void 0,texture:void 0},$[te]=ae),(ae.type!==L||ae.texture!==j)&&(q!==te&&(e.activeTexture(te),q=te),e.bindTexture(L,j||Me[L]),ae.type=L,ae.texture=j)}function kt(){let L=$[q];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Xe(){try{e.compressedTexImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function ot(){try{e.compressedTexImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function ue(){try{e.texSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Ke(){try{e.texSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function we(){try{e.compressedTexSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Le(){try{e.compressedTexSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Mt(){try{e.texStorage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function T(){try{e.texStorage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function x(){try{e.texImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function G(){try{e.texImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function ie(L){return d[L]!==void 0?d[L]:e.getParameter(L)}function J(L,j){d[L]!==j&&(e.pixelStorei(L,j),d[L]=j)}function le(L){ee.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function se(L){ge.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),ge.copy(L))}function U(L,j){let te=u.get(j);te===void 0&&(te=new WeakMap,u.set(j,te));let ae=te.get(L);ae===void 0&&(ae=e.getUniformBlockIndex(j,L.name),e.uniformBlockBinding(j,ae,ae),te.set(L,ae))}function Q(L,j,te){let ae=u.get(j).get(L);l[ae]!==te&&(e.bindBufferBase(e.UNIFORM_BUFFER,ae,te),l[ae]=te)}function me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},q=null,$={},h={},l={},f=new WeakMap,m=[],_=null,g=!1,p=null,E=null,b=null,y=null,A=null,C=null,v=null,M=new je(0,0,0),w=0,B=!1,I=null,z=null,K=null,R=null,P=null,ee.set(0,0,e.canvas.width,e.canvas.height),ge.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:oe,disable:De,bindFramebuffer:He,drawBuffers:Te,useProgram:ut,setBlending:ct,setMaterial:Rt,setFlipSided:Tt,setCullFace:st,setLineWidth:it,setPolygonOffset:bt,setScissorTest:rt,activeTexture:Bt,bindTexture:F,unbindTexture:kt,compressedTexImage2D:Xe,compressedTexImage3D:ot,texImage2D:x,texImage3D:G,pixelStorei:J,getParameter:ie,updateUBOMapping:U,uniformBlockBinding:Q,texStorage2D:Mt,texStorage3D:T,texSubImage2D:ue,texSubImage3D:Ke,compressedTexSubImage2D:we,compressedTexSubImage3D:Le,scissor:le,viewport:se,reset:me}}function Mv(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Re,c=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,_=new FinalizationRegistry(T=>m.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,x){return g?new OffscreenCanvas(T,x):Ua("canvas")}function E(T,x,G){let ie=1,J=Mt(T);if((J.width>G||J.height>G)&&(ie=G/Math.max(J.width,J.height)),ie<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let le=Math.floor(ie*J.width),se=Math.floor(ie*J.height);h===void 0&&(h=p(le,se));let U=x?p(le,se):h;return U.width=le,U.height=se,U.getContext("2d").drawImage(T,0,0,le,se),Ce("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+le+"x"+se+")."),U}else return"data"in T&&Ce("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function b(T){return T.generateMipmaps}function y(T){e.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(T,x,G,ie,J,le=!1){if(T!==null){if(e[T]!==void 0)return e[T];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let se;ie&&(se=t.get("EXT_texture_norm16"),se||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=x;if(x===e.RED&&(G===e.FLOAT&&(U=e.R32F),G===e.HALF_FLOAT&&(U=e.R16F),G===e.UNSIGNED_BYTE&&(U=e.R8),G===e.UNSIGNED_SHORT&&se&&(U=se.R16_EXT),G===e.SHORT&&se&&(U=se.R16_SNORM_EXT)),x===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(U=e.R8UI),G===e.UNSIGNED_SHORT&&(U=e.R16UI),G===e.UNSIGNED_INT&&(U=e.R32UI),G===e.BYTE&&(U=e.R8I),G===e.SHORT&&(U=e.R16I),G===e.INT&&(U=e.R32I)),x===e.RG&&(G===e.FLOAT&&(U=e.RG32F),G===e.HALF_FLOAT&&(U=e.RG16F),G===e.UNSIGNED_BYTE&&(U=e.RG8),G===e.UNSIGNED_SHORT&&se&&(U=se.RG16_EXT),G===e.SHORT&&se&&(U=se.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(U=e.RG8UI),G===e.UNSIGNED_SHORT&&(U=e.RG16UI),G===e.UNSIGNED_INT&&(U=e.RG32UI),G===e.BYTE&&(U=e.RG8I),G===e.SHORT&&(U=e.RG16I),G===e.INT&&(U=e.RG32I)),x===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(U=e.RGB8UI),G===e.UNSIGNED_SHORT&&(U=e.RGB16UI),G===e.UNSIGNED_INT&&(U=e.RGB32UI),G===e.BYTE&&(U=e.RGB8I),G===e.SHORT&&(U=e.RGB16I),G===e.INT&&(U=e.RGB32I)),x===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(U=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(U=e.RGBA16UI),G===e.UNSIGNED_INT&&(U=e.RGBA32UI),G===e.BYTE&&(U=e.RGBA8I),G===e.SHORT&&(U=e.RGBA16I),G===e.INT&&(U=e.RGBA32I)),x===e.RGB&&(G===e.UNSIGNED_SHORT&&se&&(U=se.RGB16_EXT),G===e.SHORT&&se&&(U=se.RGB16_SNORM_EXT),G===e.UNSIGNED_INT_5_9_9_9_REV&&(U=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(U=e.R11F_G11F_B10F)),x===e.RGBA){let Q=le?Na:ze.getTransfer(J);G===e.FLOAT&&(U=e.RGBA32F),G===e.HALF_FLOAT&&(U=e.RGBA16F),G===e.UNSIGNED_BYTE&&(U=Q===Ye?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT&&se&&(U=se.RGBA16_EXT),G===e.SHORT&&se&&(U=se.RGBA16_SNORM_EXT),G===e.UNSIGNED_SHORT_4_4_4_4&&(U=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(U=e.RGB5_A1)}return(U===e.R16F||U===e.R32F||U===e.RG16F||U===e.RG32F||U===e.RGBA16F||U===e.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function v(T,x){let G;return T?x===null||x===$t||x===hr?G=e.DEPTH24_STENCIL8:x===Qt?G=e.DEPTH32F_STENCIL8:x===jr&&(G=e.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===$t||x===hr?G=e.DEPTH_COMPONENT24:x===Qt?G=e.DEPTH_COMPONENT32F:x===jr&&(G=e.DEPTH_COMPONENT16),G}function M(T,x){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==At&&T.minFilter!==Ut?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function w(T){let x=new WeakRef(T);r.get(T).__ref=x,m.add(x),_.register(T,x,x)}function B(T){let x=r.get(T).__ref;x!==void 0&&(m.delete(x),_.unregister(x))}function I(T){K(T.target)}function z(T){R(T.target)}function K(T){T.removeEventListener("dispose",I),B(T),W(T),T.isVideoTexture&&c.delete(T),T.isHTMLTexture&&d.delete(T)}function R(T){T.removeEventListener("dispose",z),B(T),Z(T)}function P(){for(let T of m){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?R(x):K(x))}m.clear(),d.clear()}function W(T){let x=r.get(T);if(x.__webglInit===void 0)return;let G=T.source,ie=f.get(G);if(ie){let J=ie[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&O(T),Object.keys(ie).length===0&&f.delete(G)}r.remove(T)}function O(T){let x=r.get(T);e.deleteTexture(x.__webglTexture);let G=T.source,ie=f.get(G);delete ie[x.__cacheKey],s.memory.textures--}function Z(T){let x=r.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let G=T.depthTexture;if(G&&G.renderTarget===T&&K(G),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let le=0;le<x.__webglFramebuffer[J].length;le++)e.deleteFramebuffer(x.__webglFramebuffer[J][le]);else e.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)e.deleteFramebuffer(x.__webglFramebuffer[J]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ie=T.textures;for(let J=0,le=ie.length;J<le;J++){let se=r.get(ie[J]);se.__webglTexture&&(e.deleteTexture(se.__webglTexture),s.memory.textures--),r.remove(ie[J])}r.remove(T)}let V=0;function q(){V=0}function $(){return V}function xe(T){V=T}function Y(){let T=V;return T>=a.maxTextures&&Ce("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+a.maxTextures),V+=1,T}function ee(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ge(T,x){let G=r.get(T);if(T.isVideoTexture&&we(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){let ie=T.image;if(ie===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(G,T,x);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+x)}function Ee(T,x){let G=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){Rt(G,T,x);return}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+x)}function Me(T,x){let G=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){Rt(G,T,x);return}i.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+x)}function oe(T,x){let G=r.get(T);if(T.version>0&&G.__version!==T.version){Tt(G,T,x);return}i.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+x)}let De={[ya]:e.REPEAT,[_i]:e.CLAMP_TO_EDGE,[In]:e.MIRRORED_REPEAT},He={[At]:e.NEAREST,[Xc]:e.NEAREST_MIPMAP_NEAREST,[Ea]:e.NEAREST_MIPMAP_LINEAR,[Ut]:e.LINEAR,[Un]:e.LINEAR_MIPMAP_NEAREST,[si]:e.LINEAR_MIPMAP_LINEAR},Te={[Kc]:e.NEVER,[Xo]:e.ALWAYS,[Jc]:e.LESS,[Vo]:e.LEQUAL,[Zc]:e.EQUAL,[Wo]:e.GEQUAL,[$c]:e.GREATER,[Qc]:e.NOTEQUAL};function ut(T,x){if(x.type===Qt&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ut||x.magFilter===Un||x.magFilter===Ea||x.magFilter===si||x.minFilter===Ut||x.minFilter===Un||x.minFilter===Ea||x.minFilter===si)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,De[x.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,De[x.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,De[x.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,He[x.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,He[x.minFilter]),x.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,Te[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===At||x.minFilter!==Ea&&x.minFilter!==si||x.type===Qt&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||r.get(x).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),r.get(x).__currentAnisotropy=x.anisotropy}}}function mt(T,x){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",I),w(x));let ie=x.source,J=f.get(ie);J===void 0&&(J={},f.set(ie,J));let le=ee(x);if(le!==T.__cacheKey){J[le]===void 0&&(J[le]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,G=!0),J[le].usedTimes++;let se=J[T.__cacheKey];se!==void 0&&(J[T.__cacheKey].usedTimes--,se.usedTimes===0&&O(x)),T.__cacheKey=le,T.__webglTexture=J[le].texture}return G}function St(T,x,G){return Math.floor(Math.floor(T/G)/x)}function ct(T,x,G,ie){let J=T.updateRanges;if(J.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,G,ie,x.data);else{J.sort((me,L)=>me.start-L.start);let le=0;for(let me=1;me<J.length;me++){let L=J[le],j=J[me],te=L.start+L.count,ae=St(j.start,x.width,4),de=St(L.start,x.width,4);j.start<=te+1&&ae===de&&St(j.start+j.count-1,x.width,4)===ae?L.count=Math.max(L.count,j.start+j.count-L.start):(++le,J[le]=j)}J.length=le+1;let se=i.getParameter(e.UNPACK_ROW_LENGTH),U=i.getParameter(e.UNPACK_SKIP_PIXELS),Q=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let me=0,L=J.length;me<L;me++){let j=J[me],te=Math.floor(j.start/4),ae=Math.ceil(j.count/4),de=te%x.width,ce=Math.floor(te/x.width),be=ae;i.pixelStorei(e.UNPACK_SKIP_PIXELS,de),i.pixelStorei(e.UNPACK_SKIP_ROWS,ce),i.texSubImage2D(e.TEXTURE_2D,0,de,ce,be,1,G,ie,x.data)}T.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,se),i.pixelStorei(e.UNPACK_SKIP_PIXELS,U),i.pixelStorei(e.UNPACK_SKIP_ROWS,Q)}}function Rt(T,x,G){let ie=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ie=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ie=e.TEXTURE_3D);let J=mt(T,x),le=x.source;i.bindTexture(ie,T.__webglTexture,e.TEXTURE0+G);let se=r.get(le);if(le.version!==se.__version||J===!0){if(i.activeTexture(e.TEXTURE0+G),!(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)){let re=ze.getPrimaries(ze.workingColorSpace),Ie=x.colorSpace===Ii?null:ze.getPrimaries(x.colorSpace),Pe=x.colorSpace===Ii||re===Ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}i.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let U=E(x.image,!1,a.maxTextureSize);U=Le(x,U);let Q=n.convert(x.format,x.colorSpace),me=n.convert(x.type),L=C(x.internalFormat,Q,me,x.normalized,x.colorSpace,x.isVideoTexture);ut(ie,x);let j,te=x.mipmaps,ae=x.isVideoTexture!==!0,de=se.__version===void 0||J===!0,ce=le.dataReady,be=M(x,U);if(x.isDepthTexture)L=v(x.format===Li,x.type),de&&(ae?i.texStorage2D(e.TEXTURE_2D,1,L,U.width,U.height):i.texImage2D(e.TEXTURE_2D,0,L,U.width,U.height,0,Q,me,null));else if(x.isDataTexture)if(te.length>0){ae&&de&&i.texStorage2D(e.TEXTURE_2D,be,L,te[0].width,te[0].height);for(let re=0,Ie=te.length;re<Ie;re++)j=te[re],ae?ce&&i.texSubImage2D(e.TEXTURE_2D,re,0,0,j.width,j.height,Q,me,j.data):i.texImage2D(e.TEXTURE_2D,re,L,j.width,j.height,0,Q,me,j.data);x.generateMipmaps=!1}else ae?(de&&i.texStorage2D(e.TEXTURE_2D,be,L,U.width,U.height),ce&&ct(x,U,Q,me)):i.texImage2D(e.TEXTURE_2D,0,L,U.width,U.height,0,Q,me,U.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&de&&i.texStorage3D(e.TEXTURE_2D_ARRAY,be,L,te[0].width,te[0].height,U.depth);for(let re=0,Ie=te.length;re<Ie;re++)if(j=te[re],x.format!==li)if(Q!==null)if(ae){if(ce)if(x.layerUpdates.size>0){let Pe=ru(j.width,j.height,x.format,x.type);for(let Ge of x.layerUpdates){let _e=j.data.subarray(Ge*Pe/j.data.BYTES_PER_ELEMENT,(Ge+1)*Pe/j.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,Ge,j.width,j.height,1,Q,_e)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,j.width,j.height,U.depth,Q,j.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,re,L,j.width,j.height,U.depth,0,j.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ce&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,j.width,j.height,U.depth,Q,me,j.data):i.texImage3D(e.TEXTURE_2D_ARRAY,re,L,j.width,j.height,U.depth,0,Q,me,j.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&de&&i.texStorage2D(e.TEXTURE_2D,be,L,te[0].width,te[0].height);for(let re=0,Ie=te.length;re<Ie;re++)j=te[re],x.format!==li?Q!==null?ae?ce&&i.compressedTexSubImage2D(e.TEXTURE_2D,re,0,0,j.width,j.height,Q,j.data):i.compressedTexImage2D(e.TEXTURE_2D,re,L,j.width,j.height,0,j.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ce&&i.texSubImage2D(e.TEXTURE_2D,re,0,0,j.width,j.height,Q,me,j.data):i.texImage2D(e.TEXTURE_2D,re,L,j.width,j.height,0,Q,me,j.data)}else if(x.isDataArrayTexture)if(ae){if(de&&i.texStorage3D(e.TEXTURE_2D_ARRAY,be,L,U.width,U.height,U.depth),ce)if(x.layerUpdates.size>0){let re=ru(U.width,U.height,x.format,x.type);for(let Ie of x.layerUpdates){let Pe=U.data.subarray(Ie*re/U.data.BYTES_PER_ELEMENT,(Ie+1)*re/U.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ie,U.width,U.height,1,Q,me,Pe)}x.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,Q,me,U.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,L,U.width,U.height,U.depth,0,Q,me,U.data);else if(x.isData3DTexture)ae?(de&&i.texStorage3D(e.TEXTURE_3D,be,L,U.width,U.height,U.depth),ce&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,Q,me,U.data)):i.texImage3D(e.TEXTURE_3D,0,L,U.width,U.height,U.depth,0,Q,me,U.data);else if(x.isFramebufferTexture){if(de)if(ae)i.texStorage2D(e.TEXTURE_2D,be,L,U.width,U.height);else{let re=U.width,Ie=U.height;for(let Pe=0;Pe<be;Pe++)i.texImage2D(e.TEXTURE_2D,Pe,L,re,Ie,0,Q,me,null),re>>=1,Ie>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){let re=e.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),U.parentNode!==re){re.appendChild(U),d.add(x),re.onpaint=Ie=>{let Pe=Ie.changedElements;for(let Ge of d)Pe.includes(Ge.image)&&(Ge.needsUpdate=!0)},re.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,U);else{let Ie=e.RGBA,Pe=e.RGBA,Ge=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ie,Pe,Ge,U)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(te.length>0){if(ae&&de){let re=Mt(te[0]);i.texStorage2D(e.TEXTURE_2D,be,L,re.width,re.height)}for(let re=0,Ie=te.length;re<Ie;re++)j=te[re],ae?ce&&i.texSubImage2D(e.TEXTURE_2D,re,0,0,Q,me,j):i.texImage2D(e.TEXTURE_2D,re,L,Q,me,j);x.generateMipmaps=!1}else if(ae){if(de){let re=Mt(U);i.texStorage2D(e.TEXTURE_2D,be,L,re.width,re.height)}ce&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Q,me,U)}else i.texImage2D(e.TEXTURE_2D,0,L,Q,me,U);b(x)&&x.mipmapsAutoUpdate===!0&&y(ie),se.__version=le.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Tt(T,x,G){if(x.image.length!==6)return;let ie=mt(T,x),J=x.source;i.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+G);let le=r.get(J);if(J.version!==le.__version||ie===!0){i.activeTexture(e.TEXTURE0+G);let se=ze.getPrimaries(ze.workingColorSpace),U=x.colorSpace===Ii?null:ze.getPrimaries(x.colorSpace),Q=x.colorSpace===Ii||se===U?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let me=x.isCompressedTexture||x.image[0].isCompressedTexture,L=x.image[0]&&x.image[0].isDataTexture,j=[];for(let _e=0;_e<6;_e++)!me&&!L?j[_e]=E(x.image[_e],!0,a.maxCubemapSize):j[_e]=L?x.image[_e].image:x.image[_e],j[_e]=Le(x,j[_e]);let te=j[0],ae=n.convert(x.format,x.colorSpace),de=n.convert(x.type),ce=C(x.internalFormat,ae,de,x.normalized,x.colorSpace),be=x.isVideoTexture!==!0,re=le.__version===void 0||ie===!0,Ie=J.dataReady,Pe=M(x,te);ut(e.TEXTURE_CUBE_MAP,x);let Ge;if(x.isDepthTexture){if(ce=v(x.format===Li,x.type),re)if(be)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,ce,te.width,te.height);else for(let _e=0;_e<6;_e++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,te.width,te.height,0,ae,de,null)}else if(me){be&&re&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,ce,te.width,te.height);for(let _e=0;_e<6;_e++){Ge=j[_e].mipmaps;for(let at=0;at<Ge.length;at++){let nt=Ge[at];x.format!==li?ae!==null?be?Ie&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,0,0,nt.width,nt.height,ae,nt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,ce,nt.width,nt.height,0,nt.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,0,0,nt.width,nt.height,ae,de,nt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,ce,nt.width,nt.height,0,ae,de,nt.data)}}}else{if(Ge=x.mipmaps,be&&re){Ge.length>0&&Pe++;let _e=Mt(j[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(L){be?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,j[_e].width,j[_e].height,ae,de,j[_e].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,j[_e].width,j[_e].height,0,ae,de,j[_e].data);for(let at=0;at<Ge.length;at++){let nt=Ge[at].image[_e].image;be?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,0,0,nt.width,nt.height,ae,de,nt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,ce,nt.width,nt.height,0,ae,de,nt.data)}}else{be?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ae,de,j[_e]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,ae,de,j[_e]);for(let at=0;at<Ge.length;at++){let nt=Ge[at];be?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,0,0,ae,de,nt.image[_e]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,ce,ae,de,nt.image[_e])}}}b(x)&&x.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),le.__version=J.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function st(T,x,G,ie,J,le){let se=n.convert(G.format,G.colorSpace),U=n.convert(G.type),Q=C(G.internalFormat,se,U,G.normalized,G.colorSpace),me=r.get(x),L=r.get(G);if(L.__renderTarget=x,!me.__hasExternalTextures){let j=Math.max(1,x.width>>le),te=Math.max(1,x.height>>le);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?i.texImage3D(J,le,Q,j,te,x.depth,0,se,U,null):i.texImage2D(J,le,Q,j,te,0,se,U,null)}i.bindFramebuffer(e.FRAMEBUFFER,T),Ke(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,J,L.__webglTexture,0,ue(x)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ie,J,L.__webglTexture,le),i.bindFramebuffer(e.FRAMEBUFFER,null)}function it(T,x,G){if(e.bindRenderbuffer(e.RENDERBUFFER,T),x.depthBuffer){let ie=x.depthTexture,J=ie&&ie.isDepthTexture?ie.type:null,le=v(x.stencilBuffer,J),se=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ke(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(x),le,x.width,x.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(x),le,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,le,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,T)}else{let ie=x.textures;for(let J=0;J<ie.length;J++){let le=ie[J],se=n.convert(le.format,le.colorSpace),U=n.convert(le.type),Q=C(le.internalFormat,se,U,le.normalized,le.colorSpace);Ke(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(x),Q,x.width,x.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(x),Q,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,Q,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function bt(T,x,G){let ie=x.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=r.get(x.depthTexture);J.__renderTarget=x;let le=ie?x.depthTexture.image[0]:x.depthTexture.image;(!J.__webglTexture||le.width!==x.width||le.height!==x.height)&&(le.width=x.width,le.height=x.height,x.depthTexture.needsUpdate=!0),ie?oe(x.depthTexture,0):ge(x.depthTexture,0);let se=J.__webglTexture,U=ue(x),Q=ie?e.TEXTURE_CUBE_MAP_POSITIVE_X+G:e.TEXTURE_2D,me=x.depthTexture.format===Li?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===Pi)Ke(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,me,Q,se,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,me,Q,se,0);else if(x.depthTexture.format===Li)Ke(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,me,Q,se,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,me,Q,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(T){let x=r.get(T),G=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let ie=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ie){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ie.removeEventListener("dispose",J)};ie.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=ie}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let ie=0;ie<6;ie++)bt(x.__webglFramebuffer[ie],T,ie);else T.texture.mipmaps.length>0?bt(x.__webglFramebuffer[0],T,0):bt(x.__webglFramebuffer,T,0);else if(G){x.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[ie]),x.__webglDepthbuffer[ie]===void 0)x.__webglDepthbuffer[ie]=e.createRenderbuffer(),it(x.__webglDepthbuffer[ie],T,!1);else{let J=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=x.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,le)}}else if(T.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),it(x.__webglDepthbuffer,T,!1);else{let ie=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,J)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Bt(T,x,G){let ie=r.get(T);x!==void 0&&st(ie.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&rt(T)}function F(T){let x=T.texture,G=r.get(T),ie=r.get(x);T.addEventListener("dispose",z),w(T);let J=T.textures,le=T.isWebGLCubeRenderTarget===!0,se=J.length>1;if(se||(ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture()),ie.__version=x.version,s.memory.textures++),le){G.__webglFramebuffer=[];for(let U=0;U<6;U++)if(x.mipmaps.length>0){G.__webglFramebuffer[U]=[];for(let Q=0;Q<x.mipmaps.length;Q++)G.__webglFramebuffer[U][Q]=e.createFramebuffer()}else G.__webglFramebuffer[U]=e.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let U=0;U<x.mipmaps.length;U++)G.__webglFramebuffer[U]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(se)for(let U=0,Q=J.length;U<Q;U++){let me=r.get(J[U]);me.__webglTexture===void 0&&(me.__webglTexture=e.createTexture(),s.memory.textures++)}if(T.samples>0&&Ke(T)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let U=0;U<J.length;U++){let Q=J[U];G.__webglColorRenderbuffer[U]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[U]);let me=n.convert(Q.format,Q.colorSpace),L=n.convert(Q.type),j=C(Q.internalFormat,me,L,Q.normalized,Q.colorSpace,T.isXRRenderTarget===!0),te=ue(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,te,j,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.RENDERBUFFER,G.__webglColorRenderbuffer[U])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),it(G.__webglDepthRenderbuffer,T,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){i.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),ut(e.TEXTURE_CUBE_MAP,x);for(let U=0;U<6;U++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)st(G.__webglFramebuffer[U][Q],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,Q);else st(G.__webglFramebuffer[U],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);b(x)?y(e.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),i.unbindTexture()}else if(se){for(let U=0,Q=J.length;U<Q;U++){let me=J[U],L=r.get(me),j=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(j=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(j,L.__webglTexture),ut(j,me),st(G.__webglFramebuffer,T,me,e.COLOR_ATTACHMENT0+U,j,0),b(me)&&y(j)}i.unbindTexture()}else{let U=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(U=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(U,ie.__webglTexture),ut(U,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)st(G.__webglFramebuffer[Q],T,x,e.COLOR_ATTACHMENT0,U,Q);else st(G.__webglFramebuffer,T,x,e.COLOR_ATTACHMENT0,U,0);b(x)?y(U):x.mipmaps.length>0&&e.texParameteri(U,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),i.unbindTexture()}T.depthBuffer&&rt(T)}function kt(T){let x=T.textures;for(let G=0,ie=x.length;G<ie;G++){let J=x[G];if(b(J)&&J.mipmapsAutoUpdate===!0){let le=A(T),se=r.get(J).__webglTexture;i.bindTexture(le,se),y(le),i.unbindTexture()}}}let Xe=[];function ot(T){if(T.samples>0){if(Ke(T)===!1){let x=T.textures,G=T.width,ie=T.height,J=e.COLOR_BUFFER_BIT,le=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=r.get(T),U=x.length>1;if(U)for(let Q=0;Q<x.length;Q++)i.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let Q=0;Q<x.length;Q++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),U){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,se.__webglColorRenderbuffer[Q]);let me=r.get(x[Q]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,me,0)}e.blitFramebuffer(0,0,G,ie,0,0,G,ie,J,e.NEAREST),l===!0&&(Xe.length=0,Xe.push(e.COLOR_ATTACHMENT0+Q),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Xe.push(le),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Xe))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),U)for(let Q=0;Q<x.length;Q++){i.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,se.__webglColorRenderbuffer[Q]);let me=r.get(x[Q]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.TEXTURE_2D,me,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function ue(T){return Math.min(a.maxSamples,T.samples)}function Ke(T){let x=r.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function we(T){let x=s.render.frame;c.get(T)!==x&&(c.set(T,x),T.update())}function Le(T,x){let G=T.colorSpace,ie=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==La&&G!==Ii&&(ze.getTransfer(G)===Ye?(ie!==li||J!==Xt)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",G)),x}function Mt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=Y,this.resetTextureUnits=q,this.getTextureUnits=$,this.setTextureUnits=xe,this.setTexture2D=ge,this.setTexture2DArray=Ee,this.setTexture3D=Me,this.setTextureCube=oe,this.rebindTextures=Bt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Ke,this.dispose=P}function yv(e,t){function i(r,a=Ii){let n,s=ze.getTransfer(a);if(r===Xt)return e.UNSIGNED_BYTE;if(r===On)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Fn)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Uo)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Do)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===No)return e.BYTE;if(r===Io)return e.SHORT;if(r===jr)return e.UNSIGNED_SHORT;if(r===Dn)return e.INT;if(r===$t)return e.UNSIGNED_INT;if(r===Qt)return e.FLOAT;if(r===oi)return e.HALF_FLOAT;if(r===Oo)return e.ALPHA;if(r===Fo)return e.RGB;if(r===li)return e.RGBA;if(r===Pi)return e.DEPTH_COMPONENT;if(r===Li)return e.DEPTH_STENCIL;if(r===Bn)return e.RED;if(r===zn)return e.RED_INTEGER;if(r===Ni)return e.RG;if(r===Hn)return e.RG_INTEGER;if(r===Gn)return e.RGBA_INTEGER;if(r===Ta||r===ba||r===Aa||r===wa)if(s===Ye)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Ta)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ba)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Aa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===wa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Ta)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ba)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Aa)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===wa)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===kn||r===Vn||r===Wn||r===Xn)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===kn)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Vn)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Wn)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Xn)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jn||r===qn||r===Yn||r===Kn||r===Jn||r===Ra||r===Zn)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===jn||r===qn)return s===Ye?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Yn)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Kn)return n.COMPRESSED_R11_EAC;if(r===Jn)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Ra)return n.COMPRESSED_RG11_EAC;if(r===Zn)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===$n||r===Qn||r===es||r===ts||r===is||r===rs||r===as||r===ns||r===ss||r===os||r===ls||r===us||r===cs||r===hs)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===$n)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Qn)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===es)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ts)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===is)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===rs)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===as)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ns)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ss)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===os)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ls)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===us)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===cs)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===hs)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ds||r===ps||r===fs)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===ds)return s===Ye?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ps)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===fs)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ms||r===gs||r===Ca||r===vs)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===ms)return n.COMPRESSED_RED_RGTC1_EXT;if(r===gs)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ca)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===vs)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===hr?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`,bv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ol(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Nt({vertexShader:Ev,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new er(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Av=class extends qi{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,u=null,c=null,d=null,h=null,f=null,m=typeof XRWebGLBinding<"u",_=new bv,g={},p=t.getContextAttributes(),E=null,b=null,y=[],A=[],C=new Re,v=null,M=null,w=new Kt;w.viewport=new pt;let B=new Kt;B.viewport=new pt;let I=[w,B],z=new Rd,K=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=y[Y];return ee===void 0&&(ee=new Cs,y[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=y[Y];return ee===void 0&&(ee=new Cs,y[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=y[Y];return ee===void 0&&(ee=new Cs,y[Y]=ee),ee.getHandSpace()};function P(Y){let ee=A.indexOf(Y.inputSource);if(ee===-1)return;let ge=y[ee];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,l||n),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",O);for(let Y=0;Y<y.length;Y++){let ee=A[Y];ee!==null&&(A[Y]=null,y[Y].disconnect(ee))}K=null,R=null,_.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(E),h=null,d=null,c=null,r=null,b=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(C.width,C.height,!1),M!==null){let Y=M.camera;Y.fov=M.fov,Y.zoom=M.zoom,Y.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){s=Y,i.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return c===null&&m&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",W),r.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(C),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ge=null,Ee=null;p.depth&&(Ee=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=p.stencil?Li:Pi,ge=p.stencil?hr:$t);let Me={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(Me),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Dt(d.textureWidth,d.textureHeight,{format:li,type:Xt,depthTexture:new Qi(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new Dt(h.framebufferWidth,h.framebufferHeight,{format:li,type:Xt,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),xe.setContext(r),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(Y){for(let ee=0;ee<Y.removed.length;ee++){let ge=Y.removed[ee],Ee=A.indexOf(ge);Ee>=0&&(A[Ee]=null,y[Ee].disconnect(ge))}for(let ee=0;ee<Y.added.length;ee++){let ge=Y.added[ee],Ee=A.indexOf(ge);if(Ee===-1){for(let oe=0;oe<y.length;oe++)if(oe>=A.length){A.push(ge),Ee=oe;break}else if(A[oe]===null){A[oe]=ge,Ee=oe;break}if(Ee===-1)break}let Me=y[Ee];Me&&Me.connect(ge)}}function Z(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ee=Y.near,ge=Y.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),z.near=B.near=w.near=ee,z.far=B.far=w.far=ge,(K!==z.near||R!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),K=z.near,R=z.far),z.layers.mask=Y.layers.mask|6,w.layers.mask=z.layers.mask&-5,B.layers.mask=z.layers.mask&-3;let Ee=Y.parent,Me=z.cameras;Z(z,Ee);for(let oe=0;oe<Me.length;oe++)Z(Me[oe],Ee);z.projectionMatrix.copy(w.projectionMatrix),z.projectionMatrixInverse.copy(w.projectionMatrixInverse),M===null&&Y.isPerspectiveCamera&&(M={camera:Y,fov:Y.fov,zoom:Y.zoom}),V(Y,z,Ee)};function V(Y,ee,ge){ge===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Yr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&h===null))return o},this.setFoveation=function(Y){o=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(z)},this.getCameraTexture=function(Y){return g[Y]};let q=null;function $(Y,ee){if(u=ee.getViewerPose(l||n),f=ee,u!==null){let ge=u.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let Ee=!1;ge.length!==z.cameras.length&&(z.cameras.length=0,Ee=!0);for(let oe=0;oe<ge.length;oe++){let De=ge[oe],He=null;if(h!==null)He=h.getViewport(De);else{let ut=c.getViewSubImage(d,De);He=ut.viewport,oe===0&&(e.setRenderTargetTextures(b,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(b))}let Te=I[oe];Te===void 0&&(Te=new Kt,Te.layers.enable(oe),Te.viewport=new pt,I[oe]=Te),Te.matrix.fromArray(De.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(De.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(He.x,He.y,He.width,He.height),oe===0&&(z.matrix.copy(Te.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ee===!0&&z.cameras.push(Te)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){c=i.getBinding();let oe=c.getDepthInformation(ge[0]);oe&&oe.isValid&&oe.texture&&_.init(oe,r.renderState)}if(Me&&Me.includes("camera-access")&&m){e.state.unbindTexture(),c=i.getBinding();for(let oe=0;oe<ge.length;oe++){let De=ge[oe].camera;if(De){let He=g[De];He||(He=new Ol,g[De]=He);let Te=c.getCameraImage(De);He.sourceTexture=Te}}}}for(let ge=0;ge<y.length;ge++){let Ee=A[ge],Me=y[ge];Ee!==null&&Me!==void 0&&Me.update(Ee,ee,l||n)}q&&q(Y,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),f=null}let xe=new au;xe.setAnimationLoop($),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},wv=new Ze,Ou=new Ue;Ou.set(-1,0,0,0,1,0,0,0,1);function Rv(e,t){function i(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function r(g,p){p.color.getRGB(g.fogColor.value,ql(e)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function a(g,p,E,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?n(g,p):p.isMeshLambertMaterial?(n(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(n(g,p),d(g,p)):p.isMeshPhongMaterial?(n(g,p),c(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(n(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(n(g,p),m(g,p)):p.isMeshDepthMaterial?n(g,p):p.isMeshDistanceMaterial?(n(g,p),_(g,p)):p.isMeshNormalMaterial?n(g,p):p.isLineBasicMaterial?(s(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,E,b):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,i(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,i(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,i(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Gt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,i(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Gt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,i(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,i(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=t.get(p),b=E.envMap,y=E.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(wv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ou),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,i(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,g.aoMapTransform))}function s(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,i(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=b*.5,p.map&&(g.map.value=p.map,i(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,i(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,i(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,i(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,E){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,i(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Cv(e,t,i,r){let a={},n={};function s(E,b){let y=b.program;r.uniformBlockBinding(E,y,a[E.id])}function o(E,b){let y=a[E.id];y===void 0&&(m(E),y=l(E),a[E.id]=y,E.addEventListener("dispose",g));let A=b.program;r.updateUBOMapping(E,A);let C=t.render.frame;n[E.id]!==C&&(u(E),n[E.id]=C)}function l(E){let b=e.createBuffer(),y=E.__size,A=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,y,A),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function u(E){let b=a[E.id],y=E.uniforms,A=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let C=0,v=y.length;C<v;C++){let M=y[C];if(Array.isArray(M))for(let w=0,B=M.length;w<B;w++)c(M[w],C,w,A);else c(M,C,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(E,b,y,A){if(h(E,b,y,A)===!0){let C=E.__offset,v=E.value;if(Array.isArray(v)){let M=0;for(let w=0;w<v.length;w++){let B=v[w],I=_(B,!0);d(B,E.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,C,E.__data)}}function d(E,b,y){typeof E=="number"||typeof E=="boolean"?b[y]=E:E.isMatrix3?(b[y]=E.elements[0],b[y+1]=E.elements[1],b[y+2]=E.elements[2],b[y+3]=0,b[y+4]=E.elements[3],b[y+5]=E.elements[4],b[y+6]=E.elements[5],b[y+7]=0,b[y+8]=E.elements[6],b[y+9]=E.elements[7],b[y+10]=E.elements[8],b[y+11]=0):ArrayBuffer.isView(E)?b.set(E.subarray(0,b.length-y),y):E.toArray(b,y)}function h(E,b,y,A){let C=E.value,v=b+"_"+y;if(Array.isArray(C)){A[v]===void 0&&(A[v]=[]);let M=A[v],w=!1;for(let B=0;B<C.length;B++)f(C[B],M,B)===!0&&(w=!0);return w}return f(C,A,v)}function f(E,b,y){if(b[y]===void 0)return typeof E=="number"||typeof E=="boolean"?b[y]=E:ArrayBuffer.isView(E)?b[y]=E.slice():b[y]=E.clone(),!0;{let A=b[y];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return b[y]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(A.equals(E)===!1)return A.copy(E),!0}}return!1}function m(E){let b=E.uniforms,y=0,A=16;for(let v=0,M=b.length;v<M;v++){let w=Array.isArray(b[v])?b[v]:[b[v]];for(let B=0,I=w.length;B<I;B++){let z=w[B],K=Array.isArray(z.value)?z.value:[z.value],R=Array.isArray(b[v])||Array.isArray(z.value),P=y;for(let O=0,Z=K.length;O<Z;O++){let V=K[O],q=_(V,R),$=y%A,xe=$%q.boundary,Y=$+xe;y+=xe,Y!==0&&A-Y<q.storage&&(y+=A-Y),O===0&&(P=y),y+=q.storage}let W=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new W((y-P)/Float32Array.BYTES_PER_ELEMENT),z.__offset=P}}let C=y%A;return C>0&&(y+=A-C),E.__size=y,E.__cache={},this}function _(E,b){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=16,y.storage=48):E.isMatrix4?(y.boundary=16,y.storage=64):E.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(y.boundary=16,y.storage=E.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",E),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(E){let b=E.target;b.removeEventListener("dispose",g),e.deleteBuffer(a[b.id]),delete a[b.id],delete n[b.id]}function p(){for(let E in a)e.deleteBuffer(a[E]);a={},n={}}return{bind:s,update:o,dispose:p}}var Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Lv(){return pi===null&&(pi=new Al(Pv,16,16,Ni,oi),pi.name="DFG_LUT",pi.minFilter=Ut,pi.magFilter=Ut,pi.wrapS=_i,pi.wrapT=_i,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Nv=class{constructor(e={}){let{canvas:t=rh(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Xt}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=n;let m=h,_=new Set([Gn,Hn,zn]),g=new Set([Xt,$t,jr,hr,On,Fn]),p=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},y=null,A=null,C=[],v=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,B=!1,I=null,z=null,K=null,R=null;this._outputColorSpace=jt;let P=0,W=0,O=null,Z=-1,V=null,q=new pt,$=new pt,xe=null,Y=new je(0),ee=0,ge=t.width,Ee=t.height,Me=1,oe=null,De=null,He=new pt(0,0,ge,Ee),Te=new pt(0,0,ge,Ee),ut=!1,mt=new en,St=new Xh,ct=!1,Rt=!1,Tt=new Ze,st=new D,it=new pt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function Bt(){return O===null?Me:1}let F=i;function kt(S,N){return t.getContext(S,N)}let Xe,ot,ue,Ke,we,Le,Mt,T,x,G,ie,J,le,se,U,Q,me,L,j,te,ae,de,ce;try{let S={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),F===null){let N="webgl2";if(F=kt(N,S),F===null)throw kt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(S){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),Ne("WebGLRenderer: "+S.message),S}function be(){Xe=new Dm(F),Xe.init(),ae=new yv(F,Xe),ot=new Tm(F,Xe,e,ae),ue=new Sv(F,Xe),ot.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),z=F.createFramebuffer(),K=F.createFramebuffer(),R=F.createFramebuffer(),Ke=new Bm(F),we=new sv,Le=new Mv(F,Xe,ue,we,ot,ae,Ke),Mt=new Um(w),T=new zd(F),de=new ym(F,T),x=new Om(F,T,Ke,de),G=new Hm(F,x,T,de,Ke),L=new zm(F,ot,Le),U=new bm(we),ie=new nv(w,Mt,Xe,ot,de,U),J=new Rv(w,we),le=new lv,se=new fv(Xe),me=new Mm(w,Mt,ue,G,f,o),Q=new xv(w,G,ot),ce=new Cv(F,Ke,ot,ue),j=new Em(F,Xe,Ke),te=new Fm(F,Xe,Ke),Ke.programs=ie.programs,w.capabilities=ot,w.extensions=Xe,w.properties=we,w.renderLists=le,w.shadowMap=Q,w.state=ue,w.info=Ke}m!==Xt&&(M=new km(m,t.width,t.height,s,r,a));let re=new Av(w,F);this.xr=re,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=Xe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Xe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(S){S!==void 0&&(Me=S,this.setSize(ge,Ee,!1))},this.getSize=function(S){return S.set(ge,Ee)},this.setSize=function(S,N,X=!0){if(re.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=S,Ee=N,t.width=Math.floor(S*Me),t.height=Math.floor(N*Me),X===!0&&(t.style.width=S+"px",t.style.height=N+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(ge*Me,Ee*Me).floor()},this.setDrawingBufferSize=function(S,N,X){ge=S,Ee=N,Me=X,t.width=Math.floor(S*X),t.height=Math.floor(N*X),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(m===Xt){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(q)},this.getViewport=function(S){return S.copy(He)},this.setViewport=function(S,N,X,k){S.isVector4?He.set(S.x,S.y,S.z,S.w):He.set(S,N,X,k),ue.viewport(q.copy(He).multiplyScalar(Bt()).round())},this.getScissor=function(S){return S.copy(Te)},this.setScissor=function(S,N,X,k){S.isVector4?Te.set(S.x,S.y,S.z,S.w):Te.set(S,N,X,k),ue.scissor($.copy(Te).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(S){ue.setScissorTest(ut=S)},this.setOpaqueSort=function(S){oe=S},this.setTransparentSort=function(S){De=S},this.getClearColor=function(S){return S.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,X=!0){let k=0;if(S){let H=!1;if(O!==null){let ne=O.texture.format;H=_.has(ne)}if(H){let ne=O.texture.type,pe=g.has(ne),he=me.getClearColor(),ve=me.getClearAlpha(),Ae=he.r,Be=he.g,Ve=he.b;pe?(p[0]=Ae,p[1]=Be,p[2]=Ve,p[3]=ve,F.clearBufferuiv(F.COLOR,0,p)):(E[0]=Ae,E[1]=Be,E[2]=Ve,E[3]=ve,F.clearBufferiv(F.COLOR,0,E))}else k|=F.COLOR_BUFFER_BIT}N&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),I=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),me.dispose(),le.dispose(),se.dispose(),Le.dispose(),we.dispose(),Mt.dispose(),G.dispose(),x.dispose(),de.dispose(),ce.dispose(),ie.dispose(),re.dispose(),re.removeEventListener("sessionstart",tc),re.removeEventListener("sessionend",ic),ar.stop()};function Ie(S){S.preventDefault(),Yo("WebGLRenderer: Context Lost."),B=!0}function Pe(){Yo("WebGLRenderer: Context Restored."),B=!1;let S=Ke.autoReset,N=Q.enabled,X=Q.autoUpdate,k=Q.needsUpdate,H=Q.type;be(),Ke.autoReset=S,Q.enabled=N,Q.autoUpdate=X,Q.needsUpdate=k,Q.type=H}function Ge(S){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function _e(S){let N=S.target;N.removeEventListener("dispose",_e),at(N)}function at(S){nt(S),we.remove(S)}function nt(S){let N=we.get(S).programs;N!==void 0&&(N.forEach(function(X){ie.releaseProgram(X)}),S.isShaderMaterial&&ie.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,X,k,H,ne){N===null&&(N=bt);let pe=H.isMesh&&H.matrixWorld.determinantAffine()<0,he=v0(S,N,X,k,H);ue.setMaterial(k,pe);let ve=X.index,Ae=1;if(k.wireframe===!0){if(ve=x.getWireframeAttribute(X),ve===void 0)return;Ae=2}let Be=X.drawRange,Ve=X.attributes.position,Se=Be.start*Ae,qe=(Be.start+Be.count)*Ae;ne!==null&&(Se=Math.max(Se,ne.start*Ae),qe=Math.min(qe,(ne.start+ne.count)*Ae)),ve!==null?(Se=Math.max(Se,0),qe=Math.min(qe,ve.count)):Ve!=null&&(Se=Math.max(Se,0),qe=Math.min(qe,Ve.count));let gt=qe-Se;if(gt<0||gt===1/0)return;de.setup(H,k,he,X,ve);let Je,$e=j;if(ve!==null&&(Je=T.get(ve),$e=te,$e.setIndex(Je)),H.isMesh)k.wireframe===!0?(ue.setLineWidth(k.wireframeLinewidth*Bt()),$e.setMode(F.LINES)):$e.setMode(F.TRIANGLES);else if(H.isLine){let ht=k.linewidth;ht===void 0&&(ht=1),ue.setLineWidth(ht*Bt()),H.isLineSegments?$e.setMode(F.LINES):H.isLineLoop?$e.setMode(F.LINE_LOOP):$e.setMode(F.LINE_STRIP)}else H.isPoints?$e.setMode(F.POINTS):H.isSprite&&$e.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))$e.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ht=H._multiDrawStarts,ye=H._multiDrawCounts,zt=H._multiDrawCount,nr=ve?T.get(ve).bytesPerElement:1,sr=we.get(k).currentProgram.getUniforms();for(let It=0;It<zt;It++)sr.setValue(F,"_gl_DrawID",It),$e.render(ht[It]/nr,ye[It])}else if(H.isInstancedMesh)$e.renderInstances(Se,gt,H.count);else if(X.isInstancedBufferGeometry){let ht=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ye=Math.min(X.instanceCount,ht);$e.renderInstances(Se,gt,ye)}else $e.render(Se,gt)};function ec(S,N,X,k){I!==null&&S.isNodeMaterial&&I.setObject(k,S),ct===!0&&U.setState(S,X,!1),S.transparent===!0&&S.side===Zt&&S.forceSinglePass===!1?(S.side=Gt,S.needsUpdate=!0,Sa(S,N,k),S.side=ji,S.needsUpdate=!0,Sa(S,N,k),S.side=Zt):Sa(S,N,k)}this.compile=function(S,N,X=null){X===null&&(X=S),I!==null&&I.renderStart(S,N,X),A=se.get(X),A.init(N),v.push(A),X.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),S!==X&&S.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),Rt=this.localClippingEnabled,ct=U.init(this.clippingPlanes,Rt),ct===!0&&U.setGlobalState(this.clippingPlanes,N),I!==null&&Q.render(A.state.shadowsArray,X,N);let k=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ne=H.material;if(ne)if(Array.isArray(ne))for(let pe=0;pe<ne.length;pe++){let he=ne[pe];ec(he,X,N,H),k.add(he)}else ec(ne,X,N,H),k.add(ne)}),A=v.pop(),I!==null&&I.renderEnd(),k},this.compileAsync=function(S,N,X=null){let k=this.compile(S,N,X);return new Promise(H=>{function ne(){if(k.forEach(function(pe){let he=we.get(pe).currentProgram;(he===void 0||he.isReady())&&k.delete(pe)}),k.size===0){H(S);return}setTimeout(ne,10)}Xe.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let go=null;function m0(S){go&&go(S)}function tc(){ar.stop()}function ic(){ar.start()}let ar=new au;ar.setAnimationLoop(m0),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(S){go=S,re.setAnimationLoop(S),S===null?ar.stop():ar.start()},re.addEventListener("sessionstart",tc),re.addEventListener("sessionend",ic),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;I!==null&&I.renderStart(S,N);let X=re.enabled===!0&&re.isPresenting===!0,k=M!==null&&(O===null||X)&&M.begin(w,O);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(N),N=re.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,N,O),A=se.get(S,v.length),A.init(N),A.state.textureUnits=Le.getTextureUnits(),v.push(A),Tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?St.setFromArrayCamera(N):mt.setFromProjectionMatrix(Tt,ei,N.reversedDepth),Rt=this.localClippingEnabled,ct=U.init(this.clippingPlanes,Rt),y=le.get(S,C.length),y.init(),C.push(y),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let ne=w.xr.getDepthSensingMesh();ne!==null&&vo(ne,N,-1/0,w.sortObjects)}vo(S,N,0,w.sortObjects),y.finish(),I!==null&&I.updateLights(A.state.lightsArray),w.sortObjects===!0&&y.sort(oe,De),rt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,rt&&me.addToRenderList(y,S),this.info.autoReset===!0&&this.info.reset(),ct===!0&&U.beginShadows();let H=A.state.shadowsArray;if(Q.render(H,S,N),ct===!0&&U.endShadows(),(k&&M.hasRenderPass())===!1){let ne=y.opaque,pe=y.transmissive;if(A.setupLights(),N.isArrayCamera){let he=N.cameras;if(pe.length>0)for(let ve=0,Ae=he.length;ve<Ae;ve++){let Be=he[ve];ac(ne,pe,S,Be)}rt&&me.render(S);for(let ve=0,Ae=he.length;ve<Ae;ve++){let Be=he[ve];rc(y,S,Be,Be.viewport)}}else pe.length>0&&ac(ne,pe,S,N),rt&&me.render(S),rc(y,S,N)}O!==null&&W===0&&(Le.updateMultisampleRenderTarget(O),Le.updateRenderTargetMipmap(O)),k&&M.end(w),S.isScene===!0&&S.onAfterRender(w,S,N),de.resetDefaultState(),Z=-1,V=null,v.pop(),v.length>0?(A=v[v.length-1],Le.setTextureUnits(A.state.textureUnits),ct===!0&&U.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,C.pop(),C.length>0?y=C[C.length-1]:y=null,I!==null&&I.renderEnd()};function vo(S,N,X,k){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let ne=N.isArrayCamera?St:mt;if(!S.frustumCulled||S.intersectsFrustum(ne)){k&&it.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Tt);let pe=G.update(S),he=S.material;he.visible&&y.push(S,pe,he,X,it.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let ne=N.isArrayCamera?St:mt;if(!S.frustumCulled||S.intersectsFrustum(ne)){let pe=G.update(S),he=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),it.copy(S.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),it.copy(pe.boundingSphere.center)),it.applyMatrix4(S.matrixWorld).applyMatrix4(Tt)),Array.isArray(he)){let ve=pe.groups;for(let Ae=0,Be=ve.length;Ae<Be;Ae++){let Ve=ve[Ae],Se=he[Ve.materialIndex];Se&&Se.visible&&y.push(S,pe,Se,X,it.z,Ve,N)}}else he.visible&&y.push(S,pe,he,X,it.z,null,N)}}}let H=S.children;for(let ne=0,pe=H.length;ne<pe;ne++)vo(H[ne],N,X,k)}function rc(S,N,X,k){let{opaque:H,transmissive:ne,transparent:pe}=S;A.setupLightsView(X),ct===!0&&U.setGlobalState(w.clippingPlanes,X),k&&ue.viewport(q.copy(k)),H.length>0&&_n(H,N,X),ne.length>0&&_n(ne,N,X),pe.length>0&&_n(pe,N,X),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ac(S,N,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){let Ve=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new Dt(1,1,{generateMipmaps:!0,type:Ve?oi:Xt,minFilter:si,samples:Math.max(4,ot.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let H=A.state.transmissionRenderTarget[k.id],ne=k.viewport||q;H.setSize(ne.z*w.transmissionResolutionScale,ne.w*w.transmissionResolutionScale);let pe=w.getRenderTarget(),he=w.getActiveCubeFace(),ve=w.getActiveMipmapLevel();w.setRenderTarget(H),w.getClearColor(Y),ee=w.getClearAlpha(),ee<1&&w.setClearColor(16777215,.5),w.clear(),rt&&me.render(X);let Ae=w.toneMapping;w.toneMapping=vi;let Be=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),ct===!0&&U.setGlobalState(w.clippingPlanes,k),_n(S,X,k),Le.updateMultisampleRenderTarget(H),Le.updateRenderTargetMipmap(H),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Se=0,qe=N.length;Se<qe;Se++){let gt=N[Se],{object:Je,geometry:$e,material:ht,group:ye}=gt;if(ht.side===Zt&&Je.layers.test(k.layers)){let zt=ht.side;ht.side=Gt,ht.needsUpdate=!0,nc(Je,X,k,$e,ht,ye),ht.side=zt,ht.needsUpdate=!0,Ve=!0}}Ve===!0&&(Le.updateMultisampleRenderTarget(H),Le.updateRenderTargetMipmap(H))}w.setRenderTarget(pe,he,ve),w.setClearColor(Y,ee),Be!==void 0&&(k.viewport=Be),w.toneMapping=Ae}function _n(S,N,X){let k=N.isScene===!0?N.overrideMaterial:null;for(let H=0,ne=S.length;H<ne;H++){let pe=S[H],{object:he,geometry:ve,group:Ae}=pe,Be=pe.material;Be.allowOverride===!0&&k!==null&&(Be=k),he.layers.test(X.layers)&&nc(he,N,X,ve,Be,Ae)}}function nc(S,N,X,k,H,ne){I!==null&&H.isNodeMaterial&&I.setObject(S,H),S.onBeforeRender(w,N,X,k,H,ne),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(w,N,X,k,S,ne),H.transparent===!0&&H.side===Zt&&H.forceSinglePass===!1?(H.side=Gt,H.needsUpdate=!0,w.renderBufferDirect(X,N,k,H,S,ne),H.side=ji,H.needsUpdate=!0,w.renderBufferDirect(X,N,k,H,S,ne),H.side=Zt):w.renderBufferDirect(X,N,k,H,S,ne),S.onAfterRender(w,N,X,k,H,ne)}function sc(S){let N=0;for(let X of S)X.texture!==null&&N++;return N}function Sa(S,N,X){N.isScene!==!0&&(N=bt);let k=we.get(S),H=A.state.lights,ne=A.state.shadowsArray,pe=H.state.version,he=ie.getParameters(S,H.state,ne,N,X,A.state.lightProbeGridArray),ve=ie.getProgramCacheKey(he),Ae=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Be=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=Mt.get(S.envMap||k.environment,Be),k.envMapRotation=k.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ae===void 0&&(S.addEventListener("dispose",_e),Ae=new Map,k.programs=Ae,k.programVariants=new Map);let Ve=Ae.get(ve);if(Ve!==void 0){if(k.currentProgram===Ve&&k.lightsStateVersion===pe)return lc(S,he),Ve}else he.uniforms=ie.getUniforms(S),I!==null&&S.isNodeMaterial&&I.build(S,X,he),S.onBeforeCompile(he,w),Ve=ie.acquireProgram(he,ve),Ae.set(ve,Ve),k.uniforms=he.uniforms;let Se=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Se.clippingPlanes=U.uniform),lc(S,he),k.needsLights=x0(S),k.lightsStateVersion=pe,k.needsLights&&(Se.ambientLightColor.value=H.state.ambient,Se.lightProbe.value=H.state.probe,Se.sunLights.value=H.state.sun,Se.sunLightShadows.value=H.state.sunShadow,Se.directionalLights.value=H.state.directional,Se.directionalLightShadows.value=H.state.directionalShadow,Se.spotLights.value=H.state.spot,Se.spotLightShadows.value=H.state.spotShadow,Se.rectAreaLights.value=H.state.rectArea,Se.ltc_1.value=H.state.rectAreaLTC1,Se.ltc_2.value=H.state.rectAreaLTC2,Se.pointLights.value=H.state.point,Se.pointLightShadows.value=H.state.pointShadow,Se.hemisphereLights.value=H.state.hemi,Se.sunShadowMatrix.value=H.state.sunShadowMatrix,Se.sunShadowCascade.value=H.state.sunShadowCascade,Se.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Se.spotLightMatrix.value=H.state.spotLightMatrix,Se.spotLightMap.value=H.state.spotLightMap,Se.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=sc(A.state.lightProbeGridArray),k.currentProgram=Ve,k.uniformsList=null,Ve}function g0(S,N,X,k,H){let ne=we.get(S),pe=ne.currentProgram.id+","+k+","+H,he=ne.programVariants.get(pe);return he===void 0?(he=Sa(S,N,X),ne.programVariants.set(pe,he)):(ne.currentProgram=he,ne.uniformsList=null,ne.outputColorSpace=k,ne.toneMapping=H),he}function oc(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=cn.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function lc(S,N){let X=we.get(S);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function v0(S,N,X,k,H){N.isScene!==!0&&(N=bt),Le.resetTextureUnits();let ne=N.fog,pe=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,he=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ze.workingColorSpace,ve=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ae=Mt.get(k.envMap||pe,ve),Be=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ve=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Se=!!X.morphAttributes.position,qe=!!X.morphAttributes.normal,gt=!!X.morphAttributes.color,Je=vi;k.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Je=w.toneMapping);let $e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ht=$e!==void 0?$e.length:0,ye=we.get(k),zt=A.state.lights;if(ct===!0&&(Rt===!0||S!==V)){let tt=S===V&&k.id===Z;U.setState(k,S,tt)}let nr=!1,sr=!1;k.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==zt.state.version||H.isBatchedMesh&&ye.batching===!1||!H.isBatchedMesh&&ye.batching===!0||H.isBatchedMesh&&ye.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&ye.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&ye.instancing===!1||!H.isInstancedMesh&&ye.instancing===!0||H.isSkinnedMesh&&ye.skinning===!1||!H.isSkinnedMesh&&ye.skinning===!0||H.isInstancedMesh&&ye.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ye.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ye.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ye.instancingMorph===!1&&H.morphTexture!==null||ye.envMap!==Ae||k.fog===!0&&ye.fog!==ne||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==U.numPlanes||ye.numIntersection!==U.numIntersection)||ye.vertexAlphas!==Be||ye.vertexTangents!==Ve||ye.morphTargets!==Se||ye.morphNormals!==qe||ye.morphColors!==gt||ye.morphTargetsCount!==ht||ye.numLightProbeGrids!==sc(A.state.lightProbeGridArray)?nr=!0:(ye.outputColorSpace!==he||ye.toneMapping!==Je)&&(sr=!0):(nr=!0,ye.__version=k.version);let It=ye.currentProgram;(nr===!0||sr===!0)&&(It=sr===!0?g0(k,N,H,he,Je):Sa(k,N,H),I&&k.isNodeMaterial&&I.onUpdateProgram(k,It,ye));let xn=!1,Xi=!1,or=!1,We=It.getUniforms(),Ct=ye.uniforms;if(ue.useProgram(It.program)&&(xn=!0,Xi=!0,or=!0),k.id!==Z&&(Z=k.id,Xi=!0),xn||V!==S){ue.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),We.setValue(F,"projectionMatrix",S.projectionMatrix),We.setValue(F,"viewMatrix",S.matrixWorldInverse);let tt=We.map.cameraPosition;tt!==void 0&&tt.setValue(F,st.setFromMatrixPosition(S.matrixWorld)),ot.logarithmicDepthBuffer&&We.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&We.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),V!==S&&(V=S,Xi=!0,or=!0)}if(ye.needsLights&&(zt.state.sunShadowMap.length>0&&We.setValue(F,"sunShadowMap",zt.state.sunShadowMap,Le),zt.state.directionalShadowMap.length>0&&We.setValue(F,"directionalShadowMap",zt.state.directionalShadowMap,Le),zt.state.spotShadowMap.length>0&&We.setValue(F,"spotShadowMap",zt.state.spotShadowMap,Le),zt.state.pointShadowMap.length>0&&We.setValue(F,"pointShadowMap",zt.state.pointShadowMap,Le)),H.isSkinnedMesh){We.setOptional(F,H,"bindMatrix"),We.setOptional(F,H,"bindMatrixInverse");let tt=H.skeleton;tt&&(tt.boneTexture===null&&tt.computeBoneTexture(),We.setValue(F,"boneTexture",tt.boneTexture,Le))}H.isBatchedMesh&&(We.setOptional(F,H,"batchingTexture"),We.setValue(F,"batchingTexture",H._matricesTexture,Le),We.setOptional(F,H,"batchingIdTexture"),We.setValue(F,"batchingIdTexture",H._indirectTexture,Le),We.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&We.setValue(F,"batchingColorTexture",H._colorsTexture,Le));let ni=X.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&L.update(H,X,It),(Xi||ye.receiveShadow!==H.receiveShadow)&&(ye.receiveShadow=H.receiveShadow,We.setValue(F,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Ct.envMapIntensity.value=N.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=Lv()),Xi){if(We.setValue(F,"toneMappingExposure",w.toneMappingExposure),ye.needsLights&&_0(Ct,or),ne&&k.fog===!0&&J.refreshFogUniforms(Ct,ne),J.refreshMaterialUniforms(Ct,k,Me,Ee,A.state.transmissionRenderTarget[S.id]),ye.needsLights&&ye.numLightProbeGrids>0){let tt=b,Ht=0;for(let Ci of A.state.lightProbeGridArray)Ci.texture!==null&&(tt.textures[Ht]=Ci.texture,tt.min[Ht]=Ci.boundingBox.min,tt.max[Ht]=Ci.boundingBox.max,tt.resolution[Ht]=Ci.resolution,Ht++);for(let Ci in tt)tt[Ci].length=Ht;Ct.probesSH.value=tt.textures,Ct.probesMin.value=tt.min,Ct.probesMax.value=tt.max,Ct.probesResolution.value=tt.resolution}cn.upload(F,oc(ye),Ct,Le)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(cn.upload(F,oc(ye),Ct,Le),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&We.setValue(F,"center",H.center),We.setValue(F,"modelViewMatrix",H.modelViewMatrix),We.setValue(F,"normalMatrix",H.normalMatrix),We.setValue(F,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let tt=k.uniformsGroups;for(let Ht=0,Ci=tt.length;Ht<Ci;Ht++){let cc=tt[Ht];ce.update(cc,It),ce.bind(cc,It)}}return It}function _0(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function x0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(S,N,X){let k=we.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),we.get(S.texture).__webglTexture=N,we.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let X=we.get(S);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,X=0){O=S,P=N,W=X;let k=null,H=!1,ne=!1;if(S){let pe=we.get(S);if(pe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(F.FRAMEBUFFER,pe.__webglFramebuffer),q.copy(S.viewport),$.copy(S.scissor),xe=S.scissorTest,ue.viewport(q),ue.scissor($),ue.setScissorTest(xe),Z=-1;return}else if(pe.__webglFramebuffer===void 0)Le.setupRenderTarget(S);else if(pe.__hasExternalTextures)Le.rebindTextures(S,we.get(S.texture).__webglTexture,we.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ae=S.depthTexture;if(pe.__boundDepthTexture!==Ae){if(Ae!==null&&we.has(Ae)&&(S.width!==Ae.image.width||S.height!==Ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(S)}}let he=S.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(ne=!0);let ve=we.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ve[N])?k=ve[N][X]:k=ve[N],H=!0):S.samples>0&&Le.useMultisampledRTT(S)===!1?k=we.get(S).__webglMultisampledFramebuffer:Array.isArray(ve)?k=ve[X]:k=ve,q.copy(S.viewport),$.copy(S.scissor),xe=S.scissorTest}else q.copy(He).multiplyScalar(Me).floor(),$.copy(Te).multiplyScalar(Me).floor(),xe=ut;if(X!==0&&(k=z),ue.bindFramebuffer(F.FRAMEBUFFER,k)&&ue.drawBuffers(S,k),ue.viewport(q),ue.scissor($),ue.setScissorTest(xe),H){let pe=we.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,pe.__webglTexture,X)}else if(ne){let pe=N;for(let he=0;he<S.textures.length;he++){let ve=we.get(S.textures[he]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+he,ve.__webglTexture,X,pe)}}else if(S!==null&&X!==0){let pe=we.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pe.__webglTexture,X)}Z=-1};function uc(S){let N=we.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=ot.textureFormatReadable(S.format),N.__typeReadable=ot.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,X,k,H,ne,pe,he=0){if(!(S&&S.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe],Array.isArray(ve)&&(ve=ve[0])),ve){ue.bindFramebuffer(F.FRAMEBUFFER,ve);try{let Ae=S.textures[he],Be=Ae.format,Ve=Ae.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);let Se=uc(Ae);if(Se.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-k&&X>=0&&X<=S.height-H&&F.readPixels(N,X,k,H,ae.convert(Be),ae.convert(Ve),ne)}finally{let Ae=O!==null?we.get(O).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(S,N,X,k,H,ne,pe,he=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe],Array.isArray(ve)&&(ve=ve[0])),ve)if(N>=0&&N<=S.width-k&&X>=0&&X<=S.height-H){ue.bindFramebuffer(F.FRAMEBUFFER,ve);let Ae=S.textures[he],Be=Ae.format,Ve=Ae.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);let Se=uc(Ae);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,qe),F.bufferData(F.PIXEL_PACK_BUFFER,ne.byteLength,F.STREAM_READ),F.readPixels(N,X,k,H,ae.convert(Be),ae.convert(Ve),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let gt=O!==null?we.get(O).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,gt);let Je=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ah(F,Je,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,qe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ne),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(qe),F.deleteSync(Je),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,X=0){let k=Math.pow(2,-X),H=Math.floor(S.image.width*k),ne=Math.floor(S.image.height*k),pe=N!==null?N.x:0,he=N!==null?N.y:0;Le.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,pe,he,H,ne),ue.unbindTexture()},this.copyTextureToTexture=function(S,N,X=null,k=null,H=0,ne=0){let pe,he,ve,Ae,Be,Ve,Se,qe,gt,Je=S.isCompressedTexture?S.mipmaps[ne]:S.image;if(X!==null)pe=X.max.x-X.min.x,he=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,Ae=X.min.x,Be=X.min.y,Ve=X.isBox3?X.min.z:0;else{let We=Math.pow(2,-H);pe=Math.floor(Je.width*We),he=Math.floor(Je.height*We),S.isDataArrayTexture?ve=Je.depth:S.isData3DTexture?ve=Math.floor(Je.depth*We):ve=1,Ae=0,Be=0,Ve=0}k!==null?(Se=k.x,qe=k.y,gt=k.z):(Se=0,qe=0,gt=0);let $e=ae.convert(N.format),ht=ae.convert(N.type),ye;N.isData3DTexture?(Le.setTexture3D(N,0),ye=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Le.setTexture2DArray(N,0),ye=F.TEXTURE_2D_ARRAY):(Le.setTexture2D(N,0),ye=F.TEXTURE_2D),ue.activeTexture(F.TEXTURE0),ue.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ue.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ue.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let zt=ue.getParameter(F.UNPACK_ROW_LENGTH),nr=ue.getParameter(F.UNPACK_IMAGE_HEIGHT),sr=ue.getParameter(F.UNPACK_SKIP_PIXELS),It=ue.getParameter(F.UNPACK_SKIP_ROWS),xn=ue.getParameter(F.UNPACK_SKIP_IMAGES);ue.pixelStorei(F.UNPACK_ROW_LENGTH,Je.width),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Je.height),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,Ae),ue.pixelStorei(F.UNPACK_SKIP_ROWS,Be),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,Ve);let Xi=S.isDataArrayTexture||S.isData3DTexture,or=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let We=we.get(S),Ct=we.get(N),ni=we.get(We.__renderTarget),tt=we.get(Ct.__renderTarget);ue.bindFramebuffer(F.READ_FRAMEBUFFER,ni.__webglFramebuffer),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let Ht=0;Ht<ve;Ht++)Xi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.get(S).__webglTexture,H,Ve+Ht),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.get(N).__webglTexture,ne,gt+Ht)),F.blitFramebuffer(Ae,Be,Ae+pe,Be+he,Se,qe,Se+pe,qe+he,F.DEPTH_BUFFER_BIT,F.NEAREST);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||we.has(S)){let We=we.get(S),Ct=we.get(N);ue.bindFramebuffer(F.READ_FRAMEBUFFER,K),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,R);for(let ni=0;ni<ve;ni++)Xi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.__webglTexture,H,Ve+ni):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,We.__webglTexture,H),or?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.__webglTexture,ne,gt+ni):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ct.__webglTexture,ne),H!==0?F.blitFramebuffer(Ae,Be,Ae+pe,Be+he,Se,qe,Se+pe,qe+he,F.COLOR_BUFFER_BIT,F.NEAREST):or?F.copyTexSubImage3D(ye,ne,Se,qe,gt+ni,Ae,Be,pe,he):F.copyTexSubImage2D(ye,ne,Se,qe,Ae,Be,pe,he);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else or?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(ye,ne,Se,qe,gt,pe,he,ve,$e,ht,Je.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(ye,ne,Se,qe,gt,pe,he,ve,$e,Je.data):F.texSubImage3D(ye,ne,Se,qe,gt,pe,he,ve,$e,ht,Je):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ne,Se,qe,pe,he,$e,ht,Je.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ne,Se,qe,Je.width,Je.height,$e,Je.data):F.texSubImage2D(F.TEXTURE_2D,ne,Se,qe,pe,he,$e,ht,Je);ue.pixelStorei(F.UNPACK_ROW_LENGTH,zt),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,nr),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,sr),ue.pixelStorei(F.UNPACK_SKIP_ROWS,It),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,xn),ne===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(ye),ue.unbindTexture()},this.initRenderTarget=function(S){we.get(S).__webglFramebuffer===void 0&&Le.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Le.setTextureCube(S,0):S.isData3DTexture?Le.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Le.setTexture2DArray(S,0):Le.setTexture2D(S,0),ue.unbindTexture()},this.resetState=function(){P=0,W=0,O=null,ue.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=ze._getUnpackColorSpace()}},Fu=`uniform float openAmount;uniform float time;attribute vec3 closed,spread;
#ifdef GLINT
attribute vec2 petal;uniform vec2 resolution;uniform vec3 lamp,rimColor;uniform float peak,light;varying vec3 radiance;
#else
uniform vec2 petal;attribute vec3 closedNormal,spreadNormal;varying vec2 vUv;varying vec3 eye,normalV,local;
#endif
void main(){float a=.065+petal.x*.425+.044*petal.y+.061*uv.y;float b=smoothstep(a,a+.32,openAmount);float c=smoothstep(.61+.23*petal.x,.99,openAmount);vec3 p=mix(mix(closed,position,b),spread,c);float d=4.*b*(1.-b)*(1.-petal.x);p.y+=d*.42*uv.y*uv.y;p.z+=d*.56*uv.y+.025*uv.y*uv.y*sin(time*.73+petal.y*6.)*b;vec4 mv=modelViewMatrix*vec4(p,1.);
#ifdef GLINT
float e=dot(normalize(mv.xy),normalize(lamp.xy));float f=pow(.5+.5*cos(petal.y*37.+time*1.87),12.)*smoothstep(-.55,.97,e);radiance=mix(vec3(.69,.86,1.),vec3(1.,.95,.88),step(.48,petal.x));radiance+=.68*(rimColor-vec3(198.,237.,255.)/255.);radiance*=f*light*(.86+peak*.36);gl_PointSize=min(resolution.x,resolution.y)*(.012+.035*f);mv.z+=.028;
#else
vUv=uv;vec3 n=mix(mix(closedNormal,normal,b),spreadNormal,c);eye= -mv.xyz;local=p;normalV=normalMatrix*n;
#endif
gl_Position=projectionMatrix*mv;}`,Iv="uniform float light,charge,peak;uniform vec2 petal,resolution;uniform vec3 lamp,pointer;uniform vec3 petalColor,tipColor,rimColor;uniform float frostLevel,transmission,iridescence,dewLevel;uniform float time,coreLight,sweep;uniform vec3 trail;uniform sampler2D behind;uniform bool capture;varying vec2 vUv;varying vec3 eye,normalV,local;float e(float d,float width){float f=d/width;return 1./(1.+f*f);}vec3 h(vec3 lit,vec3 pigment,vec3 reference){float i=min(1.,2.35*length(pigment-reference));float j=max(lit.r,max(lit.g,lit.b));float k=min(lit.r,min(lit.g,lit.b));vec3 l=j*(.055+.945*pigment);return mix(lit,l,i*(.96-.39*smoothstep(.68,1.18,k)));}vec3 m(vec3 r,vec3 tint){float o=dot(r,normalize(vec3(-.37,.82,.31)))-.47;float p=dot(r,vec3(.89,.19,-.41))+.39;float q=dot(r,lamp);float s=dot(r,normalize(lamp.yxz*vec3(1.,-1.,.21)));vec3 c=tint*(.38*e(o,.19)+.57*e(p,.118));c+=vec3(.81,.94,1.)*(1.13*e(o,.037)+.38*e(o-.092,.013));c+=vec3(.58,.84,1.)*(1.27*e(p,.025)+.42*e(p+.072,.011));c+=vec3(.83,.80,1.)*.64*e(r.y+.46,.042);c+=vec3(1.,.96,.91)*smoothstep(.5,.95,q)*(.47*e(s,.22)+2.8*e(s,.044)+.89*e(s-.088,.012));c+=vec3(.84,.90,1.)*2.5*e(1.+q,.024);return c;}void main(){float w=petal.x,seed=petal.y;float x=vUv.x*2.-1.,t=vUv.y;float a=abs(x);float u=x*(1.+.09*sin(5.*t+seed))+.012*sin(6.*t+seed);float A=sin(14.*u+2.*t)+.28*sin(31.*u-t)+.14*cos(64.*u+t);float B=sin(224.*u+sin(7.*t))+.52*cos(383.*u);float C=smoothstep(.32,.9,w)*min(1.,frostLevel/.7);C=mix(C,1.,smoothstep(.7,1.,frostLevel));vec3 v=normalize(eye);vec3 n=normalize(normalV);vec3 tx=dFdx(eye)*dFdy(vUv.y)-dFdy(eye)*dFdx(vUv.y);vec3 D=normalize(tx+vec3(1e-10))*(gl_FrontFacing?-1.:1.);float E=smoothstep(.94,1.,a);float F=.025*A+.0017*B+sign(x)*E*E*.76;n=normalize(n+D*F);n=faceforward(n,-v,n);float G=clamp(dot(n,v),0.,1.);float H=pow(1.-G,2.7);vec3 I=reflect(-v,n);vec3 J=refract(-v,n,.66);float K=dot(normalize(-eye.xy+vec2(.001)),lamp.xy);float q=smoothstep(-.42,1.,K);float L=smoothstep(.39,.94,I.x+seed*.2);vec3 tint=mix(vec3(.36,.68,.92),vec3(.64,.56,.93),L);vec3 M=mix(vec3(.66,.83,.99),vec3(.97,.97,1.),C);float N=sin(3.14159*t)*(.74+.25*cos(x*2.7));float O=e(u,.012)+.74*e(abs(u)-.19,.009)+.40*e(abs(u)-.39,.007);float P=clamp(.42+.48*dot(n,normalize(vec3(-.57,.62,.55))),.04,1.);float Q=1.-smoothstep(.0,.91,t);float R=.35+.30*P+.24*G+.074*seed+.14*q;vec3 S=mix(vec3(.035,.071,.155),vec3(.59,.68,.85),C)*R;S+=M*(.067*N+.011*A+B*.004);S+=m(I,tint)*(.31+.43*H+.17*q+.34*E)*(1.-.73*C);S+=m(J*vec3(-1.,1.,1.),tint)*(.14+.061*N)*tint*(1.-.86*C);S+=tint*H*.25+M*pow(H,4.)*.40;S=mix(S,vec3(.45,.73,.99),Q*(.48+.13*charge));S*=1.-C*(.28*E+.30*O);if(!capture){vec2 uv=gl_FragCoord.xy/resolution;vec2 T=(J.xy+v.xy)*vec2(resolution.y/resolution.x,1.)*(.018+N*.059+E*.045);vec3 U=vec3(texture2D(behind,uv+T*.96).r,texture2D(behind,uv+T).g,texture2D(behind,uv+T*1.04).b);S+=U*U*(1.-H)*(.21+tint*.15)*(1.-C*.92)*transmission;}float V=min((1.-a)*.5,(1.-t)*1.7);float W=1.-smoothstep(.0,.003+fwidth(V)*1.22,V);float X=pow(.5+.5*cos(t*19.+6.*seed+dot(lamp,n)*7.),6.);S+=M*(W*(.21+.24*q+X)+e(a-.97,.009)*.20);S+=tint*e(dot(I,lamp)-.77,.049)*(.24+.47*E);S+=vec3(.89,.91,1.)*C*N*(.058+.039*peak);S+=vec3(1.,.78,.49)*peak*exp(-2.1*local.y)*.22;S+=M*charge*(.025+.12*E+.12*H);vec2 Y=local.xy*2.7+local.z*1.8+n.xy*1.4+lamp.xy*.85;Y+=.52*sin(Y.yx*1.7+vec2(.36,-.22)*time);float Z=e(sin(Y.x+.14*time)+.71*cos(Y.y),.088);S+=tint*Z*(.052+.12*q+.092*peak)*N;vec2 a0=(gl_FragCoord.xy/resolution-pointer.xy)*vec2(resolution.x/resolution.y,1.);float b0=pointer.z*exp(-dot(a0,a0)*74.);S+=M*b0*(.145+.16*Z+.27*E);vec3 c0=vec3(.065,.60,1.);float d0=(.45+.43*O+.14*A)*exp(-3.35*t);float e0=e(t+.19*x-.7+dot(lamp,n)*.22,.053);S*=.73+.25*q+.075*P;S+=(c0*d0+tint*(.07+.29*E)*H)*coreLight;S+=M*e0*sweep*(.35+.32*E);S+=(vec3(.53,.39,.97)*e(I.x-.54,.094)+vec3(.19,.89,1.)*e(I.y-.28,.038))*(.08+.41*E+.18*q);vec3 f0=h(S,petalColor,vec3(234.,245.,255.)/255.);vec3 g0=h(S,tipColor,vec3(137.,207.,255.)/255.);vec3 h0=h(S,rimColor,vec3(198.,237.,255.)/255.);float i0=smoothstep(.19,.97,t+.019*A+.025*seed);S=mix(mix(f0,g0,i0),h0,max(W,.86*E));if(iridescence>0.){float j0=3.3*(1.-G)+1.2*dot(I,lamp)+1.4*N+.24*A+seed+.38*sin(2.1*local.y+.29*time);float T=.5+.5*cos(j0);vec3 k0=mix(vec3(.31,1.,.99),vec3(.34,.54,1.),smoothstep(.04,.47,T));k0=mix(k0,vec3(.81,.47,1.),smoothstep(.46,.78,T));k0=mix(k0,vec3(1.,.86,.58),smoothstep(.80,1.,T));float l0=(.29+.33*H+.21*Z+.13*E)*(1.-.22*C);float m0=max(S.r,max(S.g,S.b));S=mix(S,k0*(m0+.09*(1.-min(m0,1.))),iridescence*l0);}if(abs(seed-trail.x)<.00001){float n0=smoothstep(trail.y-.19,trail.y,t)*(1.-smoothstep(trail.y,trail.y+.007,t));S+=vec3(.58,.91,1.)*n0*e(x-.04,.021)*.39*trail.z*dewLevel;}float o0=min(1.,.79+.15*C+.2*H+.25*E+W);o0=mix(1.,o0,transmission);o0-=.15*smoothstep(1.,1.25,transmission)*(1.-E)*(1.-W)*(1.-H);gl_FragColor=vec4(max(S,vec3(0.))*light,o0);}",Uv="varying vec3 radiance;void main(){vec2 p=gl_PointCoord-.5;float r=length(p);vec2 a=abs(mat2(.98,.2,-.2,.98)*p);float b=exp(-min(a.x,a.y)*113.)*(1.-smoothstep(.0,.46,r));float c=.45*exp(-r*7.)+2.*exp(-r*33.);gl_FragColor=vec4(radiance*(c+b),1.);}",Bu=[[10,3.14,.114,-.54,.17],[9,3.19,.3,.24,.34],[8,2.55,.46,1.79,.02],[8,2.04,.64,2.4,.4],[7,1.69,.7,2.72,.15],[6,1.35,.64,2.47,.56]],{sin:Jt,cos:zu,PI:pa}=Math,dn=72,ro=32;function Nr(e,t,i,r,a){let n=1-a;return n*n*n*e+3*a*n*(n*t+a*i)+a*a*a*r}function Dv(e,t,i){let[,r,a,n]=Bu[e],s=e/5,o=e<2,l=Math.max(0,-zu(t))**1.5,u=r*(1+(o?.104:.045)*i()),c=a*(1+.075*i()),d=n+(o?.35:.14)*i()-l*[.05,.07,.84,.84,.96,.94][e],h=.21*i(),f=.24*i(),m=(.99-.66*s)*i(),_=pa*i(),g=.24+.09*i(),p=new er(1,1,ro,dn),{position:E,uv:b}=p.attributes,y=E.clone(),A=E.clone();function C(M,w){let B=-.055+.15*s;if(w===y)return[Nr(.08,1.37-.6*s,1.04-.25*s,.023+g*.065,M),Nr(B,.39,2.09,3.1-.34*s+h*.31-(e===0?.11:0),M)];let I=w===A;if(o)return[Nr(.08,.67,u*.62,u*(I?1.04:1),M),Nr(B,-.53+e*.27,d+.14,d,M)+M*(.21*Jt(M*8.5+_)+.2*Jt(M*4.6)-(I?.22:0))];let z=(I?.33:0)+l*.12,K=d-(I?.24+l*.27:0);return[Nr(.07,1.18-.41*s,u*.9+g+z*.6,u+z,M)+.139*M**12,Nr(B,.03+.37*s,K*.62,K,M)+g*M*M*Jt(pa*M)+h*.17*Jt(pa*M)]}let v=[y,E,A].map(M=>Array.from({length:dn+1},(w,B)=>{let I=B/dn,[z,K]=C(I,M),[R,P]=C(I+.001,M);return{pose:M,r:z,h:K,tilt:Math.atan2(P-K,R-z)}}));for(let M=0;M<E.count;M++){let w=b.getY(M),B=b.getX(M)*2-1,I=Jt(pa*w),z=I**(o?.72:.57)*(.53+.86*w)*(1-.66*w**10)+.001,K=Jt(9*w+_),R=c*z*(1+.034*Jt(15*w+_+B)+.014*Jt(38*w+B*2)),P=.046*Math.exp(-B*B*26),W=B**4*(.051*Jt(15*w+_+B)+.022*Jt(35*w+_)),O=R*((.26+.11*s)*B*B+P+W+B*(m*(w-.24)+.07*K)),Z=R*B+f*w*w+h*I*w+.024*w*Jt(9*w+_);for(let V of v){let{pose:q,r:$,h:xe,tilt:Y}=V[Math.round(w*dn)],ee=q===y?.66:1,ge=q===y?Z-(Z-R*B)*w**5:Z;q.setXYZ(M,ge*ee,$-Jt(Y)*O*ee,xe+zu(Y)*O*ee)}}for(let[M,w]of[["closed",y],["spread",A],["position",E]])p.setAttribute("position",w),p.computeVertexNormals(),M!=="position"&&(p.setAttribute(M,w),p.setAttribute(M+"Normal",p.attributes.normal),p.deleteAttribute("normal"));return p.computeBoundingSphere(),p}function Ov(e){let t=new Mi,i={position:[],closed:[],spread:[],uv:[],petal:[]},r=926,a=()=>(r=Math.imul(r,1664525)+1013904223|0)/2147483648;Bu.forEach(([o,,,,l],u)=>{for(let c=0;c<o;c++){let d=new Nt({uniforms:{...e,petal:{value:new Re(u/5,a())}},vertexShader:Fu,fragmentShader:Iv,side:Zt,transparent:!0,forceSinglePass:!0,depthWrite:!0}),h=(c+.057*a())*2*pa/o+l,f=new Ot(Dv(u,h,a),d);f.rotation.z=h,f.frustumCulled=!1,t.add(f);let m=Math.floor(2+19*Math.abs(d.uniforms.petal.value.y))*(ro+1)+c%2*ro,{attributes:_}=f.geometry;for(let g of["position","closed","spread"]){let p=new D().fromBufferAttribute(_[g],m).applyEuler(f.rotation);i[g].push(p.x,p.y,p.z)}i.uv.push(_.uv.getX(m),_.uv.getY(m)),i.petal.push(...d.uniforms.petal.value)}});let n=new ai;for(let[o,l]of Object.entries(i))n.setAttribute(o,new vt(l,["uv","petal"].includes(o)?2:3));let s=new Nl(n,new Nt({uniforms:e,defines:{GLINT:1},vertexShader:Fu,fragmentShader:Uv,transparent:!0,depthWrite:!1,blending:En}));return s.renderOrder=1,t.add(s),t}function Hu(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},s={},o=e[0].morphTargetsRelative,l=new ai;l.morphTargetsRelative=o;let u=0;for(let c=0;c<e.length;++c){let d=e[c],h=0,f=0;if(i!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;n[m]===void 0&&(n[m]=[]),n[m].push(d.attributes[m]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!a.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==e[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(d.morphAttributes[m]),f++}if(f!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(i)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(i){let c=0,d=[];for(let h=0;h<e.length;++h){let f=e[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+c);c+=e[h].attributes.position.count}l.setIndex(d)}for(let c in n){let d=Gu(n[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(let c in s){let d=s[c][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<d;++h){let f=[];for(let _=0;_<s[c].length;++_)f.push(s[c][_][h]);let m=Gu(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function Gu(e){let t,i,r,a=-1,n=0;for(let u=0;u<e.length;++u){let c=e[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=c.count*i}let s=new t(n),o=new bi(s,i,r),l=0;for(let u=0;u<e.length;++u){let c=e[u];if(c.isInterleavedBufferAttribute){let d=l/i;for(let h=0,f=c.count;h<f;h++)for(let m=0;m<i;m++){let _=c.getComponent(h,m);o.setComponent(h+d,m,_)}}else s.set(c.array,l);l+=c.count*i}return a!==void 0&&(o.gpuType=a),o}var Fv="uniform float opening,elapsed;attribute vec2 detail;varying vec3 vNormal,vEye;varying vec2 vDetail;varying float vHeight;void main(){float a=smoothstep(.18,.84,opening);float b=smoothstep(.62,1.,opening);float c=.18+.54*a+.28*b;vec3 d=vec3(c,c,.44+.54*a+.02*b);vec3 p=position;float e=smoothstep(.3,2.45,p.z);p.xy+=.014*e*vec2(sin(elapsed*0.83+5.0*p.y),cos(elapsed*0.61+4.0*p.x));p=(p-vec3(0.,0.,.22))*d+vec3(0.,0.,.22);vec4 mv=modelViewMatrix*vec4(p,1.);vEye= -mv.xyz;vNormal=normalMatrix*(normal/d);vDetail=detail;vHeight=position.z;gl_Position=projectionMatrix*mv;}",Bv="uniform float elapsed,seconds,light,peak,charge;uniform vec3 stamenColor;varying vec3 vNormal,vEye;varying vec2 vDetail;varying float vHeight;void main(){float a=vDetail.y;vec3 n=normalize(vNormal);vec3 b=normalize(vEye);float d=elapsed*.43;vec3 e=normalize(vec3(cos(d),.9,.42+.65*sin(d)));float f=max(0.,dot(n,e));float g=pow(1.-clamp(dot(n,b),0.,1.),2.);float h=pow(max(0.,dot(n,normalize(e+b))),19.);float i=pow(.5+.5*sin(6.28*a+d*2.),5.);vec3 j=stamenColor/(vec3(255.,210.,152.)/255.);vec3 k=mix(vec3(1.),min(j,vec3(1.1)),.88);vec3 c;if(vDetail.x<.5){c=mix(vec3(.26,.32,.43),vec3(.95,.96,1.),.22+.36*f+.35*g);c*=k;c+=.32*h+.06*i;}else if(vDetail.x<1.5){vec3 l=mix(vec3(.89,.65,.34),vec3(1.,.84,.58),a);c=l*j*(.61+.35*f-.10*g+.08*i);c+=vec3(1.,.93,.81)*(.48*h+.18*peak*k);float m=seconds-14.-1.54*a;float o=smoothstep(0.,.46,m)*(1.-smoothstep(1.35,3.2,m));c+=vec3(.65,.35,.08)*j*o*(1.-.39*g);}else{vec3 p=mix(vec3(.58,.66,.78),vec3(1.,.99,.95),.73+.24*f-.57*g);c=p*k+.16*h+.035*i;}c*=mix(.44,1.,smoothstep(.27,1.86,vHeight));c+=vec3(1.,.9,.73)*k*(.10*peak+.07*charge)*(.5+i);gl_FragColor=vec4(c*light,1.);}";function ku(){let e=501;return()=>(e=e*16807%2147483647)/2147483647}var Gi=(e,t,i)=>new D(Math.cos(e)*t,Math.sin(e)*t,i),pn=ku(),ao=Array.from({length:96},(e,t)=>{let i=t*2.399963+pn()*.17,r=Math.sqrt((t+.5)/96),a=.1+r*.68+pn()*.08,n=2.13-r*r*.27+(pn()-.5)*.19,s=.75*t/95+.25*pn();return{a:i,band:r,r:a,h:n,seed:s,tip:Gi(i,a,n)}});function zv(){let e=ku(),t=[],i=(n,s,o)=>{let l=new Float32Array(n.attributes.position.count*2);for(let u=0;u<l.length;u+=2)l[u]=s,l[u+1]=o;n.setAttribute("detail",new vt(l,2)),t.push(n)},r=(n,s,o,l,u,c=u)=>{let d=new Xl(new kl(n,s,o,l),18,u,8,!1);if(c!==u){let{position:h,normal:f,uv:m}=d.attributes;for(let _=0;_<h.count;_++){let g=(u-c)*m.getX(_)**1.4;h.setXYZ(_,h.getX(_)-f.getX(_)*g,h.getY(_)-f.getY(_)*g,h.getZ(_)-f.getZ(_)*g)}}return d};for(let{a:n,band:s,r:o,h:l,seed:u,tip:c}of ao){let d=r(Gi(n,.07+s*.16,.22),Gi(n-.4+e()*.8,.09+s*.17,l*.55),Gi(n+(e()-.5)*.52,o*(.55+e()*.5),l*.89),c,.0052+e()*.003);i(d,0,u);let h=.014+.007*e(),f=new Wl(1,10,7).scale(h,.026+.017*e(),h*.87).rotateX(e()*1.7-.5).rotateZ(n+e()*1.6-.8).translate(c.x,c.y,c.z);i(f,1,u)}let a=new D(-.46,.02,2.23);i(r(new D(0,0,.22),new D(.2,-.04,1.11),new D(-.69,.02,1.69),a,.05,.034),2,.5);for(let n=0;n<12;n++){let s=n*Math.PI/6+e()*.14,o=n%3===0,l=o?.09+e()*.095:.23+e()*.13,u=o?.25+e()*.075:.03+e()*.15,c=Gi(s,l,u).add(a),d=Gi(s,.013,-.022).add(a),h=Gi(s-.16,.04,.135).add(a),f=Gi(s+.18,l*.72,o?u*.79:u+.11).add(a);i(r(d,h,f,c,.022,.002),2,e())}return Hu(t)}function Hv(e){let t=new Mi,i={stamenColor:e.stamenColor,elapsed:{value:0},opening:{value:1},peak:{value:0},charge:{value:0},light:{value:1},seconds:{value:0}},r=new Nt({uniforms:i,vertexShader:Fv,fragmentShader:Bv,toneMapped:!1});t.add(new Ot(zv(),r));function a({open:n,peak:s,time:o,light:l,charge:u,seconds:c=0}){i.elapsed.value=o,i.opening.value=n,i.peak.value=s,i.charge.value=u,i.seconds.value=c,i.light.value=l}return{group:t,update:a}}var{PI:no,sin:fa,cos:Vu}=Math,Wu=e=>new Hl(e.map(t=>new D(...t)));function Gv(e,t){let i=new Xl(e,104,1,20),{position:r,normal:a,uv:n}=i.attributes,s=new D;for(let o=0;o<=104;o++){let l=o/104,u=e.getPointAt(l);for(let c=0;c<=20;c++){let d=o*21+c,h=t(l)*(1+.055*Vu(no*c*.6+l*6));s.fromBufferAttribute(a,d).multiplyScalar(h).add(u),r.setXYZ(d,s.x,s.y,s.z),n.setXY(d,2+c/20,l)}}return i.computeVertexNormals(),i}function ma(e,t,i,r){let a=Wu(e),n=new er(1,1,20,80),{position:s,uv:o}=n.attributes,l=new D,u=new D,c=new D(0,1,0);for(let d=0;d<=80;d++){let h=1-d/80,f=a.getPointAt(h),m=a.getTangentAt(h);l.crossVectors(m,c).normalize().applyAxisAngle(m,i+r*h),u.crossVectors(l,m);for(let _=0;_<=20;_++){let g=d*21+_,p=o.getX(g)*2-1,E=Math.abs(fa(no*5*h+p*.53)),b=t*(fa(no*h)**.78+.001)*(.91+.11*E),y=.42*Math.abs(p)+p*p*.084*fa(14*h)+.045*Math.exp(-p*p*90),A=f.clone().addScaledVector(l,p*b).addScaledVector(u,y*b);s.setXYZ(g,A.x,A.y,A.z)}}return n.computeVertexNormals(),n}function kv(e){let t=Wu([[0,0,.11],[.055,.02,-.4],[.42,.13,-.96],[1.17,.17,-1.32],[2.16,.01,-1.38],[3.09,-.13,-1.49],[3.95,-.09,-1.95],[4.65,.12,-2.62]]),i=[Gv(t,a=>(.078+.126*Math.exp(-a*18)+.03*a)*(1-.96*a**90))],r=a=>t.getPointAt(a).toArray();i.push(ma([r(.56),[2.97,-.04,-1.21],[3.74,.09,-.5],[4.92,.27,-.09]],.32,-.83,1.45),ma([r(.39),[1.83,-.12,-1.74],[2.45,-.45,-2.18],[3.37,-.67,-2.2]],.27,.68,-1.31),ma([r(.32),[1.04,.08,-1.74],[.45,.25,-2.18],[-.46,.57,-2.32]],.235,.22,.83),ma([r(.8),[3.98,-.17,-1.86],[4.33,-.36,-1.68],[4.97,-.55,-1.65]],.15,-.34,.86));for(let a=0;a<10;a++){let n=a*2.4,s=(l,u,c)=>{let d=t.getPointAt(l);return[d.x+u*Vu(n),d.y+u*fa(n),d.z+c]},o=.029+.02*a;i.push(ma([r(o),s(o+.024,.12,.04),s(o+.068,.2,.12),s(o+.14,.31,.18)],.063+.024*fa(a),n,.6))}return new Ot(Hu(i),new Nt({uniforms:e,side:Zt,vertexShader:"varying vec3 eye,norm;varying vec2 vUv;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);eye= -mv.xyz;norm=normalMatrix*normal;vUv=uv;gl_Position=projectionMatrix*mv;}",fragmentShader:"varying vec3 eye,norm;varying vec2 vUv;uniform vec3 lamp,petalColor,tipColor,rimColor;uniform float light,peak,time,moonLevel;float a(float x,float w){return 1./(1.+x*x/(w*w));}void main(){vec3 n=normalize(norm),v=normalize(eye);vec3 r=reflect(-v,n);float f=pow(1.-abs(dot(v,n)),2.);float d=dot(r,lamp);float u=vUv.x,t=vUv.y;vec3 c;if(u>1.5){float e=cos(u*37.7+t*6.);c=vec3(.16,.29,.30)*(.54+.37*e+.17*sin(164.*u));c+=vec3(.23,.31,.36)*a(r.y-.6,.12);c+=vec3(.65,.77,.88)*exp(-t*8.);}else{float x=abs(u*2.-1.);float g=sin(42.*t-4.5*x+1.6*t*x);float h=smoothstep(.95,1.,x);c=vec3(.094,.206,.256)*(.23+.68*abs(n.y)+.29*x+.12*g);c+=vec3(.26,.43,.49)*a(r.z+.27,.24);c+=vec3(.59,.76,.77)*(.51*h+.50*a(x,.033)+.15*pow(abs(g),20.));}vec3 i=.55*(tipColor-vec3(137.,207.,255.)/255.)+.45*(petalColor-vec3(234.,245.,255.)/255.);vec3 j=rimColor-vec3(198.,237.,255.)/255.;c+=.45*c.b*i;float k=1.+.28*(moonLevel-1.);c+=(vec3(.47,.69,.78)+.45*j)*(f+.56*a(r.x+.26,.034)+.66*a(d-.71,.036))*k;c+=(vec3(.94,.85,.76)+.24*j)*a(1.-d,.016)*k;float l=sin(eye.x*3.3+n.z*2.+time*.36)+.63*cos(eye.y*4.8+n.y*3.);c+=(vec3(.36,.65,.88)+.55*i)*a(l,.09)*(.17+.19*peak);gl_FragColor=vec4(c*(.78+.16*peak)*light,1.);}"}))}var Vv="uniform highp sampler3D field;uniform float time,phase,light,charge,peak,strength,nearVeil,frost;uniform float mistLevel,moonLevel,dewLevel;uniform vec3 petalColor,tipColor,rimColor;uniform vec3 pointer,dropUv;uniform vec2 resolution;varying vec2 point,elbow,stem,tip;vec2 c(vec3 u){vec3 f=fract(u);u=floor(u)+f*f*(3.-2.*f);return texture(field,(u+.5)/32.).rg-.5;}float e(float x){return exp(-x*x);}float g(vec2 p,vec2 a,vec2 b){vec2 d=b-a;vec2 r=p-a-d*clamp(dot(p-a,d)/max(.0001,dot(d,d)),0.,1.);return dot(r,r);}vec2 h(vec2 p,vec2 center,float size,float angle){vec2 d=p-center;float a=angle*exp(-dot(d,d)/size);return center+mat2(cos(a),sin(a),-sin(a),cos(a))*d;}void main(){float a=(phase>=0.?phase:time*.312)+1.93*nearVeil;float x=point.x,reach=abs(x);float i=smoothstep(.3,3.7,reach);float j=point.y+.25+.43*nearVeil-i*(.81-.55*nearVeil);float k=.83+.45*i;float l=1.-smoothstep(3.4,5.94,reach);l*=1.-smoothstep(2.87,3.65,abs(point.y+.8));l*=1.-smoothstep(-.23,.53,point.y)*nearVeil;float m=e(j/k)*e(x*.27);float n=exp(-1.28*min(g(point,vec2(0.),elbow),min(g(point,elbow,stem),g(point,stem,tip))));n*=1.-smoothstep(1.08,4.8,length(point));float o=(m+n)*l;if(mistLevel<=0.||o<.0001)discard;vec2 uv=gl_FragCoord.xy/resolution;vec2 s=vec2(resolution.x/resolution.y,1.);vec2 t=(uv-pointer.xy)*s;vec2 v=(uv-dropUv.xy)*s;float w=exp(-dot(t,t)*60.)*pointer.z;float A=dropUv.z*dewLevel;float B=exp(-dot(v,v)*198.)*A;vec2 p=point+vec2(-t.y,t.x)*w*4.9-v*3.*B;p+=vec2(-.19*nearVeil,.16*nearVeil);p=h(p,vec2(-1.86+.24*sin(a),-.46+.24*cos(a)),.76,1.93+.48*sin(a));p=h(p,vec2(1.64+.34*cos(a),-.35+.26*sin(a)),1.12,-2.22+.39*cos(a*2.));p=h(p,vec2(-3.24+.22*cos(a),.36+.4*sin(a)),.58,-2.13+.57*cos(a));float C=sqrt(p.x*p.x+.31*p.y*p.y+.12);float D=1.22*C-a+.19*p.y;vec3 q=vec3(.93*cos(D)+p.x*.46,p.y*1.24,.93*sin(D)+nearVeil*9.3);vec2 E=c(q*1.12);q.xy+=E*.8;vec2 F=c(q.zxy*2.47+3.1);q.xy+=.19*F;vec2 G=c(q.yzx*5.23+13.);vec2 H=c(q*11.41+1.);float I=E.y*.74+F.y*.33+G.y*.14+H.y*.063;float J=E.x+F.x*.56+G.x*.22+H.x*.10;float K=(p.y+.27+.40*nearVeil-.61*i)/k+I*1.46;float L=.48*e(1.8*K)+.18*e(1.17*K+.73);float M=.29*e(5.2*K)+.17*e(11.*(K+.24*J-.08));float N=.23*e(7.1*(J+.37*K))+.16*e(9.4*(I-.19));float O=(L+M+N)*m+n*(.21+N+.35*e(5.*J));float P= -p.y-.42;float Q=e((P-1.10)*.93)*e(p.x*.50);float R=p.x-.41*sin(P*2.8-a*2.)+1.43*J;float S=.24*e(R*1.32)+.40*e(4.55*(J+.21*sin(P*3.-a)));O+=Q*(S+.15*e(4.8*(R-.3)));O+=.29*exp(-dot(v,v)*54.)*A*e((I+v.x*5.)*4.);float T=strength*l*O*(.83+.43*J)*(.64+.36*frost);T*=smoothstep(.0001,.017,o);T*=(1.-.84*w)*(1.+.22*charge+.27*peak+.42*B)*light;float U=smoothstep(.08,.97,O);vec3 V=.59*(tipColor-vec3(137.,207.,255.)/255.)+.41*(petalColor-vec3(234.,245.,255.)/255.);vec3 W=rimColor-vec3(198.,237.,255.)/255.;vec3 X=mix(vec3(.23,.51,.78)+.75*V,vec3(.69,.89,1.)+.32*V+.23*W,U);X*=1.+.16*(moonLevel-1.)*U;gl_FragColor=vec4(clamp(X,0.,1.),clamp(T*mistLevel,0.,.66));}";function Wv(){let e=new Uint8Array(65536),t=8153;for(let r=0;r<e.length;r++)t=Math.imul(t,1664525)+1013904223,e[r]=t>>>24;let i=new ll(e,32,32,32);return i.format=Ni,i.wrapS=i.wrapT=i.wrapR=ya,i.minFilter=i.magFilter=Ut,i.needsUpdate=!0,i}var Xv="uniform bool capture;uniform float nearVeil,branchAngle;varying vec2 point;varying vec2 elbow,stem,tip;vec2 a(vec3 p,vec4 origin){float c=cos(branchAngle),s=sin(branchAngle);p.xz=mat2(c,-s,s,c)*p.xz;vec4 mv=modelViewMatrix*vec4(p,1.);return mv.xy*(origin.z/min(-.1,mv.z))-origin.xy;}void main(){vec4 origin=modelViewMatrix*vec4(0.,0.,0.,1.);elbow=a(vec3(.42,.13,-.96),origin);stem=a(vec3(2.16,.01,-1.38),origin);tip=a(vec3(4.3,.0,-2.25),origin);float b=max(.1,-origin.z);point=position.xy;origin.xy+=point;origin.xyz*=1.+mix(2.55,-1.67,nearVeil)/b;gl_Position=capture?vec4(2.,2.,2.,1.):projectionMatrix*origin;}";function jv(e){let t=new er(12,7.4).translate(0,-.8,0),i=Wv(),r=new Mi;for(let a of[0,1]){let n=new Nt({uniforms:{phase:{value:-1},frost:{value:1},branchAngle:{value:0},dropUv:{value:new D},...e,field:{value:i},strength:{value:a?.41:.54},nearVeil:{value:a}},vertexShader:Xv,fragmentShader:Vv,transparent:!0,depthWrite:!1}),s=new Ot(t,n);s.frustumCulled=!1,s.renderOrder=a?4:-5,r.add(s)}return r}var qv="uniform sampler2D canopy;uniform vec2 resolution,parallax;uniform float time,light,charge,peak,moonLevel;uniform vec3 petalColor,tipColor,rimColor;varying vec2 vUv;float a(vec2 p){return exp(-dot(p,p));}float b(float x,float width){x/=width;return exp(-x*x);}void main(){float c=resolution.x/resolution.y;vec2 uv=vUv;vec2 d=vec2(-parallax.x,parallax.y);vec2 p=uv+d*.005;float t=time*.22;float e=1.-smoothstep(.56,1.45,c);float f=a((p-vec2(.17,.02))*vec2(2.47,1.84));float h=a((p-vec2(.81,.45))*vec2(2.9,2.3));vec3 i=vec3(.006,.014,.035)+vec3(.028,.063,.111)*f+vec3(.015,.038,.061)*h;vec2 j=p+vec2(.135,.36);float k=j.x/j.y-mix(.89,.72,e);float l=.009*sin(t)+.004*sin(t*1.45);float m=.31*b(k+.038,.23)+.28*b(k-.047-l,.068)+.13*b(k-.12+.6*l,.025)+.28*b(k+.156-l,.041)+.12*b(k+.217+.4*l,.014)+.09*b(k-.233+l,.046);m*=exp(-p.y*3.08)*(1.+.055*sin(t*.8)+.27*peak+.14*charge);vec3 n=.52*(tipColor-vec3(137.,207.,255.)/255.)+.31*(petalColor-vec3(234.,245.,255.)/255.)+.17*(rimColor-vec3(198.,237.,255.)/255.);vec3 o=max(vec3(.025),vec3(.158,.233,.318)+.28*n);i+=o*m*moonLevel;vec2 q=uv;q.x=.5+(uv.x-.5)*clamp(1.67/c,.79,1.);float s=min(.5,min(uv.y,1.-uv.y)*(1.+1.36*e));q.y=uv.y<.5?s:1.-s;vec2 u=vec2(sin(t*1.8+uv.y*6.),cos(t*1.3+uv.x*7.));float v=textureLod(canopy,q+.004*d+.004*u,4.40).g;float w=textureLod(canopy,q+.012*d+.006*u,2.56).r;float z=smoothstep(.14,.41,abs(uv.y-.5));float A=mix(1.,z,e);i*=1.-.42*A*v;i*=1.-.77*A*w;i*=1.-.46*smoothstep(.20,.54,dot(uv-.5,uv-.5));float B=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));i+=(B-.5)/255.;gl_FragColor=vec4(i*(.62+.38*light),1.);}";function Yv(){let e=document.createElement("canvas");e.width=1500,e.height=1e3;let t=e.getContext("2d");t.lineCap="round";let i=257,r=()=>(i=i*16807%2147483647)/2147483647;function a(l,u,c,d){t.save(),t.translate(l,u),t.rotate(c);let h=(r()-.39)*d*.45,f=d*(.068+r()*.061);t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(.27*d,h-f,.51*d,h-f,d,0),t.bezierCurveTo(.6*d,h+f,.25*d,h+f,0,0),t.fill(),t.restore()}function n(l,u,c,d,h){t.save(),t.translate(l,u),t.rotate(c);let f=d*(r()-.55)*.78;t.lineWidth=h*.028,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(d*.51,0,d,f),t.stroke();for(let m=0;m<7;m++){let _=.23+.77*m/6,g=Math.atan2(2*_*f,d),p=m===6?0:(m%2?-1:1)*(.28+.7*r());a(_*d,_*_*f,g+p,h*(.54+.73*r()))}t.restore()}function s(l,u,c,d,h){t.save(),t.translate(l,u),t.scale(h*d,d),t.rotate(c),t.lineWidth=6,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(109,32,234,21),t.stroke(),n(54,12,.97,115,129),n(106,20,-.53,137,97),n(174,23,.68,131,107),n(228,21,-.15,130,126),t.restore()}t.fillStyle=t.strokeStyle="#ff0000",s(-60,36,.1,.99,1),s(1542,249,-.52,.82,-1),s(-37,925,-.74,.78,1),s(1571,929,.02,.74,-1),t.globalCompositeOperation="lighter",t.fillStyle=t.strokeStyle="#00ff00",s(54,-105,.67,.71,1),s(-94,556,-.4,.94,1),s(1581,83,.39,1.1,-1),s(1595,772,-.62,1.15,-1),s(-68,1003,-.21,1.22,1);let o=new qh(e);return o.flipY=!1,o}function Kv(e){let t=new Nt({uniforms:{...e,canopy:{value:Yv()}},vertexShader:"varying vec2 vUv;void main(){vUv=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,.999,1.);}",fragmentShader:qv,depthWrite:!1,depthTest:!1}),i=new Ot(new er(2,2),t);return i.frustumCulled=!1,i.renderOrder=-100,i}var Jv="uniform bool capture;uniform float time,seconds,charge,peak,light;uniform vec3 stamenColor,rimColor;uniform vec2 resolution;attribute vec3 grain;varying vec4 tint;varying float softness;void main(){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;if(capture||light<=.001)return;float b=6.283*grain.y;float c=grain.z;vec4 d;float e;if(grain.x<0.){d=modelViewMatrix*vec4(0.,0.,0.,1.);vec3 p=position;p.xy+=vec2(.39*sin(.19*time+b),.27*cos(.29*time+2.*b));float f=.59*p.x+.81*p.y-.78;float g=exp(-.86*f*f);float h=.68+.32*sin(b+time*(.41+c*.35));softness=smoothstep(1.1,3.8,abs(p.z));e=.023+.043*c+.098*softness;float i=g*h*(.44-.25*softness)*(1.+.35*charge+.21*peak);vec3 j=vec3(.72,.84,1.)+.32*(rimColor-vec3(198.,237.,255.)/255.);tint=vec4(j,i);d.xyz+=p;}else{float k=seconds-14.5-1.54*grain.x;if(k<=0.||seconds>=20.)return;vec3 p=position;vec2 l=vec2(.14+.13*sin(b+.97*k),.18*cos(b+.7*k));p.xy+=k*(.37*position.xy+l);p.z+=k*(.29+.24*c)+.075*sin(k*2.4)*cos(b);d=modelViewMatrix*vec4(p,1.);softness=smoothstep(.1,1.5,abs(p.y))*.72;e=.041+.042*c+.05*softness;float m=smoothstep(0.,.28,k)*(1.-smoothstep(18.1+c,20.,seconds));float n=.78+.22*sin(b+k*3.);vec3 o=stamenColor/(vec3(255.,210.,152.)/255.);tint=vec4(vec3(1.,.71+.14*c,.38+.14*c)*o,m*n);}tint.a*=light;gl_Position=projectionMatrix*d;float q=.5*resolution.y*projectionMatrix[1][1]/max(.5,-d.z);gl_PointSize=clamp(e*q,3.,42.);}",Zv="varying vec4 tint;varying float softness;void main(){vec2 p=gl_PointCoord*2.-1.;float r2=dot(p,p);float b=exp(-mix(17.,4.,softness)*r2);float c=.16*exp(-4.*r2);gl_FragColor=vec4(tint.rgb,(c+.84*b)*tint.a);}";function $v(e){let t=[],i=[],r=382,a=()=>(r=r*16807%2147483647)/2147483647;for(let l=0;l<82;l++){let u=a()*11-6;t.push(u,.96-.73*u+(a()-.5)*4.1,a()*7.8-3.9),i.push(-1,a(),a())}for(let l=0;l<ao.length;l+=2){let{tip:u,seed:c}=ao[l];t.push(u.x,u.y,u.z),i.push(c,a(),a())}let n=new ai;n.setAttribute("position",new vt(t,3)),n.setAttribute("grain",new vt(i,3));let s=new Nt({uniforms:e,vertexShader:Jv,fragmentShader:Zv,transparent:!0,depthWrite:!1,toneMapped:!1}),o=new Nl(n,s);return o.frustumCulled=!1,o.renderOrder=2,o}var fn=[[13,.52,.67,.096],[13,.65,.51,.046],[13,.72,.59,.029],[12,.41,.78,.046],[14,.51,.74,.078],[15,.33,.64,.069],[16,.63,.85,.067],[22,.67,.77,.047],[22,.6,.69,.021],[23,.31,.39,.055],[24,.45,.83,.042],[29,.26,.71,.048],[30,.59,.7,.064],[30,.72,.61,.025],[31,.68,.5,.042],[32,.5,.7,.058],[37,.63,.89,.035],[39,.38,.75,.039]],ke=(e,t,i)=>Qe.smoothstep(i,e,t),Qv=[0,4,5,3,1,2];function e0(e,t,i,{open:r,time:a},n,s){let{widthSegments:o,heightSegments:l}=e.geometry.parameters,u=(1-i)*l,c=Math.floor(u)*(o+1)+Math.floor(t*o),d=t*o%1,h=e.geometry.attributes,{x:f,y:m}=e.material.uniforms.petal.value,_=.065+f*.425+.044*m+.061*i,g=ke(_,_+.32,r),p=ke(.61+.23*f,.99,r),E=4*g*(1-g)*(1-f),b=(A,C,v)=>{let M=C*3+v,w=M+3*(o+1);return Qe.lerp(Qe.lerp(A.array[M],A.array[M+3],d),Qe.lerp(A.array[w],A.array[w+3],d),u%1)};function y(A,C,v,M){for(let w=0;w<3;w++)A.setComponent(w,Qe.lerp(Qe.lerp(b(C,c,w),b(v,c,w),g),b(M,c,w),p))}y(n,h.closed,h.position,h.spread),y(s,h.closedNormal,h.normal,h.spreadNormal),n.y+=E*.42*i*i,n.z+=E*.56*i+.025*i*i*Math.sin(a*.73+m*6)*g,n.applyQuaternion(e.quaternion),s.applyQuaternion(e.quaternion).normalize()}function t0(e,t){let i=new Nt({uniforms:t,vertexShader:"varying vec3 norm,eye;varying float mainDrop;void main(){float a=max(0.,length(instanceMatrix[2].xyz)-length(instanceMatrix[0].xyz));vec3 b=position;b.xy*=1.-.34*max(0.,position.z)*smoothstep(.0,.066,a);vec4 p=modelViewMatrix*instanceMatrix*vec4(b,1.);norm=normalMatrix*(mat3(instanceMatrix)*normal);eye= -p.xyz;mainDrop=gl_InstanceID==0?1.:0.;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform sampler2D behind,reflection;uniform vec2 resolution;uniform float light,seconds,dewGlint;uniform vec3 rimColor,tipColor;varying vec3 norm,eye;varying float mainDrop;void main(){vec3 n=normalize(norm),v=normalize(eye);vec3 r=reflect(-v,n);float a=clamp(dot(n,v),0.,1.);float b=pow(1.-a,1.9);vec2 uv=gl_FragCoord.xy/resolution;vec2 c=(refract(-v,n,.751)+v).xy;vec3 d=texture2D(behind,uv+c*vec2(resolution.y/resolution.x,1.)*.21).rgb;float e=mainDrop*smoothstep(16.,17.9,seconds)*(1.-smoothstep(19.94,20.20,seconds));vec2 q=n.xy*vec2(-.56,-.56)*(.96+.26*b);vec3 f=texture2D(reflection,.5+q).rgb;vec3 g=mix(d*.54,f,e);g+=vec3(.08,.16,.27)*light*(.5+b);float h=pow(max(dot(r,normalize(vec3(-.7,.8,.29))),0.),48.);float i=pow(max(dot(r,normalize(vec3(.55,-.81,-.2))),0.),7.);vec3 j=vec3(.82,.95,1.)+.32*(rimColor-vec3(198.,237.,255.)/255.);vec3 k=vec3(.5,.74,1.)+.36*(tipColor-vec3(137.,207.,255.)/255.);vec3 l=light*(j*(1.8*h+b+.36*i)+k*.56*pow(max(r.y,0.),8.));g+=l*min(1.,dewGlint);g+=l*max(0.,dewGlint-1.)*max(vec3(0.),1.-g);gl_FragColor=vec4(g,1.);}"}),r=new Vh(new Wl(1,32,24),i,fn.length);r.frustumCulled=!1;let a=new D,n=new D,s=new D,o=new Ze,l=new D,u=new Ui;function c(d){let h=d.seconds,f=Math.max(0,h-18.55);l.set(0,0,-1).applyQuaternion(u.copy(e.parent.quaternion).invert());let m=ke(0,1.6,h)*(d.film?1:1-ke(22.65,23.6,h)),_=1-m,g=d.time,p=(g+3.15)%10.7,E=ke(3.85,4.55,p),b=.49+.19*ke(.4,4.45,p)+.318*ke(4.84,7.36,p),y=t.dewLevel.value*fn.length;return r.count=y>0?fn.length:0,fn.forEach(([A,C,v,M],w)=>{let B=1,I=0;if(w===0){let R=.12*ke(3,6,h)+.205*ke(16.2,18.37,h);v=Qe.lerp(b,v+R,m);let P=ke(0,.94,p)*(1-ke(8.89,9.36,p))*(.81+.22*E);M*=Qe.lerp(P,(1+.47*ke(16,18.2,h))*(1-ke(1.3,1.65,f)),m);let W=ke(7.24,7.91,p);B+=.53*(W*(1-ke(7.91,8.2,p))*_+ke(18.04,18.55,h)*(1-ke(18.55,18.86,h))),I=_*(.16*W+4.6*Math.max(0,p-7.91)**2)+m*(.2*ke(18.08,18.55,h)+1.32*f*f)}else if(w===1||w===2){let R=ke(1.7+w*.55,4+w*.26,p),P=Qe.lerp(.29+w*.067,b,R);C=Qe.lerp(C,.52,_*R),v=Qe.lerp(P,v,m),M*=m+_*ke(.4,2,p)*(1-ke(.82,1,R))}else if(w===4||w===5){let R=d.film?(d.phase/(Math.PI*2)*15+(w===4?4.5:.62))%15:(g+(w===4?5.1:.32))%(w===4?12.45:9.3),P=ke(5.95,6.56,R);v=.36+.35*ke(.24,3.56,R)+.286*ke(3.8,6.12,R),C=Qe.lerp(C,.5,ke(3,5.9,R)),M*=ke(0,1.38,R)*(1-ke(7.43,7.91,R))*ke(.27,.6,d.open),B+=.55*P*(1-ke(6.56,6.82,R)),I=.14*P+4.5*Math.max(0,R-6.56)**2}else if(A>=19){let R=((d.film?d.phase/(2*Math.PI):g/(9+w%5))+.409*w)%1;v+=.092-.39*ke(.14,.88,R),M*=ke(0,.15,R)*(1-ke(.8,1,R))}else v+=.082*Math.sin(g*.79+w);let z=Qv[w]??w;M*=ke(z,z+1,y),e0(e.children[A],C,v,d,a,n),a.addScaledVector(n,(A>=19?-.57:.7)*M),a.addScaledVector(l,I),w===0&&(t.trail.value.set(e.children[A].material.uniforms.petal.value.y,v,Math.min(1,M*12)),a.x-=.16*f*m,s.copy(a));let K=M/Math.sqrt(B);o.makeScale(K,K,M*B).setPosition(a),r.setMatrixAt(w,o)}),r.instanceMatrix.needsUpdate=!0,s}return{mesh:r,update:c}}var Ir={petalColor:"花瓣主色",tipColor:"花瓣渐变",stamenColor:"花蕊颜色",rimColor:"边缘光色"},so={frostLevel:["冰霜程度",70,e=>e/100],transmission:["玻璃通透度",80,e=>e/80],iridescence:["虹彩强度",0,e=>e/100],coreLevel:["花心亮度",55],glowLevel:["辉光强度",40],moonLevel:["月光强度",50],mistLevel:["烟雾浓度",50],exposureLevel:["环境曝光",50,e=>.5+e/100],dewLevel:["露珠数量",100,e=>e/100],dewGlint:["露珠反光",50]},i0=Object.fromEntries(Object.entries(so).map(([e,[,t]])=>[e,t]));function ki(e,t,i,r,a,n){return{name:e,values:{petalColor:t,tipColor:i,stamenColor:r,rimColor:a,...i0,...n}}}var tr=[ki("寒月凝霜","#EAF5FF","#89CFFF","#FFD298","#C6EDFF"),ki("沧海月明","#2965D3","#48CBFF","#E0F3FF","#9DEFFF",{frostLevel:34,transmission:91,iridescence:14,coreLevel:64}),ki("紫霞流光","#995DE5","#DE9CFF","#FFBAA5","#F4CCFF",{frostLevel:48,iridescence:25,glowLevel:47}),ki("桃夭映雪","#FFB5CF","#F870A0","#FFDA96","#FFE4F2",{frostLevel:69,iridescence:9,moonLevel:57}),ki("碧水琉璃","#1CBD9F","#84FBE5","#FFE29F","#BDFFF1",{frostLevel:36,transmission:92,iridescence:18}),ki("朱砂凝露","#D42543","#FF6A52","#FFC574","#FFC3AC",{frostLevel:45,moonLevel:45,glowLevel:34,dewGlint:61}),ki("琥珀流金","#F3A235","#FFE18B","#FFF9EE","#FFF2CB",{frostLevel:40,exposureLevel:45,glowLevel:35}),ki("极光幻境","#36DCE7","#9B64FB","#A3EEFF","#AAD5FF",{frostLevel:41,iridescence:92,coreLevel:59,mistLevel:64})],ga=tr[0].values,va=Object.keys(ga),Xu="ephemeral.moonlight.v1";function ju(e){try{let t=e??JSON.parse(localStorage.getItem(Xu));return!t||!va.every(i=>i in Ir?typeof t[i]=="string"&&/^#[0-9A-F]{6}$/i.test(t[i]):Number.isInteger(t[i])&&t[i]>=0&&t[i]<=100)?void 0:Object.fromEntries(va.map(i=>[i,t[i]]))}catch{return}}function r0(e){localStorage.setItem(Xu,JSON.stringify(e))}function oo(e,t){return!!t&&va.every(i=>e[i]===t[i])}function lo(e,t){if(e in Ir)return new D(...t.slice(1).match(/../g).map(a=>parseInt(a,16)/255));let[,i,r]=so[e];return r?r(t):t<=i?t/i:1+(t-i)/(100-i)}function qu(e=ga){let t=Object.fromEntries(va.map(n=>[n,{value:lo(n,e[n])}])),i=new Map,r=0,a=0;return{uniforms:t,get revision(){return a},set(n,s){i.delete(n),t[n].value=lo(n,s),a++},blend(n,s){i.clear(),r=0;for(let o of va){let l=t[o].value,u=lo(o,n[o]);s?t[o].value=u:(o in Ir?!l.equals(u):l!==u)&&i.set(o,{start:o in Ir?l.clone():l,end:u})}s&&a++},advance(n){if(!i.size||n<=0)return;r+=n;let s=Math.min(1,r/1.5),o=s*s*(3-2*s);for(let[l,{start:u,end:c}]of i)l in Ir?t[l].value.lerpVectors(u,c,o):t[l].value=u+(c-u)*o;s===1&&i.clear(),a++}}}function a0(e,t,i,r,a,n=!1){let s=n?540:1080,o=n?810:1620,l=e.getRenderTarget(),u=t.clone(),c=i.clone(),d=r.map(([f])=>[f.width,f.height]),h=new Dt(s,o,{depthBuffer:!1});try{i.set(s,o),t.aspect=s/o,t.updateProjectionMatrix();for(let[b,y]of r)b.setSize(Math.ceil(s*y),Math.ceil(o*y));a(h);let f=document.createElement("canvas");f.width=s,f.height=o;let m=f.getContext("2d"),_=m.createImageData(s,o),g=new Uint8Array(_.data.buffer);if(e.readRenderTargetPixels(h,0,0,s,o,g),!g[3])throw new Error("未能读取花朵画面");let p=s*4,E=new Uint8Array(p);for(let b=0;b<o/2;b++){let y=b*p,A=(o-1-b)*p;E.set(g.subarray(y,y+p)),g.copyWithin(y,A,A+p),g.set(E,A)}return m.putImageData(_,0,0),f}finally{e.setRenderTarget(l),h.dispose(),r.forEach(([f],m)=>f.setSize(...d[m])),t.copy(u),i.copy(c)}}var n0="uniform sampler2D picture,depths;uniform sampler2D openingImage;uniform float dissolve;uniform vec2 resolution;uniform float light,peak,charge,aperture,focusDepth;uniform vec3 pointer;uniform vec2 halo;uniform float frost;uniform float magnification;uniform float glowLevel,coreLevel,exposureLevel;uniform vec3 petalColor,tipColor,rimColor;varying vec2 vUv;vec3 a(float size){vec2 d=.45*exp2(size)/resolution;return.25*(texture2DLodEXT(picture,vUv+d,size).rgb+texture2DLodEXT(picture,vUv-d,size).rgb+texture2DLodEXT(picture,vUv+vec2(d.x,-d.y),size).rgb+texture2DLodEXT(picture,vUv+vec2(-d.x,d.y),size).rgb);}vec3 e(vec3 intensity,float level){return min(1.,level)+max(0.,level-1.)*max(vec3(0.),1.-intensity);}void main(){vec3 c=texture2D(picture,vUv).rgb;float s=max(-.8,log2(resolution.y/920.));float f=texture2D(depths,vUv).x;float h=42.5/(85.-84.5*f);float i=focusDepth;if(magnification*pointer.z>.01){float j=texture2D(depths,pointer.xy).x;if(j<.99998)i=mix(i,42.5/(85.-84.5*j),magnification*pointer.z);}float k=min(17.,max(0.,abs(h-i)-.38)*aperture);if(f>.99998)k=.47;if(k>.35){float level=clamp(log2(1.+k)+s,.2,5.4);c=mix(c,a(level),smoothstep(.35,2.3,k));}vec3 l=a(2.15+s),body=a(4.2+s),wide=a(6.5+s);vec3 m=l*l*.09+body*body*.16+wide*.086;float n=1.+.48*peak+.27*charge;c+=(1.-c)*m*n*e(m*n,glowLevel);vec2 d=(vUv-halo)*vec2(resolution.x/resolution.y,1.);float o=exp(-dot(d,d)*137.)*.48+exp(-dot(d,d)*32.)*.20;float p=exp(-length(d)*73.)+exp(-length(d*vec2(8.,130.)))*.27;vec3 q=.67*(tipColor-vec3(137.,207.,255.)/255.)+.33*(petalColor-vec3(234.,245.,255.)/255.);vec3 t=rimColor-vec3(198.,237.,255.)/255.;vec3 u=clamp(vec3(.066,.54,1.)+.95*q,0.,1.);vec3 v=clamp(vec3(.77,.98,1.)+.25*t+.24*q,0.,1.);vec3 w=u*o+v*p;c+=(1.-c)*w*frost*light*e(w*frost*light,coreLevel);c*=1.-.29*smoothstep(.38,.71,length(vUv-.5));float A=max(c.r,max(c.g,c.b));c*=exposureLevel/(1.+max(0.,exposureLevel-1.)*A);if(dissolve>0.){float B=sin(3.14159*dissolve);float C=log2(1.+resolution.y*.044*B*B);vec3 D=texture2DLodEXT(openingImage,vUv,C).rgb;c=mix(mix(c,a(C),smoothstep(.02,.61,B)),D,dissolve);c+=max(vec3(0.),vec3(.06,.14,.23)+.15*q)*B*B*(1.-c);}gl_FragColor=vec4(c,1.);}";function s0(e,{d:t=!1,p:i,f:r=0,lighting:a=qu(),m:n}={}){let s=new Nv({canvas:e,powerPreference:"high-performance",alpha:!1}),o=new Ih,l=new Kt(22,1,.5,85),u=new Mi;o.add(u);let c={...a.uniforms,light:{value:1},time:{value:0},peak:{value:0},charge:{value:0},openAmount:{value:.7},lamp:{value:new D},resolution:{value:new Re},behind:{value:null},capture:{value:!0},parallax:{value:new Re},pointer:{value:new D},seconds:{value:0},reflection:{value:null},focusDepth:{value:18},aperture:{value:0},magnification:{value:0},phase:{value:-1},frost:{value:1},branchAngle:{value:0},dropUv:{value:new D},halo:{value:new Re},sweep:{value:0},coreLight:{value:1},trail:{value:new D}},d=Hv(c),h=new Mi,f=kv(c),m=Ov(c),_=t0(m,c);h.add(m,d.group,_.mesh,$v(c)),o.add(Kv(c)),u.add(h,f,jv(c));let g=f.geometry.attributes.position,p=new D,E=new Ze,b=Math.tan(l.fov*Math.PI/360);function y(Z,V,q){f.updateWorldMatrix(!0,!1),E.makeRotationFromQuaternion(l.quaternion).transpose().multiply(f.matrixWorld);for(let $=0;$<g.count;$+=13){p.fromBufferAttribute(g,$).applyMatrix4(E);let xe=(.91+Math.sign(p.x)*V)*l.aspect,Y=1-Qe.smoothstep(Math.abs(p.x),.65,1.82),ee=p.y<0?.79-q-.2*Y:.88+q,ge=Math.max(Math.abs(p.x)/xe,Math.abs(p.y)/ee)/b;Z=Math.max(Z,ge+p.z)}return Z}let A=new Dt,C=new Dt(384,384),v=new Kt(22,1,.5,85),M=new D,w=new D,B=new Dt(1,1,{generateMipmaps:!0,minFilter:si,depthTexture:new Qi(1,1,$t),samples:s.capabilities.maxSamples>=4?4:0}),I=new tu(-1,1,1,-1,0,1),z=n&&new Dt(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:si}),K=-1,R=new Ot(new er(2,2),new Nt({uniforms:{...c,picture:{value:B.texture},depths:{value:B.depthTexture},openingImage:{value:null},dissolve:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:n0,depthWrite:!1,depthTest:!1}));R.frustumCulled=!1;let P=(Z=1)=>{let V=e.clientWidth,q=e.clientHeight,$=i??(t?1:Math.min(window.devicePixelRatio||1,2,Math.sqrt(4096e3/(V*q)))*Z);s.setSize(V*$,q*$,!1);let{width:xe,height:Y}=e;c.resolution.value.set(xe,Y),B.setSize(xe,Y),K=-1,A.setSize(Math.ceil(xe*.48),Math.ceil(Y*.48)),l.aspect=V/q,l.updateProjectionMatrix()};P();function W(Z,V,q){let $=[[A,.48],[B,1]];return a0(s,l,c.resolution.value,$,xe=>{let Y={...Z,time:0,open:1,bloom:1,light:1,peak:0,charge:0,seconds:0,motion:0,orbit:0,film:!1,phase:-1,sweep:0,frost:.66,dissolve:0},ee={...V,yaw:0,pitch:0,zoom:1,mx:0,my:0,e:0,t:0,n:0,sheet:0};O(Y,ee,xe)},q)}function O(Z,V,q=null){if(z&&Z.dissolve>0&&K!==a.revision){z.setSize(B.width,B.height);let se=n();O(se.state,se.view,z),K=a.revision}let{time:$,open:xe,peak:Y,light:ee,charge:ge,orbit:Ee,seconds:Me,motion:oe}=Z,{yaw:De,pitch:He,zoom:Te,mx:ut,my:mt,e:St}=V,ct=t?0:V.t*oe,Rt=(se,U,Q,me)=>ct*Qe.smoothstep(Me,se,U)*(1-Qe.smoothstep(Me,Q,me)),Tt=Z.film?0:Rt(2.6,5.45,6,10.7),st=Qe.smoothstep(c.dewLevel.value,0,1/18),it=t?0:st*(Z.film?Z.macro:Rt(16.1,18.46,19.05,20.8)),bt=Ee+ut*.48+1.98;c.lamp.value.set(Math.cos(bt),Math.sin(bt)+mt*.42,.53+.32*Math.sin(bt*1.9)).normalize(),c.time.value=$,c.light.value=ee,c.peak.value=Y,c.openAmount.value=xe,c.charge.value=ge,c.seconds.value=Me,c.phase.value=Z.phase??-1,c.sweep.value=Z.sweep??0,c.frost.value=Z.frost??.66+.075*Math.sin($*1.37)+.28*Y+.17*ge,c.coreLight.value=(c.frost.value+Y*.61)*c.coreLevel.value,c.pointer.value.set(ut*.5+.5,mt*.5+.5,St*oe),c.parallax.value.set(t?0:Math.sin(De)*.85+ut*.36,t?0:He+mt*.34),d.update(Z);let rt=1-Qe.smoothstep(l.aspect,.58,1.37),Bt=1-Qe.smoothstep(xe,.08,.53),F=t?.39:.268+He+mt*.036+Math.sin($*.35)*.018+.078*rt-.15*Bt;u.rotation.z=t?.025:De+ut*.069+Math.sin($*.27)*.051+.16*Tt,u.position.z=.026*Math.sin($*.92);let kt=.017*Math.sin($*.73)+.008*Math.sin($*1.21);h.rotation.y=-.123+.026*Math.sin($*.5)+kt,f.rotation.y=(t?.12:Z.film?.765:.66*rt)+kt*.37,c.branchAngle.value=f.rotation.y;let Xe=h.localToWorld(_.update(Z));l.position.set(0,-Math.cos(F),Math.sin(F)),l.lookAt(0,0,0);let ot=Qe.smoothstep(Te,1,2.5),ue=(.074-.035*rt)*Math.cos(De),Ke=Qe.smoothstep(-Math.sin(u.rotation.z),.36,1),we=.025-.15*rt-.226*Ke*(1-rt),Le=V.n||0,Mt=V.sheet||0,T=Math.max(19.55+rt*6+Z.bloom*.52,(24.4-rt*4-3.4*Bt)/(l.aspect*(1-Le))),x=t?18.45:Z.film?31.2-16.65*Z.o-2.35*Z.push-1.14*Y:y(T,ue,we),G=(.24+.41*rt)*Tt,ie=Qe.lerp(x,Math.max(x,54),Mt),J=Qe.lerp(ie/Te/(1+G),Z.film?5.36:4.35+rt*2.6,it);M.set(0,0,t?0:Z.film?1.03*Z.o:1.25*Tt).lerp(Xe,it),w.copy(l.position),l.position.multiplyScalar(J).add(M),l.projectionMatrix.elements[8]=t?.076:(Z.film?-.025:ue*(1-ot))*(1-it),l.projectionMatrix.elements[9]=t?.002:(Z.film?.032+.052*Z.push:we+.27*ot*Te)*(1-it),l.projectionMatrix.elements[8]+=Le,l.projectionMatrix.elements[9]=Qe.lerp(l.projectionMatrix.elements[9],-.44,Mt)+2*r,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),l.updateMatrixWorld(),p.copy(u.position).project(l),c.halo.value.set(.5+.5*p.x,.5+.5*p.y),p.copy(Xe).project(l),c.dropUv.value.set(.5+.5*p.x,.5+.5*p.y,Qe.smoothstep(Me,18.39,18.86)*(1-Qe.smoothstep(Me,19.45,20.18)));let le=p.set(0,0,1.83-.4*Bt).applyMatrix4(h.matrixWorld).lerp(Xe,it);c.focusDepth.value=w.dot(l.position)-w.dot(le),c.aperture.value=.34+.52*Tt+2.8*it+1.13*ot,c.magnification.value=ot*(1-it),c.capture.value=!0,c.behind.value=null,_.mesh.visible=!1,st>0&&Me>=16&&Me<20.25&&(v.position.copy(w).multiplyScalar(20),v.lookAt(0,0,.55),s.setRenderTarget(C),s.render(o,v)),s.setRenderTarget(A),s.render(o,l),c.capture.value=!1,c.behind.value=A.texture,c.reflection.value=C.texture,_.mesh.visible=!0,s.setRenderTarget(B),s.render(o,l),R.material.uniforms.dissolve.value=z?Z.dissolve??0:0,R.material.uniforms.openingImage.value=z&&Z.dissolve>0?z.texture:null,s.setRenderTarget(q),s.render(R,I)}return{resize:P,render:O,artwork:W}}var o0=class{constructor(e){yn(this,"enabled",!1),yn(this,"covered",!1),yn(this,"position",null),this.button=e,e.onclick=()=>this.i(!this.enabled),document.addEventListener("visibilitychange",()=>{document.hidden?this.stop():this.enabled&&this.ctx.resume().catch(()=>{})}),window.addEventListener("pagehide",()=>this.stop())}i(e){if(this.enabled=e,this.button.setAttribute("aria-pressed",String(e)),this.button.title=e?"关闭声音":"开启声音",this.button.setAttribute("aria-label",this.button.title),!e){this.stop(),this.position=null;return}this.cue();try{let t=this.ctx??(this.ctx=new AudioContext);t.resume().catch(()=>this.i(!1)),!this.loading&&!this.buffer&&(this.loading=fetch("assets/ephemeral-fx.a6c6e932efa8.mp3",{mode:"same-origin",credentials:"omit"}).then(i=>{if(!i.ok)throw new Error("Missing flower audio");return i.arrayBuffer()}).then(i=>t.decodeAudioData(i)).then(i=>{this.buffer=i}).catch(()=>this.i(!1)).finally(()=>{this.loading=null}))}catch{this.i(!1)}}stop(){if(!this.voice)return;let{source:e,volume:t}=this.voice,i=this.ctx.currentTime;this.voice=null,e.onended=null,t.gain.cancelScheduledValues(i),t.gain.setTargetAtTime(0,i,.006),e.stop(i+.04)}cover(e){this.covered=e,e&&this.stop()}cue(){this.stop(),this.enabled&&(this.position=.62)}update(e,t,i=!1,r=!0){if(!this.enabled||this.position===null)return;if(this.covered||i||document.hidden){this.stop();return}if(t!=null?this.position=.62+t:this.voice&&(this.position+=e),!this.buffer||this.ctx.state!=="running")return;if(this.position>=this.buffer.duration){this.stop(),this.position=null;return}let a=this.ctx,n=a.currentTime;if(this.voice&&Math.abs(n-this.voice.zero-this.position)>.38&&this.stop(),!this.voice){let o=a.createBufferSource(),l=a.createGain();o.buffer=this.buffer,o.connect(l).connect(a.destination),l.gain.setValueAtTime(0,n),this.voice={source:o,volume:l,zero:n-this.position},o.onended=()=>{this.voice?.source===o&&(this.voice=null,this.position=null)},o.start(n,this.position)}let s=r||this.position<19.08||this.position>20.88;this.voice.audible!==s&&(this.voice.audible=s,this.voice.volume.gain.setTargetAtTime(s?1:0,n,.006))}};function l0(e,t,i,r,a,n){let s,o,l,u=!1,c=!1,d,h=()=>{cancelAnimationFrame(l),s=null,document.body.classList.add("still"),e.hidden=!0};e.addEventListener("webglcontextlost",m=>{m.preventDefault(),h()});try{s=n()}catch{h()}function f(m){u||!s||(o(m),c=!0,l=requestAnimationFrame(f))}return{scene:s,snapshot:t.snapshot,start(m,_,g=!1){if(o=m,d=_,u=g,i.cover(u),!u)l=requestAnimationFrame(f);else try{m(performance.now(),!0)}catch{h()}},pause(m){m!==u&&(u=m,m?cancelAnimationFrame(l):s&&(d(),l=requestAnimationFrame(f)),i.cover(m))},artwork(m=!1){if(!s)return null;t.u();try{return s.artwork(r,a,m)}finally{(!u||!c)&&(s.render(r,a),c=!0)}},muted:()=>!i.enabled}}var Ur=e=>Math.min(1,Math.max(0,e));function u0(e,t,i){let r=a=>{let n=(a+e*6)%6,s=i*(1-t*Ur(Math.min(n,4-n)));return Math.round(s*255).toString(16).padStart(2,"0")};return("#"+r(5)+r(3)+r(1)).toUpperCase()}function c0(e,t){e.innerHTML=`
    <div class="rose-picker" role="group" aria-label="自定义颜色">
      <div class="rp-field" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100"
           aria-label="左右调节饱和度，上下调节明度"></div>
      <div class="rp-hue" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="360"
           aria-label="色相"></div>
      <label class="rp-value">
        <input type="text" aria-label="HEX 色值" autocomplete="off" autocapitalize="characters"
               spellcheck="false" maxlength="7" enterkeyhint="done">
      </label>
    </div>`;let i=e.firstElementChild,r=i.querySelector(".rp-field"),a=i.querySelector(".rp-hue"),n=i.querySelector("input"),s=0,o=0,l=1,u;function c(h){let f=u;u=u0(s,o,l),i.style.setProperty("--rp-color",u),i.style.setProperty("--rp-tone",`hsl(${360*s} 100% 50%)`),i.style.setProperty("--rp-h",`${100*s}%`),i.style.setProperty("--rp-s",`${100*o}%`),i.style.setProperty("--rp-y",`${100*(1-l)}%`),a.setAttribute("aria-valuenow",Math.round(360*s)),a.setAttribute("aria-valuetext",`${Math.round(360*s)}°`),r.setAttribute("aria-valuenow",Math.round(100*o)),r.setAttribute("aria-valuetext",`饱和度 ${Math.round(100*o)}%，明度 ${Math.round(100*l)}%`),n.value=u,n.removeAttribute("aria-invalid"),h&&f!==u&&t(u)}function d(h,f){let m=h.trim().replace(/^#/,"").toUpperCase();if(/^[0-9A-F]{3}$/.test(m)&&(m=m.replace(/./g,_=>_+_)),!/^[0-9A-F]{6}$/.test(m))return!1;if("#"+m!==u){let[_,g,p]=m.match(/../g).map(b=>parseInt(b,16)/255);l=Math.max(_,g,p);let E=l-Math.min(_,g,p);o=l?E/l:0,E&&(s=((l===_?(g-p)/E:l===g?2+(p-_)/E:4+(_-g)/E)+6)%6/6)}return c(f),!0}for(let h of[r,a]){let f=m=>{let _=h.getBoundingClientRect(),g=Ur((m.clientX-_.left)/_.width);h===r?(o=g,l=Ur(1-(m.clientY-_.top)/_.height)):s=g,c(!0)};h.onpointerdown=m=>{!m.isPrimary||m.button!==0||(m.preventDefault(),h.focus({preventScroll:!0}),h.setPointerCapture(m.pointerId),f(m))},h.onpointermove=m=>{h.hasPointerCapture(m.pointerId)&&f(m)},h.onkeydown=m=>{let _=+(m.key==="ArrowRight")-+(m.key==="ArrowLeft"),g=+(m.key==="ArrowUp")-+(m.key==="ArrowDown");if(!_&&!g)return;m.preventDefault();let p=m.shiftKey?10:1;h===r?(o=Ur(o+_*p/100),l=Ur(l+g*p/100)):s=Ur(s+(_+g)*p/360),c(!0)}}n.onfocus=()=>n.select(),n.oninput=()=>n.removeAttribute("aria-invalid"),n.onblur=()=>{d(n.value,!0)||c(!1)},n.onkeydown=h=>{h.isComposing||(h.key==="Escape"?(h.stopPropagation(),n.value=u,n.blur()):h.key==="Enter"&&(h.preventDefault(),d(n.value,!0)?n.blur():(n.setAttribute("aria-invalid","true"),n.select())))};for(let h of["pointerdown","pointermove","pointerup","click","keydown"])i.addEventListener(h,f=>{f.key!=="Escape"&&f.stopPropagation()});return c(!1),{set:h=>d(h,!1)}}var wt=e=>document.getElementById(e),Yu=matchMedia("(max-width: 780px) and (orientation: portrait)");function h0(e,t,i){let r=wt("atelier"),a=wt("palette"),n=wt("cycle-colors"),s=r.querySelector(".panel-body"),o={},l={},u=i.viewer?null:ju(),c={...i.look?ju(i.look)||ga:u||ga},d=qu(c),h=null,f=!1,m=0,_,g=0,p=0;function E(P){f=P,n.setAttribute("aria-pressed",String(P)),a.classList.toggle("cycling",P),m=7}function b(){let P=tr.findIndex(O=>oo(c,O.values)),W=oo(c,u);wt("look-name").textContent=tr[P]?.name||(W?"我的配色":"自定义"),B.forEach((O,Z)=>O.setAttribute("aria-pressed",String(P===Z))),wt("recall").hidden=!u,wt("recall").setAttribute("aria-pressed",String(!!W))}function y(P){let W=c[P];if(P in o)o[P].style.setProperty("--color",W),o[P].querySelector("code").textContent=W;else{let O=l[P];O.value=W,O.style.setProperty("--fill",W+"%"),O.nextElementSibling.value=W+"%",O.setAttribute("aria-valuetext",W+"%")}}function A(P,W){E(!1),c[P]=W,d.set(P,W),y(P),b()}let C=wt("color-editor"),v=c0(C,P=>{h&&A(h,P)});function M(P){h&&o[h].setAttribute("aria-expanded","false"),h=h===P?null:P,C.hidden=!h,h&&(E(!1),o[h].setAttribute("aria-expanded","true"),v.set(c[h]),C.scrollIntoView({block:"nearest"}))}function w(P,W=!1){W||E(!1),M(null),c={...P},d.blend(c,t.matches);for(let O of Object.keys(c))y(O);b()}let B=tr.map(({name:P,values:W})=>{let O=document.createElement("button");return O.title=P,O.setAttribute("aria-label",P),O.style.cssText=`--base:${W.petalColor};--tip:${W.tipColor};--rim:${W.rimColor}`,O.innerHTML="<i></i>",O.onclick=()=>w(W),wt("looks").append(O),O});B.at(-1).className="aurora";for(let[P,W]of Object.entries(Ir)){let O=document.createElement("button");O.innerHTML=`<i></i><span>${W}</span><code></code>`,O.setAttribute("aria-controls","color-editor"),O.setAttribute("aria-expanded","false"),O.onclick=()=>M(P),o[P]=O,wt("tones").append(O),y(P)}for(let[P,[W]]of Object.entries(so)){let O=["moonLevel","mistLevel","exposureLevel"].includes(P)?"environment-controls":P.startsWith("dew")?"dew-controls":"material-controls",Z=document.createElement("div");Z.className="light-level",Z.innerHTML=`<label for="${P}">${W}</label><input id="${P}" type="range" min="0" max="100"><output for="${P}"></output>`,wt(O).append(Z);let V=l[P]=wt(P);V.oninput=()=>A(P,V.valueAsNumber),V.onpointerdown=()=>E(!1),y(P)}b(),E(i.autoCycle===!0);for(let P of r.querySelectorAll("details"))P.ontoggle=()=>{P.open&&(M(null),P.scrollIntoView({block:"nearest"}))};n.onclick=()=>{M(null),E(!f),f&&(I(),s.scrollTop=0)};function I(){let P=tr.findIndex(W=>oo(W.values,c));w(tr[(P+1)%tr.length].values,!0),m=7+(t.matches?0:1.5)}function z(P){clearTimeout(_),wt("save-message").textContent=P,_=setTimeout(()=>{wt("save-message").textContent=""},1800)}wt("save").onclick=()=>{E(!1);try{r0(c),u={...c},b(),z("配色已保存")}catch{z("当前浏览器未允许保存")}},wt("recall").onclick=()=>{u&&w(u)},wt("restore").onclick=()=>{w(ga),s.scrollTop=0};function K(){g=r.hidden||Yu.matches?0:Math.min(.49,(innerWidth-r.offsetLeft)/innerWidth),p=r.hidden||!Yu.matches?0:1}function R(P){P||M(null),r.hidden=!P,a.setAttribute("aria-expanded",String(P)),document.body.classList.toggle("grading",P),P?s.scrollTop=0:a.focus({preventScroll:!0}),K(),e()}return a.onclick=()=>R(r.hidden),wt("close-panel").onclick=()=>R(!1),window.addEventListener("resize",K),window.addEventListener("keydown",P=>{P.key!=="Escape"||r.hidden||(P.preventDefault(),h?(o[h].focus(),M(null)):R(!1))}),{lighting:d,snapshot:()=>({look:{...c},autoCycle:f}),u(){d.blend(c,!0)},update(P,W,O){f&&!O&&(m-=P,m<=0&&I()),(!f||!O)&&d.advance(P);let Z=t.matches?1:1-Math.exp(-P*11);W.n=Ku(W.n||0,g,Z),W.sheet=Ku(W.sheet||0,p,Z)}}}function Ku(e,t,i){return Math.abs(e-t)<1e-4?t:e+i*(t-e)}var Dr=e=>document.getElementById(e),fi=Dr("stage"),Vi=Dr("bloom"),d0=Dr("sound"),uo=Dr("screen"),Or=matchMedia("(prefers-reduced-motion: reduce)"),co=new o0(d0),Ju=!1,ir=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),mi=(e,t,i)=>{let r=ir((i-e)/(t-e));return r*r*(3-2*r)},rr={yaw:0,pitch:0,zoom:1,mx:0,my:0,e:0,t:1},et={...rr},Fr=.81,Et={time:0,open:Fr,light:1,peak:0,charge:0,orbit:0},ho=25,dt="idle",Wi=0,Ri=0,po=0,mn,gn=!1;function Br(e){dt=e,Et.paused=e==="paused",zr();let t={idle:"长按绽放",hold:"松开绽放",playing:"暂停",paused:"继续绽放"}[dt];Vi.dataset.mode=dt,Vi.setAttribute("aria-label",t)}function fo(){dt==="idle"&&Br("hold")}function mo(){clearTimeout(mn),!(dt!=="hold"&&dt!=="idle")&&(po=Ri,Wi=0,et.t=1,co.cue(),Br("playing"))}function Zu(){dt==="playing"?Br("paused"):dt==="paused"?Br("playing"):mo()}function _a(){clearTimeout(mn),dt==="hold"&&Br("idle")}function p0(e,t){if(dt==="paused")return;let i=Or.matches?.08:1;Et.time+=e*i,Et.motion=Or.matches?0:1;let r=0;if(dt==="playing"){Wi=t??Wi+e;let a=Wi;r=ir(a/ho);let n=po+(1-po)*mi(0,1.8,a),s=mi(2.45,14.4,a),o=mi(22.65,23.65,a);Et.open=Fr*(1-n)+.03*n+.97*s-(1-Fr)*o,Et.light=(1-.39*n*(1-mi(2.6,8,a)))*(1-mi(20.05,22.6,a)+mi(23.55,ho,a)),Et.peak=mi(13.6,15.5,a)*(1-mi(16.55,19.4,a)),Ri=n*(1-mi(2.4,7,a)),Et.orbit+=e*.3*i,Wi>=ho&&Br("idle")}else Ri=ir(Ri+e*(dt==="hold"?.74:-1.7)),Et.open=Fr-(Fr-.03)*Ri,Et.light=1-.39*Ri,Et.orbit+=e*(.23*i+.36*Ri),r=Ri;Et.seconds=dt==="playing"?Wi:0,Et.bloom=mi(Fr,1,Et.open),Et.charge=Ri,Vi.style.setProperty("--progress",1-r)}var gi=new Map,xa=!1,vn=0,$u=()=>{let[e,t]=gi.values();return Math.hypot(e.x-t.x,e.y-t.y)};fi.addEventListener("pointerdown",e=>{e.button===0&&(e.isTrusted&&fi.setPointerCapture(e.pointerId),et.e=1,gi.set(e.pointerId,{x:e.clientX,y:e.clientY}),gi.size===1?(xa=!1,dt==="idle"&&!Ju&&(mn=setTimeout(fo,180))):(_a(),xa=!0,vn=$u()))}),fi.addEventListener("pointermove",e=>{Or.matches||(et.mx=e.clientX/innerWidth*2-1,et.my=1-e.clientY/innerHeight*2,et.e=1);let t=gi.get(e.pointerId);if(!t)return;let i=e.clientX-t.x,r=e.clientY-t.y;if(!(!xa&&Math.hypot(i,r)<7))if(xa=!0,et.t=0,_a(),t.x=e.clientX,t.y=e.clientY,gi.size>=2){let a=$u();vn>0&&(et.zoom=ir(et.zoom*a/vn,.64,2.9)),vn=a}else et.yaw+=i*.008,et.pitch=ir(et.pitch+r*.005,-.97,.815)}),fi.addEventListener("pointerup",e=>{gi.delete(e.pointerId)&&(e.pointerType==="touch"&&!gi.size&&(et.e=0),clearTimeout(mn),dt==="hold"&&!xa&&mo())}),fi.addEventListener("pointercancel",e=>{gi.delete(e.pointerId),et.e=0,_a()}),fi.addEventListener("pointerleave",()=>{et.e=0}),fi.addEventListener("wheel",e=>{e.preventDefault(),et.t=0,et.zoom=ir(et.zoom*Math.exp(-e.deltaY*(e.deltaMode?.04:.0012)),.64,2.9)},{passive:!1}),fi.oncontextmenu=e=>e.preventDefault(),Dr("reset").onclick=()=>{et.t=0,et.yaw=Math.round(rr.yaw/(Math.PI*2))*Math.PI*2,et.zoom=1,et.pitch=et.mx=et.my=0},Vi.onpointerdown=e=>{e.button===0&&(e.isTrusted&&Vi.setPointerCapture(e.pointerId),fo())},Vi.onpointercancel=_a,Vi.onclick=Zu,Vi.oncontextmenu=e=>e.preventDefault(),window.addEventListener("keydown",e=>{document.getElementById("flowerPostcard")||e.code!=="Space"||e.target.closest("button:not(#bloom),#atelier,input,textarea,select,dialog,#shareModal")||(e.preventDefault(),e.repeat||(gn=!0,fo()))}),window.addEventListener("keyup",e=>{e.code==="Space"&&gn&&(e.preventDefault(),gn=!1,Zu())}),window.addEventListener("blur",()=>{gi.clear(),gn=!1,_a()});function f0(e,t,i){e.setAttribute("aria-pressed",t),e.setAttribute("aria-label",i),e.title=i}var Qu;function zr(){if(Ju||(document.body.classList.remove("immersive"),window.clearTimeout(Qu),dt==="hold"||dt==="paused"||Or.matches||!Dr("atelier").hidden))return;let e=document.fullscreenElement||dt==="playing"?2600:9e3;Qu=setTimeout(()=>{!document.querySelector("button:focus-visible")&&!gi.size&&document.body.classList.add("immersive")},e)}for(let e of["pointermove","pointerdown","pointerup","keydown","focusin","wheel"])document.addEventListener(e,zr,{passive:!0});uo.hidden=!document.fullscreenEnabled,uo.onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()},document.addEventListener("fullscreenchange",()=>{let e=!!document.fullscreenElement;f0(uo,e,e?"退出全屏":"全屏"),zr()}),window.$36=function(e){let t=h0(zr,Or,e),i=l0(fi,t,co,Et,rr,()=>s0(fi,{lighting:t.lighting})),{scene:r}=i;if(!r)return i;zr();let a=performance.now(),n=1,s=0,o=a;function l(){r.resize(n),o=performance.now(),s=0}window.addEventListener("resize",l),document.addEventListener("visibilitychange",()=>{a=o=performance.now(),s=0});function u(c,d=!1){let h=d?0:ir((c-a)/1e3,0,.25);a=c,!document.hidden&&c-o>2400&&(s*1e3/(c-o)<28&&n>.6&&(n=Math.max(.6,n*.8),l()),s=0,o=c),s++,t.update(h,rr,Et.paused),p0(h);for(let f in et)rr[f]+=(et[f]-rr[f])*(1-Math.exp(-h*8));co.update(h,dt==="playing"?Wi:null,Et.paused||dt==="hold",t.lighting.uniforms.dewLevel.value>0),r.render(Et,rr),d||document.body.classList.toggle("in-bloom",dt==="idle"||Wi>=13.6)}return i.start(u,()=>{a=o=performance.now(),s=0},e.viewer),i.unfurl=()=>{Or.matches?zr():mo()},i}})();

};
