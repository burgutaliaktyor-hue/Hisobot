var D3=(()=>{var Yl=Object.defineProperty;var md=Object.getOwnPropertyDescriptor;var gd=Object.getOwnPropertyNames;var xd=Object.prototype.hasOwnProperty;var _d=(i,t)=>{for(var e in t)Yl(i,e,{get:t[e],enumerable:!0})},yd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of gd(t))!xd.call(i,s)&&s!==e&&Yl(i,s,{get:()=>t[s],enumerable:!(n=md(t,s))||n.enumerable});return i};var vd=i=>yd(Yl({},"__esModule",{value:!0}),i);var Z_={};_d(Z_,{futbol:()=>q_,ilon:()=>V_,penalti:()=>G_,pes:()=>Y_,robot:()=>H_,sahna:()=>Ts,suhbatdosh:()=>W_,yuzRasm:()=>X_});var Pu=0,zc=1,Lu=2;var ys=1,Du=2,lr=3,ts=0,dn=1,ke=2,vs=0,cr=1,la=2,kc=3,Gc=4,Nu=5;var Ms=100,Uu=101,Fu=102,Ou=103,Bu=104,zu=200,ku=201,Gu=202,Vu=203,Vc=204,Hc=205,Hu=206,Wu=207,qu=208,Xu=209,Yu=210,Zu=211,Ju=212,$u=213,Ku=214,ho=0,uo=1,fo=2,qs=3,po=4,mo=5,go=6,xo=7,Jo=0,ju=1,Qu=2,$n=0,Wc=1,qc=2,Xc=3,ca=4,Yc=5,Zc=6,Jc=7,wc="attached",tf="detached",$c=300,Oi=301,es=302,ha=303,ua=304,xn=1e3,pi=1001,_o=1002,nn=1003,$o=1004;var Kc=1005;var Ln=1006,ef=1007;var Bi=1008;var Bn=1009,jc=1010,Qc=1011,hr=1012,Ko=1013,li=1014,zn=1015,Xn=1016,jo=1017,Qo=1018,Ss=1020,th=35902,eh=35899,nh=1021,ih=1022,Kn=1023,mi=1026,Mi=1027,tl=1028,el=1029,ns=1030,nl=1031;var il=1033,fa=33776,da=33777,pa=33778,ma=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37488,fl=37489,ga=37490,dl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,yl=37813,vl=37814,Ml=37815,Sl=37816,bl=37817,Tl=37818,wl=37819,Al=37820,El=37821,Rl=36492,Cl=36494,Il=36495,Pl=36283,Ll=36284,xa=36285,Dl=36286;var Or=2300,yo=2301,oo=2302,Ac=2303,Ec=2400,Rc=2401,Cc=2402;var nf=3200;var _a=0,sf=1,zi="",$e="srgb",Br="srgb-linear",zr="linear",ze="srgb";var lo=7680;var rf=519,af=512,of=513,lf=514,sh=515,cf=516,hf=517,rh=518,ah=519,oh=35044;var lh="300 es",Zn=2e3,Xs=2001;function Md(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Sd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sd.Float16Array=Float16Array);function bd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uf(){let i=Ys("canvas");return i.style.display="block",i}var Fh={},Zs=null;function kr(...i){let t="THREE."+i.shift();Zs?Zs("log",t,...i):console.log(t,...i)}function ff(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ue(...i){i=ff(i);let t="THREE."+i.shift();if(Zs)Zs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=ff(i);let t="THREE."+i.shift();if(Zs)Zs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Jn(...i){let t=i.join(" ");t in Fh||(Fh[t]=!0,ue(...i))}function df(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pf={[ho]:ho,[fo]:go,[po]:po,[qs]:mo,[uo]:uo,[go]:fo,[xo]:xo,[mo]:qs},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,vo=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function Td(i,t){return(i%t+t)%t}function Jl(i,t,e){return(1-e)*i+e*t}function Nl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ul(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],p=n[s+3],d=r[a+0],g=r[a+1],y=r[a+2],S=r[a+3];if(p!==S||l!==d||c!==g||f!==y){let x=l*d+c*g+f*y+p*S;x<0&&(d=-d,g=-g,y=-y,S=-S,x=-x);let _=1-o;if(x<.9995){let b=Math.acos(x),R=Math.sin(b);_=Math.sin(_*b)/R,o=Math.sin(o*b)/R,l=l*_+d*o,c=c*_+g*o,f=f*_+y*o,p=p*_+S*o}else{l=l*_+d*o,c=c*_+g*o,f=f*_+y*o,p=p*_+S*o;let b=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=b,c*=b,f*=b,p*=b}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],p=r[a],d=r[a+1],g=r[a+2],y=r[a+3];return t[e]=o*y+f*p+l*g-c*d,t[e+1]=l*y+f*d+c*p-o*g,t[e+2]=c*y+f*g+o*d-l*p,t[e+3]=f*y-o*p-l*d-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),p=o(r/2),d=l(n/2),g=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=d*f*p+c*g*y,this._y=c*g*p-d*f*y,this._z=c*f*y+d*g*p,this._w=c*f*p-d*g*y;break;case"YXZ":this._x=d*f*p+c*g*y,this._y=c*g*p-d*f*y,this._z=c*f*y-d*g*p,this._w=c*f*p+d*g*y;break;case"ZXY":this._x=d*f*p-c*g*y,this._y=c*g*p+d*f*y,this._z=c*f*y+d*g*p,this._w=c*f*p-d*g*y;break;case"ZYX":this._x=d*f*p-c*g*y,this._y=c*g*p+d*f*y,this._z=c*f*y-d*g*p,this._w=c*f*p+d*g*y;break;case"YZX":this._x=d*f*p+c*g*y,this._y=c*g*p+d*f*y,this._z=c*f*y-d*g*p,this._w=c*f*p-d*g*y;break;case"XZY":this._x=d*f*p-c*g*y,this._y=c*g*p-d*f*y,this._z=c*f*y+d*g*p,this._w=c*f*p+d*g*y;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],p=e[10],d=n+o+p;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(f-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>p){let g=2*Math.sqrt(1+n-o-p);this._w=(f-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>p){let g=2*Math.sqrt(1+o-n-p);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+f)/g}else{let g=2*Math.sqrt(1+p-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*f,this.y=n+l*f+o*c-r*p,this.z=s+l*p+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new X,Oh=new Vn,Me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],p=n[7],d=n[2],g=n[5],y=n[8],S=s[0],x=s[3],_=s[6],b=s[1],R=s[4],M=s[7],C=s[2],v=s[5],u=s[8];return r[0]=a*S+o*b+l*C,r[3]=a*x+o*R+l*v,r[6]=a*_+o*M+l*u,r[1]=c*S+f*b+p*C,r[4]=c*x+f*R+p*v,r[7]=c*_+f*M+p*u,r[2]=d*S+g*b+y*C,r[5]=d*x+g*R+y*v,r[8]=d*_+g*M+y*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*a-o*c,d=o*l-f*r,g=c*r-a*l,y=e*p+n*d+s*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return t[0]=p*S,t[1]=(s*c-f*n)*S,t[2]=(o*n-s*a)*S,t[3]=d*S,t[4]=(f*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=g*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new Me,Bh=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){let i={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ze&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ze&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Br]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var De=wd();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ws,Mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=Ys("canvas")),ws.width=t.width,ws.height=t.height;let s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ad=0,Js=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jl(s[a].image)):r.push(jl(s[a]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var Ed=0,Ql=new X,An=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=Ln,a=Bi,o=Kn,l=Bn,c=i.DEFAULT_ANISOTROPY,f=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ki(),this.name="",this.source=new Js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xn:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xn:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=$c;An.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],p=l[8],d=l[1],g=l[5],y=l[9],S=l[2],x=l[6],_=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-S)<.01&&Math.abs(y-x)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+S)<.1&&Math.abs(y+x)<.1&&Math.abs(c+g+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,M=(g+1)/2,C=(_+1)/2,v=(f+d)/4,u=(p+S)/4,T=(y+x)/4;return R>M&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=v/n,r=u/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=u/r,s=T/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-y)*(x-y)+(p-S)*(p-S)+(d-f)*(d-f));return Math.abs(b)<.001&&(b=1),this.x=(x-y)/b,this.y=(p-S)/b,this.z=(d-f)/b,this.w=Math.acos((c+g+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Js(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends So{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,f,p,d,g,y,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,p,d,g,y,S,x)}set(t,e,n,s,r,a,o,l,c,f,p,d,g,y,S,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=f,_[10]=p,_[14]=d,_[3]=g,_[7]=y,_[11]=S,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),a=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=a*f,g=a*p,y=o*f,S=o*p;e[0]=l*f,e[4]=-l*p,e[8]=c,e[1]=g+y*c,e[5]=d-S*c,e[9]=-o*l,e[2]=S-d*c,e[6]=y+g*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*f,g=l*p,y=c*f,S=c*p;e[0]=d+S*o,e[4]=y*o-g,e[8]=a*c,e[1]=a*p,e[5]=a*f,e[9]=-o,e[2]=g*o-y,e[6]=S+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*f,g=l*p,y=c*f,S=c*p;e[0]=d-S*o,e[4]=-a*p,e[8]=y+g*o,e[1]=g+y*o,e[5]=a*f,e[9]=S-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*f,g=a*p,y=o*f,S=o*p;e[0]=l*f,e[4]=y*c-g,e[8]=d*c+S,e[1]=l*p,e[5]=S*c+d,e[9]=g*c-y,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,g=a*c,y=o*l,S=o*c;e[0]=l*f,e[4]=S-d*p,e[8]=y*p+g,e[1]=p,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=g*p+y,e[10]=d-S*p}else if(t.order==="XZY"){let d=a*l,g=a*c,y=o*l,S=o*c;e[0]=l*f,e[4]=-p,e[8]=c*f,e[1]=d*p+S,e[5]=a*f,e[9]=g*p-y,e[2]=y*p-g,e[6]=o*f,e[10]=S*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rd,t,Cd)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Hi.crossVectors(n,kn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Hi.crossVectors(n,kn)),Hi.normalize(),Ea.crossVectors(kn,Hi),s[0]=Hi.x,s[4]=Ea.x,s[8]=kn.x,s[1]=Hi.y,s[5]=Ea.y,s[9]=kn.y,s[2]=Hi.z,s[6]=Ea.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],p=n[5],d=n[9],g=n[13],y=n[2],S=n[6],x=n[10],_=n[14],b=n[3],R=n[7],M=n[11],C=n[15],v=s[0],u=s[4],T=s[8],L=s[12],A=s[1],N=s[5],G=s[9],U=s[13],q=s[2],K=s[6],Q=s[10],j=s[14],H=s[3],Y=s[7],nt=s[11],Mt=s[15];return r[0]=a*v+o*A+l*q+c*H,r[4]=a*u+o*N+l*K+c*Y,r[8]=a*T+o*G+l*Q+c*nt,r[12]=a*L+o*U+l*j+c*Mt,r[1]=f*v+p*A+d*q+g*H,r[5]=f*u+p*N+d*K+g*Y,r[9]=f*T+p*G+d*Q+g*nt,r[13]=f*L+p*U+d*j+g*Mt,r[2]=y*v+S*A+x*q+_*H,r[6]=y*u+S*N+x*K+_*Y,r[10]=y*T+S*G+x*Q+_*nt,r[14]=y*L+S*U+x*j+_*Mt,r[3]=b*v+R*A+M*q+C*H,r[7]=b*u+R*N+M*K+C*Y,r[11]=b*T+R*G+M*Q+C*nt,r[15]=b*L+R*U+M*j+C*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],d=t[10],g=t[14],y=t[3],S=t[7],x=t[11],_=t[15],b=l*g-c*d,R=o*g-c*p,M=o*d-l*p,C=a*g-c*f,v=a*d-l*f,u=a*p-o*f;return e*(S*b-x*R+_*M)-n*(y*b-x*C+_*v)+s*(y*R-S*C+_*u)-r*(y*M-S*v+x*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],d=t[10],g=t[11],y=t[12],S=t[13],x=t[14],_=t[15],b=e*o-n*a,R=e*l-s*a,M=e*c-r*a,C=n*l-s*o,v=n*c-r*o,u=s*c-r*l,T=f*S-p*y,L=f*x-d*y,A=f*_-g*y,N=p*x-d*S,G=p*_-g*S,U=d*_-g*x,q=b*U-R*G+M*N+C*A-v*L+u*T;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/q;return t[0]=(o*U-l*G+c*N)*K,t[1]=(s*G-n*U-r*N)*K,t[2]=(S*u-x*v+_*C)*K,t[3]=(d*v-p*u-g*C)*K,t[4]=(l*A-a*U-c*L)*K,t[5]=(e*U-s*A+r*L)*K,t[6]=(x*M-y*u-_*R)*K,t[7]=(f*u-d*M+g*R)*K,t[8]=(a*G-o*A+c*T)*K,t[9]=(n*A-e*G-r*T)*K,t[10]=(y*v-S*M+_*b)*K,t[11]=(p*M-f*v-g*b)*K,t[12]=(o*L-a*N-l*T)*K,t[13]=(e*N-n*L+s*T)*K,t[14]=(S*R-y*C-x*b)*K,t[15]=(f*C-p*R+d*b)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,p=o+o,d=r*c,g=r*f,y=r*p,S=a*f,x=a*p,_=o*p,b=l*c,R=l*f,M=l*p,C=n.x,v=n.y,u=n.z;return s[0]=(1-(S+_))*C,s[1]=(g+M)*C,s[2]=(y-R)*C,s[3]=0,s[4]=(g-M)*v,s[5]=(1-(d+_))*v,s[6]=(x+b)*v,s[7]=0,s[8]=(y+R)*u,s[9]=(x-b)*u,s[10]=(1-(d+S))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),l=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);let c=1/a,f=1/o,p=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=f,ti.elements[5]*=f,ti.elements[6]*=f,ti.elements[8]*=p,ti.elements[9]*=p,ti.elements[10]*=p,e.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Zn,l=!1){let c=this.elements,f=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),g=(n+s)/(n-s),y,S;if(l)y=r/(a-r),S=a*r/(a-r);else if(o===Zn)y=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Xs)y=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Zn,l=!1){let c=this.elements,f=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),g=-(n+s)/(n-s),y,S;if(l)y=1/(a-r),S=a/(a-r);else if(o===Zn)y=-2/(a-r),S=-(a+r)/(a-r);else if(o===Xs)y=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new X,ti=new ye,Rd=new X(0,0,0),Cd=new X(1,1,1),Hi=new X,Ea=new X,kn=new X,kh=new ye,Gh=new Vn,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,g),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Id=0,Vh=new X,Es=new Vn,wi=new ye,Ra=new X,Sr=new X,Pd=new X,Ld=new Vn,Hh=new X(1,0,0),Wh=new X(0,1,0),qh=new X(0,0,1),Xh={type:"added"},Dd={type:"removed"},Rs={type:"childadded",child:null},tc={type:"childremoved",child:null},ec=!0,nc=!0,je=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Un,n=new Vn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Me}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=ec,this.matrixWorldAutoUpdate=nc,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Hh,t)}rotateY(t){return this.rotateOnAxis(Wh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Vh.copy(t).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hh,t)}translateY(t){return this.translateOnAxis(Wh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Sr,Ra,this.up):wi.lookAt(Ra,Sr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(wi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dd),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,Pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),p=a(t.shapes),d=a(t.skeletons),g=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ec}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ec=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc=t}};je.DEFAULT_UP=new X(0,1,0);var en=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nd={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let x=e.getJointPose(S,n),_=this._getHandJoint(c,S);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=f.position.distanceTo(p.position),g=.02,y=.005;c.inputState.pinching&&d>g+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=g-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},as={h:0,s:0,l:0};function ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=Td(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ic(a,r,t+1/3),this.g=ic(a,r,t),this.b=ic(a,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=xf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return De.workingToColorSpace(Tn.copy(this),t),Math.round(Re(Tn.r*255,0,255))*65536+Math.round(Re(Tn.g*255,0,255))*256+Math.round(Re(Tn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=f<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=$e){De.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(as),ei.s===0&&(ei.h=as.h),as.s===0&&(as.h=ei.h);let n=Jl(ei.h,as.h,e),s=Jl(ei.s,as.s,e),r=Jl(ei.l,as.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new ee;ee.NAMES=xf;var fs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xi=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new X,Ai=new X,sc=new X,Ei=new X,Cs=new X,Is=new X,Yh=new X,rc=new X,ac=new X,oc=new X,lc=new Fe,cc=new Fe,hc=new Fe,js=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Ai.subVectors(n,e),sc.subVectors(t,e);let a=ni.dot(ni),o=ni.dot(Ai),l=ni.dot(sc),c=Ai.dot(Ai),f=Ai.dot(sc),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,g=(c*l-o*f)*d,y=(a*f-o*l)*d;return r.set(1-g-y,y,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(t,e),cc.fromBufferAttribute(t,n),hc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(lc,r.x),a.addScaledVector(cc,r.y),a.addScaledVector(hc,r.z),a}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Ai.subVectors(t,e),ni.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ni.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,n),Is.subVectors(r,n),rc.subVectors(t,n);let l=Cs.dot(rc),c=Is.dot(rc);if(l<=0&&c<=0)return e.copy(n);ac.subVectors(t,s);let f=Cs.dot(ac),p=Is.dot(ac);if(f>=0&&p<=f)return e.copy(s);let d=l*p-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Cs,a);oc.subVectors(t,r);let g=Cs.dot(oc),y=Is.dot(oc);if(y>=0&&g<=y)return e.copy(r);let S=g*c-l*y;if(S<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(n).addScaledVector(Is,o);let x=f*y-g*p;if(x<=0&&p-f>=0&&g-y>=0)return Yh.subVectors(r,s),o=(p-f)/(p-f+(g-y)),e.copy(s).addScaledVector(Yh,o);let _=1/(x+S+d);return a=S*_,o=d*_,e.copy(n).addScaledVector(Cs,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(br),Ia.subVectors(this.max,br),Ps.subVectors(t.a,br),Ls.subVectors(t.b,br),Ds.subVectors(t.c,br),!uc(Ud,Ps,Ls,Ds,Ia)))return!1;Wi.subVectors(Ls,Ps),qi.subVectors(Ds,Ls),os.subVectors(Ps,Ds);let e=[0,-Wi.z,Wi.y,0,-qi.z,qi.y,0,-os.z,os.y,Wi.z,0,-Wi.x,qi.z,0,-qi.x,os.z,0,-os.x,-Wi.y,Wi.x,0,-qi.y,qi.x,0,-os.y,os.x,0];return uc(e,Ps,Ls,Ds,Ia)?(Pa.crossVectors(Wi,qi),e=[Pa.x,Pa.y,Pa.z],uc(e,Ps,Ls,Ds,Ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new X,new X,new X,new X,new X,new X,new X,new X],ii=new X,Ca=new si,Ps=new X,Ls=new X,Ds=new X,Wi=new X,qi=new X,os=new X,br=new X,Ia=new X,Pa=new X,ls=new X,Ud=[1,0,0,0,1,0,0,0,1];function uc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ls.fromArray(i,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),f=n.dot(ls);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var ln=new X,La=new Ut,Fd=0,be=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oh,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Ul(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gf(t,this.array)}};var Vr=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hr=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Od=new si,Tr=new X,fc=new X,ri=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Od.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(fc)),this.expandByPoint(Tr.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bd=0,Yn=new ye,dc=new je,Ns=new X,Gn=new si,wr=new si,fi=new X,Da=new X,Na=new X,Ie=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Md(t)?Hr:Vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Da.addVectors(this.boundingBox.min,Gn.min),Na.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(Da),this.boundingBox.expandByPoint(Na)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Da.addVectors(Gn.min,wr.min),Na.addVectors(Gn.max,wr.max),Gn.expandByPoint(Da),Gn.expandByPoint(Na)):(Gn.expandByPoint(wr.min),Gn.expandByPoint(wr.max))}Gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)fi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)fi.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),fi.add(Ns)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new X,l[L]=new X;let f=new X,p=new X,d=new X,g=new Ut,y=new Ut,S=new Ut,x=new X,_=new X;function b(L,A,N){c[L]=c[A]=c[N]=1,f.fromBufferAttribute(n,L),p.fromBufferAttribute(n,A),d.fromBufferAttribute(n,N),g.fromBufferAttribute(r,L),y.fromBufferAttribute(r,A),S.fromBufferAttribute(r,N),p.sub(f),d.sub(f),y.sub(g),S.sub(g);let G=1/(y.x*S.y-S.x*y.y);isFinite(G)&&(x.copy(p).multiplyScalar(S.y).addScaledVector(d,-y.y).multiplyScalar(G),_.copy(d).multiplyScalar(y.x).addScaledVector(p,-S.x).multiplyScalar(G),o[L].add(x),o[A].add(x),o[N].add(x),l[L].add(_),l[A].add(_),l[N].add(_))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let L=0,A=R.length;L<A;++L){let N=R[L],G=N.start,U=N.count;for(let q=G,K=Math.min(t.count,G+U);q<K;q+=3)b(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let M=new X,C=new X,v=new X,u=new X;function T(L){v.fromBufferAttribute(s,L),u.copy(v);let A=o[L];M.copy(A),M.sub(v.multiplyScalar(v.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(u.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(u,M).normalize()),C.crossVectors(u,A);let G=C.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,G)}for(let L=0,A=n.count;L<A;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,f=new X,p=new X;if(t)for(let d=0,g=t.count;d<g;d+=3){let y=t.getX(d+0),S=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,x),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,x),o.add(f),l.add(f),c.add(f),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fi.fromBufferAttribute(t,e),fi.normalize(),t.setXYZ(e,fi.x,fi.y,fi.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,d=new c.constructor(l.length*f),g=0,y=0;for(let S=0,x=l.length;S<x;S++){o.isInterleavedBufferAttribute?g=l[S]*o.data.stride+o.offset:g=l[S]*f;for(let _=0;_<f;_++)d[y++]=c[g++]}return new be(d,f,p)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,p=c.length;f<p;f++){let d=c[f],g=t(d,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,d=c.length;p<d;p++){let g=c[p];f.push(g.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],p=r[c];for(let d=0,g=p.length;d<g;d++)f.push(p[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},To=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oh,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var In=new X,Wr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ul(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gf(t,this.data.array)}},pc=new X,zd=new X,kd=new Me,Pn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pc.subVectors(n,e).cross(zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kd.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gd=0,ai=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=cr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Hc,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ds=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Us,Ar=new X,Fs=new X,Os=new X,Bs=new Ut,Er=new Ut,_f=new ye,Ua=new X,Rr=new X,Fa=new X,Jh=new Ut,mc=new Ut,$h=new Ut,Qs=class extends je{constructor(t=new ds){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new Ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new To(e,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new Wr(n,3,0,!1)),Us.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=Us,this.material=t,this.center=new Ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),_f.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-Os.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Oa(Ua.set(-.5,-.5,0),Os,a,Fs,s,r),Oa(Rr.set(.5,-.5,0),Os,a,Fs,s,r),Oa(Fa.set(.5,.5,0),Os,a,Fs,s,r),Jh.set(0,0),mc.set(1,0),$h.set(1,1);let o=t.ray.intersectTriangle(Ua,Rr,Fa,!1,Ar);if(o===null&&(Oa(Rr.set(-.5,.5,0),Os,a,Fs,s,r),mc.set(0,1),o=t.ray.intersectTriangle(Ua,Fa,Rr,!1,Ar),o===null))return;let l=t.ray.origin.distanceTo(Ar);l<t.near||l>t.far||e.push({distance:l,point:Ar.clone(),uv:js.getInterpolation(Ar,Ua,Rr,Fa,Jh,mc,$h,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Oa(i,t,e,n,s,r){Bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Er.x=r*Bs.x-s*Bs.y,Er.y=s*Bs.x+r*Bs.y):Er.copy(Bs),i.copy(t),i.x+=Er.x,i.y+=Er.y,i.applyMatrix4(_f)}var Ci=new X,gc=new X,Ba=new X,za=new X,ps=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gc.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),za.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ba),o=za.dot(this.direction),l=-za.dot(Ba),c=za.lengthSq(),f=Math.abs(1-a*a),p,d,g,y;if(f>0)if(p=a*l-o,d=a*o-l,y=r*f,p>=0)if(d>=-y)if(d<=y){let S=1/f;p*=S,d*=S,g=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),g=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),g=-p*p+d*(d+2*l)+c;else d<=-y?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+d*(d+2*l)+c):d<=y?(p=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),g=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(gc).addScaledVector(Ba,d),g}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(o=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-a.x,d=t.y-a.y,g=t.z-a.z,y=e.x-a.x,S=e.y-a.y,x=e.z-a.z,_=n.x-a.x,b=n.y-a.y,R=n.z-a.z,M=Math.abs(l),C=Math.abs(c),v=Math.abs(f),u,T,L,A,N,G,U,q,K,Q,j,H;if(M>=C&&M>=v?(L=l,G=p,K=y,H=_,l>=0?(u=c,T=f,A=d,N=g,U=S,q=x,Q=b,j=R):(u=f,T=c,A=g,N=d,U=x,q=S,Q=R,j=b)):C>=v?(L=c,G=d,K=S,H=b,c>=0?(u=f,T=l,A=g,N=p,U=x,q=y,Q=R,j=_):(u=l,T=f,A=p,N=g,U=y,q=x,Q=_,j=R)):(L=f,G=g,K=x,H=R,f>=0?(u=l,T=c,A=p,N=d,U=y,q=S,Q=_,j=b):(u=c,T=l,A=d,N=p,U=S,q=y,Q=b,j=_)),L===0)return null;let Y=u/L,nt=T/L,Mt=1/L,mt=A-Y*G,Wt=N-nt*G,ct=U-Y*K,Ct=q-nt*K,Lt=Q-Y*H,kt=j-nt*H,Et=Lt*Ct-kt*ct,Ot=mt*kt-Wt*Lt,ne=ct*Wt-Ct*mt;if(s){if(Et<0||Ot<0||ne<0)return null}else if((Et<0||Ot<0||ne<0)&&(Et>0||Ot>0||ne>0))return null;let Vt=Et+Ot+ne;if(Vt===0)return null;let Qt=Mt*(Et*G+Ot*K+ne*H);return(Vt>0?Qt<0:Qt>0)?null:this.at(Qt/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kh=new ye,cs=new ps,ka=new ri,jh=new X,Ga=new X,Va=new X,Ha=new X,Qh=new X,tu=new X,eu=new X,Wa=new Ut,qa=new Ut,Xa=new Ut,xc=new Fe,Ya=new Fe,nu=new X,Za=new X,de=class extends je{constructor(t=new Ie,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ya.setScalar(0);for(let c=0,f=a.length;c<f;c++){let p=l[c];p!==0&&(xc.fromBufferAttribute(a[c],e),o?Ya.addScaledVector(xc,p):Ya.addScaledVector(xc.sub(n),p))}n.add(Ya)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(ka.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ka,jh)===null||cs.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),cs.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,S=d.length;y<S;y++){let x=d[y],_=a[x.materialIndex],b=Math.max(x.start,g.start),R=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let M=b,C=R;M<C;M+=3){let v=o.getX(M),u=o.getX(M+1),T=o.getX(M+2);s=Ja(this,_,t,n,c,f,p,v,u,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let y=Math.max(0,g.start),S=Math.min(o.count,g.start+g.count);for(let x=y,_=S;x<_;x+=3){let b=o.getX(x),R=o.getX(x+1),M=o.getX(x+2);s=Ja(this,a,t,n,c,f,p,b,R,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,S=d.length;y<S;y++){let x=d[y],_=a[x.materialIndex],b=Math.max(x.start,g.start),R=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let M=b,C=R;M<C;M+=3){let v=M,u=M+1,T=M+2;s=Ja(this,_,t,n,c,f,p,v,u,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let y=Math.max(0,g.start),S=Math.min(l.count,g.start+g.count);for(let x=y,_=S;x<_;x+=3){let b=x,R=x+1,M=x+2;s=Ja(this,a,t,n,c,f,p,b,R,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Vd(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ts,o),l===null)return null;Za.copy(o),Za.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Za);return c<e.near||c>e.far?null:{distance:c,point:Za.clone(),object:i}}function Ja(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ga),i.getVertexAttribute("position",l,Va),i.getVertexAttribute("position",c,Ha);let f=Vd(i,t,e,n,Ga,Va,Ha,nu);if(f){let p=new X;js.getBarycoord(nu,Ga,Va,Ha,p),s&&(i.getVertexAttribute("uv",o,Wa),i.getVertexAttribute("uv",l,qa),i.getVertexAttribute("uv",c,Xa),f.uv=new Ut().addScaledVector(Wa,p.x).addScaledVector(qa,p.y).addScaledVector(Xa,p.z)),r&&(i.getVertexAttribute("uv1",o,Wa),i.getVertexAttribute("uv1",l,qa),i.getVertexAttribute("uv1",c,Xa),f.uv1=new Ut().addScaledVector(Wa,p.x).addScaledVector(qa,p.y).addScaledVector(Xa,p.z)),a&&(i.getVertexAttribute("normal",o,Qh),i.getVertexAttribute("normal",l,tu),i.getVertexAttribute("normal",c,eu),f.normal=new X().addScaledVector(Qh,p.x).addScaledVector(tu,p.y).addScaledVector(eu,p.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new X,materialIndex:0};js.getNormal(Ga,Va,Ha,d.normal),f.face=d,f.barycoord=p}return f}var Cr=new Fe,iu=new Fe,su=new Fe,ru=new Fe,Ir=new Fe,$a=new X,_c=new ri,au=new ye,yc=new ps,Pi=class extends de{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wc,this.bindMatrix=new ye,this.bindMatrixInverse=new ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$a),this.boundingBox.expandByPoint($a)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$a),this.boundingSphere.expandByPoint($a)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(s),t.ray.intersectsSphere(_c)!==!1&&(au.copy(s).invert(),yc.copy(t.ray).applyMatrix4(au),!(this.boundingBox!==null&&yc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,yc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Ir.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Ir),n.x=Ir.x,n.y=Ir.y,n.z=Ir.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Fe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tf?this.bindMatrixInverse.copy(this.bindMatrix).invert():ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;iu.fromBufferAttribute(s.attributes.skinIndex,t),su.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Cr.copy(e),e.set(0,0,0,0)):(Cr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Cr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=su.getComponent(r);if(a!==0){let o=iu.getComponent(r);ru.copy(Cr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(ru,a)}}return e.isVector4&&(e.w=Cr.w),e.applyMatrix4(this.bindMatrixInverse)}},_i=class extends je{constructor(){super(),this.isBone=!0,this.type="Bone"}},tr=class extends An{constructor(t=null,e=1,n=1,s,r,a,o,l,c=nn,f=nn,p,d){super(null,a,o,l,c,f,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ou=new ye,Hd=new ye,Li=class i{constructor(t=[],e=[]){this.uuid=ki(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ye)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ye;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Hd;ou.multiplyMatrices(o,e[r]),ou.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new tr(e,t,t,Kn,zn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(ue("Skeleton: No bone found with UUID:",r),a=new _i),this.bones.push(a),this.boneInverses.push(new ye().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},qr=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new ye,lu=new ye,Ka=[],cu=new si,Wd=new ye,Pr=new de,Lr=new ri,oi=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),cu.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Lr.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),lu.multiplyMatrices(n,zs),Pr.matrixWorld=lu,Pr.raycast(t,Ka);for(let a=0,o=Ka.length;a<o;a++){let l=Ka[a];l.instanceId=r,l.object=this,e.push(l)}Ka.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(s*this.count),s,this.count,tl,zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hs=new ri,qd=new Ut(.5,.5),ja=new X,Yi=class{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],p=r[5],d=r[6],g=r[7],y=r[8],S=r[9],x=r[10],_=r[11],b=r[12],R=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-a,g-f,_-y,C-b).normalize(),s[1].setComponents(c+a,g+f,_+y,C+b).normalize(),s[2].setComponents(c+o,g+p,_+S,C+R).normalize(),s[3].setComponents(c-o,g-p,_-S,C-R).normalize(),n)s[4].setComponents(l,d,x,M).normalize(),s[5].setComponents(c-l,g-d,_-x,C-M).normalize();else if(s[4].setComponents(c-l,g-d,_-x,C-M).normalize(),e===Zn)s[5].setComponents(c+l,g+d,_+x,C+M).normalize();else if(e===Xs)s[5].setComponents(l,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=qd.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ja.x=s.normal.x>0?t.max.x:t.min.x,ja.y=s.normal.y>0?t.max.y:t.min.y,ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new ye,wo=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(hu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zi=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ao=new X,Eo=new X,uu=new ye,Dr=new ps,Qa=new ri,vc=new X,fu=new X,Ro=class extends je{constructor(t=new Ie,e=new Zi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ao.fromBufferAttribute(e,s-1),Eo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ao.distanceTo(Eo);t.setAttribute("lineDistance",new xe(n,1))}else ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,t.ray.intersectsSphere(Qa)===!1)return;uu.copy(s).invert(),Dr.copy(t.ray).applyMatrix4(uu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let g=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let S=g,x=y-1;S<x;S+=c){let _=f.getX(S),b=f.getX(S+1),R=to(this,t,Dr,l,_,b,S);R&&e.push(R)}if(this.isLineLoop){let S=f.getX(y-1),x=f.getX(g),_=to(this,t,Dr,l,S,x,y-1);_&&e.push(_)}}else{let g=Math.max(0,a.start),y=Math.min(d.count,a.start+a.count);for(let S=g,x=y-1;S<x;S+=c){let _=to(this,t,Dr,l,S,S+1,S);_&&e.push(_)}if(this.isLineLoop){let S=to(this,t,Dr,l,y-1,g,y-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function to(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ao.fromBufferAttribute(o,s),Eo.fromBufferAttribute(o,r),e.distanceSqToSegment(Ao,Eo,vc,fu)>n)return;vc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(vc);if(!(c<t.near||c>t.far))return{distance:c,point:fu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var du=new X,pu=new X,Di=class extends Ro{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)du.fromBufferAttribute(e,s),pu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+du.distanceTo(pu);t.setAttribute("lineDistance",new xe(n,1))}else ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xr=class extends An{constructor(t=[],e=Oi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fn=class extends An{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends An{constructor(t,e,n=li,s,r,a,o=nn,l=nn,c,f=mi,p=1){if(f!==mi&&f!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yr=class extends Ni{constructor(t,e=li,n=Oi,s,r,a=nn,o=nn,l,c=mi){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zr=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],p=[],d=0,g=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(p,2));function y(S,x,_,b,R,M,C,v,u,T,L){let A=M/u,N=C/T,G=M/2,U=C/2,q=v/2,K=u+1,Q=T+1,j=0,H=0,Y=new X;for(let nt=0;nt<Q;nt++){let Mt=nt*N-U;for(let mt=0;mt<K;mt++){let Wt=mt*A-G;Y[S]=Wt*b,Y[x]=Mt*R,Y[_]=q,c.push(Y.x,Y.y,Y.z),Y[S]=0,Y[x]=0,Y[_]=v>0?1:-1,f.push(Y.x,Y.y,Y.z),p.push(mt/u),p.push(1-nt/T),j+=1}}for(let nt=0;nt<T;nt++)for(let Mt=0;Mt<u;Mt++){let mt=d+Mt+K*nt,Wt=d+Mt+K*(nt+1),ct=d+(Mt+1)+K*(nt+1),Ct=d+(Mt+1)+K*nt;l.push(mt,Wt,Ct),l.push(Wt,ct,Ct),H+=6}o.addGroup(g,H,L),g+=H,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},er=class i extends Ie{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],f=e/2,p=Math.PI/2*t,d=e,g=2*p+d,y=n*2+r,S=s+1,x=new X,_=new X;for(let b=0;b<=y;b++){let R=0,M=0,C=0,v=0;if(b<=n){let L=b/n,A=L*Math.PI/2;M=-f-t*Math.cos(A),C=t*Math.sin(A),v=-t*Math.cos(A),R=L*p}else if(b<=n+r){let L=(b-n)/r;M=-f+L*e,C=t,v=0,R=p+L*d}else{let L=(b-n-r)/n,A=L*Math.PI/2;M=f+t*Math.sin(A),C=t*Math.cos(A),v=t*Math.sin(A),R=p+d+L*p}let u=Math.max(0,Math.min(1,R/g)),T=0;b===0?T=-.5/s:b===y&&(T=.5/s);for(let L=0;L<=s;L++){let A=L/s,N=A*Math.PI*2,G=Math.sin(N),U=Math.cos(N);_.x=-C*U,_.y=M,_.z=C*G,o.push(_.x,_.y,_.z),x.set(-C*U,v,C*G),x.normalize(),l.push(x.x,x.y,x.z),c.push(A+T,u)}if(b>0){let L=(b-1)*S;for(let A=0;A<s;A++){let N=L+A,G=L+A+1,U=b*S+A,q=b*S+A+1;a.push(N,G,U),a.push(G,q,U)}}}this.setIndex(a),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Hn=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new X,f=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=e;p++,d+=3){let g=n+p/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[d]/t+1)/2,f.y=(a[d+1]/t+1)/2,l.push(f.x,f.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nn=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],d=[],g=[],y=0,S=[],x=n/2,_=0;b(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(g,2));function b(){let M=new X,C=new X,v=0,u=(e-t)/n;for(let T=0;T<=r;T++){let L=[],A=T/r,N=A*(e-t)+t;for(let G=0;G<=s;G++){let U=G/s,q=U*l+o,K=Math.sin(q),Q=Math.cos(q);C.x=N*K,C.y=-A*n+x,C.z=N*Q,p.push(C.x,C.y,C.z),M.set(K,u,Q).normalize(),d.push(M.x,M.y,M.z),g.push(U,1-A),L.push(y++)}S.push(L)}for(let T=0;T<s;T++)for(let L=0;L<r;L++){let A=S[L][T],N=S[L+1][T],G=S[L+1][T+1],U=S[L][T+1];(t>0||L!==0)&&(f.push(A,N,U),v+=3),(e>0||L!==r-1)&&(f.push(N,G,U),v+=3)}c.addGroup(_,v,0),_+=v}function R(M){let C=y,v=new Ut,u=new X,T=0,L=M===!0?t:e,A=M===!0?1:-1;for(let G=1;G<=s;G++)p.push(0,x*A,0),d.push(0,A,0),g.push(.5,.5),y++;let N=y;for(let G=0;G<=s;G++){let q=G/s*l+o,K=Math.cos(q),Q=Math.sin(q);u.x=L*Q,u.y=x*A,u.z=L*K,p.push(u.x,u.y,u.z),d.push(0,A,0),v.x=K*.5+.5,v.y=Q*.5*A+.5,g.push(v.x,v.y),y++}for(let G=0;G<s;G++){let U=C+G,q=N+G;M===!0?f.push(q,q+1,U):f.push(q+1,q,U),T+=3}c.addGroup(_,T,M===!0?1:2),_+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ms=class i extends Nn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],d=n[s+1]-f,g=(a-f)/d;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ut:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],a=[],o=new X,l=new ye;for(let g=0;g<=t;g++){let y=g/t;s[g]=this.getTangentAt(y,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Re(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,y))}a[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Re(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(g=-g);for(let y=1;y<=t;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],g*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},nr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,g=c-this.aY;l=d*f-g*p+this.aX,c=d*p+g*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Co=class extends nr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,p){let d=(a-r)/c-(o-r)/(c+f)+(o-a)/f,g=(o-a)/f-(l-a)/(f+p)+(l-o)/p;d*=f,g*=f,s(a,o,d,g)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var mu=new X,gu=new X,Mc=new ch,Sc=new ch,bc=new ch,Io=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(gu.subVectors(s[0],s[1]).add(s[0]),c=gu);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(mu.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=mu),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(p),g),S=Math.pow(p.distanceToSquared(d),g),x=Math.pow(d.distanceToSquared(f),g);S<1e-4&&(S=1),y<1e-4&&(y=S),x<1e-4&&(x=S),Mc.initNonuniformCatmullRom(c.x,p.x,d.x,f.x,y,S,x),Sc.initNonuniformCatmullRom(c.y,p.y,d.y,f.y,y,S,x),bc.initNonuniformCatmullRom(c.z,p.z,d.z,f.z,y,S,x)}else this.curveType==="catmullrom"&&(Mc.initCatmullRom(c.x,p.x,d.x,f.x,this.tension),Sc.initCatmullRom(c.y,p.y,d.y,f.y,this.tension),bc.initCatmullRom(c.z,p.z,d.z,f.z,this.tension));return n.set(Mc.calc(l),Sc.calc(l),bc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Xd(i,t){let e=1-i;return e*e*t}function Yd(i,t){return 2*(1-i)*i*t}function Zd(i,t){return i*i*t}function Ur(i,t,e,n){return Xd(i,t)+Yd(i,e)+Zd(i,n)}function Jd(i,t){let e=1-i;return e*e*e*t}function $d(i,t){let e=1-i;return 3*e*e*i*t}function Kd(i,t){return 3*(1-i)*i*i*t}function jd(i,t){return i*i*i*t}function Fr(i,t,e,n,s){return Jd(i,t)+$d(i,e)+Kd(i,n)+jd(i,s)}var Jr=class extends Wn{constructor(t=new Ut,e=new Ut,n=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Po=class extends Wn{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y),Fr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$r=class extends Wn{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Wn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends Wn{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,s.x,r.x,a.x),Ur(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Wn{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,s.x,r.x,a.x),Ur(t,s.y,r.y,a.y),Ur(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(xu(o,l.x,c.x,f.x,p.x),xu(o,l.y,c.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},Ic=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Io,CubicBezierCurve:Jr,CubicBezierCurve3:Po,EllipseCurve:nr,LineCurve:$r,LineCurve3:Lo,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:Do,SplineCurve:jr}),No=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ic[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ic[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qr=class extends No{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $r(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Kr(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Jr(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s),new Ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new nr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ir=class extends Qr{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qr().fromJSON(s))}return this}};function Qd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=yf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=sp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,p=l;for(let d=e;d<s;d+=e){let g=i[d],y=i[d+1];g<o&&(o=g),y<l&&(l=y),g>f&&(f=g),y>p&&(p=y)}c=Math.max(f-o,p-l),c=c!==0?32767/c:0}return ta(r,a,e,o,l,c,0),a}function yf(i,t,e,n,s){let r;if(s===mp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=_u(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=_u(a/n|0,i[a],i[a+1],r);return r&&sr(r,r.next)&&(na(r),r=r.next),r}function gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||tn(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,a){if(!i)return;!a&&r&&cp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ep(i,n,s,r):tp(i)){t.push(l.i,i.i,c.i),na(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=np(gs(i),t),ta(i,t,e,n,s,r,2)):a===2&&ip(i,t,e,n,s,r):ta(gs(i),t,e,n,s,r,1);break}}}function tp(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(s,r,a),p=Math.min(o,l,c),d=Math.max(s,r,a),g=Math.max(o,l,c),y=n.next;for(;y!==t;){if(y.x>=f&&y.x<=d&&y.y>=p&&y.y<=g&&Nr(s,o,r,l,a,c,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function ep(i,t,e,n){let s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,p=r.y,d=a.y,g=Math.min(o,l,c),y=Math.min(f,p,d),S=Math.max(o,l,c),x=Math.max(f,p,d),_=Pc(g,y,t,e,n),b=Pc(S,x,t,e,n),R=i.prevZ,M=i.nextZ;for(;R&&R.z>=_&&M&&M.z<=b;){if(R.x>=g&&R.x<=S&&R.y>=y&&R.y<=x&&R!==s&&R!==a&&Nr(o,f,l,p,c,d,R.x,R.y)&&tn(R.prev,R,R.next)>=0||(R=R.prevZ,M.x>=g&&M.x<=S&&M.y>=y&&M.y<=x&&M!==s&&M!==a&&Nr(o,f,l,p,c,d,M.x,M.y)&&tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;R&&R.z>=_;){if(R.x>=g&&R.x<=S&&R.y>=y&&R.y<=x&&R!==s&&R!==a&&Nr(o,f,l,p,c,d,R.x,R.y)&&tn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;M&&M.z<=b;){if(M.x>=g&&M.x<=S&&M.y>=y&&M.y<=x&&M!==s&&M!==a&&Nr(o,f,l,p,c,d,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function np(i,t){let e=i;do{let n=e.prev,s=e.next.next;!sr(n,s)&&Mf(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return gs(e)}function ip(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fp(a,o)){let l=Sf(a,o);a=gs(a,a.next),l=gs(l,l.next),ta(a,t,e,n,s,r,0),ta(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function sp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=yf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(up(c))}s.sort(rp);for(let r=0;r<s.length;r++)e=ap(s[r],e);return e}function rp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ap(i,t){let e=op(i,t);if(!e)return t;let n=Sf(e,i);return gs(n,n.next),gs(e,e.next)}function op(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(sr(i,e))return e;do{if(sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&vf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(p<f||p===f&&(e.x>a.x||e.x===a.x&&lp(a,e)))&&(a=e,f=p)}e=e.next}while(e!==o);return a}function lp(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function cp(i,t,e,n){let s=i;do s.z===0&&(s.z=Pc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hp(s)}function hp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Pc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function up(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Nr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&vf(i,t,e,n,s,r,a,o)}function fp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dp(i,t)&&(ea(i,t)&&ea(t,i)&&pp(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||sr(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function Mf(i,t,e,n){let s=no(tn(i,t,e)),r=no(tn(i,t,n)),a=no(tn(e,n,i)),o=no(tn(e,n,t));return!!(s!==r&&a!==o||s===0&&eo(i,e,t)||r===0&&eo(i,n,t)||a===0&&eo(e,i,n)||o===0&&eo(e,t,n))}function eo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function no(i){return i>0?1:i<0?-1:0}function dp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function pp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sf(i,t){let e=Lc(i.i,i.x,i.y),n=Lc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _u(i,t,e,n){let s=Lc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Dc=class{static triangulate(t,e,n=2){return Qd(t,e,n)}},us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yu(t),vu(n,t);let a=t.length;e.forEach(yu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,vu(n,e[l]);let o=Dc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ia=class i extends Ie{constructor(t=new ir([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:g-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:gp,R,M=!1,C,v,u,T;if(_){R=_.getSpacedPoints(f),M=!0,d=!1;let vt=_.isCatmullRomCurve3?_.closed:!1;C=_.computeFrenetFrames(f,vt),v=new X,u=new X,T=new X}d||(x=0,g=0,y=0,S=0);let L=o.extractPoints(c),A=L.shape,N=L.holes;!us.isClockWise(A)&&(A=A.reverse());for(let vt=0,Dt=N.length;vt<Dt;vt++){let wt=N[vt];us.isClockWise(wt)&&(N[vt]=wt.reverse())}function U(vt){let wt=10000000000000001e-36,qt=vt[0];for(let Nt=1;Nt<=vt.length;Nt++){let Kt=Nt%vt.length,it=vt[Kt],rt=it.x-qt.x,st=it.y-qt.y,O=rt*rt+st*st,w=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(qt.x),Math.abs(qt.y)),lt=wt*w*w;if(O<=lt){vt.splice(Kt,1),Nt--;continue}qt=it}}U(A),N.forEach(U);let q=N.length,K=A;for(let vt=0;vt<q;vt++){let Dt=N[vt];A=A.concat(Dt)}function Q(vt,Dt,wt){return Dt||fe("ExtrudeGeometry: vec does not exist"),vt.clone().addScaledVector(Dt,wt)}let j=A.length;function H(vt,Dt,wt){let qt,Nt,Kt,it=vt.x-Dt.x,rt=vt.y-Dt.y,st=wt.x-vt.x,O=wt.y-vt.y,w=it*it+rt*rt,lt=it*O-rt*st;if(Math.abs(lt)>Number.EPSILON){let xt=Math.sqrt(w),ut=Math.sqrt(st*st+O*O),_t=Dt.x-rt/xt,ie=Dt.y+it/xt,pt=wt.x-O/ut,bt=wt.y+st/ut,h=((pt-_t)*O-(bt-ie)*st)/(it*O-rt*st);qt=_t+it*h-vt.x,Nt=ie+rt*h-vt.y;let m=qt*qt+Nt*Nt;if(m<=2)return new Ut(qt,Nt);Kt=Math.sqrt(m/2)}else{let xt=!1;it>Number.EPSILON?st>Number.EPSILON&&(xt=!0):it<-Number.EPSILON?st<-Number.EPSILON&&(xt=!0):Math.sign(rt)===Math.sign(O)&&(xt=!0),xt?(qt=-rt,Nt=it,Kt=Math.sqrt(w)):(qt=it,Nt=rt,Kt=Math.sqrt(w/2))}return new Ut(qt/Kt,Nt/Kt)}let Y=[];for(let vt=0,Dt=K.length,wt=Dt-1,qt=vt+1;vt<Dt;vt++,wt++,qt++)wt===Dt&&(wt=0),qt===Dt&&(qt=0),Y[vt]=H(K[vt],K[wt],K[qt]);let nt=[],Mt,mt=Y.concat();for(let vt=0,Dt=q;vt<Dt;vt++){let wt=N[vt];Mt=[];for(let qt=0,Nt=wt.length,Kt=Nt-1,it=qt+1;qt<Nt;qt++,Kt++,it++)Kt===Nt&&(Kt=0),it===Nt&&(it=0),Mt[qt]=H(wt[qt],wt[Kt],wt[it]);nt.push(Mt),mt=mt.concat(Mt)}let Wt;if(x===0)Wt=us.triangulateShape(K,N);else{let vt=[],Dt=[];for(let wt=0;wt<x;wt++){let qt=wt/x,Nt=g*Math.cos(qt*Math.PI/2),Kt=y*Math.sin(qt*Math.PI/2)+S;for(let it=0,rt=K.length;it<rt;it++){let st=Q(K[it],Y[it],Kt);Ot(st.x,st.y,-Nt),qt===0&&vt.push(st)}for(let it=0,rt=q;it<rt;it++){let st=N[it];Mt=nt[it];let O=[];for(let w=0,lt=st.length;w<lt;w++){let xt=Q(st[w],Mt[w],Kt);Ot(xt.x,xt.y,-Nt),qt===0&&O.push(xt)}qt===0&&Dt.push(O)}}Wt=us.triangulateShape(vt,Dt)}let ct=Wt.length,Ct=y+S;for(let vt=0;vt<j;vt++){let Dt=d?Q(A[vt],mt[vt],Ct):A[vt];M?(u.copy(C.normals[0]).multiplyScalar(Dt.x),v.copy(C.binormals[0]).multiplyScalar(Dt.y),T.copy(R[0]).add(u).add(v),Ot(T.x,T.y,T.z)):Ot(Dt.x,Dt.y,0)}for(let vt=1;vt<=f;vt++)for(let Dt=0;Dt<j;Dt++){let wt=d?Q(A[Dt],mt[Dt],Ct):A[Dt];M?(u.copy(C.normals[vt]).multiplyScalar(wt.x),v.copy(C.binormals[vt]).multiplyScalar(wt.y),T.copy(R[vt]).add(u).add(v),Ot(T.x,T.y,T.z)):Ot(wt.x,wt.y,p/f*vt)}for(let vt=x-1;vt>=0;vt--){let Dt=vt/x,wt=g*Math.cos(Dt*Math.PI/2),qt=y*Math.sin(Dt*Math.PI/2)+S;for(let Nt=0,Kt=K.length;Nt<Kt;Nt++){let it=Q(K[Nt],Y[Nt],qt);Ot(it.x,it.y,p+wt)}for(let Nt=0,Kt=N.length;Nt<Kt;Nt++){let it=N[Nt];Mt=nt[Nt];for(let rt=0,st=it.length;rt<st;rt++){let O=Q(it[rt],Mt[rt],qt);M?Ot(O.x,O.y+R[f-1].y,R[f-1].x+wt):Ot(O.x,O.y,p+wt)}}}Lt(),kt();function Lt(){let vt=s.length/3;if(d){let Dt=0,wt=j*Dt;for(let qt=0;qt<ct;qt++){let Nt=Wt[qt];ne(Nt[2]+wt,Nt[1]+wt,Nt[0]+wt)}Dt=f+x*2,wt=j*Dt;for(let qt=0;qt<ct;qt++){let Nt=Wt[qt];ne(Nt[0]+wt,Nt[1]+wt,Nt[2]+wt)}}else{for(let Dt=0;Dt<ct;Dt++){let wt=Wt[Dt];ne(wt[2],wt[1],wt[0])}for(let Dt=0;Dt<ct;Dt++){let wt=Wt[Dt];ne(wt[0]+j*f,wt[1]+j*f,wt[2]+j*f)}}n.addGroup(vt,s.length/3-vt,0)}function kt(){let vt=s.length/3,Dt=0;Et(K,Dt),Dt+=K.length;for(let wt=0,qt=N.length;wt<qt;wt++){let Nt=N[wt];Et(Nt,Dt),Dt+=Nt.length}n.addGroup(vt,s.length/3-vt,1)}function Et(vt,Dt){let wt=vt.length;for(;--wt>=0;){let qt=wt,Nt=wt-1;Nt<0&&(Nt=vt.length-1);for(let Kt=0,it=f+x*2;Kt<it;Kt++){let rt=j*Kt,st=j*(Kt+1),O=Dt+qt+rt,w=Dt+Nt+rt,lt=Dt+Nt+st,xt=Dt+qt+st;Vt(O,w,lt,xt)}}}function Ot(vt,Dt,wt){l.push(vt),l.push(Dt),l.push(wt)}function ne(vt,Dt,wt){Qt(vt),Qt(Dt),Qt(wt);let qt=s.length/3,Nt=b.generateTopUV(n,s,qt-3,qt-2,qt-1);le(Nt[0]),le(Nt[1]),le(Nt[2])}function Vt(vt,Dt,wt,qt){Qt(vt),Qt(Dt),Qt(qt),Qt(Dt),Qt(wt),Qt(qt);let Nt=s.length/3,Kt=b.generateSideWallUV(n,s,Nt-6,Nt-3,Nt-2,Nt-1);le(Kt[0]),le(Kt[1]),le(Kt[3]),le(Kt[1]),le(Kt[2]),le(Kt[3])}function Qt(vt){s.push(l[vt*3+0]),s.push(l[vt*3+1]),s.push(l[vt*3+2])}function le(vt){r.push(vt.x),r.push(vt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ic[s.type]().fromJSON(s)),new i(n,t.options)}},gp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new Ut(r,a),new Ut(o,l),new Ut(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],p=t[n*3+2],d=t[s*3],g=t[s*3+1],y=t[s*3+2],S=t[r*3],x=t[r*3+1],_=t[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Ut(a,1-l),new Ut(c,1-p),new Ut(d,1-y),new Ut(S,1-_)]:[new Ut(o,1-l),new Ut(f,1-p),new Ut(g,1-y),new Ut(x,1-_)]}};function xp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var En=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,p=t/o,d=e/l,g=[],y=[],S=[],x=[];for(let _=0;_<f;_++){let b=_*d-a;for(let R=0;R<c;R++){let M=R*p-r;y.push(M,-b,0),S.push(0,0,1),x.push(R/o),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let b=0;b<o;b++){let R=b+c*_,M=b+c*(_+1),C=b+1+c*(_+1),v=b+1+c*_;g.push(R,M,v),g.push(M,C,v)}this.setIndex(g),this.setAttribute("position",new xe(y,3)),this.setAttribute("normal",new xe(S,3)),this.setAttribute("uv",new xe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ji=class i extends Ie{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],f=[],p=t,d=(e-t)/s,g=new X,y=new Ut;for(let S=0;S<=s;S++){for(let x=0;x<=n;x++){let _=r+x/n*a;g.x=p*Math.cos(_),g.y=p*Math.sin(_),l.push(g.x,g.y,g.z),c.push(0,0,1),y.x=(g.x/e+1)/2,y.y=(g.y/e+1)/2,f.push(y.x,y.y)}p+=d}for(let S=0;S<s;S++){let x=S*(n+1);for(let _=0;_<n;_++){let b=_+x,R=b,M=b+n+1,C=b+n+2,v=b+1;o.push(R,M,v),o.push(M,C,v)}}this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var an=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],p=new X,d=new X,g=[],y=[],S=[],x=[];for(let _=0;_<=n;_++){let b=[],R=_/n,M=a+R*o,C=t*Math.cos(M),v=Math.sqrt(t*t-C*C),u=0;_===0&&a===0?u=.5/e:_===n&&l===Math.PI&&(u=-.5/e);for(let T=0;T<=e;T++){let L=T/e,A=s+L*r;p.x=-v*Math.cos(A),p.y=C,p.z=v*Math.sin(A),y.push(p.x,p.y,p.z),d.copy(p).normalize(),S.push(d.x,d.y,d.z),x.push(L+u,1-R),b.push(c++)}f.push(b)}for(let _=0;_<n;_++)for(let b=0;b<e;b++){let R=f[_][b+1],M=f[_][b],C=f[_+1][b],v=f[_+1][b+1];(_!==0||a>0)&&g.push(R,M,v),(_!==n-1||l<Math.PI)&&g.push(M,C,v)}this.setIndex(g),this.setAttribute("position",new xe(y,3)),this.setAttribute("normal",new xe(S,3)),this.setAttribute("uv",new xe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sa=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],p=[],d=new X,g=new X,y=new X;for(let S=0;S<=n;S++){let x=a+S/n*o;for(let _=0;_<=s;_++){let b=_/s*r;g.x=(t+e*Math.cos(x))*Math.cos(b),g.y=(t+e*Math.cos(x))*Math.sin(b),g.z=e*Math.sin(x),c.push(g.x,g.y,g.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),y.subVectors(g,d).normalize(),f.push(y.x,y.y,y.z),p.push(_/s),p.push(S/n)}}for(let S=1;S<=n;S++)for(let x=1;x<=s;x++){let _=(s+1)*S+x-1,b=(s+1)*(S-1)+x-1,R=(s+1)*(S-1)+x,M=(s+1)*S+x;l.push(_,b,M),l.push(b,R,M)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mu(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=bs(i[e]);for(let s in n)t[s]=n[s]}return t}function Mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var bf={clone:bs,merge:Rn},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yi=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=_p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Uo=class extends yi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ne=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_n=class extends Ne{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ui=class extends ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fo=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oo=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rc:r=t,o=2*e-n;break;case Cc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:a=t,l=2*n-e;break;case Cc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,g=this._weightNext,y=(n-e)/(s-e),S=y*y,x=S*y,_=-d*x+2*d*S-d*y,b=(1+d)*x+(-1.5-2*d)*S+(-.5+d)*y+1,R=(-1-g)*x+(1.5+g)*S+.5*y,M=g*x-g*S;for(let C=0;C!==o;++C)r[C]=_*a[f+C]+b*a[c+C]+R*a[l+C]+M*a[p+C];return r}},zo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),p=1-f;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*f;return r}},ko=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Go=class extends $i{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let y=(n-e)/(s-e),S=1-y;for(let x=0;x!==o;++x)r[x]=a[c+x]*S+a[l+x]*y;return r}let d=o*2,g=t-1;for(let y=0;y!==o;++y){let S=a[c+y],x=a[l+y],_=g*d+y*2,b=p[_],R=p[_+1],M=t*d+y*2,C=f[M],v=f[M+1],u=Sp(n,e,b,C,s);r[y]=Tf(u,S,R,v,x)}return r}};function Tf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Tf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Mp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),io(t.settings)&&(n.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Go(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case yo:e=this.InterpolantFactoryMethodLinear;break;case oo:e=this.InterpolantFactoryMethodSmooth;break;case Ac:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return Ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;io(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;io(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){fe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&bd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,d=p-n,g=p+n;for(let y=0;y!==n;++y){let S=e[p+y];if(S!==e[d+y]||S!==e[g+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,d=a*n;for(let g=0;g!==n;++g)e[d+g]=e[p+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=yo;var Ki=class extends qn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Or;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="color";var Ho=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="number";var Wo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)Vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ra=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends qn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Or;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};qo.prototype.ValueTypeName="vector";var co={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Tu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Tu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Tu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Xo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=c.length;p<d;p+=2){let g=c[p],y=c[p+1];if(g.global&&(g.lastIndex=0),g.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wf=new Xo,rr=class{constructor(t){this.manager=t!==void 0?t:wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=new WeakMap,Yo=class extends rr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=co.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=Gs.get(a);p===void 0&&(p=[],Gs.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=Ys("img");function l(){f(),e&&e(this);let p=Gs.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onLoad&&g.onLoad(this)}Gs.delete(this),r.manager.itemEnd(t)}function c(p){f(),s&&s(p),co.remove(`image:${t}`);let d=Gs.get(this)||[];for(let g=0;g<d.length;g++){let y=d[g];y.onError&&y.onError(p)}Gs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),co.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Fi=class extends rr{constructor(t){super(t)}load(t,e,n,s){let r=new An,a=new Yo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ar=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},vi=class extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tc=new ye,wu=new X,Au=new X,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Au),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},so=new X,ro=new Vn,di=new X,oa=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(so,ro,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(so,ro,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xi=new X,Eu=new Ut,Ru=new Ut,wn=class extends oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Ru),e.subVectors(Ru,Eu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nc=class extends aa{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}},Qi=class extends ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},xs=class extends oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uc=class extends aa{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},On=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vs=-90,Hs=1,or=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Vs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new wn(Vs,Hs,t,e);r.layers=this.layers,this.add(r);let a=new wn(Vs,Hs,t,e);a.layers=this.layers,this.add(a);let o=new wn(Vs,Hs,t,e);o.layers=this.layers,this.add(o);let l=new wn(Vs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new wn(Vs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,d,g),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Zo=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uh="\\[\\]\\.:\\/",bp=new RegExp("["+uh+"]","g"),fh="[^"+uh+"]",Tp="[^"+uh.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",fh),Ap=/(WCOD+)?/.source.replace("WCOD",Tp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),Rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),Cp=new RegExp("^"+wp+Ap+Ep+Rp+"$"),Ip=["material","materials","bones","map"],ao=["__proto__","constructor","prototype"],Fc=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(t){let e=Cp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(ao.includes(n)||ao.includes(e.objectIndex)||ao.includes(s)||ao.includes(r)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Fc;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $_=new Float32Array(1);var Cu=new ye,_s=class{constructor(t,e,n=0,s=1/0){this.ray=new ps(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cu),this}intersectObject(t,e=!0,n=[]){return Oc(t,this,n,e),n.sort(Iu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Oc(t[s],this,n,e);return n.sort(Iu),n}};function Iu(i,t){return i.distance-t.distance}function Oc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Oc(r[a],t,e,!0)}}var Bc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function dh(i,t,e,n){let s=Pp(n);switch(e){case nh:return i*t;case tl:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case ih:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case fa:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case ol:return Math.max(i,16)*Math.max(t,8)/4;case sl:case al:return Math.max(i,8)*Math.max(t,8)/2;case ll:case cl:case ul:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:case ga:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xa:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pp(i){switch(i){case Bn:case jc:return{byteLength:1,components:1};case hr:case Qc:case Xn:return{byteLength:2,components:1};case jo:case Qo:return{byteLength:2,components:4};case li:case Ko:case zn:return{byteLength:4,components:1};case th:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dp(i){let t=new WeakMap;function e(l,c){let f=l.array,p=l.usage,d=f.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,f,p),l.onUploadCallback();let y;if(f instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)y=i.HALF_FLOAT;else if(f instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=i.SHORT;else if(f instanceof Uint32Array)y=i.UNSIGNED_INT;else if(f instanceof Int32Array)y=i.INT;else if(f instanceof Int8Array)y=i.BYTE;else if(f instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){let p=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,p);else{d.sort(s);let g=0;for(let y=1;y<d.length;y++){let S=d[g],x=d[y];x.start<=S.start+S.count+1?S.count=Math.max(S.count,x.start+x.count-S.start):(++g,d[g]=x)}d.length=g+1;for(let y=0,S=d.length;y<S;y++){let x=d[y];i.bufferSubData(f,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,wm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Pm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Lm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n0=`#ifdef USE_NORMALMAP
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
#endif`,i0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_0=`float getShadowMask() {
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
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`#include <common>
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
}`,k0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#define LAMBERT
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
}`,$0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,Q0=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,ng=`#define PHONG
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
}`,ig=`#define STANDARD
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
}`,sg=`#define STANDARD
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
}`,rg=`#define TOON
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
}`,ag=`#define TOON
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
}`,og=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,ug=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Np,alphahash_pars_fragment:Up,alphamap_fragment:Fp,alphamap_pars_fragment:Op,alphatest_fragment:Bp,alphatest_pars_fragment:zp,aomap_fragment:kp,aomap_pars_fragment:Gp,batching_pars_vertex:Vp,batching_vertex:Hp,begin_vertex:Wp,beginnormal_vertex:qp,bsdfs:Xp,iridescence_fragment:Yp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:jp,color_fragment:Qp,color_pars_fragment:tm,color_pars_vertex:em,color_vertex:nm,common:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:wm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:ym,gradientmap_pars_fragment:vm,lightmap_pars_fragment:Mm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:bm,lights_pars_begin:Tm,lights_toon_fragment:Am,lights_toon_pars_fragment:Em,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Im,lights_physical_pars_fragment:Pm,lights_fragment_begin:Lm,lights_fragment_maps:Dm,lights_fragment_end:Nm,lightprobes_pars_fragment:Um,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:zm,map_fragment:km,map_pars_fragment:Gm,map_particle_fragment:Vm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Xm,morphcolor_vertex:Ym,morphnormal_vertex:Zm,morphtarget_pars_vertex:Jm,morphtarget_vertex:$m,normal_fragment_begin:Km,normal_fragment_maps:jm,normal_pars_fragment:Qm,normal_pars_vertex:t0,normal_vertex:e0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:a0,opaque_fragment:o0,packing:l0,premultiplied_alpha_fragment:c0,project_vertex:h0,dithering_fragment:u0,dithering_pars_fragment:f0,roughnessmap_fragment:d0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:x0,shadowmask_pars_fragment:_0,skinbase_vertex:y0,skinning_pars_vertex:v0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:b0,specularmap_pars_fragment:T0,tonemapping_fragment:w0,tonemapping_pars_fragment:A0,transmission_fragment:E0,transmission_pars_fragment:R0,uv_pars_fragment:C0,uv_pars_vertex:I0,uv_vertex:P0,worldpos_vertex:L0,background_vert:D0,background_frag:N0,backgroundCube_vert:U0,backgroundCube_frag:F0,cube_vert:O0,cube_frag:B0,depth_vert:z0,depth_frag:k0,distance_vert:G0,distance_frag:V0,equirect_vert:H0,equirect_frag:W0,linedashed_vert:q0,linedashed_frag:X0,meshbasic_vert:Y0,meshbasic_frag:Z0,meshlambert_vert:J0,meshlambert_frag:$0,meshmatcap_vert:K0,meshmatcap_frag:j0,meshnormal_vert:Q0,meshnormal_frag:tg,meshphong_vert:eg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:sg,meshtoon_vert:rg,meshtoon_frag:ag,points_vert:og,points_frag:lg,shadow_vert:cg,shadow_frag:hg,sprite_vert:ug,sprite_frag:fg},Ma=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new yi({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:vs});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Ln),new or(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new or(1,10,null),this._boxMesh=new de(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Af(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(i,t,e){return new Ma(i,{minFilter:Bi,generateMipmaps:t,type:Xn,colorSpace:Br,depthBuffer:e})}function fr(i,t,e){return new yi({name:i,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:dn,blending:vs,depthTest:!1,depthWrite:!1})}function Af(i){return fr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ef(i){return fr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dg=256,Rf=256,pg=512,gh=class{constructor(t){this._cubeMapGenerator=new Bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Nl(6/r),16),dg),o=Math.min(2*a,Rf),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zl(a,!1,!1),n.texture.minFilter=Ln);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=mg());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Oi||t.mapping===es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Nl(s),Rf),pg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function mg(){return fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var jt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},bi={basic:{uniforms:Rn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Rn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Rn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Rn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Rn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new ee(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Rn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Rn([jt.points,jt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Rn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Rn([jt.common,jt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Rn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Rn([jt.sprite,jt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:Rn([jt.common,jt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:Rn([jt.lights,jt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};bi.physical={uniforms:Rn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Fl={r:0,b:0,g:0},gg=new ye,Zf=new Me;Zf.set(-1,0,0,0,1,0,0,0,1);function xg(i,t,e,n,s,r){let a=new ee(0),o=s===!0?0:1,l,c,f=null,p=0,d=null,g=new WeakMap,y=null;function S(C){let v=C.isScene===!0?C.background:null;if(v&&v.isTexture){let u=v.mapping;(u===Oi||u===es||u===ha||u===ua)&&C.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=x(C):v=t.get(v)}return v}function x(C){let v=C.background,u=g.get(C);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},g.set(C,u));let T=C.backgroundBlurriness;if(u.texture!==v||u.version!==v.pmremVersion||u.blurriness!==T){let L=v.image;if(!(L&&(v.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;y===null&&(y=new gh(i)),u.renderTarget=y.fromTexture(v,T,u.renderTarget),u.texture!==v&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),v.addEventListener("dispose",u.onTextureDispose),u.texture=v),u.version=v.pmremVersion,u.blurriness=T}return u.renderTarget.texture}function _(C){let v=!1,u=S(C);u===null?R(a,o):u&&u.isColor&&(R(u,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(C,v){let u=S(v);u&&u.isCubeTexture?(c===void 0&&(c=new de(new He(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:bs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(v.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zf),c.material.toneMapped=De.getTransfer(u.colorSpace)!==ze,(f!==u||p!==u.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=u,p=u.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new de(new En(2,2),new yi({name:"BackgroundMaterial",uniforms:bs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=De.getTransfer(u.colorSpace)!==ze,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(f!==u||p!==u.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=u,p=u.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,v){C.getRGB(Fl,hh(i)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,v,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(C,v=1){a.set(C),o=v,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,R(a,o)},render:_,addToRenderList:b,dispose:M}}function _g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,G,U,q,K){let Q=!1,j=p(N,q,U,G);r!==j&&(r=j,c(r.object)),Q=g(N,q,U,K),Q&&y(N,q,U,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,M(N,G,U,q),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function f(N){return i.deleteVertexArray(N)}function p(N,G,U,q){let K=q.wireframe===!0,Q=n[G.id];Q===void 0&&(Q={},n[G.id]=Q);let j=N.isInstancedMesh===!0?N.id:0,H=Q[j];H===void 0&&(H={},Q[j]=H);let Y=H[U.id];Y===void 0&&(Y={},H[U.id]=Y);let nt=Y[K];return nt===void 0&&(nt=d(l()),Y[K]=nt),nt}function d(N){let G=[],U=[],q=[];for(let K=0;K<e;K++)G[K]=0,U[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:U,attributeDivisors:q,object:N,attributes:{},index:null}}function g(N,G,U,q){let K=r.attributes,Q=G.attributes,j=0,H=U.getAttributes();for(let Y in H)if(H[Y].location>=0){let Mt=K[Y],mt=Q[Y];if(mt===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(mt=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(mt=N.instanceColor)),Mt===void 0||Mt.attribute!==mt||mt&&Mt.data!==mt.data)return!0;j++}return r.attributesNum!==j||r.index!==q}function y(N,G,U,q){let K={},Q=G.attributes,j=0,H=U.getAttributes();for(let Y in H)if(H[Y].location>=0){let Mt=Q[Y];Mt===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(Mt=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(Mt=N.instanceColor));let mt={};mt.attribute=Mt,Mt&&Mt.data&&(mt.data=Mt.data),K[Y]=mt,j++}r.attributes=K,r.attributesNum=j,r.index=q}function S(){let N=r.newAttributes;for(let G=0,U=N.length;G<U;G++)N[G]=0}function x(N){_(N,0)}function _(N,G){let U=r.newAttributes,q=r.enabledAttributes,K=r.attributeDivisors;U[N]=1,q[N]===0&&(i.enableVertexAttribArray(N),q[N]=1),K[N]!==G&&(i.vertexAttribDivisor(N,G),K[N]=G)}function b(){let N=r.newAttributes,G=r.enabledAttributes;for(let U=0,q=G.length;U<q;U++)G[U]!==N[U]&&(i.disableVertexAttribArray(U),G[U]=0)}function R(N,G,U,q,K,Q,j){j===!0?i.vertexAttribIPointer(N,G,U,K,Q):i.vertexAttribPointer(N,G,U,q,K,Q)}function M(N,G,U,q){S();let K=q.attributes,Q=U.getAttributes(),j=G.defaultAttributeValues;for(let H in Q){let Y=Q[H];if(Y.location>=0){let nt=K[H];if(nt===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor)),nt!==void 0){let Mt=nt.normalized,mt=nt.itemSize,Wt=t.get(nt);if(Wt===void 0)continue;let ct=Wt.buffer,Ct=Wt.type,Lt=Wt.bytesPerElement,kt=Ct===i.INT||Ct===i.UNSIGNED_INT||nt.gpuType===Ko;if(nt.isInterleavedBufferAttribute){let Et=nt.data,Ot=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,ne=nt.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Vt=0;Vt<Y.locationSize;Vt++)_(Y.location+Vt,Et.meshPerAttribute);N.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Vt=0;Vt<Y.locationSize;Vt++)x(Y.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Vt=0;Vt<Y.locationSize;Vt++)R(Y.location+Vt,mt/Y.locationSize,Ct,Mt,Ot*Lt,(ne+mt/Y.locationSize*Vt)*Lt,kt)}else{if(nt.isInstancedBufferAttribute){for(let Et=0;Et<Y.locationSize;Et++)_(Y.location+Et,nt.meshPerAttribute);N.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Et=0;Et<Y.locationSize;Et++)x(Y.location+Et);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Et=0;Et<Y.locationSize;Et++)R(Y.location+Et,mt/Y.locationSize,Ct,Mt,mt*Lt,mt/Y.locationSize*Et*Lt,kt)}}else if(j!==void 0){let Mt=j[H];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(Y.location,Mt);break;case 3:i.vertexAttrib3fv(Y.location,Mt);break;case 4:i.vertexAttrib4fv(Y.location,Mt);break;default:i.vertexAttrib1fv(Y.location,Mt)}}}}b()}function C(){L();for(let N in n){let G=n[N];for(let U in G){let q=G[U];for(let K in q){let Q=q[K];for(let j in Q)f(Q[j].object),delete Q[j];delete q[K]}}delete n[N]}}function v(N){if(n[N.id]===void 0)return;let G=n[N.id];for(let U in G){let q=G[U];for(let K in q){let Q=q[K];for(let j in Q)f(Q[j].object),delete Q[j];delete q[K]}}delete n[N.id]}function u(N){for(let G in n){let U=n[G];for(let q in U){let K=U[q];if(K[N.id]===void 0)continue;let Q=K[N.id];for(let j in Q)f(Q[j].object),delete Q[j];delete K[N.id]}}}function T(N){for(let G in n){let U=n[G],q=N.isInstancedMesh===!0?N.id:0,K=U[q];if(K!==void 0){for(let Q in K){let j=K[Q];for(let H in j)f(j[H].object),delete j[H];delete K[Q]}delete U[q],Object.keys(U).length===0&&delete n[G]}}}function L(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:A,dispose:C,releaseStatesOfGeometry:v,releaseStatesOfObject:T,releaseStatesOfProgram:u,initAttributes:S,enableAttribute:x,disableUnusedAttributes:b}}function yg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let g=0;g<f;g++)d+=c[g];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Kn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let T=u===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==Bn&&u!==zn&&!T&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(ue("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:M,maxSamples:C,samples:v}}function Mg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Pn,o=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let g=p.length!==0||d||n!==0||s;return s=d,n=p.length,g},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=f(p,d,0)},this.setState=function(p,d,g){let y=p.clippingPlanes,S=p.clipIntersection,x=p.clipShadows,_=i.get(p);if(!s||y===null||y.length===0||r&&!x)r?f(null):c();else{let b=r?0:n,R=b*4,M=_.clippingState||null;l.value=M,M=f(y,d,R,g);for(let C=0;C!==R;++C)M[C]=e[C];_.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,d,g,y){let S=p!==null?p.length:0,x=null;if(S!==0){if(x=l.value,y!==!0||x===null){let _=g+S*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<_)&&(x=new Float32Array(_));for(let R=0,M=g;R!==S;++R,M+=4)a.copy(p[R]).applyMatrix4(b,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,x}}var Cf=256,Sg=3,bg=20,Jf=256,$f=16,Tg=3,wg=new X,Ag=new ee,Ti=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=wg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,y=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Ag));let x=new or(n,s,f);return x.position.copy(o),x.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=y,t.background=S,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cf,Nl(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===es?this._setSize(t.image.length===0?Cf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zl(t,!1,!1),n=Math.log2(t)-Sg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eg(),this._integrationMaterial=Rg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$f);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Tg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Jf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Eg(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jf}u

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
	`)}function Rg(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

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
	`)}function Cg(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bg}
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
	`)}function Ig(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===ha||g===ua)if(t.has(d)){let y=t.get(d).texture;return o(y,d.mapping)}else{let y=d.image;if(y&&y.height>0){let S=new Ma(y.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",c),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,y=g===ha||g===ua,S=g===Oi||g===es;if(y||S){let x=e.get(d),_=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Ti(i)),x=y?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let b=d.image;return y&&b&&b.height>0||S&&b&&l(b)?(n===null&&(n=new Ti(i)),x=y?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",f),x.texture):null}}}return d}function o(d,g){return g===ha?d.mapping=Oi:g===ua&&(d.mapping=es),d}function l(d){let g=0,y=6;for(let S=0;S<y;S++)d[S]!==void 0&&g++;return g===y}function c(d){let g=d.target;g.removeEventListener("dispose",c);let y=t.get(g);y!==void 0&&(t.delete(g),y.dispose())}function f(d){let g=d.target;g.removeEventListener("dispose",f);let y=e.get(g);y!==void 0&&(e.delete(g),y.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Jn("WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let x in y.attributes)t.remove(y.attributes[x]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let S=r.get(y);S&&(t.remove(S),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function c(y,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function f(y){let S=y.attributes;for(let x in S)t.update(S[x],i.ARRAY_BUFFER)}function p(y){let S=y.index,x=y.attributes.position,_=0;if(x===void 0)return;let b=S!==null?S.count:x.count-1,R=x.count>=65535?Hr:Vr,M=new R(Math.ceil(b/3)*6,1),C=M.array;if(S!==null){let u=S.array;_=S.version;for(let T=0,L=0;T<b;T+=3){let A=u[T+0],N=u[T+1],G=u[T+2];C[L++]=A,C[L++]=N,C[L++]=N,C[L++]=G,C[L++]=G,C[L++]=A}}else{_=x.version;for(let u=0,T=0;u<b;u+=3){let L=u+0,A=u+1,N=u+2;C[T++]=L,C[T++]=A,C[T++]=A,C[T++]=N,C[T++]=N,C[T++]=L}}M.version=_;let v=r.get(y);v&&t.remove(v),r.set(y,M)}function d(y){let S=r.get(y);if(S){let x=y.index;x!==null&&S.version<x.version&&p(y)}else p(y);return r.get(y)}function g(){for(let y in s){let S=s[y].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:d,dispose:g}}function Dg(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),e.update(d,n,1)}function c(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*a,g),e.update(d,n,g))}function f(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let S=0;for(let x=0;x<g;x++)S+=d[x];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ug(i,t,e){let n=new WeakMap,s=new Fe;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==p){let L=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],R=0;g===!0&&(R=1),y===!0&&(R=2),S===!0&&(R=3);let M=o.attributes.position.count*R,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*C*4*p),u=new Gr(v,M,C,p);u.type=zn,u.needsUpdate=!0;let T=R*4;for(let A=0;A<p;A++){let N=x[A],G=_[A],U=b[A],q=M*C*4*A;for(let K=0;K<N.count;K++){let Q=K*T;g===!0&&(s.fromBufferAttribute(N,K),v[q+Q+0]=s.x,v[q+Q+1]=s.y,v[q+Q+2]=s.z,v[q+Q+3]=0),y===!0&&(s.fromBufferAttribute(G,K),v[q+Q+4]=s.x,v[q+Q+5]=s.y,v[q+Q+6]=s.z,v[q+Q+7]=0),S===!0&&(s.fromBufferAttribute(U,K),v[q+Q+8]=s.x,v[q+Q+9]=s.y,v[q+Q+10]=s.z,v[q+Q+11]=U.itemSize===4?s.w:1)}}d={count:p,texture:u,size:new Ut(M,C)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let S=0;S<c.length;S++)g+=c[S];let y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Fg(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==f&&(g.update(),r.set(g,f))}return d}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Og={[Wc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Xc]:"CINEON_TONE_MAPPING",[ca]:"ACES_FILMIC_TONE_MAPPING",[Zc]:"AGX_TONE_MAPPING",[Jc]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function Bg(i,t,e,n,s,r){let a=new Dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ie;f.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new xe([0,2,0,0,2,0],2));let p=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new de(f,p),g=new xs(-1,1,1,-1,0,1),y=null,S=null,x=!1,_,b=null,R=[],M=!1,C=performance.now();this.setSize=function(v,u){a.setSize(v,u),o!==null&&o.setSize(v,u),l!==null&&l.setSize(v,u);for(let T=0;T<R.length;T++){let L=R[T];L.setSize&&L.setSize(v,u)}},this.setEffects=function(v){R=v,M=R.length>0&&R[0].isRenderPass===!0;let u=a.width,T=a.height;R.length>0&&o===null&&(o=new Dn(u,T,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(u,T,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&R.some(A=>A.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ni(u,T),r===!0&&(c.format=Mi,c.type=Ss)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let A=0;A<R.length;A++){let N=R[A];N.setSize&&N.setSize(u,T),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(v,u){if(x||v.toneMapping===$n&&R.length===0)return!1;if(b=u,u!==null){let T=u.width,L=u.height;(a.width!==T||a.height!==L)&&this.setSize(T,L)}return M===!1&&v.setRenderTarget(a),_=v.toneMapping,v.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=_,x=!0;let u=performance.now(),T=(u-C)/1e3;C=u;let L=a,A=o;for(let N=0;N<R.length;N++){let G=R[N];G.enabled!==!1&&(G.render(v,A,L,T),G.needsSwap!==!1&&(L=A,A=A===o?l:o))}if(y!==v.outputColorSpace||S!==v.toneMapping){y=v.outputColorSpace,S=v.toneMapping,p.defines={},De.getTransfer(y)===ze&&(p.defines.SRGB_TRANSFER="");let N=Og[S];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=L.texture,v.setRenderTarget(b),v.render(d,g),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),p.dispose()}}var Kf=new An,jf=new Ni(1,1),Qf=new Yr(1),td=new Gr,ed=new bo,nd=new Xr,If=[],Pf=[],Lf=new Float32Array(16),Df=new Float32Array(9),Nf=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gl(i,t){let e=Pf[t];e===void 0&&(e=new Int32Array(t),Pf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),mn(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Df.set(n),i.uniformMatrix3fv(this.addr,!1,Df),mn(e,n)}}function qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Lf.set(n),i.uniformMatrix4fv(this.addr,!1,Lf),mn(e,n)}}function Xg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function Vl(i){return i.version===0&&(i.compareFunction=ah,i.needsUpdate=!0),i}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vl(jf):r=Kf,e.setTexture2D(t||r,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ed,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vl(Qf):r=nd,e.setTextureCube(t||r,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||td,s)}function sx(i){switch(i){case 5126:return zg;case 35664:return kg;case 35665:return Gg;case 35666:return Vg;case 35674:return Hg;case 35675:return Wg;case 35676:return qg;case 5124:case 35670:return Xg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return $g;case 36294:return Kg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(i,t){i.uniform1fv(this.addr,t)}function ax(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function ox(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function lx(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function cx(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hx(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ux(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fx(i,t){i.uniform1iv(this.addr,t)}function dx(i,t){i.uniform2iv(this.addr,t)}function px(i,t){i.uniform3iv(this.addr,t)}function mx(i,t){i.uniform4iv(this.addr,t)}function gx(i,t){i.uniform1uiv(this.addr,t)}function xx(i,t){i.uniform2uiv(this.addr,t)}function _x(i,t){i.uniform3uiv(this.addr,t)}function yx(i,t){i.uniform4uiv(this.addr,t)}function vx(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vl(jf):a=Kf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Mx(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ed,r[a])}function Sx(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vl(Qf):a=nd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function bx(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||td,r[a])}function Tx(i){switch(i){case 5126:return rx;case 35664:return ax;case 35665:return ox;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}var xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sx(e.type)}},_h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tx(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Uf(i,t){i.seq.push(t),i.map[t.id]=t}function wx(i,t,e){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),a=ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uf(e,c===void 0?new xh(o,i,t):new _h(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new yh(o),Uf(e,p)),e=p}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);wx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ff(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ax=37297,Ex=0;function Rx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Of=new Me;function Cx(i){De._getMatrix(Of,De.workingColorSpace,i);let t=`mat3( ${Of.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Rx(i.getShaderSource(t),o)}else return r}function Ix(i,t){let e=Cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Px={[Wc]:"Linear",[qc]:"Reinhard",[Xc]:"Cineon",[ca]:"ACESFilmic",[Zc]:"AgX",[Jc]:"Neutral",[Yc]:"Custom"};function Lx(i,t){let e=Px[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new X;function Dx(){De.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Ux(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function va(i){return i!==""}function zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(Ox,Bx)}function Bx(i,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(zx,kx)}function kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Gx={[ys]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function Vx(i){return Gx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hx={[es]:"ENVMAP_MODE_REFRACTION"};function Wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qx={[Jo]:"ENVMAP_BLENDING_MULTIPLY",[ju]:"ENVMAP_BLENDING_MIX",[Qu]:"ENVMAP_BLENDING_ADD"};function Xx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qx[i.combine]||"ENVMAP_BLENDING_NONE"}function Yx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Vx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Wx(e),p=Xx(e),d=Nx(e),g=Ux(r),y=s.createProgram(),S,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(va).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(va).join(`
`),x.length>0&&(x+=`
`)):(S=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),x=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?we.tonemapping_pars_fragment:"",e.toneMapping!==$n?Lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Ix("linearToOutputTexel",e.outputColorSpace),Dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),a=vh(a),a=zf(a,e),a=kf(a,e),o=vh(o),o=zf(o,e),o=kf(o,e),a=Gf(a),o=Gf(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=_+S+a,R=_+x+o,M=Ff(s,s.VERTEX_SHADER,b),C=Ff(s,s.FRAGMENT_SHADER,R);s.attachShader(y,M),s.attachShader(y,C),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function v(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(y)||"",G=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(C)||"",q=N.trim(),K=G.trim(),Q=U.trim(),j=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,M,C);else{let Y=Bf(s,M,"vertex"),nt=Bf(s,C,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+q+`
`+Y+`
`+nt)}else q!==""?ue("WebGLProgram: Program Info Log:",q):(K===""||Q==="")&&(H=!1);H&&(A.diagnostics={runnable:j,programLog:q,vertexShader:{log:K,prefix:S},fragmentShader:{log:Q,prefix:x}})}s.deleteShader(M),s.deleteShader(C),u=new ur(s,y),T=Fx(s,y)}let u;this.getUniforms=function(){return u===void 0&&v(this),u};let T;this.getAttributes=function(){return T===void 0&&v(this),T};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(y,Ax)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ex++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=C,this}var Zx=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=Zx++,this.code=t,this.usedTimes=0}};function Jx(i){return i===ns||i===ga||i===xa}function $x(i,t,e,n,s,r){let a=new $s,o=new Mh,l=new Set,c=[],f=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(u){return l.add(u),u===0?"uv":`uv${u}`}function y(u,T,L,A,N,G){let U=A.fog,q=N.geometry,K=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?A.environment:null,Q=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,j=t.get(u.envMap||K,Q),H=d[u.type],Y=n.precision;u.precision!==null&&(Y=n.getMaxPrecision(u.precision),Y!==u.precision&&ue("WebGLProgram.getParameters:",u.precision,"not supported, using",Y,"instead."));let nt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mt=nt!==void 0?nt.length:0,mt=0;q.morphAttributes.position!==void 0&&(mt=1),q.morphAttributes.normal!==void 0&&(mt=2),q.morphAttributes.color!==void 0&&(mt=3);let Wt,ct,Ct,Lt;if(H){let zt=bi[H];Wt=zt.vertexShader,ct=zt.fragmentShader}else{Wt=u.vertexShader,ct=u.fragmentShader;let zt=o.getVertexShaderStage(u),ce=o.getFragmentShaderStage(u);o.update(u,zt,ce),Ct=zt.id,Lt=ce.id}let kt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Ot=N.isInstancedMesh===!0,ne=N.isBatchedMesh===!0,Vt=!!u.map,Qt=!!u.matcap,le=!!j,vt=le&&j.isPMREMTexture===!0,Dt=!!u.aoMap,wt=!!u.lightMap,qt=!!u.bumpMap&&u.wireframe===!1,Nt=!!u.normalMap,Kt=!!u.displacementMap,it=!!u.emissiveMap,rt=!!u.metalnessMap,st=!!u.roughnessMap,O=u.anisotropy>0,w=u.clearcoat>0,lt=u.diffuseRoughness>0,xt=u.dispersion>0,ut=u.retroreflectivity>0,_t=u.iridescence>0,ie=u.sheen>0,pt=u.transmission>0,bt=O&&!!u.anisotropyMap,h=w&&!!u.clearcoatMap,m=w&&!!u.clearcoatNormalMap,I=w&&!!u.clearcoatRoughnessMap,V=lt&&!!u.diffuseRoughnessMap,k=_t&&!!u.iridescenceMap,P=_t&&!!u.iridescenceThicknessMap,W=ie&&!!u.sheenColorMap,F=ie&&!!u.sheenRoughnessMap,B=!!u.specularMap,at=!!u.specularColorMap,dt=!!u.specularIntensityMap,D=pt&&!!u.transmissionMap,tt=pt&&!!u.thicknessMap,St=!!u.gradientMap,Tt=!!u.alphaMap,Pt=u.alphaTest>0,Bt=!!u.alphaHash,Rt=!!u.extensions,gt=$n;u.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let te=vt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Gt={shaderID:H,shaderType:u.type,shaderName:u.name,vertexShader:Wt,fragmentShader:ct,defines:u.defines,customVertexShaderID:Ct,customFragmentShaderID:Lt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:Y,batching:ne,batchingColor:ne&&N._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&N.instanceColor!==null,instancingMorph:Ot&&N.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Vt,matcap:Qt,envMap:le,envMapMode:le&&j.mapping,envMapPMREM:vt,envMapMaxLod:vt?te.length-1:null,envMapSize:vt?te[0].width:null,aoMap:Dt,lightMap:wt,bumpMap:qt,normalMap:Nt,displacementMap:Kt,emissiveMap:it,normalMapObjectSpace:Nt&&u.normalMapType===sf,normalMapTangentSpace:Nt&&u.normalMapType===_a,packedNormalMap:Nt&&u.normalMapType===_a&&Jx(u.normalMap.format),metalnessMap:rt,roughnessMap:st,anisotropy:O,anisotropyMap:bt,clearcoat:w,clearcoatMap:h,clearcoatNormalMap:m,clearcoatRoughnessMap:I,diffuseRoughness:lt,diffuseRoughnessMap:V,dispersion:xt,retroreflection:ut,iridescence:_t,iridescenceMap:k,iridescenceThicknessMap:P,sheen:ie,sheenColorMap:W,sheenRoughnessMap:F,specularMap:B,specularColorMap:at,specularIntensityMap:dt,transmission:pt,transmissionMap:D,thicknessMap:tt,gradientMap:St,opaque:u.transparent===!1&&u.blending===cr&&u.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Pt,alphaHash:Bt,combine:u.combine,mapUv:Vt&&g(u.map.channel),aoMapUv:Dt&&g(u.aoMap.channel),lightMapUv:wt&&g(u.lightMap.channel),bumpMapUv:qt&&g(u.bumpMap.channel),normalMapUv:Nt&&g(u.normalMap.channel),displacementMapUv:Kt&&g(u.displacementMap.channel),emissiveMapUv:it&&g(u.emissiveMap.channel),metalnessMapUv:rt&&g(u.metalnessMap.channel),roughnessMapUv:st&&g(u.roughnessMap.channel),anisotropyMapUv:bt&&g(u.anisotropyMap.channel),clearcoatMapUv:h&&g(u.clearcoatMap.channel),clearcoatNormalMapUv:m&&g(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&g(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&g(u.diffuseRoughnessMap.channel),iridescenceMapUv:k&&g(u.iridescenceMap.channel),iridescenceThicknessMapUv:P&&g(u.iridescenceThicknessMap.channel),sheenColorMapUv:W&&g(u.sheenColorMap.channel),sheenRoughnessMapUv:F&&g(u.sheenRoughnessMap.channel),specularMapUv:B&&g(u.specularMap.channel),specularColorMapUv:at&&g(u.specularColorMap.channel),specularIntensityMapUv:dt&&g(u.specularIntensityMap.channel),transmissionMapUv:D&&g(u.transmissionMap.channel),thicknessMapUv:tt&&g(u.thicknessMap.channel),alphaMapUv:Tt&&g(u.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Nt||O),vertexNormals:!!q.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(Vt||Tt),fog:!!U,useFog:u.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||q.attributes.normal===void 0&&Nt===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Et,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:mt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:Vt&&u.map.isVideoTexture===!0&&De.getTransfer(u.map.colorSpace)===ze,decodeVideoTextureEmissive:it&&u.emissiveMap.isVideoTexture===!0&&De.getTransfer(u.emissiveMap.colorSpace)===ze,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===ke,flipSided:u.side===dn,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Rt&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&u.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function S(u){let T=[];if(u.shaderID?T.push(u.shaderID):(T.push(u.customVertexShaderID),T.push(u.customFragmentShaderID)),u.defines!==void 0)for(let L in u.defines)T.push(L),T.push(u.defines[L]);return u.isRawShaderMaterial===!1&&(x(T,u),_(T,u)),T.push(u.customProgramCacheKey),T.join()}function x(u,T){u.push(T.precision),u.push(T.outputColorSpace),u.push(T.envMapMode),u.push(T.envMapPMREM),u.push(T.envMapMaxLod),u.push(T.envMapSize),u.push(T.mapUv),u.push(T.alphaMapUv),u.push(T.lightMapUv),u.push(T.aoMapUv),u.push(T.bumpMapUv),u.push(T.normalMapUv),u.push(T.displacementMapUv),u.push(T.emissiveMapUv),u.push(T.metalnessMapUv),u.push(T.roughnessMapUv),u.push(T.anisotropyMapUv),u.push(T.clearcoatMapUv),u.push(T.clearcoatNormalMapUv),u.push(T.clearcoatRoughnessMapUv),u.push(T.diffuseRoughnessMapUv),u.push(T.iridescenceMapUv),u.push(T.iridescenceThicknessMapUv),u.push(T.sheenColorMapUv),u.push(T.sheenRoughnessMapUv),u.push(T.specularMapUv),u.push(T.specularColorMapUv),u.push(T.specularIntensityMapUv),u.push(T.transmissionMapUv),u.push(T.thicknessMapUv),u.push(T.combine),u.push(T.fogExp2),u.push(T.sizeAttenuation),u.push(T.morphTargetsCount),u.push(T.numSunLights),u.push(T.numDirLights),u.push(T.numPointLights),u.push(T.numSpotLights),u.push(T.numSpotLightMaps),u.push(T.numHemiLights),u.push(T.numRectAreaLights),u.push(T.numSunLightShadows),u.push(T.numDirLightShadows),u.push(T.numPointLightShadows),u.push(T.numSpotLightShadows),u.push(T.numSpotLightShadowsWithMaps),u.push(T.numLightProbeGrids),u.push(T.shadowMapType),u.push(T.toneMapping),u.push(T.numClippingPlanes),u.push(T.numClipIntersection),u.push(T.depthPacking)}function _(u,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function b(u){let T=d[u.type],L;if(T){let A=bi[T];L=bf.clone(A.uniforms)}else L=u.uniforms;return L}function R(u,T){let L=f.get(T);return L!==void 0?++L.usedTimes:(L=new Yx(i,T,u,s),c.push(L),f.set(T,L)),L}function M(u){if(--u.usedTimes===0){let T=c.indexOf(u);c[T]=c[c.length-1],c.pop(),f.delete(u.cacheKey),u.destroy()}}function C(u){o.remove(u)}function v(){o.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:b,acquireProgram:R,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:v}}function Kx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,y,S,x,_){let b=i[t];return b===void 0?(b={id:d.id,object:d,geometry:g,material:y,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:x,group:_},i[t]=b):(b.id=d.id,b.object=d,b.geometry=g,b.material=y,b.materialVariant=a(d),b.groupOrder=S,b.renderOrder=d.renderOrder,b.z=x,b.group=_),t++,b}function l(d,g,y,S,x,_,b){b.reversedDepth===!0&&(x=-x);let R=o(d,g,y,S,x,_);y.transmission>0?n.push(R):y.transparent===!0?s.push(R):e.push(R)}function c(d,g,y,S,x,_){let b=o(d,g,y,S,x,_);y.transmission>0?n.unshift(b):y.transparent===!0?s.unshift(b):e.unshift(b)}function f(d,g){e.length>1&&e.sort(d||jx),n.length>1&&n.sort(g||Hf),s.length>1&&s.sort(g||Hf)}function p(){for(let d=t,g=i.length;d<g;d++){let y=i[d];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:f}}function Qx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Wf,i.set(n,[a])):s>=r.length?(a=new Wf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new ee};break;case"SpotLight":e={position:new X,direction:new X,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function e_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var n_=0;function i_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s_(i){let t=new t_,e=e_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new ye,a=new ye;function o(c){let f=0,p=0,d=0,g=0,y=0,S=0,x=0,_=0,b=0,R=0,M=0,C=0,v=0,u=0,T=0,L=0;c.sort(i_);for(let N=0,G=c.length;N<G;N++){let U=c[N],q=U.color,K=U.intensity,Q=U.distance,j=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ns?j=U.shadow.map.texture:j=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)f+=q.r*K,p+=q.g*K,d+=q.b*K;else if(U.isSunLight){let H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,nt=e.get(U);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[y]=nt,n.sunShadowMap[y]=j;let Mt=Y.getViewportCount();for(let mt=0;mt<Mt;mt++)n.sunShadowMatrix[S+mt]=Y.getMatrix(mt),n.sunShadowCascade[S+mt]=Y._cascadeData[mt];S+=Mt,y++}n.sun[g]=H,g++}else if(U.isDirectionalLight){let H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,nt=e.get(U);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,n.directionalShadow[x]=nt,n.directionalShadowMap[x]=j,n.directionalShadowMatrix[x]=U.shadow.matrix,C++}n.directional[x]=H,x++}else if(U.isSpotLight){let H=t.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(q).multiplyScalar(K),H.distance=Q,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,n.spot[b]=H;let Y=U.shadow;if(U.map&&(n.spotLightMap[T]=U.map,T++,Y.updateMatrices(U),U.castShadow&&L++),n.spotLightMatrix[b]=Y.matrix,U.castShadow){let nt=e.get(U);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,n.spotShadow[b]=nt,n.spotShadowMap[b]=j,u++}b++}else if(U.isRectAreaLight){let H=t.get(U);H.color.copy(q).multiplyScalar(K),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),n.rectArea[R]=H,R++}else if(U.isPointLight){let H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),H.distance=U.distance,H.decay=U.decay,U.castShadow){let Y=U.shadow,nt=e.get(U);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,nt.shadowCameraNear=Y.camera.near,nt.shadowCameraFar=Y.camera.far,n.pointShadow[_]=nt,n.pointShadowMap[_]=j,n.pointShadowMatrix[_]=U.shadow.matrix,v++}n.point[_]=H,_++}else if(U.isHemisphereLight){let H=t.get(U);H.skyColor.copy(U.color).multiplyScalar(K),H.groundColor.copy(U.groundColor).multiplyScalar(K),n.hemi[M]=H,M++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=d;let A=n.hash;(A.sunLength!==g||A.directionalLength!==x||A.pointLength!==_||A.spotLength!==b||A.rectAreaLength!==R||A.hemiLength!==M||A.numSunShadows!==y||A.numDirectionalShadows!==C||A.numPointShadows!==v||A.numSpotShadows!==u||A.numSpotMaps!==T)&&(n.sun.length=g,n.directional.length=x,n.spot.length=b,n.rectArea.length=R,n.point.length=_,n.hemi.length=M,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+T-L,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=L,A.sunLength=g,A.directionalLength=x,A.pointLength=_,A.spotLength=b,A.rectAreaLength=R,A.hemiLength=M,A.numSunShadows=y,A.numDirectionalShadows=C,A.numPointShadows=v,A.numSpotShadows=u,A.numSpotMaps=T,n.version=n_++)}function l(c,f){let p=0,d=0,g=0,y=0,S=0,x=0,_=f.matrixWorldInverse;for(let b=0,R=c.length;b<R;b++){let M=c[b];if(M.isSunLight){let C=n.sun[p];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(_),p++}else if(M.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),d++}else if(M.isSpotLight){let C=n.spot[y];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),y++}else if(M.isRectAreaLight){let C=n.rectArea[S];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(_),a.identity(),r.copy(M.matrixWorld),r.premultiply(_),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){let C=n.point[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(_),g++}else if(M.isHemisphereLight){let C=n.hemi[x];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(_),x++}}}return{setup:o,setupView:l,state:n}}function qf(i){let t=new s_(i),e=[],n=[],s=[];function r(p){f.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qf(i),t.set(s,[o])):r>=a.length?(o=new qf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],c_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Xf=new ye,ya=new X,mh=new X;function h_(i,t,e){let n=new Yi,s=new Ut,r=new Ut,a=new Fe,o=new Fo,l=new Oo,c={},f=e.maxTextureSize,p={[ts]:dn,[dn]:ts,[ke]:ke},d=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:a_,fragmentShader:o_}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let y=new Ie;y.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new de(y,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ys;let _=this.type;this.render=function(v,u,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||v.length===0)return;this.type===Du&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ys);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(vs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let U=_!==this.type;U&&u.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(K=>K.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,K=v.length;q<K;q++){let Q=v[q],j=Q.shadow;if(j===void 0){ue("WebGLShadowMap:",Q,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let H=j.getFrameExtents();s.multiply(H),r.copy(j.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/H.x),s.x=r.x*H.x,j.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/H.y),s.y=r.y*H.y,j.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=Y,j.map===null||U===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===lr){if(Q.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Dn(s.x,s.y,{format:ns,type:Xn,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),j.map.texture.name=Q.name+".shadowMap",j.map.depthTexture=new Ni(s.x,s.y,zn),j.map.depthTexture.name=Q.name+".shadowMapDepth",j.map.depthTexture.format=mi,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=nn,j.map.depthTexture.magFilter=nn}else Q.isPointLight?(j.map=new Ma(s.x),j.map.depthTexture=new Yr(s.x,li)):(j.map=new Dn(s.x,s.y),j.map.depthTexture=new Ni(s.x,s.y,li)),j.map.depthTexture.name=Q.name+".shadowMap",j.map.depthTexture.format=mi,this.type===ys?(j.map.depthTexture.compareFunction=Y?rh:sh,j.map.depthTexture.minFilter=Ln,j.map.depthTexture.magFilter=Ln):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=nn,j.map.depthTexture.magFilter=nn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let nt=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();Q.isPointLight!==!0&&j.updateMatrices(Q,T);let Mt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:T.layers;for(let mt=0;mt<nt;mt++){let Wt=j.getCamera(mt);if(Q.isPointLight){let ct=j.camera,Ct=j.matrix,Lt=Q.distance||ct.far;Lt!==ct.far&&(ct.far=Lt,ct.updateProjectionMatrix()),ya.setFromMatrixPosition(Q.matrixWorld),ct.position.copy(ya),mh.copy(ct.position),mh.add(l_[mt]),ct.up.copy(c_[mt]),ct.lookAt(mh),ct.updateMatrixWorld(),Ct.makeTranslation(-ya.x,-ya.y,-ya.z),Xf.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Xf,ct.coordinateSystem,ct.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(j.map),i.clear());let ct=j.getViewport(mt);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),G.viewport(a)}n=j.getFrustum(mt),M(u,T,Wt,Q,Mt,this.type)}j.isPointLightShadow!==!0&&this.type===lr&&b(j,T),j.needsUpdate=!1}_=this.type,x.needsUpdate=!1,i.setRenderTarget(L,A,N)};function b(v,u){let T=t.update(S);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,g.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),v.mapPass===null?v.mapPass=new Dn(s.x,s.y,{format:ns,type:Xn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(u,null,T,d,S,null),g.uniforms.shadow_pass.value=v.mapPass.texture,g.uniforms.resolution.value.set(v.map.width,v.map.height),g.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(u,null,T,g,S,null)}function R(v,u,T,L){let A=null,N=T.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)A=N;else if(A=T.isPointLight===!0?l:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let G=A.uuid,U=u.uuid,q=c[G];q===void 0&&(q={},c[G]=q);let K=q[U];K===void 0&&(K=A.clone(),q[U]=K,u.addEventListener("dispose",C)),A=K}if(A.visible=u.visible,A.wireframe=u.wireframe,L===lr?A.side=u.shadowSide!==null?u.shadowSide:u.side:A.side=u.shadowSide!==null?u.shadowSide:p[u.side],A.alphaMap=u.alphaMap,A.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,A.map=u.map,A.clipShadows=u.clipShadows,A.clippingPlanes=u.clippingPlanes,A.clipIntersection=u.clipIntersection,A.displacementMap=u.displacementMap,A.displacementScale=u.displacementScale,A.displacementBias=u.displacementBias,A.wireframeLinewidth=u.wireframeLinewidth,A.linewidth=u.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let G=i.properties.get(A);G.light=T}return A}function M(v,u,T,L,A,N){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&N===lr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,v.matrixWorld);let q=t.update(v),K=v.material;if(Array.isArray(K)){let Q=q.groups;for(let j=0,H=Q.length;j<H;j++){let Y=Q[j],nt=K[Y.materialIndex];if(nt&&nt.visible){let Mt=R(v,nt,L,N);v.onBeforeShadow(i,v,u,T,q,Mt,Y),i.renderBufferDirect(T,null,q,Mt,v,Y),v.onAfterShadow(i,v,u,T,q,Mt,Y)}}}else if(K.visible){let Q=R(v,K,L,N);v.onBeforeShadow(i,v,u,T,q,Q,null),i.renderBufferDirect(T,null,q,Q,v,null),v.onAfterShadow(i,v,u,T,q,Q,null)}}let U=v.children;for(let q=0,K=U.length;q<K;q++)M(U[q],u,T,L,A,N)}function C(v){v.target.removeEventListener("dispose",C);for(let T in c){let L=c[T],A=v.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function u_(i,t){function e(){let D=!1,tt=new Fe,St=null,Tt=new Fe(0,0,0,0);return{setMask:function(Pt){St!==Pt&&!D&&(i.colorMask(Pt,Pt,Pt,Pt),St=Pt)},setLocked:function(Pt){D=Pt},setClear:function(Pt,Bt,Rt,gt,te){te===!0&&(Pt*=gt,Bt*=gt,Rt*=gt),tt.set(Pt,Bt,Rt,gt),Tt.equals(tt)===!1&&(i.clearColor(Pt,Bt,Rt,gt),Tt.copy(tt))},reset:function(){D=!1,St=null,Tt.set(-1,0,0,0)}}}function n(){let D=!1,tt=!1,St=null,Tt=null,Pt=null;return{setReversed:function(Bt){if(tt!==Bt){let Rt=t.get("EXT_clip_control");Bt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),tt=Bt;let gt=Pt;Pt=null,this.setClear(gt)}},getReversed:function(){return tt},setTest:function(Bt){Bt?Et(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(Bt){St!==Bt&&!D&&(i.depthMask(Bt),St=Bt)},setFunc:function(Bt){if(tt&&(Bt=pf[Bt]),Tt!==Bt){switch(Bt){case ho:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=Bt}},setLocked:function(Bt){D=Bt},setClear:function(Bt){Pt!==Bt&&(Pt=Bt,tt&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){D=!1,St=null,Tt=null,Pt=null,tt=!1}}}function s(){let D=!1,tt=null,St=null,Tt=null,Pt=null,Bt=null,Rt=null,gt=null,te=null;return{setTest:function(Gt){D||(Gt?Et(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Gt){tt!==Gt&&!D&&(i.stencilMask(Gt),tt=Gt)},setFunc:function(Gt,zt,ce){(St!==Gt||Tt!==zt||Pt!==ce)&&(i.stencilFunc(Gt,zt,ce),St=Gt,Tt=zt,Pt=ce)},setOp:function(Gt,zt,ce){(Bt!==Gt||Rt!==zt||gt!==ce)&&(i.stencilOp(Gt,zt,ce),Bt=Gt,Rt=zt,gt=ce)},setLocked:function(Gt){D=Gt},setClear:function(Gt){te!==Gt&&(i.clearStencil(Gt),te=Gt)},reset:function(){D=!1,tt=null,St=null,Tt=null,Pt=null,Bt=null,Rt=null,gt=null,te=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},p={},d={},g=new WeakMap,y=[],S=null,x=!1,_=null,b=null,R=null,M=null,C=null,v=null,u=null,T=new ee(0,0,0),L=0,A=!1,N=null,G=null,U=null,q=null,K=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,H=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Y)[1]),j=H>=1):Y.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),j=H>=2);let nt=null,Mt={},mt=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),ct=new Fe().fromArray(mt),Ct=new Fe().fromArray(Wt);function Lt(D,tt,St,Tt){let Pt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(D,Bt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<St;Rt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(tt+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Bt}let kt={};kt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(i.DEPTH_TEST),a.setFunc(qs),Nt(!1),Kt(zc),Et(i.CULL_FACE),wt(vs);function Et(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function Ot(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function ne(D,tt){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===tt&&d[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),d[i.DRAW_FRAMEBUFFER]=tt,d[i.READ_FRAMEBUFFER]=tt,!0):d[D]===tt?!1:(i.bindFramebuffer(D,tt),d[D]=tt,!0)}function Vt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function Qt(D,tt){let St=y,Tt=!1;if(D){St=g.get(tt),St===void 0&&(St=[],g.set(tt,St));let Pt=D.textures;if(St.length!==Pt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,Rt=Pt.length;Bt<Rt;Bt++)St[Bt]=i.COLOR_ATTACHMENT0+Bt;St.length=Pt.length,Tt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(St)}function le(D){return S!==D?(i.useProgram(D),S=D,!0):!1}let vt={[Ms]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};vt[Ou]=i.MIN,vt[Bu]=i.MAX;let Dt={[zu]:i.ZERO,[ku]:i.ONE,[Gu]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[Hc]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[Ju]:i.ONE_MINUS_CONSTANT_COLOR,[$u]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(D,tt,St,Tt,Pt,Bt,Rt,gt,te,Gt){if(D===vs){x===!0&&(Ot(i.BLEND),x=!1);return}if(x===!1&&(Et(i.BLEND),x=!0),D!==Nu){if(D!==_||Gt!==A){if((b!==Ms||C!==Ms)&&(i.blendEquation(i.FUNC_ADD),b=Ms,C=Ms),Gt)switch(D){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case la:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",D);break}else switch(D){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case la:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kc:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",D);break}R=null,M=null,v=null,u=null,T.set(0,0,0),L=0,_=D,A=Gt}return}Pt=Pt||tt,Bt=Bt||St,Rt=Rt||Tt,(tt!==b||Pt!==C)&&(i.blendEquationSeparate(vt[tt],vt[Pt]),b=tt,C=Pt),(St!==R||Tt!==M||Bt!==v||Rt!==u)&&(i.blendFuncSeparate(Dt[St],Dt[Tt],Dt[Bt],Dt[Rt]),R=St,M=Tt,v=Bt,u=Rt),(gt.equals(T)===!1||te!==L)&&(i.blendColor(gt.r,gt.g,gt.b,te),T.copy(gt),L=te),_=D,A=!1}function qt(D,tt){D.side===ke?Ot(i.CULL_FACE):Et(i.CULL_FACE);let St=D.side===dn;tt&&(St=!St),Nt(St),D.blending===cr&&D.transparent===!1?wt(vs):wt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Tt=D.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),rt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function Kt(D){D!==Pu?(Et(i.CULL_FACE),D!==G&&(D===zc?i.cullFace(i.BACK):D===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),G=D}function it(D){D!==U&&(j&&i.lineWidth(D),U=D)}function rt(D,tt,St){D?(Et(i.POLYGON_OFFSET_FILL),(q!==tt||K!==St)&&(q=tt,K=St,a.getReversed()&&(tt=-tt,St=-St),i.polygonOffset(tt,St))):Ot(i.POLYGON_OFFSET_FILL)}function st(D){D?Et(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function O(D){D===void 0&&(D=i.TEXTURE0+Q-1),nt!==D&&(i.activeTexture(D),nt=D)}function w(D,tt,St){St===void 0&&(nt===null?St=i.TEXTURE0+Q-1:St=nt);let Tt=Mt[St];Tt===void 0&&(Tt={type:void 0,texture:void 0},Mt[St]=Tt),(Tt.type!==D||Tt.texture!==tt)&&(nt!==St&&(i.activeTexture(St),nt=St),i.bindTexture(D,tt||kt[D]),Tt.type=D,Tt.texture=tt)}function lt(){let D=Mt[nt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function _t(){try{i.texSubImage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function ie(){try{i.texSubImage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function pt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function h(){try{i.texStorage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function m(){try{i.texStorage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function I(){try{i.texImage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function V(){try{i.texImage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function k(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function P(D,tt){p[D]!==tt&&(i.pixelStorei(D,tt),p[D]=tt)}function W(D){ct.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ct.copy(D))}function F(D){Ct.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Ct.copy(D))}function B(D,tt){let St=c.get(tt);St===void 0&&(St=new WeakMap,c.set(tt,St));let Tt=St.get(D);Tt===void 0&&(Tt=i.getUniformBlockIndex(tt,D.name),i.uniformBlockBinding(tt,Tt,Tt),St.set(D,Tt))}function at(D,tt,St){let Pt=c.get(tt).get(D);l[Pt]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,St),l[Pt]=St)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},nt=null,Mt={},d={},l={},g=new WeakMap,y=[],S=null,x=!1,_=null,b=null,R=null,M=null,C=null,v=null,u=null,T=new ee(0,0,0),L=0,A=!1,N=null,G=null,U=null,q=null,K=null,ct.set(0,0,i.canvas.width,i.canvas.height),Ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:Ot,bindFramebuffer:ne,getBoundFramebuffer:Vt,drawBuffers:Qt,useProgram:le,setBlending:wt,setMaterial:qt,setFlipSided:Nt,setCullFace:Kt,setLineWidth:it,setPolygonOffset:rt,setScissorTest:st,activeTexture:O,bindTexture:w,unbindTexture:lt,compressedTexImage2D:xt,compressedTexImage3D:ut,texImage2D:I,texImage3D:V,pixelStorei:P,getParameter:k,updateUBOMapping:B,uniformBlockBinding:at,texStorage2D:h,texStorage3D:m,texSubImage2D:_t,texSubImage3D:ie,compressedTexSubImage2D:pt,compressedTexSubImage3D:bt,scissor:W,viewport:F,reset:dt}}function f_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,f=new WeakMap,p=new Set,d,g=new WeakMap,y=new Set,S=new FinalizationRegistry(h=>y.delete(h)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(h,m){return x?new OffscreenCanvas(h,m):Ys("canvas")}function b(h,m,I){let V=1,k=bt(h);if((k.width>I||k.height>I)&&(V=I/Math.max(k.width,k.height)),V<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){let P=Math.floor(V*k.width),W=Math.floor(V*k.height);d===void 0&&(d=_(P,W));let F=m?_(P,W):d;return F.width=P,F.height=W,F.getContext("2d").drawImage(h,0,0,P,W),ue("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+P+"x"+W+")."),F}else return"data"in h&&ue("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),h;return h}function R(h){return h.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:h.generateMipmaps}function M(h){i.generateMipmap(h)}function C(h){return h.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?i.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(h,m,I,V,k,P=!1){if(h!==null){if(i[h]!==void 0)return i[h];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let W;V&&(W=t.get("EXT_texture_norm16"),W||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=m;if(m===i.RED&&(I===i.FLOAT&&(F=i.R32F),I===i.HALF_FLOAT&&(F=i.R16F),I===i.UNSIGNED_BYTE&&(F=i.R8),I===i.UNSIGNED_SHORT&&W&&(F=W.R16_EXT),I===i.SHORT&&W&&(F=W.R16_SNORM_EXT)),m===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.R8UI),I===i.UNSIGNED_SHORT&&(F=i.R16UI),I===i.UNSIGNED_INT&&(F=i.R32UI),I===i.BYTE&&(F=i.R8I),I===i.SHORT&&(F=i.R16I),I===i.INT&&(F=i.R32I)),m===i.RG&&(I===i.FLOAT&&(F=i.RG32F),I===i.HALF_FLOAT&&(F=i.RG16F),I===i.UNSIGNED_BYTE&&(F=i.RG8),I===i.UNSIGNED_SHORT&&W&&(F=W.RG16_EXT),I===i.SHORT&&W&&(F=W.RG16_SNORM_EXT)),m===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.RG8UI),I===i.UNSIGNED_SHORT&&(F=i.RG16UI),I===i.UNSIGNED_INT&&(F=i.RG32UI),I===i.BYTE&&(F=i.RG8I),I===i.SHORT&&(F=i.RG16I),I===i.INT&&(F=i.RG32I)),m===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.RGB8UI),I===i.UNSIGNED_SHORT&&(F=i.RGB16UI),I===i.UNSIGNED_INT&&(F=i.RGB32UI),I===i.BYTE&&(F=i.RGB8I),I===i.SHORT&&(F=i.RGB16I),I===i.INT&&(F=i.RGB32I)),m===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),I===i.UNSIGNED_INT&&(F=i.RGBA32UI),I===i.BYTE&&(F=i.RGBA8I),I===i.SHORT&&(F=i.RGBA16I),I===i.INT&&(F=i.RGBA32I)),m===i.RGB&&(I===i.UNSIGNED_SHORT&&W&&(F=W.RGB16_EXT),I===i.SHORT&&W&&(F=W.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),m===i.RGBA){let B=P?zr:De.getTransfer(k);I===i.FLOAT&&(F=i.RGBA32F),I===i.HALF_FLOAT&&(F=i.RGBA16F),I===i.UNSIGNED_BYTE&&(F=B===ze?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&W&&(F=W.RGBA16_EXT),I===i.SHORT&&W&&(F=W.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function u(h,m){let I;return h?m===null||m===li||m===Ss?I=i.DEPTH24_STENCIL8:m===zn?I=i.DEPTH32F_STENCIL8:m===hr&&(I=i.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===li||m===Ss?I=i.DEPTH_COMPONENT24:m===zn?I=i.DEPTH_COMPONENT32F:m===hr&&(I=i.DEPTH_COMPONENT16),I}function T(h,m){return R(h)===!0||h.isFramebufferTexture&&h.minFilter!==nn&&h.minFilter!==Ln?Math.log2(Math.max(m.width,m.height))+1:h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?m.mipmaps.length:1}function L(h){let m=new WeakRef(h);n.get(h).__ref=m,y.add(m),S.register(h,m,m)}function A(h){let m=n.get(h).__ref;m!==void 0&&(y.delete(m),S.unregister(m))}function N(h){U(h.target)}function G(h){q(h.target)}function U(h){h.removeEventListener("dispose",N),A(h),Q(h),h.isVideoTexture&&f.delete(h),h.isHTMLTexture&&p.delete(h)}function q(h){h.removeEventListener("dispose",G),A(h),H(h)}function K(){for(let h of y){let m=h.deref();m!==void 0&&(m.isRenderTarget===!0?q(m):U(m))}y.clear(),p.clear()}function Q(h){let m=n.get(h);if(m.__webglInit===void 0)return;let I=h.source,V=g.get(I);if(V){let k=V[m.__cacheKey];k.usedTimes--,k.usedTimes===0&&j(h),Object.keys(V).length===0&&g.delete(I)}n.remove(h)}function j(h){let m=n.get(h);i.deleteTexture(m.__webglTexture);let I=h.source,V=g.get(I);delete V[m.__cacheKey],a.memory.textures--}function H(h){let m=n.get(h);m.__depthDisposeCallback&&m.__depthDisposeCallback();let I=h.depthTexture;if(I&&I.renderTarget===h&&U(I),h.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(m.__webglFramebuffer[k]))for(let P=0;P<m.__webglFramebuffer[k].length;P++)i.deleteFramebuffer(m.__webglFramebuffer[k][P]);else i.deleteFramebuffer(m.__webglFramebuffer[k]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[k])}else{if(Array.isArray(m.__webglFramebuffer))for(let k=0;k<m.__webglFramebuffer.length;k++)i.deleteFramebuffer(m.__webglFramebuffer[k]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let k=0;k<m.__webglColorRenderbuffer.length;k++)m.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[k]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let V=h.textures;for(let k=0,P=V.length;k<P;k++){let W=n.get(V[k]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(V[k])}n.remove(h)}let Y=0;function nt(){Y=0}function Mt(){return Y}function mt(h){Y=h}function Wt(){let h=Y;return h>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(h+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,h}function ct(h){let m=[];return m.push(h.wrapS),m.push(h.wrapT),m.push(h.wrapR||0),m.push(h.magFilter),m.push(h.minFilter),m.push(h.anisotropy),m.push(h.internalFormat),m.push(h.format),m.push(h.type),m.push(h.generateMipmaps),m.push(h.mipmapsAutoUpdate),m.push(h.premultiplyAlpha),m.push(h.flipY),m.push(h.unpackAlignment),m.push(h.colorSpace),m.join()}function Ct(h,m){let I=n.get(h);if(h.isVideoTexture&&ie(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&I.__version!==h.version){let V=h.image;if(V===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(I,h,m);return}}else h.isExternalTexture&&(I.__webglTexture=h.sourceTexture?h.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+m)}function Lt(h,m){let I=n.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&I.__version!==h.version){wt(I,h,m);return}else h.isExternalTexture&&(I.__webglTexture=h.sourceTexture?h.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+m)}function kt(h,m){let I=n.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&I.__version!==h.version){wt(I,h,m);return}e.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+m)}function Et(h,m){let I=n.get(h);if(h.version>0&&I.__version!==h.version){qt(I,h,m);return}e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+m)}let Ot={[xn]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},ne={[nn]:i.NEAREST,[$o]:i.NEAREST_MIPMAP_NEAREST,[Kc]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[ef]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Vt={[af]:i.NEVER,[ah]:i.ALWAYS,[of]:i.LESS,[sh]:i.LEQUAL,[lf]:i.EQUAL,[rh]:i.GEQUAL,[cf]:i.GREATER,[hf]:i.NOTEQUAL};function Qt(h,m){let I=m.magFilter,V=m.minFilter;if(m.type===zn&&m.format!==mi&&m.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((I!==nn||V!==nn&&V!==$o)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=nn,V=V!==nn&&V!==Ln&&m.mipmaps.length>0?$o:nn),i.texParameteri(h,i.TEXTURE_WRAP_S,Ot[m.wrapS]),i.texParameteri(h,i.TEXTURE_WRAP_T,Ot[m.wrapT]),(h===i.TEXTURE_3D||h===i.TEXTURE_2D_ARRAY)&&i.texParameteri(h,i.TEXTURE_WRAP_R,Ot[m.wrapR]),i.texParameteri(h,i.TEXTURE_MAG_FILTER,ne[I]),i.texParameteri(h,i.TEXTURE_MIN_FILTER,ne[V]),m.compareFunction&&(i.texParameteri(h,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(h,i.TEXTURE_COMPARE_FUNC,Vt[m.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===nn||m.minFilter!==Kc&&m.minFilter!==Bi||m.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(h,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function le(h,m){let I=!1;h.__webglInit===void 0&&(h.__webglInit=!0,m.addEventListener("dispose",N),L(m));let V=m.source,k=g.get(V);k===void 0&&(k={},g.set(V,k));let P=ct(m);if(P!==h.__cacheKey){k[P]===void 0&&(k[P]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),k[P].usedTimes++;let W=k[h.__cacheKey];W!==void 0&&(k[h.__cacheKey].usedTimes--,W.usedTimes===0&&j(m)),h.__cacheKey=P,h.__webglTexture=k[P].texture}return I}function vt(h,m,I){return Math.floor(Math.floor(h/I)/m)}function Dt(h,m,I,V){let P=h.updateRanges;if(P.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,I,V,m.data);else{P.sort((dt,D)=>dt.start-D.start);let W=0;for(let dt=1;dt<P.length;dt++){let D=P[W],tt=P[dt],St=D.start+D.count,Tt=vt(tt.start,m.width,4),Pt=vt(D.start,m.width,4);tt.start<=St+1&&Tt===Pt&&vt(tt.start+tt.count-1,m.width,4)===Tt?D.count=Math.max(D.count,tt.start+tt.count-D.start):(++W,P[W]=tt)}P.length=W+1;let F=e.getParameter(i.UNPACK_ROW_LENGTH),B=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let dt=0,D=P.length;dt<D;dt++){let tt=P[dt],St=Math.floor(tt.start/4),Tt=Math.ceil(tt.count/4),Pt=St%m.width,Bt=Math.floor(St/m.width),Rt=Tt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Bt,Rt,gt,I,V,m.data)}h.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,F),e.pixelStorei(i.UNPACK_SKIP_PIXELS,B),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function wt(h,m,I){let V=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(V=i.TEXTURE_3D);let k=le(h,m),P=m.source;e.bindTexture(V,h.__webglTexture,i.TEXTURE0+I);let W=n.get(P);if(P.version!==W.__version||k===!0){if(e.activeTexture(i.TEXTURE0+I),(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)===!1){let gt=De.getPrimaries(De.workingColorSpace),te=m.colorSpace===zi?null:De.getPrimaries(m.colorSpace),Gt=m.colorSpace===zi||gt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment);let B=b(m.image,!1,s.maxTextureSize);B=pt(m,B);let at=r.convert(m.format,m.colorSpace),dt=r.convert(m.type),D=v(m.internalFormat,at,dt,m.normalized,m.colorSpace,m.isVideoTexture);Qt(V,m);let tt,St=m.mipmaps,Tt=m.isVideoTexture!==!0,Pt=W.__version===void 0||k===!0,Bt=P.dataReady,Rt=T(m,B);if(m.isDepthTexture)D=u(m.format===Mi,m.type),Pt&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,D,B.width,B.height):e.texImage2D(i.TEXTURE_2D,0,D,B.width,B.height,0,at,dt,null));else if(m.isDataTexture)if(St.length>0){Tt&&Pt&&e.texStorage2D(i.TEXTURE_2D,Rt,D,St[0].width,St[0].height);for(let gt=0,te=St.length;gt<te;gt++)tt=St[gt],Tt?Bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,tt.width,tt.height,at,dt,tt.data):e.texImage2D(i.TEXTURE_2D,gt,D,tt.width,tt.height,0,at,dt,tt.data);m.generateMipmaps=!1}else Tt?(Pt&&e.texStorage2D(i.TEXTURE_2D,Rt,D,B.width,B.height),Bt&&Dt(m,B,at,dt)):e.texImage2D(i.TEXTURE_2D,0,D,B.width,B.height,0,at,dt,B.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){Tt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,D,St[0].width,St[0].height,B.depth);for(let gt=0,te=St.length;gt<te;gt++)if(tt=St[gt],m.format!==Kn)if(at!==null)if(Tt){if(Bt)if(m.layerUpdates.size>0){let Gt=dh(tt.width,tt.height,m.format,m.type);for(let zt of m.layerUpdates){let ce=tt.data.subarray(zt*Gt/tt.data.BYTES_PER_ELEMENT,(zt+1)*Gt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,zt,tt.width,tt.height,1,at,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,tt.width,tt.height,B.depth,at,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,D,tt.width,tt.height,B.depth,0,tt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,tt.width,tt.height,B.depth,at,dt,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,D,tt.width,tt.height,B.depth,0,at,dt,tt.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{Tt&&Pt&&e.texStorage2D(i.TEXTURE_2D,Rt,D,St[0].width,St[0].height);for(let gt=0,te=St.length;gt<te;gt++)tt=St[gt],m.format!==Kn?at!==null?Tt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,tt.width,tt.height,at,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,D,tt.width,tt.height,0,tt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,tt.width,tt.height,at,dt,tt.data):e.texImage2D(i.TEXTURE_2D,gt,D,tt.width,tt.height,0,at,dt,tt.data)}else if(m.isDataArrayTexture)if(Tt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,D,B.width,B.height,B.depth),Bt)if(m.layerUpdates.size>0){let gt=dh(B.width,B.height,m.format,m.type);for(let te of m.layerUpdates){let Gt=B.data.subarray(te*gt/B.data.BYTES_PER_ELEMENT,(te+1)*gt/B.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,B.width,B.height,1,at,dt,Gt)}m.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,at,dt,B.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,B.width,B.height,B.depth,0,at,dt,B.data);else if(m.isData3DTexture)Tt?(Pt&&e.texStorage3D(i.TEXTURE_3D,Rt,D,B.width,B.height,B.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,at,dt,B.data)):e.texImage3D(i.TEXTURE_3D,0,D,B.width,B.height,B.depth,0,at,dt,B.data);else if(m.isFramebufferTexture){if(Pt)if(Tt)e.texStorage2D(i.TEXTURE_2D,Rt,D,B.width,B.height);else{let gt=B.width,te=B.height;for(let Gt=0;Gt<Rt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,D,gt,te,0,at,dt,null),gt>>=1,te>>=1}}else if(m.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),B.hasAttribute("drawable")||B.setAttribute("drawable",""),B.parentNode!==gt){gt.appendChild(B),p.add(m),gt.onpaint=ce=>{let Pe=ce.changedElements;for(let Ae of p)Pe.includes(Ae.image)&&(Ae.needsUpdate=!0)},gt.requestPaint();return}let te;try{te=gt.getElementImageDefaultSize(B)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;gt.requestPaint();return}let Gt=Math.ceil(te.width),zt=Math.ceil(te.height);if(Gt===0||zt===0)return;(Pt||h.__width!==Gt||h.__height!==zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,zt,0,i.RGBA,i.UNSIGNED_BYTE,null),h.__width=Gt,h.__height=zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,B,{width:Gt,height:zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(Tt&&Pt){let gt=bt(St[0]);e.texStorage2D(i.TEXTURE_2D,Rt,D,gt.width,gt.height)}for(let gt=0,te=St.length;gt<te;gt++)tt=St[gt],Tt?Bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,at,dt,tt):e.texImage2D(i.TEXTURE_2D,gt,D,at,dt,tt);m.generateMipmaps=!1}else if(Tt){if(Pt){let gt=bt(B);e.texStorage2D(i.TEXTURE_2D,Rt,D,gt.width,gt.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,dt,B)}else e.texImage2D(i.TEXTURE_2D,0,D,at,dt,B);R(m)&&m.mipmapsAutoUpdate===!0&&M(V),W.__version=P.version,m.onUpdate&&m.onUpdate(m)}h.__version=m.version}function qt(h,m,I){if(m.image.length!==6)return;let V=le(h,m),k=m.source;e.bindTexture(i.TEXTURE_CUBE_MAP,h.__webglTexture,i.TEXTURE0+I);let P=n.get(k);if(k.version!==P.__version||V===!0){e.activeTexture(i.TEXTURE0+I);let W=De.getPrimaries(De.workingColorSpace),F=m.colorSpace===zi?null:De.getPrimaries(m.colorSpace),B=m.colorSpace===zi||W===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let at=m.isCompressedTexture||m.image[0].isCompressedTexture,dt=m.image[0]&&m.image[0].isDataTexture,D=[];for(let zt=0;zt<6;zt++)!at&&!dt?D[zt]=b(m.image[zt],!0,s.maxCubemapSize):D[zt]=dt?m.image[zt].image:m.image[zt],D[zt]=pt(m,D[zt]);let tt=D[0],St=r.convert(m.format,m.colorSpace),Tt=r.convert(m.type),Pt=v(m.internalFormat,St,Tt,m.normalized,m.colorSpace),Bt=m.isVideoTexture!==!0,Rt=P.__version===void 0||V===!0,gt=k.dataReady,te=T(m,tt);Qt(i.TEXTURE_CUBE_MAP,m);let Gt;if(m.isDepthTexture){if(Pt=u(m.format===Mi,m.type),Rt)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,tt.width,tt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Pt,tt.width,tt.height,0,St,Tt,null)}else if(at){Bt&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Pt,tt.width,tt.height);for(let zt=0;zt<6;zt++){Gt=D[zt].mipmaps;for(let ce=0;ce<Gt.length;ce++){let Pe=Gt[ce];m.format!==Kn?St!==null?Bt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce,0,0,Pe.width,Pe.height,St,Pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce,Pt,Pe.width,Pe.height,0,Pe.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce,0,0,Pe.width,Pe.height,St,Tt,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce,Pt,Pe.width,Pe.height,0,St,Tt,Pe.data)}}}else{if(Gt=m.mipmaps,Bt&&Rt){Gt.length>0&&te++;let zt=bt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Pt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(dt){Bt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,D[zt].width,D[zt].height,St,Tt,D[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Pt,D[zt].width,D[zt].height,0,St,Tt,D[zt].data);for(let ce=0;ce<Gt.length;ce++){let Ae=Gt[ce].image[zt].image;Bt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce+1,0,0,Ae.width,Ae.height,St,Tt,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce+1,Pt,Ae.width,Ae.height,0,St,Tt,Ae.data)}}else{Bt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,St,Tt,D[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Pt,St,Tt,D[zt]);for(let ce=0;ce<Gt.length;ce++){let Pe=Gt[ce];Bt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce+1,0,0,St,Tt,Pe.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce+1,Pt,St,Tt,Pe.image[zt])}}}R(m)&&m.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),P.__version=k.version,m.onUpdate&&m.onUpdate(m)}h.__version=m.version}function Nt(h,m,I,V,k,P){let W=r.convert(I.format,I.colorSpace),F=r.convert(I.type),B=v(I.internalFormat,W,F,I.normalized,I.colorSpace),at=n.get(m),dt=n.get(I);if(dt.__renderTarget=m,!at.__hasExternalTextures){let D=Math.max(1,m.width>>P),tt=Math.max(1,m.height>>P);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?e.texImage3D(k,P,B,D,tt,m.depth,0,W,F,null):e.texImage2D(k,P,B,D,tt,0,W,F,null)}e.bindFramebuffer(i.FRAMEBUFFER,h),_t(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,k,dt.__webglTexture,0,ut(m)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,k,dt.__webglTexture,P),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(h,m,I){if(i.bindRenderbuffer(i.RENDERBUFFER,h),m.depthBuffer){let V=m.depthTexture,k=V&&V.isDepthTexture?V.type:null,P=u(m.stencilBuffer,k),W=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(m),P,m.width,m.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(m),P,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,P,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,h)}else{let V=m.textures;for(let k=0;k<V.length;k++){let P=V[k],W=r.convert(P.format,P.colorSpace),F=r.convert(P.type),B=v(P.internalFormat,W,F,P.normalized,P.colorSpace);_t(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(m),B,m.width,m.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(m),B,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,B,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(h,m,I){let V=m.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,h),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(m.depthTexture);k.__renderTarget=m;let P=V?m.depthTexture.image[0]:m.depthTexture.image;(!k.__webglTexture||P.width!==m.width||P.height!==m.height)&&(P.width=m.width,P.height=m.height,m.depthTexture.needsUpdate=!0),V?Et(m.depthTexture,0):Ct(m.depthTexture,0);let W=k.__webglTexture,F=ut(m),B=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,at=m.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(m.depthTexture.format===mi)_t(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,B,W,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,at,B,W,0);else if(m.depthTexture.format===Mi)_t(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,B,W,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,at,B,W,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(h){let m=n.get(h),I=h.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==h.depthTexture){let V=h.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),V){let k=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,V.removeEventListener("dispose",k)};V.addEventListener("dispose",k),m.__depthDisposeCallback=k}m.__boundDepthTexture=V}if(h.depthTexture&&!m.__autoAllocateDepthBuffer)if(I)for(let V=0;V<6;V++)it(m.__webglFramebuffer[V],h,V);else h.texture.mipmaps.length>0?it(m.__webglFramebuffer[0],h,0):it(m.__webglFramebuffer,h,0);else if(I){m.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[V]),m.__webglDepthbuffer[V]===void 0)m.__webglDepthbuffer[V]=i.createRenderbuffer(),Kt(m.__webglDepthbuffer[V],h,!1);else{let k=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=m.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,P)}}else if(h.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),Kt(m.__webglDepthbuffer,h,!1);else{let k=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,P)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(h,m,I){let V=n.get(h);m!==void 0&&Nt(V.__webglFramebuffer,h,h.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&rt(h)}function O(h){let m=h.texture,I=n.get(h),V=n.get(m);h.addEventListener("dispose",G),L(h);let k=h.textures,P=h.isWebGLCubeRenderTarget===!0,W=k.length>1;if(W||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=m.version,a.memory.textures++),P){I.__webglFramebuffer=[];for(let F=0;F<6;F++)if(m.mipmaps.length>0){I.__webglFramebuffer[F]=[];for(let B=0;B<m.mipmaps.length;B++)I.__webglFramebuffer[F][B]=i.createFramebuffer()}else I.__webglFramebuffer[F]=i.createFramebuffer()}else{if(m.mipmaps.length>0){I.__webglFramebuffer=[];for(let F=0;F<m.mipmaps.length;F++)I.__webglFramebuffer[F]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(W)for(let F=0,B=k.length;F<B;F++){let at=n.get(k[F]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(h.samples>0&&_t(h)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let F=0;F<k.length;F++){let B=k[F];I.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[F]);let at=r.convert(B.format,B.colorSpace),dt=r.convert(B.type),D=v(B.internalFormat,at,dt,B.normalized,B.colorSpace,h.isXRRenderTarget===!0),tt=ut(h);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,D,h.width,h.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,I.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),h.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(I.__webglDepthRenderbuffer,h,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(P){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,m);for(let F=0;F<6;F++)if(m.mipmaps.length>0)for(let B=0;B<m.mipmaps.length;B++)Nt(I.__webglFramebuffer[F][B],h,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,B);else Nt(I.__webglFramebuffer[F],h,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);R(m)?M(i.TEXTURE_CUBE_MAP):m.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),e.unbindTexture()}else if(W){for(let F=0,B=k.length;F<B;F++){let at=k[F],dt=n.get(at),D=i.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(D=h.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,dt.__webglTexture),Qt(D,at),Nt(I.__webglFramebuffer,h,at,i.COLOR_ATTACHMENT0+F,D,0),R(at)&&M(D)}e.unbindTexture()}else{let F=i.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(F=h.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,V.__webglTexture),Qt(F,m),m.mipmaps.length>0)for(let B=0;B<m.mipmaps.length;B++)Nt(I.__webglFramebuffer[B],h,m,i.COLOR_ATTACHMENT0,F,B);else Nt(I.__webglFramebuffer,h,m,i.COLOR_ATTACHMENT0,F,0);R(m)?M(F):m.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),e.unbindTexture()}h.depthBuffer&&rt(h)}function w(h){let m=h.textures;for(let I=0,V=m.length;I<V;I++){let k=m[I];if(R(k)&&k.mipmapsAutoUpdate===!0){let P=C(h),W=n.get(k).__webglTexture;e.bindTexture(P,W),M(P),e.unbindTexture()}}}let lt=[];function xt(h){if(h.samples>0){if(_t(h)===!1){let m=h.textures,I=h.width,V=h.height,k=i.COLOR_BUFFER_BIT,P=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=n.get(h),F=m.length>1;if(F)for(let at=0;at<m.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer),h.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let at=0;at<m.length;at++){if(h.resolveDepthBuffer&&(h.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,W.__webglColorRenderbuffer[at]);let dt=n.get(m[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,I,V,0,0,I,V,k,i.NEAREST),l===!0&&(lt.length=0,lt.push(i.COLOR_ATTACHMENT0+at),h.depthBuffer&&h.storeMultisampledDepthBuffer===!1&&lt.push(P),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let at=0;at<m.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,W.__webglColorRenderbuffer[at]);let dt=n.get(m[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.storeMultisampledDepthBuffer===!1&&l){let m=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function ut(h){return Math.min(s.maxSamples,h.samples)}function _t(h){let m=n.get(h);return h.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function ie(h){let m=a.render.frame;f.get(h)!==m&&(f.set(h,m),h.update())}function pt(h,m){let I=h.colorSpace,V=h.format,k=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||I!==Br&&I!==zi&&(De.getTransfer(I)===ze?(V!==Kn||k!==Bn)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",I)),m}function bt(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(c.width=h.naturalWidth||h.width,c.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(c.width=h.displayWidth,c.height=h.displayHeight):(c.width=h.width,c.height=h.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=nt,this.getTextureUnits=Mt,this.setTextureUnits=mt,this.setTexture2D=Ct,this.setTexture2DArray=Lt,this.setTexture3D=kt,this.setTextureCube=Et,this.rebindTextures=st,this.setupRenderTarget=O,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=_t,this.dispose=K}function d_(i,t){function e(n,s=zi){let r,a=De.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return i.BYTE;if(n===Qc)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===Kn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===el)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===fa||n===da||n===pa||n===ma)if(a===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===ga||n===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return a===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ul)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return r.COMPRESSED_RG11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===Tl||n===wl||n===Al||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Cl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return a===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Ll||n===xa||n===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yi({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,p=null,d=null,g=null,y=null,S=typeof XRWebGLBinding<"u",x=new bh,_={},b=e.getContextAttributes(),R=null,M=null,C=[],v=[],u=new Ut,T=null,L=null,A=new wn;A.viewport=new Fe;let N=new wn;N.viewport=new Fe;let G=[A,N],U=new Zo,q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Ct=C[ct];return Ct===void 0&&(Ct=new Ks,C[ct]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(ct){let Ct=C[ct];return Ct===void 0&&(Ct=new Ks,C[ct]=Ct),Ct.getGripSpace()},this.getHand=function(ct){let Ct=C[ct];return Ct===void 0&&(Ct=new Ks,C[ct]=Ct),Ct.getHandSpace()};function Q(ct){let Ct=v.indexOf(ct.inputSource);if(Ct===-1)return;let Lt=C[Ct];Lt!==void 0&&(Lt.update(ct.inputSource,ct.frame,c||a),Lt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function j(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",H);for(let ct=0;ct<C.length;ct++){let Ct=v[ct];Ct!==null&&(v[ct]=null,C[ct].disconnect(Ct))}q=null,K=null,x.reset();for(let ct in _)delete _[ct];if(t.setRenderTarget(R),g=null,d=null,p=null,s=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(u.width,u.height,!1),L!==null){let ct=L.camera;ct.fov=L.fov,ct.zoom=L.zoom,ct.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",j),s.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(u),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,kt=null,Et=null;b.depth&&(Et=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=b.stencil?Mi:mi,kt=b.stencil?Ss:li);let Ot={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Dn(d.textureWidth,d.textureHeight,{format:Kn,type:Bn,depthTexture:new Ni(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Lt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Dn(g.framebufferWidth,g.framebufferHeight,{format:Kn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(ct){for(let Ct=0;Ct<ct.removed.length;Ct++){let Lt=ct.removed[Ct],kt=v.indexOf(Lt);kt>=0&&(v[kt]=null,C[kt].disconnect(Lt))}for(let Ct=0;Ct<ct.added.length;Ct++){let Lt=ct.added[Ct],kt=v.indexOf(Lt);if(kt===-1){for(let Ot=0;Ot<C.length;Ot++)if(Ot>=v.length){v.push(Lt),kt=Ot;break}else if(v[Ot]===null){v[Ot]=Lt,kt=Ot;break}if(kt===-1)break}let Et=C[kt];Et&&Et.connect(Lt)}}function Y(ct,Ct){Ct===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Ct.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let Ct=ct.near,Lt=ct.far;x.texture!==null&&(x.depthNear>0&&(Ct=x.depthNear),x.depthFar>0&&(Lt=x.depthFar)),U.near=N.near=A.near=Ct,U.far=N.far=A.far=Lt,(q!==U.near||K!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),q=U.near,K=U.far),U.layers.mask=ct.layers.mask|6,A.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let kt=ct.parent,Et=U.cameras;Y(U,kt);for(let Ot=0;Ot<Et.length;Ot++)Y(Et[Ot],kt);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&ct.isPerspectiveCamera&&(L={camera:ct,fov:ct.fov,zoom:ct.zoom}),nt(ct,U,kt)};function nt(ct,Ct,Lt){Lt===null?ct.matrix.copy(Ct.matrixWorld):(ct.matrix.copy(Lt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Ct.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Ct.projectionMatrix),ct.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=vo*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(ct){l=ct,d!==null&&(d.fixedFoveation=ct),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ct)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(U)},this.getCameraTexture=function(ct){return _[ct]};let Mt=null;function mt(ct,Ct){if(f=Ct.getViewerPose(c||a),y=Ct,f!==null){let Lt=f.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let kt=!1;Lt.length!==U.cameras.length&&(U.cameras.length=0,kt=!0);for(let Vt=0;Vt<Lt.length;Vt++){let Qt=Lt[Vt],le=null;if(g!==null)le=g.getViewport(Qt);else{let Dt=p.getViewSubImage(d,Qt);le=Dt.viewport,Vt===0&&(t.setRenderTargetTextures(M,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(M))}let vt=G[Vt];vt===void 0&&(vt=new wn,vt.layers.enable(Vt),vt.viewport=new Fe,G[Vt]=vt),vt.matrix.fromArray(Qt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(Qt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(le.x,le.y,le.width,le.height),Vt===0&&(U.matrix.copy(vt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),kt===!0&&U.cameras.push(vt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let Vt=p.getDepthInformation(Lt[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(Vt,s.renderState)}if(Et&&Et.includes("camera-access")&&S){t.state.unbindTexture(),p=n.getBinding();for(let Vt=0;Vt<Lt.length;Vt++){let Qt=Lt[Vt].camera;if(Qt){let le=_[Qt];le||(le=new Zr,_[Qt]=le);let vt=p.getCameraImage(Qt);le.sourceTexture=vt}}}}for(let Lt=0;Lt<C.length;Lt++){let kt=v[Lt],Et=C[Lt];kt!==null&&Et!==void 0&&Et.update(kt,Ct,c||a)}Mt&&Mt(ct,Ct),Ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ct}),y=null}let Wt=new Yf;Wt.setAnimationLoop(mt),this.setAnimationLoop=function(ct){Mt=ct},this.dispose=function(){}}},g_=new ye,id=new Me;id.set(-1,0,0,0,1,0,0,0,1);function x_(i,t){function e(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,hh(i)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,b,R,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),p(x,_)):_.isMeshPhongMaterial?(r(x,_),f(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),d(x,_),_.isMeshPhysicalMaterial&&g(x,_,M)):_.isMeshMatcapMaterial?(r(x,_),y(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),S(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(a(x,_),_.isLineDashedMaterial&&o(x,_)):_.isPointsMaterial?l(x,_,b,R):_.isSpriteMaterial?c(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,e(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===dn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,e(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===dn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,e(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,e(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let b=t.get(_),R=b.envMap,M=b.envMapRotation;R&&(x.envMap.value=R,x.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(id),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,x.aoMapTransform))}function a(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform))}function o(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function l(x,_,b,R){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*b,x.scale.value=R*.5,_.map&&(x.map.value=_.map,e(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function f(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function p(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function d(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function g(x,_,b){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===dn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,_){_.matcap&&(x.matcap.value=_.matcap)}function S(x,_){let b=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function __(i,t,e,n){let s={},r={};function a(b,R){let M=R.program;n.uniformBlockBinding(b,M,s[b.id])}function o(b,R){let M=s[b.id];M===void 0&&(y(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",x));let C=R.program;n.updateUBOMapping(b,C);let v=t.render.frame;r[b.id]!==v&&(c(b),r[b.id]=v)}function l(b){let R=i.createBuffer(),M=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(b){let R=s[b.id],M=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let v=0,u=M.length;v<u;v++){let T=M[v];if(Array.isArray(T))for(let L=0,A=T.length;L<A;L++)f(T[L],v,L,C);else f(T,v,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,R,M,C){if(d(b,R,M,C)===!0){let v=b.__offset,u=b.value;if(Array.isArray(u)){let T=0;for(let L=0;L<u.length;L++){let A=u[L],N=S(A,!0);p(A,b.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(u,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,b.__data)}}function p(b,R,M){typeof b=="number"||typeof b=="boolean"?R[M]=b:b.isMatrix3?(R[M]=b.elements[0],R[M+1]=b.elements[1],R[M+2]=b.elements[2],R[M+3]=0,R[M+4]=b.elements[3],R[M+5]=b.elements[4],R[M+6]=b.elements[5],R[M+7]=0,R[M+8]=b.elements[6],R[M+9]=b.elements[7],R[M+10]=b.elements[8],R[M+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-M),M):b.toArray(R,M)}function d(b,R,M,C){let v=b.value,u=R+"_"+M;if(Array.isArray(v)){C[u]===void 0&&(C[u]=[]);let T=C[u],L=!1;for(let A=0;A<v.length;A++)g(v[A],T,A)===!0&&(L=!0);return L}return g(v,C,u)}function g(b,R,M){if(R[M]===void 0)return typeof b=="number"||typeof b=="boolean"?R[M]=b:ArrayBuffer.isView(b)?R[M]=b.slice():R[M]=b.clone(),!0;{let C=R[M];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return R[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function y(b){let R=b.uniforms,M=0,C=16;for(let u=0,T=R.length;u<T;u++){let L=Array.isArray(R[u])?R[u]:[R[u]];for(let A=0,N=L.length;A<N;A++){let G=L[A],U=Array.isArray(G.value)?G.value:[G.value],q=Array.isArray(R[u])||Array.isArray(G.value),K=M;for(let j=0,H=U.length;j<H;j++){let Y=U[j],nt=S(Y,q),Mt=M%C,mt=Mt%nt.boundary,Wt=Mt+mt;M+=mt,Wt!==0&&C-Wt<nt.storage&&(M+=C-Wt),j===0&&(K=M),M+=nt.storage}let Q=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new Q((M-K)/Float32Array.BYTES_PER_ELEMENT),G.__offset=K}}let v=M%C;return v>0&&(M+=C-v),b.__size=M,b.__cache={},this}function S(b,R){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(b){let R=b.target;R.removeEventListener("dispose",x),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function _(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:_}}var y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function v_(){return Si===null&&(Si=new tr(y_,16,16,ns,Xn),Si.name="DFG_LUT",Si.minFilter=Ln,Si.magFilter=Ln,Si.wrapS=pi,Si.wrapT=pi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var kl=class{constructor(t={}){let{canvas:e=uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Bn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let S=g,x=new Set([il,nl,el]),_=new Set([Bn,li,hr,Ss,jo,Qo]),b=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,v=null,u=[],T=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,G=null,U=null,q=null,K=null;this._outputColorSpace=$e;let Q=0,j=0,H=null,Y=-1,nt=null,Mt=new Fe,mt=new Fe,Wt=null,ct=new ee(0),Ct=0,Lt=e.width,kt=e.height,Et=1,Ot=null,ne=null,Vt=new Fe(0,0,Lt,kt),Qt=new Fe(0,0,Lt,kt),le=!1,vt=new Yi,Dt=new wo,wt=!1,qt=!1,Nt=new ye,Kt=new X,it=new Fe,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function O(){return H===null?Et:1}let w=n;function lt(E,Z){return e.getContext(E,Z)}let xt,ut,_t,ie,pt,bt,h,m,I,V,k,P,W,F,B,at,dt,D,tt,St,Tt,Pt,Bt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),w===null){let Z="webgl2";if(w=lt(Z,E),w===null)throw lt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(E){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),fe("WebGLRenderer: "+E.message),E}function Rt(){xt=new Pg(w),xt.init(),Tt=new d_(w,xt),ut=new vg(w,xt,t,Tt),_t=new u_(w,xt),ut.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),U=w.createFramebuffer(),q=w.createFramebuffer(),K=w.createFramebuffer(),ie=new Ng(w),pt=new Kx,bt=new f_(w,xt,_t,pt,ut,Tt,ie),h=new Ig(A),m=new Dp(w),Pt=new _g(w,m),I=new Lg(w,m,ie,Pt),V=new Fg(w,I,m,Pt,ie),D=new Ug(w,ut,bt),B=new Mg(pt),k=new $x(A,h,xt,ut,Pt,B),P=new x_(A,pt),W=new Qx,F=new r_(xt),dt=new xg(A,h,_t,V,y,l),at=new h_(A,V,ut),Bt=new __(w,ie,ut,_t),tt=new yg(w,xt,ie),St=new Dg(w,xt,ie),ie.programs=k.programs,A.capabilities=ut,A.extensions=xt,A.properties=pt,A.renderLists=W,A.shadowMap=at,A.state=_t,A.info=ie}S!==Bn&&(L=new Bg(S,e.width,e.height,o,s,r));let gt=new Th(A,w);this.xr=gt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let E=xt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=xt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(E){E===void 0||E===Et||(Et=E,this.setSize(Lt,kt,!1))},this.getSize=function(E){return E.set(Lt,kt)},this.setSize=function(E,Z,ft=!0){if(gt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=E,kt=Z,e.width=Math.floor(E*Et),e.height=Math.floor(Z*Et),ft===!0&&(e.style.width=E+"px",e.style.height=Z+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,Z)},this.getDrawingBufferSize=function(E){return E.set(Lt*Et,kt*Et).floor()},this.setDrawingBufferSize=function(E,Z,ft){Lt=E,kt=Z,Et=ft,e.width=Math.floor(E*ft),e.height=Math.floor(Z*ft),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,Z)},this.setEffects=function(E){if(S===Bn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Z=0;Z<E.length;Z++)if(E[Z].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Mt)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,Z,ft,ot){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,Z,ft,ot),_t.viewport(Mt.copy(Vt).multiplyScalar(O()).round())},this.getScissor=function(E){return E.copy(Qt)},this.setScissor=function(E,Z,ft,ot){E.isVector4?Qt.set(E.x,E.y,E.z,E.w):Qt.set(E,Z,ft,ot),_t.scissor(mt.copy(Qt).multiplyScalar(O()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(E){_t.setScissorTest(le=E)},this.setOpaqueSort=function(E){Ot=E},this.setTransparentSort=function(E){ne=E},this.getClearColor=function(E){return E.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(E=!0,Z=!0,ft=!0){let ot=0;if(E){let ht=!1;if(H!==null){let Jt=H.texture.format;ht=x.has(Jt)}if(ht){let Jt=H.texture.type,se=_.has(Jt),Yt=dt.getClearColor(),$t=dt.getClearAlpha(),he=Yt.r,_e=Yt.g,Le=Yt.b;se?(b[0]=he,b[1]=_e,b[2]=Le,b[3]=$t,w.clearBufferuiv(w.COLOR,0,b)):(R[0]=he,R[1]=_e,R[2]=Le,R[3]=$t,w.clearBufferiv(w.COLOR,0,R))}else ot|=w.COLOR_BUFFER_BIT}Z&&(ot|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(ot|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&w.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),G=E},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),L!==null&&L.dispose(),dt.dispose(),W.dispose(),F.dispose(),bt.dispose(),pt.dispose(),h.dispose(),V.dispose(),I.dispose(),Pt.dispose(),Bt.dispose(),k.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",yt),gt.removeEventListener("sessionend",J),At.stop()};function te(E){E.preventDefault(),kr("WebGLRenderer: Context Lost."),N=!0}function Gt(){kr("WebGLRenderer: Context Restored."),N=!1;let E=ie.autoReset,Z=at.enabled,ft=at.autoUpdate,ot=at.needsUpdate,ht=at.type;Rt(),ie.autoReset=E,at.enabled=Z,at.autoUpdate=ft,at.needsUpdate=ot,at.type=ht}function zt(E){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let Z=E.target;Z.removeEventListener("dispose",ce),Pe(Z)}function Pe(E){Ae(E),pt.remove(E)}function Ae(E){let Z=pt.get(E).programs;Z!==void 0&&(Z.forEach(function(ft){k.releaseProgram(ft)}),(E.isShaderMaterial||E.isNodeMaterial)&&k.releaseShaderCache(E))}this.renderBufferDirect=function(E,Z,ft,ot,ht,Jt){Z===null&&(Z=rt);let se=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Yt=Ye(E,Z,ft,ot,ht);_t.setMaterial(ot,se);let $t=ft.index,he=1;if(ot.wireframe===!0){if($t=I.getWireframeAttribute(ft),$t===void 0)return;he=2}let _e=ft.drawRange,Le=ft.attributes.position,oe=_e.start*he,Ce=(_e.start+_e.count)*he;Jt!==null&&(oe=Math.max(oe,Jt.start*he),Ce=Math.min(Ce,(Jt.start+Jt.count)*he)),$t!==null?(oe=Math.max(oe,0),Ce=Math.min(Ce,$t.count)):Le!=null&&(oe=Math.max(oe,0),Ce=Math.min(Ce,Le.count));let sn=Ce-oe;if(sn<0||sn===1/0)return;Pt.setup(ht,ot,Yt,ft,$t);let Ve,Ge=tt;if($t!==null&&(Ve=m.get($t),Ge=St,Ge.setIndex(Ve)),ht.isMesh)ot.wireframe===!0?(_t.setLineWidth(ot.wireframeLinewidth*O()),Ge.setMode(w.LINES)):Ge.setMode(w.TRIANGLES);else if(ht.isLine){let Mn=ot.linewidth;Mn===void 0&&(Mn=1),_t.setLineWidth(Mn*O()),ht.isLineSegments?Ge.setMode(w.LINES):ht.isLineLoop?Ge.setMode(w.LINE_LOOP):Ge.setMode(w.LINE_STRIP)}else ht.isPoints?Ge.setMode(w.POINTS):ht.isSprite&&Ge.setMode(w.TRIANGLES);if(ht.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Ge.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let Mn=ht._multiDrawStarts,re=ht._multiDrawCounts,Cn=ht._multiDrawCount,Oe=$t?m.get($t).bytesPerElement:1,ss=pt.get(ot).currentProgram.getUniforms();for(let Sn=0;Sn<Cn;Sn++)ss.setValue(w,"_gl_DrawID",Sn),Ge.render(Mn[Sn]/Oe,re[Sn])}else if(ht.isInstancedMesh)Ge.renderInstances(oe,sn,ht.count);else if(ft.isInstancedBufferGeometry){let Mn=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,re=Math.min(ft.instanceCount,Mn);Ge.renderInstances(oe,sn,re)}else Ge.render(oe,sn)};function z(E,Z,ft,ot){G!==null&&E.isNodeMaterial&&G.setObject(ot,E),wt===!0&&B.setState(E,ft,!1),E.transparent===!0&&E.side===ke&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,ae(E,Z,ot),E.side=ts,E.needsUpdate=!0,ae(E,Z,ot),E.side=ke):ae(E,Z,ot)}this.compile=function(E,Z,ft=null){ft===null&&(ft=E),G!==null&&G.renderStart(E,Z,ft),v=F.get(ft),v.init(Z),T.push(v),ft.traverseVisible(function(ht){ht.isLight&&ht.layers.test(Z.layers)&&(v.pushLight(ht),ht.castShadow&&v.pushShadow(ht))}),E!==ft&&E.traverseVisible(function(ht){ht.isLight&&ht.layers.test(Z.layers)&&(v.pushLight(ht),ht.castShadow&&v.pushShadow(ht))}),v.setupLights(),G!==null&&G.updateLights(v.state.lightsArray),qt=this.localClippingEnabled,wt=B.init(this.clippingPlanes,qt),wt===!0&&B.setGlobalState(this.clippingPlanes,Z),G!==null&&at.render(v.state.shadowsArray,ft,Z);let ot=new Set;return E.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Jt=ht.material;if(Jt)if(Array.isArray(Jt))for(let se=0;se<Jt.length;se++){let Yt=Jt[se];z(Yt,ft,Z,ht),ot.add(Yt)}else z(Jt,ft,Z,ht),ot.add(Jt)}),v=T.pop(),G!==null&&G.renderEnd(),ot},this.compileAsync=function(E,Z,ft=null){let ot=this.compile(E,Z,ft);return new Promise(ht=>{function Jt(){if(ot.forEach(function(se){let $t=pt.get(se).currentProgram;($t===void 0||$t.isReady())&&ot.delete(se)}),ot.size===0){ht(E);return}setTimeout(Jt,10)}xt.get("KHR_parallel_shader_compile")!==null?Jt():setTimeout(Jt,10)})};let $=null;function et(E){$&&$(E)}function yt(){At.stop()}function J(){At.start()}let At=new Yf;At.setAnimationLoop(et),typeof self<"u"&&At.setContext(self),this.setAnimationLoop=function(E){$=E,gt.setAnimationLoop(E),E===null?At.stop():At.start()},gt.addEventListener("sessionstart",yt),gt.addEventListener("sessionend",J),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(E,Z);let ft=gt.enabled===!0&&gt.isPresenting===!0,ot=L!==null&&(H===null||ft)&&L.begin(A,H);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(Z),Z=gt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,Z,H),v=F.get(E,T.length),v.init(Z),v.state.textureUnits=bt.getTextureUnits(),T.push(v),Nt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Dt.setFromArrayCamera(Z):vt.setFromProjectionMatrix(Nt,Zn,Z.reversedDepth),qt=this.localClippingEnabled,wt=B.init(this.clippingPlanes,qt),C=W.get(E,u.length),C.init(),u.push(C),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let se=A.xr.getDepthSensingMesh();se!==null&&Ht(se,Z,-1/0,A.sortObjects)}Ht(E,Z,0,A.sortObjects),C.finish(),G!==null&&G.updateLights(v.state.lightsArray),A.sortObjects===!0&&C.sort(Ot,ne),st=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,st&&dt.addToRenderList(C,E),this.info.autoReset===!0&&this.info.reset(),wt===!0&&B.beginShadows();let ht=v.state.shadowsArray;if(at.render(ht,E,Z),wt===!0&&B.endShadows(),(ot&&L.hasRenderPass())===!1){let se=C.opaque,Yt=C.transmissive;if(v.setupLights(),Z.isArrayCamera){let $t=Z.cameras;if(Yt.length>0)for(let he=0,_e=$t.length;he<_e;he++){let Le=$t[he];Ft(se,Yt,E,Le)}st&&dt.render(E);for(let he=0,_e=$t.length;he<_e;he++){let Le=$t[he];Xt(C,E,Le,Le.viewport)}}else Yt.length>0&&Ft(se,Yt,E,Z),st&&dt.render(E),Xt(C,E,Z)}H!==null&&j===0&&(bt.updateMultisampleRenderTarget(H),bt.updateRenderTargetMipmap(H)),ot&&L.end(A),E.isScene===!0&&E.onAfterRender(A,E,Z),Pt.resetDefaultState(),Y=-1,nt=null,T.pop(),T.length>0?(v=T[T.length-1],bt.setTextureUnits(v.state.textureUnits),wt===!0&&B.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,u.pop(),u.length>0?C=u[u.length-1]:C=null,G!==null&&G.renderEnd()};function Ht(E,Z,ft,ot){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)ft=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){let se=Z.isArrayCamera?Dt:vt;if(!E.frustumCulled||E.intersectsFrustum(se)){ot&&it.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Nt);let Yt=V.update(E),$t=E.material;$t.visible&&C.push(E,Yt,$t,ft,it.z,null,Z)}}else if(E.isMesh||E.isLine||E.isPoints){let se=Z.isArrayCamera?Dt:vt;if(!E.frustumCulled||E.intersectsFrustum(se)){let Yt=V.update(E),$t=E.material;if(ot&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),it.copy(E.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),it.copy(Yt.boundingSphere.center)),it.applyMatrix4(E.matrixWorld).applyMatrix4(Nt)),Array.isArray($t)){let he=Yt.groups;for(let _e=0,Le=he.length;_e<Le;_e++){let oe=he[_e],Ce=$t[oe.materialIndex];Ce&&Ce.visible&&C.push(E,Yt,Ce,ft,it.z,oe,Z)}}else $t.visible&&C.push(E,Yt,$t,ft,it.z,null,Z)}}}let Jt=E.children;for(let se=0,Yt=Jt.length;se<Yt;se++)Ht(Jt[se],Z,ft,ot)}function Xt(E,Z,ft,ot){let{opaque:ht,transmissive:Jt,transparent:se}=E;v.setupLightsView(ft),wt===!0&&B.setGlobalState(A.clippingPlanes,ft),ot&&_t.viewport(Mt.copy(ot)),ht.length>0&&Zt(ht,Z,ft),Jt.length>0&&Zt(Jt,Z,ft),se.length>0&&Zt(se,Z,ft),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Ft(E,Z,ft,ot){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[ot.id]===void 0){let oe=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[ot.id]=new Dn(1,1,{generateMipmaps:!0,type:oe?Xn:Bn,minFilter:Bi,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let Jt=v.state.transmissionRenderTarget[ot.id],se=ot.viewport||Mt;Jt.setSize(se.z*A.transmissionResolutionScale,se.w*A.transmissionResolutionScale);let Yt=A.getRenderTarget(),$t=A.getActiveCubeFace(),he=A.getActiveMipmapLevel();A.setRenderTarget(Jt),A.getClearColor(ct),Ct=A.getClearAlpha(),Ct<1&&A.setClearColor(16777215,.5),A.clear(),st&&dt.render(ft);let _e=A.toneMapping;A.toneMapping=$n;let Le=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),v.setupLightsView(ot),wt===!0&&B.setGlobalState(A.clippingPlanes,ot),Zt(E,ft,ot),bt.updateMultisampleRenderTarget(Jt),bt.updateRenderTargetMipmap(Jt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Ce=0,sn=Z.length;Ce<sn;Ce++){let Ve=Z[Ce],{object:Ge,geometry:Mn,material:re,group:Cn}=Ve;if(re.side===ke&&Ge.layers.test(ot.layers)){let Oe=re.side;re.side=dn,re.needsUpdate=!0,It(Ge,ft,ot,Mn,re,Cn),re.side=Oe,re.needsUpdate=!0,oe=!0}}oe===!0&&(bt.updateMultisampleRenderTarget(Jt),bt.updateRenderTargetMipmap(Jt))}A.setRenderTarget(Yt,$t,he),A.setClearColor(ct,Ct),Le!==void 0&&(ot.viewport=Le),A.toneMapping=_e}function Zt(E,Z,ft){let ot=Z.isScene===!0?Z.overrideMaterial:null;for(let ht=0,Jt=E.length;ht<Jt;ht++){let se=E[ht],{object:Yt,geometry:$t,group:he}=se,_e=se.material;_e.allowOverride===!0&&ot!==null&&(_e=ot),Yt.layers.test(ft.layers)&&It(Yt,Z,ft,$t,_e,he)}}function It(E,Z,ft,ot,ht,Jt){G!==null&&ht.isNodeMaterial&&G.setObject(E,ht),E.onBeforeRender(A,Z,ft,ot,ht,Jt),E.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ht.onBeforeRender(A,Z,ft,ot,E,Jt),ht.transparent===!0&&ht.side===ke&&ht.forceSinglePass===!1?(ht.side=dn,ht.needsUpdate=!0,A.renderBufferDirect(ft,Z,ot,ht,E,Jt),ht.side=ts,ht.needsUpdate=!0,A.renderBufferDirect(ft,Z,ot,ht,E,Jt),ht.side=ke):A.renderBufferDirect(ft,Z,ot,ht,E,Jt),E.onAfterRender(A,Z,ft,ot,ht,Jt)}function ge(E){let Z=0;for(let ft of E)ft.texture!==null&&Z++;return Z}function ae(E,Z,ft){Z.isScene!==!0&&(Z=rt);let ot=pt.get(E),ht=v.state.lights,Jt=v.state.shadowsArray,se=ht.state.version,Yt=k.getParameters(E,ht.state,Jt,Z,ft,v.state.lightProbeGridArray),$t=k.getProgramCacheKey(Yt),he=ot.programs;ot.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Z.environment:null,ot.fog=Z.fog;let _e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;ot.envMap=h.get(E.envMap||ot.environment,_e),ot.envMapRotation=ot.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,he===void 0&&(E.addEventListener("dispose",ce),he=new Map,ot.programs=he,ot.programVariants=new Map);let Le=he.get($t);if(Le!==void 0){if(ot.currentProgram===Le&&ot.lightsStateVersion===se)return Xe(E,Yt),Le}else Yt.uniforms=k.getUniforms(E),G!==null&&E.isNodeMaterial&&G.build(E,ft,Yt),E.onBeforeCompile(Yt,A),Le=k.acquireProgram(Yt,$t),he.set($t,Le),ot.uniforms=Yt.uniforms;let oe=ot.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(oe.clippingPlanes=B.uniform),Xe(E,Yt),ot.needsLights=Qe(E),ot.lightsStateVersion=se,ot.needsLights&&(oe.ambientLightColor.value=ht.state.ambient,oe.sunLights.value=ht.state.sun,oe.sunLightShadows.value=ht.state.sunShadow,oe.directionalLights.value=ht.state.directional,oe.directionalLightShadows.value=ht.state.directionalShadow,oe.spotLights.value=ht.state.spot,oe.spotLightShadows.value=ht.state.spotShadow,oe.rectAreaLights.value=ht.state.rectArea,oe.ltc_1.value=ht.state.rectAreaLTC1,oe.ltc_2.value=ht.state.rectAreaLTC2,oe.pointLights.value=ht.state.point,oe.pointLightShadows.value=ht.state.pointShadow,oe.hemisphereLights.value=ht.state.hemi,oe.sunShadowMatrix.value=ht.state.sunShadowMatrix,oe.sunShadowCascade.value=ht.state.sunShadowCascade,oe.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,oe.spotLightMatrix.value=ht.state.spotLightMatrix,oe.spotLightMap.value=ht.state.spotLightMap,oe.pointShadowMatrix.value=ht.state.pointShadowMatrix),ot.numLightProbeGrids=ge(v.state.lightProbeGridArray),ot.currentProgram=Le,ot.uniformsList=null,Le}function vn(E,Z,ft,ot,ht){let Jt=pt.get(E),se=Jt.currentProgram.id+","+ot+","+ht,Yt=Jt.programVariants.get(se);return Yt===void 0?(Yt=ae(E,Z,ft),Jt.programVariants.set(se,Yt)):(Jt.currentProgram=Yt,Jt.uniformsList=null,Jt.outputColorSpace=ot,Jt.toneMapping=ht),Yt}function Ee(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=ur.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function Xe(E,Z){let ft=pt.get(E);ft.outputColorSpace=Z.outputColorSpace,ft.batching=Z.batching,ft.batchingColor=Z.batchingColor,ft.instancing=Z.instancing,ft.instancingColor=Z.instancingColor,ft.instancingMorph=Z.instancingMorph,ft.skinning=Z.skinning,ft.morphTargets=Z.morphTargets,ft.morphNormals=Z.morphNormals,ft.morphColors=Z.morphColors,ft.morphTargetsCount=Z.morphTargetsCount,ft.numClippingPlanes=Z.numClippingPlanes,ft.numIntersection=Z.numClipIntersection,ft.vertexAlphas=Z.vertexAlphas,ft.vertexTangents=Z.vertexTangents,ft.toneMapping=Z.toneMapping}function Ye(E,Z,ft,ot,ht){Z.isScene!==!0&&(Z=rt),bt.resetTextureUnits();let Jt=Z.fog,se=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?Z.environment:null,Yt=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:De.workingColorSpace,$t=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,he=h.get(ot.envMap||se,$t),_e=ot.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,Le=!!ft.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),oe=!!ft.morphAttributes.position,Ce=!!ft.morphAttributes.normal,sn=!!ft.morphAttributes.color,Ve=$n;ot.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ve=A.toneMapping);let Ge=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Mn=Ge!==void 0?Ge.length:0,re=pt.get(ot),Cn=v.state.lights;if(wt===!0&&(qt===!0||E!==nt)){let Ze=E===nt&&ot.id===Y;B.setState(ot,E,Ze)}let Oe=!1,ss=!1;ot.version===re.__version?re.needsLights&&re.lightsStateVersion!==Cn.state.version||ht.isBatchedMesh&&re.batching===!1||!ht.isBatchedMesh&&re.batching===!0||ht.isBatchedMesh&&re.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&re.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&re.instancing===!1||!ht.isInstancedMesh&&re.instancing===!0||ht.isSkinnedMesh&&re.skinning===!1||!ht.isSkinnedMesh&&re.skinning===!0||ht.isInstancedMesh&&re.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&re.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&re.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&re.instancingMorph===!1&&ht.morphTexture!==null||re.envMap!==he||ot.fog===!0&&re.fog!==Jt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==B.numPlanes||re.numIntersection!==B.numIntersection)||re.vertexAlphas!==_e||re.vertexTangents!==Le||re.morphTargets!==oe||re.morphNormals!==Ce||re.morphColors!==sn||re.morphTargetsCount!==Mn||re.numLightProbeGrids!==ge(v.state.lightProbeGridArray)?Oe=!0:(re.outputColorSpace!==Yt||re.toneMapping!==Ve)&&(ss=!0):(Oe=!0,re.__version=ot.version);let Sn=re.currentProgram;(Oe===!0||ss===!0)&&(Sn=ss===!0?vn(ot,Z,ht,Yt,Ve):ae(ot,Z,ht),G&&ot.isNodeMaterial&&G.onUpdateProgram(ot,Sn,re));let Aa=!1,Vi=!1,rs=!1,Ue=Sn.getUniforms(),gn=re.uniforms;if(_t.useProgram(Sn.program)&&(Aa=!0,Vi=!0,rs=!0),ot.id!==Y&&(Y=ot.id,Vi=!0),Aa||nt!==E){_t.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ue.setValue(w,"projectionMatrix",E.projectionMatrix),Ue.setValue(w,"viewMatrix",E.matrixWorldInverse);let un=Ue.map.cameraPosition;un!==void 0&&un.setValue(w,Kt.setFromMatrixPosition(E.matrixWorld)),ut.logarithmicDepthBuffer&&Ue.setValue(w,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ue.setValue(w,"isOrthographic",E.isOrthographicCamera===!0),nt!==E&&(nt=E,Vi=!0,rs=!0)}if(re.needsLights&&(Cn.state.sunShadowMap.length>0&&Ue.setValue(w,"sunShadowMap",Cn.state.sunShadowMap,bt),Cn.state.directionalShadowMap.length>0&&Ue.setValue(w,"directionalShadowMap",Cn.state.directionalShadowMap,bt),Cn.state.spotShadowMap.length>0&&Ue.setValue(w,"spotShadowMap",Cn.state.spotShadowMap,bt),Cn.state.pointShadowMap.length>0&&Ue.setValue(w,"pointShadowMap",Cn.state.pointShadowMap,bt)),ht.isSkinnedMesh){Ue.setOptional(w,ht,"bindMatrix"),Ue.setOptional(w,ht,"bindMatrixInverse");let Ze=ht.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Ue.setValue(w,"boneTexture",Ze.boneTexture,bt))}ht.isBatchedMesh&&(Ue.setOptional(w,ht,"batchingTexture"),Ue.setValue(w,"batchingTexture",ht._matricesTexture,bt),Ue.setOptional(w,ht,"batchingIdTexture"),Ue.setValue(w,"batchingIdTexture",ht._indirectTexture,bt),Ue.setOptional(w,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Ue.setValue(w,"batchingColorTexture",ht._colorsTexture,bt));let Qn=ft.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&D.update(ht,ft,Sn),(Vi||re.receiveShadow!==ht.receiveShadow)&&(re.receiveShadow=ht.receiveShadow,Ue.setValue(w,"receiveShadow",ht.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&Z.environment!==null&&(gn.envMapIntensity.value=Z.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=v_()),Vi){if(Ue.setValue(w,"toneMappingExposure",A.toneMappingExposure),re.needsLights&&me(gn,rs),Jt&&ot.fog===!0&&P.refreshFogUniforms(gn,Jt),P.refreshMaterialUniforms(gn,ot,Et,kt,v.state.transmissionRenderTarget[E.id]),re.needsLights&&re.numLightProbeGrids>0){let Ze=M,un=0;for(let ui of v.state.lightProbeGridArray)ui.texture!==null&&(Ze.textures[un]=ui.texture,Ze.min[un]=ui.boundingBox.min,Ze.max[un]=ui.boundingBox.max,Ze.resolution[un]=ui.resolution,Ze.intensity[un]=ui.intensity,un++);for(let ui in Ze)Ze[ui].length=un;gn.probesSH.value=Ze.textures,gn.probesMin.value=Ze.min,gn.probesMax.value=Ze.max,gn.probesResolution.value=Ze.resolution,gn.probesIntensity.value=Ze.intensity}ur.upload(w,Ee(re),gn,bt)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(ur.upload(w,Ee(re),gn,bt),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ue.setValue(w,"center",ht.center),Ue.setValue(w,"modelViewMatrix",ht.modelViewMatrix),Ue.setValue(w,"normalMatrix",ht.normalMatrix),Ue.setValue(w,"modelMatrix",ht.matrixWorld),ot.uniformsGroups!==void 0){let Ze=ot.uniformsGroups;for(let un=0,ui=Ze.length;un<ui;un++){let Uh=Ze[un];Bt.update(Uh,Sn),Bt.bind(Uh,Sn)}}return Sn}function me(E,Z){E.ambientLightColor.needsUpdate=Z,E.sunLights.needsUpdate=Z,E.sunLightShadows.needsUpdate=Z,E.directionalLights.needsUpdate=Z,E.directionalLightShadows.needsUpdate=Z,E.pointLights.needsUpdate=Z,E.pointLightShadows.needsUpdate=Z,E.spotLights.needsUpdate=Z,E.spotLightShadows.needsUpdate=Z,E.rectAreaLights.needsUpdate=Z,E.hemisphereLights.needsUpdate=Z}function Qe(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(E,Z,ft){let ot=pt.get(E);ot.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),pt.get(E.texture).__webglTexture=Z,pt.get(E.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ft,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Z){let ft=pt.get(E);ft.__webglFramebuffer=Z,ft.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(E,Z=0,ft=0){H=E,Q=Z,j=ft;let ot=null,ht=!1,Jt=!1;if(E){let Yt=pt.get(E);if(Yt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(w.FRAMEBUFFER,Yt.__webglFramebuffer),Mt.copy(E.viewport),mt.copy(E.scissor),Wt=E.scissorTest,_t.viewport(Mt),_t.scissor(mt),_t.setScissorTest(Wt),Y=-1;return}else if(Yt.__webglFramebuffer===void 0)bt.setupRenderTarget(E);else if(Yt.__hasExternalTextures)bt.rebindTextures(E,pt.get(E.texture).__webglTexture,pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let _e=E.depthTexture;if(Yt.__boundDepthTexture!==_e){if(_e!==null&&pt.has(_e)&&(E.width!==_e.image.width||E.height!==_e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(E)}}let $t=E.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Jt=!0);let he=pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(he[Z])?ot=he[Z][ft]:ot=he[Z],ht=!0):E.samples>0&&bt.useMultisampledRTT(E)===!1?ot=pt.get(E).__webglMultisampledFramebuffer:Array.isArray(he)?ot=he[ft]:ot=he,Mt.copy(E.viewport),mt.copy(E.scissor),Wt=E.scissorTest}else Mt.copy(Vt).multiplyScalar(Et).round(),mt.copy(Qt).multiplyScalar(Et).round(),Wt=le;if(ft!==0&&(ot=U),_t.bindFramebuffer(w.FRAMEBUFFER,ot)&&_t.drawBuffers(E,ot),_t.viewport(Mt),_t.scissor(mt),_t.setScissorTest(Wt),ht){let Yt=pt.get(E.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Yt.__webglTexture,ft)}else if(Jt){let Yt=Z;for(let $t=0;$t<E.textures.length;$t++){let he=pt.get(E.textures[$t]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+$t,he.__webglTexture,ft,Yt)}}else if(E!==null&&ft!==0){let Yt=pt.get(E.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Yt.__webglTexture,ft)}Y=-1};function hn(E){let Z=pt.get(E);return(Z.__readFormat!==E.format||Z.__readType!==E.type)&&(Z.__readFormat=E.format,Z.__readType=E.type,Z.__formatReadable=ut.textureFormatReadable(E.format),Z.__typeReadable=ut.textureTypeReadable(E.type)),Z}this.readRenderTargetPixels=function(E,Z,ft,ot,ht,Jt,se,Yt=0){if(!(E&&E.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&se!==void 0&&($t=$t[se]),Array.isArray($t)&&($t=$t[0]),$t){let he=_t.getBoundFramebuffer(w.READ_FRAMEBUFFER);_t.bindFramebuffer(w.READ_FRAMEBUFFER,$t);try{let _e=E.textures[Yt],Le=_e.format,oe=_e.type;E.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Yt);let Ce=hn(_e);if(Ce.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=E.width-ot&&ft>=0&&ft<=E.height-ht&&w.readPixels(Z,ft,ot,ht,Tt.convert(Le),Tt.convert(oe),Jt)}finally{_t.bindFramebuffer(w.READ_FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(E,Z,ft,ot,ht,Jt,se,Yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&se!==void 0&&($t=$t[se]),Array.isArray($t)&&($t=$t[0]),$t)if(Z>=0&&Z<=E.width-ot&&ft>=0&&ft<=E.height-ht){let he=_t.getBoundFramebuffer(w.READ_FRAMEBUFFER);_t.bindFramebuffer(w.READ_FRAMEBUFFER,$t);let _e=E.textures[Yt],Le=_e.format,oe=_e.type;E.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Yt);let Ce=hn(_e);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,sn),w.bufferData(w.PIXEL_PACK_BUFFER,Jt.byteLength,w.STREAM_READ),w.readPixels(Z,ft,ot,ht,Tt.convert(Le),Tt.convert(oe),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(w.READ_FRAMEBUFFER,he);let Ve=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await df(w,Ve,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,sn),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Jt),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(sn),w.deleteSync(Ve),Jt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Z=null,ft=0){let ot=Math.pow(2,-ft),ht=Math.floor(E.image.width*ot),Jt=Math.floor(E.image.height*ot),se=Z!==null?Z.x:0,Yt=Z!==null?Z.y:0;bt.setTexture2D(E,0),_t.activeTexture(w.TEXTURE0),w.copyTexSubImage2D(w.TEXTURE_2D,ft,0,0,se,Yt,ht,Jt),_t.unbindTexture()},this.copyTextureToTexture=function(E,Z,ft=null,ot=null,ht=0,Jt=0){let se,Yt,$t,he,_e,Le,oe,Ce,sn,Ve=E.isCompressedTexture?E.mipmaps[Jt]:E.image;if(ft!==null)se=ft.max.x-ft.min.x,Yt=ft.max.y-ft.min.y,$t=ft.isBox3?ft.max.z-ft.min.z:1,he=ft.min.x,_e=ft.min.y,Le=ft.isBox3?ft.min.z:0;else{let Ue=Math.pow(2,-ht);se=Math.floor(E.width*Ue),Yt=Math.floor(E.height*Ue),E.isDataArrayTexture?$t=Ve.depth:E.isData3DTexture?$t=Math.floor(Ve.depth*Ue):$t=1,he=0,_e=0,Le=0}ot!==null?(oe=ot.x,Ce=ot.y,sn=ot.z):(oe=0,Ce=0,sn=0);let Ge=Tt.convert(Z.format),Mn=Tt.convert(Z.type),re;Z.isData3DTexture?(bt.setTexture3D(Z,0),re=w.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(bt.setTexture2DArray(Z,0),re=w.TEXTURE_2D_ARRAY):(bt.setTexture2D(Z,0),re=w.TEXTURE_2D),_t.activeTexture(w.TEXTURE0),_t.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,Z.flipY),_t.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),_t.pixelStorei(w.UNPACK_ALIGNMENT,Z.unpackAlignment);let Cn=_t.getParameter(w.UNPACK_ROW_LENGTH),Oe=_t.getParameter(w.UNPACK_IMAGE_HEIGHT),ss=_t.getParameter(w.UNPACK_SKIP_PIXELS),Sn=_t.getParameter(w.UNPACK_SKIP_ROWS),Aa=_t.getParameter(w.UNPACK_SKIP_IMAGES);_t.pixelStorei(w.UNPACK_ROW_LENGTH,Ve.width),_t.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ve.height),_t.pixelStorei(w.UNPACK_SKIP_PIXELS,he),_t.pixelStorei(w.UNPACK_SKIP_ROWS,_e),_t.pixelStorei(w.UNPACK_SKIP_IMAGES,Le);let Vi=E.isDataArrayTexture||E.isData3DTexture,rs=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isDepthTexture){let Ue=pt.get(E),gn=pt.get(Z),Qn=pt.get(Ue.__renderTarget),Ze=pt.get(gn.__renderTarget);_t.bindFramebuffer(w.READ_FRAMEBUFFER,Qn.__webglFramebuffer),_t.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let un=0;un<$t;un++)Vi&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,pt.get(E).__webglTexture,ht,Le+un),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,pt.get(Z).__webglTexture,Jt,sn+un)),w.blitFramebuffer(he,_e,he+se,_e+Yt,oe,Ce,oe+se,Ce+Yt,w.DEPTH_BUFFER_BIT,w.NEAREST);_t.bindFramebuffer(w.READ_FRAMEBUFFER,null),_t.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(ht!==0||E.isRenderTargetTexture||pt.has(E)){let Ue=pt.get(E),gn=pt.get(Z);_t.bindFramebuffer(w.READ_FRAMEBUFFER,q),_t.bindFramebuffer(w.DRAW_FRAMEBUFFER,K);for(let Qn=0;Qn<$t;Qn++)Vi?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ue.__webglTexture,ht,Le+Qn):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ue.__webglTexture,ht),rs?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,gn.__webglTexture,Jt,sn+Qn):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,gn.__webglTexture,Jt),ht!==0?w.blitFramebuffer(he,_e,he+se,_e+Yt,oe,Ce,oe+se,Ce+Yt,w.COLOR_BUFFER_BIT,w.NEAREST):rs?w.copyTexSubImage3D(re,Jt,oe,Ce,sn+Qn,he,_e,se,Yt):w.copyTexSubImage2D(re,Jt,oe,Ce,he,_e,se,Yt);_t.bindFramebuffer(w.READ_FRAMEBUFFER,null),_t.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else rs?E.isDataTexture||E.isData3DTexture?w.texSubImage3D(re,Jt,oe,Ce,sn,se,Yt,$t,Ge,Mn,Ve.data):Z.isCompressedArrayTexture?w.compressedTexSubImage3D(re,Jt,oe,Ce,sn,Ve.width,Ve.height,$t,Ge,Ve.data):w.texSubImage3D(re,Jt,oe,Ce,sn,se,Yt,$t,Ge,Mn,Ve):E.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Jt,oe,Ce,se,Yt,Ge,Mn,Ve.data):E.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Jt,oe,Ce,Ve.width,Ve.height,Ge,Ve.data):w.texSubImage2D(w.TEXTURE_2D,Jt,oe,Ce,se,Yt,Ge,Mn,Ve);_t.pixelStorei(w.UNPACK_ROW_LENGTH,Cn),_t.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Oe),_t.pixelStorei(w.UNPACK_SKIP_PIXELS,ss),_t.pixelStorei(w.UNPACK_SKIP_ROWS,Sn),_t.pixelStorei(w.UNPACK_SKIP_IMAGES,Aa),Jt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&w.generateMipmap(re),_t.unbindTexture()},this.initRenderTarget=function(E){pt.get(E).__webglFramebuffer===void 0&&bt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?bt.setTextureCube(E,0):E.isData3DTexture?bt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?bt.setTexture2DArray(E,0):bt.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){Q=0,j=0,H=null,_t.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var is=class extends xi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new He;t.deleteAttribute("uv");let e=new Ne({side:dn}),n=new Ne,s=new Qi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new de(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new oi(t,n,6),o=new je;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new de(t,mr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new de(t,mr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let f=new de(t,mr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let p=new de(t,mr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let d=new de(t,mr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let g=new de(t,mr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function mr(i){return new Ui({color:0,emissive:16777215,emissiveIntensity:i})}var wh=null,M_=i=>wh||(wh=fetch(i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).then(t=>{let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let[a,o]of Object.entries(n.qism)){let l=new Int16Array(t.slice(s+o.p,s+o.p+o.n*6)),c=new Float32Array(l.length);for(let f=0;f<l.length;f++)c[f]=l[f]/16e3;r[a]={P:c,S:new Uint8Array(t.slice(s+o.s,s+o.s+o.n*4)),W:new Uint8Array(t.slice(s+o.w,s+o.w+o.n*4)),X:new Uint16Array(t.slice(s+o.x,s+o.x+o.i*2)),U:o.u!=null?new Uint16Array(t.slice(s+o.u,s+o.u+o.n*4)):null}}return{h:n,Q:r}}).catch(t=>{throw wh=null,t})),ad=M_,Hl=(i,t,e,n=1)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Fn(s);return n&&(r.colorSpace=$e),r.wrapS=r.wrapT=xn,r.anisotropy=8,r},sd=null,rd=()=>sd||(sd=Hl(512,512,(i,t,e)=>{i.fillStyle="#808080",i.fillRect(0,0,t,e);for(let n=0;n<120;n++){let s=Math.random()*t,r=Math.random()*e,a=60+Math.random()*190,o=Math.random()<.5;i.strokeStyle=o?"#ffffff20":"#00000024",i.lineWidth=5+Math.random()*16,i.lineCap="round";for(let l of[-t,0,t])i.beginPath(),i.moveTo(s+l,r),i.quadraticCurveTo(s+l+(Math.random()-.5)*70,r+a*.5,s+l+(Math.random()-.5)*60,r+a),i.stroke()}for(let n=0;n<e;n+=3)for(let s=n/3%2*2;s<t;s+=4)i.fillStyle="#0000001c",i.fillRect(s,n,1.5,1.5)},0));function Ah({h:i,Q:t},{asos:e="#ff8a1f",ikki:n="#111827",short:s="#14161f",paypoq:r="#ff8a1f",butsi:a="#e8ff3a",darvozabon:o=!1,raqam:l="1",teri:c="#d9a27e",soch:f="#1c120c"}={}){let p=new en,d={},g=i.suyak.map(([H,Y,nt])=>{let Mt=new _i;return Mt.name=H,d[H]=Mt,Mt.userData.r=nt,Mt});i.suyak.forEach(([H,Y,nt],Mt)=>{let mt=Y<0?[0,0,0]:i.suyak[Y][2];g[Mt].position.set(nt[0]-mt[0],nt[1]-mt[1],nt[2]-mt[2]),(Y<0?p:g[Y]).add(g[Mt])}),p.updateMatrixWorld(!0);let y=new Li(g),S=H=>i.suyak.find(Y=>Y[0]==H)[2],x=S("ulegL")[1],_=S("llegL")[1],b=(H,{sur:Y=0,uv:nt=null,qosh:Mt=null}={})=>{let mt=t[H],Wt=new Ie,ct=mt.P.slice();if(Wt.setAttribute("position",new be(ct,3)),Wt.setIndex(new be(mt.X,1)),Wt.computeVertexNormals(),mt.U){let Lt=Wt.attributes.normal.array,kt=new Map;for(let Et=0;Et<ct.length;Et+=3){let Ot=ct[Et].toFixed(4)+ct[Et+1].toFixed(4)+ct[Et+2].toFixed(4);(kt.get(Ot)||kt.set(Ot,[]).get(Ot)).push(Et)}for(let Et of kt.values())if(Et.length>1){let Ot=[0,0,0];for(let Vt of Et)for(let Qt=0;Qt<3;Qt++)Ot[Qt]+=Lt[Vt+Qt];let ne=Math.hypot(...Ot)||1;for(let Vt of Et)for(let Qt=0;Qt<3;Qt++)Lt[Vt+Qt]=Ot[Qt]/ne}}let Ct=Wt.attributes.normal.array;if(Y||Mt)for(let Lt=0;Lt<ct.length;Lt+=3){let kt=Mt?Mt(ct[Lt],ct[Lt+1],ct[Lt+2],Ct[Lt],Ct[Lt+1],Ct[Lt+2]):Y;ct[Lt]+=Ct[Lt]*kt,ct[Lt+1]+=Ct[Lt+1]*kt*.4,ct[Lt+2]+=Ct[Lt+2]*kt}if((Y||Mt)&&Wt.computeVertexNormals(),Wt.setAttribute("skinIndex",new be(mt.S,4)),Wt.setAttribute("skinWeight",new be(mt.W,4,!0)),nt){let Lt=new Float32Array(ct.length/3*2);for(let Ot=0,ne=0;Ot<ct.length;Ot+=3,ne+=2){let Vt=nt(ct[Ot],ct[Ot+1],ct[Ot+2],mt.S[Ot/3*4]);Lt[ne]=Vt[0],Lt[ne+1]=Vt[1]}Wt.setAttribute("uv",new be(Lt,2));let kt=Wt.toNonIndexed(),Et=kt.attributes.uv.array;for(let Ot=0;Ot<Et.length;Ot+=6){let ne=Math.max(Et[Ot],Et[Ot+2],Et[Ot+4]);for(let Vt=0;Vt<6;Vt+=2)ne-Et[Ot+Vt]>.5&&(Et[Ot+Vt]+=1)}return kt}else if(mt.U){let Lt=new Float32Array(mt.U.length);for(let kt=0;kt<Lt.length;kt++)Lt[kt]=mt.U[kt]/65535;Wt.setAttribute("uv",new be(Lt,2))}return Wt},R=(H,Y)=>{let nt=new Pi(H,Y);return nt.castShadow=nt.receiveShadow=!0,nt.frustumCulled=!1,p.add(nt),nt.bind(y,new ye),nt},M=new _n({color:c,roughness:.52,sheen:.35,sheenColor:new ee("#ff9a7a"),sheenRoughness:.6}),C=H=>new Ne({roughness:.82,side:ke,bumpMap:rd(),bumpScale:2.6,...H}),v=b("teri");{let H=v.attributes.position.array,Y=new Float32Array(H.length),nt=i.koz,Mt=nt[0][1],mt=nt[0][2],Wt=new ee(1,1,1),ct=new ee(f),Ct=new ee("#b5574b"),Lt=new ee("#8f6a55"),kt=new ee;for(let Et=0;Et<H.length;Et+=3){let Ot=Math.abs(H[Et]),ne=H[Et+1]-Mt,Vt=H[Et+2]-mt;kt.copy(Wt),Vt>-.02&&ne>.012&&ne<.0215&&Ot>.012&&Ot<.05&&kt.lerp(ct,.85),Vt>0&&Math.abs(ne+.0665)<.0085&&Ot<.024&&kt.lerp(Ct,.55),Vt>-.075&&ne<-.045&&ne>-.13&&!(Math.abs(ne+.066)<.012&&Ot<.027)&&kt.lerp(Lt,.3),Y.set([kt.r,kt.g,kt.b],Et)}v.setAttribute("color",new be(Y,3))}let u=M.clone();u.vertexColors=!0,R(v,u);let T=b("koz");R(T,new _n({color:"#f6f1ec",roughness:.12,clearcoat:1}));for(let H of i.koz){let Y=new de(new Hn(.0062,18),new Ne({color:"#2a170d",roughness:.15}));Y.position.set(H[0]-S("head")[0],H[1]-S("head")[1],H[2]-S("head")[2]+.0146),d.head.add(Y)}let L=Hl(256,256,(H,Y,nt)=>{let Mt=H.createImageData(Y,nt);for(let mt=0;mt<Mt.data.length;mt+=4){let Wt=Math.random()*255;Mt.data[mt]=Mt.data[mt+1]=Mt.data[mt+2]=Wt,Mt.data[mt+3]=255}H.putImageData(Mt,0,0)},0);L.repeat.set(9,9);for(let H=0;H<8;H++){let Y=new Ne({color:new ee(f).multiplyScalar(.55+H*.09),roughness:.75,alphaMap:H?L:null,alphaTest:H?.16+H*.09:0}),nt=R(b("soch",{sur:.001+H*.0021}),Y);H<6&&(nt.castShadow=!1)}let A=Hl(1024,1024,(H,Y,nt)=>{H.fillStyle=e,H.fillRect(0,0,Y,nt);let Mt=H.createLinearGradient(0,0,0,nt);if(Mt.addColorStop(0,"#ffffff22"),Mt.addColorStop(.5,"#ffffff00"),Mt.addColorStop(1,"#00000033"),H.fillStyle=Mt,H.fillRect(0,0,Y,nt),H.fillStyle=n,!o)for(let Wt=0;Wt<16;Wt+=2)H.globalAlpha=.16,H.fillRect(Wt*Y/16,0,Y/16,nt);H.globalAlpha=1;for(let Wt of[.25,.75])H.fillRect(Y*Wt-16,0,32,nt);H.textAlign="center",H.fillStyle="#fff";let mt=Y*1;for(let Wt of[mt,0])H.font="900 400px system-ui,Arial,sans-serif",H.fillText(l,Wt,nt*.7),H.font=(o?"800 78px":"800 105px")+" system-ui,Arial,sans-serif",H.fillText(o?"EXANABI":"ALI",Wt,nt*.36);H.font="800 58px system-ui,Arial,sans-serif",H.fillText("exanabi.uz",Y*.5,nt*.52)}),N=x-.02,G=S("neck")[1]+.03,U=(H,Y,nt)=>[.5+Math.atan2(H,nt-.01)/(2*Math.PI),(Y-N)/(G-N)],q=(H,Y,nt)=>(H.bumpMap=rd().clone(),H.bumpMap.repeat.set(Y,nt),H.bumpMap.needsUpdate=!0,H);R(b("koylak",{qosh:(H,Y,nt)=>.011+.03*Math.max(0,1-(Y-x)/.35)**1.6+.0045*Math.sin(Y*38+H*17)*Math.sin(H*23+nt*31),uv:U}),q(C({map:A}),2,2)),o&&R(b("yeng",{sur:.011,uv:U}),q(C({color:e}),2,2)),R(b("qol"),M),R(b("shorti",{qosh:(H,Y,nt)=>.012+.02*Math.max(0,Math.min(1,(x+.02-Y)/.3))+.003*Math.sin(H*41+nt*37)*Math.sin(Y*19),uv:(H,Y,nt)=>[.5+Math.atan2(H-Math.sign(H)*.1,nt)/(2*Math.PI),Y*2]}),q(C({color:s}),2,1)),R(b("son"),M);let K=Hl(64,256,H=>{H.fillStyle=r,H.fillRect(0,0,64,256),H.fillStyle="#ffffffd0",H.fillRect(0,20,64,12),H.fillRect(0,42,64,12);for(let Y=0;Y<64;Y+=4)H.fillStyle="#0000001f",H.fillRect(Y,0,1.5,256)});R(b("paypoq",{sur:.0065,uv:(H,Y,nt)=>[Math.atan2(H-Math.sign(H)*.18,nt)/2,(Y-.08)/(_-.13)]}),new Ne({map:K,roughness:.95})),R(b("butsi",{qosh:(H,Y)=>.0065+(Y<.03?.004:0)}),new _n({color:a,roughness:.32,clearcoat:.6})),R(b("kaft",{sur:o?.0095:0}),o?new Ne({color:"#f3f4f6",roughness:.7}):M);let Q=g.map(H=>H.position.clone()),j=g[0].position.y;return{g:p,B:d,poz(H,Y=1){for(let nt in d){let Mt=H[nt]||[0,0,0],mt=d[nt].rotation;mt.x+=(Mt[0]-mt.x)*Y,mt.y+=(Mt[1]-mt.y)*Y,mt.z+=(Mt[2]-mt.z)*Y}g[0].position.y+=(j+(H.y||0)-g[0].position.y)*Y,g[0].position.z+=(Q[0].z+(H.z||0)-g[0].position.z)*Y}}}var gr=i=>{let t={};for(let e in i){if(e=="y"||e=="z"){t[e]=i[e];continue}if(/^(clav|uarm|larm|hand|uleg|lleg|foot)$/.test(e)){let[n,s,r]=i[e];t[e+"L"]=[n,s,r],t[e+"R"]=[n,-s,-r]}else t[e]=i[e]}return t},Ke={tayyor:(i,t)=>{let e=gr({y:-.115,root:[.12,i*.05,0],spine:[.2,0,0],chest:[.12,0,0],neck:[-.16,0,0],head:[-.2,0,0],uarm:[-.42,-.15,-.06],larm:[-.35,.2,.25],hand:[0,0,.1],uleg:[-.78,0,.13],lleg:[1.02,0,0],foot:[-.34,0,-.1]});return e.ulegL[0]+=i*.13,e.ulegR[0]-=i*.13,e.llegL[0]-=i*.16,e.llegR[0]+=i*.16,e.uarmL[2]+=i*.09,e.uarmR[2]+=i*.09,e},sakra:(i,t)=>{let e=i>0?"L":"R",n=i>0?"R":"L",s=gr({y:-.05*(1-t),spine:[.05,0,0],neck:[0,i*.35*t,0],head:[-.1,i*.25*t,-i*.12*t],uarm:[-.3,0,2*t],larm:[-.1,0,.45*t],clav:[0,0,.35*t],hand:[-.2*t,0,0]});return s.chest=[0,0,i*.1*t],s["uleg"+n]=[-.15-1.05*t,0,(n=="L"?1:-1)*.12],s["lleg"+n]=[.3+1.25*t,0,0],s["uleg"+e]=[-.1+.25*t,0,(e=="L"?1:-1)*.1],s["lleg"+e]=[.25+.12*t,0,0],s["foot"+e]=s["foot"+n]=[.55*t,0,0],s},yuqori:i=>gr({y:0,spine:[-.05*i,0,0],uarm:[-.35*i,0,-.1+2.1*i],larm:[-.15,0,.4*i],clav:[0,0,.35*i],uleg:[-.4*(1-i),0,.1],lleg:[.6*(1-i)+.15,0,0],foot:[.45*i,0,0]}),tur:i=>gr({y:Math.sin(i*1.8)*.004,chest:[Math.sin(i*1.8)*.02,0,0],uarm:[.05,0,-.6],larm:[-.25,0,-.1],uleg:[0,0,-.03],lleg:[.03,0,0]}),yugur:i=>{let t=Math.sin(i),e=Math.cos(i),n=gr({y:-.03+Math.abs(e)*.035,root:[.14,0,0],spine:[.12,0,0],head:[-.12,0,0],uarm:[0,0,-.62],larm:[-1.25,0,0],uleg:[0,0,-.06],lleg:[0,0,0]});return n.ulegL[0]=-.25-t*.75,n.ulegR[0]=-.25+t*.75,n.llegL[0]=.35+Math.max(0,e)*1.25,n.llegR[0]=.35+Math.max(0,-e)*1.25,n.uarmL[0]=t*.85,n.uarmR[0]=-t*.85,n.chest=[0,-t*.18,0],n.footL=[.15,0,0],n.footR=[.15,0,0],n},tepish:i=>{let t=i<.45?i/.45:1,e=i<.45?0:(i-.45)/.55,n=gr({y:-.05,root:[.02-.12*t,-.25+.55*t,0],spine:[.1+.22*e,-.1,0],head:[.15,0,0],uarm:[0,0,-.35],larm:[-.5,0,0],uleg:[0,0,-.03],lleg:[0,0,0]});return n.ulegR=[.75-1*t-1.15*e,0,.06],n.llegR=[1.5-1.3*t*t-.1*e,0,0],n.footR=[.6,0,0],n.ulegL=[-.2+.15*t,0,-.02],n.llegL=[.38-.15*t,0,0],n.uarmL=[-.3-.7*t,0,.35],n.uarmR=[.5+.2*t,0,-.45],n}};var rn=(i,t,e)=>Math.max(t,Math.min(e,i)),S_=i=>i*i*(3-2*i),ve=(i,t)=>i+Math.random()*(t-i),ci=34,pe=52.5,yn=3.66,jn=2.44,Eh=null,b_=i=>Eh||(Eh=fetch(i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).then(t=>{let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let[a,o]of Object.entries(n.qism)){let l=new Int16Array(t.slice(s+o.p,s+o.p+o.n*6)),c=new Float32Array(l.length);for(let f=0;f<l.length;f++)c[f]=l[f]/16e3;r[a]={P:c,N:new Int8Array(t.slice(s+o.N,s+o.N+o.n*3)),S:new Uint8Array(t.slice(s+o.s,s+o.s+o.n*4)),W:new Uint8Array(t.slice(s+o.w,s+o.w+o.n*4)),R:new Uint8Array(t.slice(s+o.r,s+o.r+o.n)),X:new Uint16Array(t.slice(s+o.x,s+o.x+o.i*2))}}return{h:n,Q:r}}).catch(t=>{throw Eh=null,t})),Sa=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Fn(n);return s.colorSpace=$e,s.anisotropy=4,s};function T_({Q:i}){let t={};for(let e in i){let n=i[e],s=new Ie;if(s.setAttribute("position",new be(n.P,3)),s.setAttribute("normal",new be(n.N,3,!0)),s.setAttribute("skinIndex",new be(n.S,4)),s.setAttribute("skinWeight",new be(n.W,4,!0)),s.setIndex(new be(n.X,1)),e=="koylak"){let r=s.toNonIndexed(),a=r.attributes.position.array,o=new Float32Array(a.length/3*2);for(let l=0,c=0;l<a.length;l+=3,c+=2)o[c]=.5+Math.atan2(a[l],a[l+2]-.01)/(2*Math.PI),o[c+1]=(a[l+1]-.96)/.66;for(let l=0;l<o.length;l+=6){let c=Math.max(o[l],o[l+2],o[l+4]);for(let f=0;f<6;f+=2)c-o[l+f]>.5&&(o[l+f]+=1)}r.setAttribute("uv",new be(o,2)),t[e]=r}else t[e]=s}return t}var w_=["#e3ae8a","#d39a74","#b97b56","#8a573a","#e9b995"],od=["#1a110c","#2c1a10","#0d0b0a","#54381f","#3a2416"];function Ch(i,t,e,n){let s=Sa(512,512,(r,a,o)=>{r.fillStyle=i,r.fillRect(0,0,a,o),r.fillStyle=t,r.globalAlpha=.16;for(let l=0;l<12;l+=2)r.fillRect(l*a/12,0,a/12,o);r.globalAlpha=1,r.fillRect(a*.25-9,0,18,o),r.fillRect(a*.75-9,0,18,o),r.textAlign="center",r.fillStyle=t,r.strokeStyle="#0005",r.lineWidth=5;for(let l of[0,a])r.font="900 215px system-ui,Arial,sans-serif",r.strokeText(e,l,o*.74),r.fillText(e,l,o*.74),r.font="800 46px system-ui,Arial,sans-serif",r.fillText(n,l,o*.33);r.font="800 30px system-ui,Arial,sans-serif",r.fillText("exanabi.uz",a*.5,o*.5)});return s.wrapS=xn,s}function ld(i,t,{asos:e,ikki:n="#fff",short:s,paypoq:r,butsi:a="#f5f5f5",raqam:o=9,nom:l="",teri:c=0,soch:f=0,dz:p=!1}){let d=new en,g={},{h:y}=i,S=y.suyak.map(([L])=>{let A=new _i;return A.name=L,g[L]=A,A});y.suyak.forEach(([L,A,N],G)=>{let U=A<0?[0,0,0]:y.suyak[A][2];S[G].position.set(N[0]-U[0],N[1]-U[1],N[2]-U[2]),(A<0?d:S[A]).add(S[G])}),d.updateMatrixWorld(!0);let x=new Li(S),_=w_[c%5],b=[_,od[f%5],s,r,a,e,p?e:_].map(L=>new ee(L)),R=i.Q.tana.R,M=new Float32Array(R.length*3),C=i.Q.tana.P,v=new ee("#f4f4f4");for(let L=0;L<R.length;L++){let A=b[R[L]];p&&R[L]==0&&Math.abs(C[L*3])>.5&&(A=v),M.set([A.r,A.g,A.b],L*3)}let u=new Ie;for(let L in t.tana.attributes)u.setAttribute(L,t.tana.attributes[L]);u.setIndex(t.tana.index),u.setAttribute("color",new be(M,3));for(let[L,A]of[[u,new Ne({vertexColors:!0,roughness:.68})],[t.koylak,new Ne({map:Ch(e,n,o,l),roughness:.8})]]){let N=new Pi(L,A);N.castShadow=!0,N.receiveShadow=!0,N.frustumCulled=!1,d.add(N),N.bind(x,new ye)}g.head.add(A_(y,od[f%5]));let T=S[0].position.clone();return{g:d,B:g,p:new Ut,v:new Ut,qar:0,faza:Math.random()*6,h:"tur",ht:0,dz:p,poz(L,A=1){for(let N in g){let G=L[N]||[0,0,0],U=g[N].rotation;U.x+=(G[0]-U.x)*A,U.y+=(G[1]-U.y)*A,U.z+=(G[2]-U.z)*A}S[0].position.y+=(T.y+(L.y||0)-S[0].position.y)*A,S[0].position.z+=(T.z+(L.z||0)-S[0].position.z)*A}}}var A_=(i,t)=>{let e=i.suyak.find(c=>c[0]=="head")[2],n=[],s=[],r=[],a=(c,f,p,d,g,y=0)=>{c.rotateZ(y),c.translate(p,d,g);let S=n.length/3,x=new ee(f);n.push(...c.attributes.position.array);for(let _=0;_<c.attributes.position.count;_++)s.push(x.r,x.g,x.b);r.push(...[...c.index.array].map(_=>_+S))};for(let c of[-1,1]){let f=c*.0308-e[0],p=1.7265-e[1],d=.1395-e[2],g=new an(.0112,10,7);g.scale(1.25,.62,.7),a(g,"#efe9e4",f,p,d);let y=new Hn(.0062,10);a(y,"#24140c",f-c*.001,p,d+.0082);let S=new He(.029,.0055,.006);a(S,t,f+c*.002,p+.0205,d+.0075,-c*.14);let x=new He(.028,.003,.005);a(x,"#2a1a14",f,p+.0078,d+.0062)}let o=new He(.036,.0065,.004);a(o,"#a4594d",0-e[0],1.6555-e[1],.168-e[2]);let l=new Ie;return l.setAttribute("position",new xe(n,3)),l.setAttribute("color",new xe(s,3)),l.setIndex(r),l.computeVertexNormals(),new de(l,new Ne({vertexColors:!0,roughness:.5,side:ke}))},hi=(i,t,e)=>{i[t+"L"]=[e[0],e[1],e[2]],i[t+"R"]=[e[0],-e[1],-e[2]]},Rh=i=>{let t={y:Math.abs(Math.sin(i*7))*.1,chest:[-.12,0,0],head:[-.2,0,0]};return hi(t,"uarm",[-.2,0,1.9+Math.sin(i*14)*.12]),hi(t,"larm",[-.2,0,.5]),hi(t,"uleg",[-.2,0,0]),hi(t,"lleg",[.35,0,0]),t},E_=i=>{let t={y:-.02,spine:[.18,0,0],chest:[.12,0,0],head:[.35,Math.sin(i*1.5)*.15,0]};return hi(t,"uarm",[-.9,0,1.25]),hi(t,"larm",[-1.5,0,1.1]),t};function R_(){let i=[],t=(1+Math.sqrt(5))/2,e=s=>{let r=Math.hypot(...s);return s.map(a=>a/r)};for(let s of[-1,1])for(let r of[-t,t])i.push(e([0,s,r]),e([s,r,0]),e([r,0,s]));let n=[];for(let s of[-1,1])for(let r of[-1,1])for(let a of[-1,1])n.push(e([s,r,a]));for(let s of[-1/t,1/t])for(let r of[-t,t])n.push(e([0,s,r]),e([s,r,0]),e([r,0,s]));return Sa(1024,512,(s,r,a)=>{let o=s.createImageData(r,a);for(let l=0;l<a;l++)for(let c=0;c<r;c++){let f=l/a*Math.PI,p=c/r*2*Math.PI,d=[-Math.cos(p)*Math.sin(f),Math.cos(f),Math.sin(p)*Math.sin(f)],g=0,y=0,S=0;for(let R of i)g=Math.max(g,R[0]*d[0]+R[1]*d[1]+R[2]*d[2]);for(let R of n){let M=R[0]*d[0]+R[1]*d[1]+R[2]*d[2];M>y?(S=y,y=M):M>S&&(S=M)}let x=g>.942,_=x?22:y-S<.012?120:246,b=(l*r+c)*4;o.data[b]=o.data[b+1]=_,o.data[b+2]=_+(x?6:0),o.data[b+3]=255}s.putImageData(o,0,0)})}async function Wl(i,t,{url:e="yengil.bin",biz:n={asos:"#e2231a",ikki:"#ffffff",short:"#ffffff",paypoq:"#e2231a"},ular:s={asos:"#f3f4f7",ikki:"#1d2b6b",short:"#1d2b6b",paypoq:"#f3f4f7"},faqat:r=0}={}){let a=await b_(e),o=T_(a),l=i(t,{fov:50,fon:"#8fc3ee"}),{s:c,c:f,r:p,F:d}=l;p.toneMappingExposure=.86,f.far=460,f.near=.12,f.updateProjectionMatrix();{let z=new Ti(p);c.environment=z.fromScene(new is,.04).texture,c.environmentIntensity=.34,z.dispose()}c.fog=new fs("#a9c9e6",120,330),c.add(new vi("#d6e8ff","#456b34",.95));let g=new On("#fff1d8",3.5);g.castShadow=!0,g.shadow.mapSize.set(2048,2048),Object.assign(g.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:120}),g.shadow.bias=-6e-4,g.shadow.normalBias=.03,c.add(g,g.target);let y=new X;d.add(()=>{g.target.position.set(y.x,0,y.z),g.position.set(y.x-26,44,y.z+22)});let S=new de(new an(210,32,16),new fn({side:dn,fog:!1,depthWrite:!1,map:Sa(1024,512,(z,$,et)=>{let yt=z.createLinearGradient(0,0,0,et*.52);yt.addColorStop(0,"#2f78c8"),yt.addColorStop(.7,"#86bdeb"),yt.addColorStop(1,"#dcecf7"),z.fillStyle=yt,z.fillRect(0,0,$,et);for(let J=0;J<26;J++){let At=Math.random()*$,Ht=et*(.2+Math.random()*.24),Xt=18+Math.random()*34;for(let Ft=0;Ft<26;Ft++){let Zt=At+ve(-Xt*2.4,Xt*2.4),It=Ht+ve(-Xt*.32,Xt*.3),ge=Xt*ve(.25,.7),ae=z.createRadialGradient(Zt,It,0,Zt,It,ge);ae.addColorStop(0,"rgba(255,255,255,.22)"),ae.addColorStop(1,"rgba(255,255,255,0)"),z.fillStyle=ae,z.fillRect(Zt-ge,It-ge,2*ge,2*ge)}}})}));c.add(S);let x=Sa(1024,1024,(z,$,et)=>{z.fillStyle="#3d6d22",z.fillRect(0,0,$,et);for(let yt=0;yt<6e4;yt++){let J=Math.random()*$,At=Math.random()*et,Ht=4+Math.random()*9;z.strokeStyle=`hsla(${80+Math.random()*30},${42+Math.random()*24}%,${13+Math.random()*20}%,.75)`,z.lineWidth=.8+Math.random(),z.beginPath(),z.moveTo(J,At),z.lineTo(J+ve(-3,3),At-Ht),z.stroke()}});x.wrapS=x.wrapT=xn,x.repeat.set(26,34),x.anisotropy=8;let _=new Ne({map:x,roughness:.95,envMapIntensity:.2});_.onBeforeCompile=z=>{z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=(modelMatrix*vec4(position,1.)).xyz;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <map_fragment>",`#include <map_fragment>
float a1=smoothstep(-.05,.05,sin(vD.x*.46199)),b1=smoothstep(-.05,.05,sin(vD.z*.47872));float kt=abs(a1-b1);diffuseColor.rgb*=mix(.82,1.18,kt);diffuseColor.rgb*=1.+.07*sin(vD.x*.31+sin(vD.z*.23)*2.)*sin(vD.z*.37);`)};let b=(z,$,...et)=>{let yt=new de(z,$);return et.length&&yt.position.set(...et),yt.castShadow=yt.receiveShadow=!0,yt},R=(z,$={})=>new Ne({color:z,roughness:.75,...$}),M=b(new En(ci*2+14,pe*2+16),_);M.rotation.x=-Math.PI/2,M.castShadow=!1,c.add(M);let C=b(new En(260,260),R("#8b8f94",{roughness:.95}),0,-.05,0);C.rotation.x=-Math.PI/2,C.castShadow=!1,c.add(C);let v=new Ne({color:"#f4f8f2",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),u=(z,$,et,yt)=>{let J=new de(new En(z,$),v);J.rotation.x=-Math.PI/2,J.position.set(et,.012,yt),J.receiveShadow=!0,c.add(J)},T=(z,$,et,yt=0,J=Math.PI*2)=>{let At=new de(new Ji(z-.06,z+.06,64,1,yt,J),v);At.rotation.x=-Math.PI/2,At.position.set($,.013,et),At.receiveShadow=!0,c.add(At)},L=.12;u(ci*2,L,0,0);for(let z of[-1,1]){u(ci*2+L,L,0,z*pe),u(L,pe*2,z*ci,0),u(40.3,L,0,z*(pe-16.5)),u(18.3,L,0,z*(pe-5.5));for(let yt of[-1,1])u(L,16.5,yt*20.15,z*(pe-8.25)),u(L,5.5,yt*9.15,z*(pe-2.75));let $=Math.acos(5.5/9.15);T(9.15,0,z*(pe-11),z>0?Math.PI/2-$:-Math.PI/2-$,2*$);let et=new de(new Hn(.14,16),v);et.rotation.x=-Math.PI/2,et.position.set(0,.013,z*(pe-11)),c.add(et)}T(9.15,0,0);let A=R("#ffffff",{roughness:.3}),N=new Zi({color:"#fff",transparent:!0,opacity:.5}),G=2.1,U=null;for(let z of[-1,1]){let $=new en;$.position.z=z*pe,$.rotation.y=z>0?Math.PI:0;for(let Zt of[-yn,yn])$.add(b(new Nn(.06,.06,jn,12),A,Zt,jn/2,0));let et=b(new Nn(.06,.06,yn*2+.12,12),A,0,jn,0);et.rotation.z=Math.PI/2,$.add(et);let yt=34,J=12,At=[],Ht=(Zt,It)=>[-yn+Zt/yt*2*yn,jn*(1-It/J),-G*(.5+.5*It/J)];for(let Zt=0;Zt<=J;Zt++)for(let It=0;It<=yt;It++)It<yt&&At.push(...Ht(It,Zt),...Ht(It+1,Zt)),Zt<J&&At.push(...Ht(It,Zt),...Ht(It,Zt+1));let Xt=new Ie().setAttribute("position",new xe(At,3));$.add(new Di(Xt,N));let Ft=[];for(let Zt of[-yn,yn])for(let It=0;It<=J;It++){let ge=jn*(1-It/J);Ft.push(Zt,ge,0,Zt,ge,-G*(.5+.5*It/J))}for(let Zt=0;Zt<=yt;Zt++){let It=-yn+Zt/yt*2*yn;Ft.push(It,jn,0,It,jn,-G*.5)}$.add(new Di(new Ie().setAttribute("position",new xe(Ft,3)),N));for(let Zt of[-yn,yn])$.add(b(new Nn(.03,.03,G,6).rotateX(Math.PI/2),A,Zt,.03,-G/2));c.add($),z<0&&(U={G:Xt,A:Float32Array.from(At),t:9})}d.add(z=>{if(U.t>2.4)return;U.t+=z;let $=U.G.attributes.position.array,et=Math.exp(-U.t*2.4)*Math.cos(U.t*8.5)*.8;for(let yt=0;yt<$.length;yt+=3)$[yt+2]=U.A[yt+2]-Math.exp(-((U.A[yt]-U.x)**2+(U.A[yt+1]-U.y)**2))*et;U.G.attributes.position.needsUpdate=!0});let q=12,K=new Dn(q*80,160,{type:Xn,generateMipmaps:!0,minFilter:Bi});{let z=new xi,$=new xs(-.6,.6,2.25,0,.1,10);$.position.set(0,0,4),z.add(new vi("#ffffff","#8a8a90",2));let et=new On("#fff",1.7);et.position.set(-2,3,4),z.add(et);let yt=p.toneMapping;p.toneMapping=$n,p.setRenderTarget(K),p.setClearColor(0,0),p.clear(),p.autoClear=!1;let J=[n.asos,"#f2f2f2",n.asos,"#22345f","#e6e6e6",n.asos,"#2a2d33","#d9a032",n.asos,"#f5f5f5","#5a7a4a",n.asos];for(let Xt=0;Xt<q;Xt++){let Ft=ld(a,o,{asos:J[Xt],ikki:"#fff",short:["#2b3140","#39414f","#5b5148"][Xt%3],paypoq:"#2b3140",butsi:"#222",raqam:"",nom:"",teri:Xt*3+1,soch:Xt*2+Xt%3}),Zt=Xt%4==0?Rh(.3+Xt):Xt%4==1?Ke.tur(Xt):Xt%4==2?(()=>{let It=Ke.tur(1);return It.uarmL=[-1.1,.3,-.5],It.uarmR=[-1.1,-.3,.5],It.larmL=[-1.3,-.7,0],It.larmR=[-1.3,.7,0],It})():{...Ke.tur(2),head:[0,.4,0]};Ft.poz(Zt,1),Ft.g.rotation.y=(Xt%5-2)*.14,Ft.g.scale.setScalar(.98+Xt%3*.02),z.add(Ft.g),z.updateMatrixWorld(!0),p.setViewport(Xt*80,0,80,160),K.viewport.set(Xt*80,0,80,160),p.render(z,$),z.remove(Ft.g)}K.viewport.set(0,0,q*80,160),p.autoClear=!0,p.setRenderTarget(null),p.toneMapping=yt,p.setClearColor(0,1),K.texture.anisotropy=4;let At=t.clientWidth||340,Ht=t.clientHeight||340;p.setSize(At,Ht,!1)}let Q={value:0},j={value:0},H=Array.from({length:q},()=>[]),Y=13,nt=.86,Mt=.52,mt=R("#4a5a72",{roughness:.9}),Wt=R("#1f5fae",{roughness:.6}),ct=(z,$,et,yt,J,At,Ht)=>{for(let Ft=0;Ft<Y;Ft++){let Zt=b(new He(et?J:nt,Mt*(Ft+1)+.9,et?nt:J),mt,z+At*(Ft*nt),(Mt*(Ft+1)+.9)/2-.05,$+Ht*(Ft*nt));Zt.castShadow=!1,c.add(Zt);let It=Math.floor(J/.62);for(let ge=0;ge<It;ge++){let ae=(ge-(It-1)/2)*.62;Math.abs((ae+400)%17-8.5)<.75||Math.random()<.06||H[Math.floor(Math.random()*q)].push([z+et*ae+At*(Ft*nt)+ve(-.06,.06),Mt*(Ft+1)+.82,$+yt*ae+Ht*(Ft*nt),At,Ht])}}if(!(r&&At>0)){let Ft=b(new He(et?J+4:12,.35,et?12:J+4),R("#2d6cb5",{roughness:.5}),z+At*8.5,13.4,$+Ht*8.5);Ft.rotation[et?"x":"z"]=(et?Ht:-At)*.1,Ft.castShadow=!1,c.add(Ft)}let Xt=b(new He(et?J+4:.4,13.4,et?.4:J+4),R("#8795a8"),z+At*(Y*nt+1),6.7,$+Ht*(Y*nt+1));Xt.castShadow=!1,r&&At>0||c.add(Xt)};ct(0,-(pe+9.5),1,0,86,0,-1),ct(0,pe+9.5,1,0,86,0,1),ct(-(ci+8.5),0,0,1,118,-1,0),ct(ci+8.5,0,0,1,118,1,0);let Ct=new je;H.forEach((z,$)=>{let et=new En(.94,1.76);{let At=et.attributes.uv;for(let Ht=0;Ht<4;Ht++)At.setX(Ht,($+At.getX(Ht))/q)}et.translate(0,.62,0);let yt=new Ui({map:K.texture,alphaTest:.45,side:ke});yt.onBeforeCompile=At=>{At.uniforms.uT=Q,At.uniforms.uQ=j,At.vertexShader=At.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float fz=instanceMatrix[3].x*3.7+instanceMatrix[3].z*2.3;transformed.y+=max(0.,sin(uT*(3.+fract(fz)*2.+uQ*5.)+fz))*(.03+.38*uQ);`)};let J=new oi(et,yt,z.length);z.forEach((At,Ht)=>{Ct.position.set(At[0],At[1]-.62,At[2]),Ct.rotation.set(0,Math.atan2(-At[3],-At[4]),0),Ct.scale.setScalar(ve(.92,1.04)),Ct.updateMatrix(),J.setMatrixAt(Ht,Ct.matrix)}),J.frustumCulled=!1,c.add(J)}),d.add((z,$)=>{Q.value=$,j.value=Math.max(0,j.value-z*.3)});let Lt=Sa(2048,96,(z,$,et)=>{let yt=["#0b3fa8","#e2231a","#0a8f4d","#f2a900"];for(let J=0;J<4;J++)z.fillStyle=yt[J],z.fillRect(J*512,0,512,et),z.beginPath(),z.fillStyle="#ffffff22",z.moveTo(J*512+400,0),z.lineTo(J*512+512,0),z.lineTo(J*512+450,et),z.lineTo(J*512+340,et),z.fill(),z.fillStyle="#fff",z.font="900 58px system-ui,Arial,sans-serif",z.textAlign="center",z.textBaseline="middle",z.fillText(["exanabi.uz","CEFR \xB7 IELTS","exanabi.uz","MOCK TEST"][J],J*512+240,50)});Lt.wrapS=xn;let kt=(z,$,et,yt)=>{let J=Lt.clone();J.repeat.set(z/22,1),J.needsUpdate=!0;let At=b(new En(z,1),new Ne({map:J,roughness:.5,emissive:"#fff",emissiveMap:J,emissiveIntensity:.18,side:ke}),$,.52,et);At.rotation.y=yt,c.add(At)};kt(76,0,-(pe+5.4),0),kt(76,0,pe+5.4,Math.PI),kt(113,-(ci+5),0,Math.PI/2),kt(113,ci+5,0,-Math.PI/2);for(let z of[-1,1])for(let $ of[-1,1]){c.add(b(new Nn(.35,.6,30,8),R("#9aa3ad"),z*(ci+22),15,$*(pe+22)));let et=b(new He(7,4,.6),R("#eef2f6",{emissive:"#fff",emissiveIntensity:.35}),z*(ci+22),31,$*(pe+22));et.lookAt(0,0,0),c.add(et)}let Et=innerWidth<500?5e3:8e3,Ot=new Ie;Ot.setAttribute("position",new xe([-.0055,0,0,.0055,0,0,.002,.036,.01],3)),Ot.setAttribute("normal",new xe([0,1,.2,0,1,.2,0,1,.2],3));let ne=new oi(Ot,new Ne({side:ke,roughness:.9}),Et),Vt=new ee;for(let z=0;z<Et;z++){let $=Math.random()*6.283,et=Math.sqrt(Math.random())*3.4;Ct.position.set(Math.cos($)*et,0,Math.sin($)*et),Ct.rotation.set(ve(-.35,.35),Math.random()*6.3,0),Ct.scale.setScalar(ve(.5,1.25)),Ct.updateMatrix(),ne.setMatrixAt(z,Ct.matrix),ne.setColorAt(z,Vt.setHSL(ve(.24,.31),ve(.45,.62),ve(.1,.21)))}ne.receiveShadow=!0,ne.frustumCulled=!1,ne.visible=!1,c.add(ne);let Qt=b(new an(.13,32,24),new _n({map:R_(),roughness:.36,clearcoat:.5,clearcoatRoughness:.3}));c.add(Qt);let le=Array.from({length:16},(z,$)=>{let et=new de(new an(.1,8,6),new fn({color:"#fff",transparent:!0,opacity:0,depthWrite:!1}));return et.userData.k=1-$/16,c.add(et),et}),vt=[],Dt=new de(new Ji(.72,.9,40),new fn({color:"#ffe11a",transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));Dt.rotation.x=-Math.PI/2,Dt.position.y=.03,r||c.add(Dt);let wt=new ir;wt.moveTo(-.22,0),wt.lineTo(-.3,.72),wt.lineTo(-.62,.72),wt.lineTo(0,1.25),wt.lineTo(.62,.72),wt.lineTo(.3,.72),wt.lineTo(.22,0);let qt=new de(new ia(wt,{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),new Ne({color:"#ffd400",emissive:"#ff9d00",emissiveIntensity:.35,roughness:.35}));qt.castShadow=!0;let Nt=new en;qt.rotation.x=-Math.PI/2,Nt.add(qt),Nt.visible=!1,c.add(Nt);let Kt=Array.from({length:4},()=>{let z=new de(new ms(.2,.34,4),new fn({color:"#35d0ff"}));return z.rotation.x=Math.PI,z.visible=!1,c.add(z),z});if(r)return{o:l,s:c,c:f,r:p,F:d,tor:U,uQ:j,fok:y,top:Qt,mesh:b,mato:R,torm:N};let it=(z,$,et,yt)=>{let J=ld(a,o,{...z,...et,raqam:$,dz:yt});return c.add(J.g),J},rt=[it(n,10,{teri:1,soch:0,nom:"ALI"}),it(n,9,{teri:0,soch:3}),it(n,7,{teri:2,soch:2}),it(n,11,{teri:4,soch:1})],st=[it(s,4,{teri:0,soch:4,butsi:"#ff6a00"}),it(s,5,{teri:3,soch:2,butsi:"#222"}),it(s,6,{teri:1,soch:1,butsi:"#ff6a00"}),it(s,3,{teri:4,soch:0,butsi:"#222"})],O=it({asos:"#1fb35f",ikki:"#0d2b1a",short:"#10291b",paypoq:"#1fb35f",butsi:"#f1f1f1"},1,{teri:1,soch:0,nom:""},!0),w=it({asos:"#f3a712",ikki:"#2b1a00",short:"#20180a",paypoq:"#f3a712",butsi:"#f1f1f1"},1,{teri:0,soch:0,nom:"EXANABI"},!0),lt=[...rt,...st,O,w],xt=(z,$,et,yt)=>{z.p.set($,et),z.v.set(0,0),z.nish=null,z.h="tur",z.ht=0,z.g.visible=!0,z.g.rotation.set(0,yt??0,0),z.qar=yt??0,z.g.position.set($,0,et),z.sak=null},ut=z=>{z.g.visible=!1,z.p.set(0,300)},_t=(z,$,et)=>Math.atan2($-z.p.x,et-z.p.y),ie=(z,$,et)=>{let yt=$-z.qar;for(;yt>Math.PI;)yt-=2*Math.PI;for(;yt<-Math.PI;)yt+=2*Math.PI;z.qar+=yt*Math.min(1,et),z.g.rotation.y=z.qar},pt={x:0,y:.13,z:0},bt=null,h=null,m=1,I=0;d.add((z,$)=>{let et=z*m;I+=et;for(let J of lt){if(!J.g.visible)continue;if(J.ht+=et,J.sak){k(J,et);continue}let At=0;if(J.nish){let Ht=J.nish.x-J.p.x,Xt=J.nish.z-J.p.y,Ft=Math.hypot(Ht,Xt),Zt=J.nish.v||5;if(Ft>.12){let It=Math.min(Ft,Zt*et);J.p.x+=Ht/Ft*It,J.p.y+=Xt/Ft*It,At=Zt,ie(J,Math.atan2(Ht,Xt),et*9)}else J.h=="yugur"&&(J.h="tur")}if(At<.3&&J.h!="tep"&&J.h!="quv"&&J.h!="haf"&&ie(J,_t(J,pt.x,pt.z),et*5),J.g.position.x=J.p.x,J.g.position.z=J.p.y,J.g.position.y=0,J.h=="tep")J.poz(Ke.tepish(rn(J.ht/.42,0,1)),.55),J.ht>.6&&(J.h="tur");else if(At>.3){J.faza+=et*(5.2+At*1.25);let Ht=Ke.yugur(J.faza),Xt=rn(At/6.4,.35,1);for(let Ft of["ulegL","ulegR","llegL","llegR","uarmL","uarmR"])Ht[Ft][0]*=Xt;if(J.h=="quv"){let Ft=Rh($);Ht.uarmL=Ft.uarmL,Ht.uarmR=Ft.uarmR}J.poz(Ht,.4)}else J.h=="quv"?J.poz(Rh($+J.faza),.2):J.h=="haf"?J.poz(E_($+J.faza),.12):J.dz?J.poz(Ke.tayyor(Math.sin($*3+J.faza),$),.2):J.poz(V($+J.faza),.15)}if(bt){let J=bt.qar;pt.x=bt.p.x+Math.sin(J)*.48+Math.cos(J)*-.1,pt.z=bt.p.y+Math.cos(J)*.48+Math.sin(J)*.1,pt.y=.13}let yt=Math.hypot(pt.x-Qt.position.x,pt.z-Qt.position.z);if(yt>5e-4&&yt<3){let J=new X(pt.z-Qt.position.z,0,-(pt.x-Qt.position.x)).normalize();Qt.rotateOnWorldAxis(J,yt/.13)}if(Qt.position.set(pt.x,pt.y,pt.z),vt.unshift([pt.x,pt.y,pt.z]),vt.length>34&&vt.pop(),le.forEach((J,At)=>{let Ht=vt[Math.min(vt.length-1,2+At*2)],Xt=Tt&&Ht;J.material.opacity=Xt?.34*J.userData.k:0,Xt&&(J.position.set(...Ht),J.scale.setScalar(.35+J.userData.k*.8))}),Dt.visible=!!h,h){Dt.position.x=h.p.x,Dt.position.z=h.p.y;let J=1+Math.sin($*5)*.07;Dt.scale.set(J,J,1)}Kt.forEach((J,At)=>{let Ht=Pt[At];J.visible=!!Ht,Ht&&J.position.set(Ht.p.x,2.25+Math.sin($*4+At)*.08,Ht.p.y)})});let V=z=>{let $=Ke.tur(z),et=Math.sin(z*1.9);return $.y=-.035,$.root=[.05,et*.05,0],hi($,"uleg",[-.24,0,.05]),hi($,"lleg",[.42,0,0]),hi($,"foot",[-.16,0,0]),hi($,"uarm",[-.1,0,-.38]),hi($,"larm",[-.55,0,-.05]),$.ulegL[0]+=et*.06,$.ulegR[0]-=et*.06,$.spine=[.1,0,0],$.head=[-.1,et*.1,0],$};function k(z,$){let et=z.sak;et.t+=$;let yt=rn(et.t/et.ms,0,1),J=S_(rn((yt-.06)/.9,0,1)),At=1-(1-J)**1.6;if(et.yon){z.poz(Ke.sakra(et.yon*et.ol,J),.55);let Ht=rn(et.y-.12,.12,1.95),Xt=1.42-Math.max(0,Ht-.9)*.45;z.g.rotation.set(0,et.ol>0?0:Math.PI,0),z.g.rotation.z=-et.yon*et.ol*Xt*At;let Ft=Ht*Math.sin(Math.min(1,J)*Math.PI*.5)*At;if(yt>=1){let Zt=rn((et.t-et.ms)/.36,0,1);Ft=Ft+(.13-Ft)*Zt*Zt}z.g.position.set(et.x0+(et.x-et.x0)*J,Ft,et.z0+et.ol*.3*J),z.p.x=z.g.position.x}else z.poz(et.y>1.1?Ke.yuqori(J):Ke.tayyor(0,0),.5),z.g.position.set(et.x0+(et.x-et.x0)*J,et.y>1.7?.2*J*(yt<1?1:Math.max(0,1-(et.t-et.ms)*3)):0,et.z0),z.p.x=z.g.position.x}let P=(z,$,et,yt)=>{let J=$-z.p.x,At=Math.abs(J)>.75?Math.sign(J):0,Ht=At?Math.max(Math.abs(J)-1.56,.05):Math.abs(J);z.sak={t:0,ms:yt,yon:At,ol:Math.cos(z.qar)>=0?1:-1,x0:z.p.x,z0:z.p.y,x:z.p.x+Math.sign(J)*Ht,y:et}},W={p:new X(0,20,20),q:new X,f:50},F={p:new X(0,20,20),q:new X,f:50,k:4},B=[0,0],at=0;d.add(z=>{let $=1-Math.exp(-z*F.k);W.p.lerp(F.p,$),W.q.lerp(F.q,$),W.f+=(F.f-W.f)*$,at=Math.max(0,at-z*2),f.position.set(W.p.x+B[0]*.4+ve(-1,1)*at*.08,W.p.y+ve(-1,1)*at*.08,W.p.z),f.lookAt(W.q),Math.abs(f.fov-W.f)>.05&&(f.fov=W.f,f.updateProjectionMatrix())});let dt=(z,$)=>{let et=0-z,yt=-pe-$,J=Math.hypot(et,yt);et/=J,yt/=J;let At=.62,Ht=et*At,Xt=yt*At-(1-At),Ft=Math.hypot(Ht,Xt);return[Ht/Ft,Xt/Ft]},D=(z,$,et=1,yt=4)=>{let[J,At]=dt(z,$);F.p.set(z-J*9.5*et,8.6*et+.5,$-At*9.5*et),F.q.set(z+J*6.5*et,.4,$+At*6.5*et),F.f=52,F.k=yt,y.set(z+J*6,0,$+At*6)},tt=(z,$,et)=>{let yt=[[z.x,z.y,z.z]],[J,At,Ht]=[z.x,z.y,z.z],[Xt,Ft,Zt]=$,It=null,ge=null,ae=0,vn=0,Ee=1/60;for(let Xe=1;Xe<420;Xe++){let Ye=Math.hypot(Xt,Zt);if(At>.135||Ft>.2){let E=et*7.6*Math.min(1,Ye/21);if(Ye>1){let ft=-Zt/Ye*E,ot=Xt/Ye*E;Xt+=ft*Ee,Zt+=ot*Ee}let Z=.0125*Math.hypot(Xt,Ft,Zt);Xt-=Xt*Z*Ee,Zt-=Zt*Z*Ee,Ft-=(9.81+Ft*Z)*Ee}else{Ft=0;let E=Math.max(0,1-3.5*Ee/Math.max(Ye,.01));if(Xt*=E,Zt*=E,Ye>3){let Z=et*2.4;Xt+=-Zt/Ye*Z*Ee,Zt+=Xt/Ye*Z*Ee}}let me=Ht,Qe=J,hn=At;if(J+=Xt*Ee,At+=Ft*Ee,Ht+=Zt*Ee,At<.13&&(At=.13,Ft<-1.1?(Ft*=-.54,Xt*=.86,Zt*=.86,vn++):Ft=0),!It&&!ge&&me>-pe&&Ht<=-pe){let E=(me+pe)/(me-Ht),Z=Qe+(J-Qe)*E,ft=hn+(At-hn)*E,ot=Math.abs(Z);Math.abs(ot-yn)<.17&&ft<jn+.15||ot<yn+.1&&Math.abs(ft-jn)<.17?(ae=Xe,Ht=-pe+.14,Zt=Math.abs(Zt)*.42,Xt=ot>yn-.2?Math.sign(Z)*-Math.abs(Xt)*.4+ve(-2,2):Xt*.5,Ft=Math.abs(ft-jn)<.17?ve(-2,3):Ft*.3):ot<yn&&ft<jn?It={i:Xe,x:Z,y:ft}:ge=Xe}if(It?(Ht<-pe-G*.72&&(Ht=-pe-G*.72,Zt*=-.08,Xt*=.25,Ft*=.5),Math.abs(J)>yn-.15&&(J=Math.sign(J)*(yn-.15),Xt*=-.1),At>jn-.15&&Ht<-pe&&(Ft=Math.min(Ft,0))):!ge&&(Math.abs(J)>ci||Ht>pe)&&(ge=Xe),yt.push([J,At,Ht]),!It&&Ye<.25&&At<.14&&Xe>20)break}return{Y:yt,gl:It,out:ge,tg:ae}},St=null,Tt=!1,Pt=[],Bt=null,Rt=.2,gt=z=>new Promise($=>{let et=0,yt=At=>{et+=At*1e3,et>=z&&(d.delete(yt),$())};d.add(yt);let J=()=>t.isConnected?d.has(yt)&&setTimeout(J,300):$();J()}),te=()=>({p:lt.map(z=>[z.g.visible,z.p.x,z.p.y,z.qar]),e:lt.indexOf(bt)}),Gt=z=>{lt.forEach(($,et)=>{let[yt,J,At,Ht]=z.p[et];yt?xt($,J,At,Ht):ut($)}),bt=h=lt[z.e],Tt=!1,vt.length=0,D(bt.p.x,bt.p.y,1.3)},zt=(z,$)=>{let et=[],yt=(J,At,Ht,Xt,Ft)=>{let Zt=z.gl?z.gl.i:z.out||z.Y.length;for(let It=6;It<Zt;It+=2){let[ge,ae,vn]=z.Y[It];if(ae>Ft)continue;if(Math.hypot(ge-J.p.x,vn-J.p.y)-Xt<=At*Math.max(0,It/60-Ht)){et.push({p:J,i:It,x:ge,z:vn,y:ae});return}}};for(let J of rt)J!=bt&&J.g.visible&&yt(J,6.7,.1,.75,1.9);for(let J of st)J.g.visible&&yt(J,5.3+$*1.7,.66-$*.42,.42+$*.18,1.75);if(O.g.visible)for(let J=8;J<(z.gl?z.gl.i-3:z.out||z.Y.length);J+=2){let[At,Ht,Xt]=z.Y[J];if(Xt<-pe+9&&Math.abs(At)<11&&Ht<2.5&&Math.hypot(At-O.p.x,Xt-O.p.y)-.7<=5.2*Math.max(0,J/60-.35)){et.push({p:O,i:J,x:At,z:Xt,y:Ht});break}}return et.sort((J,At)=>J.i-At.i)[0]},ce={yangi(z=.2){Rt=z,lt.forEach(ut),bt=null;let $=Math.random()<.5?-1:1,et=$*ve(3,15),yt=ve(-14,-22);xt(rt[0],et,yt,Math.PI);let[J,At]=dt(et,yt),Ht=(It,ge)=>[rn(et+J*It-At*ge,-31,31),Math.max(-pe+5,yt+At*It+J*ge)],Xt=Ht(ve(10,14),$*ve(2.5,5.5)),Ft=Ht(ve(6,10),-$*ve(4.5,7));xt(rt[1],...Xt,Math.PI),xt(rt[2],...Ft,Math.PI),Math.random()<.6?xt(rt[3],...Ht(ve(15,19),-$*ve(.5,4)),Math.PI):ut(rt[3]);let Zt=(It,ge,ae)=>{let vn=dt(...ge),Ee=ve(-1,1)*1.2;xt(It,rn(ge[0]+vn[0]*ae+Ee,-32,32),Math.max(-pe+5,ge[1]+vn[1]*ae),0)};return Zt(st[0],[et,yt],ve(5,7.5)),Zt(st[1],Xt,ve(2.2,3.6)-z),Zt(st[2],Ft,ve(2.4,4)-z),z>.35?xt(st[3],ve(-6,6),-pe+ve(13,18),0):ut(st[3]),xt(O,rn(et*.12,-1.6,1.6),-pe+1.3,0),bt=h=rt[0],bt.g.updateMatrixWorld(),Tt=!1,vt.length=0,St=te(),D(et,yt,1.32,3),Pt=rt.filter(It=>It!=bt&&It.g.visible),gt(900)},mol(z,$,et){let yt=Math.hypot(z,$),J=rn((yt-10)/(et*.27),0,1);if(J<=0)return Nt.visible=!1,Bt=null,null;let At=new X;f.getWorldDirection(At),At.y=0,At.normalize();let Ht=-At.z,Xt=At.x,Ft=-z/yt,Zt=$/yt,It=Ht*Ft+At.x*Zt,ge=Xt*Ft+At.z*Zt;return Bt={x:It,z:ge,k:J},Nt.visible=!0,Nt.position.set(bt.p.x,.07,bt.p.y),Nt.rotation.y=Math.atan2(-It,-ge),qt.scale.set(1.15,1+J*3.2,1),qt.material.color.setHSL(.15-.13*J,1,.5),ie(bt,Math.atan2(It,ge),.35),J},bekor(){Nt.visible=!1,Bt=null},async yaqin(){Nt.visible=!1,Pt=[];let{x:z,z:$}=Bt;F.p.set(pt.x-z*1.35,.52,pt.z-$*1.35),F.q.set(pt.x+z*1.1,.24,pt.z+$*1.1),F.f=44,F.k=7,y.set(pt.x,0,pt.z),h=null,ne.position.set(pt.x,0,pt.z),ne.visible=!0,bt.p.x-=z*1.9-$*.9,bt.p.y-=$*1.9+z*.9,bt.g.visible=!1;let et={...pt};Pe=bt,bt=null,pt.x=et.x,pt.z=et.z,await gt(420)},nuqta(z){let $=t.getBoundingClientRect(),et=new X(pt.x,pt.y,pt.z).project(f),yt=(et.x+1)/2*$.width,J=(1-et.y)/2*$.height,At=new X(pt.x,pt.y+.13,pt.z).project(f),Ht=Math.abs((1-At.y)/2*$.height-J)*1.05;return{x:(z.clientX-$.left-yt)/Ht,y:(z.clientY-$.top-J)/Ht,X:yt+$.left,Y:J+$.top,R:Ht}},async otish(z=0,$=0,et){let yt=Pe;bt=null,yt.g.visible=!0,ne.visible=!1;let{x:J,z:At,k:Ht}=Bt;yt.h="tep",yt.ht=0,yt.qar=Math.atan2(J,At),yt.g.rotation.y=yt.qar,Ae(yt,pt.x-J*.5+At*.1,pt.z-At*.5-J*.1),D(pt.x,pt.z,1.05,5),await gt(190),et&&et();let Xt=9+Ht*20,Ft=rn($>0?.09+$*.52:.09+$*.09,0,.62)+(Ht>.72&&$>=-.2?.035:0),Zt=Math.cos(Ft)*Xt,It=tt({...pt},[J*Zt,Math.sin(Ft)*Xt,At*Zt],-rn(z,-1,1)*(.55+.45*Ht));bt=yt;let ge=zt(It,Rt);bt=null;let ae=null;if(It.gl&&(!ge||ge.i>=It.gl.i)){let me=It.gl.i/60,Qe=Math.hypot(It.gl.x-O.p.x,Math.max(0,It.gl.y-1.15)*1.15),hn=.72+(2.9+Rt*2.7)*Math.max(0,me-.42+Rt*.15);ae=Qe<=hn&&Math.random()<.93?{n:"ushladi",i:It.gl.i-3}:{n:"gol",i:It.gl.i+22}}else ge?ae={n:ge.p.dz?"ushladi":rt.includes(ge.p)?"pas":"olindi",i:ge.i,I:ge}:ae={n:It.tg?"tegdi":"out",i:Math.min(It.Y.length-1,(It.out||It.Y.length-1)+42)};Tt=!0,vt.length=0;let vn=It.gl&&!ge||It.gl&&ae.n!="pas"&&ae.n!="olindi";if(ae.I&&!ae.I.p.dz){let me=ae.I,Qe=Math.hypot(me.x-me.p.p.x,me.z-me.p.p.y);me.p.nish={x:me.x,z:me.z,v:rn(Qe/Math.max(.2,me.i/60-.12),1.5,7.6)}}for(let me of rt)me!=yt&&me.g.visible&&me!=ae.I?.p&&(me.nish={x:me.p.x*.9,z:Math.max(-pe+6,me.p.y-6),v:4.2});for(let me of st)if(me.g.visible&&me!=ae.I?.p){let Qe=It.Y[Math.min(It.Y.length-1,60)];me.nish={x:me.p.x+(Qe[0]-me.p.x)*.35,z:me.p.y+(Qe[2]-me.p.y)*.35,v:4}}let Ee=0,Xe=!1,Ye=!1;if(await new Promise(me=>{let Qe=hn=>{Ee=Math.min(ae.i,Ee+hn*60*m);let E=It.Y[Math.min(It.Y.length-1,Math.floor(Ee))],Z=It.Y[Math.min(It.Y.length-1,Math.ceil(Ee))],ft=Ee%1;pt.x=E[0]+(Z[0]-E[0])*ft,pt.y=E[1]+(Z[1]-E[1])*ft,pt.z=E[2]+(Z[2]-E[2])*ft;let ot=rn((pt.z+pe)/22,0,1);if(D(pt.x*.96,rn(pt.z,-pe+3,pe),vn?.82+.2*ot:1,3.6),y.set(pt.x,0,pt.z-3),(It.gl||ae.n=="ushladi")&&!Xe&&O.g.visible){let ht=ae.n=="ushladi"&&ae.I?ae.I.i:It.gl.i,Jt=ht-Math.min(ht-4,36);if(Ee>=Jt){Xe=!0;let se=ae.I?ae.I.x:It.gl.x,Yt=ae.I?ae.I.y:It.gl.y,$t=(ht-Ee)/60+.03;ae.n=="ushladi"?P(O,se,Yt,$t):P(O,O.p.x+rn(se-O.p.x,-2.5,2.5)*.82,Math.min(Yt,1.9),$t+.08)}}vn&&It.gl&&Ee>It.gl.i-26&&ae.n=="gol"&&(m=.45),ae.n=="gol"&&Ee>=It.gl.i+4&&!Ye&&(Ye=!0,U.x=It.gl.x,U.y=It.gl.y,U.t=0,j.value=1,at=.7),(Ee>=ae.i||!t.isConnected)&&(d.delete(Qe),me())};d.add(Qe)}),m=1,ae.n=="pas")bt=ae.I.p,bt.nish=null,Tt=!1;else if(ae.n=="olindi")bt=ae.I.p,Tt=!1,bt.nish={x:bt.p.x+ve(-2,2),z:bt.p.y+5,v:5};else if(ae.n=="ushladi"){Tt=!1;let me={...pt},Qe=O.sak;d.add(function hn(E){if(O.sak!=Qe||!O.g.visible||bt){d.delete(hn);return}pt.y=Math.max(.16,pt.y-E*1.6*(Qe&&Qe.t>Qe.ms?1:0)),pt.z+=E*.35*(pt.y>.17?1:0)})}if(ae.n=="gol"){Tt=!1,yt.h="quv",yt.nish={x:yt.p.x+(yt.p.x>0?6:-6),z:yt.p.y-4,v:4.6},rt.forEach(hn=>{hn!=yt&&hn.g.visible&&(hn.h="quv",hn.nish={x:yt.nish.x+ve(-1.5,1.5),z:yt.nish.z+ve(-1.5,1.5),v:5.4})}),st.forEach(hn=>{hn.nish=null,hn.h="haf"}),await gt(500);let me=yt.nish.x,Qe=yt.nish.z;F.p.set(me+3.2,2.3,Qe-6.5),F.q.set(me,1.25,Qe),F.k=2.6,y.set(me,0,Qe),await gt(2300)}else ae.n!="pas"&&(yt.nish=null,yt.h="haf",await gt(900));return{n:ae.n,masofa:Math.hypot(pt.x,pt.z+pe),kuch:Xt}},async davom(){let z=bt;h=z;let[$,et]=dt(z.p.x,z.p.y),yt=rn(z.p.x+$*2.4,-32,32),J=Math.max(-pe+7,z.p.y+et*2.4);z.nish={x:yt,z:J,v:4.4};let At=rt.filter(Ft=>Ft!=z&&Ft.g.visible);At.forEach((Ft,Zt)=>{let It=Zt%2?-1:1,[ge,ae]=dt(yt,J),vn=Math.min(ve(6,13),Math.max(2.5,Math.hypot(yt,J+pe)-7)),Ee=It*ve(3.5,6.8),Xe=rn(yt+ge*vn-ae*Ee,-30,30),Ye=Math.max(-pe+ve(4.5,8),J+ae*vn+ge*Ee);Ft.nish={x:Xe,z:Ye,v:6.2},Ft.keyin=[Xe,Ye]});let Ht=st.filter(Ft=>Ft.g.visible),Xt=[[yt+$*ve(3.6,5.4),J+et*ve(3.6,5.4)],...At.map(Ft=>{let Zt=dt(...Ft.keyin),It=ve(1.9,3.3)-Rt*.7;return[Ft.keyin[0]+Zt[0]*It,Math.max(-pe+3,Ft.keyin[1]+Zt[1]*It)]})];Ht.sort((Ft,Zt)=>Math.hypot(Ft.p.x-yt,Ft.p.y-J)-Math.hypot(Zt.p.x-yt,Zt.p.y-J)).forEach((Ft,Zt)=>{let It=Xt[Zt%Xt.length];Ft.nish={x:It[0]+(Zt>=Xt.length?ve(-3,3):0),z:It[1],v:5.8}}),O.nish={x:rn(yt*.16,-2.4,2.4),z:-pe+1.2+rn((J+pe)/22,0,1)*1.4,v:3},D(yt,J,1.3,2.6),await gt(1500),lt.forEach(Ft=>Ft.nish=null),h=z,ie(z,Math.atan2($,et),1),St=te(),Pt=rt.filter(Ft=>Ft!=z&&Ft.g.visible),D(z.p.x,z.p.y,1.3,4),await gt(350)},async qayta(){Gt(St),Pt=rt.filter(z=>z!=bt&&z.g.visible),await gt(700)},masofa:()=>bt?Math.hypot(bt.p.x,bt.p.y+pe):0,async himoya(z){Rt=z,lt.forEach(ut),Pt=[],h=null,Tt=!1;let $=ve(-7,7),et=-pe+ve(13.5,17),yt=st[0];xt(yt,$,et,Math.PI),xt(st[1],-$*1.6+ve(-3,3),et+ve(1,4),Math.PI),xt(rt[1],$+ve(1.5,2.5)*(Math.random()<.5?-1:1),et+ve(1,2.5),Math.PI),xt(rt[2],-$*1.4,et-2.5,0),xt(w,0,-pe+.7,0),bt=null,pt={x:$*.96,y:.13,z:et-1.7},yt.p.set($+.7,et+1.6),F.p.set(0,2.75,-pe-5.2),F.q.set($*.35,.9,-pe+9),F.f=50,F.k=5,y.set(0,0,-pe+7),N.opacity=.16,await gt(900)},nishon(z){let $=t.getBoundingClientRect(),et=new _s;et.setFromCamera(new Ut((z.clientX-$.left)/$.width*2-1,1-(z.clientY-$.top)/$.height*2),f);let yt=new X;return et.ray.intersectPlane(new Pn(new X(0,0,1),pe-.7),yt)?[rn(yt.x,-3.7,3.7),rn(yt.y,.15,2.4)]:null},async raqibTep(z,$){let et=st[0],yt=pt;et.nish={x:yt.x+.1,z:yt.z+.45,v:4.6},await gt(430),et.nish=null,et.h="tep",et.ht=0,et.qar=Math.PI,await gt(190),$&&$();let J=ce._.nx=(Math.random()<.5?-1:1)*ve(.4,3.25),At=ve(.25,2.1),Ht=1.12-Rt*.34,Xt={...yt},Ft=ve(-1,1)*1.5;Tt=!0,vt.length=0;let Zt=0,It=null,ge=0,ae=null;if(await new Promise(Ee=>{let Xe=Ye=>{Zt+=Ye/Ht;let me=Math.min(1,Zt);pt.x=Xt.x+(J-Xt.x)*me+Ft*Math.sin(me*Math.PI),pt.y=.13+(At-.13)*me+Math.sin(me*Math.PI)*.55,pt.z=Xt.z+(-pe+.7-Xt.z)*me,F.q.set(pt.x*.5,.9+pt.y*.15,-pe+7),It||(It=z(),It&&(ge=Zt,P(w,It[0],It[1],Math.max(.16,(1-Zt)*Ht*.95)))),(me>=1||!t.isConnected)&&(d.delete(Xe),Ee())};d.add(Xe)}),ae=(It?Math.hypot(It[0]-J,(It[1]-At)*.6):Math.abs(J-w.p.x)<.55&&At<1.9?0:9)<1.2-Rt*.3,ae){j.value=1;let Ee=Math.sign(J)||1,Xe=0;d.add(function Ye(me){Xe+=me,pt.x+=Ee*me*3.4,pt.z+=me*5,pt.y=Math.max(.13,pt.y+me*(1.8-Xe*7)),Xe>.9&&d.delete(Ye)}),et.h="haf",w.h="quv",await gt(1500)}else{U.x=J,U.y=At,U.t=0;let Ee=0;d.add(function Xe(Ye){Ee+=Ye,pt.z=Math.max(-pe-1.5,pt.z-Ye*11),pt.y=Math.max(.13,pt.y-Ye*Ee*4),Ee>.8&&d.delete(Xe)}),et.h="quv",st[1].h="quv",await gt(1700)}return Tt=!1,N.opacity=.5,ae},til(z,$){B=[z,$]},yop:l.yop,_yon(z,$,et){Bt={x:z,z:$,k:et},Nt.visible=!1,ie(bt,Math.atan2(z,$),1)},_:{A:rt,R:st,DU:O,ega:()=>bt,B:()=>pt}},Pe=null,Ae=(z,$,et)=>{z.p.set($,et),z.g.position.set($,0,et)};return ce}var Ih={},cd=i=>Ih[i]||(Ih[i]=fetch(i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).then(t=>{let e=new DataView(t).getUint32(0,!0);return{b:t,h:JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),o:4+e}}).catch(t=>{throw delete Ih[i],t})),Se=(i,t,e)=>Math.max(t,Math.min(e,i));async function ud(){let[i,t]=await Promise.all([cd("oyinchi.bin"),cd("harakat.bin")]),{b:e,h:n,o:s}=i,r={};for(let[_,b]of Object.entries(n.qism)){let R=new Int16Array(e.slice(s+b.p,s+b.p+b.n*6)),M=new Float32Array(R.length);for(let v=0;v<R.length;v++)M[v]=R[v]/16e3;let C=new Int8Array(e.slice(s+b.N,s+b.N+b.n*3));r[_]={P:M,N:C,S:new Uint8Array(e.slice(s+b.s,s+b.s+b.n*4)),W:new Uint8Array(e.slice(s+b.w,s+b.w+b.n*4)),R:new Uint8Array(e.slice(s+b.r,s+b.r+b.n)),X:new Uint16Array(e.slice(s+b.x,s+b.x+b.i*2))}}let a={},o=n.koz[0][1],l=(_,b=r[_].P,R=0)=>{let M=r[_],C=new Ie;return C.setAttribute("position",new be(b,3)),C.setIndex(new be(M.X,1)),R?C.computeVertexNormals():C.setAttribute("normal",new be(M.N,3,!0)),C.setAttribute("skinIndex",new be(M.S,4)),C.setAttribute("skinWeight",new be(M.W,4,!0)),C},c=(_,b)=>{let R=_.toNonIndexed(),M=R.attributes.position.array,C=new Float32Array(M.length/3*2);for(let v=0,u=0;v<M.length;v+=3,u+=2){let T=b(M[v],M[v+1],M[v+2],v/3);C[u]=T[0],C[u+1]=T[1]}for(let v=0;v<C.length;v+=6){let u=Math.max(C[v],C[v+2],C[v+4]);for(let T=0;T<6;T+=2)u-C[v+T]>.5&&(C[v+T]+=1)}return R.setAttribute("uv",new be(C,2)),R};a.tana=l("tana"),a.koylak=c(l("koylak"),(_,b,R)=>[.5+Math.atan2(_,R-.01)/(2*Math.PI),(b-.96)/.66]);let f=r.bosh.P,p=r.bosh.X,d=(_,b,R)=>[.5+Math.atan2(_,R-n.hz+.012)/(2*Math.PI),Se((b-o+.24)/.42,.001,.999)],g=(_,b)=>{let R=r[_].P;if(!b)return R;let M=n.yuz[b-1][_],C=new Int16Array(e.slice(s+M,s+M+R.length*2)),v=R.slice();for(let u=0;u<v.length;u++)v[u]+=C[u]/16e4;return v};a.bosh=[],a.soch=[];for(let _=0;_<=n.yuz.length;_++){let b=c(l("bosh",g("bosh",_),1),(R,M,C,v)=>{let u=p[v]*3;return d(f[u],f[u+1],f[u+2])});a.bosh.push(b),a.soch.push([[.009,.012],[.007,.034],[.026,.034],[.0028,.0028]].map(([R,M])=>{let C=g("soch",_).slice(),v=l("soch",C,1).attributes.normal.array,u=r.soch.P;for(let T=0;T<C.length;T+=3){let L=u[T+1]-o,A=u[T+2]-n.hz,N=Se((L-.03)/.075,0,1),G=R+(M-R)*N;C[T]+=v[T]*G,C[T+1]+=v[T+1]*G+(M>.03&&R<.01?.006*N:0),C[T+2]+=v[T+2]*G+(M>.03&&R<.01?.01*N*(A>0?1:0):0)}return l("soch",C,1)}))}let y={},S=t.b,x=n.suyak.length;for(let[_,b]of Object.entries(t.h)){let R=t.o+b.o_;y[_]={...b,q:new Int16Array(S.slice(R,R+b.k*x*8)),y:new Int16Array(S.slice(R+b.k*x*8,R+b.k*x*8+b.k*2))}}return{h:n,Q:r,G:a,C:y,nb:x}}var ba=new Vn,xr=new Vn,ql=new Un,C_=["#d9a27e","#e0ac88","#c48d68","#b98460","#8d5c40","#6e4430"],hd=["#1a110c","#2e1c11","#0d0b0a","#5a3c20","#3a2416","#8a6a3c"],Ta=class i{constructor(t,{shirt:e,short:n,paypoq:s,butsi:r="#f5f5f5",yeng:a=null,yuz:o=0,tx:l=null,soch:c=0,srang:f=0,dz:p=!1,boy:d=1}){let g=this.g=new en,{h:y,G:S,Q:x}=t;this.D=t;let _=this.b=y.suyak.map(([U])=>{let q=new _i;return q.name=U,q});this.i={},y.suyak.forEach(([U,q,K],Q)=>{this.i[U]=Q;let j=q<0?[0,0,0]:y.suyak[q][2];_[Q].position.set(K[0]-j[0],K[1]-j[1],K[2]-j[2]),(q<0?g:_[q]).add(_[Q])}),g.updateMatrixWorld(!0);let b=new Li(_);this.y0=_[0].position.y;let R=C_[o],M=[R,hd[f],n,s,r,"#fff",a||R].map(U=>new ee(U)),C=x.tana.R,v=x.tana.P,u=new Float32Array(C.length*3),T=new ee("#f4f4f4");for(let U=0;U<C.length;U++){let q=p&&C[U]==0&&Math.abs(v[U*3])>.5?T:M[C[U]];u.set([q.r,q.g,q.b],U*3)}let L=new Ie;for(let U in S.tana.attributes)L.setAttribute(U,S.tana.attributes[U]);L.setIndex(S.tana.index),L.setAttribute("color",new be(u,3));let A=(U,q,K=!0)=>{let Q=new Pi(U,q);return Q.castShadow=K,Q.receiveShadow=!0,Q.frustumCulled=!1,g.add(Q),Q.bind(b,new ye),Q};A(L,new Ne({vertexColors:!0,roughness:.68,side:ke})),A(S.koylak,e),A(S.bosh[o%S.bosh.length],new Ne({map:l,roughness:.55})),c<4&&A(S.soch[o%S.bosh.length][c],new Ne({color:hd[f],roughness:.85}));let N=new de(P_(t),I_);_[this.i.head].add(N),g.scale.setScalar(d);let G=t.nb*4+1;this.p=new Float32Array(G),this.a=new Float32Array(G),this.c=new Float32Array(G),this.faza=Math.random(),this.t=Math.random()*9,this.kl=null,this.eg=0,this.qoy(this.namuna("tur",0,this.p),1)}namuna(t,e,n){let s=this.D.C[t],r=this.D.nb,a=s.hal?(e%1+1)%1*s.k:Se(e,0,1)*(s.k-1),o=Math.floor(a)%s.k,l=s.hal?(o+1)%s.k:Math.min(s.k-1,o+1),c=a-Math.floor(a);for(let f=0;f<r;f++){let p=(o*r+f)*4,d=(l*r+f)*4,g=s.q,S=g[p]*g[d]+g[p+1]*g[d+1]+g[p+2]*g[d+2]+g[p+3]*g[d+3]<0?-1:1,x=0;for(let _=0;_<4;_++){let b=(g[p+_]*(1-c)+g[d+_]*S*c)/32767;n[f*4+_]=b,x+=b*b}x=1/Math.sqrt(x);for(let _=0;_<4;_++)n[f*4+_]*=x}return n[r*4]=(s.y[o]*(1-c)+s.y[l]*c)/1e4,n}static ar(t,e,n,s){let r=t.length-1;for(let a=0;a<r;a+=4){let l=t[a]*e[a]+t[a+1]*e[a+1]+t[a+2]*e[a+2]+t[a+3]*e[a+3]<0?-1:1,c=0;for(let f=0;f<4;f++){let p=t[a+f]*(1-n)+e[a+f]*l*n;s[a+f]=p,c+=p*p}c=1/Math.sqrt(c);for(let f=0;f<4;f++)s[a+f]*=c}return s[r]=t[r]*(1-n)+e[r]*n,s}qoy(t){let e=this.D.nb;for(let n=0;n<e;n++)this.b[n].quaternion.set(t[n*4],t[n*4+1],t[n*4+2],t[n*4+3]);this.b[0].position.y=t[e*4]}euler(t,e){for(let n in this.i){let s=t[n]||[0,0,0];ba.setFromEuler(ql.set(s[0],s[1],s[2],"XYZ")),e.set([ba.x,ba.y,ba.z,ba.w],this.i[n]*4)}return e[this.D.nb*4]=this.y0+(t.y||0),e}yurish(t,e,n){let s=this.D.C,r=[["tur",0],["yur",1.45],["jog",3.4],["yug",5.6]];this.t+=e;let a=t<.12||t<1.45?0:t<3.4?1:2,[o,l]=r[a],[c,f]=r[a+1],p=Se((t-l)/(f-l),0,1),d=this.a,g=this.c,y=s.yur.m*(a==0?1:0)+(a==1?s.yur.m*(1-p)+s.jog.m*p:0)+(a==2?s.jog.m*(1-p)+3.45*p:0);return this.faza+=e*(Math.max(t,.5)/y)*(t>5.6,1),this.namuna(o,o=="tur"?this.t*.12%1<.5?this.t*.12%1*2:2-this.t*.12%1*2:this.faza,d),this.namuna(c,this.faza,g),i.ar(d,g,a==0?Se(t/1.1,0,1):p,n)}boshla(t,{ol:e=.22,tez:n=1,ich:s=.12,chiq:r=.22}={}){let a=this.D.C[t];this.kl={k:t,t:a.c-e*n,c:a.c,sek:a.sek,tez:n,ich:s,chiq:r,u:0}}yangila(t,e,n,s){let r=this.o||(this.o=new Float32Array(this.p.length)),a=this.x||(this.x=new Float32Array(this.p.length));if(this.yurish(t,e,r),s)if(this.euler(s.P,a),s.B){let f=s.k;for(let p of s.B){let d=this.i[p]*4,g=0;for(let x=0;x<4;x++)g+=r[d+x]*a[d+x];let y=g<0?-1:1,S=0;for(let x=0;x<4;x++)r[d+x]=r[d+x]*(1-f)+a[d+x]*y*f,S+=r[d+x]**2;S=1/Math.sqrt(S);for(let x=0;x<4;x++)r[d+x]*=S}}else i.ar(r,a,s.k,r);let o=this.kl;if(o){o.t+=e*o.tez,o.u+=e;let f=(o.sek-o.t)/o.tez,p=Math.min(Se(o.u/o.ich,0,1),Se(f/o.chiq,0,1));f<=0?this.kl=null:i.ar(r,this.namuna(o.k,o.t/o.sek,a),p,r)}i.ar(this.p,r,Se(e*(o?26:17),0,1),this.p),this.qoy(this.p);let l=this.b,c=this.i;return xr.setFromEuler(ql.set(Se((t-3.5)*.035,0,.14),0,Se(this.eg,-.3,.3))),l[0].quaternion.premultiply(xr),xr.setFromEuler(ql.set(-.2*(1-Se((t-.5)/2,0,1))-.03,0,0)),l[c.neck].quaternion.multiply(xr),xr.setFromEuler(ql.set(-.17*(1-Se((t-.5)/2,0,1)),Se(this.qar_||0,-.9,.9),0)),l[c.head].quaternion.multiply(xr),this}},Ph=null,I_=new Ne({vertexColors:!0,roughness:.3}),P_=i=>{if(Ph)return Ph;let t=i.h.suyak.find(o=>o[0]=="head")[2],e=[],n=[],s=[],r=(o,l)=>{let c=e.length/3,f=new ee(l);e.push(...o.attributes.position.array);for(let p=0;p<o.attributes.position.count;p++)n.push(f.r,f.g,f.b);s.push(...[...o.index.array].map(p=>p+c))};for(let o of i.h.koz){let l=Math.sign(o[0]),c=new an(.0121,12,8);c.translate(o[0]-t[0],o[1]-t[1],o[2]-t[2]),r(c,"#efe8e2");let f=new Hn(.0062,14);f.translate(o[0]-t[0]-l*5e-4,o[1]-t[1],o[2]-t[2]+.0125),r(f,"#2a160c")}let a=new Ie;return a.setAttribute("position",new xe(e,3)),a.setAttribute("color",new xe(n,3)),a.setIndex(s),a.computeVertexNormals(),Ph=a};var _r=34,on=52.5,Gi=3.66,yr=2.44,Be=(i,t)=>i+Math.random()*(t-i),Te=Math.hypot,fd=i=>i*i*(3-2*i),Lh=[[.02,0],[.2,-.76],[.14,-.27],[.14,.27],[.2,.76],[.37,-.4],[.31,.02],[.37,.42],[.56,-.74],[.62,.03],[.56,.74]],L_=[[0,1,0],[1,0,1],[2,2,2],[3,3,0],[0,1,3],[5,3,2],[4,2,2],[2,0,4],[1,1,5],[3,0,0],[0,2,1]],D_=()=>({y:-.66,root:[-.95,0,.1],spine:[.35,0,0],chest:[.2,0,0],neck:[.3,0,0],ulegR:[-.75,0,0],llegR:[.12,0,0],footR:[-.2,0,0],ulegL:[-.55,0,.35],llegL:[1.75,0,0],uarmL:[.7,0,.2],uarmR:[.8,0,-.3],larmL:[-.3,0,0],larmR:[-.3,0,0]}),N_=i=>({chest:[-.18,0,0],uarmL:[-.15,0,.62+Math.sin(i*9)*.1],uarmR:[-.15,0,-.62-Math.sin(i*9)*.1],larmL:[-.1,0,.25],larmR:[-.1,0,-.25],head:[-.25,0,0]}),U_=["chest","uarmL","uarmR","larmL","larmR","head"],F_=()=>({spine:[.22,0,0],chest:[.14,0,0],head:[.42,0,0]});async function dd(i,t,{biz:e,ular:n,kuch:s=.2,ism:r=[],hodisa:a=()=>{},davom:o=150}={}){let[l,c]=await Promise.all([Wl(i,t,{faqat:1,biz:e}),ud()]),{s:f,c:p,F:d,tor:g,uQ:y,fok:S,top:x,torm:_}=l,b=new Fi,R=await Promise.all([0,1,2,3,4,5].map(h=>b.loadAsync(`yuz${h}.jpg`)));R.forEach(h=>{h.colorSpace=$e,h.wrapS=xn,h.anisotropy=4});let M=[],C=["#e8ff3a","#ff5a1f","#1b1b1b","#27c4ff","#f5f5f5","#ff3a7a"];for(let h of[0,1])for(let m=0;m<11;m++){let I=h?n:e,V=m==0,k=V?h?{asos:"#1fb35f",ikki:"#06210f",short:"#0d2b17",paypoq:"#1fb35f"}:{asos:"#f3a712",ikki:"#2b1a00",short:"#20180a",paypoq:"#f3a712"}:I,P=L_[(m*(h?3:1)+h*4)%11],W=[1,3,4,5,2,8,6,10,11,9,7][m],F=new Ta(c,{shirt:new Ne({map:Ch(k.asos,k.ikki,W,h?"":(r[m]||"").toUpperCase()),roughness:.8,side:ke}),short:k.short,paypoq:k.paypoq,yeng:V?k.asos:null,butsi:C[(m*5+h*2)%6],yuz:P[0],tx:R[P[0]],soch:P[1],srang:P[2],dz:V,boy:.97+(m*7+h*3)%6*.012});f.add(F.g),M.push({m:F,tm:h,i:m,n:W,ism:h?"":r[m]||"",dz:V,x:0,z:0,vx:0,vz:0,q:0,nq:0,tx:0,tz:0,ts:0,st:0,kut:0,tk:0,sak:null,sir:0,hol:"",ch:1})}let v={x:0,y:.13,z:0,vx:0,vy:0,vz:0,sp:0},u={a:0,b:0,vaqt:0,ega:null,oxir:null,kim:null,pas:null,toxta:0,holat:"kut",joy:null,sut:null},T=h=>h?1:-1,L=h=>T(h)*on,A={p:new X(44,20,0),q:new X(0,0,0),f:27},N={p:new X(44,20,0),q:new X,f:27,k:3.2},G=[0,0],U=0,q={x:0,y:0,tez:!1,sut:0},K=new de(new ms(.26,.42,4),new fn({color:"#ffe11a"}));K.rotation.x=Math.PI,f.add(K);let Q=new de(new Ji(.55,.68,32),new fn({color:"#ffe11a",transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));Q.rotation.x=-Math.PI/2,Q.position.y=.025,f.add(Q);let j=Q.clone();j.material=Q.material.clone(),j.material.color.set("#38d6ff"),f.add(j);let H=(h,m)=>{let I=Te(h.vx,h.vz);if(h.y>.135||h.vy>.2){let V=h.sp*7.2*Math.min(1,I/21);I>1&&(h.vx+=-h.vz/I*V*m,h.vz+=h.vx/I*V*m);let k=.0125*Te(h.vx,h.vy,h.vz);h.vx-=h.vx*k*m,h.vz-=h.vz*k*m,h.vy-=(9.81+h.vy*k)*m}else{h.vy=0;let V=Math.max(0,1-3.4*m/Math.max(I,.01));h.vx*=V,h.vz*=V}h.x+=h.vx*m,h.y+=h.vy*m,h.z+=h.vz*m,h.y<.13&&(h.y=.13,h.vy<-1.1?(h.vy*=-.52,h.vx*=.84,h.vz*=.84):h.vy=0)},Y=(h,m=.1)=>{let I={...v},V=[],k=Math.round(m*60);for(let P=0;P<h;P++){for(let W=0;W<k;W++)H(I,1/60);V.push([I.x,I.y,I.z])}return V},nt=(h,m,I)=>{for(let k=0;k<m.length;k++){let[P,W,F]=m[k];if(W<1.5&&Te(P-h.x,F-h.z)<I*(k+1)*.1+.6)return[P,F,k]}let V=m[m.length-1];return[V[0],V[2],99]},Mt=(h,m,{klip:I="z2",ol:V=.2,tez:k=1.1}={})=>{h.tep||(h.tep={t:V/1,o:m},h.m.boshla(I,{ol:V*1,tez:k,ich:.09,chiq:.2}),m.q!=null&&(h.nq=m.q))},mt=(h,m)=>Te(h.x-m.x,h.z-m.z),Wt=h=>{let m=99;for(let I of M)I.tm!=h.tm&&!I.dz&&(m=Math.min(m,mt(h,I)));return m},ct=(h,m,I)=>{let V=9,k=Te(m-h.x,I-h.z)||1;for(let P of M)if(P.tm!=h.tm){let W=((P.x-h.x)*(m-h.x)+(P.z-h.z)*(I-h.z))/k/k;W>.05&&W<1.02&&(V=Math.min(V,Te(h.x+(m-h.x)*W-P.x,h.z+(I-h.z)*W-P.z)/(1+W*.25)))}return V},Ct=(h,m,{baland:I=!1,aniq:V=1}={})=>{let k=mt(h,m),P=I?.9+k*.035:.25+k/15,W=m.x+m.vx*P*.85,F=m.z+m.vz*P*.85;I&&(F+=T(h.tm)*3.2),W=Se(W+Be(-1,1)*(1-V)*k*.13,-_r+1,_r-1),F=Se(F+Be(-1,1)*(1-V)*k*.13,-on+1.5,on-1.5);let B=W-h.x,at=F-h.z,dt=Te(B,at)||1,D,tt=0;if(I){let Tt=dt*1.16;D=Math.sqrt(Tt*9.81/Math.sin(2*.62)),tt=D*Math.sin(.62),D*=Math.cos(.62)}else D=Se(Math.sqrt(2*3.4*dt+30),8,23);Mt(h,{vx:B/dt*D,vz:at/dt*D,vy:tt,sp:0,q:Math.atan2(B,at),r:m},{klip:I?"z4":dt<14?"z2":"z3",ol:.17,tez:1.25})},Lt=(h,m,I,V=0)=>{let k=L(h.tm),P=Te(h.x,k-h.z),W=Se(I,-1,1)*3.25+Be(-1,1)*(V+P*.018),F=.3+m*2.25+Be(-.35,.35)*(1+V)+(m>.9?Be(0,1.3):0),B=17+m*12,at=W-h.x,dt=k-h.z,D=Te(at,dt),tt=D/B*1.06;Mt(h,{vx:at/D*B,vz:dt/D*B,vy:(Math.max(.15,F)-.13)/tt+4.9*tt*.96,sp:Be(-.12,.12),q:Math.atan2(at,dt),sut:1},{klip:Math.random()<.5?"z5":"z1",ol:.24,tez:1.12})},kt=h=>{u.ega=h,u.pas=null,u.sut=null,u.oxir=h,v.vx=v.vy=v.vz=0,h.ch=1,h.ol=u.vaqt,h.tm==0&&(u.kim=h)},Et=(h,m,I,V)=>{h.x=m,h.z=I,h.vx=h.vz=0,h.q=h.nq=V,h.sak=null,h.sir=0,h.kut=0,h.tep=null,h.hol="",h.m.kl=null,h.m.g.rotation.set(0,V,0)},Ot=(h,m=0)=>{let[I,V]=Lh[h.i],k=T(h.tm);return[-k*V*30,k*(I*105-52.5)]},ne=h=>{u.ega=null,u.pas=u.sut=null;for(let V of M){let[k,P]=Ot(V),W=T(V.tm);P=W*(-52.5+Lh[V.i][0]*76),V.dz||(P=W>0?Math.min(P,-.8):Math.max(P,.8)),Et(V,k,P,W>0?0:Math.PI),V.tx=k,V.tz=P}let m=M[h*11+9],I=M[h*11+7];Et(m,.35,-T(h)*.5,T(h)>0?0:Math.PI),Et(I,4,-T(h)*2.4,T(h)>0?0:Math.PI);for(let V of M)V.tm!=h&&Te(V.x,V.z)<9.3&&(V.z=-T(V.tm)*9.6);Object.assign(v,{x:0,y:.13,z:0,vx:0,vy:0,vz:0,sp:0}),kt(m),u.toxta=.9,u.holat="oyin",u.kim=h==0?m:M[9]},Vt=(h,m,I,V)=>{u.holat="tik",u.ega=null,a("out",{tur:V,t:h}),setTimeout(()=>{if(!t.isConnected)return;let k;V=="darvoza"?k=M[h*11]:k=M.filter(W=>W.tm==h&&!W.dz).sort((W,F)=>Te(W.x-m,W.z-I)-Te(F.x-m,F.z-I))[0],Et(k,m,I,Math.atan2(-m,(V=="burchak"?L(h):0)*.6-I));for(let P of M)if(P!=k&&P.tm!=h&&Te(P.x-m,P.z-I)<8&&!P.dz){let W=Te(P.x-m,P.z-I)||1;P.x+=(P.x-m)/W*(8-W)-Math.sign(m),P.x=Se(P.x,-33,33)}if(V=="burchak"){let P=0;for(let W of M)W!=k&&!W.dz&&(W.tm==h&&W.i>4?Et(W,Be(-9,9),L(h)-T(h)*Be(5,14),0):W.tm!=h&&W.i<8&&Et(W,Be(-8,8),L(h)-T(h)*Be(3,11),0))}Object.assign(v,{x:m,y:.13,z:I,vx:0,vy:0,vz:0,sp:0}),kt(k),k.erkin=V,u.toxta=.55,u.holat="oyin"},650)},Qt=h=>{if(u.holat!="oyin")return;u.holat="gol",u[h?"b":"a"]++,g.x=v.x,g.y=v.y,y.value=1,U=.8,h==0&&(g.t=0);let m=u.oxir&&u.oxir.tm==h?u.oxir:M[h*11+9];u.ega=null;for(let I of M)I.hol=I.tm==h?"quv":"haf",I.kut=0;m.gol=(m.gol||0)+1,m.tx=m.x+(m.x>0?9:-9),m.tz=Se(m.z-T(h)*3,-50,50);for(let I of M)I.tm==h&&I!=m&&!I.dz&&mt(I,m)<34?(I.tx=m.tx+Be(-1.6,1.6),I.tz=m.tz+Be(-1.6,1.6)):I!=m&&(I.tx=I.x,I.tz=I.z);{let I=m.tx-m.x,V=m.tz-m.z,k=Te(I,V)||1;u.qy=[I/k,V/k]}u.qah=m,a("gol",{t:h,p:m,a:u.a,b:u.b})},le=[],vt=130,Dt=0,wt=c.nb*4+1,qt=wt+8,Nt=()=>{let h=le.length<vt?new Float32Array(22*qt+3):le.shift();M.forEach((m,I)=>{let V=I*qt;h.set(m.m.p,V);let k=m.m.g;h.set([k.position.x,k.position.y,k.position.z,k.quaternion.x,k.quaternion.y,k.quaternion.z,k.quaternion.w,m.m.b[0].quaternion.x],V+wt)}),h.set([v.x,v.y,v.z],22*qt),le.push(h)},Kt=null,it=()=>{let h=Te(q.x,q.y);if(h<.12)return null;let m=Math.min(1,h);return[-0+q.y/h*m,-q.x/h*m,m]},rt=(h,m,I,V,k)=>{let P=m-h.x,W=I-h.z,F=Te(P,W);if(F<.25){h.wx=h.wz=0;return}let B=Math.min(V,F*2.4);h.wx=P/F*B,h.wz=W/F*B},st=0,O=(h,m,I)=>{let V=h.tm,k=T(V),P=V?.93+s*.1:.985,W=7.1*P,F=u.ega;if(h.dz){if(h.sak)return;if(F==h){if(h.ush=(h.ush||0)+I,h.wx=h.wz=0,h.nq=k>0?0:Math.PI,h.ush>1.15&&!h.tep){h.ush=0;let Ae=M.filter(z=>z.tm==V&&!z.dz&&z.i<8).map(z=>[z,ct(h,z.x,z.z)-mt(h,z)*.03]).sort((z,$)=>$[1]-z[1])[0][0];Ct(h,Ae,{baland:mt(h,Ae)>26,aniq:.96}),V==0&&(u.kim=Ae)}return}h.ush=0;let Rt=-k*on,gt=v.z*-k,te=Se((on-Math.abs(v.z-Rt*0- -0))/40,0,1),Gt=Te(v.x,v.z-Rt),zt=Se((40-Gt)/40,0,1),ce=.8+Se(Gt/9-1,0,1)*Se(2.8-zt*1.2,1,4.4),Pe=Math.atan2(v.x,Math.abs(v.z-Rt)+1.5);if(!F&&!u.sut&&Gt<15&&Te(v.vx,v.vz)<11){let Ae=nt(h,m,5.6),z=Math.min(...M.filter($=>$.tm!=V).map($=>nt($,m,7)[2]));if(Ae[2]<=z+1&&Te(Ae[0],Ae[1]-Rt)<16){rt(h,Ae[0],Ae[1],6.2,I);return}}rt(h,Se(Math.sin(Pe)*ce*1.1,-3.2,3.2),Rt+k*(Math.cos(Pe)*ce),4.6,I),h.nq=Math.atan2(v.x-h.x,v.z-h.z);return}if(F==h){if(h.tep){h.wx*=.9,h.wz*=.9;return}let Rt=L(V),gt=Te(h.x,Rt-h.z),te=Wt(h);if(h.qr=(h.qr||0)-I,h.erkin){if(h.wx=h.wz=0,h.er=(h.er||0)+I,h.er>.8){h.er=0;let Ae=h.erkin=="burchak";h.erkin=null;let z=M.filter($=>$.tm==V&&$!=h&&!$.dz&&mt(h,$)<(Ae?45:24)).sort(($,et)=>Ae?Te($.x,$.z-Rt)-Te(et.x,et.z-Rt):ct(h,et.x,et.z)-ct(h,$.x,$.z))[0];z&&Ct(h,z,{baland:Ae,aniq:.93})}return}if(h.qr<0){h.qr=Be(.22,.45);let Ae=Math.abs(Math.atan2(h.x,Math.abs(Rt-h.z)));if(gt<(V?26:24)&&Ae<1.05&&Math.random()<(gt<14?.8:.26+s*.3)*(te<1.1?.6:1)){Lt(h,Se(Be(.25,.75),0,1),(M[(1-V)*11].x>0?-1:1)*Be(.35,1)*1,.9-s*.7);return}let z=M.filter($=>$.tm==V&&$!=h&&!$.dz&&mt(h,$)<34&&mt(h,$)>5).map($=>{let et=ct(h,$.x,$.z),yt=($.z-h.z)*k;return[$,Math.min(et,4)*1.1+Se(yt*(V?.13:.09),-1.4,2.8)+Math.min(Wt($),6)*.22-mt(h,$)*.035,et]}).sort(($,et)=>et[1]-$[1])[0];if(z&&(te<2.3||z[1]>5&&Math.random()<.35)&&z[2]>1.3){Ct(h,z[0],{baland:z[2]<2&&mt(h,z[0])>18,aniq:.86+s*.12});return}}let Gt=(0-h.x)*(gt<26?.045:.012),zt=k;for(let Ae of M)if(Ae.tm!=V){let z=mt(h,Ae);if(z<6){let $=(6-z)/6;Gt+=(h.x-Ae.x)/z*$*1.15,zt+=(h.z-Ae.z)/z*$*.45}}Math.abs(h.x)>30&&(Gt-=Math.sign(h.x)*.8);let ce=Te(Gt,zt)||1,Pe=W*(te<3.5?.9:.84);h.wx=Gt/ce*Pe,h.wz=zt/ce*Pe;return}if(!F){if(u.pas==h){let gt=nt(h,m,W);if(rt(h,gt[0],gt[1],W*1.02,I),Te(gt[0]-h.x,gt[1]-h.z)>.3)return}let Rt=h.navb;if(Rt!=null&&Rt<2){let gt=nt(h,m,W);rt(h,gt[0],gt[1],W*(Rt?.9:1),I);return}}let B=(F||u.oxir||{}).tm==V,at=(v.z*k+52.5)/105,[dt,D]=Lh[h.i],tt=dt*.6+at*.5+(B?.05:-.055),St=D*(B?1:.8)+-k*v.x/30*.24;B&&h.i>7&&(tt+=.05+.035*Math.sin(st*.6+h.i*2),at>.62&&(tt=Math.max(tt,.8+(h.i==9?.06:0)))),B&&h.i>4&&h.i<8&&at>.6&&(tt+=.05);let Tt=-k*St*30,Pt=k*(Se(tt,.05,.95)*105-52.5);if(!B&&F){let Rt=h.navb??9;if(Rt==0&&!(V==0&&!q.avto&&u.kim&&mt(u.kim,F)<mt(h,F)+3)){let Gt=Se(mt(h,F)*.12,0,.9);rt(h,F.x+F.vx*Gt,F.z+F.vz*Gt-k*.5,W*1.01,I),w(h,I,V?.16+s*.32:.13);return}if(Rt==1){let Gt=-k*on,zt=-F.x,ce=Gt-F.z,Pe=Te(zt,ce)||1;rt(h,F.x+zt/Pe*4.2,F.z+ce/Pe*4.2,W,I);return}let gt=null,te=13;for(let Gt of M)if(Gt.tm!=V&&!Gt.dz&&Gt!=F){let zt=Te(Gt.x-Tt,Gt.z-Pt);zt<te&&(te=zt,gt=Gt)}gt&&(Tt=Tt*(1-.5)+gt.x*.93*.5,Pt=Pt*(1-.5)+(gt.z-k*1.9)*.5)}let Bt=Te(Tt-h.x,Pt-h.z);rt(h,Tt,Pt,Bt>11?W*.93:Bt>4.5?5:Bt>1.4?3.1:1.5,I)},w=(h,m,I)=>{let V=u.ega;!V||V.tm==h.tm||h.kut>0||u.toxta>0||V.dz||(h.tk-=m,mt(h,V)<1.45&&h.tk<=0&&(h.tk=Be(.5,.85),Math.random()<I&&lt(h,V)))},lt=(h,m)=>{u.ega=null,u.pas=null,u.oxir=h,m.kut=.55;let I=Math.atan2(m.x-h.x,m.z-h.z)+Be(-1,1);v.vx=Math.sin(I)*Be(2.5,5),v.vz=Math.cos(I)*Be(2.5,5),v.vy=.4,m.ch=0,h.imt=u.vaqt},xt=()=>{let h=u.sut;if(!h||h.kor)return;h.kor=1;let m=h.p.tm,I=L(m),V=M[(1-m)*11],k={...v},P=0,W=k.z;for(;P<150;P++){W=k.z;let D=k.x,tt=k.y;if(H(k,1/60),(W-I)*(k.z-I)<=0){let St=(I-W)/(k.z-W||1);h.gx=D+(k.x-D)*St,h.gy=tt+(k.y-tt)*St,h.ti=P/60;break}}if(h.ti==null||Math.abs(h.gx)>Gi+1.6||h.gy>yr+1)return;let F=m?.45-s*.3:s,B=Te(h.gx-V.x,Math.max(0,h.gy-1.15)*1.1),at=.8+(3+F*2.5)*Math.max(0,h.ti-.34+F*.12);h.ush=B<=at&&Math.random()<(m?.95-s*.2:.93)&&Math.abs(h.gx)<Gi+.2&&h.gy<yr;let dt=Math.max(0,h.ti-.52);setTimeout(()=>{if(u.sut!=h||!t.isConnected||u.holat!="oyin")return;let D=h.ush?h.gx:V.x+Se(h.gx-V.x,-2.4,2.4)*.8,tt=D-V.x,St=Math.abs(tt)>.75?Math.sign(tt):0,Tt=St?Math.max(Math.abs(tt)-1.56,.05):Math.abs(tt);V.sak={t:0,ms:Math.max(.28,h.ti-dt),yon:St,ol:T(1-m)>0?1:-1,x0:V.x,z0:V.z,x:V.x+Math.sign(tt)*Tt,y:Math.min(h.gy,1.95),ush:h.ush}},dt*1e3)},ut=(h,m)=>{let I=h.sak;I.t+=m;let V=Se(I.t/I.ms,0,1),k=fd(Se((V-.05)/.9,0,1)),P=1-(1-k)**1.6,W=I.yon?Ke.sakra(I.yon*I.ol,k):I.y>1.1?Ke.yuqori(k):Ke.tayyor(0,0);h.m.yangila(0,m,0,{P:W,k:1});let F=0,B=0;if(I.yon){let dt=Se(I.y-.12,.12,1.95),D=1.42-Math.max(0,dt-.9)*.45;if(B=-I.yon*I.ol*D*P,F=dt*Math.sin(Math.min(1,k)*Math.PI*.5)*P,V>=1){let tt=Se((I.t-I.ms)/.36,0,1);F+=(.13-F)*tt*tt}}let at=Se((I.t-I.ms-1)/.7,0,1);at>0&&(B*=1-fd(at),F*=1-at),h.x=I.x0+(I.x-I.x0)*k,h.m.g.position.set(h.x,F,h.z),h.m.g.rotation.set(0,I.ol>0?0:Math.PI,B),h.q=h.nq=I.ol>0?0:Math.PI,I.t>I.ms+1.75&&(h.sak=null)},_t=h=>{st+=h,u.toxta=Math.max(0,u.toxta-h);let m=u.holat=="oyin";m&&!u.toxta&&(u.vaqt+=h);let I=Y(26);for(let P of[0,1]){let W=M.filter(F=>F.tm==P&&!F.dz&&F.kut<=0);if(u.ega){let F=u.ega;W.sort((B,at)=>mt(B,F)+(B.z-F.z)*-T(P)*-.25-mt(at,F)-(at.z-F.z)*-T(P)*-.25)}else{for(let F of W){let B=nt(F,I,7.1);F.kv=B[2]+Te(B[0]-F.x,B[1]-F.z)*.02}W.sort((F,B)=>F.kv-B.kv)}M.forEach(F=>F.tm==P&&(F.navb=99)),W.forEach((F,B)=>F.navb=B)}if(m){if(u.ega&&u.ega.tm==0&&!u.ega.dz)u.kim=u.ega;else if(u.pas&&u.pas.tm==0)u.kim=u.pas;else if(!u.ega||u.ega.tm==1){u.al=(u.al||0)-h;let P=M.find(F=>F.tm==0&&F.navb==0),W=u.ega||v;P&&u.al<0&&u.kim!=P&&(u.kim.dz||u.kim.kut>0||mt(u.kim,W)>mt(P,W)+2.2)&&(u.kim=P,u.al=.5)}}let V=it();for(let P of M){if(P.kut=Math.max(0,P.kut-h),P.wx=P.wx||0,P.wz=P.wz||0,P.sak){ut(P,h);continue}if(u.holat=="gol")P==u.qah||P.hol=="quv"?rt(P,P.tx,P.tz,P==u.qah?6:6.6,h):P.wx=P.wz=0;else if(u.holat=="tik"||u.holat=="tugadi")P.wx*=.9,P.wz*=.9;else if(u.toxta>0&&u.ega!=P)P.wx=P.wz=0,P.nq=Math.atan2(v.x-P.x,v.z-P.z);else if(P==u.kim&&!P.dz&&!q.avto){let Rt=u.ega==P,gt=u.pas==P&&!u.ega;if(P.erkin)P.wx=P.wz=0,V&&(P.nq=Math.atan2(V[0],V[1]));else if(V){let te=(q.tez?7.35:5.1)*(Rt?.9:1)*V[2];if(P.wx=V[0]/V[2]*te,P.wz=V[1]/V[2]*te,gt){let Gt=nt(P,I,7.2),zt=Gt[0]-P.x,ce=Gt[1]-P.z,Pe=Te(zt,ce)||1,Ae=.62;P.wx=P.wx*(1-Ae)+zt/Pe*Math.min(7.2,Pe*3)*Ae,P.wz=P.wz*(1-Ae)+ce/Pe*Math.min(7.2,Pe*3)*Ae}}else if(!u.ega&&(gt||P.navb==0)){let te=nt(P,I,7);rt(P,te[0],te[1],7,h)}else if(!Rt&&u.ega&&u.ega.tm==1){let te=u.ega,Gt=Te(te.x,te.z-on)||1;rt(P,te.x-te.x/Gt*2.2,te.z+(on-te.z)/Gt*2.2,5.2,h)}else P.wx=P.wz=0;if(q.press&&u.ega&&u.ega.tm==1){let te=u.ega,Gt=Se(mt(P,te)*.13,0,.8);rt(P,te.x+te.vx*Gt,te.z+te.vz*Gt,7.3,h)}!Rt&&u.ega&&u.ega.tm==1&&w(P,h,q.press?.46-s*.14:.2)}else O(P,I,h);P.sir>0&&(P.sir-=h,P.wx*=.965,P.wz*=.965);let W=P.kut>0?.35:1,F=P.sir>0?3:P.m.kl?7:13,B=P.wx*W-P.vx,at=P.wz*W-P.vz,dt=Te(B,at),D=F*h;dt>D&&(B*=D/dt,at*=D/dt),P.vx+=B,P.vz+=at,P.tep&&(P.vx*=1-h*1.6,P.vz*=1-h*1.6),P.x+=P.vx*h,P.z+=P.vz*h;let tt=Te(P.vx,P.vz);tt>.55&&!P.tep?P.nq=Math.atan2(P.vx,P.vz):tt<=.55&&!P.tep&&!P.erkin&&u.ega!=P&&u.holat!="gol"&&(P.nq=Math.atan2(v.x-P.x,v.z-P.z));let St=P.nq-P.q;for(;St>Math.PI;)St-=2*Math.PI;for(;St<-Math.PI;)St+=2*Math.PI;let Tt=Se(St,-1,1)*Math.min(1,h*(P.tep?15:9.5))*(Math.abs(St)>1?Math.abs(St):1);P.q+=Tt;let Pt=-Tt/Math.max(h,.001)*tt*.0065;P.m.eg+=(Se(Pt,-.24,.24)-P.m.eg)*Math.min(1,h*7);let Bt=null;if(P.sir>0?Bt={P:D_(),k:Se(P.sir/.18,0,1)*Se((P.sm-P.sir)/.12,0,1)}:P.hol=="quv"?Bt={P:N_(st+P.i),k:.9,B:U_}:P.hol=="haf"?Bt={P:F_(),k:.85,B:["spine","chest","head"]}:P.dz&&tt<1.2&&Math.abs(v.z-L(1-P.tm))<34&&u.ega!=P&&(Bt={P:Ke.tayyor(Math.sin(st*3+P.tm),st),k:.85}),P.m.qar_=(()=>{let Rt=Math.atan2(v.x-P.x,v.z-P.z)-P.q;for(;Rt>Math.PI;)Rt-=2*Math.PI;for(;Rt<-Math.PI;)Rt+=2*Math.PI;return P.bq=(P.bq||0)+(Se(Rt,-.8,.8)*.7-(P.bq||0))*Math.min(1,h*5),P.bq})(),P.m.g.position.set(P.x,0,P.z),P.m.g.rotation.set(0,P.q,0),P.m.yangila(tt,h,0,Bt),P.tep&&(P.tep.t-=h,P.tep.t<=0)){let Rt=P.tep.o;P.tep=null,u.ega==P&&(v.vx=Rt.vx,v.vy=Rt.vy,v.vz=Rt.vz,v.sp=Rt.sp,v.y=Math.max(v.y,.14),u.ega=null,u.oxir=P,P.kech=st,P.erkin=null,u.pas=Rt.r||null,Rt.sut?(u.sut={p:P},xt(),a("sut",{p:P})):a("pas",{p:P}),Rt.r&&Rt.r.tm==0&&(u.kim=Rt.r))}}for(let P=0;P<22;P++)for(let W=P+1;W<22;W++){let F=M[P],B=M[W];if(F.sak||B.sak)continue;let at=B.x-F.x,dt=B.z-F.z,D=Te(at,dt);if(D<.62&&D>.001){let tt=(.62-D)/2/D;F.x-=at*tt,F.z-=dt*tt,B.x+=at*tt,B.z+=dt*tt}}let k=u.ega;if(k){let P=Te(k.vx,k.vz),W=Math.sin(k.m.faza*Math.PI*4)*.5+.5,F=k.dz?.38:.46+P*(.045+.055*W),B=k.x+Math.sin(k.q)*F+Math.cos(k.q)*-.12,at=k.z+Math.cos(k.q)*F+Math.sin(k.q)*.12,dt=Math.min(1,h*(k.dz?20:14));v.x+=(B-v.x)*dt,v.z+=(at-v.z)*dt,v.y+=((k.dz&&!k.tep&&!k.erkin?1.02:.13)-v.y)*Math.min(1,h*12),m&&!k.dz&&!k.erkin&&(Math.abs(k.x)>_r+.4||Math.abs(k.z)>on+.2)&&ie()}else{for(let W=0;W<2;W++){let F=v.z,B=v.x,at=v.y;H(v,h/2);for(let dt of[-1,1]){let D=dt*on;if((F-D)*(v.z-D)<=0&&F!=v.z&&Math.abs(F)<=on){let tt=(D-F)/(v.z-F),St=B+(v.x-B)*tt,Tt=at+(v.y-at)*tt,Pt=Math.abs(St);m&&(Math.abs(Pt-Gi)<.16&&Tt<yr+.1||Pt<Gi+.1&&Math.abs(Tt-yr)<.16)?(v.z=D-dt*.15,v.vz*=-.45,v.vx=v.vx*.5+Be(-2,2),a("ustun",{}),U=.4,u.sut=null):Pt<Gi&&Tt<yr&&m&&!(u.sut&&u.sut.ush)?(v.vz*=.3,Qt(dt>0?1:0)):Pt<Gi&&Tt<yr&&u.sut&&u.sut.ush&&(v.z=D-dt*.25)}Math.abs(v.z)>on&&Math.abs(v.x)<Gi+.3&&u.holat!="oyin"&&(Math.abs(v.z)>on+1.6&&(v.z=dt*Math.sign(v.z)*dt*(on+1.6),v.vz*=-.05,v.vx*=.3),Math.abs(v.x)>Gi-.15&&(v.x=Math.sign(v.x)*(Gi-.15),v.vx*=-.1))}}if(m){let W=u.sut;if(W&&W.ush&&Math.abs(v.z-L(W.p.tm))<1.25){let dt=M[(1-W.p.tm)*11];u.sut=null,a("ushladi",{p:dt}),y.value=Math.max(y.value,.5),Math.random()<.62||Te(v.vx,v.vz)<15?(kt(dt),dt.ush=-1.4):(v.vx=Math.sign(W.gx||1)*Be(4,8),v.vz=-T(W.p.tm)*Be(2,6),v.vy=Be(1,3),u.oxir=dt)}let F=Te(v.vx,v.vz),B=null,at=9;for(let dt of M){if(dt.kut>0||dt==u.oxir&&st-(dt.kech||0)<.4||dt.sak)continue;let D=dt.dz&&Math.abs(dt.z)>36?1.25:dt.sir>0?1.35:.82,tt=Te(v.x-dt.x,v.z-dt.z);if(tt<D&&v.y<(dt.dz?2.2:1.25)&&tt<at){if(u.sut&&!dt.dz){if(dt.tm==u.sut.p.tm||dt.bl==u.sut||(dt.bl=u.sut,Math.random()<.45))continue;v.vx=v.vx*-.2+Be(-3,3),v.vz*=-.25,v.vy=Be(1,4),u.sut=null,u.oxir=dt,a("blok",{});continue}if(dt!=u.pas&&F>13&&dt.sin!=u.pas&&(dt.sin=u.pas,Math.random()>.42+(dt.tm?s*.25:.1))){dt.kut=.12;continue}at=tt,B=dt}}if(B){let dt=u.oxir;kt(B),a(dt&&dt.tm!=B.tm?"kesildi":"qabul",{p:B})}!u.ega&&(Math.abs(v.x)>_r+.15||Math.abs(v.z)>on+.15)&&ie()}}m&&u.vaqt>=o&&!u.sut&&(u.holat="tugadi",a("tugadi",{a:u.a,b:u.b}))},ie=()=>{let h=u.ega?1-u.ega.tm:u.oxir?1-u.oxir.tm:0;if(u.sut=null,Math.abs(v.z)>on){let m=Math.sign(v.z),I=m==L(0)/on?1:0;h==I?Vt(I,Be(-3,3),m*(on-5.5),"darvoza"):Vt(h,Math.sign(v.x||1)*(_r-.4),m*(on-.4),"burchak")}else Vt(h,Math.sign(v.x)*(_r-.2),Se(v.z,-on+2,on-2),"yon")},pt=new X;d.add(h=>{if(Kt){Kt.i+=h*30*Kt.v;let F=Math.min(le.length-1.001,Kt.i),B=le[Math.floor(F)],at=le[Math.floor(F)+1],dt=F%1;if(B&&at){M.forEach((Pt,Bt)=>{let Rt=Bt*qt,gt=Pt.m,te=gt.x||(gt.x=new Float32Array(wt)),Gt=B.subarray(Rt,Rt+wt),zt=at.subarray(Rt,Rt+wt);Ta.ar(Gt,zt,dt,te),gt.qoy(te),gt.g.position.set(B[Rt+wt]+(at[Rt+wt]-B[Rt+wt])*dt,B[Rt+wt+1]+(at[Rt+wt+1]-B[Rt+wt+1])*dt,B[Rt+wt+2]+(at[Rt+wt+2]-B[Rt+wt+2])*dt),gt.g.quaternion.set(B[Rt+wt+3],B[Rt+wt+4],B[Rt+wt+5],B[Rt+wt+6])});let D=22*qt;x.position.set(B[D]+(at[D]-B[D])*dt,B[D+1]+(at[D+1]-B[D+1])*dt,B[D+2]+(at[D+2]-B[D+2])*dt),x.rotation.x-=h*8*Kt.v;let tt=Kt.g,St=x.position.x,Tt=x.position.z;if(N.p.set(Kt.x,2.4,tt+Math.sign(-tt)*-1*-0+(tt<0?1:-1)*Kt.o),Kt.b||(Kt.b=1,u.kes=1),N.q.set(St*.8,1+x.position.y*.35,Tt),N.f=34,N.k=6,S.set(St,0,Tt),F>=le.length-1.01||Kt.stop){let Pt=Kt.f;Kt=null,u.kes=1,Pt()}}K.visible=Q.visible=j.visible=!1;return}let m=h>.025?2:1;for(let F=0;F<m;F++)_t(h/m);((Dt=(Dt+1)%2)==0||h>.025)&&Nt();let I=v.x-x.position.x,V=v.z-x.position.z,k=Te(I,V);k>5e-4&&k<3&&(pt.set(V,0,-I).normalize(),x.rotateOnWorldAxis(pt,k/.13)),x.position.set(v.x,v.y,v.z);let P=u.kim;K.visible=Q.visible=!!P&&u.holat!="gol"&&u.holat!="tugadi",P&&(K.position.set(P.x,2.28+Math.sin(st*4)*.06,P.z),K.rotation.y=st*2,Q.position.x=P.x,Q.position.z=P.z);let W=u.pas;if(j.visible=!!W&&W.tm==0,W&&(j.position.x=W.x,j.position.z=W.z),u.holat=="gol"?u.gt=(u.gt||0)+h:(u.gt>1&&(u.kes=1),u.gt=0),u.holat=="gol"&&u.qah&&u.gt>1){let F=u.qah,[B,at]=u.qy;N.p.set(F.x+B*6.4-at*2.6,1.75,F.z+at*6.4+B*2.6),N.q.set(F.x,1.15,F.z),N.f=30,N.k=5,u.yq||(u.yq=1,u.kes=1),S.set(F.x,0,F.z)}else{u.yq=0;let F=u.ega?u.ega:v,B=Se(v.z+(u.ega?u.ega.vz*.55:v.vz*.18),-45,45),at=v.x;N.p.set(39+at*.42,17.5+Se(at*.05,-1,1.4),B),N.q.set(at*.62-3.2,0,B),N.f=22.5,N.k=3,S.set(at*.6,0,B)}},0),d.add(h=>{let m=u.kes?1:1-Math.exp(-h*N.k);u.kes=0,A.p.lerp(N.p,m),A.q.lerp(N.q,m),A.f+=(N.f-A.f)*m,U=Math.max(0,U-h*1.8),p.position.set(A.p.x+Be(-1,1)*U*.09,A.p.y+Be(-1,1)*U*.09+G[1]*.3,A.p.z+G[0]*.3),p.lookAt(A.q),Math.abs(p.fov-A.f)>.03&&(p.fov=A.f,p.updateProjectionMatrix())});let bt=h=>{let m=u.ega,I=it(),V=I?Math.atan2(I[0],I[1]):m.q,k=null,P=-99;for(let W of M){if(W.tm||W==m||W.dz&&!I)continue;let F=mt(m,W);if(F<2.5||F>(h?52:34))continue;let B=Math.atan2(W.x-m.x,W.z-m.z)-V;for(;B>Math.PI;)B-=2*Math.PI;for(;B<-Math.PI;)B+=2*Math.PI;if(B=Math.abs(B),B>(I?.95:1.7))continue;let at=-B*(h?5.5:6.5)-(h?Math.abs(F-24)*.05:Math.abs(F-11)*.06)+Math.min(3,ct(m,W.x,W.z))*(h?.2:.75)+(h?-W.z*.03:0);at>P&&(P=at,k=W)}return k||M.filter(W=>!W.tm&&W!=m&&!W.dz).sort((W,F)=>mt(m,W)-mt(m,F))[0]};return{S:u,P:M,B:v,kir:q,boshla:ne,til:(h,m)=>{G=[h,m]},yop:l.o.yop,pas(){let h=u.ega;if(u.holat!="oyin"||!h||h.tm||h.dz||h.tep)return!1;let m=bt(!1);return m&&Ct(h,m,{baland:h.erkin=="burchak",aniq:.985}),!0},uzun(){let h=u.ega;if(u.holat!="oyin"||!h||h.tm||h.dz||h.tep)return!1;let m=bt(!0);return m&&Ct(h,m,{baland:!0,aniq:.95}),!0},sut(h){let m=u.ega;if(u.holat!="oyin"||!m||m.tm||m.dz||m.tep||m.erkin)return!1;let I=it(),V=M[11],k=I&&Math.abs(I[0])>.3?Se(I[0]*1.15,-1,1)*.92:(V.x>0?-1:1)*Be(.6,.9);return Lt(m,h,k,Se(1.7-Wt(m),0,1)*.45),!0},ol(){let h=u.kim,m=u.ega;if(u.holat!="oyin"||!h||h.dz||h.sir>0||m&&m.tm==0)return!1;h.sm=h.sir=.85;let I=m?Math.atan2(m.x+m.vx*.2-h.x,m.z+m.vz*.2-h.z):Math.atan2(v.x-h.x,v.z-h.z),V=Math.max(6.5,Te(h.vx,h.vz)+1.5);h.vx=Math.sin(I)*V,h.vz=Math.cos(I)*V,h.wx=h.vx,h.wz=h.vz,h.nq=h.q=I;let k=u.ega,P=W=>{if(h.sir<=.1||u.ega!=k||!k){d.delete(P),h.sir<=.1&&u.ega==k&&(h.kut=.7);return}(mt(h,k)<1.5||Te(v.x-h.x,v.z-h.z)<1.15)&&(d.delete(P),Math.random()<.8-s*.2?(lt(h,k),a("oldi",{p:h})):h.kut=.6)};return d.add(P),!0},almash(){let h=u.ega||v,m=M.filter(I=>!I.tm&&!I.dz&&I!=u.kim).sort((I,V)=>mt(I,h)-mt(V,h));u.kim=m[0],u.al=1.6},davomEt(h){for(let m of M)m.hol="",m.gx=0;le.length=0,ne(h)},takror(){return new Promise(h=>{if(le.length<30)return h();let m=L(u.qah.tm);Kt={i:Math.max(0,le.length-108),v:.62,g:m,x:(Math.random()<.5?-1:1)*Be(5.5,8),o:Be(6,9),f:h},a("takror",{})})},takrorStop(){Kt&&(Kt.stop=1)},muz(){u.holat="tugadi"}}}var Dh=null,O_=i=>Dh||(Dh=fetch(i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).catch(t=>{throw Dh=null,t})),vr=(i=1)=>(Math.random()-.5)*2*i,Xl=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),cn=(i,t,e)=>(e=Xl((e-i)/(t-i)),e*e*(3-2*e));async function Nh(i,t,e,{soqol:n=1,rang:s=null,qosq:r=1,faqat:a=0}={}){let o=await O_(t),l=new DataView(o).getUint32(0,!0),c=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,l))),f=4+l,p=c.koz[0][1],d=c.koz[0][2],{s:g}=i,y=[],S=(it,rt=0)=>{let st=c.qism[it],O=new Int16Array(o.slice(f+st.p,f+st.p+st.n*6)),w=new Float32Array(O.length),lt=new Uint16Array(o.slice(f+st.u,f+st.u+st.n*4)),xt=new Float32Array(lt.length),ut=new Ie;for(let bt=0;bt<O.length;bt++)w[bt]=O[bt]/16e3;for(let bt=0;bt<lt.length;bt++)xt[bt]=lt[bt]/65535;if(ut.setAttribute("position",new be(w,3)),ut.setAttribute("uv",new be(xt,2)),ut.setIndex(new be(new Uint16Array(o.slice(f+st.x,f+st.x+st.i*2)),1)),(bt=>{bt.computeVertexNormals();let h=bt.attributes.normal.array,m=new Map;for(let I=0;I<w.length;I+=3){let V=((w[I]*2e4|0)+4e4)*1e10+(w[I+1]*2e4|0)*1e5+(w[I+2]*2e4|0)+5e4;(m.get(V)||m.set(V,[]).get(V)).push(I)}for(let I of m.values())if(I.length>1){let V=[0,0,0];for(let P of I)for(let W=0;W<3;W++)V[W]+=h[P+W];let k=Math.hypot(...V)||1;for(let P of I)for(let W=0;W<3;W++)h[P+W]=V[W]/k}})(ut),rt){let bt=ut.attributes.normal.array;for(let h=0;h<w.length;h++)w[h]+=bt[h]*rt}let ie=Object.keys(st.m);ie.length&&(ut.morphTargetsRelative=!0,ut.morphAttributes.position=ie.map(bt=>{let[h,m,I]=st.m[bt],V=new Uint16Array(o.slice(f+m,f+m+h*2)),k=new Int16Array(o.slice(f+I,f+I+h*6)),P=new Float32Array(w.length);for(let F=0;F<h;F++)for(let B=0;B<3;B++)P[V[F]*3+B]=k[F*3+B]/16e4;let W=new be(P,3);return W.name=bt,W}),ut.morphAttributes.normal=ut.morphAttributes.position.map(bt=>{let h=new Ie,m=w.slice();for(let W=0;W<m.length;W++)m[W]+=bt.array[W];h.setAttribute("position",new be(m,3)),h.setIndex(ut.index);let I=w.slice();h.computeVertexNormals();let V=h.attributes.normal.array,k=ut.attributes.normal.array,P=new Float32Array(V.length);for(let W=0;W<V.length;W+=3)if(!(Math.abs(bt.array[W])+Math.abs(bt.array[W+1])+Math.abs(bt.array[W+2])<1e-6))for(let F=0;F<3;F++)P[W+F]=V[W+F]-k[W+F];return new be(P,3)}));let pt=new Uint8Array(o.slice(f+st.b,f+st.b+st.n));return ut.setAttribute("bw",new be(pt,1,!0)),ut},x={bM:{value:new ye}},_=it=>(it.onBeforeCompile=rt=>{rt.uniforms.bM=x.bM,rt.vertexShader=rt.vertexShader.replace("#include <common>",`#include <common>
attribute float bw;uniform mat4 bM;`).replace("#include <project_vertex>",`vec4 qb=bM*vec4(transformed,1.);transformed=mix(transformed,qb.xyz,bw);
#include <project_vertex>`).replace("#include <defaultnormal_vertex>",`objectNormal=normalize(mix(objectNormal,mat3(bM)*objectNormal,bw));
#include <defaultnormal_vertex>`)},it),b=(it,rt)=>{let st=new de(it,_(rt));return st.frustumCulled=!1,g.add(st),st.morphTargetDictionary&&y.push(st),st},R=S("teri");{let it=R.attributes.position.array,rt=R.attributes.uv.array;for(let st=0,O=0;st<it.length;st+=3,O+=2)rt[O]=.5+Math.atan2(it[st],it[st+2]-c.bosh[2]+.012)/(2*Math.PI),rt[O+1]=Xl((it[st+1]-p+.24)/.42,.001,.999)}let M=R.attributes.position.array,C=R.attributes.uv.array,v=R.index.array,u=2048,T=document.createElement("canvas"),L=document.createElement("canvas");T.width=T.height=L.width=L.height=u;let A=T.getContext("2d"),N=L.getContext("2d");A.fillStyle="#cf987a",A.fillRect(0,0,u,u),N.fillStyle="#808080",N.fillRect(0,0,u,u);let G=[],U=0;for(let it=0;it<v.length;it+=3){let rt=v[it]*3,st=v[it+1]*3,O=v[it+2]*3,w=(M[rt+1]+M[st+1]+M[O+1])/3-p,lt=(M[rt+2]+M[st+2]+M[O+2])/3-d,xt=M[st]-M[rt],ut=M[st+1]-M[rt+1],_t=M[st+2]-M[rt+2],ie=M[O]-M[rt],pt=M[O+1]-M[rt+1],bt=M[O+2]-M[rt+2],h=Math.hypot(ut*bt-_t*pt,_t*ie-xt*bt,xt*pt-ut*ie),m=w>-.16&&lt>-.13;U+=h*(m?1:.12),G.push([rt,st,O,U])}let q=it=>{let rt=Math.random()*U,st=0,O=G.length-1;for(;st<O;){let I=st+O>>1;G[I][3]<rt?st=I+1:O=I}let[w,lt,xt]=G[st],ut=Math.random(),_t=Math.random();ut+_t>1&&(ut=1-ut,_t=1-_t);let ie=1-ut-_t,pt=w/3*2,bt=lt/3*2,h=xt/3*2,m=[0,1,2].map(I=>M[w+I]*ie+M[lt+I]*ut+M[xt+I]*_t);it(m[0],m[1]-p,m[2]-d,(C[pt]*ie+C[bt]*ut+C[h]*_t)*u,(1-(C[pt+1]*ie+C[bt+1]*ut+C[h+1]*_t))*u,[w,lt,xt])},K=(it,rt,st)=>{let O=Math.abs(it),w=-.0742+8e-4*Math.cos(O*90),lt=.0082*(1-cn(.012,.0265,O))+8e-4*Math.sin(O*330),xt=.0108*(1-cn(.008,.0255,O));return st>-.02&&O<.0265&&rt<w+lt&&rt>w-xt},Q=(it,rt,st)=>{let O=Math.abs(it),w=-.05-.03*cn(.062,.022,O)*cn(0,.03,st+.03);return cn(w,w-.02,rt)*cn(-.15,-.118,rt)+.55*Math.exp(-((O/.026)**4))*cn(-.05,-.056,rt)*cn(-.066,-.062,rt)},j=(it,rt,st)=>{let O=Xl((st+d-c.bosh[2])/(d-c.bosh[2]));return rt-(-.06+O*.126)},H=(it,rt,st,O,w)=>{let lt=A.createRadialGradient(it,rt,0,it,rt,st);lt.addColorStop(0,O),lt.addColorStop(1,O.replace(/[\d.]+\)$/,"0)")),A.globalAlpha=w,A.fillStyle=lt,A.fillRect(it-st,rt-st,2*st,2*st),A.globalAlpha=1};for(let it=0;it<16e3;it++)q((rt,st,O,w,lt)=>{let xt=Math.abs(rt),ut=22+Math.random()*46,_t=Math.random();H(w,lt,ut,_t<.4?"rgba(168,104,80,1)":_t<.7?"rgba(222,168,138,1)":"rgba(190,120,92,1)",.13);let ie=Math.exp(-(((xt-.042)/.02)**2+((st+.036)/.022)**2)),pt=Math.exp(-((xt/.016)**2+((st+.036)/.014)**2))*(O>-0?1:0),bt=Math.exp(-(((xt-.031)/.017)**2+((st+.012)/.008)**2));ie>Math.random()*1.4&&H(w,lt,44,"rgba(198,92,72,1)",.1),pt>Math.random()*1.4&&H(w,lt,34,"rgba(198,96,76,1)",.1),bt>Math.random()*1.3&&H(w,lt,26,"rgba(128,78,72,1)",.1),(O>-.085&&!K(rt,st,O)?Q(rt,st,O)*Math.min(1.3,n):0)>Math.random()&&H(w,lt,34,"rgba(112,84,74,1)",.085)});for(let it=0;it<26e4;it++)q((rt,st,O,w,lt)=>{if(st<-.058&&K(rt,st,O)){if(H(w,lt,9,Math.random()<.5?"rgba(170,82,74,1)":"rgba(188,100,88,1)",.17),Math.random()<.5)return;N.strokeStyle=Math.random()<.5?"#5a5a5a55":"#a8a8a855",N.lineWidth=1.2,N.beginPath(),N.moveTo(w,lt-4),N.lineTo(w+vr(1),lt+4),N.stroke()}else{let xt=Math.hypot(Math.abs(rt)-c.koz[0][0],st,O);{let ut=j(rt,st,O);ut>-.007&&ut<.03&&Math.random()<cn(-.007,.008,ut)&&(A.strokeStyle="rgba(26,17,12,.55)",A.lineWidth=1.6,A.beginPath(),A.moveTo(w,lt),A.lineTo(w+rt*30+vr(3),lt-10-Math.random()*8),A.stroke())}if(xt<.0136&&O>0&&st<.0052){H(w,lt,6,"rgba(40,20,16,1)",.22);return}}if(O>-.085&&!K(rt,st,O)&&Math.random()<Math.min(1,.42*Q(rt,st,O)*n))A.fillStyle=`rgba(${n>1.5?"30,20,16":"50,36,30"},${n>1.5?.5:.27})`,A.fillRect(w,lt,1.6,3);else if(st>-.16&&Math.random()<.35){let xt=Math.random();N.fillStyle=xt<.6?"rgba(70,70,70,.35)":"rgba(170,170,170,.25)",N.beginPath(),N.arc(w,lt,1.2+Math.random()*2,0,7),N.fill(),xt<3e-4&&H(w,lt,4,"rgba(96,54,40,1)",.4)}});for(let it=0;it<11e4;it++)q((rt,st,O,w,lt,[xt,ut,_t])=>{let ie=Math.abs(rt);if(O<-.05||ie<.0105||ie>.055)return;let pt=(ie-.0105)/.0445,bt=.0165+.0068*Math.sin(Math.min(1,pt*1.35)*Math.PI*.62)-.007*cn(.62,1,pt),h=.0046*(1-.72*cn(.35,1,pt))*(.65+.35*cn(0,.12,pt));if(Math.abs(st-bt)>h)return;let m=xt/3*2,I=ut/3*2,V=_t/3*2,k=M[ut]-M[xt],P=M[ut+1]-M[xt+1],W=M[_t]-M[xt],F=M[_t+1]-M[xt+1],B=k*F-P*W;if(Math.abs(B)<1e-9)return;let at=.0062,dt=Math.sign(rt)*at*(.35+.65*cn(0,.4,pt)),D=at*(1-1.25*cn(0,.55,pt)),tt=(dt*F-D*W)/B,St=(k*D-P*dt)/B,Tt=((C[I]-C[m])*tt+(C[V]-C[m])*St)*u,Pt=-((C[I+1]-C[m+1])*tt+(C[V+1]-C[m+1])*St)*u;Math.hypot(Tt,Pt)>130||(A.strokeStyle=`rgba(${24+Math.random()*16|0},${15+Math.random()*9|0},10,.5)`,A.lineWidth=1.7,A.beginPath(),A.moveTo(w,lt),A.quadraticCurveTo(w+Tt*.5+vr(1),lt+Pt*.5+vr(1),w+Tt,lt+Pt),A.stroke())});if(s&&(A.globalCompositeOperation="multiply",A.fillStyle=s,A.fillRect(0,0,u,u),A.globalCompositeOperation="source-over"),a)return T;let Y=(it,rt)=>{let st=new Fn(it);return rt&&(st.colorSpace=$e),st.anisotropy=8,st},nt=new _n({map:Y(T,1),bumpMap:Y(L),bumpScale:.55,roughness:.5,sheen:.5,sheenRoughness:.55,sheenColor:new ee("#c4502e"),specularIntensity:.55});b(R,nt);let Mt=await new Fi().loadAsync(e);Mt.colorSpace=$e;let mt=S("koz"),Wt=mt.attributes.position.array;{let it=mt.attributes.uv.array;for(let rt=0,st=0;rt<Wt.length;rt+=3,st+=2){let O=c.koz.find(bt=>Math.sign(bt[0])==Math.sign(Wt[rt])),w=Wt[rt]-O[0],lt=Wt[rt+1]-O[1],xt=Wt[rt+2]-O[2],ut=Math.hypot(w,lt,xt),_t=Math.acos(Xl(xt/ut,-1,1))/Math.PI*2,ie=Math.atan2(lt,w),pt=Math.min(.27,_t*.375);it[st]=.703+Math.cos(ie)*pt,it[st+1]=1-(.298-Math.sin(ie)*pt)}}let ct=[-1,1].map(it=>{let rt=new Ie().copy(mt),st=[];for(let ut=0;ut<mt.index.count;ut+=3){let _t=mt.index.array[ut];Math.sign(Wt[_t*3])==it&&st.push(...mt.index.array.slice(ut,ut+3))}rt.setIndex(st);let O=c.koz.find(ut=>Math.sign(ut[0])==it);rt.translate(-O[0],-O[1],-O[2]);let w=new de(rt,new _n({map:Mt,roughness:.28,clearcoat:.5})),lt=new en;lt.position.set(...O),lt.add(w);let xt=new de(new an(.0124,20,16),new _n({color:"#fff",transparent:!0,opacity:.12,roughness:.02,clearcoat:1,envMapIntensity:2.4}));return lt.add(xt),lt}),Ct=new en;Ct.matrixAutoUpdate=!1,Ct.add(...ct),g.add(Ct);let Lt=new _n({color:"#efe6da",roughness:.22,clearcoat:.6});b(S("tishU"),Lt),b(S("tishL"),Lt.clone());let kt=S("til");kt.translate(0,-.007,-.024),b(kt,new _n({color:"#a8504a",roughness:.4})),b(S("kiprik"),new Ne({color:"#120b08",roughness:.8,side:ke,transparent:!0,opacity:0,alphaMap:(()=>{let it=document.createElement("canvas");it.width=512,it.height=64;let rt=it.getContext("2d");rt.fillStyle="#000",rt.fillRect(0,0,512,64),rt.strokeStyle="#fff",rt.lineWidth=2;for(let O=0;O<150;O++){let w=Math.random()*512;rt.beginPath(),rt.moveTo(w,0),rt.lineTo(w+vr(6),64),rt.stroke()}let st=new Fn(it);return st.wrapS=st.wrapT=xn,st})()}));let Et=document.createElement("canvas");Et.width=Et.height=512;{let it=Et.getContext("2d");it.fillStyle="#000",it.fillRect(0,0,512,512);for(let rt=0;rt<9e3;rt++){let st=90+Math.random()*165|0;it.strokeStyle=`rgba(${st},${st},${st},.9)`,it.lineWidth=1.1;let O=Math.random()*512,w=Math.random()*512;it.beginPath(),it.moveTo(O,w),it.lineTo(O+vr(5),w+7+Math.random()*9),it.stroke()}}let Ot=new Fn(Et);Ot.wrapS=Ot.wrapT=xn,Ot.repeat.set(5,5),Ot.anisotropy=8;let ne=S("soch"),Vt=(()=>{let it=ne.attributes.position.array,rt=ne.index.array,st=new Map,O=lt=>it[lt*3].toFixed(4)+it[lt*3+1].toFixed(4)+it[lt*3+2].toFixed(4);for(let lt=0;lt<rt.length;lt+=3)for(let xt=0;xt<3;xt++){let ut=rt[lt+xt],_t=rt[lt+(xt+1)%3],ie=[O(ut),O(_t)].sort().join("|");st.set(ie,[(st.get(ie)||[0])[0]+1,ut,_t])}let w=[...st.values()].filter(lt=>lt[0]==1).flatMap(lt=>[lt[1],lt[2]]);return Array.from({length:it.length/3},(lt,xt)=>{let ut=1;for(let _t of w)ut=Math.min(ut,Math.hypot(it[xt*3]-it[_t*3],it[xt*3+1]-it[_t*3+1],it[xt*3+2]-it[_t*3+2]));return ut})})(),Qt=(it,rt)=>{let st=it.attributes.position.array,O=ne.attributes.normal.array;for(let lt=0;lt<st.length;lt+=3){let xt=st[lt+1]-p,ut=st[lt+2]-d,_t=cn(0,.085,xt),ie=rt*(.28+.95*_t),pt=cn(0,.012,Vt[lt/3]);ie*=.25+.75*pt,st[lt]+=O[lt]*ie,st[lt+1]+=O[lt+1]*ie+rt*.12*_t,st[lt+2]+=O[lt+2]*ie+rt*.35*_t*cn(-.07,0,ut)}it.computeVertexNormals();let w=new Float32Array(st.length/3*4);for(let lt=0;lt<w.length;lt+=4)w[lt]=w[lt+1]=w[lt+2]=1,w[lt+3]=.05+.95*cn(0,.013,Vt[lt/4]);return it.setAttribute("color",new be(w,4)),it},le=22;for(let it=0;it<le;it++){let rt=it/(le-1),st=Qt(S("soch"),6e-4+rt*.0125);b(st,new _n({color:new ee("#1d120c").multiplyScalar(.5+rt*.75),roughness:.62,vertexColors:!0,alphaMap:Ot,alphaTest:.07+rt*.66,side:ke}))}let vt=S("koylak");{let it=vt.attributes.position.array,rt=vt.attributes.normal.array;for(let O=0;O<it.length;O+=3){let w=.0075+.0035*Math.sin(it[O]*60+it[O+1]*40);it[O]+=rt[O]*w,it[O+1]+=rt[O+1]*w,it[O+2]+=rt[O+2]*w}let st=(O,w)=>c.boyin[1]-.012-.022*cn(.02,.1,w)+.012*cn(.02,-.06,w);for(let O=0;O<it.length;O+=3){let w=st(it[O],it[O+2]);it[O+1]>w&&Math.abs(it[O])<.112&&(it[O+1]=w+(it[O+1]-w)*.06)}vt.computeVertexNormals(),vt.attributes.bw.array.fill(0)}let Dt=document.createElement("canvas");Dt.width=Dt.height=128;{let it=Dt.getContext("2d");it.fillStyle="#808080",it.fillRect(0,0,128,128);for(let rt=0;rt<128;rt+=4)for(let st=rt/4%2*3;st<128;st+=6)it.fillStyle="#5a5a5a",it.fillRect(st,rt,3,3)}let wt=new Fn(Dt);wt.wrapS=wt.wrapT=xn,wt.repeat.set(26,26),b(vt,new Ne({color:"#1f3b4d",roughness:.92,bumpMap:wt,bumpScale:1.2,side:ke}));let qt=new ye,Nt=new Un,Kt=new X(...c.boyin).lerp(new X(...c.bosh),.55);return{h:c,ko:ct,burish(it,rt,st){Nt.set(it,rt,st,"YXZ"),x.bM.value.makeTranslation(Kt.x,Kt.y,Kt.z).multiply(qt.makeRotationFromEuler(Nt)).multiply(qt.clone().makeTranslation(-Kt.x,-Kt.y,-Kt.z)),Ct.matrix.copy(x.bM.value),Ct.matrixWorldNeedsUpdate=!0},mor(it){for(let rt of y)for(let st in it){let O=rt.morphTargetDictionary[st];O!=null&&(rt.morphTargetInfluences[O]=it[st])}}}}function pd(i){let t=new Ti(i.r);i.s.environment=t.fromScene(new is,.04).texture,i.s.environmentIntensity=.42,t.dispose(),i.r.toneMappingExposure=1.02;let e=(n,s,...r)=>{let a=new On(n,s);a.position.set(...r),i.s.add(a)};e("#fff0df",2.5,-1.4,2.6,2.6),e("#cfe0ff",.75,2.2,1.6,1.6),e("#ffb9a0",.8,1.8,2.2,-1.8),e("#b9c4ff",.8,-2,2,-1.6)}var We=(i={})=>new Ne({roughness:.55,...i}),B_=i=>new Promise(t=>setTimeout(t,i)),z_=i=>i*i*(3-2*i),wa=(i,t,e)=>Math.max(t,Math.min(e,i));function Ts(i,{fov:t=45,soya:e=!0,fon:n=null}={}){let s=new kl({canvas:i,antialias:devicePixelRatio<2.5,alpha:!n,powerPreference:"high-performance"});s.setPixelRatio(Math.min(2,devicePixelRatio||1)),s.shadowMap.enabled=e,s.shadowMap.type=ys,s.toneMapping=ca;let r=new xi,a=new wn(t,1,.1,120);n&&(r.background=new ee(n));let o=()=>{let R=i.clientWidth||340,M=i.clientHeight||340;s.setSize(R,M,!1),a.aspect=R/M,a.updateProjectionMatrix()};o(),addEventListener("resize",o),addEventListener("pesolc",o);let l=0,c=0,f=Math.min(2,devicePixelRatio||1),p=R=>{if(l+=R,++c<45)return;let M=c/l;l=c=0,M<27&&f>1?(f=Math.max(1,f-.4),s.setPixelRatio(f),o()):M<20&&s.shadowMap.enabled&&f<=1&&(s.shadowMap.enabled=!1,r.traverse(C=>C.material&&[].concat(C.material).forEach(v=>v.needsUpdate=!0)))},d=new Set,g=0,y=performance.now(),S=!0,x=R=>{if(!S)return;let M=Math.min(.05,(R-y)/1e3);if(R-y<400&&!document.hidden&&p((R-y)/1e3),y=R,!i.isConnected)return _();if(!document.hidden){for(let C of d)C(M,R/1e3);window.__tez||s.render(r,a)}g=requestAnimationFrame(x)};g=requestAnimationFrame(x);let _=()=>{S&&(S=!1,cancelAnimationFrame(g),removeEventListener("resize",o),removeEventListener("pesolc",o),r.traverse(R=>{R.geometry&&R.geometry.dispose(),[].concat(R.material||[]).forEach(M=>{M.map&&M.map.dispose(),M.dispose()})}),s.dispose(),s.forceContextLoss())};return{r:s,s:r,c:a,F:d,anim:(R,M)=>new Promise(C=>{let v=0,u=L=>{v+=L*1e3;let A=Math.min(1,v/R);M(A),A>=1&&(d.delete(u),C())};d.add(u);let T=()=>S?d.has(u)&&setTimeout(T,300):C();T()}),yop:_,add:(R,...M)=>{let C=R;return M.length&&C.position.set(...M),r.add(C),C}}}var qe=(i,t,...e)=>{let n=new de(i,t);return e.length&&n.position.set(...e),n.castShadow=!0,n.receiveShadow=!0,n},Mr=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Fn(n);return s.colorSpace=$e,s.anisotropy=4,s};function k_(i,t){let e=[],n=(1+Math.sqrt(5))/2,s=a=>{let o=Math.hypot(...a);return a.map(l=>l/o)};for(let a of[-1,1])for(let o of[-n,n])e.push(s([0,a,o]),s([a,o,0]),s([o,0,a]));let r=[];for(let a of[-1,1])for(let o of[-1,1])for(let l of[-1,1])r.push(s([a,o,l]));for(let a of[-1/n,1/n])for(let o of[-n,n])r.push(s([0,a,o]),s([a,o,0]),s([o,0,a]));return Mr(512,256,(a,o,l)=>{let c=a.createImageData(o,l),f=new ee(i).convertLinearToSRGB(),p=new ee(t).convertLinearToSRGB();for(let d=0;d<l;d++)for(let g=0;g<o;g++){let y=d/l*Math.PI,S=g/o*2*Math.PI,x=[-Math.cos(S)*Math.sin(y),Math.cos(y),Math.sin(S)*Math.sin(y)],_=0;for(let L of e)_=Math.max(_,L[0]*x[0]+L[1]*x[1]+L[2]*x[2]);let b=0,R=0;for(let L of r){let A=L[0]*x[0]+L[1]*x[1]+L[2]*x[2];A>b?(R=b,b=A):A>R&&(R=A)}let M=_>.94,C=!M&&b-R<.016,v=M?p:f,u=C?.45:1,T=(d*o+g)*4;c.data[T]=v.r*255*u,c.data[T+1]=v.g*255*u,c.data[T+2]=v.b*255*u,c.data[T+3]=255}a.putImageData(c,0,0)})}async function G_(i,{asos:t="#ffffff",dog:e="#17171f",odam:n="odam.bin"}={}){let s=await ad(n),r=Ts(i,{fov:44,fon:"#0b1020"}),{s:a,c:o,F:l,anim:c}=r;a.fog=new fs("#141a2c",28,80);{let O=new Ti(r.r);a.environment=O.fromScene(new is,.04).texture,a.environmentIntensity=.3,r.r.toneMappingExposure=.92,O.dispose()}a.add(new vi("#cfd6ff","#1d3a22",.42));let f=new On("#fff6e6",3.4);f.position.set(-8,14,10);let p=new On("#dfe6ff",1.5);p.position.set(10,12,4),a.add(p),f.shadow.radius=3,f.castShadow=!0,f.shadow.mapSize.set(2048,2048),Object.assign(f.shadow.camera,{left:-8,right:8,top:8,bottom:-8,far:40}),f.shadow.bias=-8e-4,a.add(f);let d=Mr(1024,1024,(O,w,lt)=>{O.fillStyle="#1f4d1c",O.fillRect(0,0,w,lt);for(let xt=0;xt<52e3;xt++){let ut=Math.random()*w,_t=Math.random()*lt,ie=4+Math.random()*9;O.strokeStyle=`hsla(${88+Math.random()*32},${38+Math.random()*26}%,${9+Math.random()*17}%,.8)`,O.lineWidth=.8+Math.random(),O.beginPath(),O.moveTo(ut,_t),O.lineTo(ut+(Math.random()-.5)*5,_t-ie),O.stroke()}});d.wrapS=d.wrapT=xn,d.repeat.set(18,23),d.anisotropy=8;let g=We({map:d,roughness:.96,envMapIntensity:.25});g.onBeforeCompile=O=>{O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=(modelMatrix*vec4(position,1.)).xyz;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <map_fragment>",`#include <map_fragment>
float yl=smoothstep(-.06,.06,sin(vD.z*1.1424));diffuseColor.rgb*=mix(.80,1.17,yl);float dg=sin(vD.x*.9+sin(vD.z*.7)*2.)*sin(vD.z*1.3+vD.x*.4);diffuseColor.rgb*=1.+.05*dg;`)};let y=qe(new En(44,56),g,0,0,8);y.rotation.x=-Math.PI/2,y.castShadow=!1,a.add(y);{let O=innerWidth<500?7e3:1e4,w=new Ie;w.setAttribute("position",new xe([-.006,0,0,.006,0,0,.002,.045,.012],3)),w.setAttribute("normal",new xe([0,1,.2,0,1,.2,0,1,.2],3));let lt=new oi(w,We({side:ke,roughness:.9}),O),xt=new je,ut=new ee;for(let _t=0;_t<O;_t++){let ie=6.8+Math.random()**.8*5.6,pt=(Math.random()-.5)*(5.2-(ie-6.8)*.45);xt.position.set(pt,0,ie),xt.rotation.set((Math.random()-.5)*.7,Math.random()*6.3,0),xt.scale.setScalar(.55+Math.random()*.8),xt.updateMatrix(),lt.setMatrixAt(_t,xt.matrix);let bt=Math.sin(ie*1.1424)>0?1.12:.8;lt.setColorAt(_t,ut.setHSL(.27+Math.random()*.06,.42+Math.random()*.2,(.1+Math.random()*.12)*bt))}lt.receiveShadow=!0,lt.userData.ot=1,a.add(lt)}let S=new fn({color:"#e9f5ec"}),x=(O,w,lt,xt)=>{let ut=new de(new En(O,w),S);ut.rotation.x=-Math.PI/2,ut.position.set(lt,.012,xt),a.add(ut)};x(40,.11,0,0),x(18.3,.1,0,5.5),x(.1,5.5,-9.1,2.75),x(.1,5.5,9.1,2.75);let _=new de(new Hn(.12,20),S);_.rotation.x=-Math.PI/2,_.position.set(0,.013,9),a.add(_);let b=We({color:"#ffffff",roughness:.3}),R=3.66,M=2.44;for(let O of[-R,R])a.add(qe(new Nn(.065,.065,M,14),b,O,M/2,0));let C=qe(new Nn(.065,.065,R*2+.13,14),b,0,M,0);C.rotation.z=Math.PI/2,a.add(C);let v=new Zi({color:"#ffffff",transparent:!0,opacity:.42}),u=1.7,T=36,L=13,A=[],N=(O,w)=>[-R+O/T*2*R,M*(1-w/L),-u*(.45+.55*w/L)];for(let O=0;O<=L;O++)for(let w=0;w<=T;w++)w<T&&A.push(...N(w,O),...N(w+1,O)),O<L&&A.push(...N(w,O),...N(w,O+1));let G=new Ie().setAttribute("position",new xe(A,3)),U=Float32Array.from(A);a.add(new Di(G,v));let q=[];for(let O of[-R,R])for(let w=0;w<=L;w++){let lt=M*(1-w/L),xt=u*(.45+.55*w/L);q.push(O,lt,0,O,lt,-xt)}for(let O=0;O<=T;O+=1){let w=-R+O/T*2*R;q.push(w,M,0,w,M,-u*.45)}for(let O of[-R,R])for(let w=1;w<6;w++){let lt=-u*w/6;q.push(O,0,lt,O,M*(w<3?1:1-(w/6-.45)/.55*.99),lt)}a.add(new Di(new Ie().setAttribute("position",new xe(q,3)),v));let K=null;l.add(O=>{if(!K)return;K.t+=O;let w=G.attributes.position.array,lt=Math.exp(-K.t*2.6)*Math.cos(K.t*9)*.75+0;for(let xt=0;xt<w.length;xt+=3){let ut=(U[xt]-K.x)**2+(U[xt+1]-K.y)**2;w[xt+2]=U[xt+2]-Math.exp(-ut*1.1)*lt}G.attributes.position.needsUpdate=!0,K.t>2.4&&(K=null)});let Q=7,j=Array.from({length:Q},(O,w)=>{let lt=Mr(48,64,ut=>{ut.scale(.5,.5);let _t=["#e2b08a","#c98f68","#8d5a3b","#f0c5a2"][w%4],ie=["#1a120d","#3a2415","#0f0f12","#6b4a2a"][w*3%4],pt=w==0;ut.fillStyle="#fff",ut.beginPath(),ut.roundRect(24,62,48,66,16),ut.fill(),ut.strokeStyle="#fff",ut.lineWidth=13,ut.lineCap="round",ut.beginPath(),pt?(ut.moveTo(30,72),ut.lineTo(14,30),ut.moveTo(66,72),ut.lineTo(82,28)):(ut.moveTo(29,72),ut.lineTo(20,112),ut.moveTo(67,72),ut.lineTo(76,112)),ut.stroke(),ut.globalCompositeOperation="source-over",ut.fillStyle=_t,pt&&(ut.beginPath(),ut.arc(13,24,7,0,7),ut.arc(83,22,7,0,7),ut.fill()),ut.fillRect(42,50,12,16),ut.beginPath(),ut.ellipse(48,40,14,18,0,0,7),ut.fill(),ut.fillStyle=ie,ut.beginPath(),ut.ellipse(48,31,15.5,14,0,Math.PI,0),ut.fill(),ut.fillStyle="#0003",ut.fillRect(24,100,48,28),ut.fillStyle="#0008",ut.fillRect(42,38,3,2),ut.fillRect(51,38,3,2)}),xt=new oi(new En(.78,1.04),new Ui({map:lt,alphaTest:.5,side:ke,emissive:"#ffffff",emissiveMap:lt,emissiveIntensity:0}),420);return xt.frustumCulled=!1,xt}),H=new je,Y=["#c23a4f","#e7e4de","#2f4f8f","#1f2430","#d98a2b","#8a8f99","#3f7a56","#f2f2f2","#6b2f6b"],nt=[],Mt=0,mt=Array(Q).fill(0),Wt=(O,w,lt)=>{if(Math.random()<.07)return;let xt=Math.floor(Math.random()*Q);if(mt[xt]>=420)return;let ut=mt[xt]++;nt.push([O+(Math.random()-.5)*.16,w,lt,Math.random()*6.3,xt,ut,Math.abs(O)>15.5&&lt<25&&lt>-8.9?-Math.sign(O)*1.3:lt>20?Math.PI:0]),j[xt].setColorAt(ut,new ee(Y[Math.floor(Math.random()*Y.length)]).multiplyScalar(.3+Math.random()*.32)),Mt++};for(let O=0;O<11;O++)for(let w=-24;w<=24;w++)Wt(w*.82+O%2*.4,1.55+O*.74,-9.4-O*.95);for(let O=0;O<9;O++)for(let w=-24;w<=24;w++)Wt(w*.82+O%2*.4,1.55+O*.74,27.6+O*.95);for(let O=0;O<9;O++)for(let w=0;w<34;w++)for(let lt of[-1,1])Wt(lt*(16.5+O*.95),1.5+O*.74,-8+w*.85);j.forEach((O,w)=>{O.count=mt[w],a.add(O)});let ct=0,Ct=O=>{for(let w=0;w<Mt;w++){let lt=nt[w];H.position.set(lt[0],lt[1]+.12+Math.max(0,Math.sin(O*(3+ct*7)+lt[3]))*(.03+ct*.4),lt[2]),H.rotation.set(0,lt[6],Math.sin(O*2+lt[3])*.03),H.updateMatrix(),j[lt[4]].setMatrixAt(lt[5],H.matrix)}j.forEach(w=>w.instanceMatrix.needsUpdate=!0)},Lt=0;l.add((O,w)=>{ct=Math.max(0,ct-O*.45),(Lt=(Lt+1)%(ct>0?1:4))==0&&Ct(w)});for(let O=0;O<11;O++)a.add(qe(new He(42,.7,.95),We({color:"#171a22",roughness:.9}),0,.75+O*.74,-9.6-O*.95));for(let O=0;O<9;O++)a.add(qe(new He(42,.7,.95),We({color:"#171a22",roughness:.9}),0,.75+O*.74,27.8+O*.95));let kt=new On("#d9c8ff",0);kt.position.set(3,6,-9),a.add(kt);for(let O of[-1,1])for(let w=0;w<9;w++)a.add(qe(new He(.95,.7,31),We({color:"#171a22",roughness:.9}),O*(16.7+w*.95),.7+w*.74,5));let Et=Mr(2048,96,(O,w,lt)=>{let xt=O.createLinearGradient(0,0,w,0);xt.addColorStop(0,"#c9571f"),xt.addColorStop(.5,"#a81f55"),xt.addColorStop(1,"#5a2aa8"),O.fillStyle=xt,O.fillRect(0,0,w,lt),O.fillStyle="#fff",O.font="800 62px system-ui,sans-serif",O.textBaseline="middle";for(let ut=0;ut<4;ut++)O.fillText("exanabi.uz",70+ut*512,52),O.globalAlpha=.55,O.fillRect(470+ut*512,30,8,40),O.globalAlpha=1}),Ot=qe(new He(30,1.05,.14),[We(),We(),We(),We(),new fn({map:Et}),We()].map((O,w)=>w==4?O:We({color:"#2a1840"})),0,.52,-6.6);a.add(Ot);for(let O of[-13,13]){let w=qe(new Nn(.16,.24,15,8),We({color:"#3b2f55"}),O,7.5,-15);a.add(w);let lt=new de(new He(3.6,1.8,.3),new fn({color:"#fffbe8"}));lt.position.set(O,15.2,-14.8),lt.rotation.x=.35,a.add(lt);let xt=new Qs(new ds({map:Mr(128,128,ut=>{let _t=ut.createRadialGradient(64,64,4,64,64,64);_t.addColorStop(0,"#fff8dcdd"),_t.addColorStop(1,"#fff8dc00"),ut.fillStyle=_t,ut.fillRect(0,0,128,128)}),blending:la,depthWrite:!1,fog:!1}));xt.scale.set(11,11,1),xt.position.set(O,15.2,-14.2),a.add(xt)}let ne=qe(new an(.2,32,24),new _n({map:k_(t,e),roughness:.38,clearcoat:.5,clearcoatRoughness:.35}));a.add(ne);let Vt=Ah(s,{darvozabon:!0,raqam:"1",asos:"#e9601a",ikki:"#1b1d26",short:"#1b1d26",paypoq:"#e9601a",butsi:"#f1f1f1"}),Qt=Ah(s,{raqam:"10",asos:"#1f4fd0",ikki:"#ffffff",short:"#f2f3f5",paypoq:"#1f4fd0",butsi:"#ff4a3d",soch:"#0f0b09",teri:"#c98f6b"});a.add(Vt.g,Qt.g),Qt.g.visible=!1;let le=9,vt=!1,Dt=!0,wt=!1,qt=new X(0,2.05,14.6),Nt=new X(0,1.25,0),Kt=qt.clone(),it=Nt.clone(),rt=new Ut;l.add((O,w)=>{let lt=1-Math.exp(-O*4);if(Kt.lerp(qt,lt),it.lerp(Nt,lt),o.position.set(Kt.x+rt.x*.5+Math.sin(w*.6)*.05,Kt.y+rt.y*.25,Kt.z),o.lookAt(it),Dt){let xt=Math.sin(w*3.1);Vt.g.position.set(xt*.14,0,.12),Vt.g.rotation.set(0,0,0),Vt.poz(Ke.tayyor(xt,w),.25),Qt.g.visible&&!wt&&Qt.poz(Ke.tur(w),.2)}});let st={tur(O){vt=!O,Dt=!0,ne.position.set(0,.2,le),ne.rotation.set(0,0,0),ne.scale.setScalar(1),Qt.g.visible=!O,kt.intensity=O?0:2.4,v.opacity=O?.42:.13,a.traverse(w=>{w.userData.ot&&(w.visible=O)}),O?(qt.set(0,2.05,14.6),Nt.set(0,1.2,0),Vt.g.rotation.y=0):(qt.set(0,2.35,-5.4),Nt.set(0,1,5),wt=!1,Qt.g.position.set(1.15,0,le+3.3),Qt.g.rotation.y=Math.PI+.3)},nishon(O){let w=i.getBoundingClientRect(),lt=new Ut((O.clientX-w.left)/w.width*2-1,1-(O.clientY-w.top)/w.height*2),xt=new _s;xt.setFromCamera(lt,o);let ut=new X;return xt.ray.intersectPlane(new Pn(new X(0,0,1),0),ut)?[ut.x,ut.y]:null},til(O,w){rt.set(O,w)},async otish({men:O,tx:w,ty:lt,eg:xt=0,kx:ut,ush:_t,tash:ie,ms:pt=620,zarba:bt}){O||(wt=!0,await c(900,B=>{Qt.g.position.set(1.15-B*1.27,0,le+3.3-B*2.78),Qt.poz(B<.86?Ke.yugur(B*15.5):Ke.tepish((B-.86)*.6),.45)}),c(420,B=>{Qt.poz(Ke.tepish(.1+B*.9),.6),Qt.g.position.z=le+.52-.25*B}),await B_(70)),bt&&bt(),Dt=!1;let h=Vt.g.position.x,m=Math.sign(ut)*(Math.abs(ut)>.9?1:0),I=m?1.62:0,V=_t?lt:m?.9:1.2,k=_t?w-m*I*.96:ut*.42,P=B=>{let at=z_(wa((B-.1)/.86,0,1)),dt=1-(1-at)**1.6;if(m){let D=wa(V-.12,.12,2),tt=1.42-Math.max(0,D-.9)*.45;Vt.poz(Ke.sakra(m,at),.55),Vt.g.rotation.z=-m*tt*dt,Vt.g.position.set(h+(k-h)*at+m*0,D*Math.sin(Math.min(1,at)*Math.PI*.5)*dt,.12+.35*at)}else Vt.poz(V>1.1?Ke.yuqori(at):Ke.tayyor(0,0),.5),Vt.g.position.set(h+((_t?w*.9:0)-h)*at,V>1.75?(V-1.9)*at*.6+.22*at:0,.12+.2*at)},W=_t?.5:0,F=ie?-3:W;await c(pt,B=>{let at=B;ne.position.set(w*at+xt*Math.sin(B*Math.PI),.2+(lt-.2)*at+Math.sin(B*Math.PI)*(.35+lt*.12),le+(F-le)*at),ne.rotation.x-=.35,ne.rotation.y+=xt*.12,P(B),O&&(Nt.set(w*.22*B,1.2+lt*.12*B,0),qt.z=14.6-2.4*B)}),ie?c(500,B=>ne.position.set(w*(1+B*.35),lt+B*.9-B*B*1.4,-3-B*4.5)):_t?c(620,B=>{let at=Math.max(.2,lt+Math.sin(B*2.4)*.4-B*B*(lt+.5));ne.position.set(w+(w<0?-1:1)*1.5*B,at,.55+2.1*B),ne.rotation.x+=.2}):(K={x:w,y:lt,t:0},O&&(ct=1),c(700,B=>{let at=1-(1-B)**3;ne.position.set(w+w*.02,Math.max(.2,lt*(1-B*B)+.2*B),-(u*(.5+.4*(1-lt/M)))*Math.min(1,at*1.6)*(1-.25*B)),ne.rotation.x-=.12*(1-B)})),_t&&!O&&(ct=1);{let B=Vt.g.position.y,at=Vt.g.rotation.z;c(460,dt=>{let D=dt*dt;m?(Vt.g.position.y=B+(.13-B)*D,Vt.g.rotation.z=at+(-m*1.5-at)*D):Vt.g.position.y=B*(1-D)})}},yop:r.yop};return st.tur(!0),st}function V_(i,t,e,n){let s=Ts(i,{fov:40}),{s:r,c:a,F:o}=s;r.add(new vi("#fff","#4a2a6a",1.7));let l=new On("#fff3e0",2.6);l.position.set(-6,15,5),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),Object.assign(l.shadow.camera,{left:-11,right:11,top:11,bottom:-11,far:40}),l.shadow.bias=-.001,r.add(l);let c=L=>L-(t-1)/2,f=L=>L-(e-1)/2,p=qe(new He(t+.9,.7,e+.9),We({color:"#5b2a7d",roughness:.4}),0,-.42,0);r.add(p);let d=Mr(t*32,e*32,L=>{for(let A=0;A<t;A++)for(let N=0;N<e;N++)L.fillStyle=(A+N)%2?"#3a2456":"#442a63",L.fillRect(A*32,N*32,32,32)}),g=qe(new En(t,e),We({map:d,roughness:.8}),0,-.06,0);g.rotation.x=-Math.PI/2,g.castShadow=!1,r.add(g);for(let[L,A,N,G]of[[t+.9,.4,0,-(e+.45)/2],[t+.9,.4,0,(e+.45)/2],[.4,e+.9,-(t+.45)/2,0],[.4,e+.9,(t+.45)/2,0]])r.add(qe(new He(L,.5,A),We({color:"#ec5a78",roughness:.35}),N,.08,G));let y=new an(.47,18,14),S=[],x=L=>new ee().setHSL(.93-.13*Math.min(1,L/26),.78,.62),_=new en;_.add(qe(new an(.56,22,18),We({color:"#ff7d9b",roughness:.35})));for(let L of[-1,1])_.add(qe(new an(.17,14,12),We({color:"#fff"}),.27,.3,L*.24),qe(new an(.085,10,8),We({color:"#111"}),.4,.35,L*.25));let b=qe(new He(.4,.03,.1),We({color:"#ff2d55"}),.66,-.08,0);_.add(b),r.add(_);let R=new Fi,M={},C=new Qs(new ds({transparent:!0}));C.scale.set(1.25,1.25,1),r.add(C);let v=new de(new Hn(.36,20),new fn({color:"#000",transparent:!0,opacity:.35}));v.rotation.x=-Math.PI/2,r.add(v);let u=()=>Math.max(20,(t+3.4)/2/(Math.tan(Math.PI/9)*a.aspect)),T=0;return o.add((L,A)=>{C.position.y=.75+Math.sin(A*3.4)*.14,v.scale.setScalar(1-Math.sin(A*3.4)*.12),b.visible=A%1.6<.35;let N=u();a.position.set(Math.sin(A*.35)*.15,N*.87,N*.53),a.lookAt(0,-.3,.5)}),{yop:s.yop,chiz(L,A,N){L.forEach((U,q)=>{if(!q){_.position.set(c(U[0]),.42,f(U[1]));let Q=Math.atan2(-N[1],N[0])-T;for(;Q>Math.PI;)Q-=2*Math.PI;for(;Q<-Math.PI;)Q+=2*Math.PI;T+=Q*.3,_.rotation.y=T;return}});let G=0;for(let U=0;U<L.length-1;U++)for(let q=1;q<=2;q++){let K=L[U],Q=L[U+1],j=q/2,H=S[G];H||(H=qe(y,We({color:x(G/2),roughness:.4})),S[G]=H,r.add(H)),H.visible=!0;let Y=1-.38*(G/(L.length*2));H.position.set(c(K[0]+(Q[0]-K[0])*j),.4*Y,f(K[1]+(Q[1]-K[1])*j)),H.scale.setScalar(Y),G++}for(;G<S.length;G++)S[G].visible=!1;if(!M[A[2]]){let U=R.load(n(A[2]));U.colorSpace=$e,M[A[2]]=U}C.material.map!=M[A[2]]&&(C.material.map=M[A[2]],C.material.needsUpdate=!0),C.position.x=c(A[0]),C.position.z=f(A[1]),v.position.set(C.position.x,-.04,C.position.z)}}}function H_(i){let t=Ts(i,{fov:34,soya:!1}),{s:e,c:n,F:s}=t;e.add(new vi("#ffffff","#7a3fa0",2.1));let r=new On("#fff",2.6);r.position.set(3,5,6),e.add(r);let a=new Qi("#ff5d8a",30);a.position.set(-4,1,3),e.add(a);let o=new Qi("#8b6bff",30);o.position.set(4,-1,2),e.add(o);let l=(N,G,U,q)=>{let K=new He(N,G,U,14,14,14),Q=K.attributes.position,j=new X;for(let H=0;H<Q.count;H++){j.fromBufferAttribute(Q,H);let Y=new X(wa(j.x,-N/2+q,N/2-q),wa(j.y,-G/2+q,G/2-q),wa(j.z,-U/2+q,U/2-q));j.sub(Y).normalize().multiplyScalar(q).add(Y),Q.setXYZ(H,j.x,j.y,j.z)}return K.computeVertexNormals(),K},c=We({color:"#f3eef8",roughness:.28,metalness:.05}),f=new en,p=new en;e.add(f),f.add(p),p.add(qe(l(2.5,1.95,1.7,.62),c));let d=qe(l(2.02,1.35,.5,.24),We({color:"#17101f",roughness:.12,metalness:.3}),0,-.02,.72);p.add(d);let g=new fn({color:"#7ff6ff"}),y=[-1,1].map(N=>{let G=new de(new er(.13,.16,6,14),g);return G.position.set(N*.46,.14,.99),p.add(G),G}),S=new de(l(.62,.14,.08,.035),g);S.position.set(0,-.38,.99),p.add(S);let x=new de(new sa(.3,.062,10,24,Math.PI*.8),g);x.rotation.z=Math.PI*1.1,x.position.set(0,-.2,.99),p.add(x);for(let N of[-1,1]){let G=qe(new Nn(.34,.34,.28,24),We({color:"#ec5a78",roughness:.3}),N*1.33,0,0);G.rotation.z=Math.PI/2,p.add(G)}p.add(qe(new Nn(.045,.045,.5,8),We({color:"#c9bcd8"}),0,1.18,0));let _=qe(new an(.16,18,14),new Ne({color:"#ffb35c",emissive:"#ff8a2a",emissiveIntensity:1}),0,1.5,0);p.add(_);let b=qe(l(1.5,1.05,1.1,.45),c,0,-1.62,-.05);f.add(b),f.add(qe(new an(.15,16,12),new fn({color:"#ec5a78"}),0,-1.5,.5));let R=[-1,1].map(N=>{let G=new en;return G.position.set(N*.86,-1.35,0),G.add(qe(new er(.15,.5,6,12),c,0,-.35,0),qe(new an(.2,14,12),We({color:"#ec5a78"}),0,-.76,0)),f.add(G),G});n.position.set(0,.05,9.1),n.lookAt(0,-.12,0);let M="tinch",C=null,v=null,u=2,T=0,L=[0,0],A=1.8;return s.add((N,G)=>{f.position.y=Math.sin(G*1.7)*.07,u-=N;let U=u<.13?Math.max(.08,Math.abs(u-.065)/.065):1;u<0&&(u=1.8+Math.random()*3);let q=0;if(C){C.getByteTimeDomainData(v);let Mt=0;for(let mt of v)Mt=Math.max(Mt,Math.abs(mt-128));q=Math.min(1,Mt/60)}else M=="gapir"&&(q=.35+.35*Math.sin(G*17)*Math.sin(G*7));T+=(q-T)*Math.min(1,N*22);let K=M=="gapir"||T>.06;S.visible=K||M=="oyla",x.visible=!S.visible,S.scale.set(M=="oyla"?.4:1-.25*T,1+T*3.4,1);let Q=M=="tingla"?1.25:1,j=M=="oyla"?Math.sin(G*2)*.1:L[0]*.09,H=M=="oyla"?.12:L[1]*.06;y.forEach((Mt,mt)=>{Mt.scale.set(Q,Q*U,1),Mt.position.x=(mt?1:-1)*.46+j,Mt.position.y=.14+H});let Y=M=="oyla"?Math.sin(G*1.3)*.28:L[0]*.32+Math.sin(G*.8)*.1,nt=M=="tingla"?.13:Math.sin(G*1.1)*.03;p.rotation.y+=(Y-p.rotation.y)*.09,p.rotation.z+=(nt-p.rotation.z)*.09,p.rotation.x+=((M=="gapir"?Math.sin(G*5)*.05:-L[1]*.14)-p.rotation.x)*.12,_.material.emissiveIntensity=M=="oyla"?1.5+Math.sin(G*9)*1.4:M=="tingla"?2.5:.7,A=Math.max(0,A-N),R[0].rotation.z=-.22-T*.35,R[1].rotation.z=A?2.5+Math.sin(G*13)*.35:.22+T*.5*Math.abs(Math.sin(G*4))}),{yop:t.yop,holat(N){M=N},ulash(N){C=N,v=N&&new Uint8Array(N.fftSize)},til(N,G){L=[N,G]},salom(){A=1.8}}}async function W_(i,{yuz:t="yuz.bin",koz:e="koz.jpg"}={}){let n=Ts(i,{fov:20,soya:!1}),{s,c:r,F:a}=n;pd(n);let o;try{o=await Nh(n,t,e)}catch(A){throw n.yop(),A}let l=o.h.koz[0][1];r.position.set(0,l-.012,1.33),r.lookAt(0,l-.035,.05);let c="tinch",f=null,p=null,d=null,g=2.2,y=0,S=0,x=[0,0],_=0,b=0,R=0,M=0,C=0,v=0,u=.3,T=[0,0,0],L=0;return a.add((A,N)=>{g-=A,g<-.17&&(g=1.6+Math.random()*3.6);let G=g<0?Math.sin(Math.min(1,-g/.17)*Math.PI):0;R-=A,R<0&&(R=.5+Math.random()*2,M=(Math.random()-.5)*.09,C=(Math.random()-.5)*.05,c=="oyla"&&(M=.22,C=.16)),_+=(M-_)*Math.min(1,A*22),b+=(C-b)*Math.min(1,A*22),o.ko.forEach(Q=>Q.rotation.set(-b-T[0]*.6,_-T[1]*.7,0));let U=0,q=.5;if(f){f.getByteFrequencyData(d);let Q=0,j=0;for(let Y=1;Y<9;Y++)Q+=d[Y];for(let Y=12;Y<40;Y++)j+=d[Y];f.getByteTimeDomainData(p);let H=0;for(let Y of p)H=Math.max(H,Math.abs(Y-128));U=Math.min(1,H/70),q=j/28/(Q/8+30)}else c=="gapir"&&(U=Math.max(0,.45+.5*Math.sin(N*15)*Math.sin(N*5.3+1)));y+=(U-y)*Math.min(1,A*20),S+=((U>.08?1-Math.min(1,q*1.6):0)-S)*Math.min(1,A*12),u+=((c=="tingla"?.42:c=="gapir"?.24:.32)-u)*A*3,v+=((c=="tingla"?.75:c=="gapir"?.25+.6*Math.max(0,Math.sin(N*1.9)):c=="oyla"?.5:.08)-v)*A*4,o.mor({ogiz:y*.62,kulgi:u*(1-y*.5),lab:S*y*.75,ayir:y*.25,koz1:Math.max(G,-.03),koz2:Math.max(G,-.03),qosh1:v,qosh2:v*(c=="oyla"?.2:1)});let K=[(c=="gapir"?Math.sin(N*2.7)*.035+y*.03:0)-x[1]*-.06+(c=="oyla"?-.06:0)+Math.sin(N*.9)*.012,(c=="oyla"?.17:0)+x[0]*.2+Math.sin(N*.55)*.05,(c=="tingla"?.075:0)+Math.sin(N*.7)*.018];for(let Q=0;Q<3;Q++)T[Q]+=(K[Q]-T[Q])*Math.min(1,A*5);o.burish(...T)}),{yop:n.yop,holat(A){c=A},ulash(A){f=A,p=A&&new Uint8Array(A.fftSize),d=A&&new Uint8Array(A.frequencyBinCount)},til(A,N){x=[A,N]},salom(){}}}var q_=(i,t)=>Wl(Ts,i,t),X_=i=>Nh({s:new xi},"yuz.bin","",{...i,faqat:1}),Y_=(i,t)=>dd(Ts,i,t);return vd(Z_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
