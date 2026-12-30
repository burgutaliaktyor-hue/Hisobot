var D3=(()=>{var jl=Object.defineProperty;var Ad=Object.getOwnPropertyDescriptor;var Ed=Object.getOwnPropertyNames;var Rd=Object.prototype.hasOwnProperty;var Cd=(i,t)=>{for(var e in t)jl(i,e,{get:t[e],enumerable:!0})},Id=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ed(t))!Rd.call(i,s)&&s!==e&&jl(i,s,{get:()=>t[s],enumerable:!(n=Ad(t,s))||n.enumerable});return i};var Pd=i=>Id(jl({},"__esModule",{value:!0}),i);var ay={};Cd(ay,{futbol:()=>iy,ilon:()=>ty,penalti:()=>Q_,pes:()=>ry,robot:()=>ey,sahna:()=>As,suhbatdosh:()=>ny,yuzRasm:()=>sy});var ku=0,qc=1,Gu=2;var vs=1,Vu=2,lr=3,ns=0,nn=1,Le=2,Ms=0,is=1,li=2,Xc=3,Yc=4,Hu=5;var Ss=100,Wu=101,qu=102,Xu=103,Yu=104,Zu=200,Ju=201,$u=202,Ku=203,Zc=204,Jc=205,ju=206,Qu=207,tf=208,ef=209,nf=210,sf=211,rf=212,af=213,of=214,mo=0,go=1,xo=2,Ys=3,_o=4,yo=5,vo=6,Mo=7,tl=0,lf=1,cf=2,$n=0,$c=1,Kc=2,jc=3,ha=4,Qc=5,th=6,eh=7,Ic="attached",hf="detached",nh=300,Fi=301,ss=302,ua=303,fa=304,gn=1e3,pi=1001,So=1002,Ke=1003,el=1004;var ih=1005;var En=1006,uf=1007;var Oi=1008;var Ln=1009,sh=1010,rh=1011,cr=1012,nl=1013,ci=1014,Dn=1015,Vn=1016,il=1017,sl=1018,bs=1020,ah=35902,oh=35899,lh=1021,ch=1022,Kn=1023,gi=1026,vi=1027,rl=1028,al=1029,rs=1030,ol=1031;var ll=1033,da=33776,pa=33777,ma=33778,ga=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37488,xl=37489,xa=37490,_l=37491,yl=37808,vl=37809,Ml=37810,Sl=37811,bl=37812,Tl=37813,wl=37814,Al=37815,El=37816,Rl=37817,Cl=37818,Il=37819,Pl=37820,Ll=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,_a=36285,Bl=36286;var Or=2300,bo=2301,uo=2302,Pc=2303,Lc=2400,Dc=2401,Nc=2402;var ff=3200;var ya=0,df=1,Bi="",qe="srgb",Br="srgb-linear",zr="linear",Be="srgb";var fo=7680;var pf=519,mf=512,gf=513,xf=514,hh=515,_f=516,yf=517,uh=518,fh=519,dh=35044;var ph="300 es",Wn=2e3,Zs=2001;function Ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Dd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dd.Float16Array=Float16Array);function Nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vf(){let i=Js("canvas");return i.style.display="block",i}var Hh={},$s=null;function kr(...i){let t="THREE."+i.shift();$s?$s("log",t,...i):console.log(t,...i)}function Mf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=Mf(i);let t="THREE."+i.shift();if($s)$s("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ue(...i){i=Mf(i);let t="THREE."+i.shift();if($s)$s("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qn(...i){let t=i.join(" ");t in Hh||(Hh[t]=!0,he(...i))}function Sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bf={[mo]:mo,[xo]:vo,[_o]:_o,[Ys]:yo,[go]:go,[vo]:xo,[Mo]:Mo,[yo]:Ys},xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ql=Math.PI/180,To=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function Ud(i,t){return(i%t+t)%t}function tc(i,t,e){return(1-e)*i+e*t}function zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(f!==M||l!==u||c!==m||h!==_){let d=l*u+c*m+h*_+f*M;d<0&&(u=-u,m=-m,_=-_,M=-M,d=-d);let p=1-o;if(d<.9995){let b=Math.acos(d),I=Math.sin(b);p=Math.sin(p*b)/I,o=Math.sin(o*b)/I,l=l*p+u*o,c=c*p+m*o,h=h*p+_*o,f=f*p+M*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+_*o,f=f*p+M*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*m-c*u,t[e+1]=l*_+h*u+c*f-o*m,t[e+2]=c*_+h*m+o*u-l*f,t[e+3]=h*_-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*_,this._y=c*m*f-u*h*_,this._z=c*h*_+u*m*f,this._w=c*h*f-u*m*_;break;case"YXZ":this._x=u*h*f+c*m*_,this._y=c*m*f-u*h*_,this._z=c*h*_-u*m*f,this._w=c*h*f+u*m*_;break;case"ZXY":this._x=u*h*f-c*m*_,this._y=c*m*f+u*h*_,this._z=c*h*_+u*m*f,this._w=c*h*f-u*m*_;break;case"ZYX":this._x=u*h*f-c*m*_,this._y=c*m*f+u*h*_,this._z=c*h*_-u*m*f,this._w=c*h*f+u*m*_;break;case"YZX":this._x=u*h*f+c*m*_,this._y=c*m*f+u*h*_,this._z=c*h*_-u*m*f,this._w=c*h*f-u*m*_;break;case"XZY":this._x=u*h*f-c*m*_,this._y=c*m*f-u*h*_,this._z=c*h*_+u*m*f,this._w=c*h*f+u*m*_;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new K,Wh=new On,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],_=n[8],M=s[0],d=s[3],p=s[6],b=s[1],I=s[4],S=s[7],L=s[2],E=s[5],g=s[8];return r[0]=a*M+o*b+l*L,r[3]=a*d+o*I+l*E,r[6]=a*p+o*S+l*g,r[1]=c*M+h*b+f*L,r[4]=c*d+h*I+f*E,r[7]=c*p+h*S+f*g,r[2]=u*M+m*b+_*L,r[5]=u*d+m*I+_*E,r[8]=u*p+m*S+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,_=e*f+n*u+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=f*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(t,e)),this}rotate(t){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nc=new _e,qh=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){let i={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Be&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Br]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var Ce=Fd();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Js("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Od=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ic(s[a].image)):r.push(ic(s[a]))}else r=ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var Bd=0,sc=new K,Sn=class i extends xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=En,a=Oi,o=Kn,l=Ln,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=zi(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gn:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gn:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=nh;Sn.DEFAULT_ANISOTROPY=1;var Ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],_=l[9],M=l[2],d=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(_-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(_+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,S=(m+1)/2,L=(p+1)/2,E=(h+u)/4,g=(f+M)/4,R=(_+d)/4;return I>S&&I>L?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=E/n,r=g/n):S>L?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=R/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=g/r,s=R/r),this.set(n,s,r,e),this}let b=Math.sqrt((d-_)*(d-_)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(d-_)/b,this.y=(f-M)/b,this.z=(u-h)/b,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,m,_,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,m,_,M,d)}set(t,e,n,s,r,a,o,l,c,h,f,u,m,_,M,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=_,p[11]=M,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,_=o*h,M=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+_*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,_=c*h,M=c*f;e[0]=u+M*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,_=c*h,M=c*f;e[0]=u-M*o,e[4]=-a*f,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*f,_=o*h,M=o*f;e[0]=l*h,e[4]=_*c-m,e[8]=u*c+M,e[1]=l*f,e[5]=M*c+u,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=M-u*f,e[8]=_*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+_,e[10]=u-M*f}else if(t.order==="XZY"){let u=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+M,e[5]=a*h,e[9]=m*f-_,e[2]=_*f-m,e[6]=o*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,kd)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Gi.crossVectors(n,Un),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Gi.crossVectors(n,Un)),Gi.normalize(),Ca.crossVectors(Un,Gi),s[0]=Gi.x,s[4]=Ca.x,s[8]=Un.x,s[1]=Gi.y,s[5]=Ca.y,s[9]=Un.y,s[2]=Gi.z,s[6]=Ca.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],_=n[2],M=n[6],d=n[10],p=n[14],b=n[3],I=n[7],S=n[11],L=n[15],E=s[0],g=s[4],R=s[8],w=s[12],y=s[1],F=s[5],X=s[9],G=s[13],$=s[2],nt=s[6],ot=s[10],tt=s[14],Z=s[3],J=s[7],lt=s[11],xt=s[15];return r[0]=a*E+o*y+l*$+c*Z,r[4]=a*g+o*F+l*nt+c*J,r[8]=a*R+o*X+l*ot+c*lt,r[12]=a*w+o*G+l*tt+c*xt,r[1]=h*E+f*y+u*$+m*Z,r[5]=h*g+f*F+u*nt+m*J,r[9]=h*R+f*X+u*ot+m*lt,r[13]=h*w+f*G+u*tt+m*xt,r[2]=_*E+M*y+d*$+p*Z,r[6]=_*g+M*F+d*nt+p*J,r[10]=_*R+M*X+d*ot+p*lt,r[14]=_*w+M*G+d*tt+p*xt,r[3]=b*E+I*y+S*$+L*Z,r[7]=b*g+I*F+S*nt+L*J,r[11]=b*R+I*X+S*ot+L*lt,r[15]=b*w+I*G+S*tt+L*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],_=t[3],M=t[7],d=t[11],p=t[15],b=l*m-c*u,I=o*m-c*f,S=o*u-l*f,L=a*m-c*h,E=a*u-l*h,g=a*f-o*h;return e*(M*b-d*I+p*S)-n*(_*b-d*L+p*E)+s*(_*I-M*L+p*g)-r*(_*S-M*E+d*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],_=t[12],M=t[13],d=t[14],p=t[15],b=e*o-n*a,I=e*l-s*a,S=e*c-r*a,L=n*l-s*o,E=n*c-r*o,g=s*c-r*l,R=h*M-f*_,w=h*d-u*_,y=h*p-m*_,F=f*d-u*M,X=f*p-m*M,G=u*p-m*d,$=b*G-I*X+S*F+L*y-E*w+g*R;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let nt=1/$;return t[0]=(o*G-l*X+c*F)*nt,t[1]=(s*X-n*G-r*F)*nt,t[2]=(M*g-d*E+p*L)*nt,t[3]=(u*E-f*g-m*L)*nt,t[4]=(l*y-a*G-c*w)*nt,t[5]=(e*G-s*y+r*w)*nt,t[6]=(d*S-_*g-p*I)*nt,t[7]=(h*g-u*S+m*I)*nt,t[8]=(a*X-o*y+c*R)*nt,t[9]=(n*y-e*X-r*R)*nt,t[10]=(_*E-M*S+p*b)*nt,t[11]=(f*S-h*E-m*b)*nt,t[12]=(o*w-a*F-l*R)*nt,t[13]=(e*F-n*w+s*R)*nt,t[14]=(M*I-_*L-d*b)*nt,t[15]=(h*L-f*I+u*b)*nt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,_=r*f,M=a*h,d=a*f,p=o*f,b=l*c,I=l*h,S=l*f,L=n.x,E=n.y,g=n.z;return s[0]=(1-(M+p))*L,s[1]=(m+S)*L,s[2]=(_-I)*L,s[3]=0,s[4]=(m-S)*E,s[5]=(1-(u+p))*E,s[6]=(d+b)*E,s[7]=0,s[8]=(_+I)*g,s[9]=(d-b)*g,s[10]=(1-(u+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),l=Rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,h=1/o,f=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=f,ni.elements[9]*=f,ni.elements[10]*=f,e.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),_,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===Wn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Zs)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),_,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===Wn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===Zs)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rs=new K,ni=new pe,zd=new K(0,0,0),kd=new K(1,1,1),Gi=new K,Ca=new K,Un=new K,Yh=new pe,Zh=new On,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gd=0,Jh=new K,Cs=new On,Ti=new pe,Ia=new K,Sr=new K,Vd=new K,Hd=new On,$h=new K(1,0,0),Kh=new K(0,1,0),jh=new K(0,0,1),Qh={type:"added"},Wd={type:"removed"},Is={type:"childadded",child:null},rc={type:"childremoved",child:null},ac=!0,oc=!0,ke=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new In,n=new On,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new _e}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=ac,this.matrixWorldAutoUpdate=oc,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Jh.copy(t).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Sr,Ia,this.up):Ti.lookAt(Ia,Sr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qh),Is.child=t,this.dispatchEvent(Is),Is.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qh),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,Vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc=t}};ke.DEFAULT_UP=new K(0,1,0);var Je=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},qd={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let d=e.getJointPose(M,n),p=this._getHandJoint(c,M);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&u>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},us={h:0,s:0,l:0};function lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=Ud(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lc(a,r,t+1/3),this.g=lc(a,r,t),this.b=lc(a,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Ce.workingToColorSpace(vn.copy(this),t),Math.round(Ee(vn.r*255,0,255))*65536+Math.round(Ee(vn.g*255,0,255))*256+Math.round(Ee(vn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=qe){Ce.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(us),ii.s===0&&(ii.h=us.h),us.s===0&&(us.h=ii.h);let n=tc(ii.h,us.h,e),s=tc(ii.s,us.s,e),r=tc(ii.l,us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new $t;$t.NAMES=Af;var gs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xn=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new K,wi=new K,cc=new K,Ai=new K,Ps=new K,Ls=new K,tu=new K,hc=new K,uc=new K,fc=new K,dc=new Ne,pc=new Ne,mc=new Ne,tr=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),wi.subVectors(n,e),cc.subVectors(t,e);let a=si.dot(si),o=si.dot(wi),l=si.dot(cc),c=wi.dot(wi),h=wi.dot(cc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return dc.setScalar(0),pc.setScalar(0),mc.setScalar(0),dc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,n),mc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dc,r.x),a.addScaledVector(pc,r.y),a.addScaledVector(mc,r.z),a}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),wi.subVectors(t,e),si.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),si.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,n),Ls.subVectors(r,n),hc.subVectors(t,n);let l=Ps.dot(hc),c=Ls.dot(hc);if(l<=0&&c<=0)return e.copy(n);uc.subVectors(t,s);let h=Ps.dot(uc),f=Ls.dot(uc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ps,a);fc.subVectors(t,r);let m=Ps.dot(fc),_=Ls.dot(fc);if(_>=0&&m<=_)return e.copy(r);let M=m*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ls,o);let d=h*_-m*f;if(d<=0&&f-h>=0&&m-_>=0)return tu.subVectors(r,s),o=(f-h)/(f-h+(m-_)),e.copy(s).addScaledVector(tu,o);let p=1/(d+M+u);return a=M*p,o=u*p,e.copy(n).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(br),La.subVectors(this.max,br),Ds.subVectors(t.a,br),Ns.subVectors(t.b,br),Us.subVectors(t.c,br),!gc(Xd,Ds,Ns,Us,La)))return!1;Vi.subVectors(Ns,Ds),Hi.subVectors(Us,Ns),fs.subVectors(Ds,Us);let e=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-fs.z,fs.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,fs.z,0,-fs.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-fs.y,fs.x,0];return gc(e,Ds,Ns,Us,La)?(Da.crossVectors(Vi,Hi),e=[Da.x,Da.y,Da.z],gc(e,Ds,Ns,Us,La)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new K,new K,new K,new K,new K,new K,new K,new K],ri=new K,Pa=new ai,Ds=new K,Ns=new K,Us=new K,Vi=new K,Hi=new K,fs=new K,br=new K,La=new K,Da=new K,ds=new K,Xd=[1,0,0,0,1,0,0,0,1];function gc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var rn=new K,Na=new Dt,Yd=0,de=class extends xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Na.fromBufferAttribute(this,e),Na.applyMatrix3(t),this.setXY(e,Na.x,Na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wf(t,this.array)}};var Vr=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hr=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zd=new ai,Tr=new K,xc=new K,Yn=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(xc)),this.expandByPoint(Tr.copy(t.center).sub(xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jd=0,Hn=new pe,_c=new ke,Fs=new K,Fn=new ai,wr=new ai,fi=new K,Ua=new K,Fa=new K,Te=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ld(t)?Hr:Vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ua.addVectors(this.boundingBox.min,Fn.min),Fa.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Ua),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ua.addVectors(Fn.min,wr.min),Fa.addVectors(Fn.max,wr.max),Fn.expandByPoint(Ua),Fn.expandByPoint(Fa)):(Fn.expandByPoint(wr.min),Fn.expandByPoint(wr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)fi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fi.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(t,c),fi.add(Fs)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new de(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new K,l[w]=new K;let h=new K,f=new K,u=new K,m=new Dt,_=new Dt,M=new Dt,d=new K,p=new K;function b(w,y,F){c[w]=c[y]=c[F]=1,h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,y),u.fromBufferAttribute(n,F),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,y),M.fromBufferAttribute(r,F),f.sub(h),u.sub(h),_.sub(m),M.sub(m);let X=1/(_.x*M.y-M.x*_.y);isFinite(X)&&(d.copy(f).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(X),p.copy(u).multiplyScalar(_.x).addScaledVector(f,-M.x).multiplyScalar(X),o[w].add(d),o[y].add(d),o[F].add(d),l[w].add(p),l[y].add(p),l[F].add(p))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let w=0,y=I.length;w<y;++w){let F=I[w],X=F.start,G=F.count;for(let $=X,nt=Math.min(t.count,X+G);$<nt;$+=3)b(t.getX($+0),t.getX($+1),t.getX($+2))}let S=new K,L=new K,E=new K,g=new K;function R(w){E.fromBufferAttribute(s,w),g.copy(E);let y=o[w];S.copy(y),S.sub(E.multiplyScalar(E.dot(y))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),L.crossVectors(g,y);let X=L.dot(l[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,X)}for(let w=0,y=n.count;w<y;++w)c[w]&&R(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,h=new K,f=new K;if(t)for(let u=0,m=t.count;u<m;u+=3){let _=t.getX(u+0),M=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fi.fromBufferAttribute(t,e),fi.normalize(),t.setXYZ(e,fi.x,fi.y,fi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,_=0;for(let M=0,d=l.length;M<d;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*h;for(let p=0;p<h;p++)u[_++]=c[m++]}return new de(u,h,f)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ro=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=eu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=eu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function eu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var wn=new K,Wr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?kl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wf(t,this.data.array)}},yc=new K,$d=new K,Kd=new _e,An=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yc.subVectors(n,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kd.getNormalMatrix(t),s=this.coplanarPoint(yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jd=0,Zn=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=is,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new An().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ii=class extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Os,Ar=new K,Bs=new K,zs=new K,ks=new Dt,Er=new Dt,Ef=new pe,Oa=new K,Rr=new K,Ba=new K,nu=new Dt,vc=new Dt,iu=new Dt,qi=class extends ke{constructor(t=new Ii){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ro(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new Wr(n,3,0,!1)),Os.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=Os,this.material=t,this.center=new Dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),Ef.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;za(Oa.set(-.5,-.5,0),zs,a,Bs,s,r),za(Rr.set(.5,-.5,0),zs,a,Bs,s,r),za(Ba.set(.5,.5,0),zs,a,Bs,s,r),nu.set(0,0),vc.set(1,0),iu.set(1,1);let o=t.ray.intersectTriangle(Oa,Rr,Ba,!1,Ar);if(o===null&&(za(Rr.set(-.5,.5,0),zs,a,Bs,s,r),vc.set(0,1),o=t.ray.intersectTriangle(Oa,Ba,Rr,!1,Ar),o===null))return;let l=t.ray.origin.distanceTo(Ar);l<t.near||l>t.far||e.push({distance:l,point:Ar.clone(),uv:tr.getInterpolation(Ar,Oa,Rr,Ba,nu,vc,iu,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function za(i,t,e,n,s,r){ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Er.x=r*ks.x-s*ks.y,Er.y=s*ks.x+r*ks.y):Er.copy(ks),i.copy(t),i.x+=Er.x,i.y+=Er.y,i.applyMatrix4(Ef)}var Ri=new K,Mc=new K,ka=new K,Ga=new K,Xi=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mc.copy(t).add(e).multiplyScalar(.5),ka.copy(e).sub(t).normalize(),Ga.copy(this.origin).sub(Mc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ka),o=Ga.dot(this.direction),l=-Ga.dot(ka),c=Ga.lengthSq(),h=Math.abs(1-a*a),f,u,m,_;if(h>0)if(f=a*l-o,u=a*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let M=1/h;f*=M,u*=M,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Mc).addScaledVector(ka,u),m}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,_=e.x-a.x,M=e.y-a.y,d=e.z-a.z,p=n.x-a.x,b=n.y-a.y,I=n.z-a.z,S=Math.abs(l),L=Math.abs(c),E=Math.abs(h),g,R,w,y,F,X,G,$,nt,ot,tt,Z;if(S>=L&&S>=E?(w=l,X=f,nt=_,Z=p,l>=0?(g=c,R=h,y=u,F=m,G=M,$=d,ot=b,tt=I):(g=h,R=c,y=m,F=u,G=d,$=M,ot=I,tt=b)):L>=E?(w=c,X=u,nt=M,Z=b,c>=0?(g=h,R=l,y=m,F=f,G=d,$=_,ot=I,tt=p):(g=l,R=h,y=f,F=m,G=_,$=d,ot=p,tt=I)):(w=h,X=m,nt=d,Z=I,h>=0?(g=l,R=c,y=f,F=u,G=_,$=M,ot=p,tt=b):(g=c,R=l,y=u,F=f,G=M,$=_,ot=b,tt=p)),w===0)return null;let J=g/w,lt=R/w,xt=1/w,Rt=y-J*X,Ot=F-lt*X,pt=G-J*nt,At=$-lt*nt,Lt=ot-J*Z,Gt=tt-lt*Z,Ct=Lt*At-Gt*pt,Bt=Rt*Gt-Ot*Lt,se=pt*Ot-At*Rt;if(s){if(Ct<0||Bt<0||se<0)return null}else if((Ct<0||Bt<0||se<0)&&(Ct>0||Bt>0||se>0))return null;let kt=Ct+Bt+se;if(kt===0)return null;let Qt=xt*(Ct*X+Bt*nt+se*Z);return(kt>0?Qt<0:Qt>0)?null:this.at(Qt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},su=new pe,ps=new Xi,Va=new Yn,ru=new K,Ha=new K,Wa=new K,qa=new K,au=new K,ou=new K,lu=new K,Xa=new Dt,Ya=new Dt,Za=new Dt,Sc=new Ne,Ja=new Ne,cu=new K,$a=new K,ae=class extends ke{constructor(t=new Te,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ja.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Sc.fromBufferAttribute(a[c],e),o?Ja.addScaledVector(Sc,f):Ja.addScaledVector(Sc.sub(n),f))}n.add(Ja)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(Va.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Va,ru)===null||ps.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),ps.copy(t.ray).applyMatrix4(su),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let d=u[_],p=a[d.materialIndex],b=Math.max(d.start,m.start),I=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let S=b,L=I;S<L;S+=3){let E=o.getX(S),g=o.getX(S+1),R=o.getX(S+2);s=Ka(this,p,t,n,c,h,f,E,g,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let d=_,p=M;d<p;d+=3){let b=o.getX(d),I=o.getX(d+1),S=o.getX(d+2);s=Ka(this,a,t,n,c,h,f,b,I,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let d=u[_],p=a[d.materialIndex],b=Math.max(d.start,m.start),I=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let S=b,L=I;S<L;S+=3){let E=S,g=S+1,R=S+2;s=Ka(this,p,t,n,c,h,f,E,g,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let d=_,p=M;d<p;d+=3){let b=d,I=d+1,S=d+2;s=Ka(this,a,t,n,c,h,f,b,I,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Qd(i,t,e,n,s,r,a,o){let l;if(t.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ns,o),l===null)return null;$a.copy(o),$a.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($a);return c<e.near||c>e.far?null:{distance:c,point:$a.clone(),object:i}}function Ka(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ha),i.getVertexAttribute("position",l,Wa),i.getVertexAttribute("position",c,qa);let h=Qd(i,t,e,n,Ha,Wa,qa,cu);if(h){let f=new K;tr.getBarycoord(cu,Ha,Wa,qa,f),s&&(i.getVertexAttribute("uv",o,Xa),i.getVertexAttribute("uv",l,Ya),i.getVertexAttribute("uv",c,Za),h.uv=new Dt().addScaledVector(Xa,f.x).addScaledVector(Ya,f.y).addScaledVector(Za,f.z)),r&&(i.getVertexAttribute("uv1",o,Xa),i.getVertexAttribute("uv1",l,Ya),i.getVertexAttribute("uv1",c,Za),h.uv1=new Dt().addScaledVector(Xa,f.x).addScaledVector(Ya,f.y).addScaledVector(Za,f.z)),a&&(i.getVertexAttribute("normal",o,au),i.getVertexAttribute("normal",l,ou),i.getVertexAttribute("normal",c,lu),h.normal=new K().addScaledVector(au,f.x).addScaledVector(ou,f.y).addScaledVector(lu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new K,materialIndex:0};tr.getNormal(Ha,Wa,qa,u.normal),h.face=u,h.barycoord=f}return h}var Cr=new Ne,hu=new Ne,uu=new Ne,fu=new Ne,Ir=new Ne,ja=new K,bc=new Yn,du=new pe,Tc=new Xi,Pi=class extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ic,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ja),this.boundingBox.expandByPoint(ja)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ja),this.boundingSphere.expandByPoint(ja)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bc.copy(this.boundingSphere),bc.applyMatrix4(s),t.ray.intersectsSphere(bc)!==!1&&(du.copy(s).invert(),Tc.copy(t.ray).applyMatrix4(du),!(this.boundingBox!==null&&Tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Tc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Ir.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Ir),n.x=Ir.x,n.y=Ir.y,n.z=Ir.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ne,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ic?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hf?this.bindMatrixInverse.copy(this.bindMatrix).invert():he("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;hu.fromBufferAttribute(s.attributes.skinIndex,t),uu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Cr.copy(e),e.set(0,0,0,0)):(Cr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Cr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=uu.getComponent(r);if(a!==0){let o=hu.getComponent(r);fu.copy(Cr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(fu,a)}}return e.isVector4&&(e.w=Cr.w),e.applyMatrix4(this.bindMatrixInverse)}},_i=class extends ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},er=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ke,h=Ke,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pu=new pe,tp=new pe,Li=class i{constructor(t=[],e=[]){this.uuid=zi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){he("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new pe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:tp;pu.multiplyMatrices(o,e[r]),pu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new er(e,t,t,Kn,Dn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(he("Skeleton: No bone found with UUID:",r),a=new _i),this.bones.push(a),this.boneInverses.push(new pe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},qr=class extends de{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new pe,mu=new pe,Qa=[],gu=new ai,ep=new pe,Pr=new ae,Lr=new Yn,Jn=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ep)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),gu.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Lr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),mu.multiplyMatrices(n,Gs),Pr.matrixWorld=mu,Pr.raycast(t,Qa);for(let a=0,o=Qa.length;a<o;a++){let l=Qa[a];l.instanceId=r,l.object=this,e.push(l)}Qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new er(new Float32Array(s*this.count),s,this.count,rl,Dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ms=new Yn,np=new Dt(.5,.5),to=new K,Yi=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],_=r[8],M=r[9],d=r[10],p=r[11],b=r[12],I=r[13],S=r[14],L=r[15];if(s[0].setComponents(c-a,m-h,p-_,L-b).normalize(),s[1].setComponents(c+a,m+h,p+_,L+b).normalize(),s[2].setComponents(c+o,m+f,p+M,L+I).normalize(),s[3].setComponents(c-o,m-f,p-M,L-I).normalize(),n)s[4].setComponents(l,u,d,S).normalize(),s[5].setComponents(c-l,m-u,p-d,L-S).normalize();else if(s[4].setComponents(c-l,m-u,p-d,L-S).normalize(),e===Wn)s[5].setComponents(c+l,m+u,p+d,L+S).normalize();else if(e===Zs)s[5].setComponents(l,u,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=np.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xu=new pe,Co=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(xu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zi=class extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Io=new K,Po=new K,_u=new pe,Dr=new Xi,eo=new Yn,wc=new K,yu=new K,Lo=class extends ke{constructor(t=new Te,e=new Zi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Io.fromBufferAttribute(e,s-1),Po.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Io.distanceTo(Po);t.setAttribute("lineDistance",new fe(n,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;_u.copy(s).invert(),Dr.copy(t.ray).applyMatrix4(_u);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let M=m,d=_-1;M<d;M+=c){let p=h.getX(M),b=h.getX(M+1),I=no(this,t,Dr,l,p,b,M);I&&e.push(I)}if(this.isLineLoop){let M=h.getX(_-1),d=h.getX(m),p=no(this,t,Dr,l,M,d,_-1);p&&e.push(p)}}else{let m=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let M=m,d=_-1;M<d;M+=c){let p=no(this,t,Dr,l,M,M+1,M);p&&e.push(p)}if(this.isLineLoop){let M=no(this,t,Dr,l,_-1,m,_-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function no(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Io.fromBufferAttribute(o,s),Po.fromBufferAttribute(o,r),e.distanceSqToSegment(Io,Po,wc,yu)>n)return;wc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wc);if(!(c<t.near||c>t.far))return{distance:c,point:yu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var vu=new K,Mu=new K,oi=class extends Lo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)vu.fromBufferAttribute(e,s),Mu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vu.distanceTo(Mu);t.setAttribute("lineDistance",new fe(n,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Do=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Su=new pe,Uc=new Xi,io=new Yn,so=new K,Xr=class extends ke{constructor(t=new Te,e=new Do){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;Su.copy(s).invert(),Uc.copy(t.ray).applyMatrix4(Su);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=u,M=m;_<M;_++){let d=c.getX(_);so.fromBufferAttribute(f,d),bu(so,d,l,s,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=u,M=m;_<M;_++)so.fromBufferAttribute(f,_),bu(so,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bu(i,t,e,n,s,r,a){let o=Uc.distanceSqToPoint(i);if(o<e){let l=new K;Uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Yr=class extends Sn{constructor(t=[],e=Fi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pn=class extends Sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends Sn{constructor(t,e,n=ci,s,r,a,o=Ke,l=Ke,c,h=gi,f=1){if(h!==gi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zr=class extends Di{constructor(t,e=ci,n=Fi,s,r,a=Ke,o=Ke,l,c=gi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jr=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ue=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function _(M,d,p,b,I,S,L,E,g,R,w){let y=S/g,F=L/R,X=S/2,G=L/2,$=E/2,nt=g+1,ot=R+1,tt=0,Z=0,J=new K;for(let lt=0;lt<ot;lt++){let xt=lt*F-G;for(let Rt=0;Rt<nt;Rt++){let Ot=Rt*y-X;J[M]=Ot*b,J[d]=xt*I,J[p]=$,c.push(J.x,J.y,J.z),J[M]=0,J[d]=0,J[p]=E>0?1:-1,h.push(J.x,J.y,J.z),f.push(Rt/g),f.push(1-lt/R),tt+=1}}for(let lt=0;lt<R;lt++)for(let xt=0;xt<g;xt++){let Rt=u+xt+nt*lt,Ot=u+xt+nt*(lt+1),pt=u+(xt+1)+nt*(lt+1),At=u+(xt+1)+nt*lt;l.push(Rt,Ot,At),l.push(Ot,pt,At),Z+=6}o.addGroup(m,Z,w),m+=Z,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nr=class i extends Te{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,m=2*f+u,_=n*2+r,M=s+1,d=new K,p=new K;for(let b=0;b<=_;b++){let I=0,S=0,L=0,E=0;if(b<=n){let w=b/n,y=w*Math.PI/2;S=-h-t*Math.cos(y),L=t*Math.sin(y),E=-t*Math.cos(y),I=w*f}else if(b<=n+r){let w=(b-n)/r;S=-h+w*e,L=t,E=0,I=f+w*u}else{let w=(b-n-r)/n,y=w*Math.PI/2;S=h+t*Math.sin(y),L=t*Math.cos(y),E=t*Math.sin(y),I=f+u+w*f}let g=Math.max(0,Math.min(1,I/m)),R=0;b===0?R=-.5/s:b===_&&(R=.5/s);for(let w=0;w<=s;w++){let y=w/s,F=y*Math.PI*2,X=Math.sin(F),G=Math.cos(F);p.x=-L*G,p.y=S,p.z=L*X,o.push(p.x,p.y,p.z),d.set(-L*G,E,L*X),d.normalize(),l.push(d.x,d.y,d.z),c.push(y+R,g)}if(b>0){let w=(b-1)*M;for(let y=0;y<s;y++){let F=w+y,X=w+y+1,G=b*M+y,$=b*M+y+1;a.push(F,X,G),a.push(X,$,G)}}}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Bn=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new K,h=new Dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xn=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],_=0,M=[],d=n/2,p=0;b(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(m,2));function b(){let S=new K,L=new K,E=0,g=(e-t)/n;for(let R=0;R<=r;R++){let w=[],y=R/r,F=y*(e-t)+t;for(let X=0;X<=s;X++){let G=X/s,$=G*l+o,nt=Math.sin($),ot=Math.cos($);L.x=F*nt,L.y=-y*n+d,L.z=F*ot,f.push(L.x,L.y,L.z),S.set(nt,g,ot).normalize(),u.push(S.x,S.y,S.z),m.push(G,1-y),w.push(_++)}M.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let y=M[w][R],F=M[w+1][R],X=M[w+1][R+1],G=M[w][R+1];(t>0||w!==0)&&(h.push(y,F,G),E+=3),(e>0||w!==r-1)&&(h.push(F,X,G),E+=3)}c.addGroup(p,E,0),p+=E}function I(S){let L=_,E=new Dt,g=new K,R=0,w=S===!0?t:e,y=S===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,d*y,0),u.push(0,y,0),m.push(.5,.5),_++;let F=_;for(let X=0;X<=s;X++){let $=X/s*l+o,nt=Math.cos($),ot=Math.sin($);g.x=w*ot,g.y=d*y,g.z=w*nt,f.push(g.x,g.y,g.z),u.push(0,y,0),E.x=nt*.5+.5,E.y=ot*.5*y+.5,m.push(E.x,E.y),_++}for(let X=0;X<s;X++){let G=L+X,$=F+X;S===!0?h.push($,$+1,G):h.push($+1,$,G),R+=3}c.addGroup(p,R,S===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class i extends xn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Dt:new K);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new K,s=[],r=[],a=[],o=new K,l=new pe;for(let m=0;m<=t;m++){let _=m/t;s[m]=this.getTangentAt(_,new K)}r[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Ee(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ee(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*f+this.aX,c=u*f+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},No=class extends ir{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Tu=new K,wu=new K,Ac=new mh,Ec=new mh,Rc=new mh,Uo=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),c=wu);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(u),m),d=Math.pow(u.distanceToSquared(h),m);M<1e-4&&(M=1),_<1e-4&&(_=M),d<1e-4&&(d=M),Ac.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,_,M,d),Ec.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,_,M,d),Rc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,_,M,d)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ec.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Rc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ac.calc(l),Ec.calc(l),Rc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Au(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function ip(i,t){let e=1-i;return e*e*t}function sp(i,t){return 2*(1-i)*i*t}function rp(i,t){return i*i*t}function Ur(i,t,e,n){return ip(i,t)+sp(i,e)+rp(i,n)}function ap(i,t){let e=1-i;return e*e*e*t}function op(i,t){let e=1-i;return 3*e*e*i*t}function lp(i,t){return 3*(1-i)*i*i*t}function cp(i,t){return i*i*i*t}function Fr(i,t,e,n,s){return ap(i,t)+op(i,e)+lp(i,n)+cp(i,s)}var $r=class extends zn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends zn{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y),Fr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kr=class extends zn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends zn{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends zn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,s.x,r.x,a.x),Ur(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends zn{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,s.x,r.x,a.x),Ur(t,s.y,r.y,a.y),Ur(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Au(o,l.x,c.x,h.x,f.x),Au(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Fc=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:Uo,CubicBezierCurve:$r,CubicBezierCurve3:Fo,EllipseCurve:ir,LineCurve:Kr,LineCurve3:Oo,QuadraticBezierCurve:jr,QuadraticBezierCurve3:Bo,SplineCurve:Qr}),zo=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ta=class extends zo{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Kr(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new jr(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new $r(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ir(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$i=class extends ta{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ta().fromJSON(s))}return this}};function hp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=mp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let m=i[u],_=i[u+1];m<o&&(o=m),_<l&&(l=_),m>h&&(h=m),_>f&&(f=_)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ea(r,a,e,o,l,c,0),a}function Rf(i,t,e,n,s){let r;if(s===Ap(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Eu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Eu(a/n|0,i[a],i[a+1],r);return r&&sr(r,r.next)&&(ia(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||$e(e.prev,e,e.next)===0)){if(ia(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ea(i,t,e,n,s,r,a){if(!i)return;!a&&r&&vp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?fp(i,n,s,r):up(i)){t.push(l.i,i.i,c.i),ia(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=dp(xs(i),t),ea(i,t,e,n,s,r,2)):a===2&&pp(i,t,e,n,s,r):ea(xs(i),t,e,n,s,r,1);break}}}function up(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),m=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=f&&_.y<=m&&Nr(s,o,r,l,a,c,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function fp(i,t,e,n){let s=i.prev,r=i,a=i.next;if($e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,m=Math.min(o,l,c),_=Math.min(h,f,u),M=Math.max(o,l,c),d=Math.max(h,f,u),p=Oc(m,_,t,e,n),b=Oc(M,d,t,e,n),I=i.prevZ,S=i.nextZ;for(;I&&I.z>=p&&S&&S.z<=b;){if(I.x>=m&&I.x<=M&&I.y>=_&&I.y<=d&&I!==s&&I!==a&&Nr(o,h,l,f,c,u,I.x,I.y)&&$e(I.prev,I,I.next)>=0||(I=I.prevZ,S.x>=m&&S.x<=M&&S.y>=_&&S.y<=d&&S!==s&&S!==a&&Nr(o,h,l,f,c,u,S.x,S.y)&&$e(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;I&&I.z>=p;){if(I.x>=m&&I.x<=M&&I.y>=_&&I.y<=d&&I!==s&&I!==a&&Nr(o,h,l,f,c,u,I.x,I.y)&&$e(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;S&&S.z<=b;){if(S.x>=m&&S.x<=M&&S.y>=_&&S.y<=d&&S!==s&&S!==a&&Nr(o,h,l,f,c,u,S.x,S.y)&&$e(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function dp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!sr(n,s)&&If(n,e,e.next,s)&&na(n,s)&&na(s,n)&&(t.push(n.i,e.i,s.i),ia(e),ia(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function pp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bp(a,o)){let l=Pf(a,o);a=xs(a,a.next),l=xs(l,l.next),ea(a,t,e,n,s,r,0),ea(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function mp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Rf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Sp(c))}s.sort(gp);for(let r=0;r<s.length;r++)e=xp(s[r],e);return e}function gp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function xp(i,t){let e=_p(i,t);if(!e)return t;let n=Pf(e,i);return xs(n,n.next),xs(e,e.next)}function _p(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(sr(i,e))return e;do{if(sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Cf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);na(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&yp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function yp(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function vp(i,t,e,n){let s=i;do s.z===0&&(s.z=Oc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mp(s)}function Mp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Oc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Sp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Nr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Cf(i,t,e,n,s,r,a,o)}function bp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Tp(i,t)&&(na(i,t)&&na(t,i)&&wp(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||sr(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function If(i,t,e,n){let s=ao($e(i,t,e)),r=ao($e(i,t,n)),a=ao($e(e,n,i)),o=ao($e(e,n,t));return!!(s!==r&&a!==o||s===0&&ro(i,e,t)||r===0&&ro(i,n,t)||a===0&&ro(e,i,n)||o===0&&ro(e,t,n))}function ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ao(i){return i>0?1:i<0?-1:0}function Tp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&If(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function na(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function wp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pf(i,t){let e=Bc(i.i,i.x,i.y),n=Bc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Eu(i,t,e,n){let s=Bc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ap(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zc=class{static triangulate(t,e,n=2){return hp(t,e,n)}},mi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ru(t),Cu(n,t);let a=t.length;e.forEach(Ru);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Cu(n,e[l]);let o=zc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ru(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Cu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var sa=class i extends Te{constructor(t=new $i([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:m-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Ep,I,S=!1,L,E,g,R;if(p){I=p.getSpacedPoints(h),S=!0,u=!1;let wt=p.isCatmullRomCurve3?p.closed:!1;L=p.computeFrenetFrames(h,wt),E=new K,g=new K,R=new K}u||(d=0,m=0,_=0,M=0);let w=o.extractPoints(c),y=w.shape,F=w.holes;!mi.isClockWise(y)&&(y=y.reverse());for(let wt=0,Ut=F.length;wt<Ut;wt++){let It=F[wt];mi.isClockWise(It)&&(F[wt]=It.reverse())}function G(wt){let It=10000000000000001e-36,Yt=wt[0];for(let zt=1;zt<=wt.length;zt++){let Zt=zt%wt.length,ut=wt[Zt],_t=ut.x-Yt.x,ft=ut.y-Yt.y,W=_t*_t+ft*ft,A=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(Yt.x),Math.abs(Yt.y)),ht=It*A*A;if(W<=ht){wt.splice(Zt,1),zt--;continue}Yt=ut}}G(y),F.forEach(G);let $=F.length,nt=y;for(let wt=0;wt<$;wt++){let Ut=F[wt];y=y.concat(Ut)}function ot(wt,Ut,It){return Ut||ue("ExtrudeGeometry: vec does not exist"),wt.clone().addScaledVector(Ut,It)}let tt=y.length;function Z(wt,Ut,It){let Yt,zt,Zt,ut=wt.x-Ut.x,_t=wt.y-Ut.y,ft=It.x-wt.x,W=It.y-wt.y,A=ut*ut+_t*_t,ht=ut*W-_t*ft;if(Math.abs(ht)>Number.EPSILON){let vt=Math.sqrt(A),mt=Math.sqrt(ft*ft+W*W),gt=Ut.x-_t/vt,re=Ut.y+ut/vt,Vt=It.x-W/mt,Ft=It.y+ft/mt,D=((Vt-gt)*W-(Ft-re)*ft)/(ut*W-_t*ft);Yt=gt+ut*D-wt.x,zt=re+_t*D-wt.y;let T=Yt*Yt+zt*zt;if(T<=2)return new Dt(Yt,zt);Zt=Math.sqrt(T/2)}else{let vt=!1;ut>Number.EPSILON?ft>Number.EPSILON&&(vt=!0):ut<-Number.EPSILON?ft<-Number.EPSILON&&(vt=!0):Math.sign(_t)===Math.sign(W)&&(vt=!0),vt?(Yt=-_t,zt=ut,Zt=Math.sqrt(A)):(Yt=ut,zt=_t,Zt=Math.sqrt(A/2))}return new Dt(Yt/Zt,zt/Zt)}let J=[];for(let wt=0,Ut=nt.length,It=Ut-1,Yt=wt+1;wt<Ut;wt++,It++,Yt++)It===Ut&&(It=0),Yt===Ut&&(Yt=0),J[wt]=Z(nt[wt],nt[It],nt[Yt]);let lt=[],xt,Rt=J.concat();for(let wt=0,Ut=$;wt<Ut;wt++){let It=F[wt];xt=[];for(let Yt=0,zt=It.length,Zt=zt-1,ut=Yt+1;Yt<zt;Yt++,Zt++,ut++)Zt===zt&&(Zt=0),ut===zt&&(ut=0),xt[Yt]=Z(It[Yt],It[Zt],It[ut]);lt.push(xt),Rt=Rt.concat(xt)}let Ot;if(d===0)Ot=mi.triangulateShape(nt,F);else{let wt=[],Ut=[];for(let It=0;It<d;It++){let Yt=It/d,zt=m*Math.cos(Yt*Math.PI/2),Zt=_*Math.sin(Yt*Math.PI/2)+M;for(let ut=0,_t=nt.length;ut<_t;ut++){let ft=ot(nt[ut],J[ut],Zt);Bt(ft.x,ft.y,-zt),Yt===0&&wt.push(ft)}for(let ut=0,_t=$;ut<_t;ut++){let ft=F[ut];xt=lt[ut];let W=[];for(let A=0,ht=ft.length;A<ht;A++){let vt=ot(ft[A],xt[A],Zt);Bt(vt.x,vt.y,-zt),Yt===0&&W.push(vt)}Yt===0&&Ut.push(W)}}Ot=mi.triangulateShape(wt,Ut)}let pt=Ot.length,At=_+M;for(let wt=0;wt<tt;wt++){let Ut=u?ot(y[wt],Rt[wt],At):y[wt];S?(g.copy(L.normals[0]).multiplyScalar(Ut.x),E.copy(L.binormals[0]).multiplyScalar(Ut.y),R.copy(I[0]).add(g).add(E),Bt(R.x,R.y,R.z)):Bt(Ut.x,Ut.y,0)}for(let wt=1;wt<=h;wt++)for(let Ut=0;Ut<tt;Ut++){let It=u?ot(y[Ut],Rt[Ut],At):y[Ut];S?(g.copy(L.normals[wt]).multiplyScalar(It.x),E.copy(L.binormals[wt]).multiplyScalar(It.y),R.copy(I[wt]).add(g).add(E),Bt(R.x,R.y,R.z)):Bt(It.x,It.y,f/h*wt)}for(let wt=d-1;wt>=0;wt--){let Ut=wt/d,It=m*Math.cos(Ut*Math.PI/2),Yt=_*Math.sin(Ut*Math.PI/2)+M;for(let zt=0,Zt=nt.length;zt<Zt;zt++){let ut=ot(nt[zt],J[zt],Yt);Bt(ut.x,ut.y,f+It)}for(let zt=0,Zt=F.length;zt<Zt;zt++){let ut=F[zt];xt=lt[zt];for(let _t=0,ft=ut.length;_t<ft;_t++){let W=ot(ut[_t],xt[_t],Yt);S?Bt(W.x,W.y+I[h-1].y,I[h-1].x+It):Bt(W.x,W.y,f+It)}}}Lt(),Gt();function Lt(){let wt=s.length/3;if(u){let Ut=0,It=tt*Ut;for(let Yt=0;Yt<pt;Yt++){let zt=Ot[Yt];se(zt[2]+It,zt[1]+It,zt[0]+It)}Ut=h+d*2,It=tt*Ut;for(let Yt=0;Yt<pt;Yt++){let zt=Ot[Yt];se(zt[0]+It,zt[1]+It,zt[2]+It)}}else{for(let Ut=0;Ut<pt;Ut++){let It=Ot[Ut];se(It[2],It[1],It[0])}for(let Ut=0;Ut<pt;Ut++){let It=Ot[Ut];se(It[0]+tt*h,It[1]+tt*h,It[2]+tt*h)}}n.addGroup(wt,s.length/3-wt,0)}function Gt(){let wt=s.length/3,Ut=0;Ct(nt,Ut),Ut+=nt.length;for(let It=0,Yt=F.length;It<Yt;It++){let zt=F[It];Ct(zt,Ut),Ut+=zt.length}n.addGroup(wt,s.length/3-wt,1)}function Ct(wt,Ut){let It=wt.length;for(;--It>=0;){let Yt=It,zt=It-1;zt<0&&(zt=wt.length-1);for(let Zt=0,ut=h+d*2;Zt<ut;Zt++){let _t=tt*Zt,ft=tt*(Zt+1),W=Ut+Yt+_t,A=Ut+zt+_t,ht=Ut+zt+ft,vt=Ut+Yt+ft;kt(W,A,ht,vt)}}}function Bt(wt,Ut,It){l.push(wt),l.push(Ut),l.push(It)}function se(wt,Ut,It){Qt(wt),Qt(Ut),Qt(It);let Yt=s.length/3,zt=b.generateTopUV(n,s,Yt-3,Yt-2,Yt-1);le(zt[0]),le(zt[1]),le(zt[2])}function kt(wt,Ut,It,Yt){Qt(wt),Qt(Ut),Qt(Yt),Qt(Ut),Qt(It),Qt(Yt);let zt=s.length/3,Zt=b.generateSideWallUV(n,s,zt-6,zt-3,zt-2,zt-1);le(Zt[0]),le(Zt[1]),le(Zt[3]),le(Zt[1]),le(Zt[2]),le(Zt[3])}function Qt(wt){s.push(l[wt*3+0]),s.push(l[wt*3+1]),s.push(l[wt*3+2])}function le(wt){r.push(wt.x),r.push(wt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fc[s.type]().fromJSON(s)),new i(n,t.options)}},Ep={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Dt(r,a),new Dt(o,l),new Dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],m=t[s*3+1],_=t[s*3+2],M=t[r*3],d=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Dt(a,1-l),new Dt(c,1-f),new Dt(u,1-_),new Dt(M,1-p)]:[new Dt(o,1-l),new Dt(h,1-f),new Dt(m,1-_),new Dt(d,1-p)]}};function Rp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var en=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,m=[],_=[],M=[],d=[];for(let p=0;p<h;p++){let b=p*u-a;for(let I=0;I<c;I++){let S=I*f-r;_.push(S,-b,0),M.push(0,0,1),d.push(I/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let I=b+c*p,S=b+c*(p+1),L=b+1+c*(p+1),E=b+1+c*p;m.push(I,S,E),m.push(S,L,E)}this.setIndex(m),this.setAttribute("position",new fe(_,3)),this.setAttribute("normal",new fe(M,3)),this.setAttribute("uv",new fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ki=class i extends Te{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,m=new K,_=new Dt;for(let M=0;M<=s;M++){for(let d=0;d<=n;d++){let p=r+d/n*a;m.x=f*Math.cos(p),m.y=f*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,h.push(_.x,_.y)}f+=u}for(let M=0;M<s;M++){let d=M*(n+1);for(let p=0;p<n;p++){let b=p+d,I=b,S=b+n+1,L=b+n+2,E=b+1;o.push(I,S,E),o.push(S,L,E)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ra=class i extends Te{constructor(t=new $i([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(a,2));function c(h){let f=s.length/3,u=h.extractPoints(e),m=u.shape,_=u.holes;mi.isClockWise(m)===!1&&(m=m.reverse());for(let d=0,p=_.length;d<p;d++){let b=_[d];mi.isClockWise(b)===!0&&(_[d]=b.reverse())}let M=mi.triangulateShape(m,_);for(let d=0,p=_.length;d<p;d++){let b=_[d];m=m.concat(b)}for(let d=0,p=m.length;d<p;d++){let b=m[d];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let d=0,p=M.length;d<p;d++){let b=M[d],I=b[0]+f,S=b[1]+f,L=b[2]+f;n.push(I,S,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Cp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Cp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var je=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new K,u=new K,m=[],_=[],M=[],d=[];for(let p=0;p<=n;p++){let b=[],I=p/n,S=a+I*o,L=t*Math.cos(S),E=Math.sqrt(t*t-L*L),g=0;p===0&&a===0?g=.5/e:p===n&&l===Math.PI&&(g=-.5/e);for(let R=0;R<=e;R++){let w=R/e,y=s+w*r;f.x=-E*Math.cos(y),f.y=L,f.z=E*Math.sin(y),_.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),d.push(w+g,1-I),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let I=h[p][b+1],S=h[p][b],L=h[p+1][b],E=h[p+1][b+1];(p!==0||a>0)&&m.push(I,S,E),(p!==n-1||l<Math.PI)&&m.push(S,L,E)}this.setIndex(m),this.setAttribute("position",new fe(_,3)),this.setAttribute("normal",new fe(M,3)),this.setAttribute("uv",new fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var aa=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new K,m=new K,_=new K;for(let M=0;M<=n;M++){let d=a+M/n*o;for(let p=0;p<=s;p++){let b=p/s*r;m.x=(t+e*Math.cos(d))*Math.cos(b),m.y=(t+e*Math.cos(d))*Math.sin(b),m.z=e*Math.sin(d),c.push(m.x,m.y,m.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),_.subVectors(m,u).normalize(),h.push(_.x,_.y,_.z),f.push(p/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let d=1;d<=s;d++){let p=(s+1)*M+d-1,b=(s+1)*(M-1)+d-1,I=(s+1)*(M-1)+d,S=(s+1)*M+d;l.push(p,b,S),l.push(b,I,S)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Iu(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Iu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ip(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Lf={clone:Ts,merge:bn},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ko=class extends kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Re=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},un=class extends Re{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ni=class extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Go=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dc:r=t,o=2*e-n;break;case Nc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:a=t,l=2*n-e;break;case Nc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),M=_*_,d=M*_,p=-u*d+2*u*M-u*_,b=(1+u)*d+(-1.5-2*u)*M+(-.5+u)*_+1,I=(-1-m)*d+(1.5+m)*M+.5*_,S=m*d-m*M;for(let L=0;L!==o;++L)r[L]=p*a[h+L]+b*a[c+L]+I*a[l+L]+S*a[f+L];return r}},Wo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},qo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xo=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(s-e),M=1-_;for(let d=0;d!==o;++d)r[d]=a[c+d]*M+a[l+d]*_;return r}let u=o*2,m=t-1;for(let _=0;_!==o;++_){let M=a[c+_],d=a[l+_],p=m*u+_*2,b=f[p],I=f[p+1],S=t*u+_*2,L=h[S],E=h[S+1],g=Np(n,e,b,L,s);r[_]=Df(g,M,I,E,d)}return r}};function Df(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Dp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Np(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Df(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Dp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oo(t.settings)&&(n.settings={inTangents:Vs(t.settings.inTangents,Array),outTangents:Vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case bo:e=this.InterpolantFactoryMethodLinear;break;case uo:e=this.InterpolantFactoryMethodSmooth;break;case Pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oo(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oo(this.settings)&&(Lu(this.settings.inTangents,t),Lu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ue("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Nd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,m=f+n;for(let _=0;_!==n;++_){let M=e[f+_];if(M!==e[u+_]||M!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=bo;var Qi=class extends Gn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Or;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="color";var Zo=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="number";var Jo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},oa=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Gn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Or;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="vector";var po={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Du(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Du(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Du(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ko=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new Ko,rr=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=new WeakMap,jo=class extends rr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=po.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Hs.get(a);f===void 0&&(f=[],Hs.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Js("img");function l(){h(),e&&e(this);let f=Hs.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onLoad&&m.onLoad(this)}Hs.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),po.remove(`image:${t}`);let u=Hs.get(this)||[];for(let m=0;m<u.length;m++){let _=u[m];_.onError&&_.onError(f)}Hs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),po.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ui=class extends rr{constructor(t){super(t)}load(t,e,n,s){let r=new Sn,a=new jo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ar=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},yi=class extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cc=new pe,Nu=new K,Uu=new K,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nu),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lo=new K,co=new On,di=new K,ca=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(lo,co,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wi=new K,Fu=new Dt,Ou=new Dt,Mn=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ql*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(Ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Ou),e.subVectors(Ou,Fu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ql*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kc=class extends la{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},es=class extends ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_s=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gc=class extends la{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cn=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Gc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ws=-90,qs=1,or=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Ws,qs,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Ws,qs,t,e);r.layers=this.layers,this.add(r);let a=new Mn(Ws,qs,t,e);a.layers=this.layers,this.add(a);let o=new Mn(Ws,qs,t,e);o.layers=this.layers,this.add(o);let l=new Mn(Ws,qs,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Ws,qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Qo=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xh="\\[\\]\\.:\\/",Up=new RegExp("["+xh+"]","g"),_h="[^"+xh+"]",Fp="[^"+xh.replace("\\.","")+"]",Op=/((?:WC+[\/:])*)/.source.replace("WC",_h),Bp=/(WCOD+)?/.source.replace("WCOD",Fp),zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),kp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),Gp=new RegExp("^"+Op+Bp+zp+kp+"$"),Vp=["material","materials","bones","map"],ho=["__proto__","constructor","prototype"],Vc=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Up,"")}static parseTrackName(t){let e=Gp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(ho.includes(n)||ho.includes(e.objectIndex)||ho.includes(s)||ho.includes(r)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Vc;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ly=new Float32Array(1);var Bu=new pe,ys=class{constructor(t,e,n=0,s=1/0){this.ray=new Xi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ue("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(t,e=!0,n=[]){return Hc(t,this,n,e),n.sort(zu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Hc(t[s],this,n,e);return n.sort(zu),n}};function zu(i,t){return i.distance-t.distance}function Hc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Hc(r[a],t,e,!0)}}var Wc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function yh(i,t,e,n){let s=Hp(n);switch(e){case lh:return i*t;case rl:return i*t/s.components*s.byteLength;case al:return i*t/s.components*s.byteLength;case rs:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case ch:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case fl:return Math.max(i,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case dl:case pl:case gl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:case xa:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _a:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hp(i){switch(i){case Ln:case sh:return{byteLength:1,components:1};case cr:case rh:case Vn:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case ci:case nl:case Dn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qp(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let _=1;_<u.length;_++){let M=u[m],d=u[_];d.start<=M.start+M.count+1?M.count=Math.max(M.count,d.start+d.count-M.start):(++m,u[m]=d)}u.length=m+1;for(let _=0,M=u.length;_<M;_++){let d=u[_];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yp=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,am=`#ifdef USE_BUMPMAP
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mm=`#define PI 3.141592653589793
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
} // validated`,gm=`vec3 transformedNormal = objectNormal;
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
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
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
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Om=`#ifdef USE_ANISOTROPY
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vm=`PhysicalMaterial material;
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
#endif`,Hm=`uniform sampler2D dfgLUT;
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
}`,Wm=`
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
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
#endif`,a0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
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
#endif`,l0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p0=`#ifdef USE_NORMALMAP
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
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I0=`float getShadowMask() {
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
}`,P0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform float backgroundBlurriness;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
}`,Q0=`#define DISTANCE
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
}`,tg=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#define LAMBERT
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
}`,lg=`#define LAMBERT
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
}`,cg=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,fg=`#define NORMAL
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
}`,dg=`#define PHONG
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
}`,pg=`#define PHONG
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
}`,xg=`#define TOON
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
}`,_g=`#define TOON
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
}`,yg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,bg=`uniform float rotation;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Xp,alphahash_pars_fragment:Yp,alphamap_fragment:Zp,alphamap_pars_fragment:Jp,alphatest_fragment:$p,alphatest_pars_fragment:Kp,aomap_fragment:jp,aomap_pars_fragment:Qp,batching_pars_vertex:tm,batching_vertex:em,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:am,clipping_planes_fragment:om,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:cm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:fm,color_pars_vertex:dm,color_vertex:pm,common:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:xm,displacementmap_vertex:_m,emissivemap_fragment:ym,emissivemap_pars_fragment:vm,colorspace_fragment:Mm,colorspace_pars_fragment:Sm,envmap_fragment:bm,envmap_common_pars_fragment:Tm,envmap_pars_fragment:wm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Om,envmap_vertex:Em,fog_vertex:Rm,fog_pars_vertex:Cm,fog_fragment:Im,fog_pars_fragment:Pm,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Dm,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Um,lights_pars_begin:Fm,lights_toon_fragment:Bm,lights_toon_pars_fragment:zm,lights_phong_fragment:km,lights_phong_pars_fragment:Gm,lights_physical_fragment:Vm,lights_physical_pars_fragment:Hm,lights_fragment_begin:Wm,lights_fragment_maps:qm,lights_fragment_end:Xm,lightprobes_pars_fragment:Ym,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:$m,logdepthbuf_vertex:Km,map_fragment:jm,map_pars_fragment:Qm,map_particle_fragment:t0,map_particle_pars_fragment:e0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:s0,morphcolor_vertex:r0,morphnormal_vertex:a0,morphtarget_pars_vertex:o0,morphtarget_vertex:l0,normal_fragment_begin:c0,normal_fragment_maps:h0,normal_pars_fragment:u0,normal_pars_vertex:f0,normal_vertex:d0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:_0,opaque_fragment:y0,packing:v0,premultiplied_alpha_fragment:M0,project_vertex:S0,dithering_fragment:b0,dithering_pars_fragment:T0,roughnessmap_fragment:w0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:E0,shadowmap_pars_vertex:R0,shadowmap_vertex:C0,shadowmask_pars_fragment:I0,skinbase_vertex:P0,skinning_pars_vertex:L0,skinning_vertex:D0,skinnormal_vertex:N0,specularmap_fragment:U0,specularmap_pars_fragment:F0,tonemapping_fragment:O0,tonemapping_pars_fragment:B0,transmission_fragment:z0,transmission_pars_fragment:k0,uv_pars_fragment:G0,uv_pars_vertex:V0,uv_vertex:H0,worldpos_vertex:W0,background_vert:q0,background_frag:X0,backgroundCube_vert:Y0,backgroundCube_frag:Z0,cube_vert:J0,cube_frag:$0,depth_vert:K0,depth_frag:j0,distance_vert:Q0,distance_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:ag,meshlambert_vert:og,meshlambert_frag:lg,meshmatcap_vert:cg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:fg,meshphong_vert:dg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:xg,meshtoon_frag:_g,points_vert:yg,points_frag:vg,shadow_vert:Mg,shadow_frag:Sg,sprite_vert:bg,sprite_frag:Tg},Sa=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ms});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=En),new or(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new or(1,10,null),this._boxMesh=new ae(new Ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fi||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wl(i,t,e){return new Sa(i,{minFilter:Oi,generateMipmaps:t,type:Vn,colorSpace:Br,depthBuffer:e})}function ur(i,t,e){return new kn({name:i,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:nn,blending:Ms,depthTest:!1,depthWrite:!1})}function Uf(i){return ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ff(i){return ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wg=256,Of=256,Ag=512,Sh=class{constructor(t){this._cubeMapGenerator=new Hl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(zl(6/r),16),wg),o=Math.min(2*a,Of),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wl(a,!1,!1),n.texture.minFilter=En);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Eg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fi||t.mapping===ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(zl(s),Of),Ag);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Eg(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var jt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Si={basic:{uniforms:bn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:bn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:bn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:bn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:bn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:bn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:bn([jt.points,jt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:bn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:bn([jt.common,jt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:bn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:bn([jt.sprite,jt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:bn([jt.common,jt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:bn([jt.lights,jt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Si.physical={uniforms:bn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Gl={r:0,b:0,g:0},Rg=new pe,id=new _e;id.set(-1,0,0,0,1,0,0,0,1);function Cg(i,t,e,n,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,_=null;function M(L){let E=L.isScene===!0?L.background:null;if(E&&E.isTexture){let g=E.mapping;(g===Fi||g===ss||g===ua||g===fa)&&L.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=d(L):E=t.get(E)}return E}function d(L){let E=L.background,g=m.get(L);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(L,g));let R=L.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==R){let w=E.image;if(!(w&&(E.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;_===null&&(_=new Sh(i)),g.renderTarget=_.fromTexture(E,R,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=R}return g.renderTarget.texture}function p(L){let E=!1,g=M(L);g===null?I(a,o):g&&g.isColor&&(I(g,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(L,E){let g=M(E);g&&g.isCubeTexture?(c===void 0&&(c=new ae(new Ue(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ts(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(id),c.material.toneMapped=Ce.getTransfer(g.colorSpace)!==Be,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ae(new en(2,2),new kn({name:"BackgroundMaterial",uniforms:Ts(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(g.colorSpace)!==Be,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function I(L,E){L.getRGB(Gl,gh(i)),e.buffers.color.setClear(Gl.r,Gl.g,Gl.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(L,E=1){a.set(L),o=E,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,I(a,o)},render:p,addToRenderList:b,dispose:S}}function Ig(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(F,X,G,$,nt){let ot=!1,tt=f(F,$,G,X);r!==tt&&(r=tt,c(r.object)),ot=m(F,$,G,nt),ot&&_(F,$,G,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ot||a)&&(a=!1,S(F,X,G,$),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,X,G,$){let nt=$.wireframe===!0,ot=n[X.id];ot===void 0&&(ot={},n[X.id]=ot);let tt=F.isInstancedMesh===!0?F.id:0,Z=ot[tt];Z===void 0&&(Z={},ot[tt]=Z);let J=Z[G.id];J===void 0&&(J={},Z[G.id]=J);let lt=J[nt];return lt===void 0&&(lt=u(l()),J[nt]=lt),lt}function u(F){let X=[],G=[],$=[];for(let nt=0;nt<e;nt++)X[nt]=0,G[nt]=0,$[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:G,attributeDivisors:$,object:F,attributes:{},index:null}}function m(F,X,G,$){let nt=r.attributes,ot=X.attributes,tt=0,Z=G.getAttributes();for(let J in Z)if(Z[J].location>=0){let xt=nt[J],Rt=ot[J];if(Rt===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(Rt=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(Rt=F.instanceColor)),xt===void 0||xt.attribute!==Rt||Rt&&xt.data!==Rt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==$}function _(F,X,G,$){let nt={},ot=X.attributes,tt=0,Z=G.getAttributes();for(let J in Z)if(Z[J].location>=0){let xt=ot[J];xt===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(xt=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(xt=F.instanceColor));let Rt={};Rt.attribute=xt,xt&&xt.data&&(Rt.data=xt.data),nt[J]=Rt,tt++}r.attributes=nt,r.attributesNum=tt,r.index=$}function M(){let F=r.newAttributes;for(let X=0,G=F.length;X<G;X++)F[X]=0}function d(F){p(F,0)}function p(F,X){let G=r.newAttributes,$=r.enabledAttributes,nt=r.attributeDivisors;G[F]=1,$[F]===0&&(i.enableVertexAttribArray(F),$[F]=1),nt[F]!==X&&(i.vertexAttribDivisor(F,X),nt[F]=X)}function b(){let F=r.newAttributes,X=r.enabledAttributes;for(let G=0,$=X.length;G<$;G++)X[G]!==F[G]&&(i.disableVertexAttribArray(G),X[G]=0)}function I(F,X,G,$,nt,ot,tt){tt===!0?i.vertexAttribIPointer(F,X,G,nt,ot):i.vertexAttribPointer(F,X,G,$,nt,ot)}function S(F,X,G,$){M();let nt=$.attributes,ot=G.getAttributes(),tt=X.defaultAttributeValues;for(let Z in ot){let J=ot[Z];if(J.location>=0){let lt=nt[Z];if(lt===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(lt=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(lt=F.instanceColor)),lt!==void 0){let xt=lt.normalized,Rt=lt.itemSize,Ot=t.get(lt);if(Ot===void 0)continue;let pt=Ot.buffer,At=Ot.type,Lt=Ot.bytesPerElement,Gt=At===i.INT||At===i.UNSIGNED_INT||lt.gpuType===nl;if(lt.isInterleavedBufferAttribute){let Ct=lt.data,Bt=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,se=lt.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let kt=0;kt<J.locationSize;kt++)p(J.location+kt,Ct.meshPerAttribute);F.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let kt=0;kt<J.locationSize;kt++)d(J.location+kt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let kt=0;kt<J.locationSize;kt++)I(J.location+kt,Rt/J.locationSize,At,xt,Bt*Lt,(se+Rt/J.locationSize*kt)*Lt,Gt)}else{if(lt.isInstancedBufferAttribute){for(let Ct=0;Ct<J.locationSize;Ct++)p(J.location+Ct,lt.meshPerAttribute);F.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ct=0;Ct<J.locationSize;Ct++)d(J.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Ct=0;Ct<J.locationSize;Ct++)I(J.location+Ct,Rt/J.locationSize,At,xt,Rt*Lt,Rt/J.locationSize*Ct*Lt,Gt)}}else if(tt!==void 0){let xt=tt[Z];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(J.location,xt);break;case 3:i.vertexAttrib3fv(J.location,xt);break;case 4:i.vertexAttrib4fv(J.location,xt);break;default:i.vertexAttrib1fv(J.location,xt)}}}}b()}function L(){w();for(let F in n){let X=n[F];for(let G in X){let $=X[G];for(let nt in $){let ot=$[nt];for(let tt in ot)h(ot[tt].object),delete ot[tt];delete $[nt]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let X=n[F.id];for(let G in X){let $=X[G];for(let nt in $){let ot=$[nt];for(let tt in ot)h(ot[tt].object),delete ot[tt];delete $[nt]}}delete n[F.id]}function g(F){for(let X in n){let G=n[X];for(let $ in G){let nt=G[$];if(nt[F.id]===void 0)continue;let ot=nt[F.id];for(let tt in ot)h(ot[tt].object),delete ot[tt];delete nt[F.id]}}}function R(F){for(let X in n){let G=n[X],$=F.isInstancedMesh===!0?F.id:0,nt=G[$];if(nt!==void 0){for(let ot in nt){let tt=nt[ot];for(let Z in tt)h(tt[Z].object),delete tt[Z];delete nt[ot]}delete G[$],Object.keys(G).length===0&&delete n[X]}}}function w(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfObject:R,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:d,disableUnusedAttributes:b}}function Pg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Lg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Kn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let R=g===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Ln&&g!==Dn&&!R&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(he("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:b,maxVaryings:I,maxFragmentUniforms:S,maxSamples:L,samples:E}}function Dg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new An,o=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let _=f.clippingPlanes,M=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!d)r?h(null):c();else{let b=r?0:n,I=b*4,S=p.clippingState||null;l.value=S,S=h(_,u,I,m);for(let L=0;L!==I;++L)S[L]=e[L];p.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,_){let M=f!==null?f.length:0,d=null;if(M!==0){if(d=l.value,_!==!0||d===null){let p=m+M*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(d===null||d.length<p)&&(d=new Float32Array(p));for(let I=0,S=m;I!==M;++I,S+=4)a.copy(f[I]).applyMatrix4(b,o),a.normal.toArray(d,S),d[S+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,d}}var Bf=256,Ng=3,Ug=20,sd=256,rd=16,Fg=3,Og=new K,Bg=new $t,jn=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Og}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Bg));let d=new or(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=_,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bf,zl(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===ss?this._setSize(t.image.length===0?Bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wl(t,!1,!1),n=Math.log2(t)-Ng;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zg(),this._integrationMaterial=kg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Fg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function zg(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sd}u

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
	`)}function kg(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function Gg(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ug}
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
	`)}function Vg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===ua||m===fa)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let M=new Sa(_.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,_=m===ua||m===fa,M=m===Fi||m===ss;if(_||M){let d=e.get(u),p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new jn(i)),d=_?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let b=u.image;return _&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new jn(i)),d=_?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,m){return m===ua?u.mapping=Fi:m===fa&&(u.mapping=ss),u}function l(u){let m=0,_=6;for(let M=0;M<_;M++)u[M]!==void 0&&m++;return m===_}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Hg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let d in _.attributes)t.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(_){let M=_.attributes;for(let d in M)t.update(M[d],i.ARRAY_BUFFER)}function f(_){let M=_.index,d=_.attributes.position,p=0;if(d===void 0)return;let b=M!==null?M.count:d.count-1,I=d.count>=65535?Hr:Vr,S=new I(Math.ceil(b/3)*6,1),L=S.array;if(M!==null){let g=M.array;p=M.version;for(let R=0,w=0;R<b;R+=3){let y=g[R+0],F=g[R+1],X=g[R+2];L[w++]=y,L[w++]=F,L[w++]=F,L[w++]=X,L[w++]=X,L[w++]=y}}else{p=d.version;for(let g=0,R=0;g<b;g+=3){let w=g+0,y=g+1,F=g+2;L[R++]=w,L[R++]=y,L[R++]=y,L[R++]=F,L[R++]=F,L[R++]=w}}S.version=p;let E=r.get(_);E&&t.remove(E),r.set(_,S)}function u(_){let M=r.get(_);if(M){let d=_.index;d!==null&&M.version<d.version&&f(_)}else f(_);return r.get(_)}function m(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function qg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let M=0;for(let d=0;d<m;d++)M+=u[d];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yg(i,t,e){let n=new WeakMap,s=new Ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let w=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],I=0;m===!0&&(I=1),_===!0&&(I=2),M===!0&&(I=3);let S=o.attributes.position.count*I,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*L*4*f),g=new Gr(E,S,L,f);g.type=Dn,g.needsUpdate=!0;let R=I*4;for(let y=0;y<f;y++){let F=d[y],X=p[y],G=b[y],$=S*L*4*y;for(let nt=0;nt<F.count;nt++){let ot=nt*R;m===!0&&(s.fromBufferAttribute(F,nt),E[$+ot+0]=s.x,E[$+ot+1]=s.y,E[$+ot+2]=s.z,E[$+ot+3]=0),_===!0&&(s.fromBufferAttribute(X,nt),E[$+ot+4]=s.x,E[$+ot+5]=s.y,E[$+ot+6]=s.z,E[$+ot+7]=0),M===!0&&(s.fromBufferAttribute(G,nt),E[$+ot+8]=s.x,E[$+ot+9]=s.y,E[$+ot+10]=s.z,E[$+ot+11]=G.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Dt(S,L)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Zg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Jg={[$c]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function $g(i,t,e,n,s,r){let a=new Rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Te;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));let f=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ae(h,f),m=new _s(-1,1,1,-1,0,1),_=null,M=null,d=!1,p,b=null,I=[],S=!1,L=performance.now();this.setSize=function(E,g){a.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let R=0;R<I.length;R++){let w=I[R];w.setSize&&w.setSize(E,g)}},this.setEffects=function(E){I=E,S=I.length>0&&I[0].isRenderPass===!0;let g=a.width,R=a.height;I.length>0&&o===null&&(o=new Rn(g,R,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(g,R,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&I.some(y=>y.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Di(g,R),r===!0&&(c.format=vi,c.type=bs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let y=0;y<I.length;y++){let F=I[y];F.setSize&&F.setSize(g,R),w&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(E,g){if(d||E.toneMapping===$n&&I.length===0)return!1;if(b=g,g!==null){let R=g.width,w=g.height;(a.width!==R||a.height!==w)&&this.setSize(R,w)}return S===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=$n,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=p,d=!0;let g=performance.now(),R=(g-L)/1e3;L=g;let w=a,y=o;for(let F=0;F<I.length;F++){let X=I[F];X.enabled!==!1&&(X.render(E,y,w,R),X.needsSwap!==!1&&(w=y,y=y===o?l:o))}if(_!==E.outputColorSpace||M!==E.toneMapping){_=E.outputColorSpace,M=E.toneMapping,f.defines={},Ce.getTransfer(_)===Be&&(f.defines.SRGB_TRANSFER="");let F=Jg[M];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,E.setRenderTarget(b),E.render(u,m),b=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var ad=new Sn,od=new Di(1,1),ld=new Zr(1),cd=new Gr,hd=new Eo,ud=new Yr,zf=[],kf=[],Gf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xl(i,t){let e=kf[t];e===void 0&&(e=new Int32Array(t),kf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),dn(e,n)}}function nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),dn(e,n)}}function ix(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),dn(e,n)}}function sx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function lx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function Yl(i){return i.version===0&&(i.compareFunction=fh,i.needsUpdate=!0),i}function fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yl(od):r=ad,e.setTexture2D(t||r,s)}function dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hd,s)}function px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yl(ld):r=ud,e.setTextureCube(t||r,s)}function mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cd,s)}function gx(i){switch(i){case 5126:return Kg;case 35664:return jg;case 35665:return Qg;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ax;case 35669:case 35673:return ox;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}function xx(i,t){i.uniform1fv(this.addr,t)}function _x(i,t){let e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function yx(i,t){let e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function vx(i,t){let e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function Mx(i,t){let e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sx(i,t){let e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bx(i,t){let e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tx(i,t){i.uniform1iv(this.addr,t)}function wx(i,t){i.uniform2iv(this.addr,t)}function Ax(i,t){i.uniform3iv(this.addr,t)}function Ex(i,t){i.uniform4iv(this.addr,t)}function Rx(i,t){i.uniform1uiv(this.addr,t)}function Cx(i,t){i.uniform2uiv(this.addr,t)}function Ix(i,t){i.uniform3uiv(this.addr,t)}function Px(i,t){i.uniform4uiv(this.addr,t)}function Lx(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yl(od):a=ad;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Dx(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hd,r[a])}function Nx(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yl(ld):a=ud;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ux(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cd,r[a])}function Fx(i){switch(i){case 5126:return xx;case 35664:return _x;case 35665:return yx;case 35666:return vx;case 35674:return Mx;case 35675:return Sx;case 35676:return bx;case 5124:case 35670:return Tx;case 35667:case 35671:return wx;case 35668:case 35672:return Ax;case 35669:case 35673:return Ex;case 5125:return Rx;case 36294:return Cx;case 36295:return Ix;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Ux}}var bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gx(e.type)}},Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fx(e.type)}},wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},vh=/(\w+)(\])?(\[|\.)?/g;function Wf(i,t){i.seq.push(t),i.map[t.id]=t}function Ox(i,t,e){let n=i.name,s=n.length;for(vh.lastIndex=0;;){let r=vh.exec(n),a=vh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wf(e,c===void 0?new bh(o,i,t):new Th(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new wh(o),Wf(e,f)),e=f}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ox(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bx=37297,zx=0;function kx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xf=new _e;function Gx(i){Ce._getMatrix(Xf,Ce.workingColorSpace,i);let t=`mat3( ${Xf.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+kx(i.getShaderSource(t),o)}else return r}function Vx(i,t){let e=Gx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hx={[$c]:"Linear",[Kc]:"Reinhard",[jc]:"Cineon",[ha]:"ACESFilmic",[th]:"AgX",[eh]:"Neutral",[Qc]:"Custom"};function Wx(i,t){let e=Hx[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vl=new K;function qx(){Ce.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),t=Vl.y.toFixed(4),e=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function Yx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ma(i){return i!==""}function Zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(Jx,$x)}function $x(i,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(Kx,jx)}function jx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Qx={[vs]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function t_(i){return Qx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e_={[ss]:"ENVMAP_MODE_REFRACTION"};function n_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":e_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i_={[tl]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[cf]:"ENVMAP_BLENDING_ADD"};function s_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":i_[i.combine]||"ENVMAP_BLENDING_NONE"}function r_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=t_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=n_(e),f=s_(e),u=Xx(e),m=Yx(r),_=s.createProgram(),M,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ma).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ma).join(`
`),d.length>0&&(d+=`
`)):(M=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),d=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Ae.tonemapping_pars_fragment:"",e.toneMapping!==$n?Wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,Vx("linearToOutputTexel",e.outputColorSpace),qx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),a=Ah(a),a=Zf(a,e),a=Jf(a,e),o=Ah(o),o=Zf(o,e),o=Jf(o,e),a=$f(a),o=$f(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=p+M+a,I=p+d+o,S=qf(s,s.VERTEX_SHADER,b),L=qf(s,s.FRAGMENT_SHADER,I);s.attachShader(_,S),s.attachShader(_,L),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(y){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(S)||"",G=s.getShaderInfoLog(L)||"",$=F.trim(),nt=X.trim(),ot=G.trim(),tt=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,L);else{let J=Yf(s,S,"vertex"),lt=Yf(s,L,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+$+`
`+J+`
`+lt)}else $!==""?he("WebGLProgram: Program Info Log:",$):(nt===""||ot==="")&&(Z=!1);Z&&(y.diagnostics={runnable:tt,programLog:$,vertexShader:{log:nt,prefix:M},fragmentShader:{log:ot,prefix:d}})}s.deleteShader(S),s.deleteShader(L),g=new hr(s,_),R=Zx(s,_)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let R;this.getAttributes=function(){return R===void 0&&E(this),R};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Bx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=L,this}var a_=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rh(t),e.set(t,n)),n}},Rh=class{constructor(t){this.id=a_++,this.code=t,this.usedTimes=0}};function o_(i){return i===rs||i===xa||i===_a}function l_(i,t,e,n,s,r){let a=new js,o=new Eh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,R,w,y,F,X){let G=y.fog,$=F.geometry,nt=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?y.environment:null,ot=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,tt=t.get(g.envMap||nt,ot),Z=u[g.type],J=n.precision;g.precision!==null&&(J=n.getMaxPrecision(g.precision),J!==g.precision&&he("WebGLProgram.getParameters:",g.precision,"not supported, using",J,"instead."));let lt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xt=lt!==void 0?lt.length:0,Rt=0;$.morphAttributes.position!==void 0&&(Rt=1),$.morphAttributes.normal!==void 0&&(Rt=2),$.morphAttributes.color!==void 0&&(Rt=3);let Ot,pt,At,Lt;if(Z){let Ht=Si[Z];Ot=Ht.vertexShader,pt=Ht.fragmentShader}else{Ot=g.vertexShader,pt=g.fragmentShader;let Ht=o.getVertexShaderStage(g),Pt=o.getFragmentShaderStage(g);o.update(g,Ht,Pt),At=Ht.id,Lt=Pt.id}let Gt=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),Bt=F.isInstancedMesh===!0,se=F.isBatchedMesh===!0,kt=!!g.map,Qt=!!g.matcap,le=!!tt,wt=le&&tt.isPMREMTexture===!0,Ut=!!g.aoMap,It=!!g.lightMap,Yt=!!g.bumpMap&&g.wireframe===!1,zt=!!g.normalMap,Zt=!!g.displacementMap,ut=!!g.emissiveMap,_t=!!g.metalnessMap,ft=!!g.roughnessMap,W=g.anisotropy>0,A=g.clearcoat>0,ht=g.diffuseRoughness>0,vt=g.dispersion>0,mt=g.retroreflectivity>0,gt=g.iridescence>0,re=g.sheen>0,Vt=g.transmission>0,Ft=W&&!!g.anisotropyMap,D=A&&!!g.clearcoatMap,T=A&&!!g.clearcoatNormalMap,Q=A&&!!g.clearcoatRoughnessMap,Tt=ht&&!!g.diffuseRoughnessMap,yt=gt&&!!g.iridescenceMap,v=gt&&!!g.iridescenceThicknessMap,U=re&&!!g.sheenColorMap,N=re&&!!g.sheenRoughnessMap,O=!!g.specularMap,Y=!!g.specularColorMap,B=!!g.specularIntensityMap,P=Vt&&!!g.transmissionMap,q=Vt&&!!g.thicknessMap,et=!!g.gradientMap,j=!!g.alphaMap,it=g.alphaTest>0,bt=!!g.alphaHash,Nt=!!g.extensions,Et=$n;g.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(Et=i.toneMapping);let ie=wt?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,Jt={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:Ot,fragmentShader:pt,defines:g.defines,customVertexShaderID:At,customFragmentShaderID:Lt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:J,batching:se,batchingColor:se&&F._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&F.instanceColor!==null,instancingMorph:Bt&&F.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:kt,matcap:Qt,envMap:le,envMapMode:le&&tt.mapping,envMapPMREM:wt,envMapMaxLod:wt?ie.length-1:null,envMapSize:wt?ie[0].width:null,aoMap:Ut,lightMap:It,bumpMap:Yt,normalMap:zt,displacementMap:Zt,emissiveMap:ut,normalMapObjectSpace:zt&&g.normalMapType===df,normalMapTangentSpace:zt&&g.normalMapType===ya,packedNormalMap:zt&&g.normalMapType===ya&&o_(g.normalMap.format),metalnessMap:_t,roughnessMap:ft,anisotropy:W,anisotropyMap:Ft,clearcoat:A,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:ht,diffuseRoughnessMap:Tt,dispersion:vt,retroreflection:mt,iridescence:gt,iridescenceMap:yt,iridescenceThicknessMap:v,sheen:re,sheenColorMap:U,sheenRoughnessMap:N,specularMap:O,specularColorMap:Y,specularIntensityMap:B,transmission:Vt,transmissionMap:P,thicknessMap:q,gradientMap:et,opaque:g.transparent===!1&&g.blending===is&&g.alphaToCoverage===!1,alphaMap:j,alphaTest:it,alphaHash:bt,combine:g.combine,mapUv:kt&&m(g.map.channel),aoMapUv:Ut&&m(g.aoMap.channel),lightMapUv:It&&m(g.lightMap.channel),bumpMapUv:Yt&&m(g.bumpMap.channel),normalMapUv:zt&&m(g.normalMap.channel),displacementMapUv:Zt&&m(g.displacementMap.channel),emissiveMapUv:ut&&m(g.emissiveMap.channel),metalnessMapUv:_t&&m(g.metalnessMap.channel),roughnessMapUv:ft&&m(g.roughnessMap.channel),anisotropyMapUv:Ft&&m(g.anisotropyMap.channel),clearcoatMapUv:D&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:v&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:U&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:N&&m(g.sheenRoughnessMap.channel),specularMapUv:O&&m(g.specularMap.channel),specularColorMapUv:Y&&m(g.specularColorMap.channel),specularIntensityMapUv:B&&m(g.specularIntensityMap.channel),transmissionMapUv:P&&m(g.transmissionMap.channel),thicknessMapUv:q&&m(g.thicknessMap.channel),alphaMapUv:j&&m(g.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(zt||W),vertexNormals:!!$.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!$.attributes.uv&&(kt||j),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||$.attributes.normal===void 0&&zt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ct,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Rt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:kt&&g.map.isVideoTexture===!0&&Ce.getTransfer(g.map.colorSpace)===Be,decodeVideoTextureEmissive:ut&&g.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(g.emissiveMap.colorSpace)===Be,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Le,flipSided:g.side===nn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Nt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&g.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function M(g){let R=[];if(g.shaderID?R.push(g.shaderID):(R.push(g.customVertexShaderID),R.push(g.customFragmentShaderID)),g.defines!==void 0)for(let w in g.defines)R.push(w),R.push(g.defines[w]);return g.isRawShaderMaterial===!1&&(d(R,g),p(R,g)),R.push(g.customProgramCacheKey),R.join()}function d(g,R){g.push(R.precision),g.push(R.outputColorSpace),g.push(R.envMapMode),g.push(R.envMapPMREM),g.push(R.envMapMaxLod),g.push(R.envMapSize),g.push(R.mapUv),g.push(R.alphaMapUv),g.push(R.lightMapUv),g.push(R.aoMapUv),g.push(R.bumpMapUv),g.push(R.normalMapUv),g.push(R.displacementMapUv),g.push(R.emissiveMapUv),g.push(R.metalnessMapUv),g.push(R.roughnessMapUv),g.push(R.anisotropyMapUv),g.push(R.clearcoatMapUv),g.push(R.clearcoatNormalMapUv),g.push(R.clearcoatRoughnessMapUv),g.push(R.diffuseRoughnessMapUv),g.push(R.iridescenceMapUv),g.push(R.iridescenceThicknessMapUv),g.push(R.sheenColorMapUv),g.push(R.sheenRoughnessMapUv),g.push(R.specularMapUv),g.push(R.specularColorMapUv),g.push(R.specularIntensityMapUv),g.push(R.transmissionMapUv),g.push(R.thicknessMapUv),g.push(R.combine),g.push(R.fogExp2),g.push(R.sizeAttenuation),g.push(R.morphTargetsCount),g.push(R.numSunLights),g.push(R.numDirLights),g.push(R.numPointLights),g.push(R.numSpotLights),g.push(R.numSpotLightMaps),g.push(R.numHemiLights),g.push(R.numRectAreaLights),g.push(R.numSunLightShadows),g.push(R.numDirLightShadows),g.push(R.numPointLightShadows),g.push(R.numSpotLightShadows),g.push(R.numSpotLightShadowsWithMaps),g.push(R.numLightProbeGrids),g.push(R.shadowMapType),g.push(R.toneMapping),g.push(R.numClippingPlanes),g.push(R.numClipIntersection),g.push(R.depthPacking)}function p(g,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let R=u[g.type],w;if(R){let y=Si[R];w=Lf.clone(y.uniforms)}else w=g.uniforms;return w}function I(g,R){let w=h.get(R);return w!==void 0?++w.usedTimes:(w=new r_(i,R,g,s),c.push(w),h.set(R,w)),w}function S(g){if(--g.usedTimes===0){let R=c.indexOf(g);c[R]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function L(g){o.remove(g)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:b,acquireProgram:I,releaseProgram:S,releaseShaderCache:L,programs:c,dispose:E}}function c_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function h_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,_,M,d,p){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:m,material:_,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:d,group:p},i[t]=b):(b.id=u.id,b.object=u,b.geometry=m,b.material=_,b.materialVariant=a(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=d,b.group=p),t++,b}function l(u,m,_,M,d,p,b){b.reversedDepth===!0&&(d=-d);let I=o(u,m,_,M,d,p);_.transmission>0?n.push(I):_.transparent===!0?s.push(I):e.push(I)}function c(u,m,_,M,d,p){let b=o(u,m,_,M,d,p);_.transmission>0?n.unshift(b):_.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,m){e.length>1&&e.sort(u||h_),n.length>1&&n.sort(m||jf),s.length>1&&s.sort(m||jf)}function f(){for(let u=t,m=i.length;u<m;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function u_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Qf,i.set(n,[a])):s>=r.length?(a=new Qf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function f_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new $t};break;case"SpotLight":e={position:new K,direction:new K,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function d_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var p_=0;function m_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g_(i){let t=new f_,e=d_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new pe,a=new pe;function o(c){let h=0,f=0,u=0,m=0,_=0,M=0,d=0,p=0,b=0,I=0,S=0,L=0,E=0,g=0,R=0,w=0;c.sort(m_);for(let F=0,X=c.length;F<X;F++){let G=c[F],$=G.color,nt=G.intensity,ot=G.distance,tt=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===rs?tt=G.shadow.map.texture:tt=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)h+=$.r*nt,f+=$.g*nt,u+=$.b*nt;else if(G.isSunLight){let Z=t.get(G);if(Z.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let J=G.shadow,lt=e.get(G);lt.shadowIntensity=J.intensity,lt.shadowBias=J.bias,lt.shadowNormalBias=J.normalBias,lt.shadowRadius=J.radius,lt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[_]=lt,n.sunShadowMap[_]=tt;let xt=J.getViewportCount();for(let Rt=0;Rt<xt;Rt++)n.sunShadowMatrix[M+Rt]=J.getMatrix(Rt),n.sunShadowCascade[M+Rt]=J._cascadeData[Rt];M+=xt,_++}n.sun[m]=Z,m++}else if(G.isDirectionalLight){let Z=t.get(G);if(Z.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let J=G.shadow,lt=e.get(G);lt.shadowIntensity=J.intensity,lt.shadowBias=J.bias,lt.shadowNormalBias=J.normalBias,lt.shadowRadius=J.radius,lt.shadowMapSize=J.mapSize,n.directionalShadow[d]=lt,n.directionalShadowMap[d]=tt,n.directionalShadowMatrix[d]=G.shadow.matrix,L++}n.directional[d]=Z,d++}else if(G.isSpotLight){let Z=t.get(G);Z.position.setFromMatrixPosition(G.matrixWorld),Z.color.copy($).multiplyScalar(nt),Z.distance=ot,Z.coneCos=Math.cos(G.angle),Z.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),Z.decay=G.decay,n.spot[b]=Z;let J=G.shadow;if(G.map&&(n.spotLightMap[R]=G.map,R++,J.updateMatrices(G),G.castShadow&&w++),n.spotLightMatrix[b]=J.matrix,G.castShadow){let lt=e.get(G);lt.shadowIntensity=J.intensity,lt.shadowBias=J.bias,lt.shadowNormalBias=J.normalBias,lt.shadowRadius=J.radius,lt.shadowMapSize=J.mapSize,n.spotShadow[b]=lt,n.spotShadowMap[b]=tt,g++}b++}else if(G.isRectAreaLight){let Z=t.get(G);Z.color.copy($).multiplyScalar(nt),Z.halfWidth.set(G.width*.5,0,0),Z.halfHeight.set(0,G.height*.5,0),n.rectArea[I]=Z,I++}else if(G.isPointLight){let Z=t.get(G);if(Z.color.copy(G.color).multiplyScalar(G.intensity),Z.distance=G.distance,Z.decay=G.decay,G.castShadow){let J=G.shadow,lt=e.get(G);lt.shadowIntensity=J.intensity,lt.shadowBias=J.bias,lt.shadowNormalBias=J.normalBias,lt.shadowRadius=J.radius,lt.shadowMapSize=J.mapSize,lt.shadowCameraNear=J.camera.near,lt.shadowCameraFar=J.camera.far,n.pointShadow[p]=lt,n.pointShadowMap[p]=tt,n.pointShadowMatrix[p]=G.shadow.matrix,E++}n.point[p]=Z,p++}else if(G.isHemisphereLight){let Z=t.get(G);Z.skyColor.copy(G.color).multiplyScalar(nt),Z.groundColor.copy(G.groundColor).multiplyScalar(nt),n.hemi[S]=Z,S++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let y=n.hash;(y.sunLength!==m||y.directionalLength!==d||y.pointLength!==p||y.spotLength!==b||y.rectAreaLength!==I||y.hemiLength!==S||y.numSunShadows!==_||y.numDirectionalShadows!==L||y.numPointShadows!==E||y.numSpotShadows!==g||y.numSpotMaps!==R)&&(n.sun.length=m,n.directional.length=d,n.spot.length=b,n.rectArea.length=I,n.point.length=p,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,y.sunLength=m,y.directionalLength=d,y.pointLength=p,y.spotLength=b,y.rectAreaLength=I,y.hemiLength=S,y.numSunShadows=_,y.numDirectionalShadows=L,y.numPointShadows=E,y.numSpotShadows=g,y.numSpotMaps=R,n.version=p_++)}function l(c,h){let f=0,u=0,m=0,_=0,M=0,d=0,p=h.matrixWorldInverse;for(let b=0,I=c.length;b<I;b++){let S=c[b];if(S.isSunLight){let L=n.sun[f];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(p),f++}else if(S.isDirectionalLight){let L=n.directional[u];L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),u++}else if(S.isSpotLight){let L=n.spot[_];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),_++}else if(S.isRectAreaLight){let L=n.rectArea[M];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let L=n.point[m];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(p),m++}else if(S.isHemisphereLight){let L=n.hemi[d];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function td(i){let t=new g_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function x_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new td(i),t.set(s,[o])):r>=a.length?(o=new td(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`,v_=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],M_=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],ed=new pe,va=new K,Mh=new K;function S_(i,t,e){let n=new Yi,s=new Dt,r=new Dt,a=new Ne,o=new Go,l=new Vo,c={},h=e.maxTextureSize,f={[ns]:nn,[nn]:ns,[Le]:Le},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:__,fragmentShader:y_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new Te;_.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ae(_,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let p=this.type;this.render=function(E,g,R){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===Vu&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vs);let w=i.getRenderTarget(),y=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ms),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let G=p!==this.type;G&&g.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(nt=>nt.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,nt=E.length;$<nt;$++){let ot=E[$],tt=ot.shadow;if(tt===void 0){he("WebGLShadowMap:",ot,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let Z=tt.getFrameExtents();s.multiply(Z),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,tt.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=J,tt.map===null||G===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===lr){if(ot.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new Rn(s.x,s.y,{format:rs,type:Vn,minFilter:En,magFilter:En,generateMipmaps:!1}),tt.map.texture.name=ot.name+".shadowMap",tt.map.depthTexture=new Di(s.x,s.y,Dn),tt.map.depthTexture.name=ot.name+".shadowMapDepth",tt.map.depthTexture.format=gi,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=Ke,tt.map.depthTexture.magFilter=Ke}else ot.isPointLight?(tt.map=new Sa(s.x),tt.map.depthTexture=new Zr(s.x,ci)):(tt.map=new Rn(s.x,s.y),tt.map.depthTexture=new Di(s.x,s.y,ci)),tt.map.depthTexture.name=ot.name+".shadowMap",tt.map.depthTexture.format=gi,this.type===vs?(tt.map.depthTexture.compareFunction=J?uh:hh,tt.map.depthTexture.minFilter=En,tt.map.depthTexture.magFilter=En):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=Ke,tt.map.depthTexture.magFilter=Ke);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let lt=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();ot.isPointLight!==!0&&tt.updateMatrices(ot,R);let xt=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:R.layers;for(let Rt=0;Rt<lt;Rt++){let Ot=tt.getCamera(Rt);if(ot.isPointLight){let pt=tt.camera,At=tt.matrix,Lt=ot.distance||pt.far;Lt!==pt.far&&(pt.far=Lt,pt.updateProjectionMatrix()),va.setFromMatrixPosition(ot.matrixWorld),pt.position.copy(va),Mh.copy(pt.position),Mh.add(v_[Rt]),pt.up.copy(M_[Rt]),pt.lookAt(Mh),pt.updateMatrixWorld(),At.makeTranslation(-va.x,-va.y,-va.z),ed.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(ed,pt.coordinateSystem,pt.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(tt.map),i.clear());let pt=tt.getViewport(Rt);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),X.viewport(a)}n=tt.getFrustum(Rt),S(g,R,Ot,ot,xt,this.type)}tt.isPointLightShadow!==!0&&this.type===lr&&b(tt,R),tt.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(w,y,F)};function b(E,g){let R=t.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Rn(s.x,s.y,{format:rs,type:Vn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,R,u,M,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,R,m,M,null)}function I(E,g,R,w){let y=null,F=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)y=F;else if(y=R.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let X=y.uuid,G=g.uuid,$=c[X];$===void 0&&($={},c[X]=$);let nt=$[G];nt===void 0&&(nt=y.clone(),$[G]=nt,g.addEventListener("dispose",L)),y=nt}if(y.visible=g.visible,y.wireframe=g.wireframe,w===lr?y.side=g.shadowSide!==null?g.shadowSide:g.side:y.side=g.shadowSide!==null?g.shadowSide:f[g.side],y.alphaMap=g.alphaMap,y.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,y.map=g.map,y.clipShadows=g.clipShadows,y.clippingPlanes=g.clippingPlanes,y.clipIntersection=g.clipIntersection,y.displacementMap=g.displacementMap,y.displacementScale=g.displacementScale,y.displacementBias=g.displacementBias,y.wireframeLinewidth=g.wireframeLinewidth,y.linewidth=g.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let X=i.properties.get(y);X.light=R}return y}function S(E,g,R,w,y,F){if(E.visible===!1)return;if(E.layers.test(y)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===lr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let $=t.update(E),nt=E.material;if(Array.isArray(nt)){let ot=$.groups;for(let tt=0,Z=ot.length;tt<Z;tt++){let J=ot[tt],lt=nt[J.materialIndex];if(lt&&lt.visible){let xt=I(E,lt,w,F);E.onBeforeShadow(i,E,g,R,$,xt,J),i.renderBufferDirect(R,null,$,xt,E,J),E.onAfterShadow(i,E,g,R,$,xt,J)}}}else if(nt.visible){let ot=I(E,nt,w,F);E.onBeforeShadow(i,E,g,R,$,ot,null),i.renderBufferDirect(R,null,$,ot,E,null),E.onAfterShadow(i,E,g,R,$,ot,null)}}let G=E.children;for(let $=0,nt=G.length;$<nt;$++)S(G[$],g,R,w,y,F)}function L(E){E.target.removeEventListener("dispose",L);for(let R in c){let w=c[R],y=E.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}function b_(i,t){function e(){let P=!1,q=new Ne,et=null,j=new Ne(0,0,0,0);return{setMask:function(it){et!==it&&!P&&(i.colorMask(it,it,it,it),et=it)},setLocked:function(it){P=it},setClear:function(it,bt,Nt,Et,ie){ie===!0&&(it*=Et,bt*=Et,Nt*=Et),q.set(it,bt,Nt,Et),j.equals(q)===!1&&(i.clearColor(it,bt,Nt,Et),j.copy(q))},reset:function(){P=!1,et=null,j.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,et=null,j=null,it=null;return{setReversed:function(bt){if(q!==bt){let Nt=t.get("EXT_clip_control");bt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),q=bt;let Et=it;it=null,this.setClear(Et)}},getReversed:function(){return q},setTest:function(bt){bt?Ct(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(bt){et!==bt&&!P&&(i.depthMask(bt),et=bt)},setFunc:function(bt){if(q&&(bt=bf[bt]),j!==bt){switch(bt){case mo:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case xo:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case _o:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case vo:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=bt}},setLocked:function(bt){P=bt},setClear:function(bt){it!==bt&&(it=bt,q&&(bt=1-bt),i.clearDepth(bt))},reset:function(){P=!1,et=null,j=null,it=null,q=!1}}}function s(){let P=!1,q=null,et=null,j=null,it=null,bt=null,Nt=null,Et=null,ie=null;return{setTest:function(Jt){P||(Jt?Ct(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Jt){q!==Jt&&!P&&(i.stencilMask(Jt),q=Jt)},setFunc:function(Jt,Ht,Pt){(et!==Jt||j!==Ht||it!==Pt)&&(i.stencilFunc(Jt,Ht,Pt),et=Jt,j=Ht,it=Pt)},setOp:function(Jt,Ht,Pt){(bt!==Jt||Nt!==Ht||Et!==Pt)&&(i.stencilOp(Jt,Ht,Pt),bt=Jt,Nt=Ht,Et=Pt)},setLocked:function(Jt){P=Jt},setClear:function(Jt){ie!==Jt&&(i.clearStencil(Jt),ie=Jt)},reset:function(){P=!1,q=null,et=null,j=null,it=null,bt=null,Nt=null,Et=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,_=[],M=null,d=!1,p=null,b=null,I=null,S=null,L=null,E=null,g=null,R=new $t(0,0,0),w=0,y=!1,F=null,X=null,G=null,$=null,nt=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,Z=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(J)[1]),tt=Z>=1):J.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),tt=Z>=2);let lt=null,xt={},Rt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),pt=new Ne().fromArray(Rt),At=new Ne().fromArray(Ot);function Lt(P,q,et,j){let it=new Uint8Array(4),bt=i.createTexture();i.bindTexture(P,bt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<et;Nt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(q+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return bt}let Gt={};Gt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ct(i.DEPTH_TEST),a.setFunc(Ys),zt(!1),Zt(qc),Ct(i.CULL_FACE),It(Ms);function Ct(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Bt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function se(P,q){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[P]===q?!1:(i.bindFramebuffer(P,q),u[P]=q,!0)}function kt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Qt(P,q){let et=_,j=!1;if(P){et=m.get(q),et===void 0&&(et=[],m.set(q,et));let it=P.textures;if(et.length!==it.length||et[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Nt=it.length;bt<Nt;bt++)et[bt]=i.COLOR_ATTACHMENT0+bt;et.length=it.length,j=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,j=!0);j&&i.drawBuffers(et)}function le(P){return M!==P?(i.useProgram(P),M=P,!0):!1}let wt={[Ss]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};wt[Xu]=i.MIN,wt[Yu]=i.MAX;let Ut={[Zu]:i.ZERO,[Ju]:i.ONE,[$u]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[nf]:i.SRC_ALPHA_SATURATE,[tf]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Ku]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[ef]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[rf]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[of]:i.ONE_MINUS_CONSTANT_ALPHA};function It(P,q,et,j,it,bt,Nt,Et,ie,Jt){if(P===Ms){d===!0&&(Bt(i.BLEND),d=!1);return}if(d===!1&&(Ct(i.BLEND),d=!0),P!==Hu){if(P!==p||Jt!==y){if((b!==Ss||L!==Ss)&&(i.blendEquation(i.FUNC_ADD),b=Ss,L=Ss),Jt)switch(P){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ue("WebGLState: Invalid blending: ",P);break}else switch(P){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",P);break}I=null,S=null,E=null,g=null,R.set(0,0,0),w=0,p=P,y=Jt}return}it=it||q,bt=bt||et,Nt=Nt||j,(q!==b||it!==L)&&(i.blendEquationSeparate(wt[q],wt[it]),b=q,L=it),(et!==I||j!==S||bt!==E||Nt!==g)&&(i.blendFuncSeparate(Ut[et],Ut[j],Ut[bt],Ut[Nt]),I=et,S=j,E=bt,g=Nt),(Et.equals(R)===!1||ie!==w)&&(i.blendColor(Et.r,Et.g,Et.b,ie),R.copy(Et),w=ie),p=P,y=!1}function Yt(P,q){P.side===Le?Bt(i.CULL_FACE):Ct(i.CULL_FACE);let et=P.side===nn;q&&(et=!et),zt(et),P.blending===is&&P.transparent===!1?It(Ms):It(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let j=P.stencilWrite;o.setTest(j),j&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(P){F!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),F=P)}function Zt(P){P!==ku?(Ct(i.CULL_FACE),P!==X&&(P===qc?i.cullFace(i.BACK):P===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),X=P}function ut(P){P!==G&&(tt&&i.lineWidth(P),G=P)}function _t(P,q,et){P?(Ct(i.POLYGON_OFFSET_FILL),($!==q||nt!==et)&&($=q,nt=et,a.getReversed()&&(q=-q,et=-et),i.polygonOffset(q,et))):Bt(i.POLYGON_OFFSET_FILL)}function ft(P){P?Ct(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function W(P){P===void 0&&(P=i.TEXTURE0+ot-1),lt!==P&&(i.activeTexture(P),lt=P)}function A(P,q,et){et===void 0&&(lt===null?et=i.TEXTURE0+ot-1:et=lt);let j=xt[et];j===void 0&&(j={type:void 0,texture:void 0},xt[et]=j),(j.type!==P||j.texture!==q)&&(lt!==et&&(i.activeTexture(et),lt=et),i.bindTexture(P,q||Gt[P]),j.type=P,j.texture=q)}function ht(){let P=xt[lt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function vt(){try{i.compressedTexImage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function gt(){try{i.texSubImage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function re(){try{i.texSubImage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function D(){try{i.texStorage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function T(){try{i.texStorage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function Q(){try{i.texImage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function Tt(){try{i.texImage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function yt(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function v(P,q){f[P]!==q&&(i.pixelStorei(P,q),f[P]=q)}function U(P){pt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),pt.copy(P))}function N(P){At.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),At.copy(P))}function O(P,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let j=et.get(P);j===void 0&&(j=i.getUniformBlockIndex(q,P.name),i.uniformBlockBinding(q,j,j),et.set(P,j))}function Y(P,q,et){let it=c.get(q).get(P);l[it]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,it,et),l[it]=et)}function B(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},lt=null,xt={},u={},l={},m=new WeakMap,_=[],M=null,d=!1,p=null,b=null,I=null,S=null,L=null,E=null,g=null,R=new $t(0,0,0),w=0,y=!1,F=null,X=null,G=null,$=null,nt=null,pt.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ct,disable:Bt,bindFramebuffer:se,getBoundFramebuffer:kt,drawBuffers:Qt,useProgram:le,setBlending:It,setMaterial:Yt,setFlipSided:zt,setCullFace:Zt,setLineWidth:ut,setPolygonOffset:_t,setScissorTest:ft,activeTexture:W,bindTexture:A,unbindTexture:ht,compressedTexImage2D:vt,compressedTexImage3D:mt,texImage2D:Q,texImage3D:Tt,pixelStorei:v,getParameter:yt,updateUBOMapping:O,uniformBlockBinding:Y,texStorage2D:D,texStorage3D:T,texSubImage2D:gt,texSubImage3D:re,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Ft,scissor:U,viewport:N,reset:B}}function T_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,f=new Set,u,m=new WeakMap,_=new Set,M=new FinalizationRegistry(D=>_.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,T){return d?new OffscreenCanvas(D,T):Js("canvas")}function b(D,T,Q){let Tt=1,yt=Ft(D);if((yt.width>Q||yt.height>Q)&&(Tt=Q/Math.max(yt.width,yt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let v=Math.floor(Tt*yt.width),U=Math.floor(Tt*yt.height);u===void 0&&(u=p(v,U));let N=T?p(v,U):u;return N.width=v,N.height=U,N.getContext("2d").drawImage(D,0,0,v,U),he("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+v+"x"+U+")."),N}else return"data"in D&&he("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),D;return D}function I(D){return D.type===Dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function S(D){i.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,T,Q,Tt,yt,v=!1){if(D!==null){if(i[D]!==void 0)return i[D];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let U;Tt&&(U=t.get("EXT_texture_norm16"),U||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=T;if(T===i.RED&&(Q===i.FLOAT&&(N=i.R32F),Q===i.HALF_FLOAT&&(N=i.R16F),Q===i.UNSIGNED_BYTE&&(N=i.R8),Q===i.UNSIGNED_SHORT&&U&&(N=U.R16_EXT),Q===i.SHORT&&U&&(N=U.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(N=i.R8UI),Q===i.UNSIGNED_SHORT&&(N=i.R16UI),Q===i.UNSIGNED_INT&&(N=i.R32UI),Q===i.BYTE&&(N=i.R8I),Q===i.SHORT&&(N=i.R16I),Q===i.INT&&(N=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(N=i.RG32F),Q===i.HALF_FLOAT&&(N=i.RG16F),Q===i.UNSIGNED_BYTE&&(N=i.RG8),Q===i.UNSIGNED_SHORT&&U&&(N=U.RG16_EXT),Q===i.SHORT&&U&&(N=U.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(N=i.RG8UI),Q===i.UNSIGNED_SHORT&&(N=i.RG16UI),Q===i.UNSIGNED_INT&&(N=i.RG32UI),Q===i.BYTE&&(N=i.RG8I),Q===i.SHORT&&(N=i.RG16I),Q===i.INT&&(N=i.RG32I)),T===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(N=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(N=i.RGB16UI),Q===i.UNSIGNED_INT&&(N=i.RGB32UI),Q===i.BYTE&&(N=i.RGB8I),Q===i.SHORT&&(N=i.RGB16I),Q===i.INT&&(N=i.RGB32I)),T===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),Q===i.UNSIGNED_INT&&(N=i.RGBA32UI),Q===i.BYTE&&(N=i.RGBA8I),Q===i.SHORT&&(N=i.RGBA16I),Q===i.INT&&(N=i.RGBA32I)),T===i.RGB&&(Q===i.UNSIGNED_SHORT&&U&&(N=U.RGB16_EXT),Q===i.SHORT&&U&&(N=U.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),T===i.RGBA){let O=v?zr:Ce.getTransfer(yt);Q===i.FLOAT&&(N=i.RGBA32F),Q===i.HALF_FLOAT&&(N=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(N=O===Be?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&U&&(N=U.RGBA16_EXT),Q===i.SHORT&&U&&(N=U.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&t.get("EXT_color_buffer_float"),N}function g(D,T){let Q;return D?T===null||T===ci||T===bs?Q=i.DEPTH24_STENCIL8:T===Dn?Q=i.DEPTH32F_STENCIL8:T===cr&&(Q=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ci||T===bs?Q=i.DEPTH_COMPONENT24:T===Dn?Q=i.DEPTH_COMPONENT32F:T===cr&&(Q=i.DEPTH_COMPONENT16),Q}function R(D,T){return I(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ke&&D.minFilter!==En?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function w(D){let T=new WeakRef(D);n.get(D).__ref=T,_.add(T),M.register(D,T,T)}function y(D){let T=n.get(D).__ref;T!==void 0&&(_.delete(T),M.unregister(T))}function F(D){G(D.target)}function X(D){$(D.target)}function G(D){D.removeEventListener("dispose",F),y(D),ot(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function $(D){D.removeEventListener("dispose",X),y(D),Z(D)}function nt(){for(let D of _){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?$(T):G(T))}_.clear(),f.clear()}function ot(D){let T=n.get(D);if(T.__webglInit===void 0)return;let Q=D.source,Tt=m.get(Q);if(Tt){let yt=Tt[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&tt(D),Object.keys(Tt).length===0&&m.delete(Q)}n.remove(D)}function tt(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let Q=D.source,Tt=m.get(Q);delete Tt[T.__cacheKey],a.memory.textures--}function Z(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Q=D.depthTexture;if(Q&&Q.renderTarget===D&&G(Q),D.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(T.__webglFramebuffer[yt]))for(let v=0;v<T.__webglFramebuffer[yt].length;v++)i.deleteFramebuffer(T.__webglFramebuffer[yt][v]);else i.deleteFramebuffer(T.__webglFramebuffer[yt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[yt])}else{if(Array.isArray(T.__webglFramebuffer))for(let yt=0;yt<T.__webglFramebuffer.length;yt++)i.deleteFramebuffer(T.__webglFramebuffer[yt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let yt=0;yt<T.__webglColorRenderbuffer.length;yt++)T.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[yt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Tt=D.textures;for(let yt=0,v=Tt.length;yt<v;yt++){let U=n.get(Tt[yt]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),a.memory.textures--),n.remove(Tt[yt])}n.remove(D)}let J=0;function lt(){J=0}function xt(){return J}function Rt(D){J=D}function Ot(){let D=J;return D>=s.maxTextures&&he("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,D}function pt(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function At(D,T){let Q=n.get(D);if(D.isVideoTexture&&re(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Q.__version!==D.version){let Tt=D.image;if(Tt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{It(Q,D,T);return}}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function Lt(D,T){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){It(Q,D,T);return}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function Gt(D,T){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){It(Q,D,T);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function Ct(D,T){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){Yt(Q,D,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}let Bt={[gn]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},se={[Ke]:i.NEAREST,[el]:i.NEAREST_MIPMAP_NEAREST,[ih]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[uf]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},kt={[mf]:i.NEVER,[fh]:i.ALWAYS,[gf]:i.LESS,[hh]:i.LEQUAL,[xf]:i.EQUAL,[uh]:i.GEQUAL,[_f]:i.GREATER,[yf]:i.NOTEQUAL};function Qt(D,T){let Q=T.magFilter,Tt=T.minFilter;if(T.type===Dn&&T.format!==gi&&T.format!==vi&&t.has("OES_texture_float_linear")===!1&&((Q!==Ke||Tt!==Ke&&Tt!==el)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Ke,Tt=Tt!==Ke&&Tt!==En&&T.mipmaps.length>0?el:Ke),i.texParameteri(D,i.TEXTURE_WRAP_S,Bt[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Bt[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Bt[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,se[Q]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,se[Tt]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,kt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ke||T.minFilter!==ih&&T.minFilter!==Oi||T.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let yt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function le(D,T){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",F),w(T));let Tt=T.source,yt=m.get(Tt);yt===void 0&&(yt={},m.set(Tt,yt));let v=pt(T);if(v!==D.__cacheKey){yt[v]===void 0&&(yt[v]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),yt[v].usedTimes++;let U=yt[D.__cacheKey];U!==void 0&&(yt[D.__cacheKey].usedTimes--,U.usedTimes===0&&tt(T)),D.__cacheKey=v,D.__webglTexture=yt[v].texture}return Q}function wt(D,T,Q){return Math.floor(Math.floor(D/Q)/T)}function Ut(D,T,Q,Tt){let v=D.updateRanges;if(v.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Q,Tt,T.data);else{v.sort((B,P)=>B.start-P.start);let U=0;for(let B=1;B<v.length;B++){let P=v[U],q=v[B],et=P.start+P.count,j=wt(q.start,T.width,4),it=wt(P.start,T.width,4);q.start<=et+1&&j===it&&wt(q.start+q.count-1,T.width,4)===j?P.count=Math.max(P.count,q.start+q.count-P.start):(++U,v[U]=q)}v.length=U+1;let N=e.getParameter(i.UNPACK_ROW_LENGTH),O=e.getParameter(i.UNPACK_SKIP_PIXELS),Y=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,P=v.length;B<P;B++){let q=v[B],et=Math.floor(q.start/4),j=Math.ceil(q.count/4),it=et%T.width,bt=Math.floor(et/T.width),Nt=j,Et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,it,bt,Nt,Et,Q,Tt,T.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,N),e.pixelStorei(i.UNPACK_SKIP_PIXELS,O),e.pixelStorei(i.UNPACK_SKIP_ROWS,Y)}}function It(D,T,Q){let Tt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Tt=i.TEXTURE_3D);let yt=le(D,T),v=T.source;e.bindTexture(Tt,D.__webglTexture,i.TEXTURE0+Q);let U=n.get(v);if(v.version!==U.__version||yt===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Et=Ce.getPrimaries(Ce.workingColorSpace),ie=T.colorSpace===Bi?null:Ce.getPrimaries(T.colorSpace),Jt=T.colorSpace===Bi||Et===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let O=b(T.image,!1,s.maxTextureSize);O=Vt(T,O);let Y=r.convert(T.format,T.colorSpace),B=r.convert(T.type),P=E(T.internalFormat,Y,B,T.normalized,T.colorSpace,T.isVideoTexture);Qt(Tt,T);let q,et=T.mipmaps,j=T.isVideoTexture!==!0,it=U.__version===void 0||yt===!0,bt=v.dataReady,Nt=R(T,O);if(T.isDepthTexture)P=g(T.format===vi,T.type),it&&(j?e.texStorage2D(i.TEXTURE_2D,1,P,O.width,O.height):e.texImage2D(i.TEXTURE_2D,0,P,O.width,O.height,0,Y,B,null));else if(T.isDataTexture)if(et.length>0){j&&it&&e.texStorage2D(i.TEXTURE_2D,Nt,P,et[0].width,et[0].height);for(let Et=0,ie=et.length;Et<ie;Et++)q=et[Et],j?bt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,q.width,q.height,Y,B,q.data):e.texImage2D(i.TEXTURE_2D,Et,P,q.width,q.height,0,Y,B,q.data);T.generateMipmaps=!1}else j?(it&&e.texStorage2D(i.TEXTURE_2D,Nt,P,O.width,O.height),bt&&Ut(T,O,Y,B)):e.texImage2D(i.TEXTURE_2D,0,P,O.width,O.height,0,Y,B,O.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){j&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,P,et[0].width,et[0].height,O.depth);for(let Et=0,ie=et.length;Et<ie;Et++)if(q=et[Et],T.format!==Kn)if(Y!==null)if(j){if(bt)if(T.layerUpdates.size>0){let Jt=yh(q.width,q.height,T.format,T.type);for(let Ht of T.layerUpdates){let Pt=q.data.subarray(Ht*Jt/q.data.BYTES_PER_ELEMENT,(Ht+1)*Jt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,Ht,q.width,q.height,1,Y,Pt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,q.width,q.height,O.depth,Y,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,P,q.width,q.height,O.depth,0,q.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,q.width,q.height,O.depth,Y,B,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,P,q.width,q.height,O.depth,0,Y,B,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{j&&it&&e.texStorage2D(i.TEXTURE_2D,Nt,P,et[0].width,et[0].height);for(let Et=0,ie=et.length;Et<ie;Et++)q=et[Et],T.format!==Kn?Y!==null?j?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,q.width,q.height,Y,q.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,P,q.width,q.height,0,q.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?bt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,q.width,q.height,Y,B,q.data):e.texImage2D(i.TEXTURE_2D,Et,P,q.width,q.height,0,Y,B,q.data)}else if(T.isDataArrayTexture)if(j){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,P,O.width,O.height,O.depth),bt)if(T.layerUpdates.size>0){let Et=yh(O.width,O.height,T.format,T.type);for(let ie of T.layerUpdates){let Jt=O.data.subarray(ie*Et/O.data.BYTES_PER_ELEMENT,(ie+1)*Et/O.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,O.width,O.height,1,Y,B,Jt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,Y,B,O.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,O.width,O.height,O.depth,0,Y,B,O.data);else if(T.isData3DTexture)j?(it&&e.texStorage3D(i.TEXTURE_3D,Nt,P,O.width,O.height,O.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,Y,B,O.data)):e.texImage3D(i.TEXTURE_3D,0,P,O.width,O.height,O.depth,0,Y,B,O.data);else if(T.isFramebufferTexture){if(it)if(j)e.texStorage2D(i.TEXTURE_2D,Nt,P,O.width,O.height);else{let Et=O.width,ie=O.height;for(let Jt=0;Jt<Nt;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,P,Et,ie,0,Y,B,null),Et>>=1,ie>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Et=i.canvas;if(Et.getAttribute("content")!=="drawable"&&Et.setAttribute("content","drawable"),O.hasAttribute("drawable")||O.setAttribute("drawable",""),O.parentNode!==Et){Et.appendChild(O),f.add(T),Et.onpaint=Pt=>{let ee=Pt.changedElements;for(let ye of f)ee.includes(ye.image)&&(ye.needsUpdate=!0)},Et.requestPaint();return}let ie;try{ie=Et.getElementImageDefaultSize(O)}catch(Pt){if(Pt.name!=="InvalidStateError")throw Pt;Et.requestPaint();return}let Jt=Math.ceil(ie.width),Ht=Math.ceil(ie.height);if(Jt===0||Ht===0)return;(it||D.__width!==Jt||D.__height!==Ht)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,Ht,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Jt,D.__height=Ht),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,O,{width:Jt,height:Ht}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(j&&it){let Et=Ft(et[0]);e.texStorage2D(i.TEXTURE_2D,Nt,P,Et.width,Et.height)}for(let Et=0,ie=et.length;Et<ie;Et++)q=et[Et],j?bt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Y,B,q):e.texImage2D(i.TEXTURE_2D,Et,P,Y,B,q);T.generateMipmaps=!1}else if(j){if(it){let Et=Ft(O);e.texStorage2D(i.TEXTURE_2D,Nt,P,Et.width,Et.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,B,O)}else e.texImage2D(i.TEXTURE_2D,0,P,Y,B,O);I(T)&&T.mipmapsAutoUpdate===!0&&S(Tt),U.__version=v.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Yt(D,T,Q){if(T.image.length!==6)return;let Tt=le(D,T),yt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Q);let v=n.get(yt);if(yt.version!==v.__version||Tt===!0){e.activeTexture(i.TEXTURE0+Q);let U=Ce.getPrimaries(Ce.workingColorSpace),N=T.colorSpace===Bi?null:Ce.getPrimaries(T.colorSpace),O=T.colorSpace===Bi||U===N?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let Y=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,P=[];for(let Ht=0;Ht<6;Ht++)!Y&&!B?P[Ht]=b(T.image[Ht],!0,s.maxCubemapSize):P[Ht]=B?T.image[Ht].image:T.image[Ht],P[Ht]=Vt(T,P[Ht]);let q=P[0],et=r.convert(T.format,T.colorSpace),j=r.convert(T.type),it=E(T.internalFormat,et,j,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,Nt=v.__version===void 0||Tt===!0,Et=yt.dataReady,ie=R(T,q);Qt(i.TEXTURE_CUBE_MAP,T);let Jt;if(T.isDepthTexture){if(it=g(T.format===vi,T.type),Nt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,it,q.width,q.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,it,q.width,q.height,0,et,j,null)}else if(Y){bt&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,it,q.width,q.height);for(let Ht=0;Ht<6;Ht++){Jt=P[Ht].mipmaps;for(let Pt=0;Pt<Jt.length;Pt++){let ee=Jt[Pt];T.format!==Kn?et!==null?bt?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Pt,0,0,ee.width,ee.height,et,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Pt,it,ee.width,ee.height,0,ee.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Pt,0,0,ee.width,ee.height,et,j,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Pt,it,ee.width,ee.height,0,et,j,ee.data)}}}else{if(Jt=T.mipmaps,bt&&Nt){Jt.length>0&&ie++;let Ht=Ft(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,it,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(B){bt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,P[Ht].width,P[Ht].height,et,j,P[Ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,it,P[Ht].width,P[Ht].height,0,et,j,P[Ht].data);for(let Pt=0;Pt<Jt.length;Pt++){let ye=Jt[Pt].image[Ht].image;bt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Pt+1,0,0,ye.width,ye.height,et,j,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Pt+1,it,ye.width,ye.height,0,et,j,ye.data)}}else{bt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,et,j,P[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,it,et,j,P[Ht]);for(let Pt=0;Pt<Jt.length;Pt++){let ee=Jt[Pt];bt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Pt+1,0,0,et,j,ee.image[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Pt+1,it,et,j,ee.image[Ht])}}}I(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),v.__version=yt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function zt(D,T,Q,Tt,yt,v){let U=r.convert(Q.format,Q.colorSpace),N=r.convert(Q.type),O=E(Q.internalFormat,U,N,Q.normalized,Q.colorSpace),Y=n.get(T),B=n.get(Q);if(B.__renderTarget=T,!Y.__hasExternalTextures){let P=Math.max(1,T.width>>v),q=Math.max(1,T.height>>v);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,v,O,P,q,T.depth,0,U,N,null):e.texImage2D(yt,v,O,P,q,0,U,N,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),gt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,yt,B.__webglTexture,0,mt(T)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,yt,B.__webglTexture,v),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(D,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let Tt=T.depthTexture,yt=Tt&&Tt.isDepthTexture?Tt.type:null,v=g(T.stencilBuffer,yt),U=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(T),v,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(T),v,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,v,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,D)}else{let Tt=T.textures;for(let yt=0;yt<Tt.length;yt++){let v=Tt[yt],U=r.convert(v.format,v.colorSpace),N=r.convert(v.type),O=E(v.internalFormat,U,N,v.normalized,v.colorSpace);gt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(T),O,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(T),O,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,O,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(D,T,Q){let Tt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=n.get(T.depthTexture);yt.__renderTarget=T;let v=Tt?T.depthTexture.image[0]:T.depthTexture.image;(!yt.__webglTexture||v.width!==T.width||v.height!==T.height)&&(v.width=T.width,v.height=T.height,T.depthTexture.needsUpdate=!0),Tt?Ct(T.depthTexture,0):At(T.depthTexture,0);let U=yt.__webglTexture,N=mt(T),O=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Y=T.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===gi)gt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,O,U,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,Y,O,U,0);else if(T.depthTexture.format===vi)gt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,O,U,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,Y,O,U,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(D){let T=n.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let Tt=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Tt){let yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Tt.removeEventListener("dispose",yt)};Tt.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=Tt}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let Tt=0;Tt<6;Tt++)ut(T.__webglFramebuffer[Tt],D,Tt);else D.texture.mipmaps.length>0?ut(T.__webglFramebuffer[0],D,0):ut(T.__webglFramebuffer,D,0);else if(Q){T.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Tt]),T.__webglDepthbuffer[Tt]===void 0)T.__webglDepthbuffer[Tt]=i.createRenderbuffer(),Zt(T.__webglDepthbuffer[Tt],D,!1);else{let yt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,v=T.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,v),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,v)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Zt(T.__webglDepthbuffer,D,!1);else{let yt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,v=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,v),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,v)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(D,T,Q){let Tt=n.get(D);T!==void 0&&zt(Tt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&_t(D)}function W(D){let T=D.texture,Q=n.get(D),Tt=n.get(T);D.addEventListener("dispose",X),w(D);let yt=D.textures,v=D.isWebGLCubeRenderTarget===!0,U=yt.length>1;if(U||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=T.version,a.memory.textures++),v){Q.__webglFramebuffer=[];for(let N=0;N<6;N++)if(T.mipmaps.length>0){Q.__webglFramebuffer[N]=[];for(let O=0;O<T.mipmaps.length;O++)Q.__webglFramebuffer[N][O]=i.createFramebuffer()}else Q.__webglFramebuffer[N]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let N=0;N<T.mipmaps.length;N++)Q.__webglFramebuffer[N]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(U)for(let N=0,O=yt.length;N<O;N++){let Y=n.get(yt[N]);Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&gt(D)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let N=0;N<yt.length;N++){let O=yt[N];Q.__webglColorRenderbuffer[N]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[N]);let Y=r.convert(O.format,O.colorSpace),B=r.convert(O.type),P=E(O.internalFormat,Y,B,O.normalized,O.colorSpace,D.isXRRenderTarget===!0),q=mt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,P,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,Q.__webglColorRenderbuffer[N])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(Q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(v){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,T);for(let N=0;N<6;N++)if(T.mipmaps.length>0)for(let O=0;O<T.mipmaps.length;O++)zt(Q.__webglFramebuffer[N][O],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,O);else zt(Q.__webglFramebuffer[N],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);I(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(U){for(let N=0,O=yt.length;N<O;N++){let Y=yt[N],B=n.get(Y),P=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(P=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,B.__webglTexture),Qt(P,Y),zt(Q.__webglFramebuffer,D,Y,i.COLOR_ATTACHMENT0+N,P,0),I(Y)&&S(P)}e.unbindTexture()}else{let N=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(N=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Tt.__webglTexture),Qt(N,T),T.mipmaps.length>0)for(let O=0;O<T.mipmaps.length;O++)zt(Q.__webglFramebuffer[O],D,T,i.COLOR_ATTACHMENT0,N,O);else zt(Q.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,N,0);I(T)?S(N):T.mipmaps.length>0&&i.texParameteri(N,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&_t(D)}function A(D){let T=D.textures;for(let Q=0,Tt=T.length;Q<Tt;Q++){let yt=T[Q];if(I(yt)&&yt.mipmapsAutoUpdate===!0){let v=L(D),U=n.get(yt).__webglTexture;e.bindTexture(v,U),S(v),e.unbindTexture()}}}let ht=[];function vt(D){if(D.samples>0){if(gt(D)===!1){let T=D.textures,Q=D.width,Tt=D.height,yt=i.COLOR_BUFFER_BIT,v=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=n.get(D),N=T.length>1;if(N)for(let Y=0;Y<T.length;Y++)e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let Y=0;Y<T.length;Y++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),N){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,U.__webglColorRenderbuffer[Y]);let B=n.get(T[Y]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Q,Tt,0,0,Q,Tt,yt,i.NEAREST),l===!0&&(ht.length=0,ht.push(i.COLOR_ATTACHMENT0+Y),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ht.push(v),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),N)for(let Y=0;Y<T.length;Y++){e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,U.__webglColorRenderbuffer[Y]);let B=n.get(T[Y]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function mt(D){return Math.min(s.maxSamples,D.samples)}function gt(D){let T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function re(D){let T=a.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function Vt(D,T){let Q=D.colorSpace,Tt=D.format,yt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==Br&&Q!==Bi&&(Ce.getTransfer(Q)===Be?(Tt!==Kn||yt!==Ln)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",Q)),T}function Ft(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=lt,this.getTextureUnits=xt,this.setTextureUnits=Rt,this.setTexture2D=At,this.setTexture2DArray=Lt,this.setTexture3D=Gt,this.setTextureCube=Ct,this.rebindTextures=ft,this.setupRenderTarget=W,this.updateRenderTargetMipmap=A,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=gt,this.dispose=nt}function w_(i,t){function e(n,s=Bi){let r,a=Ce.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Kn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===al)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(a===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml||n===gl||n===xl||n===xa||n===_l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return a===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yl||n===vl||n===Ml||n===Sl||n===bl||n===Tl||n===wl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return a===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===_a||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:A_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends xi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,_=null,M=typeof XRWebGLBinding<"u",d=new Ch,p={},b=e.getContextAttributes(),I=null,S=null,L=[],E=[],g=new Dt,R=null,w=null,y=new Mn;y.viewport=new Ne;let F=new Mn;F.viewport=new Ne;let X=[y,F],G=new Qo,$=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pt){let At=L[pt];return At===void 0&&(At=new Qs,L[pt]=At),At.getTargetRaySpace()},this.getControllerGrip=function(pt){let At=L[pt];return At===void 0&&(At=new Qs,L[pt]=At),At.getGripSpace()},this.getHand=function(pt){let At=L[pt];return At===void 0&&(At=new Qs,L[pt]=At),At.getHandSpace()};function ot(pt){let At=E.indexOf(pt.inputSource);if(At===-1)return;let Lt=L[At];Lt!==void 0&&(Lt.update(pt.inputSource,pt.frame,c||a),Lt.dispatchEvent({type:pt.type,data:pt.inputSource}))}function tt(){s.removeEventListener("select",ot),s.removeEventListener("selectstart",ot),s.removeEventListener("selectend",ot),s.removeEventListener("squeeze",ot),s.removeEventListener("squeezestart",ot),s.removeEventListener("squeezeend",ot),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",Z);for(let pt=0;pt<L.length;pt++){let At=E[pt];At!==null&&(E[pt]=null,L[pt].disconnect(At))}$=null,nt=null,d.reset();for(let pt in p)delete p[pt];if(t.setRenderTarget(I),m=null,u=null,f=null,s=null,S=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(g.width,g.height,!1),w!==null){let pt=w.camera;pt.fov=w.fov,pt.zoom=w.zoom,pt.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pt){r=pt,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pt){o=pt,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(pt){c=pt},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(pt){if(s=pt,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",ot),s.addEventListener("selectstart",ot),s.addEventListener("selectend",ot),s.addEventListener("squeeze",ot),s.addEventListener("squeezestart",ot),s.addEventListener("squeezeend",ot),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",Z),b.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Gt=null,Ct=null;b.depth&&(Ct=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=b.stencil?vi:gi,Gt=b.stencil?bs:ci);let Bt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Rn(u.textureWidth,u.textureHeight,{format:Kn,type:Ln,depthTexture:new Di(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Lt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Rn(m.framebufferWidth,m.framebufferHeight,{format:Kn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Z(pt){for(let At=0;At<pt.removed.length;At++){let Lt=pt.removed[At],Gt=E.indexOf(Lt);Gt>=0&&(E[Gt]=null,L[Gt].disconnect(Lt))}for(let At=0;At<pt.added.length;At++){let Lt=pt.added[At],Gt=E.indexOf(Lt);if(Gt===-1){for(let Bt=0;Bt<L.length;Bt++)if(Bt>=E.length){E.push(Lt),Gt=Bt;break}else if(E[Bt]===null){E[Bt]=Lt,Gt=Bt;break}if(Gt===-1)break}let Ct=L[Gt];Ct&&Ct.connect(Lt)}}function J(pt,At){At===null?pt.matrixWorld.copy(pt.matrix):pt.matrixWorld.multiplyMatrices(At.matrixWorld,pt.matrix),pt.matrixWorldInverse.copy(pt.matrixWorld).invert()}this.updateCamera=function(pt){if(s===null)return;let At=pt.near,Lt=pt.far;d.texture!==null&&(d.depthNear>0&&(At=d.depthNear),d.depthFar>0&&(Lt=d.depthFar)),G.near=F.near=y.near=At,G.far=F.far=y.far=Lt,($!==G.near||nt!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),$=G.near,nt=G.far),G.layers.mask=pt.layers.mask|6,y.layers.mask=G.layers.mask&-5,F.layers.mask=G.layers.mask&-3;let Gt=pt.parent,Ct=G.cameras;J(G,Gt);for(let Bt=0;Bt<Ct.length;Bt++)J(Ct[Bt],Gt);G.projectionMatrix.copy(y.projectionMatrix),G.projectionMatrixInverse.copy(y.projectionMatrixInverse),w===null&&pt.isPerspectiveCamera&&(w={camera:pt,fov:pt.fov,zoom:pt.zoom}),lt(pt,G,Gt)};function lt(pt,At,Lt){Lt===null?pt.matrix.copy(At.matrixWorld):(pt.matrix.copy(Lt.matrixWorld),pt.matrix.invert(),pt.matrix.multiply(At.matrixWorld)),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.updateMatrixWorld(!0),pt.projectionMatrix.copy(At.projectionMatrix),pt.projectionMatrixInverse.copy(At.projectionMatrixInverse),pt.isPerspectiveCamera&&(pt.fov=To*2*Math.atan(1/pt.projectionMatrix.elements[5]),pt.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(pt){l=pt,u!==null&&(u.fixedFoveation=pt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=pt)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(G)},this.getCameraTexture=function(pt){return p[pt]};let xt=null;function Rt(pt,At){if(h=At.getViewerPose(c||a),_=At,h!==null){let Lt=h.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let Gt=!1;Lt.length!==G.cameras.length&&(G.cameras.length=0,Gt=!0);for(let kt=0;kt<Lt.length;kt++){let Qt=Lt[kt],le=null;if(m!==null)le=m.getViewport(Qt);else{let Ut=f.getViewSubImage(u,Qt);le=Ut.viewport,kt===0&&(t.setRenderTargetTextures(S,Ut.colorTexture,Ut.depthStencilTexture),t.setRenderTarget(S))}let wt=X[kt];wt===void 0&&(wt=new Mn,wt.layers.enable(kt),wt.viewport=new Ne,X[kt]=wt),wt.matrix.fromArray(Qt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Qt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(le.x,le.y,le.width,le.height),kt===0&&(G.matrix.copy(wt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Gt===!0&&G.cameras.push(wt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let kt=f.getDepthInformation(Lt[0]);kt&&kt.isValid&&kt.texture&&d.init(kt,s.renderState)}if(Ct&&Ct.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<Lt.length;kt++){let Qt=Lt[kt].camera;if(Qt){let le=p[Qt];le||(le=new Jr,p[Qt]=le);let wt=f.getCameraImage(Qt);le.sourceTexture=wt}}}}for(let Lt=0;Lt<L.length;Lt++){let Gt=E[Lt],Ct=L[Lt];Gt!==null&&Ct!==void 0&&Ct.update(Gt,At,c||a)}xt&&xt(pt,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),_=null}let Ot=new nd;Ot.setAnimationLoop(Rt),this.setAnimationLoop=function(pt){xt=pt},this.dispose=function(){}}},R_=new pe,fd=new _e;fd.set(-1,0,0,0,1,0,0,0,1);function C_(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,gh(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,b,I,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&m(d,p,S)):p.isMeshMatcapMaterial?(r(d,p),_(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),M(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,b,I):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===nn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===nn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let b=t.get(p),I=b.envMap,S=b.envMapRotation;I&&(d.envMap.value=I,d.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(S)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(fd),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,b,I){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*b,d.scale.value=I*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,b){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,p){p.matcap&&(d.matcap.value=p.matcap)}function M(d,p){let b=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I_(i,t,e,n){let s={},r={};function a(b,I){let S=I.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,I){let S=s[b.id];S===void 0&&(_(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",d));let L=I.program;n.updateUBOMapping(b,L);let E=t.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function l(b){let I=i.createBuffer(),S=b.__size,L=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,S,L),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(b){let I=s[b.id],S=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let E=0,g=S.length;E<g;E++){let R=S[E];if(Array.isArray(R))for(let w=0,y=R.length;w<y;w++)h(R[w],E,w,L);else h(R,E,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,I,S,L){if(u(b,I,S,L)===!0){let E=b.__offset,g=b.value;if(Array.isArray(g)){let R=0;for(let w=0;w<g.length;w++){let y=g[w],F=M(y,!0);f(y,b.__data,R),R+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function f(b,I,S){typeof b=="number"||typeof b=="boolean"?I[S]=b:b.isMatrix3?(I[S]=b.elements[0],I[S+1]=b.elements[1],I[S+2]=b.elements[2],I[S+3]=0,I[S+4]=b.elements[3],I[S+5]=b.elements[4],I[S+6]=b.elements[5],I[S+7]=0,I[S+8]=b.elements[6],I[S+9]=b.elements[7],I[S+10]=b.elements[8],I[S+11]=0):ArrayBuffer.isView(b)?I.set(b.subarray(0,I.length-S),S):b.toArray(I,S)}function u(b,I,S,L){let E=b.value,g=I+"_"+S;if(Array.isArray(E)){L[g]===void 0&&(L[g]=[]);let R=L[g],w=!1;for(let y=0;y<E.length;y++)m(E[y],R,y)===!0&&(w=!0);return w}return m(E,L,g)}function m(b,I,S){if(I[S]===void 0)return typeof b=="number"||typeof b=="boolean"?I[S]=b:ArrayBuffer.isView(b)?I[S]=b.slice():I[S]=b.clone(),!0;{let L=I[S];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return I[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(L.equals(b)===!1)return L.copy(b),!0}}return!1}function _(b){let I=b.uniforms,S=0,L=16;for(let g=0,R=I.length;g<R;g++){let w=Array.isArray(I[g])?I[g]:[I[g]];for(let y=0,F=w.length;y<F;y++){let X=w[y],G=Array.isArray(X.value)?X.value:[X.value],$=Array.isArray(I[g])||Array.isArray(X.value),nt=S;for(let tt=0,Z=G.length;tt<Z;tt++){let J=G[tt],lt=M(J,$),xt=S%L,Rt=xt%lt.boundary,Ot=xt+Rt;S+=Rt,Ot!==0&&L-Ot<lt.storage&&(S+=L-Ot),tt===0&&(nt=S),S+=lt.storage}let ot=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ot((S-nt)/Float32Array.BYTES_PER_ELEMENT),X.__offset=nt}}let E=S%L;return E>0&&(S+=L-E),b.__size=S,b.__cache={},this}function M(b,I){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):he("WebGLRenderer: Unsupported uniform value type.",b),I===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(b){let I=b.target;I.removeEventListener("dispose",d),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var P_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function L_(){return Mi===null&&(Mi=new er(P_,16,16,rs,Vn),Mi.name="DFG_LUT",Mi.minFilter=En,Mi.magFilter=En,Mi.wrapS=pi,Mi.wrapT=pi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var ql=class{constructor(t={}){let{canvas:e=vf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Ln}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=m,d=new Set([ll,ol,al]),p=new Set([Ln,ci,cr,bs,il,sl]),b=new Uint32Array(4),I=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,E=null,g=[],R=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,F=!1,X=null,G=null,$=null,nt=null;this._outputColorSpace=qe;let ot=0,tt=0,Z=null,J=-1,lt=null,xt=new Ne,Rt=new Ne,Ot=null,pt=new $t(0),At=0,Lt=e.width,Gt=e.height,Ct=1,Bt=null,se=null,kt=new Ne(0,0,Lt,Gt),Qt=new Ne(0,0,Lt,Gt),le=!1,wt=new Yi,Ut=new Co,It=!1,Yt=!1,zt=new pe,Zt=new K,ut=new Ne,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function W(){return Z===null?Ct:1}let A=n;function ht(x,C){return e.getContext(x,C)}let vt,mt,gt,re,Vt,Ft,D,T,Q,Tt,yt,v,U,N,O,Y,B,P,q,et,j,it,bt;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),A===null){let C="webgl2";if(A=ht(C,x),A===null)throw ht(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(x){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),ue("WebGLRenderer: "+x.message),x}function Nt(){vt=new Hg(A),vt.init(),j=new w_(A,vt),mt=new Lg(A,vt,t,j),gt=new b_(A,vt),mt.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),G=A.createFramebuffer(),$=A.createFramebuffer(),nt=A.createFramebuffer(),re=new Xg(A),Vt=new c_,Ft=new T_(A,vt,gt,Vt,mt,j,re),D=new Vg(y),T=new qp(A),it=new Ig(A,T),Q=new Wg(A,T,re,it),Tt=new Zg(A,Q,T,it,re),P=new Yg(A,mt,Ft),O=new Dg(Vt),yt=new l_(y,D,vt,mt,it,O),v=new C_(y,Vt),U=new u_,N=new x_(vt),B=new Cg(y,D,gt,Tt,_,l),Y=new S_(y,Tt,mt),bt=new I_(A,re,mt,gt),q=new Pg(A,vt,re),et=new qg(A,vt,re),re.programs=yt.programs,y.capabilities=mt,y.extensions=vt,y.properties=Vt,y.renderLists=U,y.shadowMap=Y,y.state=gt,y.info=re}M!==Ln&&(w=new $g(M,e.width,e.height,o,s,r));let Et=new Ih(y,A);this.xr=Et,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let x=vt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=vt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(x){x===void 0||x===Ct||(Ct=x,this.setSize(Lt,Gt,!1))},this.getSize=function(x){return x.set(Lt,Gt)},this.setSize=function(x,C,H=!0){if(Et.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=x,Gt=C,e.width=Math.floor(x*Ct),e.height=Math.floor(C*Ct),H===!0&&(e.style.width=x+"px",e.style.height=C+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,x,C)},this.getDrawingBufferSize=function(x){return x.set(Lt*Ct,Gt*Ct).floor()},this.setDrawingBufferSize=function(x,C,H){Lt=x,Gt=C,Ct=H,e.width=Math.floor(x*H),e.height=Math.floor(C*H),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,x,C)},this.setEffects=function(x){if(M===Ln){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let C=0;C<x.length;C++)if(x[C].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(xt)},this.getViewport=function(x){return x.copy(kt)},this.setViewport=function(x,C,H,z){x.isVector4?kt.set(x.x,x.y,x.z,x.w):kt.set(x,C,H,z),gt.viewport(xt.copy(kt).multiplyScalar(W()).round())},this.getScissor=function(x){return x.copy(Qt)},this.setScissor=function(x,C,H,z){x.isVector4?Qt.set(x.x,x.y,x.z,x.w):Qt.set(x,C,H,z),gt.scissor(Rt.copy(Qt).multiplyScalar(W()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(x){gt.setScissorTest(le=x)},this.setOpaqueSort=function(x){Bt=x},this.setTransparentSort=function(x){se=x},this.getClearColor=function(x){return x.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(x=!0,C=!0,H=!0){let z=0;if(x){let k=!1;if(Z!==null){let rt=Z.texture.format;k=d.has(rt)}if(k){let rt=Z.texture.type,ct=p.has(rt),St=B.getClearColor(),Mt=B.getClearAlpha(),te=St.r,qt=St.g,oe=St.b;ct?(b[0]=te,b[1]=qt,b[2]=oe,b[3]=Mt,A.clearBufferuiv(A.COLOR,0,b)):(I[0]=te,I[1]=qt,I[2]=oe,I[3]=Mt,A.clearBufferiv(A.COLOR,0,I))}else z|=A.COLOR_BUFFER_BIT}C&&(z|=A.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),X=x},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),w!==null&&w.dispose(),B.dispose(),U.dispose(),N.dispose(),Ft.dispose(),Vt.dispose(),D.dispose(),Tt.dispose(),Q.dispose(),it.dispose(),bt.dispose(),yt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",pn),Et.removeEventListener("sessionend",De),ge.stop()};function ie(x){x.preventDefault(),kr("WebGLRenderer: Context Lost."),F=!0}function Jt(){kr("WebGLRenderer: Context Restored."),F=!1;let x=re.autoReset,C=Y.enabled,H=Y.autoUpdate,z=Y.needsUpdate,k=Y.type;Nt(),re.autoReset=x,Y.enabled=C,Y.autoUpdate=H,Y.needsUpdate=z,Y.type=k}function Ht(x){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Pt(x){let C=x.target;C.removeEventListener("dispose",Pt),ee(C)}function ee(x){ye(x),Vt.remove(x)}function ye(x){let C=Vt.get(x).programs;C!==void 0&&(C.forEach(function(H){yt.releaseProgram(H)}),(x.isShaderMaterial||x.isNodeMaterial)&&yt.releaseShaderCache(x))}this.renderBufferDirect=function(x,C,H,z,k,rt){C===null&&(C=_t);let ct=k.isMesh&&k.matrixWorld.determinantAffine()<0,St=V(x,C,H,z,k);gt.setMaterial(z,ct);let Mt=H.index,te=1;if(z.wireframe===!0){if(Mt=Q.getWireframeAttribute(H),Mt===void 0)return;te=2}let qt=H.drawRange,oe=H.attributes.position,Xt=qt.start*te,Wt=(qt.start+qt.count)*te;rt!==null&&(Xt=Math.max(Xt,rt.start*te),Wt=Math.min(Wt,(rt.start+rt.count)*te)),Mt!==null?(Xt=Math.max(Xt,0),Wt=Math.min(Wt,Mt.count)):oe!=null&&(Xt=Math.max(Xt,0),Wt=Math.min(Wt,oe.count));let Me=Wt-Xt;if(Me<0||Me===1/0)return;it.setup(k,z,St,H,Mt);let be,xe=q;if(Mt!==null&&(be=T.get(Mt),xe=et,xe.setIndex(be)),k.isMesh)z.wireframe===!0?(gt.setLineWidth(z.wireframeLinewidth*W()),xe.setMode(A.LINES)):xe.setMode(A.TRIANGLES);else if(k.isLine){let Fe=z.linewidth;Fe===void 0&&(Fe=1),gt.setLineWidth(Fe*W()),k.isLineSegments?xe.setMode(A.LINES):k.isLineLoop?xe.setMode(A.LINE_LOOP):xe.setMode(A.LINE_STRIP)}else k.isPoints?xe.setMode(A.POINTS):k.isSprite&&xe.setMode(A.TRIANGLES);if(k.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))xe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Fe=k._multiDrawStarts,Kt=k._multiDrawCounts,Ze=k._multiDrawCount,Ie=Mt?T.get(Mt).bytesPerElement:1,bi=Vt.get(z).currentProgram.getUniforms();for(let cn=0;cn<Ze;cn++)bi.setValue(A,"_gl_DrawID",cn),xe.render(Fe[cn]/Ie,Kt[cn])}else if(k.isInstancedMesh)xe.renderInstances(Xt,Me,k.count);else if(H.isInstancedBufferGeometry){let Fe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Kt=Math.min(H.instanceCount,Fe);xe.renderInstances(Xt,Me,Kt)}else xe.render(Xt,Me)};function we(x,C,H,z){X!==null&&x.isNodeMaterial&&X.setObject(z,x),It===!0&&O.setState(x,H,!1),x.transparent===!0&&x.side===Le&&x.forceSinglePass===!1?(x.side=nn,x.needsUpdate=!0,ls(x,C,z),x.side=ns,x.needsUpdate=!0,ls(x,C,z),x.side=Le):ls(x,C,z)}this.compile=function(x,C,H=null){H===null&&(H=x),X!==null&&X.renderStart(x,C,H),E=N.get(H),E.init(C),R.push(E),H.traverseVisible(function(k){k.isLight&&k.layers.test(C.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),x!==H&&x.traverseVisible(function(k){k.isLight&&k.layers.test(C.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),Yt=this.localClippingEnabled,It=O.init(this.clippingPlanes,Yt),It===!0&&O.setGlobalState(this.clippingPlanes,C),X!==null&&Y.render(E.state.shadowsArray,H,C);let z=new Set;return x.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let rt=k.material;if(rt)if(Array.isArray(rt))for(let ct=0;ct<rt.length;ct++){let St=rt[ct];we(St,H,C,k),z.add(St)}else we(rt,H,C,k),z.add(rt)}),E=R.pop(),X!==null&&X.renderEnd(),z},this.compileAsync=function(x,C,H=null){let z=this.compile(x,C,H);return new Promise(k=>{function rt(){if(z.forEach(function(ct){let Mt=Vt.get(ct).currentProgram;(Mt===void 0||Mt.isReady())&&z.delete(ct)}),z.size===0){k(x);return}setTimeout(rt,10)}vt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ze=null;function sn(x){ze&&ze(x)}function pn(){ge.stop()}function De(){ge.start()}let ge=new nd;ge.setAnimationLoop(sn),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(x){ze=x,Et.setAnimationLoop(x),x===null?ge.stop():ge.start()},Et.addEventListener("sessionstart",pn),Et.addEventListener("sessionend",De),this.render=function(x,C){if(C!==void 0&&C.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;X!==null&&X.renderStart(x,C);let H=Et.enabled===!0&&Et.isPresenting===!0,z=w!==null&&(Z===null||H)&&w.begin(y,Z);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(C),C=Et.getCamera()),x.isScene===!0&&x.onBeforeRender(y,x,C,Z),E=N.get(x,R.length),E.init(C),E.state.textureUnits=Ft.getTextureUnits(),R.push(E),zt.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?Ut.setFromArrayCamera(C):wt.setFromProjectionMatrix(zt,Wn,C.reversedDepth),Yt=this.localClippingEnabled,It=O.init(this.clippingPlanes,Yt),L=U.get(x,g.length),L.init(),g.push(L),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let ct=y.xr.getDepthSensingMesh();ct!==null&&ve(ct,C,-1/0,y.sortObjects)}ve(x,C,0,y.sortObjects),L.finish(),X!==null&&X.updateLights(E.state.lightsArray),y.sortObjects===!0&&L.sort(Bt,se),ft=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,ft&&B.addToRenderList(L,x),this.info.autoReset===!0&&this.info.reset(),It===!0&&O.beginShadows();let k=E.state.shadowsArray;if(Y.render(k,x,C),It===!0&&O.endShadows(),(z&&w.hasRenderPass())===!1){let ct=L.opaque,St=L.transmissive;if(E.setupLights(),C.isArrayCamera){let Mt=C.cameras;if(St.length>0)for(let te=0,qt=Mt.length;te<qt;te++){let oe=Mt[te];Nn(ct,St,x,oe)}ft&&B.render(x);for(let te=0,qt=Mt.length;te<qt;te++){let oe=Mt[te];on(L,x,oe,oe.viewport)}}else St.length>0&&Nn(ct,St,x,C),ft&&B.render(x),on(L,x,C)}Z!==null&&tt===0&&(Ft.updateMultisampleRenderTarget(Z),Ft.updateRenderTargetMipmap(Z)),z&&w.end(y),x.isScene===!0&&x.onAfterRender(y,x,C),it.resetDefaultState(),J=-1,lt=null,R.pop(),R.length>0?(E=R[R.length-1],Ft.setTextureUnits(E.state.textureUnits),It===!0&&O.setGlobalState(y.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?L=g[g.length-1]:L=null,X!==null&&X.renderEnd()};function ve(x,C,H,z){if(x.visible===!1)return;if(x.layers.test(C.layers)){if(x.isGroup)H=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(C);else if(x.isLight)E.pushLight(x),x.castShadow&&E.pushShadow(x);else if(x.isSprite){let ct=C.isArrayCamera?Ut:wt;if(!x.frustumCulled||x.intersectsFrustum(ct)){z&&ut.setFromMatrixPosition(x.matrixWorld).applyMatrix4(zt);let St=Tt.update(x),Mt=x.material;Mt.visible&&L.push(x,St,Mt,H,ut.z,null,C)}}else if(x.isMesh||x.isLine||x.isPoints){let ct=C.isArrayCamera?Ut:wt;if(!x.frustumCulled||x.intersectsFrustum(ct)){let St=Tt.update(x),Mt=x.material;if(z&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ut.copy(x.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ut.copy(St.boundingSphere.center)),ut.applyMatrix4(x.matrixWorld).applyMatrix4(zt)),Array.isArray(Mt)){let te=St.groups;for(let qt=0,oe=te.length;qt<oe;qt++){let Xt=te[qt],Wt=Mt[Xt.materialIndex];Wt&&Wt.visible&&L.push(x,St,Wt,H,ut.z,Xt,C)}}else Mt.visible&&L.push(x,St,Mt,H,ut.z,null,C)}}}let rt=x.children;for(let ct=0,St=rt.length;ct<St;ct++)ve(rt[ct],C,H,z)}function on(x,C,H,z){let{opaque:k,transmissive:rt,transparent:ct}=x;E.setupLightsView(H),It===!0&&O.setGlobalState(y.clippingPlanes,H),z&&gt.viewport(xt.copy(z)),k.length>0&&ln(k,C,H),rt.length>0&&ln(rt,C,H),ct.length>0&&ln(ct,C,H),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Nn(x,C,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Xt=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new Rn(1,1,{generateMipmaps:!0,type:Xt?Vn:Ln,minFilter:Oi,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let rt=E.state.transmissionRenderTarget[z.id],ct=z.viewport||xt;rt.setSize(ct.z*y.transmissionResolutionScale,ct.w*y.transmissionResolutionScale);let St=y.getRenderTarget(),Mt=y.getActiveCubeFace(),te=y.getActiveMipmapLevel();y.setRenderTarget(rt),y.getClearColor(pt),At=y.getClearAlpha(),At<1&&y.setClearColor(16777215,.5),y.clear(),ft&&B.render(H);let qt=y.toneMapping;y.toneMapping=$n;let oe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),It===!0&&O.setGlobalState(y.clippingPlanes,z),ln(x,H,z),Ft.updateMultisampleRenderTarget(rt),Ft.updateRenderTargetMipmap(rt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Wt=0,Me=C.length;Wt<Me;Wt++){let be=C[Wt],{object:xe,geometry:Fe,material:Kt,group:Ze}=be;if(Kt.side===Le&&xe.layers.test(z.layers)){let Ie=Kt.side;Kt.side=nn,Kt.needsUpdate=!0,vr(xe,H,z,Fe,Kt,Ze),Kt.side=Ie,Kt.needsUpdate=!0,Xt=!0}}Xt===!0&&(Ft.updateMultisampleRenderTarget(rt),Ft.updateRenderTargetMipmap(rt))}y.setRenderTarget(St,Mt,te),y.setClearColor(pt,At),oe!==void 0&&(z.viewport=oe),y.toneMapping=qt}function ln(x,C,H){let z=C.isScene===!0?C.overrideMaterial:null;for(let k=0,rt=x.length;k<rt;k++){let ct=x[k],{object:St,geometry:Mt,group:te}=ct,qt=ct.material;qt.allowOverride===!0&&z!==null&&(qt=z),St.layers.test(H.layers)&&vr(St,C,H,Mt,qt,te)}}function vr(x,C,H,z,k,rt){X!==null&&k.isNodeMaterial&&X.setObject(x,k),x.onBeforeRender(y,C,H,z,k,rt),x.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),k.onBeforeRender(y,C,H,z,x,rt),k.transparent===!0&&k.side===Le&&k.forceSinglePass===!1?(k.side=nn,k.needsUpdate=!0,y.renderBufferDirect(H,C,z,k,x,rt),k.side=ns,k.needsUpdate=!0,y.renderBufferDirect(H,C,z,k,x,rt),k.side=Le):y.renderBufferDirect(H,C,z,k,x,rt),x.onAfterRender(y,C,H,z,k,rt)}function Aa(x){let C=0;for(let H of x)H.texture!==null&&C++;return C}function ls(x,C,H){C.isScene!==!0&&(C=_t);let z=Vt.get(x),k=E.state.lights,rt=E.state.shadowsArray,ct=k.state.version,St=yt.getParameters(x,k.state,rt,C,H,E.state.lightProbeGridArray),Mt=yt.getProgramCacheKey(St),te=z.programs;z.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,z.fog=C.fog;let qt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;z.envMap=D.get(x.envMap||z.environment,qt),z.envMapRotation=z.environment!==null&&x.envMap===null?C.environmentRotation:x.envMapRotation,te===void 0&&(x.addEventListener("dispose",Pt),te=new Map,z.programs=te,z.programVariants=new Map);let oe=te.get(Mt);if(oe!==void 0){if(z.currentProgram===oe&&z.lightsStateVersion===ct)return Ra(x,St),oe}else St.uniforms=yt.getUniforms(x),X!==null&&x.isNodeMaterial&&X.build(x,H,St),x.onBeforeCompile(St,y),oe=yt.acquireProgram(St,Mt),te.set(Mt,oe),z.uniforms=St.uniforms;let Xt=z.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Xt.clippingPlanes=O.uniform),Ra(x,St),z.needsLights=st(x),z.lightsStateVersion=ct,z.needsLights&&(Xt.ambientLightColor.value=k.state.ambient,Xt.sunLights.value=k.state.sun,Xt.sunLightShadows.value=k.state.sunShadow,Xt.directionalLights.value=k.state.directional,Xt.directionalLightShadows.value=k.state.directionalShadow,Xt.spotLights.value=k.state.spot,Xt.spotLightShadows.value=k.state.spotShadow,Xt.rectAreaLights.value=k.state.rectArea,Xt.ltc_1.value=k.state.rectAreaLTC1,Xt.ltc_2.value=k.state.rectAreaLTC2,Xt.pointLights.value=k.state.point,Xt.pointLightShadows.value=k.state.pointShadow,Xt.hemisphereLights.value=k.state.hemi,Xt.sunShadowMatrix.value=k.state.sunShadowMatrix,Xt.sunShadowCascade.value=k.state.sunShadowCascade,Xt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Xt.spotLightMatrix.value=k.state.spotLightMatrix,Xt.spotLightMap.value=k.state.spotLightMap,Xt.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=Aa(E.state.lightProbeGridArray),z.currentProgram=oe,z.uniformsList=null,oe}function Ea(x,C,H,z,k){let rt=Vt.get(x),ct=rt.currentProgram.id+","+z+","+k,St=rt.programVariants.get(ct);return St===void 0?(St=ls(x,C,H),rt.programVariants.set(ct,St)):(rt.currentProgram=St,rt.uniformsList=null,rt.outputColorSpace=z,rt.toneMapping=k),St}function Mr(x){if(x.uniformsList===null){let C=x.currentProgram.getUniforms();x.uniformsList=hr.seqWithValue(C.seq,x.uniforms)}return x.uniformsList}function Ra(x,C){let H=Vt.get(x);H.outputColorSpace=C.outputColorSpace,H.batching=C.batching,H.batchingColor=C.batchingColor,H.instancing=C.instancing,H.instancingColor=C.instancingColor,H.instancingMorph=C.instancingMorph,H.skinning=C.skinning,H.morphTargets=C.morphTargets,H.morphNormals=C.morphNormals,H.morphColors=C.morphColors,H.morphTargetsCount=C.morphTargetsCount,H.numClippingPlanes=C.numClippingPlanes,H.numIntersection=C.numClipIntersection,H.vertexAlphas=C.vertexAlphas,H.vertexTangents=C.vertexTangents,H.toneMapping=C.toneMapping}function V(x,C,H,z,k){C.isScene!==!0&&(C=_t),Ft.resetTextureUnits();let rt=C.fog,ct=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?C.environment:null,St=Z===null?y.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ce.workingColorSpace,Mt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,te=D.get(z.envMap||ct,Mt),qt=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,oe=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Xt=!!H.morphAttributes.position,Wt=!!H.morphAttributes.normal,Me=!!H.morphAttributes.color,be=$n;z.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(be=y.toneMapping);let xe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Fe=xe!==void 0?xe.length:0,Kt=Vt.get(z),Ze=E.state.lights;if(It===!0&&(Yt===!0||x!==lt)){let He=x===lt&&z.id===J;O.setState(z,x,He)}let Ie=!1,bi=!1;z.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Ze.state.version||k.isBatchedMesh&&Kt.batching===!1||!k.isBatchedMesh&&Kt.batching===!0||k.isBatchedMesh&&Kt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Kt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Kt.instancing===!1||!k.isInstancedMesh&&Kt.instancing===!0||k.isSkinnedMesh&&Kt.skinning===!1||!k.isSkinnedMesh&&Kt.skinning===!0||k.isInstancedMesh&&Kt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Kt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Kt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Kt.instancingMorph===!1&&k.morphTexture!==null||Kt.envMap!==te||z.fog===!0&&Kt.fog!==rt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==O.numPlanes||Kt.numIntersection!==O.numIntersection)||Kt.vertexAlphas!==qt||Kt.vertexTangents!==oe||Kt.morphTargets!==Xt||Kt.morphNormals!==Wt||Kt.morphColors!==Me||Kt.morphTargetsCount!==Fe||Kt.numLightProbeGrids!==Aa(E.state.lightProbeGridArray)?Ie=!0:(Kt.outputColorSpace!==St||Kt.toneMapping!==be)&&(bi=!0):(Ie=!0,Kt.__version=z.version);let cn=Kt.currentProgram;(Ie===!0||bi===!0)&&(cn=bi===!0?Ea(z,C,k,St,be):ls(z,C,k),X&&z.isNodeMaterial&&X.onUpdateProgram(z,cn,Kt));let cs=!1,ti=!1,hs=!1,Pe=cn.getUniforms(),mn=Kt.uniforms;if(gt.useProgram(cn.program)&&(cs=!0,ti=!0,hs=!0),z.id!==J&&(J=z.id,ti=!0),cs||lt!==x){gt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Pe.setValue(A,"projectionMatrix",x.projectionMatrix),Pe.setValue(A,"viewMatrix",x.matrixWorldInverse);let hn=Pe.map.cameraPosition;hn!==void 0&&hn.setValue(A,Zt.setFromMatrixPosition(x.matrixWorld)),mt.logarithmicDepthBuffer&&Pe.setValue(A,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Pe.setValue(A,"isOrthographic",x.isOrthographicCamera===!0),lt!==x&&(lt=x,ti=!0,hs=!0)}if(Kt.needsLights&&(Ze.state.sunShadowMap.length>0&&Pe.setValue(A,"sunShadowMap",Ze.state.sunShadowMap,Ft),Ze.state.directionalShadowMap.length>0&&Pe.setValue(A,"directionalShadowMap",Ze.state.directionalShadowMap,Ft),Ze.state.spotShadowMap.length>0&&Pe.setValue(A,"spotShadowMap",Ze.state.spotShadowMap,Ft),Ze.state.pointShadowMap.length>0&&Pe.setValue(A,"pointShadowMap",Ze.state.pointShadowMap,Ft)),k.isSkinnedMesh){Pe.setOptional(A,k,"bindMatrix"),Pe.setOptional(A,k,"bindMatrixInverse");let He=k.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Pe.setValue(A,"boneTexture",He.boneTexture,Ft))}k.isBatchedMesh&&(Pe.setOptional(A,k,"batchingTexture"),Pe.setValue(A,"batchingTexture",k._matricesTexture,Ft),Pe.setOptional(A,k,"batchingIdTexture"),Pe.setValue(A,"batchingIdTexture",k._indirectTexture,Ft),Pe.setOptional(A,k,"batchingColorTexture"),k._colorsTexture!==null&&Pe.setValue(A,"batchingColorTexture",k._colorsTexture,Ft));let ei=H.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&P.update(k,H,cn),(ti||Kt.receiveShadow!==k.receiveShadow)&&(Kt.receiveShadow=k.receiveShadow,Pe.setValue(A,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&C.environment!==null&&(mn.envMapIntensity.value=C.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=L_()),ti){if(Pe.setValue(A,"toneMappingExposure",y.toneMappingExposure),Kt.needsLights&&at(mn,hs),rt&&z.fog===!0&&v.refreshFogUniforms(mn,rt),v.refreshMaterialUniforms(mn,z,Ct,Gt,E.state.transmissionRenderTarget[x.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let He=S,hn=0;for(let ui of E.state.lightProbeGridArray)ui.texture!==null&&(He.textures[hn]=ui.texture,He.min[hn]=ui.boundingBox.min,He.max[hn]=ui.boundingBox.max,He.resolution[hn]=ui.resolution,He.intensity[hn]=ui.intensity,hn++);for(let ui in He)He[ui].length=hn;mn.probesSH.value=He.textures,mn.probesMin.value=He.min,mn.probesMax.value=He.max,mn.probesResolution.value=He.resolution,mn.probesIntensity.value=He.intensity}hr.upload(A,Mr(Kt),mn,Ft)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(hr.upload(A,Mr(Kt),mn,Ft),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Pe.setValue(A,"center",k.center),Pe.setValue(A,"modelViewMatrix",k.modelViewMatrix),Pe.setValue(A,"normalMatrix",k.normalMatrix),Pe.setValue(A,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let He=z.uniformsGroups;for(let hn=0,ui=He.length;hn<ui;hn++){let Vh=He[hn];bt.update(Vh,cn),bt.bind(Vh,cn)}}return cn}function at(x,C){x.ambientLightColor.needsUpdate=C,x.sunLights.needsUpdate=C,x.sunLightShadows.needsUpdate=C,x.directionalLights.needsUpdate=C,x.directionalLightShadows.needsUpdate=C,x.pointLights.needsUpdate=C,x.pointLightShadows.needsUpdate=C,x.spotLights.needsUpdate=C,x.spotLightShadows.needsUpdate=C,x.rectAreaLights.needsUpdate=C,x.hemisphereLights.needsUpdate=C}function st(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(x,C,H){let z=Vt.get(x);z.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Vt.get(x.texture).__webglTexture=C,Vt.get(x.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:H,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,C){let H=Vt.get(x);H.__webglFramebuffer=C,H.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(x,C=0,H=0){Z=x,ot=C,tt=H;let z=null,k=!1,rt=!1;if(x){let St=Vt.get(x);if(St.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(A.FRAMEBUFFER,St.__webglFramebuffer),xt.copy(x.viewport),Rt.copy(x.scissor),Ot=x.scissorTest,gt.viewport(xt),gt.scissor(Rt),gt.setScissorTest(Ot),J=-1;return}else if(St.__webglFramebuffer===void 0)Ft.setupRenderTarget(x);else if(St.__hasExternalTextures)Ft.rebindTextures(x,Vt.get(x.texture).__webglTexture,Vt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let qt=x.depthTexture;if(St.__boundDepthTexture!==qt){if(qt!==null&&Vt.has(qt)&&(x.width!==qt.image.width||x.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(x)}}let Mt=x.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(rt=!0);let te=Vt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(te[C])?z=te[C][H]:z=te[C],k=!0):x.samples>0&&Ft.useMultisampledRTT(x)===!1?z=Vt.get(x).__webglMultisampledFramebuffer:Array.isArray(te)?z=te[H]:z=te,xt.copy(x.viewport),Rt.copy(x.scissor),Ot=x.scissorTest}else xt.copy(kt).multiplyScalar(Ct).round(),Rt.copy(Qt).multiplyScalar(Ct).round(),Ot=le;if(H!==0&&(z=G),gt.bindFramebuffer(A.FRAMEBUFFER,z)&&gt.drawBuffers(x,z),gt.viewport(xt),gt.scissor(Rt),gt.setScissorTest(Ot),k){let St=Vt.get(x.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+C,St.__webglTexture,H)}else if(rt){let St=C;for(let Mt=0;Mt<x.textures.length;Mt++){let te=Vt.get(x.textures[Mt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Mt,te.__webglTexture,H,St)}}else if(x!==null&&H!==0){let St=Vt.get(x.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,St.__webglTexture,H)}J=-1};function dt(x){let C=Vt.get(x);return(C.__readFormat!==x.format||C.__readType!==x.type)&&(C.__readFormat=x.format,C.__readType=x.type,C.__formatReadable=mt.textureFormatReadable(x.format),C.__typeReadable=mt.textureTypeReadable(x.type)),C}this.readRenderTargetPixels=function(x,C,H,z,k,rt,ct,St=0){if(!(x&&x.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Vt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(Mt=Mt[ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let te=gt.getBoundFramebuffer(A.READ_FRAMEBUFFER);gt.bindFramebuffer(A.READ_FRAMEBUFFER,Mt);try{let qt=x.textures[St],oe=qt.format,Xt=qt.type;x.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+St);let Wt=dt(qt);if(Wt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=x.width-z&&H>=0&&H<=x.height-k&&A.readPixels(C,H,z,k,j.convert(oe),j.convert(Xt),rt)}finally{gt.bindFramebuffer(A.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(x,C,H,z,k,rt,ct,St=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Vt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(Mt=Mt[ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(C>=0&&C<=x.width-z&&H>=0&&H<=x.height-k){let te=gt.getBoundFramebuffer(A.READ_FRAMEBUFFER);gt.bindFramebuffer(A.READ_FRAMEBUFFER,Mt);let qt=x.textures[St],oe=qt.format,Xt=qt.type;x.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+St);let Wt=dt(qt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Me),A.bufferData(A.PIXEL_PACK_BUFFER,rt.byteLength,A.STREAM_READ),A.readPixels(C,H,z,k,j.convert(oe),j.convert(Xt),0),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(A.READ_FRAMEBUFFER,te);let be=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Sf(A,be,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Me),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,rt),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),A.deleteBuffer(Me),A.deleteSync(be),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,C=null,H=0){let z=Math.pow(2,-H),k=Math.floor(x.image.width*z),rt=Math.floor(x.image.height*z),ct=C!==null?C.x:0,St=C!==null?C.y:0;Ft.setTexture2D(x,0),gt.activeTexture(A.TEXTURE0),A.copyTexSubImage2D(A.TEXTURE_2D,H,0,0,ct,St,k,rt),gt.unbindTexture()},this.copyTextureToTexture=function(x,C,H=null,z=null,k=0,rt=0){let ct,St,Mt,te,qt,oe,Xt,Wt,Me,be=x.isCompressedTexture?x.mipmaps[rt]:x.image;if(H!==null)ct=H.max.x-H.min.x,St=H.max.y-H.min.y,Mt=H.isBox3?H.max.z-H.min.z:1,te=H.min.x,qt=H.min.y,oe=H.isBox3?H.min.z:0;else{let Pe=Math.pow(2,-k);ct=Math.floor(x.width*Pe),St=Math.floor(x.height*Pe),x.isDataArrayTexture?Mt=be.depth:x.isData3DTexture?Mt=Math.floor(be.depth*Pe):Mt=1,te=0,qt=0,oe=0}z!==null?(Xt=z.x,Wt=z.y,Me=z.z):(Xt=0,Wt=0,Me=0);let xe=j.convert(C.format),Fe=j.convert(C.type),Kt;C.isData3DTexture?(Ft.setTexture3D(C,0),Kt=A.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(Ft.setTexture2DArray(C,0),Kt=A.TEXTURE_2D_ARRAY):(Ft.setTexture2D(C,0),Kt=A.TEXTURE_2D),gt.activeTexture(A.TEXTURE0),gt.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,C.flipY),gt.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),gt.pixelStorei(A.UNPACK_ALIGNMENT,C.unpackAlignment);let Ze=gt.getParameter(A.UNPACK_ROW_LENGTH),Ie=gt.getParameter(A.UNPACK_IMAGE_HEIGHT),bi=gt.getParameter(A.UNPACK_SKIP_PIXELS),cn=gt.getParameter(A.UNPACK_SKIP_ROWS),cs=gt.getParameter(A.UNPACK_SKIP_IMAGES);gt.pixelStorei(A.UNPACK_ROW_LENGTH,be.width),gt.pixelStorei(A.UNPACK_IMAGE_HEIGHT,be.height),gt.pixelStorei(A.UNPACK_SKIP_PIXELS,te),gt.pixelStorei(A.UNPACK_SKIP_ROWS,qt),gt.pixelStorei(A.UNPACK_SKIP_IMAGES,oe);let ti=x.isDataArrayTexture||x.isData3DTexture,hs=C.isDataArrayTexture||C.isData3DTexture;if(x.isDepthTexture){let Pe=Vt.get(x),mn=Vt.get(C),ei=Vt.get(Pe.__renderTarget),He=Vt.get(mn.__renderTarget);gt.bindFramebuffer(A.READ_FRAMEBUFFER,ei.__webglFramebuffer),gt.bindFramebuffer(A.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let hn=0;hn<Mt;hn++)ti&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Vt.get(x).__webglTexture,k,oe+hn),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Vt.get(C).__webglTexture,rt,Me+hn)),A.blitFramebuffer(te,qt,te+ct,qt+St,Xt,Wt,Xt+ct,Wt+St,A.DEPTH_BUFFER_BIT,A.NEAREST);gt.bindFramebuffer(A.READ_FRAMEBUFFER,null),gt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(k!==0||x.isRenderTargetTexture||Vt.has(x)){let Pe=Vt.get(x),mn=Vt.get(C);gt.bindFramebuffer(A.READ_FRAMEBUFFER,$),gt.bindFramebuffer(A.DRAW_FRAMEBUFFER,nt);for(let ei=0;ei<Mt;ei++)ti?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Pe.__webglTexture,k,oe+ei):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Pe.__webglTexture,k),hs?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,mn.__webglTexture,rt,Me+ei):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,mn.__webglTexture,rt),k!==0?A.blitFramebuffer(te,qt,te+ct,qt+St,Xt,Wt,Xt+ct,Wt+St,A.COLOR_BUFFER_BIT,A.NEAREST):hs?A.copyTexSubImage3D(Kt,rt,Xt,Wt,Me+ei,te,qt,ct,St):A.copyTexSubImage2D(Kt,rt,Xt,Wt,te,qt,ct,St);gt.bindFramebuffer(A.READ_FRAMEBUFFER,null),gt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else hs?x.isDataTexture||x.isData3DTexture?A.texSubImage3D(Kt,rt,Xt,Wt,Me,ct,St,Mt,xe,Fe,be.data):C.isCompressedArrayTexture?A.compressedTexSubImage3D(Kt,rt,Xt,Wt,Me,be.width,be.height,Mt,xe,be.data):A.texSubImage3D(Kt,rt,Xt,Wt,Me,ct,St,Mt,xe,Fe,be):x.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,rt,Xt,Wt,ct,St,xe,Fe,be.data):x.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,rt,Xt,Wt,be.width,be.height,xe,be.data):A.texSubImage2D(A.TEXTURE_2D,rt,Xt,Wt,ct,St,xe,Fe,be);gt.pixelStorei(A.UNPACK_ROW_LENGTH,Ze),gt.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ie),gt.pixelStorei(A.UNPACK_SKIP_PIXELS,bi),gt.pixelStorei(A.UNPACK_SKIP_ROWS,cn),gt.pixelStorei(A.UNPACK_SKIP_IMAGES,cs),rt===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&A.generateMipmap(Kt),gt.unbindTexture()},this.initRenderTarget=function(x){Vt.get(x).__webglFramebuffer===void 0&&Ft.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ft.setTextureCube(x,0):x.isData3DTexture?Ft.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ft.setTexture2DArray(x,0):Ft.setTexture2D(x,0),gt.unbindTexture()},this.resetState=function(){ot=0,tt=0,Z=null,gt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var as=class extends Xn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ue;t.deleteAttribute("uv");let e=new Re({side:nn}),n=new Re,s=new es(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ae(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Jn(t,n,6),o=new ke;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ae(t,dr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ae(t,dr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ae(t,dr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ae(t,dr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new ae(t,dr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let m=new ae(t,dr(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function dr(i){return new Ni({color:0,emissive:16777215,emissiveIntensity:i})}var Ph=null,D_=i=>Ph||(Ph=fetch(i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).then(t=>{let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let[a,o]of Object.entries(n.qism)){let l=new Int16Array(t.slice(s+o.p,s+o.p+o.n*6)),c=new Float32Array(l.length);for(let h=0;h<l.length;h++)c[h]=l[h]/16e3;r[a]={P:c,S:new Uint8Array(t.slice(s+o.s,s+o.s+o.n*4)),W:new Uint8Array(t.slice(s+o.w,s+o.w+o.n*4)),X:new Uint16Array(t.slice(s+o.x,s+o.x+o.i*2)),U:o.u!=null?new Uint16Array(t.slice(s+o.u,s+o.u+o.n*4)):null}}return{h:n,Q:r}}).catch(t=>{throw Ph=null,t})),md=D_,Zl=(i,t,e,n=1)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Pn(s);return n&&(r.colorSpace=qe),r.wrapS=r.wrapT=gn,r.anisotropy=8,r},dd=null,pd=()=>dd||(dd=Zl(512,512,(i,t,e)=>{i.fillStyle="#808080",i.fillRect(0,0,t,e);for(let n=0;n<120;n++){let s=Math.random()*t,r=Math.random()*e,a=60+Math.random()*190,o=Math.random()<.5;i.strokeStyle=o?"#ffffff20":"#00000024",i.lineWidth=5+Math.random()*16,i.lineCap="round";for(let l of[-t,0,t])i.beginPath(),i.moveTo(s+l,r),i.quadraticCurveTo(s+l+(Math.random()-.5)*70,r+a*.5,s+l+(Math.random()-.5)*60,r+a),i.stroke()}for(let n=0;n<e;n+=3)for(let s=n/3%2*2;s<t;s+=4)i.fillStyle="#0000001c",i.fillRect(s,n,1.5,1.5)},0));function Lh({h:i,Q:t},{asos:e="#ff8a1f",ikki:n="#111827",short:s="#14161f",paypoq:r="#ff8a1f",butsi:a="#e8ff3a",darvozabon:o=!1,raqam:l="1",teri:c="#d9a27e",soch:h="#1c120c"}={}){let f=new Je,u={},m=i.suyak.map(([Z,J,lt])=>{let xt=new _i;return xt.name=Z,u[Z]=xt,xt.userData.r=lt,xt});i.suyak.forEach(([Z,J,lt],xt)=>{let Rt=J<0?[0,0,0]:i.suyak[J][2];m[xt].position.set(lt[0]-Rt[0],lt[1]-Rt[1],lt[2]-Rt[2]),(J<0?f:m[J]).add(m[xt])}),f.updateMatrixWorld(!0);let _=new Li(m),M=Z=>i.suyak.find(J=>J[0]==Z)[2],d=M("ulegL")[1],p=M("llegL")[1],b=(Z,{sur:J=0,uv:lt=null,qosh:xt=null}={})=>{let Rt=t[Z],Ot=new Te,pt=Rt.P.slice();if(Ot.setAttribute("position",new de(pt,3)),Ot.setIndex(new de(Rt.X,1)),Ot.computeVertexNormals(),Rt.U){let Lt=Ot.attributes.normal.array,Gt=new Map;for(let Ct=0;Ct<pt.length;Ct+=3){let Bt=pt[Ct].toFixed(4)+pt[Ct+1].toFixed(4)+pt[Ct+2].toFixed(4);(Gt.get(Bt)||Gt.set(Bt,[]).get(Bt)).push(Ct)}for(let Ct of Gt.values())if(Ct.length>1){let Bt=[0,0,0];for(let kt of Ct)for(let Qt=0;Qt<3;Qt++)Bt[Qt]+=Lt[kt+Qt];let se=Math.hypot(...Bt)||1;for(let kt of Ct)for(let Qt=0;Qt<3;Qt++)Lt[kt+Qt]=Bt[Qt]/se}}let At=Ot.attributes.normal.array;if(J||xt)for(let Lt=0;Lt<pt.length;Lt+=3){let Gt=xt?xt(pt[Lt],pt[Lt+1],pt[Lt+2],At[Lt],At[Lt+1],At[Lt+2]):J;pt[Lt]+=At[Lt]*Gt,pt[Lt+1]+=At[Lt+1]*Gt*.4,pt[Lt+2]+=At[Lt+2]*Gt}if((J||xt)&&Ot.computeVertexNormals(),Ot.setAttribute("skinIndex",new de(Rt.S,4)),Ot.setAttribute("skinWeight",new de(Rt.W,4,!0)),lt){let Lt=new Float32Array(pt.length/3*2);for(let Bt=0,se=0;Bt<pt.length;Bt+=3,se+=2){let kt=lt(pt[Bt],pt[Bt+1],pt[Bt+2],Rt.S[Bt/3*4]);Lt[se]=kt[0],Lt[se+1]=kt[1]}Ot.setAttribute("uv",new de(Lt,2));let Gt=Ot.toNonIndexed(),Ct=Gt.attributes.uv.array;for(let Bt=0;Bt<Ct.length;Bt+=6){let se=Math.max(Ct[Bt],Ct[Bt+2],Ct[Bt+4]);for(let kt=0;kt<6;kt+=2)se-Ct[Bt+kt]>.5&&(Ct[Bt+kt]+=1)}return Gt}else if(Rt.U){let Lt=new Float32Array(Rt.U.length);for(let Gt=0;Gt<Lt.length;Gt++)Lt[Gt]=Rt.U[Gt]/65535;Ot.setAttribute("uv",new de(Lt,2))}return Ot},I=(Z,J)=>{let lt=new Pi(Z,J);return lt.castShadow=lt.receiveShadow=!0,lt.frustumCulled=!1,f.add(lt),lt.bind(_,new pe),lt},S=new un({color:c,roughness:.52,sheen:.35,sheenColor:new $t("#ff9a7a"),sheenRoughness:.6}),L=Z=>new Re({roughness:.82,side:Le,bumpMap:pd(),bumpScale:2.6,...Z}),E=b("teri");{let Z=E.attributes.position.array,J=new Float32Array(Z.length),lt=i.koz,xt=lt[0][1],Rt=lt[0][2],Ot=new $t(1,1,1),pt=new $t(h),At=new $t("#b5574b"),Lt=new $t("#8f6a55"),Gt=new $t;for(let Ct=0;Ct<Z.length;Ct+=3){let Bt=Math.abs(Z[Ct]),se=Z[Ct+1]-xt,kt=Z[Ct+2]-Rt;Gt.copy(Ot),kt>-.02&&se>.012&&se<.0215&&Bt>.012&&Bt<.05&&Gt.lerp(pt,.85),kt>0&&Math.abs(se+.0665)<.0085&&Bt<.024&&Gt.lerp(At,.55),kt>-.075&&se<-.045&&se>-.13&&!(Math.abs(se+.066)<.012&&Bt<.027)&&Gt.lerp(Lt,.3),J.set([Gt.r,Gt.g,Gt.b],Ct)}E.setAttribute("color",new de(J,3))}let g=S.clone();g.vertexColors=!0,I(E,g);let R=b("koz");I(R,new un({color:"#f6f1ec",roughness:.12,clearcoat:1}));for(let Z of i.koz){let J=new ae(new Bn(.0062,18),new Re({color:"#2a170d",roughness:.15}));J.position.set(Z[0]-M("head")[0],Z[1]-M("head")[1],Z[2]-M("head")[2]+.0146),u.head.add(J)}let w=Zl(256,256,(Z,J,lt)=>{let xt=Z.createImageData(J,lt);for(let Rt=0;Rt<xt.data.length;Rt+=4){let Ot=Math.random()*255;xt.data[Rt]=xt.data[Rt+1]=xt.data[Rt+2]=Ot,xt.data[Rt+3]=255}Z.putImageData(xt,0,0)},0);w.repeat.set(9,9);for(let Z=0;Z<8;Z++){let J=new Re({color:new $t(h).multiplyScalar(.55+Z*.09),roughness:.75,alphaMap:Z?w:null,alphaTest:Z?.16+Z*.09:0}),lt=I(b("soch",{sur:.001+Z*.0021}),J);Z<6&&(lt.castShadow=!1)}let y=Zl(1024,1024,(Z,J,lt)=>{Z.fillStyle=e,Z.fillRect(0,0,J,lt);let xt=Z.createLinearGradient(0,0,0,lt);if(xt.addColorStop(0,"#ffffff22"),xt.addColorStop(.5,"#ffffff00"),xt.addColorStop(1,"#00000033"),Z.fillStyle=xt,Z.fillRect(0,0,J,lt),Z.fillStyle=n,!o)for(let Ot=0;Ot<16;Ot+=2)Z.globalAlpha=.16,Z.fillRect(Ot*J/16,0,J/16,lt);Z.globalAlpha=1;for(let Ot of[.25,.75])Z.fillRect(J*Ot-16,0,32,lt);Z.textAlign="center",Z.fillStyle="#fff";let Rt=J*1;for(let Ot of[Rt,0])Z.font="900 400px system-ui,Arial,sans-serif",Z.fillText(l,Ot,lt*.7),Z.font=(o?"800 78px":"800 105px")+" system-ui,Arial,sans-serif",Z.fillText(o?"EXANABI":"ALI",Ot,lt*.36);Z.font="800 58px system-ui,Arial,sans-serif",Z.fillText("exanabi.uz",J*.5,lt*.52)}),F=d-.02,X=M("neck")[1]+.03,G=(Z,J,lt)=>[.5+Math.atan2(Z,lt-.01)/(2*Math.PI),(J-F)/(X-F)],$=(Z,J,lt)=>(Z.bumpMap=pd().clone(),Z.bumpMap.repeat.set(J,lt),Z.bumpMap.needsUpdate=!0,Z);I(b("koylak",{qosh:(Z,J,lt)=>.011+.03*Math.max(0,1-(J-d)/.35)**1.6+.0045*Math.sin(J*38+Z*17)*Math.sin(Z*23+lt*31),uv:G}),$(L({map:y}),2,2)),o&&I(b("yeng",{sur:.011,uv:G}),$(L({color:e}),2,2)),I(b("qol"),S),I(b("shorti",{qosh:(Z,J,lt)=>.012+.02*Math.max(0,Math.min(1,(d+.02-J)/.3))+.003*Math.sin(Z*41+lt*37)*Math.sin(J*19),uv:(Z,J,lt)=>[.5+Math.atan2(Z-Math.sign(Z)*.1,lt)/(2*Math.PI),J*2]}),$(L({color:s}),2,1)),I(b("son"),S);let nt=Zl(64,256,Z=>{Z.fillStyle=r,Z.fillRect(0,0,64,256),Z.fillStyle="#ffffffd0",Z.fillRect(0,20,64,12),Z.fillRect(0,42,64,12);for(let J=0;J<64;J+=4)Z.fillStyle="#0000001f",Z.fillRect(J,0,1.5,256)});I(b("paypoq",{sur:.0065,uv:(Z,J,lt)=>[Math.atan2(Z-Math.sign(Z)*.18,lt)/2,(J-.08)/(p-.13)]}),new Re({map:nt,roughness:.95})),I(b("butsi",{qosh:(Z,J)=>.0065+(J<.03?.004:0)}),new un({color:a,roughness:.32,clearcoat:.6})),I(b("kaft",{sur:o?.0095:0}),o?new Re({color:"#f3f4f6",roughness:.7}):S);let ot=m.map(Z=>Z.position.clone()),tt=m[0].position.y;return{g:f,B:u,poz(Z,J=1){for(let lt in u){let xt=Z[lt]||[0,0,0],Rt=u[lt].rotation;Rt.x+=(xt[0]-Rt.x)*J,Rt.y+=(xt[1]-Rt.y)*J,Rt.z+=(xt[2]-Rt.z)*J}m[0].position.y+=(tt+(Z.y||0)-m[0].position.y)*J,m[0].position.z+=(ot[0].z+(Z.z||0)-m[0].position.z)*J}}}var pr=i=>{let t={};for(let e in i){if(e=="y"||e=="z"){t[e]=i[e];continue}if(/^(clav|uarm|larm|hand|uleg|lleg|foot)$/.test(e)){let[n,s,r]=i[e];t[e+"L"]=[n,s,r],t[e+"R"]=[n,-s,-r]}else t[e]=i[e]}return t},Ye={tayyor:(i,t)=>{let e=pr({y:-.115,root:[.12,i*.05,0],spine:[.2,0,0],chest:[.12,0,0],neck:[-.16,0,0],head:[-.2,0,0],uarm:[-.42,-.15,-.06],larm:[-.35,.2,.25],hand:[0,0,.1],uleg:[-.78,0,.13],lleg:[1.02,0,0],foot:[-.34,0,-.1]});return e.ulegL[0]+=i*.13,e.ulegR[0]-=i*.13,e.llegL[0]-=i*.16,e.llegR[0]+=i*.16,e.uarmL[2]+=i*.09,e.uarmR[2]+=i*.09,e},sakra:(i,t)=>{let e=i>0?"L":"R",n=i>0?"R":"L",s=pr({y:-.05*(1-t),spine:[.05,0,0],neck:[0,i*.35*t,0],head:[-.1,i*.25*t,-i*.12*t],uarm:[-.3,0,2*t],larm:[-.1,0,.45*t],clav:[0,0,.35*t],hand:[-.2*t,0,0]});return s.chest=[0,0,i*.1*t],s["uleg"+n]=[-.15-1.05*t,0,(n=="L"?1:-1)*.12],s["lleg"+n]=[.3+1.25*t,0,0],s["uleg"+e]=[-.1+.25*t,0,(e=="L"?1:-1)*.1],s["lleg"+e]=[.25+.12*t,0,0],s["foot"+e]=s["foot"+n]=[.55*t,0,0],s},yuqori:i=>pr({y:0,spine:[-.05*i,0,0],uarm:[-.35*i,0,-.1+2.1*i],larm:[-.15,0,.4*i],clav:[0,0,.35*i],uleg:[-.4*(1-i),0,.1],lleg:[.6*(1-i)+.15,0,0],foot:[.45*i,0,0]}),tur:i=>pr({y:Math.sin(i*1.8)*.004,chest:[Math.sin(i*1.8)*.02,0,0],uarm:[.05,0,-.6],larm:[-.25,0,-.1],uleg:[0,0,-.03],lleg:[.03,0,0]}),yugur:i=>{let t=Math.sin(i),e=Math.cos(i),n=pr({y:-.03+Math.abs(e)*.035,root:[.14,0,0],spine:[.12,0,0],head:[-.12,0,0],uarm:[0,0,-.62],larm:[-1.25,0,0],uleg:[0,0,-.06],lleg:[0,0,0]});return n.ulegL[0]=-.25-t*.75,n.ulegR[0]=-.25+t*.75,n.llegL[0]=.35+Math.max(0,e)*1.25,n.llegR[0]=.35+Math.max(0,-e)*1.25,n.uarmL[0]=t*.85,n.uarmR[0]=-t*.85,n.chest=[0,-t*.18,0],n.footL=[.15,0,0],n.footR=[.15,0,0],n},tepish:i=>{let t=i<.45?i/.45:1,e=i<.45?0:(i-.45)/.55,n=pr({y:-.05,root:[.02-.12*t,-.25+.55*t,0],spine:[.1+.22*e,-.1,0],head:[.15,0,0],uarm:[0,0,-.35],larm:[-.5,0,0],uleg:[0,0,-.03],lleg:[0,0,0]});return n.ulegR=[.75-1*t-1.15*e,0,.06],n.llegR=[1.5-1.3*t*t-.1*e,0,0],n.footR=[.6,0,0],n.ulegL=[-.2+.15*t,0,-.02],n.llegL=[.38-.15*t,0,0],n.uarmL=[-.3-.7*t,0,.35],n.uarmR=[.5+.2*t,0,-.45],n}};function Dh(i,t,e,n){let s=new Float32Array(e*3),r=new Float32Array(e*2),a=new Float32Array(e*3),o=new Float32Array(e*3),l=new Float32Array(e*2),c=0,h=new Te;h.setAttribute("position",new de(s,3)),h.setAttribute("q",new de(r,2)),h.setAttribute("k",new de(a,3));let f={H:{value:400}},u=new kn({uniforms:f,transparent:!0,depthWrite:!1,blending:n?li:is,vertexShader:"attribute vec2 q;attribute vec3 k;varying float a;varying vec3 c;uniform float H;void main(){a=q.y;c=k;vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;gl_PointSize=a<=0.?0.:clamp(q.x*H*projectionMatrix[1][1]/-e.z,1.,42.);}",fragmentShader:"varying float a;varying vec3 c;void main(){float d=length(gl_PointCoord-.5);float f=smoothstep(.5,.08,d)*a;if(f<.01)discard;gl_FragColor=vec4(c,f);}"}),m=new Xr(h,u);return m.frustumCulled=!1,m.renderOrder=5,i.add(m),t.add(_=>{let M=0;for(let d=0;d<e;d++){if(l[d*2]<=0){r[d*2+1]!=0&&(r[d*2+1]=0,M=1);continue}M=1,l[d*2]-=_;let p=d*3;o[p+1]-=(n?5.5:9.8)*_,s[p]+=o[p]*_,s[p+1]+=o[p+1]*_,s[p+2]+=o[p+2]*_,s[p+1]<.02&&(s[p+1]=.02,n?(o[p+1]*=-.35,o[p]*=.6,o[p+2]*=.6):l[d*2]=Math.min(l[d*2],.04)),r[d*2+1]=Math.max(0,Math.min(1,l[d*2]/l[d*2+1]*1.6))*(n?1:.55)}M&&(h.attributes.position.needsUpdate=h.attributes.q.needsUpdate=h.attributes.k.needsUpdate=!0)}),{U:f,qo(_,M,d,p,b,I,S,L,E){let g=c;c=(c+1)%e,s.set([_,M,d],g*3),o.set([p,b,I],g*3),l[g*2]=l[g*2+1]=S,r[g*2]=L,r[g*2+1]=1,a.set(E,g*3)}}}function gd(i,t,e=1500){let n=new Float32Array(e*6),s=new Float32Array(e*2);for(let l=0;l<e;l++){let c=[Math.random(),Math.random(),Math.random()];n.set([...c,...c],l*6),s[l*2]=0,s[l*2+1]=1}let r=new Te;r.setAttribute("position",new de(n,3)),r.setAttribute("e",new de(s,1));let a={t:{value:0},o:{value:new K}},o=new oi(r,new kn({uniforms:a,transparent:!0,depthWrite:!1,blending:li,vertexShader:"attribute float e;uniform float t;uniform vec3 o;varying float a;void main(){vec3 b=vec3(52.,22.,52.);vec3 w=position*b;w.y-=t*(17.+fract(position.x*37.)*6.);w.x+=t*2.2;w=mod(w-o,b)+o-b*vec3(.5,.0,.5);w.y=mod(position.y*22.-t*(17.+fract(position.x*37.)*6.),22.);w+=e*vec3(-.11,.95,0.);a=mix(.05,.34,fract(position.z*91.))*(1.-e*.7);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.74,.83,1.,a);}"}));return o.frustumCulled=!1,o.renderOrder=6,i.add(o),t.add((l,c)=>{a.t.value=c%3600}),a}function xd(i,t){let e=new Xn;e.add(new ae(new je(200,24,12),new Xe({color:"#0b1433",side:nn})));let n=(a,o,l,c,h,f)=>{let u=new ae(new en(a,o),new Xe({color:new $t(1,1.04,1.15).multiplyScalar(f),side:Le}));u.position.set(l,c,h),u.lookAt(0,0,0),e.add(u)};for(let[a,o,l]of t)n(16,9,a,o,l,26);n(110,1.6,-58,18,0,6),n(110,2.6,58,20,0,4),n(150,14,-62,8,0,.1),n(150,14,62,8,0,.1);let s=new jn(i),r=s.fromScene(e,.01,.1,400).texture;return s.dispose(),r}var Qe=(i,t,e)=>Math.max(t,Math.min(e,i)),N_=i=>i*i*(3-2*i),ne=(i,t)=>i+Math.random()*(t-i),Tn=34,ce=52.5,_n=3.66,Qn=2.44,Nh=null,U_=i=>Nh||(Nh=fetch(i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).then(t=>{let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let[a,o]of Object.entries(n.qism)){let l=new Int16Array(t.slice(s+o.p,s+o.p+o.n*6)),c=new Float32Array(l.length);for(let h=0;h<l.length;h++)c[h]=l[h]/16e3;r[a]={P:c,N:new Int8Array(t.slice(s+o.N,s+o.N+o.n*3)),S:new Uint8Array(t.slice(s+o.s,s+o.s+o.n*4)),W:new Uint8Array(t.slice(s+o.w,s+o.w+o.n*4)),R:new Uint8Array(t.slice(s+o.r,s+o.r+o.n)),X:new Uint16Array(t.slice(s+o.x,s+o.x+o.i*2))}}return{h:n,Q:r}}).catch(t=>{throw Nh=null,t})),os=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Pn(n);return s.colorSpace=qe,s.anisotropy=4,s};function F_({Q:i}){let t={};for(let e in i){let n=i[e],s=new Te;if(s.setAttribute("position",new de(n.P,3)),s.setAttribute("normal",new de(n.N,3,!0)),s.setAttribute("skinIndex",new de(n.S,4)),s.setAttribute("skinWeight",new de(n.W,4,!0)),s.setIndex(new de(n.X,1)),e=="koylak"){let r=s.toNonIndexed(),a=r.attributes.position.array,o=new Float32Array(a.length/3*2);for(let l=0,c=0;l<a.length;l+=3,c+=2)o[c]=.5+Math.atan2(a[l],a[l+2]-.01)/(2*Math.PI),o[c+1]=(a[l+1]-.96)/.66;for(let l=0;l<o.length;l+=6){let c=Math.max(o[l],o[l+2],o[l+4]);for(let h=0;h<6;h+=2)c-o[l+h]>.5&&(o[l+h]+=1)}r.setAttribute("uv",new de(o,2)),t[e]=r}else t[e]=s}return t}var O_=["#e3ae8a","#d39a74","#b97b56","#8a573a","#e9b995"],_d=["#1a110c","#2c1a10","#0d0b0a","#54381f","#3a2416"];function Fh(i,t,e,n){let s=os(512,512,(r,a,o)=>{r.fillStyle=i,r.fillRect(0,0,a,o),r.fillStyle=t,r.globalAlpha=.16;for(let l=0;l<12;l+=2)r.fillRect(l*a/12,0,a/12,o);r.globalAlpha=1,r.fillRect(a*.25-9,0,18,o),r.fillRect(a*.75-9,0,18,o),r.textAlign="center",r.fillStyle=t,r.strokeStyle="#0005",r.lineWidth=5;for(let l of[0,a])r.font="900 215px system-ui,Arial,sans-serif",r.strokeText(e,l,o*.74),r.fillText(e,l,o*.74),r.font="800 46px system-ui,Arial,sans-serif",r.fillText(n,l,o*.33);r.font="800 30px system-ui,Arial,sans-serif",r.fillText("exanabi.uz",a*.5,o*.5);for(let l=0;l<46;l++){let c=Math.random()*a,h=o*(.25+Math.random()*.75),f=50+Math.random()*120,u=(Math.random()-.5)*70,m=10+Math.random()*16;for(let[_,M]of[[0,"rgba(0,0,0,.03)"],[m*.8,"rgba(255,255,255,.035)"]])r.strokeStyle=M,r.lineWidth=m,r.lineCap="round",r.beginPath(),r.moveTo(c+_,h),r.quadraticCurveTo(c+_+u,h+f*.5,c+_+u*.4,h+f),r.stroke()}for(let l=0;l<o;l+=4)for(let c=l/4%2*2;c<a;c+=4)r.fillStyle=(c+l)%8?"rgba(0,0,0,.13)":"rgba(255,255,255,.1)",r.fillRect(c,l,2,2);for(let l of[a*.25,a*.75]){r.strokeStyle="rgba(0,0,0,.28)",r.lineWidth=2,r.setLineDash([6,5]);for(let c of[-13,13])r.beginPath(),r.moveTo(l+c,0),r.lineTo(l+c,o),r.stroke()}r.setLineDash([]),r.fillStyle=t,r.fillRect(0,o-13,a,13),r.fillStyle="rgba(0,0,0,.3)",r.fillRect(0,o-15,a,2)});return s.wrapS=gn,s}function yd(i,t,{asos:e,ikki:n="#fff",short:s,paypoq:r,butsi:a="#f5f5f5",raqam:o=9,nom:l="",teri:c=0,soch:h=0,dz:f=!1}){let u=new Je,m={},{h:_}=i,M=_.suyak.map(([w])=>{let y=new _i;return y.name=w,m[w]=y,y});_.suyak.forEach(([w,y,F],X)=>{let G=y<0?[0,0,0]:_.suyak[y][2];M[X].position.set(F[0]-G[0],F[1]-G[1],F[2]-G[2]),(y<0?u:M[y]).add(M[X])}),u.updateMatrixWorld(!0);let d=new Li(M),p=O_[c%5],b=[p,_d[h%5],s,r,a,e,f?e:p].map(w=>new $t(w)),I=i.Q.tana.R,S=new Float32Array(I.length*3),L=i.Q.tana.P,E=new $t("#f4f4f4");for(let w=0;w<I.length;w++){let y=b[I[w]];f&&I[w]==0&&Math.abs(L[w*3])>.5&&(y=E),S.set([y.r,y.g,y.b],w*3)}let g=new Te;for(let w in t.tana.attributes)g.setAttribute(w,t.tana.attributes[w]);g.setIndex(t.tana.index),g.setAttribute("color",new de(S,3));for(let[w,y]of[[g,new Re({vertexColors:!0,roughness:.68})],[t.koylak,new Re({map:Fh(e,n,o,l),roughness:.8})]]){let F=new Pi(w,y);F.castShadow=!0,F.receiveShadow=!0,F.frustumCulled=!1,u.add(F),F.bind(d,new pe)}m.head.add(B_(_,_d[h%5]));let R=M[0].position.clone();return{g:u,B:m,p:new Dt,v:new Dt,qar:0,faza:Math.random()*6,h:"tur",ht:0,dz:f,poz(w,y=1){for(let F in m){let X=w[F]||[0,0,0],G=m[F].rotation;G.x+=(X[0]-G.x)*y,G.y+=(X[1]-G.y)*y,G.z+=(X[2]-G.z)*y}M[0].position.y+=(R.y+(w.y||0)-M[0].position.y)*y,M[0].position.z+=(R.z+(w.z||0)-M[0].position.z)*y}}}var B_=(i,t)=>{let e=i.suyak.find(c=>c[0]=="head")[2],n=[],s=[],r=[],a=(c,h,f,u,m,_=0)=>{c.rotateZ(_),c.translate(f,u,m);let M=n.length/3,d=new $t(h);n.push(...c.attributes.position.array);for(let p=0;p<c.attributes.position.count;p++)s.push(d.r,d.g,d.b);r.push(...[...c.index.array].map(p=>p+M))};for(let c of[-1,1]){let h=c*.0308-e[0],f=1.7265-e[1],u=.1395-e[2],m=new je(.0112,10,7);m.scale(1.25,.62,.7),a(m,"#efe9e4",h,f,u);let _=new Bn(.0062,10);a(_,"#24140c",h-c*.001,f,u+.0082);let M=new Ue(.029,.0055,.006);a(M,t,h+c*.002,f+.0205,u+.0075,-c*.14);let d=new Ue(.028,.003,.005);a(d,"#2a1a14",h,f+.0078,u+.0062)}let o=new Ue(.036,.0065,.004);a(o,"#a4594d",0-e[0],1.6555-e[1],.168-e[2]);let l=new Te;return l.setAttribute("position",new fe(n,3)),l.setAttribute("color",new fe(s,3)),l.setIndex(r),l.computeVertexNormals(),new ae(l,new Re({vertexColors:!0,roughness:.5,side:Le}))},hi=(i,t,e)=>{i[t+"L"]=[e[0],e[1],e[2]],i[t+"R"]=[e[0],-e[1],-e[2]]},Uh=i=>{let t={y:Math.abs(Math.sin(i*7))*.1,chest:[-.12,0,0],head:[-.2,0,0]};return hi(t,"uarm",[-.2,0,1.9+Math.sin(i*14)*.12]),hi(t,"larm",[-.2,0,.5]),hi(t,"uleg",[-.2,0,0]),hi(t,"lleg",[.35,0,0]),t},z_=i=>{let t={y:-.02,spine:[.18,0,0],chest:[.12,0,0],head:[.35,Math.sin(i*1.5)*.15,0]};return hi(t,"uarm",[-.9,0,1.25]),hi(t,"larm",[-1.5,0,1.1]),t};function k_(){let i=[],t=(1+Math.sqrt(5))/2,e=s=>{let r=Math.hypot(...s);return s.map(a=>a/r)};for(let s of[-1,1])for(let r of[-t,t])i.push(e([0,s,r]),e([s,r,0]),e([r,0,s]));let n=[];for(let s of[-1,1])for(let r of[-1,1])for(let a of[-1,1])n.push(e([s,r,a]));for(let s of[-1/t,1/t])for(let r of[-t,t])n.push(e([0,s,r]),e([s,r,0]),e([r,0,s]));return os(1024,512,(s,r,a)=>{let o=s.createImageData(r,a);for(let l=0;l<a;l++)for(let c=0;c<r;c++){let h=l/a*Math.PI,f=c/r*2*Math.PI,u=[-Math.cos(f)*Math.sin(h),Math.cos(h),Math.sin(f)*Math.sin(h)],m=0,_=0,M=0;for(let I of i)m=Math.max(m,I[0]*u[0]+I[1]*u[1]+I[2]*u[2]);for(let I of n){let S=I[0]*u[0]+I[1]*u[1]+I[2]*u[2];S>_?(M=_,_=S):S>M&&(M=S)}let d=m>.942,p=d?22:_-M<.012?120:246,b=(l*r+c)*4;o.data[b]=o.data[b+1]=p,o.data[b+2]=p+(d?6:0),o.data[b+3]=255}s.putImageData(o,0,0)})}async function Jl(i,t,{url:e="yengil.bin",biz:n={asos:"#e2231a",ikki:"#ffffff",short:"#ffffff",paypoq:"#e2231a"},ular:s={asos:"#f3f4f7",ikki:"#1d2b6b",short:"#1d2b6b",paypoq:"#f3f4f7"},faqat:r=0}={}){let a=(()=>{try{return localStorage.fkun||"2"}catch{return"2"}})(),o=a!=="1",l=a==="2",c=Tn+30,h=ce+30,f=await U_(e),u=F_(f),m=i(t,{fov:50,fon:o?"#0a1230":"#8fc3ee",dpr:1.6}),{s:_,c:M,r:d,F:p}=m;d.toneMappingExposure=l?1.16:o?.98:.86,M.far=460,M.near=.12,M.updateProjectionMatrix();{let V=new jn(d);_.environment=V.fromScene(new as,.04).texture,_.environmentIntensity=o?.26:.34,V.dispose()}let b=o?xd(d,[[-c,31,-h],[-c,31,h],[c,31,-h],[c,31,h]]):null;_.fog=new gs(o?"#0d1738":"#a9c9e6",120,330),_.add(new yi(o?"#b9ccff":"#d6e8ff",o?"#2f5a34":"#456b34",o?.55:.95));let I=new Cn(o?"#eaf1ff":"#fff1d8",o?3.4:3.5);I.castShadow=!0;{let V=Math.min(innerWidth,innerHeight)<500?1024:2048;I.shadow.mapSize.set(V,V)}if(Object.assign(I.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:120}),I.shadow.bias=-6e-4,I.shadow.normalBias=.03,_.add(I,I.target),o){let V=new Cn("#cfe0ff",1.1);V.position.set(30,30,-26),_.add(V)}let S=new K;p.add(()=>{I.target.position.set(S.x,0,S.z),I.position.set(S.x-26,44,S.z+22)});let L=(V,at,st)=>{V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
float h7(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5);}float n7(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h7(i),h7(i+vec2(1,0)),f.x),mix(h7(i+vec2(0,1)),h7(i+vec2(1,1)),f.x),f.y);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
float kl=n7(vD.xz*.19)*.52+n7(vD.xz*.7)*.28+n7(vD.xz*2.9)*.13+n7(vD.xz*9.)*.07;kl=smoothstep(.6,.7,kl)*.85;roughnessFactor=mix(`+st.toFixed(2)+","+(at*.8).toFixed(3)+",kl);diffuseColor.rgb*=mix(.88,.6,kl);")},E=(V,at=4,st=.34)=>(V.onBeforeCompile=dt=>{dt.uniforms.uC={value:at},dt.uniforms.uK={value:st},dt.vertexShader=dt.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vD;varying vec3 vNn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=(modelMatrix*vec4(position,1.)).xyz;vNn=abs(normalize(mat3(modelMatrix)*normal));`),dt.fragmentShader=dt.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vD;varying vec3 vNn;uniform float uC,uK;float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`#include <map_fragment>
vec2 q=vNn.y>.6?vD.xz:vNn.x>vNn.z?vD.zy:vD.xy;float bn=ns(q*.7)*.5+ns(q*3.1)*.3+ns(q*11.)*.2;vec2 cz=abs(fract(q/uC)-.5);float cq=1.-.4*smoothstep(.485,.497,max(cz.x,cz.y));diffuseColor.rgb*=(1.-uK*.5+uK*(bn-.25)*1.5)*cq;`)},V),g=new ae(new je(210,32,16),new Xe({side:nn,fog:!1,depthWrite:!1,map:os(1024,512,(V,at,st)=>{let dt=V.createLinearGradient(0,0,0,st*.52);if(o?(dt.addColorStop(0,"#050a1f"),dt.addColorStop(.6,"#0d1a45"),dt.addColorStop(1,"#33498f")):(dt.addColorStop(0,"#2f78c8"),dt.addColorStop(.7,"#86bdeb"),dt.addColorStop(1,"#dcecf7")),V.fillStyle=dt,V.fillRect(0,0,at,st),o)for(let x=0;x<260;x++){V.fillStyle=`rgba(255,255,255,${ne(.25,.95)})`;let C=ne(.6,1.7);V.fillRect(Math.random()*at,Math.random()*st*.42,C,C)}for(let x=0;x<(o?0:26);x++){let C=Math.random()*at,H=st*(.2+Math.random()*.24),z=18+Math.random()*34;for(let k=0;k<26;k++){let rt=C+ne(-z*2.4,z*2.4),ct=H+ne(-z*.32,z*.3),St=z*ne(.25,.7),Mt=V.createRadialGradient(rt,ct,0,rt,ct,St);Mt.addColorStop(0,"rgba(255,255,255,.22)"),Mt.addColorStop(1,"rgba(255,255,255,0)"),V.fillStyle=Mt,V.fillRect(rt-St,ct-St,2*St,2*St)}}})}));_.add(g);let R=os(1024,1024,(V,at,st)=>{V.fillStyle="#3d6d22",V.fillRect(0,0,at,st);for(let dt=0;dt<6e4;dt++){let x=Math.random()*at,C=Math.random()*st,H=4+Math.random()*9;V.strokeStyle=`hsla(${80+Math.random()*30},${42+Math.random()*24}%,${13+Math.random()*20}%,.75)`,V.lineWidth=.8+Math.random(),V.beginPath(),V.moveTo(x,C),V.lineTo(x+ne(-3,3),C-H),V.stroke()}});R.wrapS=R.wrapT=gn,R.repeat.set(26,34),R.anisotropy=8;let w=new Re({map:R,roughness:.95,envMapIntensity:l?.62:.2,...l?{envMap:b}:{}});w.customProgramCacheKey=()=>"om"+a,w.onBeforeCompile=V=>{l&&L(V,.3,.62),V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=(modelMatrix*vec4(position,1.)).xyz;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <map_fragment>",`#include <map_fragment>
float a1=smoothstep(-.05,.05,sin(vD.x*.46199)),b1=smoothstep(-.05,.05,sin(vD.z*.47872));float kt=abs(a1-b1);diffuseColor.rgb*=mix(.82,1.18,kt);vec3 m1=texture2D(map,vMapUv*.043+.31).rgb,m2=texture2D(map,vMapUv*.0091+.17).rgb;float mk=dot(m1,vec3(2.2))-.45,m3=dot(m2,vec3(2.4))-.45;diffuseColor.rgb*=clamp(.82+mk*.62+m3*.4,.62,1.32);vec2 dg=vec2(vD.x*.17,(abs(vD.z)-49.5)*.36);float yy=exp(-dot(dg,dg)*1.4)+.75*exp(-pow(length(vec2(vD.x,abs(vD.z)-41.5))*.75,2.))+.6*exp(-dot(vD.xz,vD.xz)*.22);yy*=smoothstep(.12,.62,mk+.38);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.165,.085)*(.7+mk*.9),clamp(yy,0.,.72));diffuseColor.rgb*=1.+.07*sin(vD.x*.31+sin(vD.z*.23)*2.)*sin(vD.z*.37);`+(o?"vec2 lp=vec2(abs(vD.x)-20.,abs(vD.z)-30.);float lk=exp(-dot(lp,lp)/300.)+.8*exp(-dot(vD.xz,vD.xz)/300.);diffuseColor.rgb*=vec3(.36,.42,.5)+vec3(.74,.74,.66)*min(lk,1.05);":""))};let y=(V,at,...st)=>{let dt=new ae(V,at);return st.length&&dt.position.set(...st),dt.castShadow=dt.receiveShadow=!0,dt},F=(V,at={})=>new Re({color:V,roughness:.75,...at}),X=y(new en(Tn*2+14,ce*2+16),w);X.rotation.x=-Math.PI/2,X.castShadow=!1,_.add(X);let G=y(new en(260,260),E(F("#8b8f94",{roughness:.95}),5,.55),0,-.05,0);G.rotation.x=-Math.PI/2,G.castShadow=!1,_.add(G);let $=new Re({color:"#f4f8f2",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),nt=(V,at,st,dt)=>{let x=new ae(new en(V,at),$);x.rotation.x=-Math.PI/2,x.position.set(st,.012,dt),x.receiveShadow=!0,_.add(x)},ot=(V,at,st,dt=0,x=Math.PI*2)=>{let C=new ae(new Ki(V-.06,V+.06,64,1,dt,x),$);C.rotation.x=-Math.PI/2,C.position.set(at,.013,st),C.receiveShadow=!0,_.add(C)},tt=.12;nt(Tn*2,tt,0,0);for(let V of[-1,1]){nt(Tn*2+tt,tt,0,V*ce),nt(tt,ce*2,V*Tn,0),nt(40.3,tt,0,V*(ce-16.5)),nt(18.3,tt,0,V*(ce-5.5));for(let dt of[-1,1])nt(tt,16.5,dt*20.15,V*(ce-8.25)),nt(tt,5.5,dt*9.15,V*(ce-2.75));let at=Math.acos(5.5/9.15);ot(9.15,0,V*(ce-11),V>0?Math.PI/2-at:-Math.PI/2-at,2*at);let st=new ae(new Bn(.14,16),$);st.rotation.x=-Math.PI/2,st.position.set(0,.013,V*(ce-11)),_.add(st)}ot(9.15,0,0);let Z=F("#ffffff",{roughness:.3}),J=new Zi({color:"#fff",transparent:!0,opacity:.5}),lt=2.1,xt=null;for(let V of[-1,1]){let at=new Je;at.position.z=V*ce,at.rotation.y=V>0?Math.PI:0;for(let rt of[-_n,_n])at.add(y(new xn(.06,.06,Qn,12),Z,rt,Qn/2,0));let st=y(new xn(.06,.06,_n*2+.12,12),Z,0,Qn,0);st.rotation.z=Math.PI/2,at.add(st);let dt=34,x=12,C=[],H=(rt,ct)=>[-_n+rt/dt*2*_n,Qn*(1-ct/x),-lt*(.5+.5*ct/x)];for(let rt=0;rt<=x;rt++)for(let ct=0;ct<=dt;ct++)ct<dt&&C.push(...H(ct,rt),...H(ct+1,rt)),rt<x&&C.push(...H(ct,rt),...H(ct,rt+1));let z=new Te().setAttribute("position",new fe(C,3));at.add(new oi(z,J));let k=[];for(let rt of[-_n,_n])for(let ct=0;ct<=x;ct++){let St=Qn*(1-ct/x);k.push(rt,St,0,rt,St,-lt*(.5+.5*ct/x))}for(let rt=0;rt<=dt;rt++){let ct=-_n+rt/dt*2*_n;k.push(ct,Qn,0,ct,Qn,-lt*.5)}at.add(new oi(new Te().setAttribute("position",new fe(k,3)),J));for(let rt of[-_n,_n])at.add(y(new xn(.03,.03,lt,6).rotateX(Math.PI/2),Z,rt,.03,-lt/2));_.add(at),V<0&&(xt={G:z,A:Float32Array.from(C),t:9})}p.add(V=>{if(xt.t>2.4)return;xt.t+=V;let at=xt.G.attributes.position.array,st=Math.exp(-xt.t*2.4)*Math.cos(xt.t*8.5)*.8;for(let dt=0;dt<at.length;dt+=3)at[dt+2]=xt.A[dt+2]-Math.exp(-((xt.A[dt]-xt.x)**2+(xt.A[dt+1]-xt.y)**2))*st;xt.G.attributes.position.needsUpdate=!0});let Rt=12,Ot=new Rn(Rt*80,160,{type:Vn,generateMipmaps:!0,minFilter:Oi});{let V=new Xn,at=new _s(-.6,.6,2.25,0,.1,10);at.position.set(0,0,4),V.add(new yi("#ffffff","#8a8a90",2));let st=new Cn("#fff",1.7);st.position.set(-2,3,4),V.add(st);let dt=d.toneMapping;d.toneMapping=$n,d.setRenderTarget(Ot),d.setClearColor(0,0),d.clear(),d.autoClear=!1;let x=[n.asos,"#f2f2f2",n.asos,"#22345f","#e6e6e6",n.asos,"#2a2d33","#d9a032",n.asos,"#f5f5f5","#5a7a4a",n.asos];for(let z=0;z<Rt;z++){let k=yd(f,u,{asos:x[z],ikki:"#fff",short:["#2b3140","#39414f","#5b5148"][z%3],paypoq:"#2b3140",butsi:"#222",raqam:"",nom:"",teri:z*3+1,soch:z*2+z%3}),rt=z%4==0?Uh(.3+z):z%4==1?Ye.tur(z):z%4==2?(()=>{let ct=Ye.tur(1);return ct.uarmL=[-1.1,.3,-.5],ct.uarmR=[-1.1,-.3,.5],ct.larmL=[-1.3,-.7,0],ct.larmR=[-1.3,.7,0],ct})():{...Ye.tur(2),head:[0,.4,0]};k.poz(rt,1),k.g.rotation.y=(z%5-2)*.14,k.g.scale.setScalar(.98+z%3*.02),V.add(k.g),V.updateMatrixWorld(!0),d.setViewport(z*80,0,80,160),Ot.viewport.set(z*80,0,80,160),d.render(V,at),V.remove(k.g)}Ot.viewport.set(0,0,Rt*80,160),d.autoClear=!0,d.setRenderTarget(null),d.toneMapping=dt,d.setClearColor(0,1),Ot.texture.anisotropy=4;let C=t.clientWidth||340,H=t.clientHeight||340;d.setSize(C,H,!1)}let pt={value:0},At={value:0},Lt=Array.from({length:Rt},()=>[]),Gt=13,Ct=.86,Bt=.52,se=E(F("#5a6880",{roughness:.95}),3,.5),kt=F("#1f5fae",{roughness:.6}),Qt=(V,at,st,dt,x,C,H)=>{for(let k=0;k<Gt;k++){let rt=y(new Ue(st?x:Ct,Bt*(k+1)+.9,st?Ct:x),se,V+C*(k*Ct),(Bt*(k+1)+.9)/2-.05,at+H*(k*Ct));rt.castShadow=!1,_.add(rt);let ct=Math.floor(x/.62);for(let St=0;St<ct;St++){let Mt=(St-(ct-1)/2)*.62;Math.abs((Mt+400)%17-8.5)<.75||Math.random()<.06||Lt[Math.floor(Math.random()*Rt)].push([V+st*Mt+C*(k*Ct)+ne(-.06,.06),Bt*(k+1)+.82,at+dt*Mt+H*(k*Ct),C,H])}}if(!(r&&C>0)){let k=y(new Ue(st?x+4:12,.35,st?12:x+4),E(F("#2d6cb5",{roughness:.45,metalness:.2}),1.4,.25),V+C*8.5,13.4,at+H*8.5);k.rotation[st?"x":"z"]=(st?H:-C)*.1,k.castShadow=!1,_.add(k)}let z=y(new Ue(st?x+4:.4,13.4,st?.4:x+4),E(F("#8795a8"),4.5,.5),V+C*(Gt*Ct+1),6.7,at+H*(Gt*Ct+1));z.castShadow=!1,r&&C>0||_.add(z)};Qt(0,-(ce+16.5),1,0,96,0,-1),Qt(0,ce+16.5,1,0,96,0,1),Qt(-(Tn+16),0,0,1,132,-1,0),Qt(Tn+16,0,0,1,132,1,0);let le=new ke;Lt.forEach((V,at)=>{let st=new en(.94,1.76);{let C=st.attributes.uv;for(let H=0;H<4;H++)C.setX(H,(at+C.getX(H))/Rt)}st.translate(0,.62,0);let dt=new Ni({map:Ot.texture,alphaTest:.45,side:Le});dt.onBeforeCompile=C=>{C.uniforms.uT=pt,C.uniforms.uQ=At,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float fz=instanceMatrix[3].x*3.7+instanceMatrix[3].z*2.3;transformed.y+=max(0.,sin(uT*(3.+fract(fz)*2.+uQ*5.)+fz))*(.03+.38*uQ);`)};let x=new Jn(st,dt,V.length);V.forEach((C,H)=>{le.position.set(C[0],C[1]-.62,C[2]),le.rotation.set(0,Math.atan2(-C[3],-C[4]),0),le.scale.setScalar(ne(.92,1.04)),le.updateMatrix(),x.setMatrixAt(H,le.matrix)}),x.frustumCulled=!1,_.add(x)}),p.add((V,at)=>{pt.value=at,At.value=Math.max(0,At.value-V*.3)});let wt=os(2048,96,(V,at,st)=>{let dt=["#0b3fa8","#e2231a","#0a8f4d","#f2a900"];for(let x=0;x<4;x++)V.fillStyle=dt[x],V.fillRect(x*512,0,512,st),V.beginPath(),V.fillStyle="#ffffff22",V.moveTo(x*512+400,0),V.lineTo(x*512+512,0),V.lineTo(x*512+450,st),V.lineTo(x*512+340,st),V.fill(),V.fillStyle="#fff",V.font="900 58px system-ui,Arial,sans-serif",V.textAlign="center",V.textBaseline="middle",V.fillText(["exanabi.uz","CEFR \xB7 IELTS","exanabi.uz","MOCK TEST"][x],x*512+240,50)});wt.wrapS=gn;let Ut=(V,at,st,dt)=>{let x=wt.clone();x.repeat.set(V/22,1),x.needsUpdate=!0;let C=y(new en(V,1),new Re({map:x,roughness:.5,emissive:"#fff",emissiveMap:x,emissiveIntensity:o?.6:.18,side:Le}),at,.52,st);C.rotation.y=dt,_.add(C)};Ut(76,0,-(ce+5.4),0),Ut(76,0,ce+5.4,Math.PI),Ut(113,-(Tn+5),0,Math.PI/2),Ut(113,Tn+5,0,-Math.PI/2);let It=o&&os(128,128,(V,at)=>{let st=V.createRadialGradient(64,64,0,64,64,64);st.addColorStop(0,"#fff"),st.addColorStop(.18,"rgba(225,236,255,.75)"),st.addColorStop(.5,"rgba(150,185,255,.18)"),st.addColorStop(1,"rgba(0,0,0,0)"),V.fillStyle=st,V.fillRect(0,0,128,128)}),Yt=o&&os(8,128,(V,at,st)=>{let dt=V.createLinearGradient(0,0,0,st);dt.addColorStop(0,"#dfe9ff"),dt.addColorStop(.5,"#4a5a80"),dt.addColorStop(1,"#000"),V.fillStyle=dt,V.fillRect(0,0,at,st)});for(let V of[-1,1])for(let at of[-1,1]){for(let dt=0;dt<9;dt++)for(let x of[-1,1]){let C=y(new xn(.07,.07,2.6,5),F("#7d8792",{metalness:.6,roughness:.4}),V*c+x*.75,8+dt*2.4,at*h);C.rotation.z=(dt%2?.62:-.62)*x,C.castShadow=!1,_.add(C)}_.add(y(new xn(.35,.6,30,8),F("#9aa3ad"),V*c,15,at*h));let st=y(new Ue(7,4,.6),F("#eef2f6",{emissive:"#fff",emissiveIntensity:o?3:.35}),V*c,31,at*h);if(st.lookAt(0,0,0),_.add(st),o){for(let[H,z]of[[30,.55],[11,1]]){let k=new qi(new Ii({map:It,transparent:!0,opacity:z,blending:li,depthWrite:!1,fog:!1}));k.scale.set(H,H,1),k.position.set(V*(c-.6),31,at*(h-.6)),_.add(k)}let dt=84,x=new Ji(17,dt,20,1,!0);x.translate(0,-dt/2,0);let C=new ae(x,new Xe({map:Yt,transparent:!0,opacity:.13,blending:li,depthWrite:!1,side:Le,fog:!1}));C.position.set(V*(c-1),31,at*(h-1)),C.quaternion.setFromUnitVectors(new K(0,-1,0),new K(-V*(c-1)*.72,-31,-at*(h-1)*.55).normalize()),_.add(C)}}{let V=(C,H,z)=>{let k=new $i;return k.moveTo(-C+z,-H),k.lineTo(C-z,-H),k.absarc(C-z,-H+z,z,-Math.PI/2,0),k.lineTo(C,H-z),k.absarc(C-z,H-z,z,0,Math.PI/2),k.lineTo(-C+z,H),k.absarc(-C+z,H-z,z,Math.PI/2,Math.PI),k.lineTo(-C,-H+z),k.absarc(-C+z,-H+z,z,Math.PI,Math.PI*1.5),k},at=(C,H,z,k)=>{let rt=V(Tn+H,ce+H,17+H-6);rt.holes.push(V(Tn+C,ce+C,17+C-6));let ct=new ra(rt,14);ct.rotateX(-Math.PI/2);let St=new ae(ct,z);St.position.y=k,St.receiveShadow=!0,_.add(St)},st=new Re({color:l?"#7c2f20":"#a8432c",roughness:.85,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...l?{envMap:b,envMapIntensity:1.1}:{}});st.customProgramCacheKey=()=>"yo"+a,st.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=(modelMatrix*vec4(position,1.)).xyz;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=.86+.28*fract(sin(dot(floor(vD.xz*9.),vec2(12.9,78.2)))*43758.5);`),l&&L(C,.1,.34)},at(6.4,14.4,st,.012);let dt=new Re({color:"#f2efe8",roughness:.7,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});for(let C=0;C<=6;C++)at(6.4+C*1.32,6.48+C*1.32,dt,.018);for(let C of[-1,1])for(let H of[-1,1]){_.add(y(new xn(.022,.022,1.5,6),F("#ffd23c"),C*Tn,.75,H*ce));let z=new ae(new en(.42,.3,4,1),new Re({color:"#e2231a",side:Le,roughness:.8}));z.position.set(C*Tn,1.33,H*ce+.21),z.rotation.y=Math.PI/2,z.castShadow=!0,_.add(z);let k=z.geometry.attributes.position,rt=Float32Array.from(k.array);p.add((ct,St)=>{for(let Mt=0;Mt<k.count;Mt++)k.array[Mt*3+2]=Math.sin(St*7+rt[Mt*3]*13+C)*.07*(rt[Mt*3]+.21);k.needsUpdate=!0})}let x=new un({color:"#bcd6ff",transparent:!0,opacity:.3,roughness:.08,side:Le,depthWrite:!1,...b?{envMap:b}:{}});for(let C of[-11,11]){let H=new Je;H.position.set(-(Tn+3.3),0,C),H.add(y(new Ue(.12,1.9,8),F("#22324f",{roughness:.5}),-.75,.95,0),y(new Ue(1.7,.09,8.1),F("#22324f",{roughness:.5}),0,1.94,0));for(let z of[-4,4]){let k=new ae(new en(1.5,1.85),x);k.position.set(0,.95,z),H.add(k)}for(let z=0;z<9;z++)H.add(y(new Ue(.5,.12,.62),F("#c8281e",{roughness:.45}),-.3,.45,-3.5+z*.87)),H.add(y(new Ue(.1,.62,.62),F("#c8281e",{roughness:.45}),-.58,.78,-3.5+z*.87));_.add(H)}if(o){let C=new Ue(.3,.5,1.5),H=new Jn(C,new Xe({color:new $t(1.6,1.7,2),fog:!1}),80),z=new ke,k=0;for(let rt=0;rt<40;rt++)for(let ct of[-1,1])z.position.set(ct*(Tn+18.4),13.05,-62+rt*3.18),z.updateMatrix(),H.setMatrixAt(k++,z.matrix);H.frustumCulled=!1,_.add(H)}for(let C of[-1,1]){let H=os(512,192,(rt,ct,St)=>{rt.fillStyle="#040914",rt.fillRect(0,0,ct,St),rt.strokeStyle="#2c63ff",rt.lineWidth=6,rt.strokeRect(6,6,ct-12,St-12),rt.textAlign="center",rt.fillStyle="#fff",rt.font="900 74px system-ui,Arial,sans-serif",rt.fillText("exanabi.uz",ct/2,92),rt.fillStyle="#ffd23c",rt.font="800 38px system-ui,Arial,sans-serif",rt.fillText("KUBOK 2027",ct/2,150),rt.fillStyle="#0004";for(let Mt=0;Mt<St;Mt+=4)rt.fillRect(0,Mt,ct,1)}),z=new ae(new en(19,7.1),new Xe({map:H,fog:!1}));z.position.set(0,18.2,C*(ce+20)),z.rotation.y=C>0?Math.PI:0,_.add(z);let k=y(new Ue(20,8,.6),F("#1a2233"),0,18.2,C*(ce+20.4));k.castShadow=!1,_.add(k)}}let zt=Dh(_,p,l?420:120,!1),Zt=Dh(_,p,700,!0),ut=l?gd(_,p,Math.min(innerWidth,innerHeight)<500?1100:1800):null,_t=[.78,.87,1],ft=(V,at,st,dt=1,x=0,C=0)=>{if(l)for(let H=0;H<st;H++){let z=Math.random()*6.283,k=ne(.3,1.5)*dt;zt.qo(V+ne(-.1,.1),.04,at+ne(-.1,.1),Math.cos(z)*k+x*.22,ne(.9,2.9)*dt,Math.sin(z)*k+C*.22,ne(.2,.5),ne(.03,.075),_t)}},W=(V,at,st,dt,x=1,C=0)=>{for(let H=0;H<dt;H++){let z=Math.random()*6.283,k=ne(.4,3)*x,rt=Math.random();Zt.qo(V,at,st,Math.cos(z)*k*(C?.45:1),C?ne(5,9.5)*x:ne(0,4)*x,Math.sin(z)*k*(C?.45:1),ne(.7,1.6),ne(.16,.42),[1.7,1.25-rt*.7,.6-rt*.5])}};l?p.add(()=>{ut.o.value.set(S.x+9,0,S.z),zt.U.H.value=Zt.U.H.value=(d.domElement.height||400)/2;for(let V=0;V<5;V++)zt.qo(S.x+ne(-22,26),.03,S.z+ne(-24,24),ne(-.3,.3),ne(.5,1.2),ne(-.3,.3),ne(.1,.2),ne(.03,.06),_t)}):p.add(()=>{Zt.U.H.value=(d.domElement.height||400)/2});let A=Math.min(innerWidth,innerHeight)<500?3e3:8e3,ht=new Te;ht.setAttribute("position",new fe([-.0055,0,0,.0055,0,0,.002,.036,.01],3)),ht.setAttribute("normal",new fe([0,1,.2,0,1,.2,0,1,.2],3));let vt=new Jn(ht,new Re({side:Le,roughness:.9}),A),mt=new $t;for(let V=0;V<A;V++){let at=Math.random()*6.283,st=Math.sqrt(Math.random())*3.4;le.position.set(Math.cos(at)*st,0,Math.sin(at)*st),le.rotation.set(ne(-.35,.35),Math.random()*6.3,0),le.scale.setScalar(ne(.5,1.25)),le.updateMatrix(),vt.setMatrixAt(V,le.matrix),vt.setColorAt(V,mt.setHSL(ne(.24,.31),ne(.45,.62),ne(.1,.21)))}vt.receiveShadow=!0,vt.frustumCulled=!1,vt.visible=!1,_.add(vt);let gt=y(new je(.13,32,24),new un({map:k_(),roughness:.36,clearcoat:.5,clearcoatRoughness:.3}));_.add(gt);let re=Array.from({length:16},(V,at)=>{let st=new ae(new je(.1,8,6),new Xe({color:"#fff",transparent:!0,opacity:0,depthWrite:!1}));return st.userData.k=1-at/16,_.add(st),st}),Vt=[],Ft=new ae(new Ki(.72,.9,40),new Xe({color:"#ffe11a",transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));Ft.rotation.x=-Math.PI/2,Ft.position.y=.03,r||_.add(Ft);let D=new $i;D.moveTo(-.22,0),D.lineTo(-.3,.72),D.lineTo(-.62,.72),D.lineTo(0,1.25),D.lineTo(.62,.72),D.lineTo(.3,.72),D.lineTo(.22,0);let T=new ae(new sa(D,{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),new Re({color:"#ffd400",emissive:"#ff9d00",emissiveIntensity:.35,roughness:.35}));T.castShadow=!0;let Q=new Je;T.rotation.x=-Math.PI/2,Q.add(T),Q.visible=!1,_.add(Q);let Tt=Array.from({length:4},()=>{let V=new ae(new Ji(.2,.34,4),new Xe({color:"#35d0ff"}));return V.rotation.x=Math.PI,V.visible=!1,_.add(V),V});if(r)return{o:m,s:_,c:M,r:d,F:p,sach:ft,uchqun:W,YOM:l,tor:xt,uQ:At,fok:S,top:gt,mesh:y,mato:F,torm:J};let yt=(V,at,st,dt)=>{let x=yd(f,u,{...V,...st,raqam:at,dz:dt});return _.add(x.g),x},v=[yt(n,10,{teri:1,soch:0,nom:"ALI"}),yt(n,9,{teri:0,soch:3}),yt(n,7,{teri:2,soch:2}),yt(n,11,{teri:4,soch:1})],U=[yt(s,4,{teri:0,soch:4,butsi:"#ff6a00"}),yt(s,5,{teri:3,soch:2,butsi:"#222"}),yt(s,6,{teri:1,soch:1,butsi:"#ff6a00"}),yt(s,3,{teri:4,soch:0,butsi:"#222"})],N=yt({asos:"#1fb35f",ikki:"#0d2b1a",short:"#10291b",paypoq:"#1fb35f",butsi:"#f1f1f1"},1,{teri:1,soch:0,nom:""},!0),O=yt({asos:"#f3a712",ikki:"#2b1a00",short:"#20180a",paypoq:"#f3a712",butsi:"#f1f1f1"},1,{teri:0,soch:0,nom:"EXANABI"},!0),Y=[...v,...U,N,O],B=(V,at,st,dt)=>{V.p.set(at,st),V.v.set(0,0),V.nish=null,V.h="tur",V.ht=0,V.g.visible=!0,V.g.rotation.set(0,dt??0,0),V.qar=dt??0,V.g.position.set(at,0,st),V.sak=null},P=V=>{V.g.visible=!1,V.p.set(0,300)},q=(V,at,st)=>Math.atan2(at-V.p.x,st-V.p.y),et=(V,at,st)=>{let dt=at-V.qar;for(;dt>Math.PI;)dt-=2*Math.PI;for(;dt<-Math.PI;)dt+=2*Math.PI;V.qar+=dt*Math.min(1,st),V.g.rotation.y=V.qar},j={x:0,y:.13,z:0},it=null,bt=null,Nt=1,Et=0;p.add((V,at)=>{let st=V*Nt;Et+=st;for(let x of Y){if(!x.g.visible)continue;if(x.ht+=st,x.sak){Jt(x,st);continue}let C=0;if(x.nish){let H=x.nish.x-x.p.x,z=x.nish.z-x.p.y,k=Math.hypot(H,z),rt=x.nish.v||5;if(k>.12){let ct=Math.min(k,rt*st);x.p.x+=H/k*ct,x.p.y+=z/k*ct,C=rt,et(x,Math.atan2(H,z),st*9)}else x.h=="yugur"&&(x.h="tur")}if(C<.3&&x.h!="tep"&&x.h!="quv"&&x.h!="haf"&&et(x,q(x,j.x,j.z),st*5),x.g.position.x=x.p.x,x.g.position.z=x.p.y,x.g.position.y=0,x.h=="tep")x.poz(Ye.tepish(Qe(x.ht/.42,0,1)),.55),x.ht>.6&&(x.h="tur");else if(C>.3){x.faza+=st*(5.2+C*1.25);let H=Ye.yugur(x.faza),z=Qe(C/6.4,.35,1);for(let k of["ulegL","ulegR","llegL","llegR","uarmL","uarmR"])H[k][0]*=z;if(x.h=="quv"){let k=Uh(at);H.uarmL=k.uarmL,H.uarmR=k.uarmR}x.poz(H,.4)}else x.h=="quv"?x.poz(Uh(at+x.faza),.2):x.h=="haf"?x.poz(z_(at+x.faza),.12):x.dz?x.poz(Ye.tayyor(Math.sin(at*3+x.faza),at),.2):x.poz(ie(at+x.faza),.15)}if(it){let x=it.qar;j.x=it.p.x+Math.sin(x)*.48+Math.cos(x)*-.1,j.z=it.p.y+Math.cos(x)*.48+Math.sin(x)*.1,j.y=.13}let dt=Math.hypot(j.x-gt.position.x,j.z-gt.position.z);if(dt>5e-4&&dt<3){let x=new K(j.z-gt.position.z,0,-(j.x-gt.position.x)).normalize();gt.rotateOnWorldAxis(x,dt/.13)}if(gt.position.set(j.x,j.y,j.z),Vt.unshift([j.x,j.y,j.z]),Vt.length>34&&Vt.pop(),re.forEach((x,C)=>{let H=Vt[Math.min(Vt.length-1,2+C*2)],z=ge&&H;x.material.opacity=z?.34*x.userData.k:0,z&&(x.position.set(...H),x.scale.setScalar(.35+x.userData.k*.8))}),Ft.visible=!!bt,bt){Ft.position.x=bt.p.x,Ft.position.z=bt.p.y;let x=1+Math.sin(at*5)*.07;Ft.scale.set(x,x,1)}Tt.forEach((x,C)=>{let H=ve[C];x.visible=!!H,H&&x.position.set(H.p.x,2.25+Math.sin(at*4+C)*.08,H.p.y)})});let ie=V=>{let at=Ye.tur(V),st=Math.sin(V*1.9);return at.y=-.035,at.root=[.05,st*.05,0],hi(at,"uleg",[-.24,0,.05]),hi(at,"lleg",[.42,0,0]),hi(at,"foot",[-.16,0,0]),hi(at,"uarm",[-.1,0,-.38]),hi(at,"larm",[-.55,0,-.05]),at.ulegL[0]+=st*.06,at.ulegR[0]-=st*.06,at.spine=[.1,0,0],at.head=[-.1,st*.1,0],at};function Jt(V,at){let st=V.sak;st.t+=at;let dt=Qe(st.t/st.ms,0,1),x=N_(Qe((dt-.06)/.9,0,1)),C=1-(1-x)**1.6;if(st.yon){V.poz(Ye.sakra(st.yon*st.ol,x),.55);let H=Qe(st.y-.12,.12,1.95),z=1.42-Math.max(0,H-.9)*.45;V.g.rotation.set(0,st.ol>0?0:Math.PI,0),V.g.rotation.z=-st.yon*st.ol*z*C;let k=H*Math.sin(Math.min(1,x)*Math.PI*.5)*C;if(dt>=1){let rt=Qe((st.t-st.ms)/.36,0,1);k=k+(.13-k)*rt*rt}V.g.position.set(st.x0+(st.x-st.x0)*x,k,st.z0+st.ol*.3*x),V.p.x=V.g.position.x}else V.poz(st.y>1.1?Ye.yuqori(x):Ye.tayyor(0,0),.5),V.g.position.set(st.x0+(st.x-st.x0)*x,st.y>1.7?.2*x*(dt<1?1:Math.max(0,1-(st.t-st.ms)*3)):0,st.z0),V.p.x=V.g.position.x}let Ht=(V,at,st,dt)=>{let x=at-V.p.x,C=Math.abs(x)>.75?Math.sign(x):0,H=C?Math.max(Math.abs(x)-1.56,.05):Math.abs(x);V.sak={t:0,ms:dt,yon:C,ol:Math.cos(V.qar)>=0?1:-1,x0:V.p.x,z0:V.p.y,x:V.p.x+Math.sign(x)*H,y:st}},Pt={p:new K(0,20,20),q:new K,f:50},ee={p:new K(0,20,20),q:new K,f:50,k:4},ye=[0,0],we=0;p.add(V=>{let at=1-Math.exp(-V*ee.k);Pt.p.lerp(ee.p,at),Pt.q.lerp(ee.q,at),Pt.f+=(ee.f-Pt.f)*at,we=Math.max(0,we-V*2),M.position.set(Pt.p.x+ye[0]*.4+ne(-1,1)*we*.08,Pt.p.y+ne(-1,1)*we*.08,Pt.p.z),M.lookAt(Pt.q),Math.abs(M.fov-Pt.f)>.05&&(M.fov=Pt.f,M.updateProjectionMatrix())});let ze=(V,at)=>{let st=0-V,dt=-ce-at,x=Math.hypot(st,dt);st/=x,dt/=x;let C=.62,H=st*C,z=dt*C-(1-C),k=Math.hypot(H,z);return[H/k,z/k]},sn=(V,at,st=1,dt=4)=>{let[x,C]=ze(V,at);ee.p.set(V-x*9.5*st,8.6*st+.5,at-C*9.5*st),ee.q.set(V+x*6.5*st,.4,at+C*6.5*st),ee.f=52,ee.k=dt,S.set(V+x*6,0,at+C*6)},pn=(V,at,st)=>{let dt=[[V.x,V.y,V.z]],[x,C,H]=[V.x,V.y,V.z],[z,k,rt]=at,ct=null,St=null,Mt=0,te=0,qt=1/60;for(let oe=1;oe<420;oe++){let Xt=Math.hypot(z,rt);if(C>.135||k>.2){let xe=st*7.6*Math.min(1,Xt/21);if(Xt>1){let Kt=-rt/Xt*xe,Ze=z/Xt*xe;z+=Kt*qt,rt+=Ze*qt}let Fe=.0125*Math.hypot(z,k,rt);z-=z*Fe*qt,rt-=rt*Fe*qt,k-=(9.81+k*Fe)*qt}else{k=0;let xe=Math.max(0,1-3.5*qt/Math.max(Xt,.01));if(z*=xe,rt*=xe,Xt>3){let Fe=st*2.4;z+=-rt/Xt*Fe*qt,rt+=z/Xt*Fe*qt}}let Wt=H,Me=x,be=C;if(x+=z*qt,C+=k*qt,H+=rt*qt,C<.13&&(C=.13,k<-1.1?(k*=-.54,z*=.86,rt*=.86,te++):k=0),!ct&&!St&&Wt>-ce&&H<=-ce){let xe=(Wt+ce)/(Wt-H),Fe=Me+(x-Me)*xe,Kt=be+(C-be)*xe,Ze=Math.abs(Fe);Math.abs(Ze-_n)<.17&&Kt<Qn+.15||Ze<_n+.1&&Math.abs(Kt-Qn)<.17?(Mt=oe,H=-ce+.14,rt=Math.abs(rt)*.42,z=Ze>_n-.2?Math.sign(Fe)*-Math.abs(z)*.4+ne(-2,2):z*.5,k=Math.abs(Kt-Qn)<.17?ne(-2,3):k*.3):Ze<_n&&Kt<Qn?ct={i:oe,x:Fe,y:Kt}:St=oe}if(ct?(H<-ce-lt*.72&&(H=-ce-lt*.72,rt*=-.08,z*=.25,k*=.5),Math.abs(x)>_n-.15&&(x=Math.sign(x)*(_n-.15),z*=-.1),C>Qn-.15&&H<-ce&&(k=Math.min(k,0))):!St&&(Math.abs(x)>Tn||H>ce)&&(St=oe),dt.push([x,C,H]),!ct&&Xt<.25&&C<.14&&oe>20)break}return{Y:dt,gl:ct,out:St,tg:Mt}},De=null,ge=!1,ve=[],on=null,Nn=.2,ln=V=>new Promise(at=>{let st=0,dt=C=>{st+=C*1e3,st>=V&&(p.delete(dt),at())};p.add(dt);let x=()=>t.isConnected?p.has(dt)&&setTimeout(x,300):at();x()}),vr=()=>({p:Y.map(V=>[V.g.visible,V.p.x,V.p.y,V.qar]),e:Y.indexOf(it)}),Aa=V=>{Y.forEach((at,st)=>{let[dt,x,C,H]=V.p[st];dt?B(at,x,C,H):P(at)}),it=bt=Y[V.e],ge=!1,Vt.length=0,sn(it.p.x,it.p.y,1.3)},ls=(V,at)=>{let st=[],dt=(x,C,H,z,k)=>{let rt=V.gl?V.gl.i:V.out||V.Y.length;for(let ct=6;ct<rt;ct+=2){let[St,Mt,te]=V.Y[ct];if(Mt>k)continue;if(Math.hypot(St-x.p.x,te-x.p.y)-z<=C*Math.max(0,ct/60-H)){st.push({p:x,i:ct,x:St,z:te,y:Mt});return}}};for(let x of v)x!=it&&x.g.visible&&dt(x,6.7,.1,.75,1.9);for(let x of U)x.g.visible&&dt(x,5.3+at*1.7,.66-at*.42,.42+at*.18,1.75);if(N.g.visible)for(let x=8;x<(V.gl?V.gl.i-3:V.out||V.Y.length);x+=2){let[C,H,z]=V.Y[x];if(z<-ce+9&&Math.abs(C)<11&&H<2.5&&Math.hypot(C-N.p.x,z-N.p.y)-.7<=5.2*Math.max(0,x/60-.35)){st.push({p:N,i:x,x:C,z,y:H});break}}return st.sort((x,C)=>x.i-C.i)[0]},Ea={yangi(V=.2){Nn=V,Y.forEach(P),it=null;let at=Math.random()<.5?-1:1,st=at*ne(3,15),dt=ne(-14,-22);B(v[0],st,dt,Math.PI);let[x,C]=ze(st,dt),H=(ct,St)=>[Qe(st+x*ct-C*St,-31,31),Math.max(-ce+5,dt+C*ct+x*St)],z=H(ne(10,14),at*ne(2.5,5.5)),k=H(ne(6,10),-at*ne(4.5,7));B(v[1],...z,Math.PI),B(v[2],...k,Math.PI),Math.random()<.6?B(v[3],...H(ne(15,19),-at*ne(.5,4)),Math.PI):P(v[3]);let rt=(ct,St,Mt)=>{let te=ze(...St),qt=ne(-1,1)*1.2;B(ct,Qe(St[0]+te[0]*Mt+qt,-32,32),Math.max(-ce+5,St[1]+te[1]*Mt),0)};return rt(U[0],[st,dt],ne(5,7.5)),rt(U[1],z,ne(2.2,3.6)-V),rt(U[2],k,ne(2.4,4)-V),V>.35?B(U[3],ne(-6,6),-ce+ne(13,18),0):P(U[3]),B(N,Qe(st*.12,-1.6,1.6),-ce+1.3,0),it=bt=v[0],it.g.updateMatrixWorld(),ge=!1,Vt.length=0,De=vr(),sn(st,dt,1.32,3),ve=v.filter(ct=>ct!=it&&ct.g.visible),ln(900)},mol(V,at,st){let dt=Math.hypot(V,at),x=Qe((dt-10)/(st*.27),0,1);if(x<=0)return Q.visible=!1,on=null,null;let C=new K;M.getWorldDirection(C),C.y=0,C.normalize();let H=-C.z,z=C.x,k=-V/dt,rt=at/dt,ct=H*k+C.x*rt,St=z*k+C.z*rt;return on={x:ct,z:St,k:x},Q.visible=!0,Q.position.set(it.p.x,.07,it.p.y),Q.rotation.y=Math.atan2(-ct,-St),T.scale.set(1.15,1+x*3.2,1),T.material.color.setHSL(.15-.13*x,1,.5),et(it,Math.atan2(ct,St),.35),x},bekor(){Q.visible=!1,on=null},async yaqin(){Q.visible=!1,ve=[];let{x:V,z:at}=on;ee.p.set(j.x-V*1.35,.52,j.z-at*1.35),ee.q.set(j.x+V*1.1,.24,j.z+at*1.1),ee.f=44,ee.k=7,S.set(j.x,0,j.z),bt=null,vt.position.set(j.x,0,j.z),vt.visible=!0,it.p.x-=V*1.9-at*.9,it.p.y-=at*1.9+V*.9,it.g.visible=!1;let st={...j};Mr=it,it=null,j.x=st.x,j.z=st.z,await ln(420)},nuqta(V){let at=t.getBoundingClientRect(),st=new K(j.x,j.y,j.z).project(M),dt=(st.x+1)/2*at.width,x=(1-st.y)/2*at.height,C=new K(j.x,j.y+.13,j.z).project(M),H=Math.abs((1-C.y)/2*at.height-x)*1.05;return{x:(V.clientX-at.left-dt)/H,y:(V.clientY-at.top-x)/H,X:dt+at.left,Y:x+at.top,R:H}},async otish(V=0,at=0,st){let dt=Mr;it=null,dt.g.visible=!0,vt.visible=!1;let{x,z:C,k:H}=on;dt.h="tep",dt.ht=0,dt.qar=Math.atan2(x,C),dt.g.rotation.y=dt.qar,Ra(dt,j.x-x*.5+C*.1,j.z-C*.5-x*.1),sn(j.x,j.z,1.05,5),await ln(190),st&&st();let z=9+H*20,k=Qe(at>0?.09+at*.52:.09+at*.09,0,.62)+(H>.72&&at>=-.2?.035:0),rt=Math.cos(k)*z,ct=pn({...j},[x*rt,Math.sin(k)*z,C*rt],-Qe(V,-1,1)*(.55+.45*H));it=dt;let St=ls(ct,Nn);it=null;let Mt=null;if(ct.gl&&(!St||St.i>=ct.gl.i)){let Wt=ct.gl.i/60,Me=Math.hypot(ct.gl.x-N.p.x,Math.max(0,ct.gl.y-1.15)*1.15),be=.72+(2.9+Nn*2.7)*Math.max(0,Wt-.42+Nn*.15);Mt=Me<=be&&Math.random()<.93?{n:"ushladi",i:ct.gl.i-3}:{n:"gol",i:ct.gl.i+22}}else St?Mt={n:St.p.dz?"ushladi":v.includes(St.p)?"pas":"olindi",i:St.i,I:St}:Mt={n:ct.tg?"tegdi":"out",i:Math.min(ct.Y.length-1,(ct.out||ct.Y.length-1)+42)};ge=!0,Vt.length=0;let te=ct.gl&&!St||ct.gl&&Mt.n!="pas"&&Mt.n!="olindi";if(Mt.I&&!Mt.I.p.dz){let Wt=Mt.I,Me=Math.hypot(Wt.x-Wt.p.p.x,Wt.z-Wt.p.p.y);Wt.p.nish={x:Wt.x,z:Wt.z,v:Qe(Me/Math.max(.2,Wt.i/60-.12),1.5,7.6)}}for(let Wt of v)Wt!=dt&&Wt.g.visible&&Wt!=Mt.I?.p&&(Wt.nish={x:Wt.p.x*.9,z:Math.max(-ce+6,Wt.p.y-6),v:4.2});for(let Wt of U)if(Wt.g.visible&&Wt!=Mt.I?.p){let Me=ct.Y[Math.min(ct.Y.length-1,60)];Wt.nish={x:Wt.p.x+(Me[0]-Wt.p.x)*.35,z:Wt.p.y+(Me[2]-Wt.p.y)*.35,v:4}}let qt=0,oe=!1,Xt=!1;if(await new Promise(Wt=>{let Me=be=>{qt=Math.min(Mt.i,qt+be*60*Nt);let xe=ct.Y[Math.min(ct.Y.length-1,Math.floor(qt))],Fe=ct.Y[Math.min(ct.Y.length-1,Math.ceil(qt))],Kt=qt%1;j.x=xe[0]+(Fe[0]-xe[0])*Kt,j.y=xe[1]+(Fe[1]-xe[1])*Kt,j.z=xe[2]+(Fe[2]-xe[2])*Kt;let Ze=Qe((j.z+ce)/22,0,1);if(sn(j.x*.96,Qe(j.z,-ce+3,ce),te?.82+.2*Ze:1,3.6),S.set(j.x,0,j.z-3),(ct.gl||Mt.n=="ushladi")&&!oe&&N.g.visible){let Ie=Mt.n=="ushladi"&&Mt.I?Mt.I.i:ct.gl.i,bi=Ie-Math.min(Ie-4,36);if(qt>=bi){oe=!0;let cn=Mt.I?Mt.I.x:ct.gl.x,cs=Mt.I?Mt.I.y:ct.gl.y,ti=(Ie-qt)/60+.03;Mt.n=="ushladi"?Ht(N,cn,cs,ti):Ht(N,N.p.x+Qe(cn-N.p.x,-2.5,2.5)*.82,Math.min(cs,1.9),ti+.08)}}te&&ct.gl&&qt>ct.gl.i-26&&Mt.n=="gol"&&(Nt=.45),Mt.n=="gol"&&qt>=ct.gl.i+4&&!Xt&&(Xt=!0,xt.x=ct.gl.x,xt.y=ct.gl.y,xt.t=0,At.value=1,we=.7),(qt>=Mt.i||!t.isConnected)&&(p.delete(Me),Wt())};p.add(Me)}),Nt=1,Mt.n=="pas")it=Mt.I.p,it.nish=null,ge=!1;else if(Mt.n=="olindi")it=Mt.I.p,ge=!1,it.nish={x:it.p.x+ne(-2,2),z:it.p.y+5,v:5};else if(Mt.n=="ushladi"){ge=!1;let Wt={...j},Me=N.sak;p.add(function be(xe){if(N.sak!=Me||!N.g.visible||it){p.delete(be);return}j.y=Math.max(.16,j.y-xe*1.6*(Me&&Me.t>Me.ms?1:0)),j.z+=xe*.35*(j.y>.17?1:0)})}if(Mt.n=="gol"){ge=!1,dt.h="quv",dt.nish={x:dt.p.x+(dt.p.x>0?6:-6),z:dt.p.y-4,v:4.6},v.forEach(be=>{be!=dt&&be.g.visible&&(be.h="quv",be.nish={x:dt.nish.x+ne(-1.5,1.5),z:dt.nish.z+ne(-1.5,1.5),v:5.4})}),U.forEach(be=>{be.nish=null,be.h="haf"}),await ln(500);let Wt=dt.nish.x,Me=dt.nish.z;ee.p.set(Wt+3.2,2.3,Me-6.5),ee.q.set(Wt,1.25,Me),ee.k=2.6,S.set(Wt,0,Me),await ln(2300)}else Mt.n!="pas"&&(dt.nish=null,dt.h="haf",await ln(900));return{n:Mt.n,masofa:Math.hypot(j.x,j.z+ce),kuch:z}},async davom(){let V=it;bt=V;let[at,st]=ze(V.p.x,V.p.y),dt=Qe(V.p.x+at*2.4,-32,32),x=Math.max(-ce+7,V.p.y+st*2.4);V.nish={x:dt,z:x,v:4.4};let C=v.filter(k=>k!=V&&k.g.visible);C.forEach((k,rt)=>{let ct=rt%2?-1:1,[St,Mt]=ze(dt,x),te=Math.min(ne(6,13),Math.max(2.5,Math.hypot(dt,x+ce)-7)),qt=ct*ne(3.5,6.8),oe=Qe(dt+St*te-Mt*qt,-30,30),Xt=Math.max(-ce+ne(4.5,8),x+Mt*te+St*qt);k.nish={x:oe,z:Xt,v:6.2},k.keyin=[oe,Xt]});let H=U.filter(k=>k.g.visible),z=[[dt+at*ne(3.6,5.4),x+st*ne(3.6,5.4)],...C.map(k=>{let rt=ze(...k.keyin),ct=ne(1.9,3.3)-Nn*.7;return[k.keyin[0]+rt[0]*ct,Math.max(-ce+3,k.keyin[1]+rt[1]*ct)]})];H.sort((k,rt)=>Math.hypot(k.p.x-dt,k.p.y-x)-Math.hypot(rt.p.x-dt,rt.p.y-x)).forEach((k,rt)=>{let ct=z[rt%z.length];k.nish={x:ct[0]+(rt>=z.length?ne(-3,3):0),z:ct[1],v:5.8}}),N.nish={x:Qe(dt*.16,-2.4,2.4),z:-ce+1.2+Qe((x+ce)/22,0,1)*1.4,v:3},sn(dt,x,1.3,2.6),await ln(1500),Y.forEach(k=>k.nish=null),bt=V,et(V,Math.atan2(at,st),1),De=vr(),ve=v.filter(k=>k!=V&&k.g.visible),sn(V.p.x,V.p.y,1.3,4),await ln(350)},async qayta(){Aa(De),ve=v.filter(V=>V!=it&&V.g.visible),await ln(700)},masofa:()=>it?Math.hypot(it.p.x,it.p.y+ce):0,async himoya(V){Nn=V,Y.forEach(P),ve=[],bt=null,ge=!1;let at=ne(-7,7),st=-ce+ne(13.5,17),dt=U[0];B(dt,at,st,Math.PI),B(U[1],-at*1.6+ne(-3,3),st+ne(1,4),Math.PI),B(v[1],at+ne(1.5,2.5)*(Math.random()<.5?-1:1),st+ne(1,2.5),Math.PI),B(v[2],-at*1.4,st-2.5,0),B(O,0,-ce+.7,0),it=null,j={x:at*.96,y:.13,z:st-1.7},dt.p.set(at+.7,st+1.6),ee.p.set(0,2.75,-ce-5.2),ee.q.set(at*.35,.9,-ce+9),ee.f=50,ee.k=5,S.set(0,0,-ce+7),J.opacity=.16,await ln(900)},nishon(V){let at=t.getBoundingClientRect(),st=new ys;st.setFromCamera(new Dt((V.clientX-at.left)/at.width*2-1,1-(V.clientY-at.top)/at.height*2),M);let dt=new K;return st.ray.intersectPlane(new An(new K(0,0,1),ce-.7),dt)?[Qe(dt.x,-3.7,3.7),Qe(dt.y,.15,2.4)]:null},async raqibTep(V,at){let st=U[0],dt=j;st.nish={x:dt.x+.1,z:dt.z+.45,v:4.6},await ln(430),st.nish=null,st.h="tep",st.ht=0,st.qar=Math.PI,await ln(190),at&&at();let x=Ea._.nx=(Math.random()<.5?-1:1)*ne(.4,3.25),C=ne(.25,2.1),H=1.12-Nn*.34,z={...dt},k=ne(-1,1)*1.5;ge=!0,Vt.length=0;let rt=0,ct=null,St=0,Mt=null;if(await new Promise(qt=>{let oe=Xt=>{rt+=Xt/H;let Wt=Math.min(1,rt);j.x=z.x+(x-z.x)*Wt+k*Math.sin(Wt*Math.PI),j.y=.13+(C-.13)*Wt+Math.sin(Wt*Math.PI)*.55,j.z=z.z+(-ce+.7-z.z)*Wt,ee.q.set(j.x*.5,.9+j.y*.15,-ce+7),ct||(ct=V(),ct&&(St=rt,Ht(O,ct[0],ct[1],Math.max(.16,(1-rt)*H*.95)))),(Wt>=1||!t.isConnected)&&(p.delete(oe),qt())};p.add(oe)}),Mt=(ct?Math.hypot(ct[0]-x,(ct[1]-C)*.6):Math.abs(x-O.p.x)<.55&&C<1.9?0:9)<1.2-Nn*.3,Mt){At.value=1;let qt=Math.sign(x)||1,oe=0;p.add(function Xt(Wt){oe+=Wt,j.x+=qt*Wt*3.4,j.z+=Wt*5,j.y=Math.max(.13,j.y+Wt*(1.8-oe*7)),oe>.9&&p.delete(Xt)}),st.h="haf",O.h="quv",await ln(1500)}else{xt.x=x,xt.y=C,xt.t=0;let qt=0;p.add(function oe(Xt){qt+=Xt,j.z=Math.max(-ce-1.5,j.z-Xt*11),j.y=Math.max(.13,j.y-Xt*qt*4),qt>.8&&p.delete(oe)}),st.h="quv",U[1].h="quv",await ln(1700)}return ge=!1,J.opacity=.5,Mt},til(V,at){ye=[V,at]},yop:m.yop,_yon(V,at,st){on={x:V,z:at,k:st},Q.visible=!1,et(it,Math.atan2(V,at),1)},_:{A:v,R:U,DU:N,ega:()=>it,B:()=>j}},Mr=null,Ra=(V,at,st)=>{V.p.set(at,st),V.g.position.set(at,0,st)};return Ea}var Oh={},vd=i=>Oh[i]||(Oh[i]=fetch(i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).then(t=>{let e=new DataView(t).getUint32(0,!0);return{b:t,h:JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),o:4+e}}).catch(t=>{throw delete Oh[i],t})),me=(i,t,e)=>Math.max(t,Math.min(e,i));async function Sd(){let[i,t]=await Promise.all([vd("oyinchi.bin"),vd("harakat.bin")]),{b:e,h:n,o:s}=i,r={};for(let[p,b]of Object.entries(n.qism)){let I=new Int16Array(e.slice(s+b.p,s+b.p+b.n*6)),S=new Float32Array(I.length);for(let E=0;E<I.length;E++)S[E]=I[E]/16e3;let L=new Int8Array(e.slice(s+b.N,s+b.N+b.n*3));r[p]={P:S,N:L,S:new Uint8Array(e.slice(s+b.s,s+b.s+b.n*4)),W:new Uint8Array(e.slice(s+b.w,s+b.w+b.n*4)),R:new Uint8Array(e.slice(s+b.r,s+b.r+b.n)),X:new Uint16Array(e.slice(s+b.x,s+b.x+b.i*2))}}let a={},o=n.koz[0][1],l=(p,b=r[p].P,I=0)=>{let S=r[p],L=new Te;return L.setAttribute("position",new de(b,3)),L.setIndex(new de(S.X,1)),I?L.computeVertexNormals():L.setAttribute("normal",new de(S.N,3,!0)),L.setAttribute("skinIndex",new de(S.S,4)),L.setAttribute("skinWeight",new de(S.W,4,!0)),L},c=(p,b)=>{let I=p.toNonIndexed(),S=I.attributes.position.array,L=new Float32Array(S.length/3*2);for(let E=0,g=0;E<S.length;E+=3,g+=2){let R=b(S[E],S[E+1],S[E+2],E/3);L[g]=R[0],L[g+1]=R[1]}for(let E=0;E<L.length;E+=6){let g=Math.max(L[E],L[E+2],L[E+4]);for(let R=0;R<6;R+=2)g-L[E+R]>.5&&(L[E+R]+=1)}return I.setAttribute("uv",new de(L,2)),I};a.tana=l("tana"),a.koylak=c(l("koylak"),(p,b,I)=>[.5+Math.atan2(p,I-.01)/(2*Math.PI),(b-.96)/.66]);let h=r.bosh.P,f=r.bosh.X,u=(p,b,I)=>[.5+Math.atan2(p,I-n.hz+.012)/(2*Math.PI),me((b-o+.24)/.42,.001,.999)],m=(p,b)=>{let I=r[p].P;if(!b)return I;let S=n.yuz[b-1][p],L=new Int16Array(e.slice(s+S,s+S+I.length*2)),E=I.slice();for(let g=0;g<E.length;g++)E[g]+=L[g]/16e4;return E};a.bosh=[],a.soch=[];for(let p=0;p<=n.yuz.length;p++){let b=c(l("bosh",m("bosh",p),1),(I,S,L,E)=>{let g=f[E]*3;return u(h[g],h[g+1],h[g+2])});a.bosh.push(b),a.soch.push([[.009,.012],[.007,.034],[.026,.034],[.0028,.0028]].map(([I,S])=>{let L=m("soch",p).slice(),E=l("soch",L,1).attributes.normal.array,g=r.soch.P;for(let R=0;R<L.length;R+=3){let w=g[R+1]-o,y=g[R+2]-n.hz,F=me((w-.03)/.075,0,1),X=I+(S-I)*F;L[R]+=E[R]*X,L[R+1]+=E[R+1]*X+(S>.03&&I<.01?.006*F:0),L[R+2]+=E[R+2]*X+(S>.03&&I<.01?.01*F*(y>0?1:0):0)}return l("soch",L,1)}))}let _={},M=t.b,d=n.suyak.length;for(let[p,b]of Object.entries(t.h)){let I=t.o+b.o_;_[p]={...b,q:new Int16Array(M.slice(I,I+b.k*d*8)),y:new Int16Array(M.slice(I+b.k*d*8,I+b.k*d*8+b.k*2))}}return{h:n,Q:r,G:a,C:_,nb:d}}var ba=new On,mr=new On,$l=new In,G_=["#d9a27e","#e0ac88","#c48d68","#b98460","#8d5c40","#6e4430"],Md=["#1a110c","#2e1c11","#0d0b0a","#5a3c20","#3a2416","#8a6a3c"],Ta=class i{constructor(t,{shirt:e,short:n,paypoq:s,butsi:r="#f5f5f5",yeng:a=null,yuz:o=0,tx:l=null,soch:c=0,srang:h=0,dz:f=!1,boy:u=1}){let m=this.g=new Je,{h:_,G:M,Q:d}=t;this.D=t;let p=this.b=_.suyak.map(([G])=>{let $=new _i;return $.name=G,$});this.i={},_.suyak.forEach(([G,$,nt],ot)=>{this.i[G]=ot;let tt=$<0?[0,0,0]:_.suyak[$][2];p[ot].position.set(nt[0]-tt[0],nt[1]-tt[1],nt[2]-tt[2]),($<0?m:p[$]).add(p[ot])}),m.updateMatrixWorld(!0);let b=new Li(p);this.y0=p[0].position.y;let I=G_[o],S=[I,Md[h],n,s,r,"#fff",a||I].map(G=>new $t(G)),L=d.tana.R,E=d.tana.P,g=new Float32Array(L.length*3),R=new $t("#f4f4f4");for(let G=0;G<L.length;G++){let $=f&&L[G]==0&&Math.abs(E[G*3])>.5?R:S[L[G]];g.set([$.r,$.g,$.b],G*3)}let w=new Te;for(let G in M.tana.attributes)w.setAttribute(G,M.tana.attributes[G]);w.setIndex(M.tana.index),w.setAttribute("color",new de(g,3));let y=(G,$,nt=!0)=>{let ot=new Pi(G,$);return ot.castShadow=nt,ot.receiveShadow=!0,ot.frustumCulled=!1,m.add(ot),ot.bind(b,new pe),ot};y(w,new Re({vertexColors:!0,roughness:.68,side:Le})),y(M.koylak,e),y(M.bosh[o%M.bosh.length],new Re({map:l,roughness:.55})),c<4&&y(M.soch[o%M.bosh.length][c],new Re({color:Md[h],roughness:.85}));let F=new ae(H_(t),V_);p[this.i.head].add(F),m.scale.setScalar(u);let X=t.nb*4+1;this.p=new Float32Array(X),this.a=new Float32Array(X),this.c=new Float32Array(X),this.faza=Math.random(),this.t=Math.random()*9,this.kl=null,this.eg=0,this.qoy(this.namuna("tur",0,this.p),1)}namuna(t,e,n){let s=this.D.C[t],r=this.D.nb,a=s.hal?(e%1+1)%1*s.k:me(e,0,1)*(s.k-1),o=Math.floor(a)%s.k,l=s.hal?(o+1)%s.k:Math.min(s.k-1,o+1),c=a-Math.floor(a);for(let h=0;h<r;h++){let f=(o*r+h)*4,u=(l*r+h)*4,m=s.q,M=m[f]*m[u]+m[f+1]*m[u+1]+m[f+2]*m[u+2]+m[f+3]*m[u+3]<0?-1:1,d=0;for(let p=0;p<4;p++){let b=(m[f+p]*(1-c)+m[u+p]*M*c)/32767;n[h*4+p]=b,d+=b*b}d=1/Math.sqrt(d);for(let p=0;p<4;p++)n[h*4+p]*=d}return n[r*4]=(s.y[o]*(1-c)+s.y[l]*c)/1e4,n}static ar(t,e,n,s){let r=t.length-1;for(let a=0;a<r;a+=4){let l=t[a]*e[a]+t[a+1]*e[a+1]+t[a+2]*e[a+2]+t[a+3]*e[a+3]<0?-1:1,c=0;for(let h=0;h<4;h++){let f=t[a+h]*(1-n)+e[a+h]*l*n;s[a+h]=f,c+=f*f}c=1/Math.sqrt(c);for(let h=0;h<4;h++)s[a+h]*=c}return s[r]=t[r]*(1-n)+e[r]*n,s}qoy(t){let e=this.D.nb;for(let n=0;n<e;n++)this.b[n].quaternion.set(t[n*4],t[n*4+1],t[n*4+2],t[n*4+3]);this.b[0].position.y=t[e*4]}euler(t,e){for(let n in this.i){let s=t[n]||[0,0,0];ba.setFromEuler($l.set(s[0],s[1],s[2],"XYZ")),e.set([ba.x,ba.y,ba.z,ba.w],this.i[n]*4)}return e[this.D.nb*4]=this.y0+(t.y||0),e}yurish(t,e,n){let s=this.D.C,r=[["tur",0],["yur",1.45],["jog",3.4],["yug",5.6]];this.t+=e;let a=t<.12||t<1.45?0:t<3.4?1:2,[o,l]=r[a],[c,h]=r[a+1],f=me((t-l)/(h-l),0,1),u=this.a,m=this.c,_=s.yur.m*(a==0?1:0)+(a==1?s.yur.m*(1-f)+s.jog.m*f:0)+(a==2?s.jog.m*(1-f)+3.45*f:0);return this.faza+=e*(Math.max(t,.5)/_)*(t>5.6,1),this.namuna(o,o=="tur"?this.t*.12%1<.5?this.t*.12%1*2:2-this.t*.12%1*2:this.faza,u),this.namuna(c,this.faza,m),i.ar(u,m,a==0?me(t/1.1,0,1):f,n)}boshla(t,{ol:e=.22,tez:n=1,ich:s=.12,chiq:r=.22}={}){let a=this.D.C[t];this.kl={k:t,t:a.c-e*n,c:a.c,sek:a.sek,tez:n,ich:s,chiq:r,u:0}}yangila(t,e,n,s){let r=this.o||(this.o=new Float32Array(this.p.length)),a=this.x||(this.x=new Float32Array(this.p.length));if(this.yurish(t,e,r),s)if(this.euler(s.P,a),s.B){let h=s.k;for(let f of s.B){let u=this.i[f]*4,m=0;for(let d=0;d<4;d++)m+=r[u+d]*a[u+d];let _=m<0?-1:1,M=0;for(let d=0;d<4;d++)r[u+d]=r[u+d]*(1-h)+a[u+d]*_*h,M+=r[u+d]**2;M=1/Math.sqrt(M);for(let d=0;d<4;d++)r[u+d]*=M}}else i.ar(r,a,s.k,r);let o=this.kl;if(o){o.t+=e*o.tez,o.u+=e;let h=(o.sek-o.t)/o.tez,f=Math.min(me(o.u/o.ich,0,1),me(h/o.chiq,0,1));h<=0?this.kl=null:i.ar(r,this.namuna(o.k,o.t/o.sek,a),f,r)}i.ar(this.p,r,me(e*(o?26:17),0,1),this.p),this.qoy(this.p);let l=this.b,c=this.i;return mr.setFromEuler($l.set(me((t-3.5)*.035,0,.14),0,me(this.eg,-.3,.3))),l[0].quaternion.premultiply(mr),mr.setFromEuler($l.set(-.2*(1-me((t-.5)/2,0,1))-.03,0,0)),l[c.neck].quaternion.multiply(mr),mr.setFromEuler($l.set(-.17*(1-me((t-.5)/2,0,1)),me(this.qar_||0,-.9,.9),0)),l[c.head].quaternion.multiply(mr),this}},Bh=null,V_=new Re({vertexColors:!0,roughness:.3}),H_=i=>{if(Bh)return Bh;let t=i.h.suyak.find(o=>o[0]=="head")[2],e=[],n=[],s=[],r=(o,l)=>{let c=e.length/3,h=new $t(l);e.push(...o.attributes.position.array);for(let f=0;f<o.attributes.position.count;f++)n.push(h.r,h.g,h.b);s.push(...[...o.index.array].map(f=>f+c))};for(let o of i.h.koz){let l=Math.sign(o[0]),c=new je(.0121,12,8);c.translate(o[0]-t[0],o[1]-t[1],o[2]-t[2]),r(c,"#efe8e2");let h=new Bn(.0062,14);h.translate(o[0]-t[0]-l*5e-4,o[1]-t[1],o[2]-t[2]+.0125),r(h,"#2a160c")}let a=new Te;return a.setAttribute("position",new fe(e,3)),a.setAttribute("color",new fe(n,3)),a.setIndex(s),a.computeVertexNormals(),Bh=a};var gr=34,tn=52.5,ki=3.66,xr=2.44,Oe=(i,t)=>i+Math.random()*(t-i),Se=Math.hypot,bd=i=>i*i*(3-2*i),zh=[[.02,0],[.2,-.76],[.14,-.27],[.14,.27],[.2,.76],[.37,-.4],[.31,.02],[.37,.42],[.56,-.74],[.62,.03],[.56,.74]],W_=[[0,1,0],[1,0,1],[2,2,2],[3,3,0],[0,1,3],[5,3,2],[4,2,2],[2,0,4],[1,1,5],[3,0,0],[0,2,1]],q_=()=>({y:-.66,root:[-.95,0,.1],spine:[.35,0,0],chest:[.2,0,0],neck:[.3,0,0],ulegR:[-.75,0,0],llegR:[.12,0,0],footR:[-.2,0,0],ulegL:[-.55,0,.35],llegL:[1.75,0,0],uarmL:[.7,0,.2],uarmR:[.8,0,-.3],larmL:[-.3,0,0],larmR:[-.3,0,0]}),X_=i=>({chest:[-.18,0,0],uarmL:[-.15,0,.62+Math.sin(i*9)*.1],uarmR:[-.15,0,-.62-Math.sin(i*9)*.1],larmL:[-.1,0,.25],larmR:[-.1,0,-.25],head:[-.25,0,0]}),Y_=["chest","uarmL","uarmR","larmL","larmR","head"],Z_=()=>({spine:[.22,0,0],chest:[.14,0,0],head:[.42,0,0]});async function Td(i,t,{biz:e,ular:n,kuch:s=.2,ism:r=[],hodisa:a=()=>{},davom:o=150}={}){let[l,c]=await Promise.all([Jl(i,t,{faqat:1,biz:e}),Sd()]),{s:h,c:f,F:u,tor:m,uQ:_,fok:M,top:d,torm:p,sach:b,uchqun:I,YOM:S}=l,L=new Ui,E=await Promise.all([0,1,2,3,4,5].map(v=>L.loadAsync(`yuz${v}.jpg`)));E.forEach(v=>{v.colorSpace=qe,v.wrapS=gn,v.anisotropy=4});let g=[],R=["#e8ff3a","#ff5a1f","#1b1b1b","#27c4ff","#f5f5f5","#ff3a7a"];for(let v of[0,1])for(let U=0;U<11;U++){let N=v?n:e,O=U==0,Y=O?v?{asos:"#1fb35f",ikki:"#06210f",short:"#0d2b17",paypoq:"#1fb35f"}:{asos:"#f3a712",ikki:"#2b1a00",short:"#20180a",paypoq:"#f3a712"}:N,B=W_[(U*(v?3:1)+v*4)%11],P=[1,3,4,5,2,8,6,10,11,9,7][U],q=new Ta(c,{shirt:new Re({map:Fh(Y.asos,Y.ikki,P,v?"":(r[U]||"").toUpperCase()),roughness:.8,side:Le}),short:Y.short,paypoq:Y.paypoq,yeng:O?Y.asos:null,butsi:R[(U*5+v*2)%6],yuz:B[0],tx:E[B[0]],soch:B[1],srang:B[2],dz:O,boy:.97+(U*7+v*3)%6*.012});h.add(q.g),g.push({m:q,tm:v,i:U,n:P,ism:v?"":r[U]||"",dz:O,x:0,z:0,vx:0,vz:0,q:0,nq:0,tx:0,tz:0,ts:0,st:0,kut:0,tk:0,sak:null,sir:0,hol:"",ch:1})}let w={x:0,y:.13,z:0,vx:0,vy:0,vz:0,sp:0},y={a:0,b:0,vaqt:0,ega:null,oxir:null,kim:null,pas:null,toxta:0,holat:"kut",joy:null,sut:null},F=v=>v?1:-1,X=v=>F(v)*tn,G={p:new K(44,20,0),q:new K(0,0,0),f:27},$={p:new K(44,20,0),q:new K,f:27,k:3.2},nt=[0,0],ot=0,tt={x:0,y:0,tez:!1,sut:0},Z=new ae(new Ji(.26,.42,4),new Xe({color:"#ffe11a"}));Z.rotation.x=Math.PI,h.add(Z);let J=new ae(new Ki(.55,.68,32),new Xe({color:"#ffe11a",transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));J.rotation.x=-Math.PI/2,J.position.y=.025,h.add(J);let lt=J.clone();lt.material=J.material.clone(),lt.material.color.set("#38d6ff"),h.add(lt);let xt=(v,U)=>{let N=Se(v.vx,v.vz);if(v.y>.135||v.vy>.2){let O=v.sp*7.2*Math.min(1,N/21);N>1&&(v.vx+=-v.vz/N*O*U,v.vz+=v.vx/N*O*U);let Y=.0125*Se(v.vx,v.vy,v.vz);v.vx-=v.vx*Y*U,v.vz-=v.vz*Y*U,v.vy-=(9.81+v.vy*Y)*U}else{v.vy=0;let O=Math.max(0,1-3.4*U/Math.max(N,.01));v.vx*=O,v.vz*=O}v.x+=v.vx*U,v.y+=v.vy*U,v.z+=v.vz*U,v.y<.13&&(v.y=.13,v.vy<-1.1?(v.vy*=-.52,v.vx*=.84,v.vz*=.84):v.vy=0)},Rt=(v,U=.1)=>{let N={...w},O=[],Y=Math.round(U*60);for(let B=0;B<v;B++){for(let P=0;P<Y;P++)xt(N,1/60);O.push([N.x,N.y,N.z])}return O},Ot=(v,U,N)=>{for(let Y=0;Y<U.length;Y++){let[B,P,q]=U[Y];if(P<1.5&&Se(B-v.x,q-v.z)<N*(Y+1)*.1+.6)return[B,q,Y]}let O=U[U.length-1];return[O[0],O[2],99]},pt=(v,U,{klip:N="z2",ol:O=.2,tez:Y=1.1}={})=>{v.tep||(v.tep={t:O/1,o:U},v.m.boshla(N,{ol:O*1,tez:Y,ich:.09,chiq:.2}),U.q!=null&&(v.nq=U.q))},At=(v,U)=>Se(v.x-U.x,v.z-U.z),Lt=v=>{let U=99;for(let N of g)N.tm!=v.tm&&!N.dz&&(U=Math.min(U,At(v,N)));return U},Gt=(v,U,N)=>{let O=9,Y=Se(U-v.x,N-v.z)||1;for(let B of g)if(B.tm!=v.tm){let P=((B.x-v.x)*(U-v.x)+(B.z-v.z)*(N-v.z))/Y/Y;P>.05&&P<1.02&&(O=Math.min(O,Se(v.x+(U-v.x)*P-B.x,v.z+(N-v.z)*P-B.z)/(1+P*.25)))}return O},Ct=(v,U,{baland:N=!1,aniq:O=1}={})=>{let Y=At(v,U),B=N?.9+Y*.035:.25+Y/15,P=U.x+U.vx*B*.85,q=U.z+U.vz*B*.85;N&&(q+=F(v.tm)*3.2),P=me(P+Oe(-1,1)*(1-O)*Y*.13,-gr+1,gr-1),q=me(q+Oe(-1,1)*(1-O)*Y*.13,-tn+1.5,tn-1.5);let et=P-v.x,j=q-v.z,it=Se(et,j)||1,bt,Nt=0;if(N){let ie=it*1.16;bt=Math.sqrt(ie*9.81/Math.sin(2*.62)),Nt=bt*Math.sin(.62),bt*=Math.cos(.62)}else bt=me(Math.sqrt(2*3.4*it+30),8,23);pt(v,{vx:et/it*bt,vz:j/it*bt,vy:Nt,sp:0,q:Math.atan2(et,j),r:U},{klip:N?"z4":it<14?"z2":"z3",ol:.17,tez:1.25})},Bt=(v,U,N,O=0)=>{let Y=X(v.tm),B=Se(v.x,Y-v.z),P=me(N,-1,1)*3.25+Oe(-1,1)*(O+B*.018),q=.3+U*2.25+Oe(-.35,.35)*(1+O)+(U>.9?Oe(0,1.3):0),et=17+U*12,j=P-v.x,it=Y-v.z,bt=Se(j,it),Nt=bt/et*1.06;pt(v,{vx:j/bt*et,vz:it/bt*et,vy:(Math.max(.15,q)-.13)/Nt+4.9*Nt*.96,sp:Oe(-.12,.12),q:Math.atan2(j,it),sut:1},{klip:Math.random()<.5?"z5":"z1",ol:.24,tez:1.12})},se=v=>{y.ega=v,y.pas=null,y.sut=null,y.oxir=v,w.vx=w.vy=w.vz=0,v.ch=1,v.ol=y.vaqt,v.tm==0&&(y.kim=v)},kt=(v,U,N,O)=>{v.x=U,v.z=N,v.vx=v.vz=0,v.q=v.nq=O,v.sak=null,v.sir=0,v.kut=0,v.tep=null,v.hol="",v.m.kl=null,v.m.g.rotation.set(0,O,0)},Qt=(v,U=0)=>{let[N,O]=zh[v.i],Y=F(v.tm);return[-Y*O*30,Y*(N*105-52.5)]},le=v=>{y.ega=null,y.pas=y.sut=null;for(let O of g){let[Y,B]=Qt(O),P=F(O.tm);B=P*(-52.5+zh[O.i][0]*76),O.dz||(B=P>0?Math.min(B,-.8):Math.max(B,.8)),kt(O,Y,B,P>0?0:Math.PI),O.tx=Y,O.tz=B}let U=g[v*11+9],N=g[v*11+7];kt(U,.35,-F(v)*.5,F(v)>0?0:Math.PI),kt(N,4,-F(v)*2.4,F(v)>0?0:Math.PI);for(let O of g)O.tm!=v&&Se(O.x,O.z)<9.3&&(O.z=-F(O.tm)*9.6);Object.assign(w,{x:0,y:.13,z:0,vx:0,vy:0,vz:0,sp:0}),se(U),y.toxta=.9,y.holat="oyin",y.kim=v==0?U:g[9]},wt=(v,U,N,O)=>{y.holat="tik",y.ega=null,a("out",{tur:O,t:v}),setTimeout(()=>{if(!t.isConnected)return;let Y;O=="darvoza"?Y=g[v*11]:Y=g.filter(P=>P.tm==v&&!P.dz).sort((P,q)=>Se(P.x-U,P.z-N)-Se(q.x-U,q.z-N))[0],kt(Y,U,N,Math.atan2(-U,(O=="burchak"?X(v):0)*.6-N));for(let B of g)if(B!=Y&&B.tm!=v&&Se(B.x-U,B.z-N)<8&&!B.dz){let P=Se(B.x-U,B.z-N)||1;B.x+=(B.x-U)/P*(8-P)-Math.sign(U),B.x=me(B.x,-33,33)}if(O=="burchak"){let B=0;for(let P of g)P!=Y&&!P.dz&&(P.tm==v&&P.i>4?kt(P,Oe(-9,9),X(v)-F(v)*Oe(5,14),0):P.tm!=v&&P.i<8&&kt(P,Oe(-8,8),X(v)-F(v)*Oe(3,11),0))}Object.assign(w,{x:U,y:.13,z:N,vx:0,vy:0,vz:0,sp:0}),se(Y),Y.erkin=O,y.toxta=.55,y.holat="oyin"},650)},Ut=v=>{if(y.holat!="oyin")return;y.holat="gol",y[v?"b":"a"]++,m.x=w.x,m.y=w.y,_.value=1,ot=.8,v==0&&(m.t=0);let U=y.oxir&&y.oxir.tm==v?y.oxir:g[v*11+9];y.ega=null;for(let N of g)N.hol=N.tm==v?"quv":"haf",N.kut=0;U.gol=(U.gol||0)+1,U.tx=U.x+(U.x>0?9:-9),U.tz=me(U.z-F(v)*3,-50,50);for(let N of g)N.tm==v&&N!=U&&!N.dz&&At(N,U)<34?(N.tx=U.tx+Oe(-1.6,1.6),N.tz=U.tz+Oe(-1.6,1.6)):N!=U&&(N.tx=N.x,N.tz=N.z);{let N=U.tx-U.x,O=U.tz-U.z,Y=Se(N,O)||1;y.qy=[N/Y,O/Y]}y.qah=U,a("gol",{t:v,p:U,a:y.a,b:y.b})},It=[],Yt=130,zt=0,Zt=c.nb*4+1,ut=Zt+8,_t=()=>{let v=It.length<Yt?new Float32Array(22*ut+3):It.shift();g.forEach((U,N)=>{let O=N*ut;v.set(U.m.p,O);let Y=U.m.g;v.set([Y.position.x,Y.position.y,Y.position.z,Y.quaternion.x,Y.quaternion.y,Y.quaternion.z,Y.quaternion.w,U.m.b[0].quaternion.x],O+Zt)}),v.set([w.x,w.y,w.z],22*ut),It.push(v)},ft=null,W=()=>{let v=Se(tt.x,tt.y);if(v<.12)return null;let U=Math.min(1,v);return[-0+tt.y/v*U,-tt.x/v*U,U]},A=(v,U,N,O,Y)=>{let B=U-v.x,P=N-v.z,q=Se(B,P);if(q<.25){v.wx=v.wz=0;return}let et=Math.min(O,q*2.4);v.wx=B/q*et,v.wz=P/q*et},ht=0,vt=(v,U,N)=>{let O=v.tm,Y=F(O),B=O?.93+s*.1:.985,P=7.1*B,q=y.ega;if(v.dz){if(v.sak)return;if(q==v){if(v.ush=(v.ush||0)+N,v.wx=v.wz=0,v.nq=Y>0?0:Math.PI,v.ush>1.15&&!v.tep){v.ush=0;let De=g.filter(ge=>ge.tm==O&&!ge.dz&&ge.i<8).map(ge=>[ge,Gt(v,ge.x,ge.z)-At(v,ge)*.03]).sort((ge,ve)=>ve[1]-ge[1])[0][0];Ct(v,De,{baland:At(v,De)>26,aniq:.96}),O==0&&(y.kim=De)}return}v.ush=0;let Pt=-Y*tn,ee=w.z*-Y,ye=me((tn-Math.abs(w.z-Pt*0- -0))/40,0,1),we=Se(w.x,w.z-Pt),ze=me((40-we)/40,0,1),sn=.8+me(we/9-1,0,1)*me(2.8-ze*1.2,1,4.4),pn=Math.atan2(w.x,Math.abs(w.z-Pt)+1.5);if(!q&&!y.sut&&we<15&&Se(w.vx,w.vz)<11){let De=Ot(v,U,5.6),ge=Math.min(...g.filter(ve=>ve.tm!=O).map(ve=>Ot(ve,U,7)[2]));if(De[2]<=ge+1&&Se(De[0],De[1]-Pt)<16){A(v,De[0],De[1],6.2,N);return}}A(v,me(Math.sin(pn)*sn*1.1,-3.2,3.2),Pt+Y*(Math.cos(pn)*sn),4.6,N),v.nq=Math.atan2(w.x-v.x,w.z-v.z);return}if(q==v){if(v.tep){v.wx*=.9,v.wz*=.9;return}let Pt=X(O),ee=Se(v.x,Pt-v.z),ye=Lt(v);if(v.qr=(v.qr||0)-N,v.erkin){if(v.wx=v.wz=0,v.er=(v.er||0)+N,v.er>.8){v.er=0;let De=v.erkin=="burchak";v.erkin=null;let ge=g.filter(ve=>ve.tm==O&&ve!=v&&!ve.dz&&At(v,ve)<(De?45:24)).sort((ve,on)=>De?Se(ve.x,ve.z-Pt)-Se(on.x,on.z-Pt):Gt(v,on.x,on.z)-Gt(v,ve.x,ve.z))[0];ge&&Ct(v,ge,{baland:De,aniq:.93})}return}if(v.qr<0){v.qr=Oe(.22,.45);let De=Math.abs(Math.atan2(v.x,Math.abs(Pt-v.z)));if(ee<(O?26:24)&&De<1.05&&Math.random()<(ee<14?.8:.26+s*.3)*(ye<1.1?.6:1)){Bt(v,me(Oe(.25,.75),0,1),(g[(1-O)*11].x>0?-1:1)*Oe(.35,1)*1,.9-s*.7);return}let ge=g.filter(ve=>ve.tm==O&&ve!=v&&!ve.dz&&At(v,ve)<34&&At(v,ve)>5).map(ve=>{let on=Gt(v,ve.x,ve.z),Nn=(ve.z-v.z)*Y;return[ve,Math.min(on,4)*1.1+me(Nn*(O?.13:.09),-1.4,2.8)+Math.min(Lt(ve),6)*.22-At(v,ve)*.035,on]}).sort((ve,on)=>on[1]-ve[1])[0];if(ge&&(ye<2.3||ge[1]>5&&Math.random()<.35)&&ge[2]>1.3){Ct(v,ge[0],{baland:ge[2]<2&&At(v,ge[0])>18,aniq:.86+s*.12});return}}let we=(0-v.x)*(ee<26?.045:.012),ze=Y;for(let De of g)if(De.tm!=O){let ge=At(v,De);if(ge<6){let ve=(6-ge)/6;we+=(v.x-De.x)/ge*ve*1.15,ze+=(v.z-De.z)/ge*ve*.45}}Math.abs(v.x)>30&&(we-=Math.sign(v.x)*.8);let sn=Se(we,ze)||1,pn=P*(ye<3.5?.9:.84);v.wx=we/sn*pn,v.wz=ze/sn*pn;return}if(!q){if(y.pas==v){let ee=Ot(v,U,P);if(A(v,ee[0],ee[1],P*1.02,N),Se(ee[0]-v.x,ee[1]-v.z)>.3)return}let Pt=v.navb;if(Pt!=null&&Pt<2){let ee=Ot(v,U,P);A(v,ee[0],ee[1],P*(Pt?.9:1),N);return}}let et=(q||y.oxir||{}).tm==O,j=(w.z*Y+52.5)/105,[it,bt]=zh[v.i],Nt=it*.6+j*.5+(et?.05:-.055),Et=bt*(et?1:.8)+-Y*w.x/30*.24;et&&v.i>7&&(Nt+=.05+.035*Math.sin(ht*.6+v.i*2),j>.62&&(Nt=Math.max(Nt,.8+(v.i==9?.06:0)))),et&&v.i>4&&v.i<8&&j>.6&&(Nt+=.05);let ie=-Y*Et*30,Jt=Y*(me(Nt,.05,.95)*105-52.5);if(!et&&q){let Pt=v.navb??9;if(Pt==0&&!(O==0&&!tt.avto&&y.kim&&At(y.kim,q)<At(v,q)+3)){let we=me(At(v,q)*.12,0,.9);A(v,q.x+q.vx*we,q.z+q.vz*we-Y*.5,P*1.01,N),mt(v,N,O?.16+s*.32:.13);return}if(Pt==1){let we=-Y*tn,ze=-q.x,sn=we-q.z,pn=Se(ze,sn)||1;A(v,q.x+ze/pn*4.2,q.z+sn/pn*4.2,P,N);return}let ee=null,ye=13;for(let we of g)if(we.tm!=O&&!we.dz&&we!=q){let ze=Se(we.x-ie,we.z-Jt);ze<ye&&(ye=ze,ee=we)}ee&&(ie=ie*(1-.5)+ee.x*.93*.5,Jt=Jt*(1-.5)+(ee.z-Y*1.9)*.5)}let Ht=Se(ie-v.x,Jt-v.z);A(v,ie,Jt,Ht>11?P*.93:Ht>4.5?5:Ht>1.4?3.1:1.5,N)},mt=(v,U,N)=>{let O=y.ega;!O||O.tm==v.tm||v.kut>0||y.toxta>0||O.dz||(v.tk-=U,At(v,O)<1.45&&v.tk<=0&&(v.tk=Oe(.5,.85),Math.random()<N&&gt(v,O)))},gt=(v,U)=>{y.ega=null,y.pas=null,y.oxir=v,U.kut=.55;let N=Math.atan2(U.x-v.x,U.z-v.z)+Oe(-1,1);w.vx=Math.sin(N)*Oe(2.5,5),w.vz=Math.cos(N)*Oe(2.5,5),w.vy=.4,U.ch=0,v.imt=y.vaqt},re=()=>{let v=y.sut;if(!v||v.kor)return;v.kor=1;let U=v.p.tm,N=X(U),O=g[(1-U)*11],Y={...w},B=0,P=Y.z;for(;B<150;B++){P=Y.z;let bt=Y.x,Nt=Y.y;if(xt(Y,1/60),(P-N)*(Y.z-N)<=0){let Et=(N-P)/(Y.z-P||1);v.gx=bt+(Y.x-bt)*Et,v.gy=Nt+(Y.y-Nt)*Et,v.ti=B/60;break}}if(v.ti==null||Math.abs(v.gx)>ki+1.6||v.gy>xr+1)return;let q=U?.45-s*.3:s,et=Se(v.gx-O.x,Math.max(0,v.gy-1.15)*1.1),j=.8+(3+q*2.5)*Math.max(0,v.ti-.34+q*.12);v.ush=et<=j&&Math.random()<(U?.95-s*.2:.93)&&Math.abs(v.gx)<ki+.2&&v.gy<xr;let it=Math.max(0,v.ti-.52);setTimeout(()=>{if(y.sut!=v||!t.isConnected||y.holat!="oyin")return;let bt=v.ush?v.gx:O.x+me(v.gx-O.x,-2.4,2.4)*.8,Nt=bt-O.x,Et=Math.abs(Nt)>.75?Math.sign(Nt):0,ie=Et?Math.max(Math.abs(Nt)-1.56,.05):Math.abs(Nt);O.sak={t:0,ms:Math.max(.28,v.ti-it),yon:Et,ol:F(1-U)>0?1:-1,x0:O.x,z0:O.z,x:O.x+Math.sign(Nt)*ie,y:Math.min(v.gy,1.95),ush:v.ush}},it*1e3)},Vt=(v,U)=>{let N=v.sak;N.t+=U;let O=me(N.t/N.ms,0,1),Y=bd(me((O-.05)/.9,0,1)),B=1-(1-Y)**1.6,P=N.yon?Ye.sakra(N.yon*N.ol,Y):N.y>1.1?Ye.yuqori(Y):Ye.tayyor(0,0);v.m.yangila(0,U,0,{P,k:1});let q=0,et=0;if(N.yon){let it=me(N.y-.12,.12,1.95),bt=1.42-Math.max(0,it-.9)*.45;if(et=-N.yon*N.ol*bt*B,q=it*Math.sin(Math.min(1,Y)*Math.PI*.5)*B,O>=1){let Nt=me((N.t-N.ms)/.36,0,1);q+=(.13-q)*Nt*Nt}}let j=me((N.t-N.ms-1)/.7,0,1);j>0&&(et*=1-bd(j),q*=1-j),v.x=N.x0+(N.x-N.x0)*Y,v.m.g.position.set(v.x,q,v.z),v.m.g.rotation.set(0,N.ol>0?0:Math.PI,et),v.q=v.nq=N.ol>0?0:Math.PI,N.t>N.ms+1.75&&(v.sak=null)},Ft=v=>{ht+=v,y.toxta=Math.max(0,y.toxta-v);let U=y.holat=="oyin";U&&!y.toxta&&(y.vaqt+=v);let N=Rt(26);for(let B of[0,1]){let P=g.filter(q=>q.tm==B&&!q.dz&&q.kut<=0);if(y.ega){let q=y.ega;P.sort((et,j)=>At(et,q)+(et.z-q.z)*-F(B)*-.25-At(j,q)-(j.z-q.z)*-F(B)*-.25)}else{for(let q of P){let et=Ot(q,N,7.1);q.kv=et[2]+Se(et[0]-q.x,et[1]-q.z)*.02}P.sort((q,et)=>q.kv-et.kv)}g.forEach(q=>q.tm==B&&(q.navb=99)),P.forEach((q,et)=>q.navb=et)}if(U){if(y.ega&&y.ega.tm==0&&!y.ega.dz)y.kim=y.ega;else if(y.pas&&y.pas.tm==0)y.kim=y.pas;else if(!y.ega||y.ega.tm==1){y.al=(y.al||0)-v;let B=g.find(q=>q.tm==0&&q.navb==0),P=y.ega||w;B&&y.al<0&&y.kim!=B&&(y.kim.dz||y.kim.kut>0||At(y.kim,P)>At(B,P)+2.2)&&(y.kim=B,y.al=.5)}}let O=W();for(let B of g){if(B.kut=Math.max(0,B.kut-v),B.wx=B.wx||0,B.wz=B.wz||0,B.sak){Vt(B,v);continue}if(y.holat=="gol")B==y.qah||B.hol=="quv"?A(B,B.tx,B.tz,B==y.qah?6:6.6,v):B.wx=B.wz=0;else if(y.holat=="tik"||y.holat=="tugadi")B.wx*=.9,B.wz*=.9;else if(y.toxta>0&&y.ega!=B)B.wx=B.wz=0,B.nq=Math.atan2(w.x-B.x,w.z-B.z);else if(B==y.kim&&!B.dz&&!tt.avto){let Pt=y.ega==B,ee=y.pas==B&&!y.ega;if(B.erkin)B.wx=B.wz=0,O&&(B.nq=Math.atan2(O[0],O[1]));else if(O){let ye=(tt.tez?7.35:5.1)*(Pt?.9:1)*O[2];if(B.wx=O[0]/O[2]*ye,B.wz=O[1]/O[2]*ye,ee){let we=Ot(B,N,7.2),ze=we[0]-B.x,sn=we[1]-B.z,pn=Se(ze,sn)||1,De=.62;B.wx=B.wx*(1-De)+ze/pn*Math.min(7.2,pn*3)*De,B.wz=B.wz*(1-De)+sn/pn*Math.min(7.2,pn*3)*De}}else if(!y.ega&&(ee||B.navb==0)){let ye=Ot(B,N,7);A(B,ye[0],ye[1],7,v)}else if(!Pt&&y.ega&&y.ega.tm==1){let ye=y.ega,we=Se(ye.x,ye.z-tn)||1;A(B,ye.x-ye.x/we*2.2,ye.z+(tn-ye.z)/we*2.2,5.2,v)}else B.wx=B.wz=0;if(tt.press&&y.ega&&y.ega.tm==1){let ye=y.ega,we=me(At(B,ye)*.13,0,.8);A(B,ye.x+ye.vx*we,ye.z+ye.vz*we,7.3,v)}!Pt&&y.ega&&y.ega.tm==1&&mt(B,v,tt.press?.46-s*.14:.2)}else vt(B,N,v);B.sir>0&&(B.sir-=v,B.wx*=.965,B.wz*=.965);let P=B.kut>0?.35:1,q=B.sir>0?3:B.m.kl?7:13,et=B.wx*P-B.vx,j=B.wz*P-B.vz,it=Se(et,j),bt=q*v;it>bt&&(et*=bt/it,j*=bt/it),B.vx+=et,B.vz+=j,B.tep&&(B.vx*=1-v*1.6,B.vz*=1-v*1.6),B.x+=B.vx*v,B.z+=B.vz*v;let Nt=Se(B.vx,B.vz);Nt>.55&&!B.tep?B.nq=Math.atan2(B.vx,B.vz):Nt<=.55&&!B.tep&&!B.erkin&&y.ega!=B&&y.holat!="gol"&&(B.nq=Math.atan2(w.x-B.x,w.z-B.z));let Et=B.nq-B.q;for(;Et>Math.PI;)Et-=2*Math.PI;for(;Et<-Math.PI;)Et+=2*Math.PI;let ie=me(Et,-1,1)*Math.min(1,v*(B.tep?15:9.5))*(Math.abs(Et)>1?Math.abs(Et):1);B.q+=ie;let Jt=-ie/Math.max(v,.001)*Nt*.0065;B.m.eg+=(me(Jt,-.24,.24)-B.m.eg)*Math.min(1,v*7);let Ht=null;if(B.sir>0?Ht={P:q_(),k:me(B.sir/.18,0,1)*me((B.sm-B.sir)/.12,0,1)}:B.hol=="quv"?Ht={P:X_(ht+B.i),k:.9,B:Y_}:B.hol=="haf"?Ht={P:Z_(),k:.85,B:["spine","chest","head"]}:B.dz&&Nt<1.2&&Math.abs(w.z-X(1-B.tm))<34&&y.ega!=B&&(Ht={P:Ye.tayyor(Math.sin(ht*3+B.tm),ht),k:.85}),B.m.qar_=(()=>{let Pt=Math.atan2(w.x-B.x,w.z-B.z)-B.q;for(;Pt>Math.PI;)Pt-=2*Math.PI;for(;Pt<-Math.PI;)Pt+=2*Math.PI;return B.bq=(B.bq||0)+(me(Pt,-.8,.8)*.7-(B.bq||0))*Math.min(1,v*5),B.bq})(),B.m.g.position.set(B.x,0,B.z),B.m.g.rotation.set(0,B.q,0),B.m.yangila(Nt,v,0,Ht),B.tep&&(B.tep.t-=v,B.tep.t<=0)){let Pt=B.tep.o;B.tep=null,y.ega==B&&(w.vx=Pt.vx,w.vy=Pt.vy,w.vz=Pt.vz,w.sp=Pt.sp,w.y=Math.max(w.y,.14),y.ega=null,y.oxir=B,B.kech=ht,B.erkin=null,y.pas=Pt.r||null,Pt.sut?(y.sut={p:B},re(),a("sut",{p:B})):a("pas",{p:B}),Pt.r&&Pt.r.tm==0&&(y.kim=Pt.r))}}for(let B=0;B<22;B++)for(let P=B+1;P<22;P++){let q=g[B],et=g[P];if(q.sak||et.sak)continue;let j=et.x-q.x,it=et.z-q.z,bt=Se(j,it);if(bt<.62&&bt>.001){let Nt=(.62-bt)/2/bt;q.x-=j*Nt,q.z-=it*Nt,et.x+=j*Nt,et.z+=it*Nt}}let Y=y.ega;if(Y){let B=Se(Y.vx,Y.vz),P=Math.sin(Y.m.faza*Math.PI*4)*.5+.5,q=Y.dz?.38:.46+B*(.045+.055*P),et=Y.x+Math.sin(Y.q)*q+Math.cos(Y.q)*-.12,j=Y.z+Math.cos(Y.q)*q+Math.sin(Y.q)*.12,it=Math.min(1,v*(Y.dz?20:14));w.x+=(et-w.x)*it,w.z+=(j-w.z)*it,w.y+=((Y.dz&&!Y.tep&&!Y.erkin?1.02:.13)-w.y)*Math.min(1,v*12),U&&!Y.dz&&!Y.erkin&&(Math.abs(Y.x)>gr+.4||Math.abs(Y.z)>tn+.2)&&D()}else{for(let P=0;P<2;P++){let q=w.z,et=w.x,j=w.y;xt(w,v/2);for(let it of[-1,1]){let bt=it*tn;if((q-bt)*(w.z-bt)<=0&&q!=w.z&&Math.abs(q)<=tn){let Nt=(bt-q)/(w.z-q),Et=et+(w.x-et)*Nt,ie=j+(w.y-j)*Nt,Jt=Math.abs(Et);U&&(Math.abs(Jt-ki)<.16&&ie<xr+.1||Jt<ki+.1&&Math.abs(ie-xr)<.16)?(w.z=bt-it*.15,w.vz*=-.45,w.vx=w.vx*.5+Oe(-2,2),a("ustun",{}),ot=.4,I(Et,Math.max(.2,ie),bt,46,1),y.sut=null):Jt<ki&&ie<xr&&U&&!(y.sut&&y.sut.ush)?(w.vz*=.3,Ut(it>0?1:0)):Jt<ki&&ie<xr&&y.sut&&y.sut.ush&&(w.z=bt-it*.25)}Math.abs(w.z)>tn&&Math.abs(w.x)<ki+.3&&y.holat!="oyin"&&(Math.abs(w.z)>tn+1.6&&(w.z=it*Math.sign(w.z)*it*(tn+1.6),w.vz*=-.05,w.vx*=.3),Math.abs(w.x)>ki-.15&&(w.x=Math.sign(w.x)*(ki-.15),w.vx*=-.1))}}if(U){let P=y.sut;if(P&&P.ush&&Math.abs(w.z-X(P.p.tm))<1.25){let it=g[(1-P.p.tm)*11];y.sut=null,a("ushladi",{p:it}),_.value=Math.max(_.value,.5),Math.random()<.62||Se(w.vx,w.vz)<15?(se(it),it.ush=-1.4):(w.vx=Math.sign(P.gx||1)*Oe(4,8),w.vz=-F(P.p.tm)*Oe(2,6),w.vy=Oe(1,3),y.oxir=it)}let q=Se(w.vx,w.vz),et=null,j=9;for(let it of g){if(it.kut>0||it==y.oxir&&ht-(it.kech||0)<.4||it.sak)continue;let bt=it.dz&&Math.abs(it.z)>36?1.25:it.sir>0?1.35:.82,Nt=Se(w.x-it.x,w.z-it.z);if(Nt<bt&&w.y<(it.dz?2.2:1.25)&&Nt<j){if(y.sut&&!it.dz){if(it.tm==y.sut.p.tm||it.bl==y.sut||(it.bl=y.sut,Math.random()<.45))continue;w.vx=w.vx*-.2+Oe(-3,3),w.vz*=-.25,w.vy=Oe(1,4),y.sut=null,y.oxir=it,a("blok",{});continue}if(it!=y.pas&&q>13&&it.sin!=y.pas&&(it.sin=y.pas,Math.random()>.42+(it.tm?s*.25:.1))){it.kut=.12;continue}j=Nt,et=it}}if(et){let it=y.oxir;se(et),a(it&&it.tm!=et.tm?"kesildi":"qabul",{p:et})}y.holat=="oyin"&&!y.ega&&(Math.abs(w.x)>gr+.15||Math.abs(w.z)>tn+.15)&&D()}}U&&y.vaqt>=o&&!y.sut&&(y.holat="tugadi",a("tugadi",{a:y.a,b:y.b}))},D=()=>{let v=y.ega?1-y.ega.tm:y.oxir?1-y.oxir.tm:0;if(y.sut=null,Math.abs(w.z)>tn){let U=Math.sign(w.z),N=U==X(0)/tn?1:0;v==N?wt(N,Oe(-3,3),U*(tn-5.5),"darvoza"):wt(v,Math.sign(w.x||1)*(gr-.4),U*(tn-.4),"burchak")}else wt(v,Math.sign(w.x)*(gr-.2),me(w.z,-tn+2,tn-2),"yon")},T=new K;u.add(v=>{if(ft){ft.i+=v*30*ft.v;let q=Math.min(It.length-1.001,ft.i),et=It[Math.floor(q)],j=It[Math.floor(q)+1],it=q%1;if(et&&j){g.forEach((Jt,Ht)=>{let Pt=Ht*ut,ee=Jt.m,ye=ee.x||(ee.x=new Float32Array(Zt)),we=et.subarray(Pt,Pt+Zt),ze=j.subarray(Pt,Pt+Zt);Ta.ar(we,ze,it,ye),ee.qoy(ye),ee.g.position.set(et[Pt+Zt]+(j[Pt+Zt]-et[Pt+Zt])*it,et[Pt+Zt+1]+(j[Pt+Zt+1]-et[Pt+Zt+1])*it,et[Pt+Zt+2]+(j[Pt+Zt+2]-et[Pt+Zt+2])*it),ee.g.quaternion.set(et[Pt+Zt+3],et[Pt+Zt+4],et[Pt+Zt+5],et[Pt+Zt+6])});let bt=22*ut;d.position.set(et[bt]+(j[bt]-et[bt])*it,et[bt+1]+(j[bt+1]-et[bt+1])*it,et[bt+2]+(j[bt+2]-et[bt+2])*it),d.rotation.x-=v*8*ft.v;let Nt=ft.g,Et=d.position.x,ie=d.position.z;if($.p.set(ft.x,2.4,Nt+Math.sign(-Nt)*-1*-0+(Nt<0?1:-1)*ft.o),ft.b||(ft.b=1,y.kes=1),$.q.set(Et*.8,1+d.position.y*.35,ie),$.f=34,$.k=6,M.set(Et,0,ie),q>=It.length-1.01||ft.stop){let Jt=ft.f;ft=null,y.kes=1,Jt()}}Z.visible=J.visible=lt.visible=!1;return}let U=v>.025?2:1;for(let q=0;q<U;q++)Ft(v/U);((zt=(zt+1)%2)==0||v>.025)&&_t();let N=w.x-d.position.x,O=w.z-d.position.z,Y=Se(N,O);Y>5e-4&&Y<3&&(T.set(O,0,-N).normalize(),d.rotateOnWorldAxis(T,Y/.13)),d.position.set(w.x,w.y,w.z);let B=y.kim;Z.visible=J.visible=!!B&&y.holat!="gol"&&y.holat!="tugadi",B&&(Z.position.set(B.x,2.28+Math.sin(ht*4)*.06,B.z),Z.rotation.y=ht*2,J.position.x=B.x,J.position.z=B.z);let P=y.pas;if(lt.visible=!!P&&P.tm==0,P&&(lt.position.x=P.x,lt.position.z=P.z),y.holat=="gol"?y.gt=(y.gt||0)+v:(y.gt>1&&(y.kes=1),y.gt=0),y.holat=="gol"&&y.qah&&y.gt>1){let q=y.qah,[et,j]=y.qy;$.p.set(q.x+et*6.4-j*2.6,1.75,q.z+j*6.4+et*2.6),$.q.set(q.x,1.15,q.z),$.f=30,$.k=5,y.yq||(y.yq=1,y.kes=1),M.set(q.x,0,q.z)}else{y.yq=0;let q=y.ega?y.ega:w,et=me(w.z+(y.ega?y.ega.vz*.55:w.vz*.18),-45,45),j=w.x;$.p.set(39+j*.42,17.5+me(j*.05,-1,1.4),et),$.q.set(j*.62-3.2,0,et),$.f=22.5-3.6*me((Math.abs(et)-26)/16,0,1)-(y.sut?1.6:0),$.k=3,M.set(j*.6,0,et)}},0);let Q=0,Tt=0;u.add(v=>{if(!ft){if(S){let U=Se(w.vx,w.vz);w.y<.2&&U>5&&b(w.x,w.z,U>14?4:2,me(U/16,.5,1.4),w.vx,w.vz);for(let N of g)Se(N.vx,N.vz)>4.2&&Math.abs(N.x-M.x)<24&&Math.abs(N.z-M.z)<24&&Math.random()<v*7&&b(N.x,N.z,3,.7,N.vx,N.vz)}if(y.holat=="gol"&&y.gt<2.6){Tt+=v;let U=Math.sign(m.z||w.z||1)*(tn+3.4);for(;Tt>.016;){Tt-=.016;for(let N of[-9,-5.4,5.4,9])I(N,.1,U,Math.random()<.6?2:1,1,1)}}}}),u.add(v=>{let U=y.kes?1:1-Math.exp(-v*$.k);y.kes=0,G.p.lerp($.p,U),G.q.lerp($.q,U),G.f+=($.f-G.f)*U,Q+=v;let N=Math.sin(Q*.7)*.5+Math.sin(Q*1.63+1)*.3+Math.sin(Q*3.1+2)*.12,O=Math.sin(Q*.53+3)*.6+Math.sin(Q*1.27)*.3;ot=Math.max(0,ot-v*1.8),f.position.set(G.p.x+Oe(-1,1)*ot*.09,G.p.y+Oe(-1,1)*ot*.09+nt[1]*.3,G.p.z+nt[0]*.3);{let Y=G.f/22.5;f.lookAt(G.q.x+N*.05*Y,G.q.y+N*.11*Y,G.q.z+O*.17*Y)}f.rotateZ(O*.0016),Math.abs(f.fov-G.f)>.03&&(f.fov=G.f,f.updateProjectionMatrix())});let yt=v=>{let U=y.ega,N=W(),O=N?Math.atan2(N[0],N[1]):U.q,Y=null,B=-99;for(let P of g){if(P.tm||P==U||P.dz&&!N)continue;let q=At(U,P);if(q<2.5||q>(v?52:34))continue;let et=Math.atan2(P.x-U.x,P.z-U.z)-O;for(;et>Math.PI;)et-=2*Math.PI;for(;et<-Math.PI;)et+=2*Math.PI;if(et=Math.abs(et),et>(N?.95:1.7))continue;let j=-et*(v?5.5:6.5)-(v?Math.abs(q-24)*.05:Math.abs(q-11)*.06)+Math.min(3,Gt(U,P.x,P.z))*(v?.2:.75)+(v?-P.z*.03:0);j>B&&(B=j,Y=P)}return Y||g.filter(P=>!P.tm&&P!=U&&!P.dz).sort((P,q)=>At(U,P)-At(U,q))[0]};return{S:y,P:g,B:w,kir:tt,boshla:le,til:(v,U)=>{nt=[v,U]},yop:l.o.yop,pas(){let v=y.ega;if(y.holat!="oyin"||!v||v.tm||v.dz||v.tep)return!1;let U=yt(!1);return U&&Ct(v,U,{baland:v.erkin=="burchak",aniq:.985}),!0},uzun(){let v=y.ega;if(y.holat!="oyin"||!v||v.tm||v.dz||v.tep)return!1;let U=yt(!0);return U&&Ct(v,U,{baland:!0,aniq:.95}),!0},sut(v){let U=y.ega;if(y.holat!="oyin"||!U||U.tm||U.dz||U.tep||U.erkin)return!1;let N=W(),O=g[11],Y=N&&Math.abs(N[0])>.3?me(N[0]*1.15,-1,1)*.92:(O.x>0?-1:1)*Oe(.6,.9);return Bt(U,v,Y,me(1.7-Lt(U),0,1)*.45),!0},ol(){let v=y.kim,U=y.ega;if(y.holat!="oyin"||!v||v.dz||v.sir>0||U&&U.tm==0)return!1;v.sm=v.sir=.85;let N=U?Math.atan2(U.x+U.vx*.2-v.x,U.z+U.vz*.2-v.z):Math.atan2(w.x-v.x,w.z-v.z),O=Math.max(6.5,Se(v.vx,v.vz)+1.5);v.vx=Math.sin(N)*O,v.vz=Math.cos(N)*O,v.wx=v.vx,v.wz=v.vz,v.nq=v.q=N;let Y=y.ega,B=P=>{if(v.sir<=.1||y.ega!=Y||!Y){u.delete(B),v.sir<=.1&&y.ega==Y&&(v.kut=.7);return}(At(v,Y)<1.5||Se(w.x-v.x,w.z-v.z)<1.15)&&(u.delete(B),Math.random()<.8-s*.2?(gt(v,Y),a("oldi",{p:v})):v.kut=.6)};return u.add(B),!0},almash(){let v=y.ega||w,U=g.filter(N=>!N.tm&&!N.dz&&N!=y.kim).sort((N,O)=>At(N,v)-At(O,v));y.kim=U[0],y.al=1.6},davomEt(v){for(let U of g)U.hol="",U.gx=0;It.length=0,le(v)},takror(){return new Promise(v=>{if(It.length<30)return v();let U=X(y.qah.tm);ft={i:Math.max(0,It.length-108),v:.62,g:U,x:(Math.random()<.5?-1:1)*Oe(5.5,8),o:Oe(6,9),f:v},a("takror",{})})},takrorStop(){ft&&(ft.stop=1)},muz(){y.holat="tugadi"}}}var kh=null,J_=i=>kh||(kh=fetch(i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).catch(t=>{throw kh=null,t})),_r=(i=1)=>(Math.random()-.5)*2*i,Kl=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),an=(i,t,e)=>(e=Kl((e-i)/(t-i)),e*e*(3-2*e));async function Gh(i,t,e,{soqol:n=1,rang:s=null,qosq:r=1,faqat:a=0}={}){let o=await J_(t),l=new DataView(o).getUint32(0,!0),c=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,l))),h=4+l,f=c.koz[0][1],u=c.koz[0][2],{s:m}=i,_=[],M=(ut,_t=0)=>{let ft=c.qism[ut],W=new Int16Array(o.slice(h+ft.p,h+ft.p+ft.n*6)),A=new Float32Array(W.length),ht=new Uint16Array(o.slice(h+ft.u,h+ft.u+ft.n*4)),vt=new Float32Array(ht.length),mt=new Te;for(let Ft=0;Ft<W.length;Ft++)A[Ft]=W[Ft]/16e3;for(let Ft=0;Ft<ht.length;Ft++)vt[Ft]=ht[Ft]/65535;if(mt.setAttribute("position",new de(A,3)),mt.setAttribute("uv",new de(vt,2)),mt.setIndex(new de(new Uint16Array(o.slice(h+ft.x,h+ft.x+ft.i*2)),1)),(Ft=>{Ft.computeVertexNormals();let D=Ft.attributes.normal.array,T=new Map;for(let Q=0;Q<A.length;Q+=3){let Tt=((A[Q]*2e4|0)+4e4)*1e10+(A[Q+1]*2e4|0)*1e5+(A[Q+2]*2e4|0)+5e4;(T.get(Tt)||T.set(Tt,[]).get(Tt)).push(Q)}for(let Q of T.values())if(Q.length>1){let Tt=[0,0,0];for(let v of Q)for(let U=0;U<3;U++)Tt[U]+=D[v+U];let yt=Math.hypot(...Tt)||1;for(let v of Q)for(let U=0;U<3;U++)D[v+U]=Tt[U]/yt}})(mt),_t){let Ft=mt.attributes.normal.array;for(let D=0;D<A.length;D++)A[D]+=Ft[D]*_t}let re=Object.keys(ft.m);re.length&&(mt.morphTargetsRelative=!0,mt.morphAttributes.position=re.map(Ft=>{let[D,T,Q]=ft.m[Ft],Tt=new Uint16Array(o.slice(h+T,h+T+D*2)),yt=new Int16Array(o.slice(h+Q,h+Q+D*6)),v=new Float32Array(A.length);for(let N=0;N<D;N++)for(let O=0;O<3;O++)v[Tt[N]*3+O]=yt[N*3+O]/16e4;let U=new de(v,3);return U.name=Ft,U}),mt.morphAttributes.normal=mt.morphAttributes.position.map(Ft=>{let D=new Te,T=A.slice();for(let U=0;U<T.length;U++)T[U]+=Ft.array[U];D.setAttribute("position",new de(T,3)),D.setIndex(mt.index);let Q=A.slice();D.computeVertexNormals();let Tt=D.attributes.normal.array,yt=mt.attributes.normal.array,v=new Float32Array(Tt.length);for(let U=0;U<Tt.length;U+=3)if(!(Math.abs(Ft.array[U])+Math.abs(Ft.array[U+1])+Math.abs(Ft.array[U+2])<1e-6))for(let N=0;N<3;N++)v[U+N]=Tt[U+N]-yt[U+N];return new de(v,3)}));let Vt=new Uint8Array(o.slice(h+ft.b,h+ft.b+ft.n));return mt.setAttribute("bw",new de(Vt,1,!0)),mt},d={bM:{value:new pe}},p=ut=>(ut.onBeforeCompile=_t=>{_t.uniforms.bM=d.bM,_t.vertexShader=_t.vertexShader.replace("#include <common>",`#include <common>
attribute float bw;uniform mat4 bM;`).replace("#include <project_vertex>",`vec4 qb=bM*vec4(transformed,1.);transformed=mix(transformed,qb.xyz,bw);
#include <project_vertex>`).replace("#include <defaultnormal_vertex>",`objectNormal=normalize(mix(objectNormal,mat3(bM)*objectNormal,bw));
#include <defaultnormal_vertex>`)},ut),b=(ut,_t)=>{let ft=new ae(ut,p(_t));return ft.frustumCulled=!1,m.add(ft),ft.morphTargetDictionary&&_.push(ft),ft},I=M("teri");{let ut=I.attributes.position.array,_t=I.attributes.uv.array;for(let ft=0,W=0;ft<ut.length;ft+=3,W+=2)_t[W]=.5+Math.atan2(ut[ft],ut[ft+2]-c.bosh[2]+.012)/(2*Math.PI),_t[W+1]=Kl((ut[ft+1]-f+.24)/.42,.001,.999)}let S=I.attributes.position.array,L=I.attributes.uv.array,E=I.index.array,g=2048,R=document.createElement("canvas"),w=document.createElement("canvas");R.width=R.height=w.width=w.height=g;let y=R.getContext("2d"),F=w.getContext("2d");y.fillStyle="#cf987a",y.fillRect(0,0,g,g),F.fillStyle="#808080",F.fillRect(0,0,g,g);let X=[],G=0;for(let ut=0;ut<E.length;ut+=3){let _t=E[ut]*3,ft=E[ut+1]*3,W=E[ut+2]*3,A=(S[_t+1]+S[ft+1]+S[W+1])/3-f,ht=(S[_t+2]+S[ft+2]+S[W+2])/3-u,vt=S[ft]-S[_t],mt=S[ft+1]-S[_t+1],gt=S[ft+2]-S[_t+2],re=S[W]-S[_t],Vt=S[W+1]-S[_t+1],Ft=S[W+2]-S[_t+2],D=Math.hypot(mt*Ft-gt*Vt,gt*re-vt*Ft,vt*Vt-mt*re),T=A>-.16&&ht>-.13;G+=D*(T?1:.12),X.push([_t,ft,W,G])}let $=ut=>{let _t=Math.random()*G,ft=0,W=X.length-1;for(;ft<W;){let Q=ft+W>>1;X[Q][3]<_t?ft=Q+1:W=Q}let[A,ht,vt]=X[ft],mt=Math.random(),gt=Math.random();mt+gt>1&&(mt=1-mt,gt=1-gt);let re=1-mt-gt,Vt=A/3*2,Ft=ht/3*2,D=vt/3*2,T=[0,1,2].map(Q=>S[A+Q]*re+S[ht+Q]*mt+S[vt+Q]*gt);ut(T[0],T[1]-f,T[2]-u,(L[Vt]*re+L[Ft]*mt+L[D]*gt)*g,(1-(L[Vt+1]*re+L[Ft+1]*mt+L[D+1]*gt))*g,[A,ht,vt])},nt=(ut,_t,ft)=>{let W=Math.abs(ut),A=-.0742+8e-4*Math.cos(W*90),ht=.0082*(1-an(.012,.0265,W))+8e-4*Math.sin(W*330),vt=.0108*(1-an(.008,.0255,W));return ft>-.02&&W<.0265&&_t<A+ht&&_t>A-vt},ot=(ut,_t,ft)=>{let W=Math.abs(ut),A=-.05-.03*an(.062,.022,W)*an(0,.03,ft+.03);return an(A,A-.02,_t)*an(-.15,-.118,_t)+.55*Math.exp(-((W/.026)**4))*an(-.05,-.056,_t)*an(-.066,-.062,_t)},tt=(ut,_t,ft)=>{let W=Kl((ft+u-c.bosh[2])/(u-c.bosh[2]));return _t-(-.06+W*.126)},Z=(ut,_t,ft,W,A)=>{let ht=y.createRadialGradient(ut,_t,0,ut,_t,ft);ht.addColorStop(0,W),ht.addColorStop(1,W.replace(/[\d.]+\)$/,"0)")),y.globalAlpha=A,y.fillStyle=ht,y.fillRect(ut-ft,_t-ft,2*ft,2*ft),y.globalAlpha=1};for(let ut=0;ut<16e3;ut++)$((_t,ft,W,A,ht)=>{let vt=Math.abs(_t),mt=22+Math.random()*46,gt=Math.random();Z(A,ht,mt,gt<.4?"rgba(168,104,80,1)":gt<.7?"rgba(222,168,138,1)":"rgba(190,120,92,1)",.13);let re=Math.exp(-(((vt-.042)/.02)**2+((ft+.036)/.022)**2)),Vt=Math.exp(-((vt/.016)**2+((ft+.036)/.014)**2))*(W>-0?1:0),Ft=Math.exp(-(((vt-.031)/.017)**2+((ft+.012)/.008)**2));re>Math.random()*1.4&&Z(A,ht,44,"rgba(198,92,72,1)",.1),Vt>Math.random()*1.4&&Z(A,ht,34,"rgba(198,96,76,1)",.1),Ft>Math.random()*1.3&&Z(A,ht,26,"rgba(128,78,72,1)",.1),(W>-.085&&!nt(_t,ft,W)?ot(_t,ft,W)*Math.min(1.3,n):0)>Math.random()&&Z(A,ht,34,"rgba(112,84,74,1)",.085)});for(let ut=0;ut<26e4;ut++)$((_t,ft,W,A,ht)=>{if(ft<-.058&&nt(_t,ft,W)){if(Z(A,ht,9,Math.random()<.5?"rgba(170,82,74,1)":"rgba(188,100,88,1)",.17),Math.random()<.5)return;F.strokeStyle=Math.random()<.5?"#5a5a5a55":"#a8a8a855",F.lineWidth=1.2,F.beginPath(),F.moveTo(A,ht-4),F.lineTo(A+_r(1),ht+4),F.stroke()}else{let vt=Math.hypot(Math.abs(_t)-c.koz[0][0],ft,W);{let mt=tt(_t,ft,W);mt>-.007&&mt<.03&&Math.random()<an(-.007,.008,mt)&&(y.strokeStyle="rgba(26,17,12,.55)",y.lineWidth=1.6,y.beginPath(),y.moveTo(A,ht),y.lineTo(A+_t*30+_r(3),ht-10-Math.random()*8),y.stroke())}if(vt<.0136&&W>0&&ft<.0052){Z(A,ht,6,"rgba(40,20,16,1)",.22);return}}if(W>-.085&&!nt(_t,ft,W)&&Math.random()<Math.min(1,.42*ot(_t,ft,W)*n))y.fillStyle=`rgba(${n>1.5?"30,20,16":"50,36,30"},${n>1.5?.5:.27})`,y.fillRect(A,ht,1.6,3);else if(ft>-.16&&Math.random()<.35){let vt=Math.random();F.fillStyle=vt<.6?"rgba(70,70,70,.35)":"rgba(170,170,170,.25)",F.beginPath(),F.arc(A,ht,1.2+Math.random()*2,0,7),F.fill(),vt<3e-4&&Z(A,ht,4,"rgba(96,54,40,1)",.4)}});for(let ut=0;ut<11e4;ut++)$((_t,ft,W,A,ht,[vt,mt,gt])=>{let re=Math.abs(_t);if(W<-.05||re<.0105||re>.055)return;let Vt=(re-.0105)/.0445,Ft=.0165+.0068*Math.sin(Math.min(1,Vt*1.35)*Math.PI*.62)-.007*an(.62,1,Vt),D=.0046*(1-.72*an(.35,1,Vt))*(.65+.35*an(0,.12,Vt));if(Math.abs(ft-Ft)>D)return;let T=vt/3*2,Q=mt/3*2,Tt=gt/3*2,yt=S[mt]-S[vt],v=S[mt+1]-S[vt+1],U=S[gt]-S[vt],N=S[gt+1]-S[vt+1],O=yt*N-v*U;if(Math.abs(O)<1e-9)return;let Y=.0062,B=Math.sign(_t)*Y*(.35+.65*an(0,.4,Vt)),P=Y*(1-1.25*an(0,.55,Vt)),q=(B*N-P*U)/O,et=(yt*P-v*B)/O,j=((L[Q]-L[T])*q+(L[Tt]-L[T])*et)*g,it=-((L[Q+1]-L[T+1])*q+(L[Tt+1]-L[T+1])*et)*g;Math.hypot(j,it)>130||(y.strokeStyle=`rgba(${24+Math.random()*16|0},${15+Math.random()*9|0},10,.5)`,y.lineWidth=1.7,y.beginPath(),y.moveTo(A,ht),y.quadraticCurveTo(A+j*.5+_r(1),ht+it*.5+_r(1),A+j,ht+it),y.stroke())});if(s&&(y.globalCompositeOperation="multiply",y.fillStyle=s,y.fillRect(0,0,g,g),y.globalCompositeOperation="source-over"),a)return R;let J=(ut,_t)=>{let ft=new Pn(ut);return _t&&(ft.colorSpace=qe),ft.anisotropy=8,ft},lt=new un({map:J(R,1),bumpMap:J(w),bumpScale:.55,roughness:.5,sheen:.5,sheenRoughness:.55,sheenColor:new $t("#c4502e"),specularIntensity:.55});b(I,lt);let xt=await new Ui().loadAsync(e);xt.colorSpace=qe;let Rt=M("koz"),Ot=Rt.attributes.position.array;{let ut=Rt.attributes.uv.array;for(let _t=0,ft=0;_t<Ot.length;_t+=3,ft+=2){let W=c.koz.find(Ft=>Math.sign(Ft[0])==Math.sign(Ot[_t])),A=Ot[_t]-W[0],ht=Ot[_t+1]-W[1],vt=Ot[_t+2]-W[2],mt=Math.hypot(A,ht,vt),gt=Math.acos(Kl(vt/mt,-1,1))/Math.PI*2,re=Math.atan2(ht,A),Vt=Math.min(.27,gt*.375);ut[ft]=.703+Math.cos(re)*Vt,ut[ft+1]=1-(.298-Math.sin(re)*Vt)}}let pt=[-1,1].map(ut=>{let _t=new Te().copy(Rt),ft=[];for(let mt=0;mt<Rt.index.count;mt+=3){let gt=Rt.index.array[mt];Math.sign(Ot[gt*3])==ut&&ft.push(...Rt.index.array.slice(mt,mt+3))}_t.setIndex(ft);let W=c.koz.find(mt=>Math.sign(mt[0])==ut);_t.translate(-W[0],-W[1],-W[2]);let A=new ae(_t,new un({map:xt,roughness:.28,clearcoat:.5})),ht=new Je;ht.position.set(...W),ht.add(A);let vt=new ae(new je(.0124,20,16),new un({color:"#fff",transparent:!0,opacity:.12,roughness:.02,clearcoat:1,envMapIntensity:2.4}));return ht.add(vt),ht}),At=new Je;At.matrixAutoUpdate=!1,At.add(...pt),m.add(At);let Lt=new un({color:"#efe6da",roughness:.22,clearcoat:.6});b(M("tishU"),Lt),b(M("tishL"),Lt.clone());let Gt=M("til");Gt.translate(0,-.007,-.024),b(Gt,new un({color:"#a8504a",roughness:.4})),b(M("kiprik"),new Re({color:"#120b08",roughness:.8,side:Le,transparent:!0,opacity:0,alphaMap:(()=>{let ut=document.createElement("canvas");ut.width=512,ut.height=64;let _t=ut.getContext("2d");_t.fillStyle="#000",_t.fillRect(0,0,512,64),_t.strokeStyle="#fff",_t.lineWidth=2;for(let W=0;W<150;W++){let A=Math.random()*512;_t.beginPath(),_t.moveTo(A,0),_t.lineTo(A+_r(6),64),_t.stroke()}let ft=new Pn(ut);return ft.wrapS=ft.wrapT=gn,ft})()}));let Ct=document.createElement("canvas");Ct.width=Ct.height=512;{let ut=Ct.getContext("2d");ut.fillStyle="#000",ut.fillRect(0,0,512,512);for(let _t=0;_t<9e3;_t++){let ft=90+Math.random()*165|0;ut.strokeStyle=`rgba(${ft},${ft},${ft},.9)`,ut.lineWidth=1.1;let W=Math.random()*512,A=Math.random()*512;ut.beginPath(),ut.moveTo(W,A),ut.lineTo(W+_r(5),A+7+Math.random()*9),ut.stroke()}}let Bt=new Pn(Ct);Bt.wrapS=Bt.wrapT=gn,Bt.repeat.set(5,5),Bt.anisotropy=8;let se=M("soch"),kt=(()=>{let ut=se.attributes.position.array,_t=se.index.array,ft=new Map,W=ht=>ut[ht*3].toFixed(4)+ut[ht*3+1].toFixed(4)+ut[ht*3+2].toFixed(4);for(let ht=0;ht<_t.length;ht+=3)for(let vt=0;vt<3;vt++){let mt=_t[ht+vt],gt=_t[ht+(vt+1)%3],re=[W(mt),W(gt)].sort().join("|");ft.set(re,[(ft.get(re)||[0])[0]+1,mt,gt])}let A=[...ft.values()].filter(ht=>ht[0]==1).flatMap(ht=>[ht[1],ht[2]]);return Array.from({length:ut.length/3},(ht,vt)=>{let mt=1;for(let gt of A)mt=Math.min(mt,Math.hypot(ut[vt*3]-ut[gt*3],ut[vt*3+1]-ut[gt*3+1],ut[vt*3+2]-ut[gt*3+2]));return mt})})(),Qt=(ut,_t)=>{let ft=ut.attributes.position.array,W=se.attributes.normal.array;for(let ht=0;ht<ft.length;ht+=3){let vt=ft[ht+1]-f,mt=ft[ht+2]-u,gt=an(0,.085,vt),re=_t*(.28+.95*gt),Vt=an(0,.012,kt[ht/3]);re*=.25+.75*Vt,ft[ht]+=W[ht]*re,ft[ht+1]+=W[ht+1]*re+_t*.12*gt,ft[ht+2]+=W[ht+2]*re+_t*.35*gt*an(-.07,0,mt)}ut.computeVertexNormals();let A=new Float32Array(ft.length/3*4);for(let ht=0;ht<A.length;ht+=4)A[ht]=A[ht+1]=A[ht+2]=1,A[ht+3]=.05+.95*an(0,.013,kt[ht/4]);return ut.setAttribute("color",new de(A,4)),ut},le=22;for(let ut=0;ut<le;ut++){let _t=ut/(le-1),ft=Qt(M("soch"),6e-4+_t*.0125);b(ft,new un({color:new $t("#1d120c").multiplyScalar(.5+_t*.75),roughness:.62,vertexColors:!0,alphaMap:Bt,alphaTest:.07+_t*.66,side:Le}))}let wt=M("koylak");{let ut=wt.attributes.position.array,_t=wt.attributes.normal.array;for(let W=0;W<ut.length;W+=3){let A=.0075+.0035*Math.sin(ut[W]*60+ut[W+1]*40);ut[W]+=_t[W]*A,ut[W+1]+=_t[W+1]*A,ut[W+2]+=_t[W+2]*A}let ft=(W,A)=>c.boyin[1]-.012-.022*an(.02,.1,A)+.012*an(.02,-.06,A);for(let W=0;W<ut.length;W+=3){let A=ft(ut[W],ut[W+2]);ut[W+1]>A&&Math.abs(ut[W])<.112&&(ut[W+1]=A+(ut[W+1]-A)*.06)}wt.computeVertexNormals(),wt.attributes.bw.array.fill(0)}let Ut=document.createElement("canvas");Ut.width=Ut.height=128;{let ut=Ut.getContext("2d");ut.fillStyle="#808080",ut.fillRect(0,0,128,128);for(let _t=0;_t<128;_t+=4)for(let ft=_t/4%2*3;ft<128;ft+=6)ut.fillStyle="#5a5a5a",ut.fillRect(ft,_t,3,3)}let It=new Pn(Ut);It.wrapS=It.wrapT=gn,It.repeat.set(26,26),b(wt,new Re({color:"#1f3b4d",roughness:.92,bumpMap:It,bumpScale:1.2,side:Le}));let Yt=new pe,zt=new In,Zt=new K(...c.boyin).lerp(new K(...c.bosh),.55);return{h:c,ko:pt,burish(ut,_t,ft){zt.set(ut,_t,ft,"YXZ"),d.bM.value.makeTranslation(Zt.x,Zt.y,Zt.z).multiply(Yt.makeRotationFromEuler(zt)).multiply(Yt.clone().makeTranslation(-Zt.x,-Zt.y,-Zt.z)),At.matrix.copy(d.bM.value),At.matrixWorldNeedsUpdate=!0},mor(ut){for(let _t of _)for(let ft in ut){let W=_t.morphTargetDictionary[ft];W!=null&&(_t.morphTargetInfluences[W]=ut[ft])}}}}function wd(i){let t=new jn(i.r);i.s.environment=t.fromScene(new as,.04).texture,i.s.environmentIntensity=.42,t.dispose(),i.r.toneMappingExposure=1.02;let e=(n,s,...r)=>{let a=new Cn(n,s);a.position.set(...r),i.s.add(a)};e("#fff0df",2.5,-1.4,2.6,2.6),e("#cfe0ff",.75,2.2,1.6,1.6),e("#ffb9a0",.8,1.8,2.2,-1.8),e("#b9c4ff",.8,-2,2,-1.6)}var Ge=(i={})=>new Re({roughness:.55,...i}),$_=i=>new Promise(t=>setTimeout(t,i)),K_=i=>i*i*(3-2*i),wa=(i,t,e)=>Math.max(t,Math.min(e,i));function As(i,{fov:t=45,soya:e=!0,fon:n=null,dpr:s=2}={}){let r=new ql({canvas:i,antialias:devicePixelRatio<2.5,alpha:!n,powerPreference:"high-performance"});r.setPixelRatio(Math.min(s,devicePixelRatio||1)),r.shadowMap.enabled=e,r.shadowMap.type=vs,r.toneMapping=ha;let a=new Xn,o=new Mn(t,1,.1,120);n&&(a.background=new $t(n));let l=()=>{let S=i.clientWidth||340,L=i.clientHeight||340;r.setSize(S,L,!1),o.aspect=S/L,o.updateProjectionMatrix()};l(),addEventListener("resize",l),addEventListener("pesolc",l);let c=0,h=0,f=Math.min(s,devicePixelRatio||1),u=S=>{if(c+=S,++h<45)return;let L=h/c;c=h=0,L<27&&f>1?(f=Math.max(1,f-.4),r.setPixelRatio(f),l()):L<20&&r.shadowMap.enabled&&f<=1&&(r.shadowMap.enabled=!1,a.traverse(E=>E.material&&[].concat(E.material).forEach(g=>g.needsUpdate=!0)))},m=new Set,_=0,M=performance.now(),d=!0,p=S=>{if(!d)return;let L=Math.min(.05,(S-M)/1e3);if(S-M<400&&!document.hidden&&u((S-M)/1e3),M=S,!i.isConnected)return b();if(!document.hidden){for(let E of m)E(L,S/1e3);window.__tez||r.render(a,o)}_=requestAnimationFrame(p)};_=requestAnimationFrame(p);let b=()=>{d&&(d=!1,cancelAnimationFrame(_),removeEventListener("resize",l),removeEventListener("pesolc",l),a.traverse(S=>{S.geometry&&S.geometry.dispose(),[].concat(S.material||[]).forEach(L=>{L.map&&L.map.dispose(),L.dispose()})}),r.dispose(),r.forceContextLoss())};return{r,s:a,c:o,F:m,anim:(S,L)=>new Promise(E=>{let g=0,R=y=>{g+=y*1e3;let F=Math.min(1,g/S);L(F),F>=1&&(m.delete(R),E())};m.add(R);let w=()=>d?m.has(R)&&setTimeout(w,300):E();w()}),yop:b,add:(S,...L)=>{let E=S;return L.length&&E.position.set(...L),a.add(E),E}}}var Ve=(i,t,...e)=>{let n=new ae(i,t);return e.length&&n.position.set(...e),n.castShadow=!0,n.receiveShadow=!0,n},yr=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Pn(n);return s.colorSpace=qe,s.anisotropy=4,s};function j_(i,t){let e=[],n=(1+Math.sqrt(5))/2,s=a=>{let o=Math.hypot(...a);return a.map(l=>l/o)};for(let a of[-1,1])for(let o of[-n,n])e.push(s([0,a,o]),s([a,o,0]),s([o,0,a]));let r=[];for(let a of[-1,1])for(let o of[-1,1])for(let l of[-1,1])r.push(s([a,o,l]));for(let a of[-1/n,1/n])for(let o of[-n,n])r.push(s([0,a,o]),s([a,o,0]),s([o,0,a]));return yr(512,256,(a,o,l)=>{let c=a.createImageData(o,l),h=new $t(i).convertLinearToSRGB(),f=new $t(t).convertLinearToSRGB();for(let u=0;u<l;u++)for(let m=0;m<o;m++){let _=u/l*Math.PI,M=m/o*2*Math.PI,d=[-Math.cos(M)*Math.sin(_),Math.cos(_),Math.sin(M)*Math.sin(_)],p=0;for(let w of e)p=Math.max(p,w[0]*d[0]+w[1]*d[1]+w[2]*d[2]);let b=0,I=0;for(let w of r){let y=w[0]*d[0]+w[1]*d[1]+w[2]*d[2];y>b?(I=b,b=y):y>I&&(I=y)}let S=p>.94,L=!S&&b-I<.016,E=S?f:h,g=L?.45:1,R=(u*o+m)*4;c.data[R]=E.r*255*g,c.data[R+1]=E.g*255*g,c.data[R+2]=E.b*255*g,c.data[R+3]=255}a.putImageData(c,0,0)})}async function Q_(i,{asos:t="#ffffff",dog:e="#17171f",odam:n="odam.bin"}={}){let s=await md(n),r=As(i,{fov:44,fon:"#0b1020"}),{s:a,c:o,F:l,anim:c}=r;a.fog=new gs("#141a2c",28,80);{let W=new jn(r.r);a.environment=W.fromScene(new as,.04).texture,a.environmentIntensity=.3,r.r.toneMappingExposure=.92,W.dispose()}a.add(new yi("#cfd6ff","#1d3a22",.42));let h=new Cn("#fff6e6",3.4);h.position.set(-8,14,10);let f=new Cn("#dfe6ff",1.5);f.position.set(10,12,4),a.add(f),h.shadow.radius=3,h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-8,right:8,top:8,bottom:-8,far:40}),h.shadow.bias=-8e-4,a.add(h);let u=yr(1024,1024,(W,A,ht)=>{W.fillStyle="#1f4d1c",W.fillRect(0,0,A,ht);for(let vt=0;vt<52e3;vt++){let mt=Math.random()*A,gt=Math.random()*ht,re=4+Math.random()*9;W.strokeStyle=`hsla(${88+Math.random()*32},${38+Math.random()*26}%,${9+Math.random()*17}%,.8)`,W.lineWidth=.8+Math.random(),W.beginPath(),W.moveTo(mt,gt),W.lineTo(mt+(Math.random()-.5)*5,gt-re),W.stroke()}});u.wrapS=u.wrapT=gn,u.repeat.set(18,23),u.anisotropy=8;let m=Ge({map:u,roughness:.96,envMapIntensity:.25});m.onBeforeCompile=W=>{W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=(modelMatrix*vec4(position,1.)).xyz;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <map_fragment>",`#include <map_fragment>
float yl=smoothstep(-.06,.06,sin(vD.z*1.1424));diffuseColor.rgb*=mix(.80,1.17,yl);float dg=sin(vD.x*.9+sin(vD.z*.7)*2.)*sin(vD.z*1.3+vD.x*.4);diffuseColor.rgb*=1.+.05*dg;`)};let _=Ve(new en(44,56),m,0,0,8);_.rotation.x=-Math.PI/2,_.castShadow=!1,a.add(_);{let W=innerWidth<500?7e3:1e4,A=new Te;A.setAttribute("position",new fe([-.006,0,0,.006,0,0,.002,.045,.012],3)),A.setAttribute("normal",new fe([0,1,.2,0,1,.2,0,1,.2],3));let ht=new Jn(A,Ge({side:Le,roughness:.9}),W),vt=new ke,mt=new $t;for(let gt=0;gt<W;gt++){let re=6.8+Math.random()**.8*5.6,Vt=(Math.random()-.5)*(5.2-(re-6.8)*.45);vt.position.set(Vt,0,re),vt.rotation.set((Math.random()-.5)*.7,Math.random()*6.3,0),vt.scale.setScalar(.55+Math.random()*.8),vt.updateMatrix(),ht.setMatrixAt(gt,vt.matrix);let Ft=Math.sin(re*1.1424)>0?1.12:.8;ht.setColorAt(gt,mt.setHSL(.27+Math.random()*.06,.42+Math.random()*.2,(.1+Math.random()*.12)*Ft))}ht.receiveShadow=!0,ht.userData.ot=1,a.add(ht)}let M=new Xe({color:"#e9f5ec"}),d=(W,A,ht,vt)=>{let mt=new ae(new en(W,A),M);mt.rotation.x=-Math.PI/2,mt.position.set(ht,.012,vt),a.add(mt)};d(40,.11,0,0),d(18.3,.1,0,5.5),d(.1,5.5,-9.1,2.75),d(.1,5.5,9.1,2.75);let p=new ae(new Bn(.12,20),M);p.rotation.x=-Math.PI/2,p.position.set(0,.013,9),a.add(p);let b=Ge({color:"#ffffff",roughness:.3}),I=3.66,S=2.44;for(let W of[-I,I])a.add(Ve(new xn(.065,.065,S,14),b,W,S/2,0));let L=Ve(new xn(.065,.065,I*2+.13,14),b,0,S,0);L.rotation.z=Math.PI/2,a.add(L);let E=new Zi({color:"#ffffff",transparent:!0,opacity:.42}),g=1.7,R=36,w=13,y=[],F=(W,A)=>[-I+W/R*2*I,S*(1-A/w),-g*(.45+.55*A/w)];for(let W=0;W<=w;W++)for(let A=0;A<=R;A++)A<R&&y.push(...F(A,W),...F(A+1,W)),W<w&&y.push(...F(A,W),...F(A,W+1));let X=new Te().setAttribute("position",new fe(y,3)),G=Float32Array.from(y);a.add(new oi(X,E));let $=[];for(let W of[-I,I])for(let A=0;A<=w;A++){let ht=S*(1-A/w),vt=g*(.45+.55*A/w);$.push(W,ht,0,W,ht,-vt)}for(let W=0;W<=R;W+=1){let A=-I+W/R*2*I;$.push(A,S,0,A,S,-g*.45)}for(let W of[-I,I])for(let A=1;A<6;A++){let ht=-g*A/6;$.push(W,0,ht,W,S*(A<3?1:1-(A/6-.45)/.55*.99),ht)}a.add(new oi(new Te().setAttribute("position",new fe($,3)),E));let nt=null;l.add(W=>{if(!nt)return;nt.t+=W;let A=X.attributes.position.array,ht=Math.exp(-nt.t*2.6)*Math.cos(nt.t*9)*.75+0;for(let vt=0;vt<A.length;vt+=3){let mt=(G[vt]-nt.x)**2+(G[vt+1]-nt.y)**2;A[vt+2]=G[vt+2]-Math.exp(-mt*1.1)*ht}X.attributes.position.needsUpdate=!0,nt.t>2.4&&(nt=null)});let ot=7,tt=Array.from({length:ot},(W,A)=>{let ht=yr(48,64,mt=>{mt.scale(.5,.5);let gt=["#e2b08a","#c98f68","#8d5a3b","#f0c5a2"][A%4],re=["#1a120d","#3a2415","#0f0f12","#6b4a2a"][A*3%4],Vt=A==0;mt.fillStyle="#fff",mt.beginPath(),mt.roundRect(24,62,48,66,16),mt.fill(),mt.strokeStyle="#fff",mt.lineWidth=13,mt.lineCap="round",mt.beginPath(),Vt?(mt.moveTo(30,72),mt.lineTo(14,30),mt.moveTo(66,72),mt.lineTo(82,28)):(mt.moveTo(29,72),mt.lineTo(20,112),mt.moveTo(67,72),mt.lineTo(76,112)),mt.stroke(),mt.globalCompositeOperation="source-over",mt.fillStyle=gt,Vt&&(mt.beginPath(),mt.arc(13,24,7,0,7),mt.arc(83,22,7,0,7),mt.fill()),mt.fillRect(42,50,12,16),mt.beginPath(),mt.ellipse(48,40,14,18,0,0,7),mt.fill(),mt.fillStyle=re,mt.beginPath(),mt.ellipse(48,31,15.5,14,0,Math.PI,0),mt.fill(),mt.fillStyle="#0003",mt.fillRect(24,100,48,28),mt.fillStyle="#0008",mt.fillRect(42,38,3,2),mt.fillRect(51,38,3,2)}),vt=new Jn(new en(.78,1.04),new Ni({map:ht,alphaTest:.5,side:Le,emissive:"#ffffff",emissiveMap:ht,emissiveIntensity:0}),420);return vt.frustumCulled=!1,vt}),Z=new ke,J=["#c23a4f","#e7e4de","#2f4f8f","#1f2430","#d98a2b","#8a8f99","#3f7a56","#f2f2f2","#6b2f6b"],lt=[],xt=0,Rt=Array(ot).fill(0),Ot=(W,A,ht)=>{if(Math.random()<.07)return;let vt=Math.floor(Math.random()*ot);if(Rt[vt]>=420)return;let mt=Rt[vt]++;lt.push([W+(Math.random()-.5)*.16,A,ht,Math.random()*6.3,vt,mt,Math.abs(W)>15.5&&ht<25&&ht>-8.9?-Math.sign(W)*1.3:ht>20?Math.PI:0]),tt[vt].setColorAt(mt,new $t(J[Math.floor(Math.random()*J.length)]).multiplyScalar(.3+Math.random()*.32)),xt++};for(let W=0;W<11;W++)for(let A=-24;A<=24;A++)Ot(A*.82+W%2*.4,1.55+W*.74,-9.4-W*.95);for(let W=0;W<9;W++)for(let A=-24;A<=24;A++)Ot(A*.82+W%2*.4,1.55+W*.74,27.6+W*.95);for(let W=0;W<9;W++)for(let A=0;A<34;A++)for(let ht of[-1,1])Ot(ht*(16.5+W*.95),1.5+W*.74,-8+A*.85);tt.forEach((W,A)=>{W.count=Rt[A],a.add(W)});let pt=0,At=W=>{for(let A=0;A<xt;A++){let ht=lt[A];Z.position.set(ht[0],ht[1]+.12+Math.max(0,Math.sin(W*(3+pt*7)+ht[3]))*(.03+pt*.4),ht[2]),Z.rotation.set(0,ht[6],Math.sin(W*2+ht[3])*.03),Z.updateMatrix(),tt[ht[4]].setMatrixAt(ht[5],Z.matrix)}tt.forEach(A=>A.instanceMatrix.needsUpdate=!0)},Lt=0;l.add((W,A)=>{pt=Math.max(0,pt-W*.45),(Lt=(Lt+1)%(pt>0?1:4))==0&&At(A)});for(let W=0;W<11;W++)a.add(Ve(new Ue(42,.7,.95),Ge({color:"#171a22",roughness:.9}),0,.75+W*.74,-9.6-W*.95));for(let W=0;W<9;W++)a.add(Ve(new Ue(42,.7,.95),Ge({color:"#171a22",roughness:.9}),0,.75+W*.74,27.8+W*.95));let Gt=new Cn("#d9c8ff",0);Gt.position.set(3,6,-9),a.add(Gt);for(let W of[-1,1])for(let A=0;A<9;A++)a.add(Ve(new Ue(.95,.7,31),Ge({color:"#171a22",roughness:.9}),W*(16.7+A*.95),.7+A*.74,5));let Ct=yr(2048,96,(W,A,ht)=>{let vt=W.createLinearGradient(0,0,A,0);vt.addColorStop(0,"#c9571f"),vt.addColorStop(.5,"#a81f55"),vt.addColorStop(1,"#5a2aa8"),W.fillStyle=vt,W.fillRect(0,0,A,ht),W.fillStyle="#fff",W.font="800 62px system-ui,sans-serif",W.textBaseline="middle";for(let mt=0;mt<4;mt++)W.fillText("exanabi.uz",70+mt*512,52),W.globalAlpha=.55,W.fillRect(470+mt*512,30,8,40),W.globalAlpha=1}),Bt=Ve(new Ue(30,1.05,.14),[Ge(),Ge(),Ge(),Ge(),new Xe({map:Ct}),Ge()].map((W,A)=>A==4?W:Ge({color:"#2a1840"})),0,.52,-6.6);a.add(Bt);for(let W of[-13,13]){let A=Ve(new xn(.16,.24,15,8),Ge({color:"#3b2f55"}),W,7.5,-15);a.add(A);let ht=new ae(new Ue(3.6,1.8,.3),new Xe({color:"#fffbe8"}));ht.position.set(W,15.2,-14.8),ht.rotation.x=.35,a.add(ht);let vt=new qi(new Ii({map:yr(128,128,mt=>{let gt=mt.createRadialGradient(64,64,4,64,64,64);gt.addColorStop(0,"#fff8dcdd"),gt.addColorStop(1,"#fff8dc00"),mt.fillStyle=gt,mt.fillRect(0,0,128,128)}),blending:li,depthWrite:!1,fog:!1}));vt.scale.set(11,11,1),vt.position.set(W,15.2,-14.2),a.add(vt)}let se=Ve(new je(.2,32,24),new un({map:j_(t,e),roughness:.38,clearcoat:.5,clearcoatRoughness:.35}));a.add(se);let kt=Lh(s,{darvozabon:!0,raqam:"1",asos:"#e9601a",ikki:"#1b1d26",short:"#1b1d26",paypoq:"#e9601a",butsi:"#f1f1f1"}),Qt=Lh(s,{raqam:"10",asos:"#1f4fd0",ikki:"#ffffff",short:"#f2f3f5",paypoq:"#1f4fd0",butsi:"#ff4a3d",soch:"#0f0b09",teri:"#c98f6b"});a.add(kt.g,Qt.g),Qt.g.visible=!1;let le=9,wt=!1,Ut=!0,It=!1,Yt=new K(0,2.05,14.6),zt=new K(0,1.25,0),Zt=Yt.clone(),ut=zt.clone(),_t=new Dt;l.add((W,A)=>{let ht=1-Math.exp(-W*4);if(Zt.lerp(Yt,ht),ut.lerp(zt,ht),o.position.set(Zt.x+_t.x*.5+Math.sin(A*.6)*.05,Zt.y+_t.y*.25,Zt.z),o.lookAt(ut),Ut){let vt=Math.sin(A*3.1);kt.g.position.set(vt*.14,0,.12),kt.g.rotation.set(0,0,0),kt.poz(Ye.tayyor(vt,A),.25),Qt.g.visible&&!It&&Qt.poz(Ye.tur(A),.2)}});let ft={tur(W){wt=!W,Ut=!0,se.position.set(0,.2,le),se.rotation.set(0,0,0),se.scale.setScalar(1),Qt.g.visible=!W,Gt.intensity=W?0:2.4,E.opacity=W?.42:.13,a.traverse(A=>{A.userData.ot&&(A.visible=W)}),W?(Yt.set(0,2.05,14.6),zt.set(0,1.2,0),kt.g.rotation.y=0):(Yt.set(0,2.35,-5.4),zt.set(0,1,5),It=!1,Qt.g.position.set(1.15,0,le+3.3),Qt.g.rotation.y=Math.PI+.3)},nishon(W){let A=i.getBoundingClientRect(),ht=new Dt((W.clientX-A.left)/A.width*2-1,1-(W.clientY-A.top)/A.height*2),vt=new ys;vt.setFromCamera(ht,o);let mt=new K;return vt.ray.intersectPlane(new An(new K(0,0,1),0),mt)?[mt.x,mt.y]:null},til(W,A){_t.set(W,A)},async otish({men:W,tx:A,ty:ht,eg:vt=0,kx:mt,ush:gt,tash:re,ms:Vt=620,zarba:Ft}){W||(It=!0,await c(900,O=>{Qt.g.position.set(1.15-O*1.27,0,le+3.3-O*2.78),Qt.poz(O<.86?Ye.yugur(O*15.5):Ye.tepish((O-.86)*.6),.45)}),c(420,O=>{Qt.poz(Ye.tepish(.1+O*.9),.6),Qt.g.position.z=le+.52-.25*O}),await $_(70)),Ft&&Ft(),Ut=!1;let D=kt.g.position.x,T=Math.sign(mt)*(Math.abs(mt)>.9?1:0),Q=T?1.62:0,Tt=gt?ht:T?.9:1.2,yt=gt?A-T*Q*.96:mt*.42,v=O=>{let Y=K_(wa((O-.1)/.86,0,1)),B=1-(1-Y)**1.6;if(T){let P=wa(Tt-.12,.12,2),q=1.42-Math.max(0,P-.9)*.45;kt.poz(Ye.sakra(T,Y),.55),kt.g.rotation.z=-T*q*B,kt.g.position.set(D+(yt-D)*Y+T*0,P*Math.sin(Math.min(1,Y)*Math.PI*.5)*B,.12+.35*Y)}else kt.poz(Tt>1.1?Ye.yuqori(Y):Ye.tayyor(0,0),.5),kt.g.position.set(D+((gt?A*.9:0)-D)*Y,Tt>1.75?(Tt-1.9)*Y*.6+.22*Y:0,.12+.2*Y)},U=gt?.5:0,N=re?-3:U;await c(Vt,O=>{let Y=O;se.position.set(A*Y+vt*Math.sin(O*Math.PI),.2+(ht-.2)*Y+Math.sin(O*Math.PI)*(.35+ht*.12),le+(N-le)*Y),se.rotation.x-=.35,se.rotation.y+=vt*.12,v(O),W&&(zt.set(A*.22*O,1.2+ht*.12*O,0),Yt.z=14.6-2.4*O)}),re?c(500,O=>se.position.set(A*(1+O*.35),ht+O*.9-O*O*1.4,-3-O*4.5)):gt?c(620,O=>{let Y=Math.max(.2,ht+Math.sin(O*2.4)*.4-O*O*(ht+.5));se.position.set(A+(A<0?-1:1)*1.5*O,Y,.55+2.1*O),se.rotation.x+=.2}):(nt={x:A,y:ht,t:0},W&&(pt=1),c(700,O=>{let Y=1-(1-O)**3;se.position.set(A+A*.02,Math.max(.2,ht*(1-O*O)+.2*O),-(g*(.5+.4*(1-ht/S)))*Math.min(1,Y*1.6)*(1-.25*O)),se.rotation.x-=.12*(1-O)})),gt&&!W&&(pt=1);{let O=kt.g.position.y,Y=kt.g.rotation.z;c(460,B=>{let P=B*B;T?(kt.g.position.y=O+(.13-O)*P,kt.g.rotation.z=Y+(-T*1.5-Y)*P):kt.g.position.y=O*(1-P)})}},yop:r.yop};return ft.tur(!0),ft}function ty(i,t,e,n){let s=As(i,{fov:40}),{s:r,c:a,F:o}=s;r.add(new yi("#fff","#4a2a6a",1.7));let l=new Cn("#fff3e0",2.6);l.position.set(-6,15,5),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),Object.assign(l.shadow.camera,{left:-11,right:11,top:11,bottom:-11,far:40}),l.shadow.bias=-.001,r.add(l);let c=w=>w-(t-1)/2,h=w=>w-(e-1)/2,f=Ve(new Ue(t+.9,.7,e+.9),Ge({color:"#5b2a7d",roughness:.4}),0,-.42,0);r.add(f);let u=yr(t*32,e*32,w=>{for(let y=0;y<t;y++)for(let F=0;F<e;F++)w.fillStyle=(y+F)%2?"#3a2456":"#442a63",w.fillRect(y*32,F*32,32,32)}),m=Ve(new en(t,e),Ge({map:u,roughness:.8}),0,-.06,0);m.rotation.x=-Math.PI/2,m.castShadow=!1,r.add(m);for(let[w,y,F,X]of[[t+.9,.4,0,-(e+.45)/2],[t+.9,.4,0,(e+.45)/2],[.4,e+.9,-(t+.45)/2,0],[.4,e+.9,(t+.45)/2,0]])r.add(Ve(new Ue(w,.5,y),Ge({color:"#ec5a78",roughness:.35}),F,.08,X));let _=new je(.47,18,14),M=[],d=w=>new $t().setHSL(.93-.13*Math.min(1,w/26),.78,.62),p=new Je;p.add(Ve(new je(.56,22,18),Ge({color:"#ff7d9b",roughness:.35})));for(let w of[-1,1])p.add(Ve(new je(.17,14,12),Ge({color:"#fff"}),.27,.3,w*.24),Ve(new je(.085,10,8),Ge({color:"#111"}),.4,.35,w*.25));let b=Ve(new Ue(.4,.03,.1),Ge({color:"#ff2d55"}),.66,-.08,0);p.add(b),r.add(p);let I=new Ui,S={},L=new qi(new Ii({transparent:!0}));L.scale.set(1.25,1.25,1),r.add(L);let E=new ae(new Bn(.36,20),new Xe({color:"#000",transparent:!0,opacity:.35}));E.rotation.x=-Math.PI/2,r.add(E);let g=()=>Math.max(20,(t+3.4)/2/(Math.tan(Math.PI/9)*a.aspect)),R=0;return o.add((w,y)=>{L.position.y=.75+Math.sin(y*3.4)*.14,E.scale.setScalar(1-Math.sin(y*3.4)*.12),b.visible=y%1.6<.35;let F=g();a.position.set(Math.sin(y*.35)*.15,F*.87,F*.53),a.lookAt(0,-.3,.5)}),{yop:s.yop,chiz(w,y,F){w.forEach((G,$)=>{if(!$){p.position.set(c(G[0]),.42,h(G[1]));let ot=Math.atan2(-F[1],F[0])-R;for(;ot>Math.PI;)ot-=2*Math.PI;for(;ot<-Math.PI;)ot+=2*Math.PI;R+=ot*.3,p.rotation.y=R;return}});let X=0;for(let G=0;G<w.length-1;G++)for(let $=1;$<=2;$++){let nt=w[G],ot=w[G+1],tt=$/2,Z=M[X];Z||(Z=Ve(_,Ge({color:d(X/2),roughness:.4})),M[X]=Z,r.add(Z)),Z.visible=!0;let J=1-.38*(X/(w.length*2));Z.position.set(c(nt[0]+(ot[0]-nt[0])*tt),.4*J,h(nt[1]+(ot[1]-nt[1])*tt)),Z.scale.setScalar(J),X++}for(;X<M.length;X++)M[X].visible=!1;if(!S[y[2]]){let G=I.load(n(y[2]));G.colorSpace=qe,S[y[2]]=G}L.material.map!=S[y[2]]&&(L.material.map=S[y[2]],L.material.needsUpdate=!0),L.position.x=c(y[0]),L.position.z=h(y[1]),E.position.set(L.position.x,-.04,L.position.z)}}}function ey(i){let t=As(i,{fov:34,soya:!1}),{s:e,c:n,F:s}=t;e.add(new yi("#ffffff","#7a3fa0",2.1));let r=new Cn("#fff",2.6);r.position.set(3,5,6),e.add(r);let a=new es("#ff5d8a",30);a.position.set(-4,1,3),e.add(a);let o=new es("#8b6bff",30);o.position.set(4,-1,2),e.add(o);let l=(F,X,G,$)=>{let nt=new Ue(F,X,G,14,14,14),ot=nt.attributes.position,tt=new K;for(let Z=0;Z<ot.count;Z++){tt.fromBufferAttribute(ot,Z);let J=new K(wa(tt.x,-F/2+$,F/2-$),wa(tt.y,-X/2+$,X/2-$),wa(tt.z,-G/2+$,G/2-$));tt.sub(J).normalize().multiplyScalar($).add(J),ot.setXYZ(Z,tt.x,tt.y,tt.z)}return nt.computeVertexNormals(),nt},c=Ge({color:"#f3eef8",roughness:.28,metalness:.05}),h=new Je,f=new Je;e.add(h),h.add(f),f.add(Ve(l(2.5,1.95,1.7,.62),c));let u=Ve(l(2.02,1.35,.5,.24),Ge({color:"#17101f",roughness:.12,metalness:.3}),0,-.02,.72);f.add(u);let m=new Xe({color:"#7ff6ff"}),_=[-1,1].map(F=>{let X=new ae(new nr(.13,.16,6,14),m);return X.position.set(F*.46,.14,.99),f.add(X),X}),M=new ae(l(.62,.14,.08,.035),m);M.position.set(0,-.38,.99),f.add(M);let d=new ae(new aa(.3,.062,10,24,Math.PI*.8),m);d.rotation.z=Math.PI*1.1,d.position.set(0,-.2,.99),f.add(d);for(let F of[-1,1]){let X=Ve(new xn(.34,.34,.28,24),Ge({color:"#ec5a78",roughness:.3}),F*1.33,0,0);X.rotation.z=Math.PI/2,f.add(X)}f.add(Ve(new xn(.045,.045,.5,8),Ge({color:"#c9bcd8"}),0,1.18,0));let p=Ve(new je(.16,18,14),new Re({color:"#ffb35c",emissive:"#ff8a2a",emissiveIntensity:1}),0,1.5,0);f.add(p);let b=Ve(l(1.5,1.05,1.1,.45),c,0,-1.62,-.05);h.add(b),h.add(Ve(new je(.15,16,12),new Xe({color:"#ec5a78"}),0,-1.5,.5));let I=[-1,1].map(F=>{let X=new Je;return X.position.set(F*.86,-1.35,0),X.add(Ve(new nr(.15,.5,6,12),c,0,-.35,0),Ve(new je(.2,14,12),Ge({color:"#ec5a78"}),0,-.76,0)),h.add(X),X});n.position.set(0,.05,9.1),n.lookAt(0,-.12,0);let S="tinch",L=null,E=null,g=2,R=0,w=[0,0],y=1.8;return s.add((F,X)=>{h.position.y=Math.sin(X*1.7)*.07,g-=F;let G=g<.13?Math.max(.08,Math.abs(g-.065)/.065):1;g<0&&(g=1.8+Math.random()*3);let $=0;if(L){L.getByteTimeDomainData(E);let xt=0;for(let Rt of E)xt=Math.max(xt,Math.abs(Rt-128));$=Math.min(1,xt/60)}else S=="gapir"&&($=.35+.35*Math.sin(X*17)*Math.sin(X*7));R+=($-R)*Math.min(1,F*22);let nt=S=="gapir"||R>.06;M.visible=nt||S=="oyla",d.visible=!M.visible,M.scale.set(S=="oyla"?.4:1-.25*R,1+R*3.4,1);let ot=S=="tingla"?1.25:1,tt=S=="oyla"?Math.sin(X*2)*.1:w[0]*.09,Z=S=="oyla"?.12:w[1]*.06;_.forEach((xt,Rt)=>{xt.scale.set(ot,ot*G,1),xt.position.x=(Rt?1:-1)*.46+tt,xt.position.y=.14+Z});let J=S=="oyla"?Math.sin(X*1.3)*.28:w[0]*.32+Math.sin(X*.8)*.1,lt=S=="tingla"?.13:Math.sin(X*1.1)*.03;f.rotation.y+=(J-f.rotation.y)*.09,f.rotation.z+=(lt-f.rotation.z)*.09,f.rotation.x+=((S=="gapir"?Math.sin(X*5)*.05:-w[1]*.14)-f.rotation.x)*.12,p.material.emissiveIntensity=S=="oyla"?1.5+Math.sin(X*9)*1.4:S=="tingla"?2.5:.7,y=Math.max(0,y-F),I[0].rotation.z=-.22-R*.35,I[1].rotation.z=y?2.5+Math.sin(X*13)*.35:.22+R*.5*Math.abs(Math.sin(X*4))}),{yop:t.yop,holat(F){S=F},ulash(F){L=F,E=F&&new Uint8Array(F.fftSize)},til(F,X){w=[F,X]},salom(){y=1.8}}}async function ny(i,{yuz:t="yuz.bin",koz:e="koz.jpg"}={}){let n=As(i,{fov:20,soya:!1}),{s,c:r,F:a}=n;wd(n);let o;try{o=await Gh(n,t,e)}catch(y){throw n.yop(),y}let l=o.h.koz[0][1];r.position.set(0,l-.012,1.33),r.lookAt(0,l-.035,.05);let c="tinch",h=null,f=null,u=null,m=2.2,_=0,M=0,d=[0,0],p=0,b=0,I=0,S=0,L=0,E=0,g=.3,R=[0,0,0],w=0;return a.add((y,F)=>{m-=y,m<-.17&&(m=1.6+Math.random()*3.6);let X=m<0?Math.sin(Math.min(1,-m/.17)*Math.PI):0;I-=y,I<0&&(I=.5+Math.random()*2,S=(Math.random()-.5)*.09,L=(Math.random()-.5)*.05,c=="oyla"&&(S=.22,L=.16)),p+=(S-p)*Math.min(1,y*22),b+=(L-b)*Math.min(1,y*22),o.ko.forEach(ot=>ot.rotation.set(-b-R[0]*.6,p-R[1]*.7,0));let G=0,$=.5;if(h){h.getByteFrequencyData(u);let ot=0,tt=0;for(let J=1;J<9;J++)ot+=u[J];for(let J=12;J<40;J++)tt+=u[J];h.getByteTimeDomainData(f);let Z=0;for(let J of f)Z=Math.max(Z,Math.abs(J-128));G=Math.min(1,Z/70),$=tt/28/(ot/8+30)}else c=="gapir"&&(G=Math.max(0,.45+.5*Math.sin(F*15)*Math.sin(F*5.3+1)));_+=(G-_)*Math.min(1,y*20),M+=((G>.08?1-Math.min(1,$*1.6):0)-M)*Math.min(1,y*12),g+=((c=="tingla"?.42:c=="gapir"?.24:.32)-g)*y*3,E+=((c=="tingla"?.75:c=="gapir"?.25+.6*Math.max(0,Math.sin(F*1.9)):c=="oyla"?.5:.08)-E)*y*4,o.mor({ogiz:_*.62,kulgi:g*(1-_*.5),lab:M*_*.75,ayir:_*.25,koz1:Math.max(X,-.03),koz2:Math.max(X,-.03),qosh1:E,qosh2:E*(c=="oyla"?.2:1)});let nt=[(c=="gapir"?Math.sin(F*2.7)*.035+_*.03:0)-d[1]*-.06+(c=="oyla"?-.06:0)+Math.sin(F*.9)*.012,(c=="oyla"?.17:0)+d[0]*.2+Math.sin(F*.55)*.05,(c=="tingla"?.075:0)+Math.sin(F*.7)*.018];for(let ot=0;ot<3;ot++)R[ot]+=(nt[ot]-R[ot])*Math.min(1,y*5);o.burish(...R)}),{yop:n.yop,holat(y){c=y},ulash(y){h=y,f=y&&new Uint8Array(y.fftSize),u=y&&new Uint8Array(y.frequencyBinCount)},til(y,F){d=[y,F]},salom(){}}}var iy=(i,t)=>Jl(As,i,t),sy=i=>Gh({s:new Xn},"yuz.bin","",{...i,faqat:1}),ry=(i,t)=>Td(As,i,t);return Pd(ay);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
