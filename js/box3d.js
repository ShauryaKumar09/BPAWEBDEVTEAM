(()=>{var Ag=0,gd=1,Cg=2;var Us=1,Rg=2,ss=3,os=0,ln=1,lr=2,Os=0,qo=1,Yo=2,_d=3,xd=4,Pg=5;var Fs=100,Ig=101,Lg=102,Dg=103,Ng=104,Ug=200,Og=201,Fg=202,Bg=203,vd=204,yd=205,zg=206,kg=207,Gg=208,Vg=209,Hg=210,Wg=211,Xg=212,qg=213,Yg=214,Kc=0,jc=1,Qc=2,Lo=3,th=4,eh=5,nh=6,ih=7,Ih=0,Zg=1,$g=2,cr=0,Sd=1,Md=2,bd=3,ml=4,wd=5,Td=6,Ed=7;var Ad=300,Bs=301,Zo=302,Lh=303,Dh=304,rh=1e3,Ci=1001,sh=1002,gn=1003,Jg=1004;var gl=1005;var Xn=1006,Nh=1007;var Ir=1008;var ri=1009,Cd=1010,Rd=1011,$o=1012,Uh=1013,Ki=1014,Di=1015,ji=1016,Oh=1017,Fh=1018,zs=1020,Pd=35902,Id=35899,Ld=1021,Dd=1022,Qi=1023,Cr=1026,Lr=1027,Bh=1028,zh=1029,as=1030,kh=1031;var Gh=1033,_l=33776,xl=33777,vl=33778,yl=33779,Vh=35840,Hh=35841,Wh=35842,Xh=35843,qh=36196,Yh=37492,Zh=37496,$h=37488,Jh=37489,Sl=37490,Kh=37491,jh=37808,Qh=37809,tu=37810,eu=37811,nu=37812,iu=37813,ru=37814,su=37815,ou=37816,au=37817,lu=37818,cu=37819,hu=37820,uu=37821,fu=36492,du=36494,pu=36495,mu=36283,gu=36284,Ml=36285,_u=36286;var za=2300,oh=2301,Zc=2302,ad=2303,ld=2400,cd=2401,hd=2402;var Kg=3200;var bl=0,jg=1,Dr="",yn="srgb",ka="srgb-linear",Ga="linear",Se="srgb";var $c=7680;var Qg=519,t0=512,e0=513,n0=514,Nd=515,i0=516,r0=517,Ud=518,Od=519,Fd=35044;var Bd="300 es",Ri=2e3,Do=2001;function Tv(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ev(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function No(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function s0(){let r=No("canvas");return r.style.display="block",r}var Xm={},Uo=null;function Va(...r){let t="THREE."+r.shift();Uo?Uo("log",t,...r):console.log(t,...r)}function o0(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function zt(...r){r=o0(r);let t="THREE."+r.shift();if(Uo)Uo("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Gt(...r){r=o0(r);let t="THREE."+r.shift();if(Uo)Uo("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Is(...r){let t=r.join(" ");t in Xm||(Xm[t]=!0,zt(...r))}function a0(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var l0={[Kc]:Kc,[Qc]:nh,[th]:th,[Lo]:eh,[jc]:jc,[nh]:Qc,[ih]:ih,[eh]:Lo},sr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qm=1234567,Fa=Math.PI/180,Oo=180/Math.PI;function ls(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Kt(r,t,e){return Math.max(t,Math.min(e,r))}function zd(r,t){return(r%t+t)%t}function Av(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Cv(r,t,e){return r!==t?(e-r)/(t-r):0}function Ba(r,t,e){return(1-e)*r+e*t}function Rv(r,t,e,n){return Ba(r,t,1-Math.exp(-e*n))}function Pv(r,t=1){return t-Math.abs(zd(r,t*2)-t)}function Iv(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Lv(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Dv(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Nv(r,t){return r+Math.random()*(t-r)}function Uv(r){return r*(.5-Math.random())}function Ov(r){r!==void 0&&(qm=r);let t=qm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fv(r){return r*Fa}function Bv(r){return r*Oo}function zv(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function kv(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function kd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Gv(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*m,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*m,a*c);break;case"ZYZ":r.set(l*m,l*d,a*h,a*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xu(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gd(r,t){if(t.constructor===Float32Array)return r;let e=xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Vd(r,t){if(t.constructor===Float32Array)return r;let e=xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var wl={DEG2RAD:Fa,RAD2DEG:Oo,generateUUID:ls,clamp:Kt,euclideanModulo:zd,mapLinear:Av,inverseLerp:Cv,lerp:Ba,damp:Rv,pingpong:Pv,smoothstep:Iv,smootherstep:Lv,randInt:Dv,randFloat:Nv,randFloatSpread:Uv,seededRandom:Ov,degToRad:Fv,radToDeg:Bv,isPowerOfTwo:zv,ceilPowerOfTwo:kv,floorPowerOfTwo:kd,setQuaternionFromProperEuler:Gv,normalize:Vd,denormalize:Gd},Yd=class Yd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yd.prototype.isVector2=!0;var Vt=Yd,or=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],m=s[o+2],g=s[o+3];if(u!==g||l!==f||c!==d||h!==m){let _=l*f+c*d+h*m+u*g;_<0&&(f=-f,d=-d,m=-m,g=-g,_=-_);let p=1-a;if(_<.9995){let v=Math.acos(_),S=Math.sin(v);p=Math.sin(p*v)/S,a=Math.sin(a*v)/S,l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+g*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+g*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zd=class Zd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ym.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ym.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zf.copy(this).projectOnVector(t),this.sub(zf)}reflect(t){return this.sub(zf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zd.prototype.isVector3=!0;var B=Zd,zf=new B,Ym=new or,$d=class $d{constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=i[0],_=i[3],p=i[6],v=i[1],S=i[4],y=i[7],b=i[2],w=i[5],x=i[8];return s[0]=o*g+a*v+l*b,s[3]=o*_+a*S+l*w,s[6]=o*p+a*y+l*x,s[1]=c*g+h*v+u*b,s[4]=c*_+h*S+u*w,s[7]=c*p+h*y+u*x,s[2]=f*g+d*v+m*b,s[5]=f*_+d*S+m*w,s[8]=f*p+d*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=f*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kf.makeScale(t,e)),this}rotate(t){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kf.makeRotation(-t)),this}translate(t,e){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};$d.prototype.isMatrix3=!0;var Wt=$d,kf=new Wt,Zm=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$m=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vv(){let r={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Se&&(i.r=Ar(i.r),i.g=Ar(i.g),i.b=Ar(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(i.r=Io(i.r),i.g=Io(i.g),i.b=Io(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Dr?Ga:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ka]:{primaries:t,whitePoint:n,transfer:Ga,toXYZ:Zm,fromXYZ:$m,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Zm,fromXYZ:$m,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),r}var le=Vv();function Ar(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Io(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var po,ah=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{po===void 0&&(po=No("canvas")),po.width=t.width,po.height=t.height;let i=po.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=po}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ar(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ar(e[n]/255)*255):e[n]=Ar(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hv=0,Fo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Gf(i[o].image)):s.push(Gf(i[o]))}else s=Gf(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Gf(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?ah.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Wv=0,Vf=new B,Dn=class r extends sr{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Ci,i=Ci,s=Xn,o=Ir,a=Qi,l=ri,c=r.DEFAULT_ANISOTROPY,h=Dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=ls(),this.name="",this.source=new Fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vf).x}get height(){return this.source.getSize(Vf).y}get depth(){return this.source.getSize(Vf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rh:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case sh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rh:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case sh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Ad;Dn.DEFAULT_ANISOTROPY=1;var Jd=class Jd{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],_=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-_)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+_)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(d+1)/2,b=(p+1)/2,w=(h+f)/4,x=(u+g)/4,M=(m+_)/4;return S>y&&S>b?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=w/n,s=x/n):y>b?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=w/i,s=M/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=x/s,i=M/s),this.set(n,i,s,e),this}let v=Math.sqrt((_-m)*(_-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(_-m)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jd.prototype.isVector4=!0;var Me=Jd,lh=class extends sr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Dn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Fo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends lh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ha=class extends Dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ch=class extends Dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ph=class Ph{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,m,g,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,g,_)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,g,_){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ph().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/mo.setFromMatrixColumn(t,0).length(),s=1/mo.setFromMatrixColumn(t,1).length(),o=1/mo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f+g*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f-g*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xv,t,qv)}lookAt(t,e,n){let i=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Zr.crossVectors(n,di),Zr.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Zr.crossVectors(n,di)),Zr.normalize(),Mc.crossVectors(di,Zr),i[0]=Zr.x,i[4]=Mc.x,i[8]=di.x,i[1]=Zr.y,i[5]=Mc.y,i[9]=di.y,i[2]=Zr.z,i[6]=Mc.z,i[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],_=n[10],p=n[14],v=n[3],S=n[7],y=n[11],b=n[15],w=i[0],x=i[4],M=i[8],C=i[12],A=i[1],L=i[5],D=i[9],k=i[13],I=i[2],G=i[6],V=i[10],U=i[14],K=i[3],H=i[7],P=i[11],j=i[15];return s[0]=o*w+a*A+l*I+c*K,s[4]=o*x+a*L+l*G+c*H,s[8]=o*M+a*D+l*V+c*P,s[12]=o*C+a*k+l*U+c*j,s[1]=h*w+u*A+f*I+d*K,s[5]=h*x+u*L+f*G+d*H,s[9]=h*M+u*D+f*V+d*P,s[13]=h*C+u*k+f*U+d*j,s[2]=m*w+g*A+_*I+p*K,s[6]=m*x+g*L+_*G+p*H,s[10]=m*M+g*D+_*V+p*P,s[14]=m*C+g*k+_*U+p*j,s[3]=v*w+S*A+y*I+b*K,s[7]=v*x+S*L+y*G+b*H,s[11]=v*M+S*D+y*V+b*P,s[15]=v*C+S*k+y*U+b*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],g=t[7],_=t[11],p=t[15],v=l*d-c*f,S=a*d-c*u,y=a*f-l*u,b=o*d-c*h,w=o*f-l*h,x=o*u-a*h;return e*(g*v-_*S+p*y)-n*(m*v-_*b+p*w)+i*(m*S-g*b+p*x)-s*(m*y-g*w+_*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(s*h-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],g=t[13],_=t[14],p=t[15],v=e*a-n*o,S=e*l-i*o,y=e*c-s*o,b=n*l-i*a,w=n*c-s*a,x=i*c-s*l,M=h*g-u*m,C=h*_-f*m,A=h*p-d*m,L=u*_-f*g,D=u*p-d*g,k=f*p-d*_,I=v*k-S*D+y*L+b*A-w*C+x*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/I;return t[0]=(a*k-l*D+c*L)*G,t[1]=(i*D-n*k-s*L)*G,t[2]=(g*x-_*w+p*b)*G,t[3]=(f*w-u*x-d*b)*G,t[4]=(l*A-o*k-c*C)*G,t[5]=(e*k-i*A+s*C)*G,t[6]=(_*y-m*x-p*S)*G,t[7]=(h*x-f*y+d*S)*G,t[8]=(o*D-a*A+c*M)*G,t[9]=(n*A-e*D-s*M)*G,t[10]=(m*w-g*y+p*v)*G,t[11]=(u*y-h*w-d*v)*G,t[12]=(a*C-o*L-l*M)*G,t[13]=(e*L-n*C+i*M)*G,t[14]=(g*S-m*b-_*v)*G,t[15]=(h*b-u*S+f*v)*G,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,m=s*u,g=o*h,_=o*u,p=a*u,v=l*c,S=l*h,y=l*u,b=n.x,w=n.y,x=n.z;return i[0]=(1-(g+p))*b,i[1]=(d+y)*b,i[2]=(m-S)*b,i[3]=0,i[4]=(d-y)*w,i[5]=(1-(f+p))*w,i[6]=(_+v)*w,i[7]=0,i[8]=(m+S)*x,i[9]=(_-v)*x,i[10]=(1-(f+g))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=mo.set(i[0],i[1],i[2]).length(),a=mo.set(i[4],i[5],i[6]).length(),l=mo.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Xi.copy(this);let c=1/o,h=1/a,u=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,e.setFromRotationMatrix(Xi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=Ri,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),m,g;if(l)m=s/(o-s),g=o*s/(o-s);else if(a===Ri)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Do)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Ri,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),m,g;if(l)m=1/(o-s),g=o/(o-s);else if(a===Ri)m=-2/(o-s),g=-(o+s)/(o-s);else if(a===Do)m=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ph.prototype.isMatrix4=!0;var fe=Ph,mo=new B,Xi=new fe,Xv=new B(0,0,0),qv=new B(1,1,1),Zr=new B,Mc=new B,di=new B,Jm=new fe,Km=new or,ar=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Km.setFromEuler(this),this.setFromQuaternion(Km,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ar.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yv=0,jm=new B,go=new or,Mr=new fe,bc=new B,Pa=new B,Zv=new B,$v=new or,Qm=new B(1,0,0),tg=new B(0,1,0),eg=new B(0,0,1),ng={type:"added"},Jv={type:"removed"},_o={type:"childadded",child:null},Hf={type:"childremoved",child:null},tn=class r extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new B,e=new ar,n=new or,i=new B(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new Wt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return go.setFromAxisAngle(t,e),this.quaternion.multiply(go),this}rotateOnWorldAxis(t,e){return go.setFromAxisAngle(t,e),this.quaternion.premultiply(go),this}rotateX(t){return this.rotateOnAxis(Qm,t)}rotateY(t){return this.rotateOnAxis(tg,t)}rotateZ(t){return this.rotateOnAxis(eg,t)}translateOnAxis(t,e){return jm.copy(t).applyQuaternion(this.quaternion),this.position.add(jm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qm,t)}translateY(t){return this.translateOnAxis(tg,t)}translateZ(t){return this.translateOnAxis(eg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bc.copy(t):bc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mr.lookAt(Pa,bc,this.up):Mr.lookAt(bc,Pa,this.up),this.quaternion.setFromRotationMatrix(Mr),i&&(Mr.extractRotation(i.matrixWorld),go.setFromRotationMatrix(Mr),this.quaternion.premultiply(go.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ng),_o.child=t,this.dispatchEvent(_o),_o.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jv),Hf.child=t,this.dispatchEvent(Hf),Hf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ng),_o.child=t,this.dispatchEvent(_o),_o.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,t,Zv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,$v,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new B(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ze=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kv={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let _=e.getJointPose(g,n),p=this._getHandJoint(c,g);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},c0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$r={h:0,s:0,l:0},wc={h:0,s:0,l:0};function Wf(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=zd(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Wf(o,s,t+1/3),this.g=Wf(o,s,t),this.b=Wf(o,s,t-1/3)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e=yn){function n(s){s!==void 0&&parseFloat(s)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let n=c0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}copyLinearToSRGB(t){return this.r=Io(t.r),this.g=Io(t.g),this.b=Io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return le.workingToColorSpace(Ln.copy(this),t),Math.round(Kt(Ln.r*255,0,255))*65536+Math.round(Kt(Ln.g*255,0,255))*256+Math.round(Kt(Ln.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,i=Ln.g,s=Ln.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=yn){le.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,i=Ln.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL($r),this.setHSL($r.h+t,$r.s+e,$r.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($r),t.getHSL(wc);let n=Ba($r.h,wc.h,e),i=Ba($r.s,wc.s,e),s=Ba($r.l,wc.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new qt;qt.NAMES=c0;var Rr=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ar,this.environmentIntensity=1,this.environmentRotation=new ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qi=new B,br=new B,Xf=new B,wr=new B,xo=new B,vo=new B,ig=new B,qf=new B,Yf=new B,Zf=new B,$f=new Me,Jf=new Me,Kf=new Me,Qr=class r{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qi.subVectors(t,e),i.cross(qi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){qi.subVectors(i,e),br.subVectors(n,e),Xf.subVectors(t,e);let o=qi.dot(qi),a=qi.dot(br),l=qi.dot(Xf),c=br.dot(br),h=br.dot(Xf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,wr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wr.x),l.addScaledVector(o,wr.y),l.addScaledVector(a,wr.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return $f.setScalar(0),Jf.setScalar(0),Kf.setScalar(0),$f.fromBufferAttribute(t,e),Jf.fromBufferAttribute(t,n),Kf.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector($f,s.x),o.addScaledVector(Jf,s.y),o.addScaledVector(Kf,s.z),o}static isFrontFacing(t,e,n,i){return qi.subVectors(n,e),br.subVectors(t,e),qi.cross(br).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),br.subVectors(this.a,this.b),qi.cross(br).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;xo.subVectors(i,n),vo.subVectors(s,n),qf.subVectors(t,n);let l=xo.dot(qf),c=vo.dot(qf);if(l<=0&&c<=0)return e.copy(n);Yf.subVectors(t,i);let h=xo.dot(Yf),u=vo.dot(Yf);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(xo,o);Zf.subVectors(t,s);let d=xo.dot(Zf),m=vo.dot(Zf);if(m>=0&&d<=m)return e.copy(s);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(vo,a);let _=h*m-d*u;if(_<=0&&u-h>=0&&d-m>=0)return ig.subVectors(s,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(ig,a);let p=1/(_+g+f);return o=g*p,a=f*p,e.copy(n).addScaledVector(xo,o).addScaledVector(vo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yi):Yi.fromBufferAttribute(s,o),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tc.copy(n.boundingBox)),Tc.applyMatrix4(t.matrixWorld),this.union(Tc)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ia),Ec.subVectors(this.max,Ia),yo.subVectors(t.a,Ia),So.subVectors(t.b,Ia),Mo.subVectors(t.c,Ia),Jr.subVectors(So,yo),Kr.subVectors(Mo,So),As.subVectors(yo,Mo);let e=[0,-Jr.z,Jr.y,0,-Kr.z,Kr.y,0,-As.z,As.y,Jr.z,0,-Jr.x,Kr.z,0,-Kr.x,As.z,0,-As.x,-Jr.y,Jr.x,0,-Kr.y,Kr.x,0,-As.y,As.x,0];return!jf(e,yo,So,Mo,Ec)||(e=[1,0,0,0,1,0,0,0,1],!jf(e,yo,So,Mo,Ec))?!1:(Ac.crossVectors(Jr,Kr),e=[Ac.x,Ac.y,Ac.z],jf(e,yo,So,Mo,Ec))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tr=[new B,new B,new B,new B,new B,new B,new B,new B],Yi=new B,Tc=new qn,yo=new B,So=new B,Mo=new B,Jr=new B,Kr=new B,As=new B,Ia=new B,Ec=new B,Ac=new B,Cs=new B;function jf(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Cs.fromArray(r,s);let a=i.x*Math.abs(Cs.x)+i.y*Math.abs(Cs.y)+i.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qe=new B,Cc=new Vt,jv=0,Pi=class extends sr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fd,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=t!==void 0?xu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cc.fromBufferAttribute(this,e),Cc.applyMatrix3(t),this.setXY(e,Cc.x,Cc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vd(t,this.array)}};var Xa=class extends Pi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qa=class extends Pi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Pi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qv=new qn,La=new B,Qf=new B,ii=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qv.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(La,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(Qf)),this.expandByPoint(La.copy(t.center).sub(Qf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ty=0,Ai=new fe,td=new tn,bo=new B,pi=new qn,Da=new qn,pn=new B,an=class r extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tv(t)?qa:Xa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,n){return Ai.makeTranslation(t,e,n),this.applyMatrix4(Ai),this}scale(t,e,n){return Ai.makeScale(t,e,n),this.applyMatrix4(Ai),this}lookAt(t){return td.lookAt(t),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Da.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(pi.min,Da.min),pi.expandByPoint(pn),pn.addVectors(pi.max,Da.max),pi.expandByPoint(pn)):(pi.expandByPoint(Da.min),pi.expandByPoint(Da.max))}pi.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)pn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(pn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(bo.fromBufferAttribute(t,c),pn.add(bo)),i=Math.max(i,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new B,l[C]=new B;let h=new B,u=new B,f=new B,d=new Vt,m=new Vt,g=new Vt,_=new B,p=new B;function v(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),d.fromBufferAttribute(s,C),m.fromBufferAttribute(s,A),g.fromBufferAttribute(s,L),u.sub(h),f.sub(h),m.sub(d),g.sub(d);let D=1/(m.x*g.y-g.x*m.y);isFinite(D)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(D),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(D),a[C].add(_),a[A].add(_),a[L].add(_),l[C].add(p),l[A].add(p),l[L].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,A=S.length;C<A;++C){let L=S[C],D=L.start,k=L.count;for(let I=D,G=D+k;I<G;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new B,b=new B,w=new B,x=new B;function M(C){w.fromBufferAttribute(i,C),x.copy(w);let A=a[C];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),b.crossVectors(x,A);let D=b.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,A=n.count;C<A;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new B,s=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),g=t.getX(f+1),_=t.getX(f+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let g=0,_=l.length;g<_;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Pi(f,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},hh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fd,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rg(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=ls()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Wn=new B,$i=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?xu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Pi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vd(t,this.data.array)}},ed=new B,ey=new B,ny=new Wt,Zi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ed.subVectors(n,e).cross(ey.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ed),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ny.getNormalMatrix(t),i=this.coplanarPoint(ed).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},iy=0,Ii=class extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=qo,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vd,this.blendDst=yd,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$c,this.stencilZFail=$c,this.stencilZPass=$c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Er=new B,nd=new B,Rc=new B,Pc=new B,zo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Er)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Er.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Er.copy(this.origin).addScaledVector(this.direction,e),Er.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){nd.copy(t).add(e).multiplyScalar(.5),Rc.copy(e).sub(t).normalize(),Pc.copy(this.origin).sub(nd);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Rc),a=Pc.dot(this.direction),l=-Pc.dot(Rc),c=Pc.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(nd).addScaledVector(Rc,f),d}intersectSphere(t,e){if(t.radius<0)return null;Er.subVectors(t.center,this.origin);let n=Er.dot(this.direction),i=Er.dot(Er)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Er)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,g=e.y-o.y,_=e.z-o.z,p=n.x-o.x,v=n.y-o.y,S=n.z-o.z,y=Math.abs(l),b=Math.abs(c),w=Math.abs(h),x,M,C,A,L,D,k,I,G,V,U,K;if(y>=b&&y>=w?(C=l,D=u,G=m,K=p,l>=0?(x=c,M=h,A=f,L=d,k=g,I=_,V=v,U=S):(x=h,M=c,A=d,L=f,k=_,I=g,V=S,U=v)):b>=w?(C=c,D=f,G=g,K=v,c>=0?(x=h,M=l,A=d,L=u,k=_,I=m,V=S,U=p):(x=l,M=h,A=u,L=d,k=m,I=_,V=p,U=S)):(C=h,D=d,G=_,K=S,h>=0?(x=l,M=c,A=u,L=f,k=m,I=g,V=p,U=v):(x=c,M=l,A=f,L=u,k=g,I=m,V=v,U=p)),C===0)return null;let H=x/C,P=M/C,j=1/C,pt=A-H*D,It=L-P*D,Z=k-H*G,lt=I-P*G,vt=V-H*K,bt=U-P*K,F=vt*lt-bt*Z,rt=pt*bt-It*vt,St=Z*It-lt*pt;if(i){if(F<0||rt<0||St<0)return null}else if((F<0||rt<0||St<0)&&(F>0||rt>0||St>0))return null;let at=F+rt+St;if(at===0)return null;let Ct=j*(F*D+rt*G+St*K);return(at>0?Ct<0:Ct>0)?null:this.at(Ct/at,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},uh=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sg=new fe,Rs=new zo,Ic=new ii,og=new B,Lc=new B,Dc=new B,Nc=new B,id=new B,Uc=new B,ag=new B,Oc=new B,Xt=class extends tn{constructor(t=new an,e=new uh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Uc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(id.fromBufferAttribute(u,t),o?Uc.addScaledVector(id,h):Uc.addScaledVector(id.sub(e),h))}e.add(Uc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(s),Rs.copy(t.ray).recast(t.near),!(Ic.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Ic,og)===null||Rs.origin.distanceToSquared(og)>(t.far-t.near)**2))&&(sg.copy(s).invert(),Rs.copy(t.ray).applyMatrix4(sg),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let _=f[m],p=o[_.materialIndex],v=Math.max(_.start,d.start),S=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let y=v,b=S;y<b;y+=3){let w=a.getX(y),x=a.getX(y+1),M=a.getX(y+2);i=Fc(this,p,t,n,c,h,u,w,x,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let _=m,p=g;_<p;_+=3){let v=a.getX(_),S=a.getX(_+1),y=a.getX(_+2);i=Fc(this,o,t,n,c,h,u,v,S,y),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let _=f[m],p=o[_.materialIndex],v=Math.max(_.start,d.start),S=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let y=v,b=S;y<b;y+=3){let w=y,x=y+1,M=y+2;i=Fc(this,p,t,n,c,h,u,w,x,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let _=m,p=g;_<p;_+=3){let v=_,S=_+1,y=_+2;i=Fc(this,o,t,n,c,h,u,v,S,y),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}}};function ry(r,t,e,n,i,s,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===os,a),l===null)return null;Oc.copy(a),Oc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Oc);return c<e.near||c>e.far?null:{distance:c,point:Oc.clone(),object:r}}function Fc(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Lc),r.getVertexPosition(l,Dc),r.getVertexPosition(c,Nc);let h=ry(r,t,e,n,Lc,Dc,Nc,ag);if(h){let u=new B;Qr.getBarycoord(ag,Lc,Dc,Nc,u),i&&(h.uv=Qr.getInterpolatedAttribute(i,a,l,c,u,new Vt)),s&&(h.uv1=Qr.getInterpolatedAttribute(s,a,l,c,u,new Vt)),o&&(h.normal=Qr.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};Qr.getNormal(Lc,Dc,Nc,f.normal),h.face=f,h.barycoord=u}return h}var Ya=class extends Dn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=gn,h=gn,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Za=class extends Pi{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wo=new fe,lg=new fe,Bc=[],cg=new qn,sy=new fe,Na=new Xt,Ua=new ii,$a=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wo),cg.copy(t.boundingBox).applyMatrix4(wo),this.boundingBox.union(cg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wo),Ua.copy(t.boundingSphere).applyMatrix4(wo),this.boundingSphere.union(Ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(n),t.ray.intersectsSphere(Ua)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,wo),lg.multiplyMatrices(n,wo),Na.matrixWorld=lg,Na.raycast(t,Bc);for(let o=0,a=Bc.length;o<a;o++){let l=Bc[o];l.instanceId=s,l.object=this,e.push(l)}Bc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ya(new Float32Array(i*this.count),i,this.count,Bh,Di));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ps=new ii,oy=new Vt(.5,.5),zc=new B,ts=class{constructor(t=new Zi,e=new Zi,n=new Zi,i=new Zi,s=new Zi,o=new Zi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],g=s[9],_=s[10],p=s[11],v=s[12],S=s[13],y=s[14],b=s[15];if(i[0].setComponents(c-o,d-h,p-m,b-v).normalize(),i[1].setComponents(c+o,d+h,p+m,b+v).normalize(),i[2].setComponents(c+a,d+u,p+g,b+S).normalize(),i[3].setComponents(c-a,d-u,p-g,b-S).normalize(),n)i[4].setComponents(l,f,_,y).normalize(),i[5].setComponents(c-l,d-f,p-_,b-y).normalize();else if(i[4].setComponents(c-l,d-f,p-_,b-y).normalize(),e===Ri)i[5].setComponents(c+l,d+f,p+_,b+y).normalize();else if(e===Do)i[5].setComponents(l,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=oy.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(zc.x=i.normal.x>0?t.max.x:t.min.x,zc.y=i.normal.y>0?t.max.y:t.min.y,zc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hg=new fe,fh=class r{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];hg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new ts),n[i].setFromProjectionMatrix(hg,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ts),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var ko=class extends Ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},dh=new B,ph=new B,ug=new fe,Oa=new zo,kc=new ii,rd=new B,fg=new B,mh=class extends tn{constructor(t=new an,e=new ko){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)dh.fromBufferAttribute(e,i-1),ph.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=dh.distanceTo(ph);t.setAttribute("lineDistance",new de(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(i),kc.radius+=s,t.ray.intersectsSphere(kc)===!1)return;ug.copy(i).invert(),Oa.copy(t.ray).applyMatrix4(ug);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,_=m-1;g<_;g+=c){let p=h.getX(g),v=h.getX(g+1),S=Gc(this,t,Oa,l,p,v,g);S&&e.push(S)}if(this.isLineLoop){let g=h.getX(m-1),_=h.getX(d),p=Gc(this,t,Oa,l,g,_,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,_=m-1;g<_;g+=c){let p=Gc(this,t,Oa,l,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){let g=Gc(this,t,Oa,l,m-1,d,m-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Gc(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(dh.fromBufferAttribute(a,i),ph.fromBufferAttribute(a,s),e.distanceSqToSegment(dh,ph,rd,fg)>n)return;rd.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(rd);if(!(c<t.near||c>t.far))return{distance:c,point:fg.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var dg=new B,pg=new B,Ja=class extends mh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)dg.fromBufferAttribute(e,i),pg.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dg.distanceTo(pg);t.setAttribute("lineDistance",new de(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Go=class extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mg=new fe,ud=new zo,Vc=new ii,Hc=new B,Ka=class extends tn{constructor(t=new an,e=new Go){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vc.copy(n.boundingSphere),Vc.applyMatrix4(i),Vc.radius+=s,t.ray.intersectsSphere(Vc)===!1)return;mg.copy(i).invert(),ud.copy(t.ray).applyMatrix4(mg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,g=d;m<g;m++){let _=c.getX(m);Hc.fromBufferAttribute(u,_),gg(Hc,_,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,g=d;m<g;m++)Hc.fromBufferAttribute(u,m),gg(Hc,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function gg(r,t,e,n,i,s,o){let a=ud.distanceSqToPoint(r);if(a<e){let l=new B;ud.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ja=class extends Dn{constructor(t=[],e=Bs,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qa=class extends Dn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pr=class extends Dn{constructor(t,e,n=Ki,i,s,o,a=gn,l=gn,c,h=Cr,u=1){if(h!==Cr&&h!==Lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},tl=class extends Pr{constructor(t,e=Ki,n=Bs,i,s,o=gn,a=gn,l,c=Cr){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},el=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Nn=class r extends an{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function m(g,_,p,v,S,y,b,w,x,M,C){let A=y/x,L=b/M,D=y/2,k=b/2,I=w/2,G=x+1,V=M+1,U=0,K=0,H=new B;for(let P=0;P<V;P++){let j=P*L-k;for(let pt=0;pt<G;pt++){let It=pt*A-D;H[g]=It*v,H[_]=j*S,H[p]=I,c.push(H.x,H.y,H.z),H[g]=0,H[_]=0,H[p]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(pt/x),u.push(1-P/M),U+=1}}for(let P=0;P<M;P++)for(let j=0;j<x;j++){let pt=f+j+G*P,It=f+j+G*(P+1),Z=f+(j+1)+G*(P+1),lt=f+(j+1)+G*P;l.push(pt,It,lt),l.push(It,Z,lt),K+=6}a.addGroup(d,K,C),d+=K,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var nl=class r extends an{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new B,h=new Vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Li=class r extends an{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,g=[],_=n/2,p=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function v(){let y=new B,b=new B,w=0,x=(e-t)/n;for(let M=0;M<=s;M++){let C=[],A=M/s,L=A*(e-t)+t;for(let D=0;D<=i;D++){let k=D/i,I=k*l+a,G=Math.sin(I),V=Math.cos(I);b.x=L*G,b.y=-A*n+_,b.z=L*V,u.push(b.x,b.y,b.z),y.set(G,x,V).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-A),C.push(m++)}g.push(C)}for(let M=0;M<i;M++)for(let C=0;C<s;C++){let A=g[C][M],L=g[C+1][M],D=g[C+1][M+1],k=g[C][M+1];(t>0||C!==0)&&(h.push(A,L,k),w+=3),(e>0||C!==s-1)&&(h.push(L,D,k),w+=3)}c.addGroup(p,w,0),p+=w}function S(y){let b=m,w=new Vt,x=new B,M=0,C=y===!0?t:e,A=y===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,_*A,0),f.push(0,A,0),d.push(.5,.5),m++;let L=m;for(let D=0;D<=i;D++){let I=D/i*l+a,G=Math.cos(I),V=Math.sin(I);x.x=C*V,x.y=_*A,x.z=C*G,u.push(x.x,x.y,x.z),f.push(0,A,0),w.x=G*.5+.5,w.y=V*.5*A+.5,d.push(w.x,w.y),m++}for(let D=0;D<i;D++){let k=b+D,I=L+D;y===!0?h.push(I,I+1,k):h.push(I+1,I,k),M+=3}c.addGroup(p,M,y===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var il=class r extends an{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Kt(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,f=new Vt,d=new B,m=new B,g=new B,_=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:_=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-_,d.z=p*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:_=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-_,d.z=p*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(m)}for(let v=0;v<=e;v++){let S=n+v*h*i,y=Math.sin(S),b=Math.cos(S);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*b,o.push(u.x,u.y,u.z),f.x=v/e,f.y=w/(t.length-1),a.push(f.x,f.y);let x=l[3*w+0]*y,M=l[3*w+1],C=l[3*w+0]*b;c.push(x,M,C)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let y=S+v*t.length,b=y,w=y+t.length,x=y+t.length+1,M=y+1;s.push(b,w,M),s.push(x,M,w)}this.setIndex(s),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Ji=class r extends an{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],g=[],_=[];for(let p=0;p<h;p++){let v=p*f-o;for(let S=0;S<c;S++){let y=S*u-s;m.push(y,-v,0),g.push(0,0,1),_.push(S/a),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let S=v+c*p,y=v+c*(p+1),b=v+1+c*(p+1),w=v+1+c*p;d.push(S,y,w),d.push(y,b,w)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Vo=class r extends an{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,d=[],m=[],g=[],_=[];for(let p=0;p<=n;p++){let v=[],S=p/n,y=o+S*a,b=t*Math.cos(y),w=Math.sqrt(t*t-b*b),x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let C=M/e,A=i+C*s;u.x=-w*Math.cos(A),u.y=b,u.z=w*Math.sin(A),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),_.push(C+x,1-S),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let S=h[p][v+1],y=h[p][v],b=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&d.push(S,y,w),(p!==n-1||l<Math.PI)&&d.push(y,b,w)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rl=class extends an{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new B,s=new B;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let m=f,g=f+d;m<g;m+=3)for(let _=0;_<3;_++){let p=a.getX(m+_),v=a.getX(m+(_+1)%3);i.fromBufferAttribute(o,p),s.fromBufferAttribute(o,v),_g(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),s.fromBufferAttribute(o,u),_g(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new de(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function _g(r,t,e){let n=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var sl=class extends Ii{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ks(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(xg(i))i.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(xg(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Un(r){let t={};for(let e=0;e<r.length;e++){let n=ks(r[e]);for(let i in n)t[i]=n[i]}return t}function xg(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function ay(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Hd(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Tl={clone:ks,merge:Un},ly=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ly,this.fragmentShader=cy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=ay(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},gh=class extends Yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gi=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ol=class extends gi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ls=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.combine=Ih,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_h=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xh=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function To(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Wc(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var es=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vh=class extends es{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ld,endingEnd:ld}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case cd:s=t,a=2*e-n;break;case hd:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cd:o=t,l=2*n-e;break;case hd:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),g=m*m,_=g*m,p=-f*_+2*f*g-f*m,v=(1+f)*_+(-1.5-2*f)*g+(-.5+f)*m+1,S=(-1-d)*_+(1.5+d)*g+.5*m,y=d*_-d*g;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+v*o[c+b]+S*o[l+b]+y*o[u+b];return s}},yh=class extends es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Sh=class extends es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Mh=class extends es{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(i-e),g=1-m;for(let _=0;_!==a;++_)s[_]=o[c+_]*g+o[l+_]*m;return s}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let g=o[c+m],_=o[l+m],p=d*f+m*2,v=u[p],S=u[p+1],y=t*f+m*2,b=h[y],w=h[y+1],x=uy(n,e,v,b,i);s[m]=h0(x,g,S,w,_)}return s}};function h0(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function hy(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function uy(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=h0(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=hy(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var _i=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=To(e,this.TimeBufferType),this.values=To(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:To(t.times,Array),values:To(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Wc(t.settings)&&(n.settings={inTangents:To(t.settings.inTangents,Array),outTangents:To(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case oh:e=this.InterpolantFactoryMethodLinear;break;case Zc:e=this.InterpolantFactoryMethodSmooth;break;case ad:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return oh;case this.InterpolantFactoryMethodSmooth:return Zc;case this.InterpolantFactoryMethodBezier:return ad}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Wc(this.settings)&&(vg(this.settings.inTangents,t),vg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Wc(this.settings)&&(yg(this.settings.inTangents,t),yg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Gt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Ev(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Zc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[f+m]||g!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Wc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function vg(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function yg(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=oh;var ns=class extends _i{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=za;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends _i{constructor(t,e,n,i){super(t,e,n,i)}};bh.prototype.ValueTypeName="color";var wh=class extends _i{constructor(t,e,n,i){super(t,e,n,i)}};wh.prototype.ValueTypeName="number";var Th=class extends es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)or.slerpFlat(s,0,o,c-a,o,c,l);return s}},al=class extends _i{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}};al.prototype.ValueTypeName="quaternion";al.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends _i{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=za;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends _i{constructor(t,e,n,i){super(t,e,n,i)}};Eh.prototype.ValueTypeName="vector";var Jc={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(Sg(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!Sg(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Sg(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ah=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},u0=new Ah,Ho=class{constructor(t){this.manager=t!==void 0?t:u0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo=new WeakMap,Ch=class extends Ho{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Jc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=Eo.get(o);u===void 0&&(u=[],Eo.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=No("img");function l(){h(),e&&e(this);let u=Eo.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Eo.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),Jc.remove(`image:${t}`);let f=Eo.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Eo.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Jc.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ll=class extends Ho{constructor(t){super(t)}load(t,e,n,i){let s=new Dn,o=new Ch(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},Wo=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ds=class extends Wo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},sd=new fe,Mg=new B,bg=new B,cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mg),bg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){sd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(sd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===Do||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(sd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xc=new B,qc=new or,rr=new B,hl=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xc,qc,rr),rr.x===1&&rr.y===1&&rr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xc,qc,rr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Xc,qc,rr),rr.x===1&&rr.y===1&&rr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xc,qc,rr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},jr=new B,wg=new Vt,Tg=new Vt,mn=class extends hl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jr.x,jr.y).multiplyScalar(-t/jr.z),jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jr.x,jr.y).multiplyScalar(-t/jr.z)}getViewSize(t,e){return this.getViewBounds(t,wg,Tg),e.subVectors(Tg,wg)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fd=class extends cl{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},ul=class extends Wo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fl=class extends hl{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dd=class extends cl{constructor(){super(new fl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends Wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new dd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var dl=class extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ao=-90,Co=1,Xo=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mn(Ao,Co,t,e);i.layers=this.layers,this.add(i);let s=new mn(Ao,Co,t,e);s.layers=this.layers,this.add(s);let o=new mn(Ao,Co,t,e);o.layers=this.layers,this.add(o);let a=new mn(Ao,Co,t,e);a.layers=this.layers,this.add(a);let l=new mn(Ao,Co,t,e);l.layers=this.layers,this.add(l);let c=new mn(Ao,Co,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Rh=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wd="\\[\\]\\.:\\/",fy=new RegExp("["+Wd+"]","g"),Xd="[^"+Wd+"]",dy="[^"+Wd.replace("\\.","")+"]",py=/((?:WC+[\/:])*)/.source.replace("WC",Xd),my=/(WCOD+)?/.source.replace("WCOD",dy),gy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xd),_y=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xd),xy=new RegExp("^"+py+my+gy+_y+"$"),vy=["material","materials","bones","map"],pd=class{constructor(t,e,n){let i=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fy,"")}static parseTrackName(t){let e=xy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);vy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=pd;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sA=new Float32Array(1);var rs=class extends hh{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Kd=class Kd{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};Kd.prototype.isMatrix2=!0;var md=Kd;var Eg=new B,Yc=new B,Ro=new B,Po=new B,od=new B,yy=new B,Sy=new B,pl=class{constructor(t=new B,e=new B){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Eg.subVectors(t,this.start),Yc.subVectors(this.end,this.start);let n=Yc.dot(Yc);if(n===0)return 0;let s=Yc.dot(Eg)/n;return e&&(s=Kt(s,0,1)),s}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=yy,n=Sy){let i=10000000000000001e-32,s,o,a=this.start,l=t.start,c=this.end,h=t.end;Ro.subVectors(c,a),Po.subVectors(h,l),od.subVectors(a,l);let u=Ro.dot(Ro),f=Po.dot(Po),d=Po.dot(od);if(u<=i&&f<=i)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(u<=i)s=0,o=d/f,o=Kt(o,0,1);else{let m=Ro.dot(od);if(f<=i)o=0,s=Kt(-m/u,0,1);else{let g=Ro.dot(Po),_=u*f-g*g;_!==0?s=Kt((g*d-m*f)/_,0,1):s=0,o=(g*s+d)/f,o<0?(o=0,s=Kt(-m/u,0,1)):o>1&&(o=1,s=Kt((g-m)/u,0,1))}}return e.copy(a).addScaledVector(Ro,s),n.copy(l).addScaledVector(Po,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function qd(r,t,e,n){let i=My(n);switch(e){case Ld:return r*t;case Bh:return r*t/i.components*i.byteLength;case zh:return r*t/i.components*i.byteLength;case as:return r*t*2/i.components*i.byteLength;case kh:return r*t*2/i.components*i.byteLength;case Dd:return r*t*3/i.components*i.byteLength;case Qi:return r*t*4/i.components*i.byteLength;case Gh:return r*t*4/i.components*i.byteLength;case _l:case xl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case vl:case yl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Hh:case Xh:return Math.max(r,16)*Math.max(t,8)/4;case Vh:case Wh:return Math.max(r,8)*Math.max(t,8)/2;case qh:case Yh:case $h:case Jh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Zh:case Sl:case Kh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case jh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case tu:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case eu:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case nu:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case iu:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ru:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case su:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ou:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case au:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case lu:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case cu:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case hu:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case uu:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case fu:case du:case pu:return Math.ceil(r/4)*Math.ceil(t/4)*16;case mu:case gu:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ml:case _u:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function My(r){switch(r){case ri:case Cd:return{byteLength:1,components:1};case $o:case Rd:case ji:return{byteLength:2,components:1};case Oh:case Fh:return{byteLength:2,components:4};case Ki:case Uh:case Di:return{byteLength:4,components:1};case Pd:case Id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function D0(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function wy(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Ty=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ey=`#ifdef USE_ALPHAHASH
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
#endif`,Ay=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ry=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Py=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iy=`#ifdef USE_AOMAP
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
#endif`,Ly=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dy=`#ifdef USE_BATCHING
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
#endif`,Ny=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Oy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,By=`#ifdef USE_IRIDESCENCE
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
#endif`,zy=`#ifdef USE_BUMPMAP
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
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zy=`#define PI 3.141592653589793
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
} // validated`,$y=`vec3 transformedNormal = objectNormal;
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
#endif`,Jy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ky=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tS="gl_FragColor = linearToOutputTexel( gl_FragColor );",eS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nS=`#ifdef USE_ENVMAP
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
#endif`,iS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rS=`#ifdef USE_ENVMAP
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
#endif`,sS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oS=`#ifdef USE_ENVMAP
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
#endif`,aS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uS=`#ifdef USE_GRADIENTMAP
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
}`,fS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gS=`#ifdef USE_ENVMAP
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
#endif`,_S=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SS=`PhysicalMaterial material;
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
#endif`,MS=`uniform sampler2D dfgLUT;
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
}`,bS=`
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
#endif`,wS=`#if defined( RE_IndirectDiffuse )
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
#endif`,TS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ES=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,AS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,CS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,IS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,LS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,DS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,NS=`#if defined( USE_POINTS_UV )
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
#endif`,US=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,FS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BS=`#if defined( USE_MORPHCOLORS )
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
#endif`,zS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kS=`#ifdef USE_MORPHTARGETS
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
#endif`,GS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,HS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,WS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,YS=`#ifdef USE_NORMALMAP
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
#endif`,ZS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$S=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,JS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,QS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cM=`float getShadowMask() {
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
}`,hM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uM=`#ifdef USE_SKINNING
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
#endif`,fM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dM=`#ifdef USE_SKINNING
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
#endif`,pM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_M=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xM=`#ifdef USE_TRANSMISSION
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
#endif`,vM=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TM=`uniform sampler2D t2D;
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
}`,EM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AM=`uniform float backgroundBlurriness;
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
}`,CM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`#include <common>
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
}`,IM=`#if DEPTH_PACKING == 3200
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
}`,LM=`#define DISTANCE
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
}`,DM=`#define DISTANCE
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
}`,NM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,UM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`uniform float scale;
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
}`,FM=`uniform vec3 diffuse;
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
}`,BM=`#include <common>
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
}`,zM=`uniform vec3 diffuse;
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
}`,kM=`#define LAMBERT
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
}`,GM=`#define LAMBERT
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
}`,VM=`#define MATCAP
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
}`,HM=`#define MATCAP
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
}`,WM=`#define NORMAL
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
}`,XM=`#define NORMAL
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
}`,qM=`#define PHONG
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
}`,YM=`#define PHONG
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
}`,ZM=`#define STANDARD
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
}`,$M=`#define STANDARD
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
}`,JM=`#define TOON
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
}`,KM=`#define TOON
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
}`,jM=`uniform float size;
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
}`,QM=`uniform vec3 diffuse;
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
}`,tb=`#include <common>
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
}`,eb=`uniform vec3 color;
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
}`,nb=`uniform float rotation;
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
}`,ib=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Ty,alphahash_pars_fragment:Ey,alphamap_fragment:Ay,alphamap_pars_fragment:Cy,alphatest_fragment:Ry,alphatest_pars_fragment:Py,aomap_fragment:Iy,aomap_pars_fragment:Ly,batching_pars_vertex:Dy,batching_vertex:Ny,begin_vertex:Uy,beginnormal_vertex:Oy,bsdfs:Fy,iridescence_fragment:By,bumpmap_pars_fragment:zy,clipping_planes_fragment:ky,clipping_planes_pars_fragment:Gy,clipping_planes_pars_vertex:Vy,clipping_planes_vertex:Hy,color_fragment:Wy,color_pars_fragment:Xy,color_pars_vertex:qy,color_vertex:Yy,common:Zy,defaultnormal_vertex:$y,displacementmap_pars_vertex:Jy,displacementmap_vertex:Ky,emissivemap_fragment:jy,emissivemap_pars_fragment:Qy,colorspace_fragment:tS,colorspace_pars_fragment:eS,envmap_fragment:nS,envmap_common_pars_fragment:iS,envmap_pars_fragment:rS,envmap_pars_vertex:sS,envmap_physical_pars_fragment:gS,envmap_vertex:oS,fog_vertex:aS,fog_pars_vertex:lS,fog_fragment:cS,fog_pars_fragment:hS,gradientmap_pars_fragment:uS,lightmap_pars_fragment:fS,lights_lambert_fragment:dS,lights_lambert_pars_fragment:pS,lights_pars_begin:mS,lights_toon_fragment:_S,lights_toon_pars_fragment:xS,lights_phong_fragment:vS,lights_phong_pars_fragment:yS,lights_physical_fragment:SS,lights_physical_pars_fragment:MS,lights_fragment_begin:bS,lights_fragment_maps:wS,lights_fragment_end:TS,lightprobes_pars_fragment:ES,logdepthbuf_fragment:AS,logdepthbuf_pars_fragment:CS,logdepthbuf_pars_vertex:RS,logdepthbuf_vertex:PS,map_fragment:IS,map_pars_fragment:LS,map_particle_fragment:DS,map_particle_pars_fragment:NS,metalnessmap_fragment:US,metalnessmap_pars_fragment:OS,morphinstance_vertex:FS,morphcolor_vertex:BS,morphnormal_vertex:zS,morphtarget_pars_vertex:kS,morphtarget_vertex:GS,normal_fragment_begin:VS,normal_fragment_maps:HS,normal_pars_fragment:WS,normal_pars_vertex:XS,normal_vertex:qS,normalmap_pars_fragment:YS,clearcoat_normal_fragment_begin:ZS,clearcoat_normal_fragment_maps:$S,clearcoat_pars_fragment:JS,iridescence_pars_fragment:KS,opaque_fragment:jS,packing:QS,premultiplied_alpha_fragment:tM,project_vertex:eM,dithering_fragment:nM,dithering_pars_fragment:iM,roughnessmap_fragment:rM,roughnessmap_pars_fragment:sM,shadowmap_pars_fragment:oM,shadowmap_pars_vertex:aM,shadowmap_vertex:lM,shadowmask_pars_fragment:cM,skinbase_vertex:hM,skinning_pars_vertex:uM,skinning_vertex:fM,skinnormal_vertex:dM,specularmap_fragment:pM,specularmap_pars_fragment:mM,tonemapping_fragment:gM,tonemapping_pars_fragment:_M,transmission_fragment:xM,transmission_pars_fragment:vM,uv_pars_fragment:yM,uv_pars_vertex:SM,uv_vertex:MM,worldpos_vertex:bM,background_vert:wM,background_frag:TM,backgroundCube_vert:EM,backgroundCube_frag:AM,cube_vert:CM,cube_frag:RM,depth_vert:PM,depth_frag:IM,distance_vert:LM,distance_frag:DM,equirect_vert:NM,equirect_frag:UM,linedashed_vert:OM,linedashed_frag:FM,meshbasic_vert:BM,meshbasic_frag:zM,meshlambert_vert:kM,meshlambert_frag:GM,meshmatcap_vert:VM,meshmatcap_frag:HM,meshnormal_vert:WM,meshnormal_frag:XM,meshphong_vert:qM,meshphong_frag:YM,meshphysical_vert:ZM,meshphysical_frag:$M,meshtoon_vert:JM,meshtoon_frag:KM,points_vert:jM,points_frag:QM,shadow_vert:tb,shadow_frag:eb,sprite_vert:nb,sprite_frag:ib},Et={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Zn={basic:{uniforms:Un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Un([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Un([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new qt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Un([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Un([Et.points,Et.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Un([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Un([Et.common,Et.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Un([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Un([Et.sprite,Et.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Un([Et.common,Et.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Un([Et.lights,Et.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Zn.physical={uniforms:Un([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var vu={r:0,b:0,g:0},rb=new fe,N0=new Wt;N0.set(-1,0,0,0,1,0,0,0,1);function sb(r,t,e,n,i,s){let o=new qt(0),a=i===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let y=v.backgroundBlurriness>0;S=t.get(S,y)}return S}function m(v){let S=!1,y=d(v);y===null?_(o,a):y&&y.isColor&&(_(y,1),S=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(v,S){let y=d(S);y&&y.isCubeTexture?(c===void 0&&(c=new Xt(new Nn(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:ks(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rb.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(N0),c.material.toneMapped=le.getTransfer(y.colorSpace)!==Se,(h!==y||u!==y.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Xt(new Ji(2,2),new Yn({name:"BackgroundMaterial",uniforms:ks(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=le.getTransfer(y.colorSpace)!==Se,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function _(v,S){v.getRGB(vu,Hd(r)),e.buffers.color.setClear(vu.r,vu.g,vu.b,S,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,_(o,a)},render:m,addToRenderList:g,dispose:p}}function ob(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(L,D,k,I,G){let V=!1,U=u(L,I,k,D);s!==U&&(s=U,c(s.object)),V=d(L,I,k,G),V&&m(L,I,k,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(L,D,k,I),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function h(L){return r.deleteVertexArray(L)}function u(L,D,k,I){let G=I.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let U=L.isInstancedMesh===!0?L.id:0,K=V[U];K===void 0&&(K={},V[U]=K);let H=K[k.id];H===void 0&&(H={},K[k.id]=H);let P=H[G];return P===void 0&&(P=f(l()),H[G]=P),P}function f(L){let D=[],k=[],I=[];for(let G=0;G<e;G++)D[G]=0,k[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:I,object:L,attributes:{},index:null}}function d(L,D,k,I){let G=s.attributes,V=D.attributes,U=0,K=k.getAttributes();for(let H in K)if(K[H].location>=0){let j=G[H],pt=V[H];if(pt===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(pt=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(pt=L.instanceColor)),j===void 0||j.attribute!==pt||pt&&j.data!==pt.data)return!0;U++}return s.attributesNum!==U||s.index!==I}function m(L,D,k,I){let G={},V=D.attributes,U=0,K=k.getAttributes();for(let H in K)if(K[H].location>=0){let j=V[H];j===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let pt={};pt.attribute=j,j&&j.data&&(pt.data=j.data),G[H]=pt,U++}s.attributes=G,s.attributesNum=U,s.index=I}function g(){let L=s.newAttributes;for(let D=0,k=L.length;D<k;D++)L[D]=0}function _(L){p(L,0)}function p(L,D){let k=s.newAttributes,I=s.enabledAttributes,G=s.attributeDivisors;k[L]=1,I[L]===0&&(r.enableVertexAttribArray(L),I[L]=1),G[L]!==D&&(r.vertexAttribDivisor(L,D),G[L]=D)}function v(){let L=s.newAttributes,D=s.enabledAttributes;for(let k=0,I=D.length;k<I;k++)D[k]!==L[k]&&(r.disableVertexAttribArray(k),D[k]=0)}function S(L,D,k,I,G,V,U){U===!0?r.vertexAttribIPointer(L,D,k,G,V):r.vertexAttribPointer(L,D,k,I,G,V)}function y(L,D,k,I){g();let G=I.attributes,V=k.getAttributes(),U=D.defaultAttributeValues;for(let K in V){let H=V[K];if(H.location>=0){let P=G[K];if(P===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(P=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(P=L.instanceColor)),P!==void 0){let j=P.normalized,pt=P.itemSize,It=t.get(P);if(It===void 0)continue;let Z=It.buffer,lt=It.type,vt=It.bytesPerElement,bt=lt===r.INT||lt===r.UNSIGNED_INT||P.gpuType===Uh;if(P.isInterleavedBufferAttribute){let F=P.data,rt=F.isInterleavedBuffer===!0?F.stride:F.itemSize,St=P.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let at=0;at<H.locationSize;at++)p(H.location+at,F.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let at=0;at<H.locationSize;at++)_(H.location+at);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let at=0;at<H.locationSize;at++)S(H.location+at,pt/H.locationSize,lt,j,rt*vt,(St+pt/H.locationSize*at)*vt,bt)}else{if(P.isInstancedBufferAttribute){for(let F=0;F<H.locationSize;F++)p(H.location+F,P.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let F=0;F<H.locationSize;F++)_(H.location+F);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let F=0;F<H.locationSize;F++)S(H.location+F,pt/H.locationSize,lt,j,pt*vt,pt/H.locationSize*F*vt,bt)}}else if(U!==void 0){let j=U[K];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(H.location,j);break;case 3:r.vertexAttrib3fv(H.location,j);break;case 4:r.vertexAttrib4fv(H.location,j);break;default:r.vertexAttrib1fv(H.location,j)}}}}v()}function b(){C();for(let L in n){let D=n[L];for(let k in D){let I=D[k];for(let G in I){let V=I[G];for(let U in V)h(V[U].object),delete V[U];delete I[G]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let k in D){let I=D[k];for(let G in I){let V=I[G];for(let U in V)h(V[U].object),delete V[U];delete I[G]}}delete n[L.id]}function x(L){for(let D in n){let k=n[D];for(let I in k){let G=k[I];if(G[L.id]===void 0)continue;let V=G[L.id];for(let U in V)h(V[U].object),delete V[U];delete G[L.id]}}}function M(L){for(let D in n){let k=n[D],I=L.isInstancedMesh===!0?L.id:0,G=k[I];if(G!==void 0){for(let V in G){let U=G[V];for(let K in U)h(U[K].object),delete U[K];delete G[V]}delete k[I],Object.keys(k).length===0&&delete n[D]}}}function C(){A(),o=!0,s!==i&&(s=i,c(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:_,disableUnusedAttributes:v}}function ab(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function lb(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Qi&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ri&&x!==Di&&!M&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),_=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:w}}function cb(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Zi,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,_=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!_)s?h(null):c();else{let v=s?0:n,S=v*4,y=p.clippingState||null;l.value=y,y=h(m,f,S,d);for(let b=0;b!==S;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let g=u!==null?u.length:0,_=null;if(g!==0){if(_=l.value,m!==!0||_===null){let p=d+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(_===null||_.length<p)&&(_=new Float32Array(p));for(let S=0,y=d;S!==g;++S,y+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(_,y),_[y+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,_}}var Cl=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ja(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Nn(5,5,5),s=new Yn({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Os});s.uniforms.tEquirect.value=e;let o=new Xt(i,s),a=e.minFilter;return e.minFilter===Ir&&(e.minFilter=Xn),new Xo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},f0=256,hb=3,ub=20,U0=256,O0=16,fb=3,db=new B,pb=new qt,Ko=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xo(1,10,null),this._boxMesh=new Xt(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=db}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(pb));let _=new Xo(n,i,h);return _.position.copy(a),_.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(f0,kd(t))}_fromTexture(t,e){t.mapping===Bs||t.mapping===Zo?this._setSize(t.image.length===0?f0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=d0(t,!1,!1),n=Math.log2(t)-hb;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=d0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Bs||t.mapping===Zo?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=p0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mb(),this._integrationMaterial=gb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/O0);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-fb)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(U0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_b());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}};function d0(r,t,e){return new Cl(r,{minFilter:Ir,generateMipmaps:t,type:ji,colorSpace:ka,depthBuffer:e})}function Rl(r,t,e){return new Yn({name:r,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:ln,blending:Os,depthTest:!1,depthWrite:!1})}function mb(){return Rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${U0}u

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
	`)}function gb(){return Rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O0}},`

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
	`)}function _b(){return Rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ub}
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
	`)}function p0(){return Rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function m0(){return Rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xb(r){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===Lh||d===Dh)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let g=new Cl(m.height);return g.fromEquirectangularTexture(r,f),t.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Lh||d===Dh,g=d===Bs||d===Zo;if(m||g){let _=e.get(f),p=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ko(r)),_=m?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),_.texture;if(_!==void 0)return _.texture;{let v=f.image;return m&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new Ko(r)),_=m?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),f.addEventListener("dispose",h),_.texture):null}}}return f}function a(f,d){return d===Lh?f.mapping=Bs:d===Dh&&(f.mapping=Zo),f}function l(f){let d=0,m=6;for(let g=0;g<m;g++)f[g]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function vb(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Is("WebGLRenderer: "+n+" extension not supported."),i}}}function yb(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let _ in m.attributes)t.remove(m.attributes[_]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let g=s.get(m);g&&(t.remove(g),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(m){let g=m.attributes;for(let _ in g)t.update(g[_],r.ARRAY_BUFFER)}function u(m){let g=m.index,_=m.attributes.position,p=0;if(_===void 0)return;let v=g!==null?g.array.length:_.array.length/3-1,S=_.count>=65535?qa:Xa,y=new S(Math.ceil(v/3)*6,1),b=y.array;if(g!==null){let x=g.array;p=g.version;for(let M=0,C=0;M<v;M+=3){let A=x[M+0],L=x[M+1],D=x[M+2];b[C++]=A,b[C++]=L,b[C++]=L,b[C++]=D,b[C++]=D,b[C++]=A}}else{p=_.version;for(let x=0,M=0;x<v;x+=3){let C=x+0,A=x+1,L=x+2;b[M++]=C,b[M++]=A,b[M++]=A,b[M++]=L,b[M++]=L,b[M++]=C}}y.version=p;let w=s.get(m);w&&t.remove(w),s.set(m,y)}function f(m){let g=s.get(m);if(g){let _=m.index;_!==null&&g.version<_.version&&u(m)}else u(m);return s.get(m)}function d(){for(let m in i){let g=i[m].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Sb(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(r.drawElementsInstanced(n,f,s,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,d);let g=0;for(let _=0;_<d;_++)g+=f[_];e.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mb(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function bb(r,t,e){let n=new WeakMap,i=new Me;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),g===!0&&(S=3);let y=a.attributes.position.count*S,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*b*4*u),x=new Ha(w,y,b,u);x.type=Di,x.needsUpdate=!0;let M=S*4;for(let A=0;A<u;A++){let L=_[A],D=p[A],k=v[A],I=y*b*4*A;for(let G=0;G<L.count;G++){let V=G*M;d===!0&&(i.fromBufferAttribute(L,G),w[I+V+0]=i.x,w[I+V+1]=i.y,w[I+V+2]=i.z,w[I+V+3]=0),m===!0&&(i.fromBufferAttribute(D,G),w[I+V+4]=i.x,w[I+V+5]=i.y,w[I+V+6]=i.z,w[I+V+7]=0),g===!0&&(i.fromBufferAttribute(k,G),w[I+V+8]=i.x,w[I+V+9]=i.y,w[I+V+10]=i.z,w[I+V+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:x,size:new Vt(y,b)},n.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function wb(r,t,e,n,i){let s=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Tb={[Sd]:"LINEAR_TONE_MAPPING",[Md]:"REINHARD_TONE_MAPPING",[bd]:"CINEON_TONE_MAPPING",[ml]:"ACES_FILMIC_TONE_MAPPING",[Td]:"AGX_TONE_MAPPING",[Ed]:"NEUTRAL_TONE_MAPPING",[wd]:"CUSTOM_TONE_MAPPING"};function Eb(r,t,e,n,i,s){let o=new mi(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new an;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let u=new gh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xt(h,u),d=new fl(-1,1,1,-1,0,1),m=null,g=null,_=!1,p,v=null,S=[],y=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),l!==null&&l.setSize(b,w);for(let x=0;x<S.length;x++){let M=S[x];M.setSize&&M.setSize(b,w)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let w=o.width,x=o.height;S.length>0&&a===null&&(a=new mi(w,x,{type:ji,depthBuffer:!1,stencilBuffer:!1}),l=new mi(w,x,{type:ji,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&S.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Pr(w,x),s===!0&&(c.format=Lr,c.type=zs)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<S.length;C++){let A=S[C];A.setSize&&A.setSize(w,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,w){if(_||b.toneMapping===cr&&S.length===0)return!1;if(v=w,w!==null){let x=w.width,M=w.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return y===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=cr,!0},this.hasRenderPass=function(){return y},this.end=function(b,w){b.toneMapping=p,_=!0;let x=o,M=a;for(let C=0;C<S.length;C++){let A=S[C];A.enabled!==!1&&(A.render(b,M,x,w),A.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(m!==b.outputColorSpace||g!==b.toneMapping){m=b.outputColorSpace,g=b.toneMapping,u.defines={},le.getTransfer(m)===Se&&(u.defines.SRGB_TRANSFER="");let C=Tb[g];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(f,d),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var F0=new Dn,B0=new Pr(1,1),z0=new tl(1),k0=new Ha,G0=new ch,V0=new ja,g0=[],_0=[],x0=new Float32Array(16),v0=new Float32Array(9),y0=new Float32Array(4);function Qo(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=g0[i];if(s===void 0&&(s=new Float32Array(i),g0[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function cn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function hn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Su(r,t){let e=_0[t];e===void 0&&(e=new Int32Array(t),_0[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Ab(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Cb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;r.uniform2fv(this.addr,t),hn(e,t)}}function Rb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;r.uniform3fv(this.addr,t),hn(e,t)}}function Pb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;r.uniform4fv(this.addr,t),hn(e,t)}}function Ib(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;y0.set(n),r.uniformMatrix2fv(this.addr,!1,y0),hn(e,n)}}function Lb(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;v0.set(n),r.uniformMatrix3fv(this.addr,!1,v0),hn(e,n)}}function Db(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;x0.set(n),r.uniformMatrix4fv(this.addr,!1,x0),hn(e,n)}}function Nb(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Ub(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;r.uniform2iv(this.addr,t),hn(e,t)}}function Ob(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;r.uniform3iv(this.addr,t),hn(e,t)}}function Fb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;r.uniform4iv(this.addr,t),hn(e,t)}}function Bb(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function zb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;r.uniform2uiv(this.addr,t),hn(e,t)}}function kb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;r.uniform3uiv(this.addr,t),hn(e,t)}}function Gb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;r.uniform4uiv(this.addr,t),hn(e,t)}}function Mu(r){return r.version===0&&(r.compareFunction=Od,r.needsUpdate=!0),r}function Vb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Mu(B0):s=F0,e.setTexture2D(t||s,i)}function Hb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||G0,i)}function Wb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Mu(z0):s=V0,e.setTextureCube(t||s,i)}function Xb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||k0,i)}function qb(r){switch(r){case 5126:return Ab;case 35664:return Cb;case 35665:return Rb;case 35666:return Pb;case 35674:return Ib;case 35675:return Lb;case 35676:return Db;case 5124:case 35670:return Nb;case 35667:case 35671:return Ub;case 35668:case 35672:return Ob;case 35669:case 35673:return Fb;case 5125:return Bb;case 36294:return zb;case 36295:return kb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Hb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return Xb}}function Yb(r,t){r.uniform1fv(this.addr,t)}function Zb(r,t){let e=Qo(t,this.size,2);r.uniform2fv(this.addr,e)}function $b(r,t){let e=Qo(t,this.size,3);r.uniform3fv(this.addr,e)}function Jb(r,t){let e=Qo(t,this.size,4);r.uniform4fv(this.addr,e)}function Kb(r,t){let e=Qo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function jb(r,t){let e=Qo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Qb(r,t){let e=Qo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function t1(r,t){r.uniform1iv(this.addr,t)}function e1(r,t){r.uniform2iv(this.addr,t)}function n1(r,t){r.uniform3iv(this.addr,t)}function i1(r,t){r.uniform4iv(this.addr,t)}function r1(r,t){r.uniform1uiv(this.addr,t)}function s1(r,t){r.uniform2uiv(this.addr,t)}function o1(r,t){r.uniform3uiv(this.addr,t)}function a1(r,t){r.uniform4uiv(this.addr,t)}function l1(r,t,e){let n=this.cache,i=t.length,s=Su(e,i);cn(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Mu(B0):o=F0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function c1(r,t,e){let n=this.cache,i=t.length,s=Su(e,i);cn(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||G0,s[o])}function h1(r,t,e){let n=this.cache,i=t.length,s=Su(e,i);cn(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Mu(z0):o=V0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function u1(r,t,e){let n=this.cache,i=t.length,s=Su(e,i);cn(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||k0,s[o])}function f1(r){switch(r){case 5126:return Yb;case 35664:return Zb;case 35665:return $b;case 35666:return Jb;case 35674:return Kb;case 35675:return jb;case 35676:return Qb;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return r1;case 36294:return s1;case 36295:return o1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}var tp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qb(e.type)}},ep=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f1(e.type)}},np=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},jd=/(\w+)(\])?(\[|\.)?/g;function S0(r,t){r.seq.push(t),r.map[t.id]=t}function d1(r,t,e){let n=r.name,i=n.length;for(jd.lastIndex=0;;){let s=jd.exec(n),o=jd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){S0(e,c===void 0?new tp(a,r,t):new ep(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new np(a),S0(e,u)),e=u}}}var Jo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);d1(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function M0(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var p1=37297,m1=0;function g1(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var b0=new Wt;function _1(r){le._getMatrix(b0,le.workingColorSpace,r);let t=`mat3( ${b0.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(r)){case Ga:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function w0(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+g1(r.getShaderSource(t),a)}else return s}function x1(r,t){let e=_1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var v1={[Sd]:"Linear",[Md]:"Reinhard",[bd]:"Cineon",[ml]:"ACESFilmic",[Td]:"AgX",[Ed]:"Neutral",[wd]:"Custom"};function y1(r,t){let e=v1[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yu=new B;function S1(){le.getLuminanceCoefficients(yu);let r=yu.x.toFixed(4),t=yu.y.toFixed(4),e=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function b1(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function w1(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Al(r){return r!==""}function T0(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(r){return r.replace(T1,E1)}function E1(r,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ip(e)}var A1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function A0(r){return r.replace(A1,C1)}function C1(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function C0(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var R1={[Us]:"SHADOWMAP_TYPE_PCF",[ss]:"SHADOWMAP_TYPE_VSM"};function P1(r){return R1[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var I1={[Zo]:"ENVMAP_MODE_REFRACTION"};function L1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":I1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D1={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[Zg]:"ENVMAP_BLENDING_MIX",[$g]:"ENVMAP_BLENDING_ADD"};function N1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":D1[r.combine]||"ENVMAP_BLENDING_NONE"}function U1(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=P1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L1(e),u=N1(e),f=M1(e),d=b1(s),m=i.createProgram(),g,_,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Al).join(`
`),g.length>0&&(g+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Al).join(`
`),_.length>0&&(_+=`
`)):(g=[C0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),_=[C0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cr?"#define TONE_MAPPING":"",e.toneMapping!==cr?te.tonemapping_pars_fragment:"",e.toneMapping!==cr?y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,x1("linearToOutputTexel",e.outputColorSpace),S1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Al).join(`
`)),o=ip(o),o=T0(o,e),o=E0(o,e),a=ip(a),a=T0(a,e),a=E0(a,e),o=A0(o),a=A0(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["#define varying in",e.glslVersion===Bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=p+g+o,S=p+_+a,y=M0(i,i.VERTEX_SHADER,v),b=M0(i,i.FRAGMENT_SHADER,S);i.attachShader(m,y),i.attachShader(m,b),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function w(A){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(m)||"",D=i.getShaderInfoLog(y)||"",k=i.getShaderInfoLog(b)||"",I=L.trim(),G=D.trim(),V=k.trim(),U=!0,K=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,y,b);else{let H=w0(i,y,"vertex"),P=w0(i,b,"fragment");Gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+H+`
`+P)}else I!==""?zt("WebGLProgram: Program Info Log:",I):(G===""||V==="")&&(K=!1);K&&(A.diagnostics={runnable:U,programLog:I,vertexShader:{log:G,prefix:g},fragmentShader:{log:V,prefix:_}})}i.deleteShader(y),i.deleteShader(b),x=new Jo(i,m),M=w1(i,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(m,p1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}var O1=0,rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sp(t),e.set(t,n)),n}},sp=class{constructor(t){this.id=O1++,this.code=t,this.usedTimes=0}};function F1(r){return r===as||r===Sl||r===Ml}function B1(r,t,e,n,i,s){let o=new Wa,a=new rp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,C,A,L,D){let k=A.fog,I=L.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=t.get(x.envMap||G,V),K=f[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let P=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,j=P!==void 0?P.length:0,pt=0;I.morphAttributes.position!==void 0&&(pt=1),I.morphAttributes.normal!==void 0&&(pt=2),I.morphAttributes.color!==void 0&&(pt=3);let It,Z,lt,vt;if(K){let it=Zn[K];It=it.vertexShader,Z=it.fragmentShader}else{It=x.vertexShader,Z=x.fragmentShader;let it=a.getVertexShaderStage(x),Rt=a.getFragmentShaderStage(x);a.update(x,it,Rt),lt=it.id,vt=Rt.id}let bt=r.getRenderTarget(),F=r.state.buffers.depth.getReversed(),rt=L.isInstancedMesh===!0,St=L.isBatchedMesh===!0,at=!!x.map,Ct=!!x.matcap,At=!!U,Lt=At&&U.isPMREMTexture===!0,Yt=!!x.aoMap,Zt=!!x.lightMap,$=!!x.bumpMap&&x.wireframe===!1,jt=!!x.normalMap,Te=!!x.displacementMap,ve=!!x.emissiveMap,Qt=!!x.metalnessMap,Ge=!!x.roughnessMap,Ye=x.anisotropy>0,z=x.clearcoat>0,ge=x.diffuseRoughness>0,he=x.dispersion>0,Ht=x.retroreflectivity>0,mt=x.iridescence>0,pe=x.sheen>0,Ft=x.transmission>0,kt=Ye&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,T=z&&!!x.clearcoatNormalMap,X=z&&!!x.clearcoatRoughnessMap,ct=ge&&!!x.diffuseRoughnessMap,st=mt&&!!x.iridescenceMap,dt=mt&&!!x.iridescenceThicknessMap,yt=pe&&!!x.sheenColorMap,q=pe&&!!x.sheenRoughnessMap,et=!!x.specularMap,ft=!!x.specularColorMap,N=!!x.specularIntensityMap,tt=Ft&&!!x.transmissionMap,Q=Ft&&!!x.thicknessMap,gt=!!x.gradientMap,ut=!!x.alphaMap,_t=x.alphaTest>0,ht=!!x.alphaHash,xt=!!x.extensions,ot=cr;x.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(ot=r.toneMapping);let nt=Lt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Mt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:It,fragmentShader:Z,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:vt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:St,batchingColor:St&&L._colorsTexture!==null,instancing:rt,instancingColor:rt&&L.instanceColor!==null,instancingMorph:rt&&L.morphTexture!==null,outputColorSpace:bt===null?r.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:at,matcap:Ct,envMap:At,envMapMode:At&&U.mapping,envMapPMREM:Lt,envMapMaxLod:Lt?nt.length-1:null,envMapSize:Lt?nt[0].width:null,aoMap:Yt,lightMap:Zt,bumpMap:$,normalMap:jt,displacementMap:Te,emissiveMap:ve,normalMapObjectSpace:jt&&x.normalMapType===jg,normalMapTangentSpace:jt&&x.normalMapType===bl,packedNormalMap:jt&&x.normalMapType===bl&&F1(x.normalMap.format),metalnessMap:Qt,roughnessMap:Ge,anisotropy:Ye,anisotropyMap:kt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:ge,diffuseRoughnessMap:ct,dispersion:he,retroreflection:Ht,iridescence:mt,iridescenceMap:st,iridescenceThicknessMap:dt,sheen:pe,sheenColorMap:yt,sheenRoughnessMap:q,specularMap:et,specularColorMap:ft,specularIntensityMap:N,transmission:Ft,transmissionMap:tt,thicknessMap:Q,gradientMap:gt,opaque:x.transparent===!1&&x.blending===qo&&x.alphaToCoverage===!1,alphaMap:ut,alphaTest:_t,alphaHash:ht,combine:x.combine,mapUv:at&&d(x.map.channel),aoMapUv:Yt&&d(x.aoMap.channel),lightMapUv:Zt&&d(x.lightMap.channel),bumpMapUv:$&&d(x.bumpMap.channel),normalMapUv:jt&&d(x.normalMap.channel),displacementMapUv:Te&&d(x.displacementMap.channel),emissiveMapUv:ve&&d(x.emissiveMap.channel),metalnessMapUv:Qt&&d(x.metalnessMap.channel),roughnessMapUv:Ge&&d(x.roughnessMap.channel),anisotropyMapUv:kt&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(x.sheenRoughnessMap.channel),specularMapUv:et&&d(x.specularMap.channel),specularColorMapUv:ft&&d(x.specularColorMap.channel),specularIntensityMapUv:N&&d(x.specularIntensityMap.channel),transmissionMapUv:tt&&d(x.transmissionMap.channel),thicknessMapUv:Q&&d(x.thicknessMap.channel),alphaMapUv:ut&&d(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(jt||Ye),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(at||ut),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&jt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:F,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:pt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(it=>it.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:ot,decodeVideoTexture:at&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:ve&&x.emissiveMap.isVideoTexture===!0&&le.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===lr,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&x.extensions.multiDraw===!0||St)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function g(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(_(M,x),p(M,x),M.push(r.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function _(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let M=f[x.type],C;if(M){let A=Zn[M];C=Tl.clone(A.uniforms)}else C=x.uniforms;return C}function S(x,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new U1(r,M,x,i),c.push(C),h.set(M,C)),C}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:w}}function z1(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function k1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function R0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function P0(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,g,_,p){let v=r[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},r[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=o(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=_,v.group=p),t++,v}function l(f,d,m,g,_,p,v){v.reversedDepth===!0&&(_=-_);let S=a(f,d,m,g,_,p);m.transmission>0?n.push(S):m.transparent===!0?i.push(S):e.push(S)}function c(f,d,m,g,_,p){let v=a(f,d,m,g,_,p);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||k1),n.length>1&&n.sort(d||R0),i.length>1&&i.sort(d||R0)}function u(){for(let f=t,d=r.length;f<d;f++){let m=r[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:h}}function G1(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new P0,r.set(n,[o])):i>=s.length?(o=new P0,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function V1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new qt};break;case"SpotLight":e={position:new B,direction:new B,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new B,halfWidth:new B,halfHeight:new B};break}return r[t.id]=e,e}}}function H1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var W1=0;function X1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function q1(r){let t=new V1,e=H1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let i=new B,s=new fe,o=new fe;function a(c){let h=0,u=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,m=0,g=0,_=0,p=0,v=0,S=0,y=0,b=0,w=0,x=0,M=0,C=0,A=0;c.sort(X1);for(let D=0,k=c.length;D<k;D++){let I=c[D],G=I.color,V=I.intensity,U=I.distance,K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===as?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=G.r*V,u+=G.g*V,f+=G.b*V;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],V);A++}else if(I.isSunLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let P=I.shadow,j=e.get(I);j.shadowIntensity=P.intensity,j.shadowBias=P.bias,j.shadowNormalBias=P.normalBias,j.shadowRadius=P.radius,j.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=K;let pt=P.getViewportCount();for(let It=0;It<pt;It++)n.sunShadowMatrix[g+It]=P.getMatrix(It),n.sunShadowCascade[g+It]=P._cascadeData[It];g+=pt,m++}n.sun[d]=H,d++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let P=I.shadow,j=e.get(I);j.shadowIntensity=P.intensity,j.shadowBias=P.bias,j.shadowNormalBias=P.normalBias,j.shadowRadius=P.radius,j.shadowMapSize=P.mapSize,n.directionalShadow[_]=j,n.directionalShadowMap[_]=K,n.directionalShadowMatrix[_]=I.shadow.matrix,b++}n.directional[_]=H,_++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(G).multiplyScalar(V),H.distance=U,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[v]=H;let P=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,P.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=P.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=P.intensity,j.shadowBias=P.bias,j.shadowNormalBias=P.normalBias,j.shadowRadius=P.radius,j.shadowMapSize=P.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=K,x++}v++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(G).multiplyScalar(V),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=H,S++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let P=I.shadow,j=e.get(I);j.shadowIntensity=P.intensity,j.shadowBias=P.bias,j.shadowNormalBias=P.normalBias,j.shadowRadius=P.radius,j.shadowMapSize=P.mapSize,j.shadowCameraNear=P.camera.near,j.shadowCameraFar=P.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=I.shadow.matrix,w++}n.point[p]=H,p++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(V),H.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[y]=H,y++}}S>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==_||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==S||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==b||L.numPointShadows!==w||L.numSpotShadows!==x||L.numSpotMaps!==M||L.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=_,n.spot.length=v,n.rectArea.length=S,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,L.sunLength=d,L.directionalLength=_,L.pointLength=p,L.spotLength=v,L.rectAreaLength=S,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=b,L.numPointShadows=w,L.numSpotShadows=x,L.numSpotMaps=M,L.numLightProbes=A,n.version=W1++)}function l(c,h){let u=0,f=0,d=0,m=0,g=0,_=0,p=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),f++}else if(y.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let b=n.hemi[_];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function I0(r){let t=new q1(r),e=[],n=[],i=[];function s(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Y1(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new I0(r),t.set(i,[a])):s>=o.length?(a=new I0(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$1=`uniform sampler2D shadow_pass;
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
}`,J1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],K1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],L0=new fe,El=new B,Qd=new B;function j1(r,t,e){let n=new ts,i=new Vt,s=new Vt,o=new Me,a=new _h,l=new xh,c={},h=e.maxTextureSize,u={[os]:ln,[ln]:os,[lr]:lr},f=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Z1,fragmentShader:$1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new an;m.setAttribute("position",new Pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Xt(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let p=this.type;this.render=function(w,x,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===Rg&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let C=r.getRenderTarget(),A=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Os),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=p!==this.type;k&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=w.length;I<G;I++){let V=w[I],U=V.shadow;if(U===void 0){zt("WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let K=U.getFrameExtents();i.multiply(K),s.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/K.x),i.x=s.x*K.x,U.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/K.y),i.y=s.y*K.y,U.mapSize.y=s.y));let H=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||k===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ss){if(V.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new mi(i.x,i.y,{format:as,type:ji,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),U.map.texture.name=V.name+".shadowMap",U.map.depthTexture=new Pr(i.x,i.y,Di),U.map.depthTexture.name=V.name+".shadowMapDepth",U.map.depthTexture.format=Cr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=gn,U.map.depthTexture.magFilter=gn}else V.isPointLight?(U.map=new Cl(i.x),U.map.depthTexture=new tl(i.x,Ki)):(U.map=new mi(i.x,i.y),U.map.depthTexture=new Pr(i.x,i.y,Ki)),U.map.depthTexture.name=V.name+".shadowMap",U.map.depthTexture.format=Cr,this.type===Us?(U.map.depthTexture.compareFunction=H?Ud:Nd,U.map.depthTexture.minFilter=Xn,U.map.depthTexture.magFilter=Xn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=gn,U.map.depthTexture.magFilter=gn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==i.x||U.map.height!==i.y)&&U.map.setSize(i.x,i.y);let P=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();V.isPointLight!==!0&&U.updateMatrices(V,M);let j=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let pt=0;pt<P;pt++){let It=U.getCamera(pt);if(V.isPointLight){let Z=U.camera,lt=U.matrix,vt=V.distance||Z.far;vt!==Z.far&&(Z.far=vt,Z.updateProjectionMatrix()),El.setFromMatrixPosition(V.matrixWorld),Z.position.copy(El),Qd.copy(Z.position),Qd.add(J1[pt]),Z.up.copy(K1[pt]),Z.lookAt(Qd),Z.updateMatrixWorld(),lt.makeTranslation(-El.x,-El.y,-El.z),L0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(L0,Z.coordinateSystem,Z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,pt),r.clear();else{pt===0&&(r.setRenderTarget(U.map),r.clear());let Z=U.getViewport(pt);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),D.viewport(o)}n=U.getFrustum(pt),y(x,M,It,V,j,this.type)}U.isPointLightShadow!==!0&&this.type===ss&&v(U,M),U.needsUpdate=!1}p=this.type,_.needsUpdate=!1,r.setRenderTarget(C,A,L)};function v(w,x){let M=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new mi(i.x,i.y,{format:as,type:ji}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(x,null,M,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(x,null,M,d,g,null)}function S(w,x,M,C){let A=null,L=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=A.uuid,k=x.uuid,I=c[D];I===void 0&&(I={},c[D]=I);let G=I[k];G===void 0&&(G=A.clone(),I[k]=G,x.addEventListener("dispose",b)),A=G}if(A.visible=x.visible,A.wireframe=x.wireframe,C===ss?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=r.properties.get(A);D.light=M}return A}function y(w,x,M,C,A,L){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===ss)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let I=t.update(w),G=w.material;if(Array.isArray(G)){let V=I.groups;for(let U=0,K=V.length;U<K;U++){let H=V[U],P=G[H.materialIndex];if(P&&P.visible){let j=S(w,P,C,L);w.onBeforeShadow(r,w,x,M,I,j,H),r.renderBufferDirect(M,null,I,j,w,H),w.onAfterShadow(r,w,x,M,I,j,H)}}}else if(G.visible){let V=S(w,G,C,L);w.onBeforeShadow(r,w,x,M,I,V,null),r.renderBufferDirect(M,null,I,V,w,null),w.onAfterShadow(r,w,x,M,I,V,null)}}let k=w.children;for(let I=0,G=k.length;I<G;I++)y(k[I],x,M,C,A,L)}function b(w){w.target.removeEventListener("dispose",b);for(let M in c){let C=c[M],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Q1(r,t){function e(){let N=!1,tt=new Me,Q=null,gt=new Me(0,0,0,0);return{setMask:function(ut){Q!==ut&&!N&&(r.colorMask(ut,ut,ut,ut),Q=ut)},setLocked:function(ut){N=ut},setClear:function(ut,_t,ht,xt,ot){ot===!0&&(ut*=xt,_t*=xt,ht*=xt),tt.set(ut,_t,ht,xt),gt.equals(tt)===!1&&(r.clearColor(ut,_t,ht,xt),gt.copy(tt))},reset:function(){N=!1,Q=null,gt.set(-1,0,0,0)}}}function n(){let N=!1,tt=!1,Q=null,gt=null,ut=null;return{setReversed:function(_t){if(tt!==_t){let ht=t.get("EXT_clip_control");_t?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),tt=_t;let xt=ut;ut=null,this.setClear(xt)}},getReversed:function(){return tt},setTest:function(_t){_t?F(r.DEPTH_TEST):rt(r.DEPTH_TEST)},setMask:function(_t){Q!==_t&&!N&&(r.depthMask(_t),Q=_t)},setFunc:function(_t){if(tt&&(_t=l0[_t]),gt!==_t){switch(_t){case Kc:r.depthFunc(r.NEVER);break;case jc:r.depthFunc(r.ALWAYS);break;case Qc:r.depthFunc(r.LESS);break;case Lo:r.depthFunc(r.LEQUAL);break;case th:r.depthFunc(r.EQUAL);break;case eh:r.depthFunc(r.GEQUAL);break;case nh:r.depthFunc(r.GREATER);break;case ih:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}gt=_t}},setLocked:function(_t){N=_t},setClear:function(_t){ut!==_t&&(ut=_t,tt&&(_t=1-_t),r.clearDepth(_t))},reset:function(){N=!1,Q=null,gt=null,ut=null,tt=!1}}}function i(){let N=!1,tt=null,Q=null,gt=null,ut=null,_t=null,ht=null,xt=null,ot=null;return{setTest:function(nt){N||(nt?F(r.STENCIL_TEST):rt(r.STENCIL_TEST))},setMask:function(nt){tt!==nt&&!N&&(r.stencilMask(nt),tt=nt)},setFunc:function(nt,Mt,it){(Q!==nt||gt!==Mt||ut!==it)&&(r.stencilFunc(nt,Mt,it),Q=nt,gt=Mt,ut=it)},setOp:function(nt,Mt,it){(_t!==nt||ht!==Mt||xt!==it)&&(r.stencilOp(nt,Mt,it),_t=nt,ht=Mt,xt=it)},setLocked:function(nt){N=nt},setClear:function(nt){ot!==nt&&(r.clearStencil(nt),ot=nt)},reset:function(){N=!1,tt=null,Q=null,gt=null,ut=null,_t=null,ht=null,xt=null,ot=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],g=null,_=!1,p=null,v=null,S=null,y=null,b=null,w=null,x=null,M=new qt(0,0,0),C=0,A=!1,L=null,D=null,k=null,I=null,G=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,K=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=K>=2);let P=null,j={},pt=r.getParameter(r.SCISSOR_BOX),It=r.getParameter(r.VIEWPORT),Z=new Me().fromArray(pt),lt=new Me().fromArray(It);function vt(N,tt,Q,gt){let ut=new Uint8Array(4),_t=r.createTexture();r.bindTexture(N,_t),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ht=0;ht<Q;ht++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(tt,0,r.RGBA,1,1,gt,0,r.RGBA,r.UNSIGNED_BYTE,ut):r.texImage2D(tt+ht,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ut);return _t}let bt={};bt[r.TEXTURE_2D]=vt(r.TEXTURE_2D,r.TEXTURE_2D,1),bt[r.TEXTURE_CUBE_MAP]=vt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[r.TEXTURE_2D_ARRAY]=vt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),bt[r.TEXTURE_3D]=vt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(r.DEPTH_TEST),o.setFunc(Lo),$(!1),jt(gd),F(r.CULL_FACE),Yt(Os);function F(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function rt(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function St(N,tt){return f[N]!==tt?(r.bindFramebuffer(N,tt),f[N]=tt,N===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=tt),N===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=tt),!0):!1}function at(N,tt){let Q=m,gt=!1;if(N){Q=d.get(tt),Q===void 0&&(Q=[],d.set(tt,Q));let ut=N.textures;if(Q.length!==ut.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,ht=ut.length;_t<ht;_t++)Q[_t]=r.COLOR_ATTACHMENT0+_t;Q.length=ut.length,gt=!0}}else Q[0]!==r.BACK&&(Q[0]=r.BACK,gt=!0);gt&&r.drawBuffers(Q)}function Ct(N){return g!==N?(r.useProgram(N),g=N,!0):!1}let At={[Fs]:r.FUNC_ADD,[Ig]:r.FUNC_SUBTRACT,[Lg]:r.FUNC_REVERSE_SUBTRACT};At[Dg]=r.MIN,At[Ng]=r.MAX;let Lt={[Ug]:r.ZERO,[Og]:r.ONE,[Fg]:r.SRC_COLOR,[vd]:r.SRC_ALPHA,[Hg]:r.SRC_ALPHA_SATURATE,[Gg]:r.DST_COLOR,[zg]:r.DST_ALPHA,[Bg]:r.ONE_MINUS_SRC_COLOR,[yd]:r.ONE_MINUS_SRC_ALPHA,[Vg]:r.ONE_MINUS_DST_COLOR,[kg]:r.ONE_MINUS_DST_ALPHA,[Wg]:r.CONSTANT_COLOR,[Xg]:r.ONE_MINUS_CONSTANT_COLOR,[qg]:r.CONSTANT_ALPHA,[Yg]:r.ONE_MINUS_CONSTANT_ALPHA};function Yt(N,tt,Q,gt,ut,_t,ht,xt,ot,nt){if(N===Os){_===!0&&(rt(r.BLEND),_=!1);return}if(_===!1&&(F(r.BLEND),_=!0),N!==Pg){if(N!==p||nt!==A){if((v!==Fs||b!==Fs)&&(r.blendEquation(r.FUNC_ADD),v=Fs,b=Fs),nt)switch(N){case qo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Yo:r.blendFunc(r.ONE,r.ONE);break;case _d:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Gt("WebGLState: Invalid blending: ",N);break}else switch(N){case qo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Yo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case _d:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xd:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",N);break}S=null,y=null,w=null,x=null,M.set(0,0,0),C=0,p=N,A=nt}return}ut=ut||tt,_t=_t||Q,ht=ht||gt,(tt!==v||ut!==b)&&(r.blendEquationSeparate(At[tt],At[ut]),v=tt,b=ut),(Q!==S||gt!==y||_t!==w||ht!==x)&&(r.blendFuncSeparate(Lt[Q],Lt[gt],Lt[_t],Lt[ht]),S=Q,y=gt,w=_t,x=ht),(xt.equals(M)===!1||ot!==C)&&(r.blendColor(xt.r,xt.g,xt.b,ot),M.copy(xt),C=ot),p=N,A=!1}function Zt(N,tt){N.side===lr?rt(r.CULL_FACE):F(r.CULL_FACE);let Q=N.side===ln;tt&&(Q=!Q),$(Q),N.blending===qo&&N.transparent===!1?Yt(Os):Yt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let gt=N.stencilWrite;a.setTest(gt),gt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ve(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?F(r.SAMPLE_ALPHA_TO_COVERAGE):rt(r.SAMPLE_ALPHA_TO_COVERAGE)}function $(N){L!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),L=N)}function jt(N){N!==Ag?(F(r.CULL_FACE),N!==D&&(N===gd?r.cullFace(r.BACK):N===Cg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):rt(r.CULL_FACE),D=N}function Te(N){N!==k&&(U&&r.lineWidth(N),k=N)}function ve(N,tt,Q){N?(F(r.POLYGON_OFFSET_FILL),(I!==tt||G!==Q)&&(I=tt,G=Q,o.getReversed()&&(tt=-tt,Q=-Q),r.polygonOffset(tt,Q))):rt(r.POLYGON_OFFSET_FILL)}function Qt(N){N?F(r.SCISSOR_TEST):rt(r.SCISSOR_TEST)}function Ge(N){N===void 0&&(N=r.TEXTURE0+V-1),P!==N&&(r.activeTexture(N),P=N)}function Ye(N,tt,Q){Q===void 0&&(P===null?Q=r.TEXTURE0+V-1:Q=P);let gt=j[Q];gt===void 0&&(gt={type:void 0,texture:void 0},j[Q]=gt),(gt.type!==N||gt.texture!==tt)&&(P!==Q&&(r.activeTexture(Q),P=Q),r.bindTexture(N,tt||bt[N]),gt.type=N,gt.texture=tt)}function z(){let N=j[P];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ge(){try{r.compressedTexImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function he(){try{r.compressedTexImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Ht(){try{r.texSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function mt(){try{r.texSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function pe(){try{r.compressedTexSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Ft(){try{r.compressedTexSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function kt(){try{r.texStorage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function R(){try{r.texStorage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function T(){try{r.texImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function X(){try{r.texImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function ct(N){return u[N]!==void 0?u[N]:r.getParameter(N)}function st(N,tt){u[N]!==tt&&(r.pixelStorei(N,tt),u[N]=tt)}function dt(N){Z.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function yt(N){lt.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),lt.copy(N))}function q(N,tt){let Q=c.get(tt);Q===void 0&&(Q=new WeakMap,c.set(tt,Q));let gt=Q.get(N);gt===void 0&&(gt=r.getUniformBlockIndex(tt,N.name),r.uniformBlockBinding(tt,gt,gt),Q.set(N,gt))}function et(N,tt,Q){let ut=c.get(tt).get(N);l[ut]!==Q&&(r.bindBufferBase(r.UNIFORM_BUFFER,ut,Q),l[ut]=Q)}function ft(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},P=null,j={},f={},l={},d=new WeakMap,m=[],g=null,_=!1,p=null,v=null,S=null,y=null,b=null,w=null,x=null,M=new qt(0,0,0),C=0,A=!1,L=null,D=null,k=null,I=null,G=null,Z.set(0,0,r.canvas.width,r.canvas.height),lt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:F,disable:rt,bindFramebuffer:St,drawBuffers:at,useProgram:Ct,setBlending:Yt,setMaterial:Zt,setFlipSided:$,setCullFace:jt,setLineWidth:Te,setPolygonOffset:ve,setScissorTest:Qt,activeTexture:Ge,bindTexture:Ye,unbindTexture:z,compressedTexImage2D:ge,compressedTexImage3D:he,texImage2D:T,texImage3D:X,pixelStorei:st,getParameter:ct,updateUBOMapping:q,uniformBlockBinding:et,texStorage2D:kt,texStorage3D:R,texSubImage2D:Ht,texSubImage3D:mt,compressedTexSubImage2D:pe,compressedTexSubImage3D:Ft,scissor:dt,viewport:yt,reset:ft}}function tw(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,g=new FinalizationRegistry(R=>m.delete(R)),_=!1;try{_=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,T){return _?new OffscreenCanvas(R,T):No("canvas")}function v(R,T,X){let ct=1,st=kt(R);if((st.width>X||st.height>X)&&(ct=X/Math.max(st.width,st.height)),ct<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let dt=Math.floor(ct*st.width),yt=Math.floor(ct*st.height);f===void 0&&(f=p(dt,yt));let q=T?p(dt,yt):f;return q.width=dt,q.height=yt,q.getContext("2d").drawImage(R,0,0,dt,yt),zt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+dt+"x"+yt+")."),q}else return"data"in R&&zt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),R;return R}function S(R){return R.generateMipmaps}function y(R){r.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(R,T,X,ct,st,dt=!1){if(R!==null){if(r[R]!==void 0)return r[R];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;ct&&(yt=t.get("EXT_texture_norm16"),yt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=T;if(T===r.RED&&(X===r.FLOAT&&(q=r.R32F),X===r.HALF_FLOAT&&(q=r.R16F),X===r.UNSIGNED_BYTE&&(q=r.R8),X===r.UNSIGNED_SHORT&&yt&&(q=yt.R16_EXT),X===r.SHORT&&yt&&(q=yt.R16_SNORM_EXT)),T===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(q=r.R8UI),X===r.UNSIGNED_SHORT&&(q=r.R16UI),X===r.UNSIGNED_INT&&(q=r.R32UI),X===r.BYTE&&(q=r.R8I),X===r.SHORT&&(q=r.R16I),X===r.INT&&(q=r.R32I)),T===r.RG&&(X===r.FLOAT&&(q=r.RG32F),X===r.HALF_FLOAT&&(q=r.RG16F),X===r.UNSIGNED_BYTE&&(q=r.RG8),X===r.UNSIGNED_SHORT&&yt&&(q=yt.RG16_EXT),X===r.SHORT&&yt&&(q=yt.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(q=r.RG8UI),X===r.UNSIGNED_SHORT&&(q=r.RG16UI),X===r.UNSIGNED_INT&&(q=r.RG32UI),X===r.BYTE&&(q=r.RG8I),X===r.SHORT&&(q=r.RG16I),X===r.INT&&(q=r.RG32I)),T===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(q=r.RGB8UI),X===r.UNSIGNED_SHORT&&(q=r.RGB16UI),X===r.UNSIGNED_INT&&(q=r.RGB32UI),X===r.BYTE&&(q=r.RGB8I),X===r.SHORT&&(q=r.RGB16I),X===r.INT&&(q=r.RGB32I)),T===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),X===r.UNSIGNED_INT&&(q=r.RGBA32UI),X===r.BYTE&&(q=r.RGBA8I),X===r.SHORT&&(q=r.RGBA16I),X===r.INT&&(q=r.RGBA32I)),T===r.RGB&&(X===r.UNSIGNED_SHORT&&yt&&(q=yt.RGB16_EXT),X===r.SHORT&&yt&&(q=yt.RGB16_SNORM_EXT),X===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),X===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),T===r.RGBA){let et=dt?Ga:le.getTransfer(st);X===r.FLOAT&&(q=r.RGBA32F),X===r.HALF_FLOAT&&(q=r.RGBA16F),X===r.UNSIGNED_BYTE&&(q=et===Se?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT&&yt&&(q=yt.RGBA16_EXT),X===r.SHORT&&yt&&(q=yt.RGBA16_SNORM_EXT),X===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(R,T){let X;return R?T===null||T===Ki||T===zs?X=r.DEPTH24_STENCIL8:T===Di?X=r.DEPTH32F_STENCIL8:T===$o&&(X=r.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ki||T===zs?X=r.DEPTH_COMPONENT24:T===Di?X=r.DEPTH_COMPONENT32F:T===$o&&(X=r.DEPTH_COMPONENT16),X}function M(R,T){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==gn&&R.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=new WeakRef(R);n.get(R).__ref=T,m.add(T),g.register(R,T,T)}function A(R){let T=n.get(R).__ref;T!==void 0&&(m.delete(T),g.unregister(T))}function L(R){k(R.target)}function D(R){I(R.target)}function k(R){R.removeEventListener("dispose",L),A(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",D),A(R),K(R)}function G(){for(let R of m){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):k(T))}m.clear(),u.clear()}function V(R){let T=n.get(R);if(T.__webglInit===void 0)return;let X=R.source,ct=d.get(X);if(ct){let st=ct[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&U(R),Object.keys(ct).length===0&&d.delete(X)}n.remove(R)}function U(R){let T=n.get(R);r.deleteTexture(T.__webglTexture);let X=R.source,ct=d.get(X);delete ct[T.__cacheKey],o.memory.textures--}function K(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&k(X),R.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let dt=0;dt<T.__webglFramebuffer[st].length;dt++)r.deleteFramebuffer(T.__webglFramebuffer[st][dt]);else r.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)r.deleteFramebuffer(T.__webglFramebuffer[st]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=R.textures;for(let st=0,dt=ct.length;st<dt;st++){let yt=n.get(ct[st]);yt.__webglTexture&&(r.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(ct[st])}n.remove(R)}let H=0;function P(){H=0}function j(){return H}function pt(R){H=R}function It(){let R=H;return R>=i.maxTextures&&zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,R}function Z(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function lt(R,T){let X=n.get(R);if(R.isVideoTexture&&pe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let ct=R.image;if(ct===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(X,R,T);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+T)}function vt(R,T){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){Zt(X,R,T);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+T)}function bt(R,T){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){Zt(X,R,T);return}e.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+T)}function F(R,T){let X=n.get(R);if(R.version>0&&X.__version!==R.version){$(X,R,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+T)}let rt={[rh]:r.REPEAT,[Ci]:r.CLAMP_TO_EDGE,[sh]:r.MIRRORED_REPEAT},St={[gn]:r.NEAREST,[Jg]:r.NEAREST_MIPMAP_NEAREST,[gl]:r.NEAREST_MIPMAP_LINEAR,[Xn]:r.LINEAR,[Nh]:r.LINEAR_MIPMAP_NEAREST,[Ir]:r.LINEAR_MIPMAP_LINEAR},at={[t0]:r.NEVER,[Od]:r.ALWAYS,[e0]:r.LESS,[Nd]:r.LEQUAL,[n0]:r.EQUAL,[Ud]:r.GEQUAL,[i0]:r.GREATER,[r0]:r.NOTEQUAL};function Ct(R,T){if(T.type===Di&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Xn||T.magFilter===Nh||T.magFilter===gl||T.magFilter===Ir||T.minFilter===Xn||T.minFilter===Nh||T.minFilter===gl||T.minFilter===Ir)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,rt[T.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,rt[T.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,rt[T.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,St[T.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,St[T.minFilter]),T.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,at[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==gl&&T.minFilter!==Ir||T.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function At(R,T){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",L),C(T));let ct=T.source,st=d.get(ct);st===void 0&&(st={},d.set(ct,st));let dt=Z(T);if(dt!==R.__cacheKey){st[dt]===void 0&&(st[dt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),st[dt].usedTimes++;let yt=st[R.__cacheKey];yt!==void 0&&(st[R.__cacheKey].usedTimes--,yt.usedTimes===0&&U(T)),R.__cacheKey=dt,R.__webglTexture=st[dt].texture}return X}function Lt(R,T,X){return Math.floor(Math.floor(R/X)/T)}function Yt(R,T,X,ct){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,X,ct,T.data);else{dt.sort((N,tt)=>N.start-tt.start);let yt=0;for(let N=1;N<dt.length;N++){let tt=dt[yt],Q=dt[N],gt=tt.start+tt.count,ut=Lt(Q.start,T.width,4),_t=Lt(tt.start,T.width,4);Q.start<=gt+1&&ut===_t&&Lt(Q.start+Q.count-1,T.width,4)===ut?tt.count=Math.max(tt.count,Q.start+Q.count-tt.start):(++yt,dt[yt]=Q)}dt.length=yt+1;let q=e.getParameter(r.UNPACK_ROW_LENGTH),et=e.getParameter(r.UNPACK_SKIP_PIXELS),ft=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let N=0,tt=dt.length;N<tt;N++){let Q=dt[N],gt=Math.floor(Q.start/4),ut=Math.ceil(Q.count/4),_t=gt%T.width,ht=Math.floor(gt/T.width),xt=ut,ot=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(r.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(r.TEXTURE_2D,0,_t,ht,xt,ot,X,ct,T.data)}R.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,q),e.pixelStorei(r.UNPACK_SKIP_PIXELS,et),e.pixelStorei(r.UNPACK_SKIP_ROWS,ft)}}function Zt(R,T,X){let ct=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=r.TEXTURE_3D);let st=At(R,T),dt=T.source;e.bindTexture(ct,R.__webglTexture,r.TEXTURE0+X);let yt=n.get(dt);if(dt.version!==yt.__version||st===!0){if(e.activeTexture(r.TEXTURE0+X),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let ot=le.getPrimaries(le.workingColorSpace),nt=T.colorSpace===Dr?null:le.getPrimaries(T.colorSpace),Mt=T.colorSpace===Dr||ot===nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt)}e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let et=v(T.image,!1,i.maxTextureSize);et=Ft(T,et);let ft=s.convert(T.format,T.colorSpace),N=s.convert(T.type),tt=w(T.internalFormat,ft,N,T.normalized,T.colorSpace,T.isVideoTexture);Ct(ct,T);let Q,gt=T.mipmaps,ut=T.isVideoTexture!==!0,_t=yt.__version===void 0||st===!0,ht=dt.dataReady,xt=M(T,et);if(T.isDepthTexture)tt=x(T.format===Lr,T.type),_t&&(ut?e.texStorage2D(r.TEXTURE_2D,1,tt,et.width,et.height):e.texImage2D(r.TEXTURE_2D,0,tt,et.width,et.height,0,ft,N,null));else if(T.isDataTexture)if(gt.length>0){ut&&_t&&e.texStorage2D(r.TEXTURE_2D,xt,tt,gt[0].width,gt[0].height);for(let ot=0,nt=gt.length;ot<nt;ot++)Q=gt[ot],ut?ht&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,Q.width,Q.height,ft,N,Q.data):e.texImage2D(r.TEXTURE_2D,ot,tt,Q.width,Q.height,0,ft,N,Q.data);T.generateMipmaps=!1}else ut?(_t&&e.texStorage2D(r.TEXTURE_2D,xt,tt,et.width,et.height),ht&&Yt(T,et,ft,N)):e.texImage2D(r.TEXTURE_2D,0,tt,et.width,et.height,0,ft,N,et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ut&&_t&&e.texStorage3D(r.TEXTURE_2D_ARRAY,xt,tt,gt[0].width,gt[0].height,et.depth);for(let ot=0,nt=gt.length;ot<nt;ot++)if(Q=gt[ot],T.format!==Qi)if(ft!==null)if(ut){if(ht)if(T.layerUpdates.size>0){let Mt=qd(Q.width,Q.height,T.format,T.type);for(let it of T.layerUpdates){let Rt=Q.data.subarray(it*Mt/Q.data.BYTES_PER_ELEMENT,(it+1)*Mt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,it,Q.width,Q.height,1,ft,Rt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,Q.width,Q.height,et.depth,ft,Q.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ot,tt,Q.width,Q.height,et.depth,0,Q.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?ht&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,Q.width,Q.height,et.depth,ft,N,Q.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ot,tt,Q.width,Q.height,et.depth,0,ft,N,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ut&&_t&&e.texStorage2D(r.TEXTURE_2D,xt,tt,gt[0].width,gt[0].height);for(let ot=0,nt=gt.length;ot<nt;ot++)Q=gt[ot],T.format!==Qi?ft!==null?ut?ht&&e.compressedTexSubImage2D(r.TEXTURE_2D,ot,0,0,Q.width,Q.height,ft,Q.data):e.compressedTexImage2D(r.TEXTURE_2D,ot,tt,Q.width,Q.height,0,Q.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?ht&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,Q.width,Q.height,ft,N,Q.data):e.texImage2D(r.TEXTURE_2D,ot,tt,Q.width,Q.height,0,ft,N,Q.data)}else if(T.isDataArrayTexture)if(ut){if(_t&&e.texStorage3D(r.TEXTURE_2D_ARRAY,xt,tt,et.width,et.height,et.depth),ht)if(T.layerUpdates.size>0){let ot=qd(et.width,et.height,T.format,T.type);for(let nt of T.layerUpdates){let Mt=et.data.subarray(nt*ot/et.data.BYTES_PER_ELEMENT,(nt+1)*ot/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,nt,et.width,et.height,1,ft,N,Mt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ft,N,et.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,tt,et.width,et.height,et.depth,0,ft,N,et.data);else if(T.isData3DTexture)ut?(_t&&e.texStorage3D(r.TEXTURE_3D,xt,tt,et.width,et.height,et.depth),ht&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ft,N,et.data)):e.texImage3D(r.TEXTURE_3D,0,tt,et.width,et.height,et.depth,0,ft,N,et.data);else if(T.isFramebufferTexture){if(_t)if(ut)e.texStorage2D(r.TEXTURE_2D,xt,tt,et.width,et.height);else{let ot=et.width,nt=et.height;for(let Mt=0;Mt<xt;Mt++)e.texImage2D(r.TEXTURE_2D,Mt,tt,ot,nt,0,ft,N,null),ot>>=1,nt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){let ot=r.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),et.parentNode!==ot){ot.appendChild(et),u.add(T),ot.onpaint=nt=>{let Mt=nt.changedElements;for(let it of u)Mt.includes(it.image)&&(it.needsUpdate=!0)},ot.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,et);else{let Mt=r.RGBA,it=r.RGBA,Rt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Mt,it,Rt,et)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ut&&_t){let ot=kt(gt[0]);e.texStorage2D(r.TEXTURE_2D,xt,tt,ot.width,ot.height)}for(let ot=0,nt=gt.length;ot<nt;ot++)Q=gt[ot],ut?ht&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,ft,N,Q):e.texImage2D(r.TEXTURE_2D,ot,tt,ft,N,Q);T.generateMipmaps=!1}else if(ut){if(_t){let ot=kt(et);e.texStorage2D(r.TEXTURE_2D,xt,tt,ot.width,ot.height)}ht&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft,N,et)}else e.texImage2D(r.TEXTURE_2D,0,tt,ft,N,et);S(T)&&T.mipmapsAutoUpdate===!0&&y(ct),yt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function $(R,T,X){if(T.image.length!==6)return;let ct=At(R,T),st=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+X);let dt=n.get(st);if(st.version!==dt.__version||ct===!0){e.activeTexture(r.TEXTURE0+X);let yt=le.getPrimaries(le.workingColorSpace),q=T.colorSpace===Dr?null:le.getPrimaries(T.colorSpace),et=T.colorSpace===Dr||yt===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ft=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,tt=[];for(let it=0;it<6;it++)!ft&&!N?tt[it]=v(T.image[it],!0,i.maxCubemapSize):tt[it]=N?T.image[it].image:T.image[it],tt[it]=Ft(T,tt[it]);let Q=tt[0],gt=s.convert(T.format,T.colorSpace),ut=s.convert(T.type),_t=w(T.internalFormat,gt,ut,T.normalized,T.colorSpace),ht=T.isVideoTexture!==!0,xt=dt.__version===void 0||ct===!0,ot=st.dataReady,nt=M(T,Q);Ct(r.TEXTURE_CUBE_MAP,T);let Mt;if(T.isDepthTexture){if(_t=x(T.format===Lr,T.type),xt)if(ht)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,_t,Q.width,Q.height);else for(let it=0;it<6;it++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,_t,Q.width,Q.height,0,gt,ut,null)}else if(ft){ht&&xt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,nt,_t,Q.width,Q.height);for(let it=0;it<6;it++){Mt=tt[it].mipmaps;for(let Rt=0;Rt<Mt.length;Rt++){let se=Mt[Rt];T.format!==Qi?gt!==null?ht?ot&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt,0,0,se.width,se.height,gt,se.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt,_t,se.width,se.height,0,se.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt,0,0,se.width,se.height,gt,ut,se.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt,_t,se.width,se.height,0,gt,ut,se.data)}}}else{if(Mt=T.mipmaps,ht&&xt){Mt.length>0&&nt++;let it=kt(tt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,nt,_t,it.width,it.height)}for(let it=0;it<6;it++)if(N){ht?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,tt[it].width,tt[it].height,gt,ut,tt[it].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,_t,tt[it].width,tt[it].height,0,gt,ut,tt[it].data);for(let Rt=0;Rt<Mt.length;Rt++){let $t=Mt[Rt].image[it].image;ht?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt+1,0,0,$t.width,$t.height,gt,ut,$t.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt+1,_t,$t.width,$t.height,0,gt,ut,$t.data)}}else{ht?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,gt,ut,tt[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,_t,gt,ut,tt[it]);for(let Rt=0;Rt<Mt.length;Rt++){let se=Mt[Rt];ht?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt+1,0,0,gt,ut,se.image[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt+1,_t,gt,ut,se.image[it])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),dt.__version=st.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function jt(R,T,X,ct,st,dt){let yt=s.convert(X.format,X.colorSpace),q=s.convert(X.type),et=w(X.internalFormat,yt,q,X.normalized,X.colorSpace),ft=n.get(T),N=n.get(X);if(N.__renderTarget=T,!ft.__hasExternalTextures){let tt=Math.max(1,T.width>>dt),Q=Math.max(1,T.height>>dt);st===r.TEXTURE_3D||st===r.TEXTURE_2D_ARRAY?e.texImage3D(st,dt,et,tt,Q,T.depth,0,yt,q,null):e.texImage2D(st,dt,et,tt,Q,0,yt,q,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),mt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ct,st,N.__webglTexture,0,Ht(T)):(st===r.TEXTURE_2D||st>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ct,st,N.__webglTexture,dt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Te(R,T,X){if(r.bindRenderbuffer(r.RENDERBUFFER,R),T.depthBuffer){let ct=T.depthTexture,st=ct&&ct.isDepthTexture?ct.type:null,dt=x(T.stencilBuffer,st),yt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;mt(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ht(T),dt,T.width,T.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ht(T),dt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,dt,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,yt,r.RENDERBUFFER,R)}else{let ct=T.textures;for(let st=0;st<ct.length;st++){let dt=ct[st],yt=s.convert(dt.format,dt.colorSpace),q=s.convert(dt.type),et=w(dt.internalFormat,yt,q,dt.normalized,dt.colorSpace);mt(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ht(T),et,T.width,T.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ht(T),et,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,et,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ve(R,T,X){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(T.depthTexture);st.__renderTarget=T;let dt=ct?T.depthTexture.image[0]:T.depthTexture.image;(!st.__webglTexture||dt.width!==T.width||dt.height!==T.height)&&(dt.width=T.width,dt.height=T.height,T.depthTexture.needsUpdate=!0),ct?F(T.depthTexture,0):lt(T.depthTexture,0);let yt=st.__webglTexture,q=Ht(T),et=ct?r.TEXTURE_CUBE_MAP_POSITIVE_X+X:r.TEXTURE_2D,ft=T.depthTexture.format===Lr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Cr)mt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,et,yt,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,ft,et,yt,0);else if(T.depthTexture.format===Lr)mt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,et,yt,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,ft,et,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(R){let T=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let ct=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",st)};ct.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=ct}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let ct=0;ct<6;ct++)ve(T.__webglFramebuffer[ct],R,ct);else R.texture.mipmaps.length>0?ve(T.__webglFramebuffer[0],R,0):ve(T.__webglFramebuffer,R,0);else if(X){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=r.createRenderbuffer(),Te(T.__webglDepthbuffer[ct],R,!1);else{let st=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[ct];r.bindRenderbuffer(r.RENDERBUFFER,dt),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Te(T.__webglDepthbuffer,R,!1);else{let st=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,dt),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,dt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ge(R,T,X){let ct=n.get(R);T!==void 0&&jt(ct.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Qt(R)}function Ye(R){let T=R.texture,X=n.get(R),ct=n.get(T);R.addEventListener("dispose",D),C(R);let st=R.textures,dt=R.isWebGLCubeRenderTarget===!0,yt=st.length>1;if(yt||(ct.__webglTexture===void 0&&(ct.__webglTexture=r.createTexture()),ct.__version=T.version,o.memory.textures++),dt){X.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps.length>0){X.__webglFramebuffer[q]=[];for(let et=0;et<T.mipmaps.length;et++)X.__webglFramebuffer[q][et]=r.createFramebuffer()}else X.__webglFramebuffer[q]=r.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)X.__webglFramebuffer[q]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(yt)for(let q=0,et=st.length;q<et;q++){let ft=n.get(st[q]);ft.__webglTexture===void 0&&(ft.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&mt(R)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let q=0;q<st.length;q++){let et=st[q];X.__webglColorRenderbuffer[q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[q]);let ft=s.convert(et.format,et.colorSpace),N=s.convert(et.type),tt=w(et.internalFormat,ft,N,et.normalized,et.colorSpace,R.isXRRenderTarget===!0),Q=Ht(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,tt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,X.__webglColorRenderbuffer[q])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),Te(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(dt){e.bindTexture(r.TEXTURE_CUBE_MAP,ct.__webglTexture),Ct(r.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)jt(X.__webglFramebuffer[q][et],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,et);else jt(X.__webglFramebuffer[q],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);S(T)?y(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let q=0,et=st.length;q<et;q++){let ft=st[q],N=n.get(ft),tt=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(tt,N.__webglTexture),Ct(tt,ft),jt(X.__webglFramebuffer,R,ft,r.COLOR_ATTACHMENT0+q,tt,0),S(ft)&&y(tt)}e.unbindTexture()}else{let q=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(q,ct.__webglTexture),Ct(q,T),T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)jt(X.__webglFramebuffer[et],R,T,r.COLOR_ATTACHMENT0,q,et);else jt(X.__webglFramebuffer,R,T,r.COLOR_ATTACHMENT0,q,0);S(T)?y(q):T.mipmaps.length>0&&r.texParameteri(q,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Qt(R)}function z(R){let T=R.textures;for(let X=0,ct=T.length;X<ct;X++){let st=T[X];if(S(st)&&st.mipmapsAutoUpdate===!0){let dt=b(R),yt=n.get(st).__webglTexture;e.bindTexture(dt,yt),y(dt),e.unbindTexture()}}}let ge=[];function he(R){if(R.samples>0){if(mt(R)===!1){let T=R.textures,X=R.width,ct=R.height,st=r.COLOR_BUFFER_BIT,dt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=n.get(R),q=T.length>1;if(q)for(let ft=0;ft<T.length;ft++)e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<T.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(st|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(st|=r.STENCIL_BUFFER_BIT)),q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let N=n.get(T[ft]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,N,0)}r.blitFramebuffer(0,0,X,ct,0,0,X,ct,st,r.NEAREST),l===!0&&(ge.length=0,ge.push(r.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ge.push(dt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),q)for(let ft=0;ft<T.length;ft++){e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let N=n.get(T[ft]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,N,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Ht(R){return Math.min(i.maxSamples,R.samples)}function mt(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pe(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Ft(R,T){let X=R.colorSpace,ct=R.format,st=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==ka&&X!==Dr&&(le.getTransfer(X)===Se?(ct!==Qi||st!==ri)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",X)),T}function kt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=P,this.getTextureUnits=j,this.setTextureUnits=pt,this.setTexture2D=lt,this.setTexture2DArray=vt,this.setTexture3D=bt,this.setTextureCube=F,this.rebindTextures=Ge,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=mt,this.dispose=G}function ew(r,t){function e(n,i=Dr){let s,o=le.getTransfer(i);if(n===ri)return r.UNSIGNED_BYTE;if(n===Oh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Id)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cd)return r.BYTE;if(n===Rd)return r.SHORT;if(n===$o)return r.UNSIGNED_SHORT;if(n===Uh)return r.INT;if(n===Ki)return r.UNSIGNED_INT;if(n===Di)return r.FLOAT;if(n===ji)return r.HALF_FLOAT;if(n===Ld)return r.ALPHA;if(n===Dd)return r.RGB;if(n===Qi)return r.RGBA;if(n===Cr)return r.DEPTH_COMPONENT;if(n===Lr)return r.DEPTH_STENCIL;if(n===Bh)return r.RED;if(n===zh)return r.RED_INTEGER;if(n===as)return r.RG;if(n===kh)return r.RG_INTEGER;if(n===Gh)return r.RGBA_INTEGER;if(n===_l||n===xl||n===vl||n===yl)if(o===Se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_l)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_l)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vh||n===Hh||n===Wh||n===Xh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qh||n===Yh||n===Zh||n===$h||n===Jh||n===Sl||n===Kh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qh||n===Yh)return o===Se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Zh)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===$h)return s.COMPRESSED_R11_EAC;if(n===Jh)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Sl)return s.COMPRESSED_RG11_EAC;if(n===Kh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jh||n===Qh||n===tu||n===eu||n===nu||n===iu||n===ru||n===su||n===ou||n===au||n===lu||n===cu||n===hu||n===uu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===jh)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qh)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tu)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eu)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nu)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===iu)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ru)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===su)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ou)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===au)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lu)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cu)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hu)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uu)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fu||n===du||n===pu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===fu)return o===Se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===du)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mu||n===gu||n===Ml||n===_u)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===mu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===gu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_u)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var nw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iw=`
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

}`,op=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new el(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Yn({vertexShader:nw,fragmentShader:iw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ap=class extends sr{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,g=typeof XRWebGLBinding!="undefined",_=new op,p={},v=e.getContextAttributes(),S=null,y=null,b=[],w=[],x=new Vt,M=null,C=null,A=new mn;A.viewport=new Me;let L=new mn;L.viewport=new Me;let D=[A,L],k=new Rh,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=b[Z];return lt===void 0&&(lt=new Bo,b[Z]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=b[Z];return lt===void 0&&(lt=new Bo,b[Z]=lt),lt.getGripSpace()},this.getHand=function(Z){let lt=b[Z];return lt===void 0&&(lt=new Bo,b[Z]=lt),lt.getHandSpace()};function V(Z){let lt=w.indexOf(Z.inputSource);if(lt===-1)return;let vt=b[lt];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||o),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",K);for(let Z=0;Z<b.length;Z++){let lt=w[Z];lt!==null&&(w[Z]=null,b[Z].disconnect(lt))}I=null,G=null,_.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(S),d=null,f=null,u=null,i=null,y=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",U),i.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,bt=null,F=null;v.depth&&(F=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?Lr:Cr,bt=v.stencil?zs:Ki);let rt={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(rt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new mi(f.textureWidth,f.textureHeight,{format:Qi,type:ri,depthTexture:new Pr(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new mi(d.framebufferWidth,d.framebufferHeight,{format:Qi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),It.setContext(i),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(Z){for(let lt=0;lt<Z.removed.length;lt++){let vt=Z.removed[lt],bt=w.indexOf(vt);bt>=0&&(w[bt]=null,b[bt].disconnect(vt))}for(let lt=0;lt<Z.added.length;lt++){let vt=Z.added[lt],bt=w.indexOf(vt);if(bt===-1){for(let rt=0;rt<b.length;rt++)if(rt>=w.length){w.push(vt),bt=rt;break}else if(w[rt]===null){w[rt]=vt,bt=rt;break}if(bt===-1)break}let F=b[bt];F&&F.connect(vt)}}function H(Z,lt){lt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let lt=Z.near,vt=Z.far;_.texture!==null&&(_.depthNear>0&&(lt=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),k.near=L.near=A.near=lt,k.far=L.far=A.far=vt,(I!==k.near||G!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,G=k.far),k.layers.mask=Z.layers.mask|6,A.layers.mask=k.layers.mask&-5,L.layers.mask=k.layers.mask&-3;let bt=Z.parent,F=k.cameras;H(k,bt);for(let rt=0;rt<F.length;rt++)H(F[rt],bt);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),P(Z,k,bt)};function P(Z,lt,vt){vt===null?Z.matrix.copy(lt.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Oo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(Z){return p[Z]};let j=null;function pt(Z,lt){if(h=lt.getViewerPose(c||o),m=lt,h!==null){let vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let bt=!1;vt.length!==k.cameras.length&&(k.cameras.length=0,bt=!0);for(let at=0;at<vt.length;at++){let Ct=vt[at],At=null;if(d!==null)At=d.getViewport(Ct);else{let Yt=u.getViewSubImage(f,Ct);At=Yt.viewport,at===0&&(t.setRenderTargetTextures(y,Yt.colorTexture,Yt.depthStencilTexture),t.setRenderTarget(y))}let Lt=D[at];Lt===void 0&&(Lt=new mn,Lt.layers.enable(at),Lt.viewport=new Me,D[at]=Lt),Lt.matrix.fromArray(Ct.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Ct.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(At.x,At.y,At.width,At.height),at===0&&(k.matrix.copy(Lt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),bt===!0&&k.cameras.push(Lt)}let F=i.enabledFeatures;if(F&&F.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let at=u.getDepthInformation(vt[0]);at&&at.isValid&&at.texture&&_.init(at,i.renderState)}if(F&&F.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let at=0;at<vt.length;at++){let Ct=vt[at].camera;if(Ct){let At=p[Ct];At||(At=new el,p[Ct]=At);let Lt=u.getCameraImage(Ct);At.sourceTexture=Lt}}}}for(let vt=0;vt<b.length;vt++){let bt=w[vt],F=b[vt];bt!==null&&F!==void 0&&F.update(bt,lt,c||o)}j&&j(Z,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}let It=new D0;It.setAnimationLoop(pt),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}},rw=new fe,H0=new Wt;H0.set(-1,0,0,0,1,0,0,0,1);function sw(r,t){function e(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,Hd(r)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function i(_,p,v,S,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(_,p):p.isMeshLambertMaterial?(s(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(_,p),u(_,p)):p.isMeshPhongMaterial?(s(_,p),h(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(_,p),f(_,p),p.isMeshPhysicalMaterial&&d(_,p,y)):p.isMeshMatcapMaterial?(s(_,p),m(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),g(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(o(_,p),p.isLineDashedMaterial&&a(_,p)):p.isPointsMaterial?l(_,p,v,S):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,e(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===ln&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,e(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===ln&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,e(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,e(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let v=t.get(p),S=v.envMap,y=v.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(rw.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(H0),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,_.aoMapTransform))}function o(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform))}function a(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,v,S){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*v,_.scale.value=S*.5,p.map&&(_.map.value=p.map,e(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function u(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function d(_,p,v){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,p){p.matcap&&(_.matcap.value=p.matcap)}function g(_,p){let v=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ow(r,t,e,n){let i={},s={};function o(v,S){let y=S.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,S){let y=i[v.id];y===void 0&&(m(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",_));let b=S.program;n.updateUBOMapping(v,b);let w=t.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){let S=r.createBuffer(),y=v.__size,b=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,y,b),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],y=v.uniforms,b=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let w=0,x=y.length;w<x;w++){let M=y[w];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)h(M[C],w,C,b);else h(M,w,0,b)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,S,y,b){if(f(v,S,y,b)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let A=x[C],L=g(A,!0);u(A,v.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,w,v.__data)}}function u(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function f(v,S,y,b){let w=v.value,x=S+"_"+y;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let M=b[x],C=!1;for(let A=0;A<w.length;A++)d(w[A],M,A)===!0&&(C=!0);return C}return d(w,b,x)}function d(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let b=S[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function m(v){let S=v.uniforms,y=0,b=16;for(let x=0,M=S.length;x<M;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,L=C.length;A<L;A++){let D=C[A],k=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(S[x])||Array.isArray(D.value),G=y;for(let U=0,K=k.length;U<K;U++){let H=k[U],P=g(H,I),j=y%b,pt=j%P.boundary,It=j+pt;y+=pt,It!==0&&b-It<P.storage&&(y+=b-It),U===0&&(G=y),y+=P.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((y-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let w=y%b;return w>0&&(y+=b-w),v.__size=y,v.__cache={},this}function g(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(v){let S=v.target;S.removeEventListener("dispose",_),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:o,update:a,dispose:p}}var aw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hr=null;function lw(){return hr===null&&(hr=new Ya(aw,16,16,as,ji),hr.name="DFG_LUT",hr.minFilter=Xn,hr.magFilter=Xn,hr.wrapS=Ci,hr.wrapT=Ci,hr.generateMipmaps=!1,hr.needsUpdate=!0),hr}var jo=class{constructor(t={}){let{canvas:e=s0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ri}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=d,_=new Set([Gh,kh,zh]),p=new Set([ri,Ki,$o,zs,Oh,Fh]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,w=null,x=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,D=null,k=null,I=null,G=null;this._outputColorSpace=yn;let V=0,U=0,K=null,H=-1,P=null,j=new Me,pt=new Me,It=null,Z=new qt(0),lt=0,vt=e.width,bt=e.height,F=1,rt=null,St=null,at=new Me(0,0,vt,bt),Ct=new Me(0,0,vt,bt),At=!1,Lt=new ts,Yt=new fh,Zt=!1,$=!1,jt=new fe,Te=new B,ve=new Me,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Ye(){return K===null?F:1}let z=n;function ge(E,O){return e.getContext(E,O)}let he,Ht,mt,pe,Ft,kt,R,T,X,ct,st,dt,yt,q,et,ft,N,tt,Q,gt,ut,_t,ht;try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",it,!1),z===null){let O="webgl2";if(z=ge(O,E),z===null)throw ge(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(E){throw e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Gt("WebGLRenderer: "+E.message),E}function xt(){he=new vb(z),he.init(),ut=new ew(z,he),Ht=new lb(z,he,t,ut),mt=new Q1(z,he),Ht.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),k=z.createFramebuffer(),I=z.createFramebuffer(),G=z.createFramebuffer(),pe=new Mb(z),Ft=new z1,kt=new tw(z,he,mt,Ft,Ht,ut,pe),R=new xb(A),T=new wy(z),_t=new ob(z,T),X=new yb(z,T,pe,_t),ct=new wb(z,X,T,_t,pe),tt=new bb(z,Ht,kt),et=new cb(Ft),st=new B1(A,R,he,Ht,_t,et),dt=new sw(A,Ft),yt=new G1,q=new Y1(he),N=new sb(A,R,mt,ct,m,l),ft=new j1(A,ct,Ht),ht=new ow(z,pe,Ht,mt),Q=new ab(z,he,pe),gt=new Sb(z,he,pe),pe.programs=st.programs,A.capabilities=Ht,A.extensions=he,A.properties=Ft,A.renderLists=yt,A.shadowMap=ft,A.state=mt,A.info=pe}g!==ri&&(C=new Eb(g,e.width,e.height,a,i,s));let ot=new ap(A,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=he.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=he.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(vt,bt,!1))},this.getSize=function(E){return E.set(vt,bt)},this.setSize=function(E,O,J=!0){if(ot.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=E,bt=O,e.width=Math.floor(E*F),e.height=Math.floor(O*F),J===!0&&(e.style.width=E+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(vt*F,bt*F).floor()},this.setDrawingBufferSize=function(E,O,J){vt=E,bt=O,F=J,e.width=Math.floor(E*J),e.height=Math.floor(O*J),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(g===ri){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(at)},this.setViewport=function(E,O,J,W){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,O,J,W),mt.viewport(j.copy(at).multiplyScalar(Ye()).round())},this.getScissor=function(E){return E.copy(Ct)},this.setScissor=function(E,O,J,W){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,O,J,W),mt.scissor(pt.copy(Ct).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(E){mt.setScissorTest(At=E)},this.setOpaqueSort=function(E){rt=E},this.setTransparentSort=function(E){St=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,J=!0){let W=0;if(E){let Y=!1;if(K!==null){let Tt=K.texture.format;Y=_.has(Tt)}if(Y){let Tt=K.texture.type,Nt=p.has(Tt),wt=N.getClearColor(),Pt=N.getClearAlpha(),Bt=wt.r,Jt=wt.g,oe=wt.b;Nt?(v[0]=Bt,v[1]=Jt,v[2]=oe,v[3]=Pt,z.clearBufferuiv(z.COLOR,0,v)):(S[0]=Bt,S[1]=Jt,S[2]=oe,S[3]=Pt,z.clearBufferiv(z.COLOR,0,S))}else W|=z.COLOR_BUFFER_BIT}O&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),N.dispose(),yt.dispose(),q.dispose(),kt.dispose(),Ft.dispose(),R.dispose(),ct.dispose(),X.dispose(),_t.dispose(),ht.dispose(),st.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Ae),ot.removeEventListener("sessionend",ye),rn.stop()};function nt(E){E.preventDefault(),Va("WebGLRenderer: Context Lost."),L=!0}function Mt(){Va("WebGLRenderer: Context Restored."),L=!1;let E=pe.autoReset,O=ft.enabled,J=ft.autoUpdate,W=ft.needsUpdate,Y=ft.type;xt(),pe.autoReset=E,ft.enabled=O,ft.autoUpdate=J,ft.needsUpdate=W,ft.type=Y}function it(E){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Rt(E){let O=E.target;O.removeEventListener("dispose",Rt),se(O)}function se(E){$t(E),Ft.remove(E)}function $t(E){let O=Ft.get(E).programs;O!==void 0&&(O.forEach(function(J){st.releaseProgram(J)}),E.isShaderMaterial&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,J,W,Y,Tt){O===null&&(O=Qt);let Nt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,wt=Ei(E,O,J,W,Y);mt.setMaterial(W,Nt);let Pt=J.index,Bt=1;if(W.wireframe===!0){if(Pt=X.getWireframeAttribute(J),Pt===void 0)return;Bt=2}let Jt=J.drawRange,oe=J.attributes.position,Ut=Jt.start*Bt,ae=(Jt.start+Jt.count)*Bt;Tt!==null&&(Ut=Math.max(Ut,Tt.start*Bt),ae=Math.min(ae,(Tt.start+Tt.count)*Bt)),Pt!==null?(Ut=Math.max(Ut,0),ae=Math.min(ae,Pt.count)):oe!=null&&(Ut=Math.max(Ut,0),ae=Math.min(ae,oe.count));let je=ae-Ut;if(je<0||je===1/0)return;_t.setup(Y,W,wt,J,Pt);let Ie,Re=Q;if(Pt!==null&&(Ie=T.get(Pt),Re=gt,Re.setIndex(Ie)),Y.isMesh)W.wireframe===!0?(mt.setLineWidth(W.wireframeLinewidth*Ye()),Re.setMode(z.LINES)):Re.setMode(z.TRIANGLES);else if(Y.isLine){let Rn=W.linewidth;Rn===void 0&&(Rn=1),mt.setLineWidth(Rn*Ye()),Y.isLineSegments?Re.setMode(z.LINES):Y.isLineLoop?Re.setMode(z.LINE_LOOP):Re.setMode(z.LINE_STRIP)}else Y.isPoints?Re.setMode(z.POINTS):Y.isSprite&&Re.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Rn=Y._multiDrawStarts,Ot=Y._multiDrawCounts,Hn=Y._multiDrawCount,_e=Pt?T.get(Pt).bytesPerElement:1,Ts=Ft.get(W).currentProgram.getUniforms();for(let Pn=0;Pn<Hn;Pn++)Ts.setValue(z,"_gl_DrawID",Pn),Re.render(Rn[Pn]/_e,Ot[Pn])}else if(Y.isInstancedMesh)Re.renderInstances(Ut,je,Y.count);else if(J.isInstancedBufferGeometry){let Rn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ot=Math.min(J.instanceCount,Rn);Re.renderInstances(Ut,je,Ot)}else Re.render(Ut,je)};function De(E,O,J,W){D!==null&&E.isNodeMaterial&&D.setObject(W,E),Zt===!0&&et.setState(E,J,!1),E.transparent===!0&&E.side===lr&&E.forceSinglePass===!1?(E.side=ln,E.needsUpdate=!0,fi(E,O,W),E.side=os,E.needsUpdate=!0,fi(E,O,W),E.side=lr):fi(E,O,W)}this.compile=function(E,O,J=null){J===null&&(J=E),D!==null&&D.renderStart(E,O,J),w=q.get(J),w.init(O),M.push(w),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),E!==J&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),$=this.localClippingEnabled,Zt=et.init(this.clippingPlanes,$),Zt===!0&&et.setGlobalState(this.clippingPlanes,O),D!==null&&ft.render(w.state.shadowsArray,J,O);let W=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Tt=Y.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){let wt=Tt[Nt];De(wt,J,O,Y),W.add(wt)}else De(Tt,J,O,Y),W.add(Tt)}),w=M.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(E,O,J=null){let W=this.compile(E,O,J);return new Promise(Y=>{function Tt(){if(W.forEach(function(Nt){let Pt=Ft.get(Nt).currentProgram;(Pt===void 0||Pt.isReady())&&W.delete(Nt)}),W.size===0){Y(E);return}setTimeout(Tt,10)}he.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Je=null;function Ne(E){Je&&Je(E)}function Ae(){rn.stop()}function ye(){rn.start()}let rn=new D0;rn.setAnimationLoop(Ne),typeof self!="undefined"&&rn.setContext(self),this.setAnimationLoop=function(E){Je=E,ot.setAnimationLoop(E),E===null?rn.stop():rn.start()},ot.addEventListener("sessionstart",Ae),ot.addEventListener("sessionend",ye),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(E,O);let J=ot.enabled===!0&&ot.isPresenting===!0,W=C!==null&&(K===null||J)&&C.begin(A,K);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,O,K),w=q.get(E,M.length),w.init(O),w.state.textureUnits=kt.getTextureUnits(),M.push(w),jt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Yt.setFromArrayCamera(O):Lt.setFromProjectionMatrix(jt,Ri,O.reversedDepth),$=this.localClippingEnabled,Zt=et.init(this.clippingPlanes,$),b=yt.get(E,x.length),b.init(),x.push(b),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Nt=A.xr.getDepthSensingMesh();Nt!==null&&Ce(Nt,O,-1/0,A.sortObjects)}Ce(E,O,0,A.sortObjects),b.finish(),D!==null&&D.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(rt,St),Ge=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ge&&N.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&et.beginShadows();let Y=w.state.shadowsArray;if(ft.render(Y,E,O),Zt===!0&&et.endShadows(),(W&&C.hasRenderPass())===!1){let Nt=b.opaque,wt=b.transmissive;if(w.setupLights(),O.isArrayCamera){let Pt=O.cameras;if(wt.length>0)for(let Bt=0,Jt=Pt.length;Bt<Jt;Bt++){let oe=Pt[Bt];ui(Nt,wt,E,oe)}Ge&&N.render(E);for(let Bt=0,Jt=Pt.length;Bt<Jt;Bt++){let oe=Pt[Bt];Cn(b,E,oe,oe.viewport)}}else wt.length>0&&ui(Nt,wt,E,O),Ge&&N.render(E),Cn(b,E,O)}K!==null&&U===0&&(kt.updateMultisampleRenderTarget(K),kt.updateRenderTargetMipmap(K)),W&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,O),_t.resetDefaultState(),H=-1,P=null,M.pop(),M.length>0?(w=M[M.length-1],kt.setTextureUnits(w.state.textureUnits),Zt===!0&&et.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,D!==null&&D.renderEnd()};function Ce(E,O,J,W){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Nt=O.isArrayCamera?Yt:Lt;if(!E.frustumCulled||E.intersectsFrustum(Nt)){W&&ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(jt);let wt=ct.update(E),Pt=E.material;Pt.visible&&b.push(E,wt,Pt,J,ve.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=O.isArrayCamera?Yt:Lt;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let wt=ct.update(E),Pt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ve.copy(E.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ve.copy(wt.boundingSphere.center)),ve.applyMatrix4(E.matrixWorld).applyMatrix4(jt)),Array.isArray(Pt)){let Bt=wt.groups;for(let Jt=0,oe=Bt.length;Jt<oe;Jt++){let Ut=Bt[Jt],ae=Pt[Ut.materialIndex];ae&&ae.visible&&b.push(E,wt,ae,J,ve.z,Ut,O)}}else Pt.visible&&b.push(E,wt,Pt,J,ve.z,null,O)}}}let Tt=E.children;for(let Nt=0,wt=Tt.length;Nt<wt;Nt++)Ce(Tt[Nt],O,J,W)}function Cn(E,O,J,W){let{opaque:Y,transmissive:Tt,transparent:Nt}=E;w.setupLightsView(J),Zt===!0&&et.setGlobalState(A.clippingPlanes,J),W&&mt.viewport(j.copy(W)),Y.length>0&&Ve(Y,O,J),Tt.length>0&&Ve(Tt,O,J),Nt.length>0&&Ve(Nt,O,J),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function ui(E,O,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Ut=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new mi(1,1,{generateMipmaps:!0,type:Ut?ji:ri,minFilter:Ir,samples:Math.max(4,Ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let Tt=w.state.transmissionRenderTarget[W.id],Nt=W.viewport||j;Tt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);let wt=A.getRenderTarget(),Pt=A.getActiveCubeFace(),Bt=A.getActiveMipmapLevel();A.setRenderTarget(Tt),A.getClearColor(Z),lt=A.getClearAlpha(),lt<1&&A.setClearColor(16777215,.5),A.clear(),Ge&&N.render(J);let Jt=A.toneMapping;A.toneMapping=cr;let oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Zt===!0&&et.setGlobalState(A.clippingPlanes,W),Ve(E,J,W),kt.updateMultisampleRenderTarget(Tt),kt.updateRenderTargetMipmap(Tt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ae=0,je=O.length;ae<je;ae++){let Ie=O[ae],{object:Re,geometry:Rn,material:Ot,group:Hn}=Ie;if(Ot.side===lr&&Re.layers.test(W.layers)){let _e=Ot.side;Ot.side=ln,Ot.needsUpdate=!0,Ke(Re,J,W,Rn,Ot,Hn),Ot.side=_e,Ot.needsUpdate=!0,Ut=!0}}Ut===!0&&(kt.updateMultisampleRenderTarget(Tt),kt.updateRenderTargetMipmap(Tt))}A.setRenderTarget(wt,Pt,Bt),A.setClearColor(Z,lt),oe!==void 0&&(W.viewport=oe),A.toneMapping=Jt}function Ve(E,O,J){let W=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Tt=E.length;Y<Tt;Y++){let Nt=E[Y],{object:wt,geometry:Pt,group:Bt}=Nt,Jt=Nt.material;Jt.allowOverride===!0&&W!==null&&(Jt=W),wt.layers.test(J.layers)&&Ke(wt,O,J,Pt,Jt,Bt)}}function Ke(E,O,J,W,Y,Tt){D!==null&&Y.isNodeMaterial&&D.setObject(E,Y),E.onBeforeRender(A,O,J,W,Y,Tt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(A,O,J,W,E,Tt),Y.transparent===!0&&Y.side===lr&&Y.forceSinglePass===!1?(Y.side=ln,Y.needsUpdate=!0,A.renderBufferDirect(J,O,W,Y,E,Tt),Y.side=os,Y.needsUpdate=!0,A.renderBufferDirect(J,O,W,Y,E,Tt),Y.side=lr):A.renderBufferDirect(J,O,W,Y,E,Tt),E.onAfterRender(A,O,J,W,Y,Tt)}function sn(E){let O=0;for(let J of E)J.texture!==null&&O++;return O}function fi(E,O,J){O.isScene!==!0&&(O=Qt);let W=Ft.get(E),Y=w.state.lights,Tt=w.state.shadowsArray,Nt=Y.state.version,wt=st.getParameters(E,Y.state,Tt,O,J,w.state.lightProbeGridArray),Pt=st.getProgramCacheKey(wt),Bt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=R.get(E.envMap||W.environment,Jt),W.envMapRotation=W.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",Rt),Bt=new Map,W.programs=Bt,W.programVariants=new Map);let oe=Bt.get(Pt);if(oe!==void 0){if(W.currentProgram===oe&&W.lightsStateVersion===Nt)return He(E,wt),oe}else wt.uniforms=st.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,J,wt),E.onBeforeCompile(wt,A),oe=st.acquireProgram(wt,Pt),Bt.set(Pt,oe),W.uniforms=wt.uniforms;let Ut=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=et.uniform),He(E,wt),W.needsLights=yc(E),W.lightsStateVersion=Nt,W.needsLights&&(Ut.ambientLightColor.value=Y.state.ambient,Ut.lightProbe.value=Y.state.probe,Ut.sunLights.value=Y.state.sun,Ut.sunLightShadows.value=Y.state.sunShadow,Ut.directionalLights.value=Y.state.directional,Ut.directionalLightShadows.value=Y.state.directionalShadow,Ut.spotLights.value=Y.state.spot,Ut.spotLightShadows.value=Y.state.spotShadow,Ut.rectAreaLights.value=Y.state.rectArea,Ut.ltc_1.value=Y.state.rectAreaLTC1,Ut.ltc_2.value=Y.state.rectAreaLTC2,Ut.pointLights.value=Y.state.point,Ut.pointLightShadows.value=Y.state.pointShadow,Ut.hemisphereLights.value=Y.state.hemi,Ut.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ut.sunShadowCascade.value=Y.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Y.state.spotLightMatrix,Ut.spotLightMap.value=Y.state.spotLightMap,Ut.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=sn(w.state.lightProbeGridArray),W.currentProgram=oe,W.uniformsList=null,oe}function fo(E,O,J,W,Y){let Tt=Ft.get(E),Nt=Tt.currentProgram.id+","+W+","+Y,wt=Tt.programVariants.get(Nt);return wt===void 0?(wt=fi(E,O,J),Tt.programVariants.set(Nt,wt)):(Tt.currentProgram=wt,Tt.uniformsList=null,Tt.outputColorSpace=W,Tt.toneMapping=Y),wt}function on(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Jo.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function He(E,O){let J=Ft.get(E);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Ei(E,O,J,W,Y){O.isScene!==!0&&(O=Qt),kt.resetTextureUnits();let Tt=O.fog,Nt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,wt=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:le.workingColorSpace,Pt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Bt=R.get(W.envMap||Nt,Pt),Jt=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,oe=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!J.morphAttributes.position,ae=!!J.morphAttributes.normal,je=!!J.morphAttributes.color,Ie=cr;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ie=A.toneMapping);let Re=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Rn=Re!==void 0?Re.length:0,Ot=Ft.get(W),Hn=w.state.lights;if(Zt===!0&&($===!0||E!==P)){let Oe=E===P&&W.id===H;et.setState(W,E,Oe)}let _e=!1,Ts=!1;W.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Hn.state.version||Y.isBatchedMesh&&Ot.batching===!1||!Y.isBatchedMesh&&Ot.batching===!0||Y.isBatchedMesh&&Ot.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ot.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ot.instancing===!1||!Y.isInstancedMesh&&Ot.instancing===!0||Y.isSkinnedMesh&&Ot.skinning===!1||!Y.isSkinnedMesh&&Ot.skinning===!0||Y.isInstancedMesh&&Ot.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ot.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ot.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ot.instancingMorph===!1&&Y.morphTexture!==null||Ot.envMap!==Bt||W.fog===!0&&Ot.fog!==Tt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==et.numPlanes||Ot.numIntersection!==et.numIntersection)||Ot.vertexAlphas!==Jt||Ot.vertexTangents!==oe||Ot.morphTargets!==Ut||Ot.morphNormals!==ae||Ot.morphColors!==je||Ot.morphTargetsCount!==Rn||Ot.numLightProbeGrids!==sn(w.state.lightProbeGridArray)?_e=!0:(Ot.outputColorSpace!==wt||Ot.toneMapping!==Ie)&&(Ts=!0):(_e=!0,Ot.__version=W.version);let Pn=Ot.currentProgram;(_e===!0||Ts===!0)&&(Pn=Ts===!0?fo(W,O,Y,wt,Ie):fi(W,O,Y),D&&W.isNodeMaterial&&D.onUpdateProgram(W,Pn,Ot));let Sc=!1,Yr=!1,Es=!1,ue=Pn.getUniforms(),vn=Ot.uniforms;if(mt.useProgram(Pn.program)&&(Sc=!0,Yr=!0,Es=!0),W.id!==H&&(H=W.id,Yr=!0),Sc||P!==E){mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ue.setValue(z,"projectionMatrix",E.projectionMatrix),ue.setValue(z,"viewMatrix",E.matrixWorldInverse);let dn=ue.map.cameraPosition;dn!==void 0&&dn.setValue(z,Te.setFromMatrixPosition(E.matrixWorld)),Ht.logarithmicDepthBuffer&&ue.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ue.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),P!==E&&(P=E,Yr=!0,Es=!0)}if(Ot.needsLights&&(Hn.state.sunShadowMap.length>0&&ue.setValue(z,"sunShadowMap",Hn.state.sunShadowMap,kt),Hn.state.directionalShadowMap.length>0&&ue.setValue(z,"directionalShadowMap",Hn.state.directionalShadowMap,kt),Hn.state.spotShadowMap.length>0&&ue.setValue(z,"spotShadowMap",Hn.state.spotShadowMap,kt),Hn.state.pointShadowMap.length>0&&ue.setValue(z,"pointShadowMap",Hn.state.pointShadowMap,kt)),Y.isSkinnedMesh){ue.setOptional(z,Y,"bindMatrix"),ue.setOptional(z,Y,"bindMatrixInverse");let Oe=Y.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ue.setValue(z,"boneTexture",Oe.boneTexture,kt))}Y.isBatchedMesh&&(ue.setOptional(z,Y,"batchingTexture"),ue.setValue(z,"batchingTexture",Y._matricesTexture,kt),ue.setOptional(z,Y,"batchingIdTexture"),ue.setValue(z,"batchingIdTexture",Y._indirectTexture,kt),ue.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ue.setValue(z,"batchingColorTexture",Y._colorsTexture,kt));let Wi=J.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&tt.update(Y,J,Pn),(Yr||Ot.receiveShadow!==Y.receiveShadow)&&(Ot.receiveShadow=Y.receiveShadow,ue.setValue(z,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(vn.envMapIntensity.value=O.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=lw()),Yr){if(ue.setValue(z,"toneMappingExposure",A.toneMappingExposure),Ot.needsLights&&Ra(vn,Es),Tt&&W.fog===!0&&dt.refreshFogUniforms(vn,Tt),dt.refreshMaterialUniforms(vn,W,F,bt,w.state.transmissionRenderTarget[E.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Oe=y,dn=0;for(let Sr of w.state.lightProbeGridArray)Sr.texture!==null&&(Oe.textures[dn]=Sr.texture,Oe.min[dn]=Sr.boundingBox.min,Oe.max[dn]=Sr.boundingBox.max,Oe.resolution[dn]=Sr.resolution,dn++);for(let Sr in Oe)Oe[Sr].length=dn;vn.probesSH.value=Oe.textures,vn.probesMin.value=Oe.min,vn.probesMax.value=Oe.max,vn.probesResolution.value=Oe.resolution}Jo.upload(z,on(Ot),vn,kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Jo.upload(z,on(Ot),vn,kt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ue.setValue(z,"center",Y.center),ue.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ue.setValue(z,"normalMatrix",Y.normalMatrix),ue.setValue(z,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Oe=W.uniformsGroups;for(let dn=0,Sr=Oe.length;dn<Sr;dn++){let Wm=Oe[dn];ht.update(Wm,Pn),ht.bind(Wm,Pn)}}return Pn}function Ra(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function yc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(E,O,J){let W=Ft.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ft.get(E.texture).__webglTexture=O,Ft.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let J=Ft.get(E);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,J=0){K=E,V=O,U=J;let W=null,Y=!1,Tt=!1;if(E){let wt=Ft.get(E);if(wt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(z.FRAMEBUFFER,wt.__webglFramebuffer),j.copy(E.viewport),pt.copy(E.scissor),It=E.scissorTest,mt.viewport(j),mt.scissor(pt),mt.setScissorTest(It),H=-1;return}else if(wt.__webglFramebuffer===void 0)kt.setupRenderTarget(E);else if(wt.__hasExternalTextures)kt.rebindTextures(E,Ft.get(E.texture).__webglTexture,Ft.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Jt=E.depthTexture;if(wt.__boundDepthTexture!==Jt){if(Jt!==null&&Ft.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(E)}}let Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Tt=!0);let Bt=Ft.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[O])?W=Bt[O][J]:W=Bt[O],Y=!0):E.samples>0&&kt.useMultisampledRTT(E)===!1?W=Ft.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?W=Bt[J]:W=Bt,j.copy(E.viewport),pt.copy(E.scissor),It=E.scissorTest}else j.copy(at).multiplyScalar(F).floor(),pt.copy(Ct).multiplyScalar(F).floor(),It=At;if(J!==0&&(W=k),mt.bindFramebuffer(z.FRAMEBUFFER,W)&&mt.drawBuffers(E,W),mt.viewport(j),mt.scissor(pt),mt.setScissorTest(It),Y){let wt=Ft.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,J)}else if(Tt){let wt=O;for(let Pt=0;Pt<E.textures.length;Pt++){let Bt=Ft.get(E.textures[Pt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pt,Bt.__webglTexture,J,wt)}}else if(E!==null&&J!==0){let wt=Ft.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wt.__webglTexture,J)}H=-1};function qr(E){let O=Ft.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=Ht.textureFormatReadable(E.format),O.__typeReadable=Ht.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,J,W,Y,Tt,Nt,wt=0){if(!(E&&E.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){mt.bindFramebuffer(z.FRAMEBUFFER,Pt);try{let Bt=E.textures[wt],Jt=Bt.format,oe=Bt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wt);let Ut=qr(Bt);if(Ut.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-W&&J>=0&&J<=E.height-Y&&z.readPixels(O,J,W,Y,ut.convert(Jt),ut.convert(oe),Tt)}finally{let Bt=K!==null?Ft.get(K).__webglFramebuffer:null;mt.bindFramebuffer(z.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,O,J,W,Y,Tt,Nt,wt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(O>=0&&O<=E.width-W&&J>=0&&J<=E.height-Y){mt.bindFramebuffer(z.FRAMEBUFFER,Pt);let Bt=E.textures[wt],Jt=Bt.format,oe=Bt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wt);let Ut=qr(Bt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ae),z.bufferData(z.PIXEL_PACK_BUFFER,Tt.byteLength,z.STREAM_READ),z.readPixels(O,J,W,Y,ut.convert(Jt),ut.convert(oe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let je=K!==null?Ft.get(K).__webglFramebuffer:null;mt.bindFramebuffer(z.FRAMEBUFFER,je);let Ie=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await a0(z,Ie,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ae),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Tt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ae),z.deleteSync(Ie),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,J=0){let W=Math.pow(2,-J),Y=Math.floor(E.image.width*W),Tt=Math.floor(E.image.height*W),Nt=O!==null?O.x:0,wt=O!==null?O.y:0;kt.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Nt,wt,Y,Tt),mt.unbindTexture()},this.copyTextureToTexture=function(E,O,J=null,W=null,Y=0,Tt=0){let Nt,wt,Pt,Bt,Jt,oe,Ut,ae,je,Ie=E.isCompressedTexture?E.mipmaps[Tt]:E.image;if(J!==null)Nt=J.max.x-J.min.x,wt=J.max.y-J.min.y,Pt=J.isBox3?J.max.z-J.min.z:1,Bt=J.min.x,Jt=J.min.y,oe=J.isBox3?J.min.z:0;else{let ue=Math.pow(2,-Y);Nt=Math.floor(Ie.width*ue),wt=Math.floor(Ie.height*ue),E.isDataArrayTexture?Pt=Ie.depth:E.isData3DTexture?Pt=Math.floor(Ie.depth*ue):Pt=1,Bt=0,Jt=0,oe=0}W!==null?(Ut=W.x,ae=W.y,je=W.z):(Ut=0,ae=0,je=0);let Re=ut.convert(O.format),Rn=ut.convert(O.type),Ot;O.isData3DTexture?(kt.setTexture3D(O,0),Ot=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(kt.setTexture2DArray(O,0),Ot=z.TEXTURE_2D_ARRAY):(kt.setTexture2D(O,0),Ot=z.TEXTURE_2D),mt.activeTexture(z.TEXTURE0),mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Hn=mt.getParameter(z.UNPACK_ROW_LENGTH),_e=mt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ts=mt.getParameter(z.UNPACK_SKIP_PIXELS),Pn=mt.getParameter(z.UNPACK_SKIP_ROWS),Sc=mt.getParameter(z.UNPACK_SKIP_IMAGES);mt.pixelStorei(z.UNPACK_ROW_LENGTH,Ie.width),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ie.height),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Bt),mt.pixelStorei(z.UNPACK_SKIP_ROWS,Jt),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,oe);let Yr=E.isDataArrayTexture||E.isData3DTexture,Es=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let ue=Ft.get(E),vn=Ft.get(O),Wi=Ft.get(ue.__renderTarget),Oe=Ft.get(vn.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,Wi.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let dn=0;dn<Pt;dn++)Yr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ft.get(E).__webglTexture,Y,oe+dn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ft.get(O).__webglTexture,Tt,je+dn)),z.blitFramebuffer(Bt,Jt,Bt+Nt,Jt+wt,Ut,ae,Ut+Nt,ae+wt,z.DEPTH_BUFFER_BIT,z.NEAREST);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Ft.has(E)){let ue=Ft.get(E),vn=Ft.get(O);mt.bindFramebuffer(z.READ_FRAMEBUFFER,I),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let Wi=0;Wi<Pt;Wi++)Yr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ue.__webglTexture,Y,oe+Wi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ue.__webglTexture,Y),Es?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vn.__webglTexture,Tt,je+Wi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vn.__webglTexture,Tt),Y!==0?z.blitFramebuffer(Bt,Jt,Bt+Nt,Jt+wt,Ut,ae,Ut+Nt,ae+wt,z.COLOR_BUFFER_BIT,z.NEAREST):Es?z.copyTexSubImage3D(Ot,Tt,Ut,ae,je+Wi,Bt,Jt,Nt,wt):z.copyTexSubImage2D(Ot,Tt,Ut,ae,Bt,Jt,Nt,wt);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Es?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ot,Tt,Ut,ae,je,Nt,wt,Pt,Re,Rn,Ie.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Ot,Tt,Ut,ae,je,Nt,wt,Pt,Re,Ie.data):z.texSubImage3D(Ot,Tt,Ut,ae,je,Nt,wt,Pt,Re,Rn,Ie):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Tt,Ut,ae,Nt,wt,Re,Rn,Ie.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Tt,Ut,ae,Ie.width,Ie.height,Re,Ie.data):z.texSubImage2D(z.TEXTURE_2D,Tt,Ut,ae,Nt,wt,Re,Rn,Ie);mt.pixelStorei(z.UNPACK_ROW_LENGTH,Hn),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_e),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ts),mt.pixelStorei(z.UNPACK_SKIP_ROWS,Pn),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Sc),Tt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Ot),mt.unbindTexture()},this.initRenderTarget=function(E){Ft.get(E).__webglFramebuffer===void 0&&kt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?kt.setTextureCube(E,0):E.isData3DTexture?kt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?kt.setTexture2DArray(E,0):kt.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){V=0,U=0,K=null,mt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var bu=class extends Rr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Nn;t.deleteAttribute("uv");let e=new gi({side:ln}),n=new gi,i=new ul(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new Xt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new $a(t,n,6),a=new tn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Xt(t,ta(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Xt(t,ta(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Xt(t,ta(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Xt(t,ta(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Xt(t,ta(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Xt(t,ta(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ta(r){return new Ls({color:0,emissive:16777215,emissiveIntensity:r})}function W0(){try{let r=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(r.getContext("webgl2")||r.getContext("webgl")))}catch{return!1}}function wu(r,t,{fov:e=32,small:n=!1}={}){let i=new jo({canvas:r,antialias:!0,alpha:!0});i.setPixelRatio(Math.min(window.devicePixelRatio||1,window.innerWidth<900?2:1.5)),i.outputColorSpace=yn,i.toneMapping=ml,i.toneMappingExposure=.92,i.shadowMap.enabled=!0;let s=window.innerWidth<900;i.shadowMap.type=s?ss:Us;let o=new Rr,a=new Ko(i);o.environment=a.fromScene(new bu,.04).texture,o.environmentIntensity=.55;let l=new mn(e,1,.1,100),c=new B(0,1.2,0);l.position.set(0,4.2,9.5);let h=new Ns(16773596,2.4);h.position.set(4,8,5),h.castShadow=!0;let u=n||window.innerWidth<900?1024:2048;h.shadow.mapSize.set(u,u),Object.assign(h.shadow.camera,{left:-5,right:5,top:5,bottom:-5}),h.shadow.radius=6,h.shadow.bias=-5e-4,o.add(h,new Ds(16774890,9075302,.6));let f=new Ze;o.add(f);let d=new Xt(new Ji(40,40),new sl({opacity:.16}));d.rotation.x=-Math.PI/2,d.receiveShadow=!0,f.add(d);let m={renderer:i,scene:o,camera:l,target:c,rig:f,onResize:null,onFrame:null};m.resize=()=>{let v=r.clientWidth||t.clientWidth,S=r.clientHeight||t.clientHeight;!v||!S||(i.setSize(v,S,!1),l.aspect=v/S,m.onResize&&m.onResize(v,S),l.updateProjectionMatrix())},window.addEventListener("resize",()=>{m.resize(),m.render()}),m.render=()=>{l.lookAt(c),i.render(o,l)};let g=!0,_=!1,p=v=>{if(!g||!m.animate){_=!1;return}m.onFrame&&m.onFrame(v/1e3),m.render(),requestAnimationFrame(p)};return m.animate=!1,m.start=()=>{m.animate=!0,!_&&g&&(_=!0,requestAnimationFrame(p))},"IntersectionObserver"in window&&new IntersectionObserver(v=>{g=v.some(S=>S.isIntersecting),g&&m.animate&&m.start()}).observe(t),m.resize(),"ResizeObserver"in window&&new ResizeObserver(()=>{m.resize(),m.render()}).observe(r),m}var ea=(r,t)=>r.toLocaleDateString("en-US",t);function cw(r,t){let e=new Date(r,t,1),n=s=>new Date(e.getFullYear(),e.getMonth(),s),i=n(n(22).getDay()===0?23:22);return{key:`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}`,month:ea(e,{month:"long"}),monthYear:ea(e,{month:"long",year:"numeric"}),deadline:ea(n(15),{month:"short",day:"numeric"}),ships:ea(n(18),{month:"long",day:"numeric"}),arrives:ea(i,{weekday:"long",month:"long",day:"numeric"}),reveal:ea(n(16),{month:"long",day:"numeric"}),revealOn:n(16),shipsOn:n(18),arrivesOn:i}}function hw(r=0){let t=new Date;return cw(t.getFullYear(),t.getMonth()+(t.getDate()>15?1:0)-r)}var Tu=r=>hw(r.monthsAgo).monthYear;function Nr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Q0(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var li={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ul={duration:.5,overwrite:!1,delay:0},bp,Sn,Ue,Ui=1e8,Ee=1/Ui,mp=Math.PI*2,uw=mp/4,fw=0,t_=Math.sqrt,dw=Math.cos,pw=Math.sin,un=function(t){return typeof t=="string"},We=function(t){return typeof t=="function"},Or=function(t){return typeof t=="number"},Fu=function(t){return typeof t=="undefined"},dr=function(t){return typeof t=="object"},ai=function(t){return t!==!1},wp=function(){return typeof window!="undefined"},Eu=function(t){return We(t)||un(t)},e_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Fn=Array.isArray,mw=/random\([^)]+\)/g,gw=/,\s*/g,X0=/(?:-?\.?\d|\.)+/gi,Tp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ws=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,lp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Ep=/[+-]=-?[.\d]+/,_w=/[^,'"\[\]\s]+/gi,xw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Be,ur,gp,Ap,vi={},Pu={},n_,i_=function(t){return(Pu=ia(t,vi))&&Bn},Bu=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Ol=function(t,e){return!e&&console.warn(t)},r_=function(t,e){return t&&(vi[t]=e)&&Pu&&(Pu[t]=e)||vi},Fl=function(){return 0},vw={suppressEvents:!0,isStart:!0,kill:!1},Au={suppressEvents:!0,kill:!1},yw={suppressEvents:!0},Cp={},hs=[],_p={},s_,si={},cp={},q0=30,Cu=[],Rp="",Pp=function(t){var e=t[0],n,i;if(dr(e)||We(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Cu.length;i--&&!Cu[i].targetTest(e););n=Cu[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Np(t[i],n)))||t.splice(i,1);return t},us=function(t){return t._gsap||Pp(Oi(t))[0]._gsap},Ip=function(t,e,n){return(n=t[e])&&We(n)?t[e]():Fu(n)&&t.getAttribute&&t.getAttribute(e)||n},$n=function(t,e){return(t=t.split(",")).forEach(e)||t},Xe=function(t){return Math.round(t*1e5)/1e5||0},Fe=function(t){return Math.round(t*1e7)/1e7||0},Xs=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Sw=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Iu=function(){var t=hs.length,e=hs.slice(0),n,i;for(_p={},hs.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Lp=function(t){return!!(t._initted||t._startAt||t.add)},o_=function(t,e,n,i){hs.length&&!Sn&&Iu(),t.render(e,n,i||!!(Sn&&e<0&&Lp(t))),hs.length&&!Sn&&Iu()},a_=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(_w).length<2?e:un(t)?t.trim():t},l_=function(t){return t},yi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Mw=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},ia=function(t,e){for(var n in e)t[n]=e[n];return t},Y0=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=dr(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},Lu=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Ll=function(t){var e=t.parent||Be,n=t.keyframes?Mw(Fn(t.keyframes)):yi;if(ai(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},bw=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},c_=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},zu=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},fs=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Gs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},ww=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},xp=function(t,e,n,i){return t._startAt&&(Sn?t._startAt.revert(Au):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Tw=function r(t){return!t||t._ts&&r(t.parent)},Z0=function(t){return t._repeat?ra(t._tTime,t=t.duration()+t._rDelay)*t:0},ra=function(t,e){var n=Math.floor(t=Fe(t/e));return t&&n===t?n-1:n},Du=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},ku=function(t){return t._end=Fe(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ee)||0))},Gu=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Fe(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),ku(t),n._dirty||Gs(n,t)),t},h_=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Du(t.rawTime(),e),(!e._dur||Gl(0,e.totalDuration(),n)-e._tTime>Ee)&&e.render(n,!0)),Gs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ee}},fr=function(t,e,n,i){return e.parent&&fs(e),e._start=Fe((Or(n)?n:!n&&Nu(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Be?Ni(t,n,e):t._time)+e._delay),e._end=Fe(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),c_(t,e,"_first","_last",t._sort?"_start":0),Nu(e)||(t._recent=e),i||h_(t,e),t._ts<0&&Gu(t,t._tTime),t},u_=function(t,e){return(vi.ScrollTrigger||Bu("scrollTrigger",e))&&vi.ScrollTrigger.create(e,t)},f_=function(t,e,n,i,s){if(Fp(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Sn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&s_!==oi.frame)return hs.push(t),t._lazy=[s,i],1},Ew=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Nu=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Aw=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&Ew(t)&&!(!t._initted&&Nu(t))||(t._ts<0||t._dp._ts<0)&&!Nu(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=Gl(0,t._tDur,e),h=ra(l,a),t._yoyo&&h&1&&(o=1-o),h!==ra(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||Sn||i||t._zTime===Ee||!e&&t._zTime){if(!t._initted&&f_(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?Ee:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&xp(t,e,n,!0),t._onUpdate&&!n&&xi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&xi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&fs(t,1),!n&&!Sn&&(xi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Cw=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},sa=function(t,e,n,i){var s=t._repeat,o=Fe(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:Fe(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Gu(t,t._tTime=t._tDur*a),t.parent&&ku(t),n||Gs(t.parent,t),t},$0=function(t){return t instanceof On?Gs(t):sa(t,t._dur)},Rw={_start:0,endTime:Fl,totalDuration:Fl},Ni=function r(t,e,n){var i=t.labels,s=t._recent||Rw,o=t.duration()>=Ui?s.endTime(!1):t._dur,a,l,c;return un(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Fn(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Dl=function(t,e,n){var i=Or(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ai(l.vars.inherit)&&l.parent;o.immediateRender=ai(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new $e(e[0],o,e[s+1])},ds=function(t,e){return t||t===0?e(t):e},Gl=function(t,e,n){return n<t?t:n>e?e:n},Mn=function(t,e){return!un(t)||!(e=xw.exec(t))?"":e[1]},Pw=function(t,e,n){return ds(n,function(i){return Gl(t,e,i)})},vp=[].slice,d_=function(t,e){return t&&dr(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&dr(t[0]))&&!t.nodeType&&t!==ur},Iw=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return un(i)&&!e||d_(i,1)?(s=n).push.apply(s,Oi(i)):n.push(i)})||n},Oi=function(t,e,n){return Ue&&!e&&Ue.selector?Ue.selector(t):un(t)&&!n&&(gp||!oa())?vp.call((e||Ap).querySelectorAll(t),0):Fn(t)?Iw(t,n):d_(t)?vp.call(t,0):t?[t]:[]},yp=function(t){return t=Oi(t)[0]||Ol("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Oi(e,n.querySelectorAll?n:n===t?Ol("Invalid scope")||Ap.createElement("div"):t)}},p_=function(t){return t.sort(function(){return .5-Math.random()})},m_=function(t){if(We(t))return t;var e=dr(t)?t:{each:t},n=Vs(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,u=i;return un(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(f,d,m){var g=(m||e).length,_=o[g],p,v,S,y,b,w,x,M,C;if(!_){if(C=e.grid==="auto"?0:(e.grid||[1,Ui])[1],!C){for(x=-Ui;x<(x=m[C++].getBoundingClientRect().left)&&C<g;);C<g&&C--}for(_=o[g]=[],p=l?Math.min(C,g)*h-.5:i%C,v=C===Ui?0:l?g*u/C-.5:i/C|0,x=0,M=Ui,w=0;w<g;w++)S=w%C-p,y=v-(w/C|0),_[w]=b=c?Math.abs(c==="y"?y:S):t_(S*S+y*y),b>x&&(x=b),b<M&&(M=b);i==="random"&&p_(_),_.max=x-M,_.min=M,_.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(C>g?g-1:c?c==="y"?g/C:C:Math.max(C,g/C))||0)*(i==="edges"?-1:1),_.b=g<0?s-g:s,_.u=Mn(e.amount||e.each)||0,n=n&&g<0?Ww(n):n}return g=(_[f]-_.min)/_.max||0,Fe(_.b+(n?n(g):g)*_.v)+_.u}},Sp=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Fe(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Or(n)?0:Mn(n))}},g_=function(t,e){var n=Fn(t),i,s;return!n&&dr(t)&&(i=n=t.radius||Ui,t.values?(t=Oi(t.values),(s=!Or(t[0]))&&(i*=i)):t=Sp(t.increment)),ds(e,n?We(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ui,h=0,u=t.length,f,d;u--;)s?(f=t[u].x-a,d=t[u].y-l,f=f*f+d*d):f=Math.abs(t[u]-a),f<c&&(c=f,h=u);return h=!i||c<=i?t[h]:o,s||h===o||Or(o)?h:h+Mn(o)}:Sp(t))},__=function(t,e,n,i){return ds(Fn(t)?!e:n===!0?!!(n=0):!i,function(){return Fn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Lw=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},Dw=function(t,e){return function(n){return t(parseFloat(n))+(e||Mn(n))}},Nw=function(t,e,n){return v_(t,e,0,1,n)},x_=function(t,e,n){return ds(n,function(i){return t[~~e(i)]})},Uw=function r(t,e,n){var i=e-t;return Fn(t)?x_(t,r(0,t.length),e):ds(n,function(s){return(i+(s-t)%i)%i+t})},Ow=function r(t,e,n){var i=e-t,s=i*2;return Fn(t)?x_(t,r(0,t.length-1),e):ds(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},aa=function(t){return t.replace(mw,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(gw);return __(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},v_=function(t,e,n,i,s){var o=e-t,a=i-n;return ds(s,function(l){return n+((l-t)/o*a||0)})},Fw=function r(t,e,n,i){var s=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!s){var o=un(t),a={},l,c,h,u,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Fn(t)&&!Fn(e)){for(h=[],u=t.length,f=u-2,c=1;c<u;c++)h.push(r(t[c-1],t[c]));u--,s=function(m){m*=u;var g=Math.min(f,~~m);return h[g](m-g)},n=e}else i||(t=ia(Fn(t)?[]:{},t));if(!h){for(l in e)Up.call(a,t,l,"get",e[l]);s=function(m){return kp(m,a)||(o?t.p:t)}}}return ds(n,s)},J0=function(t,e,n){var i=t.labels,s=Ui,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},xi=function(t,e,n){var i=t.vars,s=i[e],o=Ue,a=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&hs.length&&Iu(),a&&(Ue=a),h=l?s.apply(c,l):s.call(c),Ue=o,h},Pl=function(t){return fs(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Sn),t.progress()<1&&xi(t,"onInterrupt"),t},na,y_=[],S_=function(t){if(t)if(t=!t.name&&t.default||t,wp()||t.headless){var e=t.name,n=We(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Fl,render:kp,add:Up,kill:tT,modifier:Qw,rawVars:0},o={targetTest:0,get:0,getSetter:Vu,aliases:{},register:0};if(oa(),t!==i){if(si[e])return;yi(i,yi(Lu(t,s),o)),ia(i.prototype,ia(s,Lu(t,o))),si[i.prop=e]=i,t.targetTest&&(Cu.push(i),Cp[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}r_(e,i),t.register&&t.register(Bn,i,Jn)}else y_.push(t)},Pe=255,Il={aqua:[0,Pe,Pe],lime:[0,Pe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Pe],navy:[0,0,128],white:[Pe,Pe,Pe],olive:[128,128,0],yellow:[Pe,Pe,0],orange:[Pe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Pe,0,0],pink:[Pe,192,203],cyan:[0,Pe,Pe],transparent:[Pe,Pe,Pe,0]},hp=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Pe+.5|0},M_=function(t,e,n){var i=t?Or(t)?[t>>16,t>>8&Pe,t&Pe]:0:Il.black,s,o,a,l,c,h,u,f,d,m;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Il[t])i=Il[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Pe,i&Pe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Pe,t&Pe]}else if(t.substr(0,3)==="hsl"){if(i=m=t.match(X0),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,i.length>3&&(i[3]*=1),i[0]=hp(l+1/3,s,o),i[1]=hp(l,s,o),i[2]=hp(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(Tp),n&&i.length<4&&(i[3]=1),i}else i=t.match(X0)||Il.transparent;i=i.map(Number)}return e&&!m&&(s=i[0]/Pe,o=i[1]/Pe,a=i[2]/Pe,u=Math.max(s,o,a),f=Math.min(s,o,a),h=(u+f)/2,u===f?l=c=0:(d=u-f,c=h>.5?d/(2-u-f):d/(u+f),l=u===s?(o-a)/d+(o<a?6:0):u===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},b_=function(t){var e=[],n=[],i=-1;return t.split(Ur).forEach(function(s){var o=s.match(Ws)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},K0=function(t,e,n){var i="",s=(t+i).match(Ur),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!s)return t;if(s=s.map(function(f){return(f=M_(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=b_(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(Ur,"1").split(Ws),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(Ur),u=c.length-1;a<u;a++)i+=c[a]+s[a];return i+c[u]},Ur=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Il)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),Bw=/hsl[a]?\(/,Dp=function(t){var e=t.join(" "),n;if(Ur.lastIndex=0,Ur.test(e))return n=Bw.test(e),t[1]=K0(t[1],n),t[0]=K0(t[0],n,b_(t[1])),!0},Bl,oi=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,h,u,f,d,m=function g(_){var p=r()-i,v=_===!0,S,y,b,w;if((p>t||p<0)&&(n+=p-e),i+=p,b=i-n,S=b-o,(S>0||v)&&(w=++u.frame,f=b-u.time*1e3,u.time=b=b/1e3,o+=S+(S>=s?0:s-S),y=1),v||(l=c(g)),y)for(d=0;d<a.length;d++)a[d](b,f,w,_)};return u={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(_){return f/(1e3/(_||60))},wake:function(){n_&&(!gp&&wp()&&(ur=gp=window,Ap=ur.document||{},vi.gsap=Bn,(ur.gsapVersions||(ur.gsapVersions=[])).push(Bn.version),i_(Pu||ur.GreenSockGlobals||!ur.gsap&&ur||{}),y_.forEach(S_)),h=typeof requestAnimationFrame!="undefined"&&requestAnimationFrame,l&&u.sleep(),c=h||function(_){return setTimeout(_,o-u.time*1e3+1|0)},Bl=1,m(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Bl=0,c=Fl},lagSmoothing:function(_,p){t=_||1/0,e=Math.min(p||33,t)},fps:function(_){s=1e3/(_||240),o=u.time*1e3+s},add:function(_,p,v){var S=p?function(y,b,w,x){_(y,b,w,x),u.remove(S)}:_;return u.remove(_),a[v?"unshift":"push"](S),oa(),S},remove:function(_,p){~(p=a.indexOf(_))&&a.splice(p,1)&&d>=p&&d--},_listeners:a},u})(),oa=function(){return!Bl&&oi.wake()},ce={},zw=/^[\d.\-M][\d.\-,\s]/,kw=/["']/g,Gw=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(kw,"").trim():+c,i=l.substr(a+1).trim();return e},Vw=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Hw=function(t){var e=(t+"").split("("),n=ce[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Gw(e[1])]:Vw(t).split(",").map(a_)):ce._CE&&zw.test(t)?ce._CE("",t):n},Ww=function(t){return function(e){return 1-t(1-e)}},Vs=function(t,e){return t&&(We(t)?t:ce[t]||Hw(t))||e},qs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return $n(t,function(a){ce[a]=vi[a]=s,ce[o=a.toLowerCase()]=n;for(var l in s)ce[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ce[a+"."+l]=s[l]}),s},w_=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},up=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/mp*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*pw((h-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:w_(a);return s=mp/s,l.config=function(c,h){return r(t,c,h)},l},fp=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:w_(n);return i.config=function(s){return r(t,s)},i};$n("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;qs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ce.Linear.easeNone=ce.none=ce.Linear.easeIn;qs("Elastic",up("in"),up("out"),up());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};qs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);qs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});qs("Circ",function(r){return-(t_(1-r*r)-1)});qs("Sine",function(r){return r===1?1:-dw(r*uw)+1});qs("Back",fp("in"),fp("out"),fp());ce.SteppedEase=ce.steps=vi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Ee;return function(a){return((i*Gl(0,o,a)|0)+s)*n}}};Ul.ease=ce["quad.out"];$n("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Rp+=r+","+r+"Params,"});var Np=function(t,e){this.id=fw++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Ip,this.set=e?e.getSetter:Vu},zl=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,sa(this,+e.duration,1,1),this.data=e.data,Ue&&(this._ctx=Ue,Ue.data.push(this)),Bl||oi.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,sa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(oa(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Gu(this,n),!s._dp||s.parent||h_(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&fr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ee||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),o_(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Z0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Z0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ra(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ee?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Du(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ee?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Gl(-Math.abs(this._delay),a,s),i!==!1),ku(this),ww(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{oa(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ee,o;if(s)for(this._tTime-=Ee,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Ee){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=Fe(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&fr(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(ai(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Du(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=yw);var i=Sn;return Sn=n,Lp(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Sn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,$0(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,$0(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Ni(this,n),ai(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ai(i)),this._dur||(this._zTime=-Ee),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ee:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ee,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ee)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=We(n)?n:l_,l=function(){var h=i.then;i.then=null,s&&s(),We(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Pl(this)},r})();yi(zl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ee,_prom:0,_ps:!1,_rts:1});var On=(function(r){Q0(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ai(n.sortChildren),Be&&fr(n.parent||Be,Nr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&u_(Nr(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return Dl(0,arguments,this),this},e.from=function(i,s,o){return Dl(1,arguments,this),this},e.fromTo=function(i,s,o,a){return Dl(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,Ll(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new $e(i,s,Ni(this,o),1),this},e.call=function(i,s,o){return fr(this,$e.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new $e(i,o,Ni(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,h){return o.runBackwards=1,Ll(o).immediateRender=ai(o.immediateRender),this.staggerTo(i,s,o,a,l,c,h)},e.staggerFromTo=function(i,s,o,a,l,c,h,u){return a.startAt=o,Ll(a).immediateRender=ai(a.immediateRender),this.staggerTo(i,s,a,l,c,h,u)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Fe(i),u=this._zTime<0!=i<0&&(this._initted||!c),f,d,m,g,_,p,v,S,y,b,w,x;if(this!==Be&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),f=h,y=this._start,S=this._ts,p=!S,u&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,_=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(_*100+i,s,o);if(f=Fe(h%_),h===l?(g=this._repeat,f=c):(b=Fe(h/_),g=~~b,g&&g===b&&(f=c,g--),f>c&&(f=c)),b=ra(this._tTime,_),!a&&this._tTime&&b!==g&&this._tTime-b*_-this._dur<=0&&(b=g),w&&g&1&&(f=c-f,x=1),g!==b&&!this._lock){var M=w&&b&1,C=M===(w&&g&1);if(g<b&&(M=!M),a=M?0:h%c?c:h,this._lock=1,this.render(a||(x?0:Fe(g*_)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&xi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=g),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Cw(this,Fe(a),Fe(f)),v&&(h-=f-(f=v._start))),this._tTime=h,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!s&&!b&&(xi(this,"onStart"),this._tTime!==h))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(m=d._next,(d._act||f>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!p){v=0,m&&(h+=this._zTime=-Ee);break}}d=m}else{d=this._last;for(var A=i<0?i:f;d;){if(m=d._prev,(d._act||A<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(A-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(A-d._start)*d._ts,s,o||Sn&&Lp(d)),f!==this._time||!this._ts&&!p){v=0,m&&(h+=this._zTime=A?-Ee:Ee);break}}d=m}}if(v&&!s&&(this.pause(),v.render(f>=a?0:-Ee)._zTime=f>=a?1:-1,this._ts))return this._start=y,ku(this),this.render(i,s,o);this._onUpdate&&!s&&xi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(y===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&fs(this,1),!s&&!(i<0&&!a)&&(h||a||!l)&&(xi(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Or(s)||(s=Ni(this,s,i)),!(i instanceof zl)){if(Fn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(un(i))return this.addLabel(i,s);if(We(i))i=$e.delayedCall(0,i);else return this}return this!==i?fr(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ui);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof $e?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return un(i)?this.removeLabel(i):We(i)?this.killTweensOf(i):(i.parent===this&&zu(this,i),i===this._recent&&(this._recent=this._last),Gs(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Fe(oi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Ni(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=$e.delayedCall(0,s||Fl,o);return a.data="isPause",this._hasPause=1,fr(this,a,Ni(this,i))},e.removePause=function(i){var s=this._first;for(i=Ni(this,i);s;)s._start===i&&s.data==="isPause"&&fs(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)cs!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=Oi(i),l=this._first,c=Or(s),h;l;)l instanceof $e?Sw(l._targets,a)&&(c?(!cs||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=Ni(o,i),l=s,c=l.startAt,h=l.onStart,u=l.onStartParams,f=l.immediateRender,d,m=$e.to(o,yi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ee,onStart:function(){if(o.pause(),!d){var _=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==_&&sa(m,_,0,1).render(m._time,!0,!0),d=1}h&&h.apply(m,u||[])}},s));return f?m.render(0):m},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,yi({startAt:{time:Ni(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),J0(this,Ni(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),J0(this,Ni(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ee)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Fe(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Gs(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Gs(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ui,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,fr(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Fe(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;sa(o,o===Be&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Be._ts&&(o_(Be,Du(i,Be)),s_=oi.frame),oi.frame>=q0){q0+=li.autoSleep||120;var s=Be._first;if((!s||!s._ts)&&li.autoSleep&&oi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||oi.sleep()}}},t})(zl);yi(On.prototype,{_lock:0,_hasPause:0,_forcing:0});var Xw=function(t,e,n,i,s,o,a){var l=new Jn(this._pt,t,e,0,1,zp,null,s),c=0,h=0,u,f,d,m,g,_,p,v;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=aa(i)),o&&(v=[n,i],o(v,t,e),n=v[0],i=v[1]),f=n.match(lp)||[];u=lp.exec(i);)m=u[0],g=i.substring(c,u.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),m!==f[h++]&&(_=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:_,c:m.charAt(1)==="="?Xs(_,m)-_:parseFloat(m)-_,m:d&&d<4?Math.round:0},c=lp.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Ep.test(i)||p)&&(l.e=0),this._pt=l,l},Up=function(t,e,n,i,s,o,a,l,c,h){We(i)&&(i=i(s||0,t,o));var u=t[e],f=n!=="get"?n:We(u)?c?t[e.indexOf("set")||!We(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,d=We(u)?c?Jw:E_:Bp,m;if(un(i)&&(~i.indexOf("random(")&&(i=aa(i)),i.charAt(1)==="="&&(m=Xs(f,i)+(Mn(f)||0),(m||m===0)&&(i=m))),!h||f!==i||Mp)return!isNaN(f*i)&&i!==""?(m=new Jn(this._pt,t,e,+f||0,i-(f||0),typeof u=="boolean"?jw:A_,0,d),c&&(m.fp=c),a&&m.modifier(a,this,t),this._pt=m):(!u&&!(e in t)&&Bu(e,i),Xw.call(this,t,e,f,i,d,l||li.stringFilter,c))},qw=function(t,e,n,i,s){if(We(t)&&(t=Nl(t,s,e,n,i)),!dr(t)||t.style&&t.nodeType||Fn(t)||e_(t))return un(t)?Nl(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=Nl(t[a],s,e,n,i);return o},Op=function(t,e,n,i,s,o){var a,l,c,h;if(si[t]&&(a=new si[t]).init(s,a.rawVars?e[t]:qw(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Jn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==na))for(c=n._ptLookup[n._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},cs,Mp,Fp=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,f=i.keyframes,d=i.autoRevert,m=t._dur,g=t._startAt,_=t._targets,p=t.parent,v=p&&p.data==="nested"?p.vars.targets:_,S=t._overwrite==="auto"&&!bp,y=t.timeline,b=i.easeReverse||u,w,x,M,C,A,L,D,k,I,G,V,U,K;if(y&&(!f||!s)&&(s="none"),t._ease=Vs(s,Ul.ease),t._rEase=b&&(Vs(b)||t._ease),t._from=!y&&!!i.runBackwards,t._from&&(t.ratio=1),!y||f&&!i.stagger){if(k=_[0]?us(_[0]).harness:0,U=k&&i[k.prop],w=Lu(i,Cp),g&&(g._zTime<0&&g.progress(1),e<0&&h&&a&&!d?g.render(-1,!0):g.revert(h&&m?Au:vw),g._lazy=0),o){if(fs(t._startAt=$e.set(_,yi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&ai(l),startAt:null,delay:0,onUpdate:c&&function(){return xi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Sn||!a&&!d)&&t._startAt.revert(Au),a&&m&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&m&&!g){if(e&&(a=!1),M=yi({overwrite:!1,data:"isFromStart",lazy:a&&!g&&ai(l),immediateRender:a,stagger:0,parent:p},w),U&&(M[k.prop]=U),fs(t._startAt=$e.set(_,M)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Sn?t._startAt.revert(Au):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Ee,Ee);else if(!e)return}for(t._pt=t._ptCache=0,l=m&&ai(l)||l&&!m,x=0;x<_.length;x++){if(A=_[x],D=A._gsap||Pp(_)[x]._gsap,t._ptLookup[x]=G={},_p[D.id]&&hs.length&&Iu(),V=v===_?x:v.indexOf(A),k&&(I=new k).init(A,U||w,t,V,v)!==!1&&(t._pt=C=new Jn(t._pt,A,I.name,0,1,I.render,I,0,I.priority),I._props.forEach(function(H){G[H]=C}),I.priority&&(L=1)),!k||U)for(M in w)si[M]&&(I=Op(M,w,t,V,A,v))?I.priority&&(L=1):G[M]=C=Up.call(t,A,M,"get",w[M],V,v,0,i.stringFilter);t._op&&t._op[x]&&t.kill(A,t._op[x]),S&&t._pt&&(cs=t,Be.killTweensOf(A,G,t.globalTime(e)),K=!t.parent,cs=0),t._pt&&l&&(_p[D.id]=1)}L&&Gp(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!K,f&&e<=0&&y.render(Ui,!0,!0)},Yw=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,f,d;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,d=t._targets.length;d--;){if(h=f[d][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Mp=1,t.vars[e]="+=0",Fp(t,a),Mp=0,l?Ol(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(d=c.length;d--;)u=c[d],h=u._pt||u,h.s=(i||i===0)&&!s?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=Xe(n)+Mn(u.e)),u.b&&(u.b=h.s+Mn(u.b))},Zw=function(t,e){var n=t[0]?us(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=ia({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},$w=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(Fn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Nl=function(t,e,n,i,s){return We(t)?t.call(e,n,i,s):un(t)&&~t.indexOf("random(")?aa(t):t},Uu=Rp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",T_={};$n(Uu+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return T_[r]=1});Uu=Uu.split(",");var $e=(function(r){Q0(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Ll(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,f=l.stagger,d=l.overwrite,m=l.keyframes,g=l.defaults,_=l.scrollTrigger,p=i.parent||Be,v=(Fn(n)||e_(n)?Or(n[0]):"length"in i)?[n]:Oi(n),S,y,b,w,x,M,C,A;if(a._targets=v.length?Pp(v):Ol("GSAP target "+n+" not found. https://gsap.com",!li.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,m||f||Eu(c)||Eu(h)){i=a.vars;var L=i.easeReverse||i.yoyoEase;if(S=a.timeline=new On({data:"nested",defaults:g||{},targets:p&&p.data==="nested"?p.vars.targets:v}),S.kill(),S.parent=S._dp=Nr(a),S._start=0,f||Eu(c)||Eu(h)){if(w=v.length,C=f&&m_(f),dr(f))for(x in f)~Uu.indexOf(x)&&(A||(A={}),A[x]=f[x]);for(y=0;y<w;y++)b=Lu(i,T_),b.stagger=0,L&&(b.easeReverse=L),A&&ia(b,A),M=v[y],b.duration=+Nl(c,Nr(a),y,M,v),b.delay=(+Nl(h,Nr(a),y,M,v)||0)-a._delay,!f&&w===1&&b.delay&&(a._delay=h=b.delay,a._start+=h,b.delay=0),S.to(M,b,C?C(y,M,v):0),S._ease=ce.none;S.duration()?c=h=0:a.timeline=0}else if(m){Ll(yi(S.vars.defaults,{ease:"none"})),S._ease=Vs(m.ease||i.ease||"none");var D=0,k,I,G;if(Fn(m))m.forEach(function(V){return S.to(v,V,">")}),S.duration();else{b={};for(x in m)x==="ease"||x==="easeEach"||$w(x,m[x],b,m.easeEach);for(x in b)for(k=b[x].sort(function(V,U){return V.t-U.t}),D=0,y=0;y<k.length;y++)I=k[y],G={ease:I.e,duration:(I.t-(y?k[y-1].t:0))/100*c},G[x]=I.v,S.to(v,G,D),D+=G.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return d===!0&&!bp&&(cs=Nr(a),Be.killTweensOf(v),cs=0),fr(p,Nr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!m&&a._start===Fe(p._time)&&ai(u)&&Tw(Nr(a))&&p.data!=="nested")&&(a._tTime=-Ee,a.render(Math.max(0,-h)||0)),_&&u_(Nr(a),_),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-Ee&&!h?l:i<Ee?0:i,f,d,m,g,_,p,v,S;if(!c)Aw(this,i,s,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=u,S=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,s,o);if(f=Fe(u%g),u===l?(m=this._repeat,f=c):(_=Fe(u/g),m=~~_,m&&m===_?(f=c,m--):f>c&&(f=c)),p=this._yoyo&&m&1,p&&(f=c-f),_=ra(this._tTime,g),f===a&&!o&&this._initted&&m===_)return this._tTime=u,this;m!==_&&this.vars.repeatRefresh&&!p&&!this._lock&&f!==g&&this._initted&&(this._lock=o=1,this.render(Fe(g*m),!0).invalidate()._lock=0)}if(!this._initted){if(f_(this,h?i:f,o,s,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==_))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var y=f<a;if(y!==this._inv){var b=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(y?-1:1)/b:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=u,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!s&&!_&&(xi(this,"onStart"),this._tTime!==u))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;S&&S.render(i<0?i:S._dur*S._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&xp(this,i,s,o),xi(this,"onUpdate")),this._repeat&&m!==_&&this.vars.onRepeat&&!s&&this.parent&&xi(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&xp(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&fs(this,1),!s&&!(h&&!a)&&(u||a||p)&&(xi(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){Bl||oi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Fp(this,c),h=this._ease(c/this._dur),Yw(this,i,s,o,a,h,c,l)?this.resetTo(i,s,o,a,1):(Gu(this,0),this.parent||c_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Pl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Sn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,cs&&cs.vars.overwrite!==!0)._first||Pl(this),this.parent&&o!==this.timeline.totalDuration()&&sa(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Oi(i):a,c=this._ptLookup,h=this._pt,u,f,d,m,g,_,p;if((!s||s==="all")&&bw(a,l))return s==="all"&&(this._pt=0),Pl(this);for(u=this._op=this._op||[],s!=="all"&&(un(s)&&(g={},$n(s,function(v){return g[v]=1}),s=g),s=Zw(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){f=c[p],s==="all"?(u[p]=s,m=f,d={}):(d=u[p]=u[p]||{},m=s);for(g in m)_=f&&f[g],_&&((!("kill"in _.d)||_.d.kill(g)===!0)&&zu(this,_,"_pt"),delete f[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&h&&Pl(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Dl(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return Dl(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Be.killTweensOf(i,s,o)},t})(zl);yi($e.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});$n("staggerTo,staggerFrom,staggerFromTo",function(r){$e[r]=function(){var t=new On,e=vp.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Bp=function(t,e,n){return t[e]=n},E_=function(t,e,n){return t[e](n)},Jw=function(t,e,n,i){return t[e](i.fp,n)},Kw=function(t,e,n){return t.setAttribute(e,n)},Vu=function(t,e){return We(t[e])?E_:Fu(t[e])&&t.setAttribute?Kw:Bp},A_=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},jw=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},zp=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},kp=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Qw=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},tT=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?zu(this,e,"_pt"):e.dep||(n=1),e=i;return!n},eT=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Gp=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Jn=(function(){function r(e,n,i,s,o,a,l,c,h){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||A_,this.d=l||this,this.set=c||Bp,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=eT,this.m=n,this.mt=s,this.tween=i},r})();$n(Rp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Cp[r]=1});vi.TweenMax=vi.TweenLite=$e;vi.TimelineLite=vi.TimelineMax=On;Be=new On({sortChildren:!1,defaults:Ul,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});li.stringFilter=Dp;var Hs=[],Ru={},nT=[],j0=0,iT=0,dp=function(t){return(Ru[t]||nT).map(function(e){return e()})},kl=function(){var t=Date.now(),e=[];t-j0>2&&(dp("matchMediaInit"),Hs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=ur.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),dp("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),j0=t,dp("matchMedia"))},C_=(function(){function r(e,n){this.selector=n&&yp(n),this.data=[],this._r=[],this.isReverted=!1,this.id=iT++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){We(n)&&(s=i,i=n,n=We);var o=this,a=function(){var c=Ue,h=o.selector,u;return c&&c!==o&&c.data.push(o),s&&(o.selector=yp(s)),Ue=o,u=i.apply(o,arguments),We(u)&&o._r.push(u),Ue=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===We?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Ue;Ue=null,n(this),Ue=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof $e&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof On?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof $e)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Hs.length;o--;)Hs[o].id===this.id&&Hs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(kl):a.removeEventListener("change",kl)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),rT=(function(){function r(e){this.contexts=[],this.scope=e,Ue&&Ue.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){dr(n)||(n={matches:n});var o=new C_(0,s||this.scope),a=o.conditions={},l,c,h;Ue&&!o.selector&&(o.selector=Ue.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=ur.matchMedia(n[c]),l&&(Hs.indexOf(o)<0&&Hs.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(kl):l.addEventListener("change",kl),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Ou={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return S_(i)})},timeline:function(t){return new On(t)},getTweensOf:function(t,e){return Be.getTweensOf(t,e)},getProperty:function(t,e,n,i){un(t)&&(t=Oi(t)[0]);var s=us(t||{}).get,o=n?l_:a_;return n==="native"&&(n=""),t&&(e?o((si[e]&&si[e].get||s)(t,e,n,i)):function(a,l,c){return o((si[a]&&si[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Oi(t),t.length>1){var i=t.map(function(h){return Bn.quickSetter(h,e,n)}),s=i.length;return function(h){for(var u=s;u--;)i[u](h)}}t=t[0]||{};var o=si[e],a=us(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;na._pt=0,u.init(t,n?h+n:h,na,0,[t]),u.render(1,u),na._pt&&kp(1,na)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,s=Bn.to(t,yi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return s.resetTo(e,l,c,h)};return o.tween=s,o},isTweening:function(t){return Be.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Vs(t.ease,Ul.ease)),Y0(Ul,t||{})},config:function(t){return Y0(li,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!si[a]&&!vi[a]&&Ol(e+" effect requires "+a+" plugin.")}),cp[e]=function(a,l,c){return n(Oi(a),yi(l||{},s),c)},o&&(On.prototype[e]=function(a,l,c){return this.add(cp[e](a,dr(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ce[t]=Vs(e)},parseEase:function(t,e){return arguments.length?Vs(t,e):ce},getById:function(t){return Be.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new On(t),i,s;for(n.smoothChildTiming=ai(t.smoothChildTiming),Be.remove(n),n._dp=0,n._time=n._tTime=Be._time,i=Be._first;i;)s=i._next,(e||!(!i._dur&&i instanceof $e&&i.vars.onComplete===i._targets[0]))&&fr(n,i,i._start-i._delay),i=s;return fr(Be,n,0),n},context:function(t,e){return t?new C_(t,e):Ue},matchMedia:function(t){return new rT(t)},matchMediaRefresh:function(){return Hs.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||kl()},addEventListener:function(t,e){var n=Ru[t]||(Ru[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ru[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Uw,wrapYoyo:Ow,distribute:m_,random:__,snap:g_,normalize:Nw,getUnit:Mn,clamp:Pw,splitColor:M_,toArray:Oi,selector:yp,mapRange:v_,pipe:Lw,unitize:Dw,interpolate:Fw,shuffle:p_},install:i_,effects:cp,ticker:oi,updateRoot:On.updateRoot,plugins:si,globalTimeline:Be,core:{PropTween:Jn,globals:r_,Tween:$e,Timeline:On,Animation:zl,getCache:us,_removeLinkedListItem:zu,reverting:function(){return Sn},context:function(t){return t&&Ue&&(Ue.data.push(t),t._ctx=Ue),Ue},suppressOverwrites:function(t){return bp=t}}};$n("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Ou[r]=$e[r]});oi.add(On.updateRoot);na=Ou.to({},{duration:0});var sT=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},oT=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=sT(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},pp=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(un(s)&&(l={},$n(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}oT(a,s)}}}},Bn=Ou.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Sn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},pp("roundProps",Sp),pp("modifiers"),pp("snap",g_))||Ou;$e.version=On.version=Bn.version="3.15.1";n_=1;wp()&&oa();var aT=ce.Power0,lT=ce.Power1,cT=ce.Power2,hT=ce.Power3,uT=ce.Power4,fT=ce.Linear,dT=ce.Quad,pT=ce.Cubic,mT=ce.Quart,gT=ce.Quint,_T=ce.Strong,xT=ce.Elastic,vT=ce.Back,yT=ce.SteppedEase,ST=ce.Bounce,MT=ce.Sine,bT=ce.Expo,wT=ce.Circ;var R_,ps,ca,Yp,Js,TT,P_,Zp,ET=function(){return typeof window!="undefined"},Br={},$s=180/Math.PI,ha=Math.PI/180,la=Math.atan2,I_=1e8,$p=/([A-Z])/g,AT=/(left|right|width|margin|padding|x)/i,CT=/[\s,\(]\S/,pr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Hp=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},RT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},PT=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},IT=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},LT=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},z_=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},k_=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},DT=function(t,e,n){return t.style[e]=n},NT=function(t,e,n){return t.style.setProperty(e,n)},UT=function(t,e,n){return t._gsap[e]=n},OT=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},FT=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},BT=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},ze="transform",ci=ze+"Origin",zT=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Br&&s){if(this.tfm=this.tfm||{},t!=="transform")t=pr[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Fr(i,a)}):this.tfm[t]=o.x?o[t]:Fr(i,t),t===ci&&(this.tfm.zOrigin=o.zOrigin);else return pr.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(ze)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ci,e,"")),t=ze}(s||e)&&this.props.push(t,e,s[t])},G_=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},kT=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace($p,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Zp(),(!s||!s.isStart)&&!n[ze]&&(G_(n),i.zOrigin&&n[ci]&&(n[ci]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},V_=function(t,e){var n={target:t,props:[],revert:kT,save:zT};return t._gsap||Bn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},H_,Wp=function(t,e){var n=ps.createElementNS?ps.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ps.createElement(t);return n&&n.style?n:ps.createElement(t)},Si=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace($p,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,ua(e)||e,1)||""},L_="O,Moz,ms,Ms,Webkit".split(","),ua=function(t,e,n){var i=e||Js,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(L_[o]+t in s););return o<0?null:(o===3?"ms":o>=0?L_[o]:"")+t},Xp=function(){ET()&&window.document&&(R_=window,ps=R_.document,ca=ps.documentElement,Js=Wp("div")||{style:{}},TT=Wp("div"),ze=ua(ze),ci=ze+"Origin",Js.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",H_=!!ua("perspective"),Zp=Bn.core.reverting,Yp=1)},D_=function(t){var e=t.ownerSVGElement,n=Wp("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),ca.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),ca.removeChild(n),s},N_=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},W_=function(t){var e,n;try{e=t.getBBox()}catch{e=D_(t),n=1}return e&&(e.width||e.height)||n||(e=D_(t)),e&&!e.width&&!e.x&&!e.y?{x:+N_(t,["x","cx","x1"])||0,y:+N_(t,["y","cy","y1"])||0,width:0,height:0}:e},X_=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&W_(t))},gs=function(t,e){if(e){var n=t.style,i;e in Br&&e!==ci&&(e=ze),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace($p,"-$1").toLowerCase())):n.removeAttribute(e)}},ms=function(t,e,n,i,s,o){var a=new Jn(t._pt,e,n,0,1,o?k_:z_);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},U_={deg:1,rad:1,turn:1},GT={grid:1,flex:1},_s=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Js.style,l=AT.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,f=i==="px",d=i==="%",m,g,_,p;if(i===o||!s||U_[i]||U_[o])return s;if(o!=="px"&&!f&&(s=r(t,e,n,"px")),p=t.getCTM&&X_(t),(d||o==="%")&&(Br[e]||~e.indexOf("adius")))return m=p?t.getBBox()[l?"width":"height"]:t[h],Xe(d?s/m*u:s/100*m);if(a[l?"width":"height"]=u+(f?o:i),g=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===ps||!g.appendChild)&&(g=ps.body),_=g._gsap,_&&d&&_.width&&l&&_.time===oi.time&&!_.uncache)return Xe(s/_.width*u);if(d&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=u+i,m=t[h],v?t.style[e]=v:gs(t,e)}else(d||o==="%")&&!GT[Si(g,"display")]&&(a.position=Si(t,"position")),g===t&&(a.position="static"),g.appendChild(Js),m=Js[h],g.removeChild(Js),a.position="absolute";return l&&d&&(_=us(g),_.time=oi.time,_.width=g[h]),Xe(f?m*s/u:m&&s?u/m*s:0)},Fr=function(t,e,n,i){var s;return Yp||Xp(),e in pr&&e!=="transform"&&(e=pr[e],~e.indexOf(",")&&(e=e.split(",")[0])),Br[e]&&e!=="transform"?(s=Wl(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Wu(Si(t,ci))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Hu[e]&&Hu[e](t,e,n)||Si(t,e)||Ip(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?_s(t,e,s,n)+n:s},VT=function(t,e,n,i){if(!n||n==="none"){var s=ua(e,t,1),o=s&&Si(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Si(t,"borderTopColor"))}var a=new Jn(this._pt,t.style,e,0,1,zp),l=0,c=0,h,u,f,d,m,g,_,p,v,S,y,b;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Si(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=t.style[e],t.style[e]=i,i=Si(t,e)||i,g?t.style[e]=g:gs(t,e)),h=[n,i],Dp(h),n=h[0],i=h[1],f=n.match(Ws)||[],b=i.match(Ws)||[],b.length){for(;u=Ws.exec(i);)_=u[0],v=i.substring(l,u.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),_!==(g=f[c++]||"")&&(d=parseFloat(g)||0,y=g.substr((d+"").length),_.charAt(1)==="="&&(_=Xs(d,_)+y),p=parseFloat(_),S=_.substr((p+"").length),l=Ws.lastIndex-S.length,S||(S=S||li.units[e]||y,l===i.length&&(i+=S,a.e+=S)),y!==S&&(d=_s(t,e,g,S)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:d,c:p-d,m:m&&m<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?k_:z_;return Ep.test(i)&&(a.e=0),this._pt=a,a},O_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},HT=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=O_[n]||n,e[1]=O_[i]||i,e.join(" ")},WT=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Br[a]&&(l=1,a=a==="transformOrigin"?ci:ze),gs(n,a);l&&(gs(n,ze),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Wl(n,1),o.uncache=1,G_(i)))}},Hu={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Jn(t._pt,e,n,0,0,WT);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Hl=[1,0,0,1,0,0],q_={},Y_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},F_=function(t){var e=Si(t,ze);return Y_(e)?Hl:e.substr(7).match(Tp).map(Xe)},Jp=function(t,e){var n=t._gsap||us(t),i=t.style,s=F_(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Hl:s):(s===Hl&&!t.offsetParent&&t!==ca&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,ca.appendChild(t)),s=F_(t),l?i.display=l:gs(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):ca.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},qp=function(t,e,n,i,s,o){var a=t._gsap,l=s||Jp(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,f=a.yOffset||0,d=l[0],m=l[1],g=l[2],_=l[3],p=l[4],v=l[5],S=e.split(" "),y=parseFloat(S[0])||0,b=parseFloat(S[1])||0,w,x,M,C;n?l!==Hl&&(x=d*_-m*g)&&(M=y*(_/x)+b*(-g/x)+(g*v-_*p)/x,C=y*(-m/x)+b*(d/x)-(d*v-m*p)/x,y=M,b=C):(w=W_(t),y=w.x+(~S[0].indexOf("%")?y/100*w.width:y),b=w.y+(~(S[1]||S[0]).indexOf("%")?b/100*w.height:b)),i||i!==!1&&a.smooth?(p=y-c,v=b-h,a.xOffset=u+(p*d+v*g)-p,a.yOffset=f+(p*m+v*_)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=b,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[ci]="0px 0px",o&&(ms(o,a,"xOrigin",c,y),ms(o,a,"yOrigin",h,b),ms(o,a,"xOffset",u,a.xOffset),ms(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",y+" "+b)},Wl=function(t,e){var n=t._gsap||new Np(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Si(t,ci)||"0",h,u,f,d,m,g,_,p,v,S,y,b,w,x,M,C,A,L,D,k,I,G,V,U,K,H,P,j,pt,It,Z,lt;return h=u=f=g=_=p=v=S=y=0,d=m=1,n.svg=!!(t.getCTM&&X_(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[ze]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ze]!=="none"?l[ze]:"")),i.scale=i.rotate=i.translate="none"),x=Jp(t,n.svg),n.svg&&(n.uncache?(K=t.getBBox(),c=n.xOrigin-K.x+"px "+(n.yOrigin-K.y)+"px",U=""):U=!e&&t.getAttribute("data-svg-origin"),qp(t,U||c,!!U||n.originIsAbsolute,n.smooth!==!1,x)),b=n.xOrigin||0,w=n.yOrigin||0,x!==Hl&&(L=x[0],D=x[1],k=x[2],I=x[3],h=G=x[4],u=V=x[5],x.length===6?(d=Math.sqrt(L*L+D*D),m=Math.sqrt(I*I+k*k),g=L||D?la(D,L)*$s:0,v=k||I?la(k,I)*$s+g:0,v&&(m*=Math.abs(Math.cos(v*ha))),n.svg&&(h-=b-(b*L+w*k),u-=w-(b*D+w*I))):(lt=x[6],It=x[7],P=x[8],j=x[9],pt=x[10],Z=x[11],h=x[12],u=x[13],f=x[14],M=la(lt,pt),_=M*$s,M&&(C=Math.cos(-M),A=Math.sin(-M),U=G*C+P*A,K=V*C+j*A,H=lt*C+pt*A,P=G*-A+P*C,j=V*-A+j*C,pt=lt*-A+pt*C,Z=It*-A+Z*C,G=U,V=K,lt=H),M=la(-k,pt),p=M*$s,M&&(C=Math.cos(-M),A=Math.sin(-M),U=L*C-P*A,K=D*C-j*A,H=k*C-pt*A,Z=I*A+Z*C,L=U,D=K,k=H),M=la(D,L),g=M*$s,M&&(C=Math.cos(M),A=Math.sin(M),U=L*C+D*A,K=G*C+V*A,D=D*C-L*A,V=V*C-G*A,L=U,G=K),_&&Math.abs(_)+Math.abs(g)>359.9&&(_=g=0,p=180-p),d=Xe(Math.sqrt(L*L+D*D+k*k)),m=Xe(Math.sqrt(V*V+lt*lt)),M=la(G,V),v=Math.abs(M)>2e-4?M*$s:0,y=Z?1/(Z<0?-Z:Z):0),n.svg&&(U=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Y_(Si(t,ze)),U&&t.setAttribute("transform",U))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=Xe(d),n.scaleY=Xe(m),n.rotation=Xe(g)+a,n.rotationX=Xe(_)+a,n.rotationY=Xe(p)+a,n.skewX=v+a,n.skewY=S+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[ci]=Wu(c)),n.xOffset=n.yOffset=0,n.force3D=li.force3D,n.renderTransform=n.svg?qT:H_?Z_:XT,n.uncache=0,n},Wu=function(t){return(t=t.split(" "))[0]+" "+t[1]},Vp=function(t,e,n){var i=Mn(e);return Xe(parseFloat(e)+parseFloat(_s(t,"x",n+"px",i)))+i},XT=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Z_(t,e)},Ys="0deg",Vl="0px",Zs=") ",Z_=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,f=n.skewX,d=n.skewY,m=n.scaleX,g=n.scaleY,_=n.transformPerspective,p=n.force3D,v=n.target,S=n.zOrigin,y="",b=p==="auto"&&t&&t!==1||p===!0;if(S&&(u!==Ys||h!==Ys)){var w=parseFloat(h)*ha,x=Math.sin(w),M=Math.cos(w),C;w=parseFloat(u)*ha,C=Math.cos(w),o=Vp(v,o,x*C*-S),a=Vp(v,a,-Math.sin(w)*-S),l=Vp(v,l,M*C*-S+S)}_!==Vl&&(y+="perspective("+_+Zs),(i||s)&&(y+="translate("+i+"%, "+s+"%) "),(b||o!==Vl||a!==Vl||l!==Vl)&&(y+=l!==Vl||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Zs),c!==Ys&&(y+="rotate("+c+Zs),h!==Ys&&(y+="rotateY("+h+Zs),u!==Ys&&(y+="rotateX("+u+Zs),(f!==Ys||d!==Ys)&&(y+="skew("+f+", "+d+Zs),(m!==1||g!==1)&&(y+="scale("+m+", "+g+Zs),v.style[ze]=y||"translate(0, 0)"},qT=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,f=n.scaleY,d=n.target,m=n.xOrigin,g=n.yOrigin,_=n.xOffset,p=n.yOffset,v=n.forceCSS,S=parseFloat(o),y=parseFloat(a),b,w,x,M,C;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=ha,c*=ha,b=Math.cos(l)*u,w=Math.sin(l)*u,x=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(h*=ha,C=Math.tan(c-h),C=Math.sqrt(1+C*C),x*=C,M*=C,h&&(C=Math.tan(h),C=Math.sqrt(1+C*C),b*=C,w*=C)),b=Xe(b),w=Xe(w),x=Xe(x),M=Xe(M)):(b=u,M=f,w=x=0),(S&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(S=_s(d,"x",o,"px"),y=_s(d,"y",a,"px")),(m||g||_||p)&&(S=Xe(S+m-(m*b+g*x)+_),y=Xe(y+g-(m*w+g*M)+p)),(i||s)&&(C=d.getBBox(),S=Xe(S+i/100*C.width),y=Xe(y+s/100*C.height)),C="matrix("+b+","+w+","+x+","+M+","+S+","+y+")",d.setAttribute("transform",C),v&&(d.style[ze]=C)},YT=function(t,e,n,i,s){var o=360,a=un(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?$s:1),c=l-i,h=i+c+"deg",u,f;return a&&(u=s.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*I_)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*I_)%o-~~(c/o)*o)),t._pt=f=new Jn(t._pt,e,n,i,c,RT),f.e=h,f.u="deg",t._props.push(n),f},B_=function(t,e){for(var n in e)t[n]=e[n];return t},ZT=function(t,e,n){var i=B_({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,f,d,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[ze]=e,a=Wl(n,1),gs(n,ze),n.setAttribute("transform",c)):(c=getComputedStyle(n)[ze],o[ze]=e,a=Wl(n,1),o[ze]=c);for(l in Br)c=i[l],h=a[l],c!==h&&s.indexOf(l)<0&&(d=Mn(c),m=Mn(h),u=d!==m?_s(n,l,c,m):parseFloat(c),f=parseFloat(h),t._pt=new Jn(t._pt,a,l,u,f-u,Hp),t._pt.u=m||0,t._props.push(l));B_(a,i)};$n("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});Hu[t>1?"border"+r:r]=function(a,l,c,h,u){var f,d;if(arguments.length<4)return f=o.map(function(m){return Fr(a,m,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(h+"").split(" "),d={},o.forEach(function(m,g){return d[m]=f[g]=f[g]||f[(g-1)/2|0]}),a.init(l,d,u)}});var Kp={name:"css",register:Xp,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,f,d,m,g,_,p,v,S,y,b,w,x,M,C;Yp||Xp(),this.styles=this.styles||V_(t),M=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(h=e[g],!(si[g]&&Op(g,e,n,i,t,s)))){if(d=typeof h,m=Hu[g],d==="function"&&(h=h.call(n,i,t,s),d=typeof h),d==="string"&&~h.indexOf("random(")&&(h=aa(h)),m)m(this,t,g,h,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",Ur.lastIndex=0,Ur.test(c)||(_=Mn(c),p=Mn(h),p?_!==p&&(c=_s(t,g,c,p)+p):_&&(h+=_)),this.add(a,"setProperty",c,h,i,s,0,0,g),o.push(g),M.push(g,0,a[g]);else if(d!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,s):l[g],un(c)&&~c.indexOf("random(")&&(c=aa(c)),Mn(c+"")||c==="auto"||(c+=li.units[g]||Mn(Fr(t,g))||""),(c+"").charAt(1)==="="&&(c=Fr(t,g))):c=Fr(t,g),f=parseFloat(c),v=d==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),u=parseFloat(h),g in pr&&(g==="autoAlpha"&&(f===1&&Fr(t,"visibility")==="hidden"&&u&&(f=0),M.push("visibility",0,a.visibility),ms(this,a,"visibility",f?"inherit":"hidden",u?"inherit":"hidden",!u)),g!=="scale"&&g!=="transform"&&(g=pr[g],~g.indexOf(",")&&(g=g.split(",")[0]))),S=g in Br,S){if(this.styles.save(g),C=h,d==="string"&&h.substring(0,6)==="var(--"){if(h=Si(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=h,h=Si(t,"perspective"),A?t.style.perspective=A:gs(t,"perspective")}u=parseFloat(h)}if(y||(b=t._gsap,b.renderTransform&&!e.parseTransform||Wl(t,e.parseTransform),w=e.smoothOrigin!==!1&&b.smooth,y=this._pt=new Jn(this._pt,a,ze,0,1,b.renderTransform,b,0,-1),y.dep=1),g==="scale")this._pt=new Jn(this._pt,b,"scaleY",b.scaleY,(v?Xs(b.scaleY,v+u):u)-b.scaleY||0,Hp),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){M.push(ci,0,a[ci]),h=HT(h),b.svg?qp(t,h,0,w,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==b.zOrigin&&ms(this,b,"zOrigin",b.zOrigin,p),ms(this,a,g,Wu(c),Wu(h)));continue}else if(g==="svgOrigin"){qp(t,h,1,w,0,this);continue}else if(g in q_){YT(this,b,g,f,v?Xs(f,v+h):h);continue}else if(g==="smoothOrigin"){ms(this,b,"smooth",b.smooth,h);continue}else if(g==="force3D"){b[g]=h;continue}else if(g==="transform"){ZT(this,h,t);continue}}else g in a||(g=ua(g)||g);if(S||(u||u===0)&&(f||f===0)&&!CT.test(h)&&g in a)_=(c+"").substr((f+"").length),u||(u=0),p=Mn(h)||(g in li.units?li.units[g]:_),_!==p&&(f=_s(t,g,c,p)),this._pt=new Jn(this._pt,S?b:a,g,f,(v?Xs(f,v+u):u)-f,!S&&(p==="px"||g==="zIndex")&&e.autoRound!==!1?LT:Hp),this._pt.u=p||0,S&&C!==h?(this._pt.b=c,this._pt.e=C,this._pt.r=IT):_!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=PT);else if(g in a)VT.call(this,t,g,c,v?v+h:h);else if(g in t)this.add(t,g,c||t[g],v?v+h:h,i,s);else if(g!=="parseTransform"){Bu(g,h);continue}S||(g in a?M.push(g,0,a[g]):typeof t[g]=="function"?M.push(g,2,t[g]()):M.push(g,1,c||t[g])),o.push(g)}}x&&Gp(this)},render:function(t,e){if(e.tween._time||!Zp())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Fr,aliases:pr,getSetter:function(t,e,n){var i=pr[e];return i&&i.indexOf(",")<0&&(e=i),e in Br&&e!==ci&&(t._gsap.x||Fr(t,"x"))?n&&P_===n?e==="scale"?OT:UT:(P_=n||{})&&(e==="scale"?FT:BT):t.style&&!Fu(t.style[e])?DT:~e.indexOf("-")?NT:Vu(t,e)},core:{_removeProperty:gs,_getMatrix:Jp}};Bn.utils.checkPrefix=ua;Bn.core.getStyleSaver=V_;(function(r,t,e,n){var i=$n(r+","+t+","+e,function(s){Br[s]=1});$n(t,function(s){li.units[s]="deg",q_[s]=1}),pr[i[13]]=r+","+t,$n(n,function(s){var o=s.split(":");pr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");$n("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){li.units[r]="px"});Bn.registerPlugin(Kp);var Fi=Bn.registerPlugin(Kp)||Bn,LP=Fi.core.Tween;function $_(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function $T(r,t,e){return t&&$_(r.prototype,t),e&&$_(r,e),r}var bn,Yu,JT,hi,xs,vs,da,K_,Ks,pa,j_,zr,tr,Q_,tx=function(){return bn||typeof window!="undefined"&&(bn=window.gsap)&&bn.registerPlugin&&bn},ex=1,fa=[],ee=[],er=[],ql=Date.now,jp=function(t,e){return e},KT=function(){var t=pa.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ee),i.push.apply(i,er),ee=n,er=i,jp=function(o,a){return e[o](a)}},Gr=function(t,e){return~er.indexOf(t)&&er[er.indexOf(t)+1][e]},Yl=function(t){return!!~j_.indexOf(t)},jn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Kn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Xu="scrollLeft",qu="scrollTop",Qp=function(){return zr&&zr.isPressed||ee.cache++},Zu=function(t,e){var n=function i(s){if(s||s===0){ex&&hi.history.scrollRestoration!=="manual"&&(hi.history.scrollRestoration="manual");var o=zr&&zr.isPressed;s=i.v=Math.round(s)||(zr&&zr.iOS?1:0),t(s),i.cacheID=ee.cache,o&&jp("ss",s)}else(e||ee.cache!==i.cacheID||jp("ref"))&&(i.cacheID=ee.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},zn={s:Xu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Zu(function(r){return arguments.length?hi.scrollTo(r,en.sc()):hi.pageXOffset||xs[Xu]||vs[Xu]||da[Xu]||0})},en={s:qu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:zn,sc:Zu(function(r){return arguments.length?hi.scrollTo(zn.sc(),r):hi.pageYOffset||xs[qu]||vs[qu]||da[qu]||0})},Qn=function(t,e){return(e&&e._ctx&&e._ctx.selector||bn.utils.toArray)(t)[0]||(typeof t=="string"&&bn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},jT=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},kr=function(t,e){var n=e.s,i=e.sc;Yl(t)&&(t=xs.scrollingElement||vs);var s=ee.indexOf(t),o=i===en.sc?1:2;!~s&&(s=ee.push(t)-1),ee[s+o]||jn(t,"scroll",Qp);var a=ee[s+o],l=a||(ee[s+o]=Zu(Gr(t,n),!0)||(Yl(t)?i:Zu(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=bn.getProperty(t,"scrollBehavior")==="smooth"),l},$u=function(t,e,n){var i=t,s=t,o=ql(),a=o,l=e||50,c=Math.max(500,l*3),h=function(m,g){var _=ql();g||_-o>l?(s=i,i=m,a=o,o=_):n?i+=m:i=s+(m-s)/(_-a)*(o-a)},u=function(){s=i=n?0:i,a=o=0},f=function(m){var g=a,_=s,p=ql();return(m||m===0)&&m!==i&&h(m),o===a||p-a>c?0:(i+(n?_:-_))/((n?p:o)-g)*1e3};return{update:h,reset:u,getVelocity:f}},Xl=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},J_=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},nx=function(){pa=bn.core.globals().ScrollTrigger,pa&&pa.core&&KT()},ix=function(t){return bn=t||tx(),!Yu&&bn&&typeof document!="undefined"&&document.body&&(hi=window,xs=document,vs=xs.documentElement,da=xs.body,j_=[hi,xs,vs,da],JT=bn.utils.clamp,Q_=bn.core.context||function(){},Ks="onpointerenter"in da?"pointer":"mouse",K_=qe.isTouch=hi.matchMedia&&hi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in hi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,tr=qe.eventTypes=("ontouchstart"in vs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in vs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ex=0},500),Yu=1),pa||nx(),Yu};zn.op=en;ee.cache=0;var qe=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Yu||ix(bn)||console.warn("Please gsap.registerPlugin(Observer)"),pa||nx();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,u=n.onStop,f=n.onStopDelay,d=n.ignore,m=n.wheelSpeed,g=n.event,_=n.onDragStart,p=n.onDragEnd,v=n.onDrag,S=n.onPress,y=n.onRelease,b=n.onRight,w=n.onLeft,x=n.onUp,M=n.onDown,C=n.onChangeX,A=n.onChangeY,L=n.onChange,D=n.onToggleX,k=n.onToggleY,I=n.onHover,G=n.onHoverEnd,V=n.onMove,U=n.ignoreCheck,K=n.isNormalizer,H=n.onGestureStart,P=n.onGestureEnd,j=n.onWheel,pt=n.onEnable,It=n.onDisable,Z=n.onClick,lt=n.scrollSpeed,vt=n.capture,bt=n.allowClicks,F=n.lockAxis,rt=n.onLockAxis;this.target=a=Qn(a)||vs,this.vars=n,d&&(d=bn.utils.toArray(d)),i=i||1e-9,s=s||0,m=m||1,lt=lt||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(hi.getComputedStyle(da).lineHeight)||22);var St,at,Ct,At,Lt,Yt,Zt,$=this,jt=0,Te=0,ve=n.passive||!h&&n.passive!==!1,Qt=kr(a,zn),Ge=kr(a,en),Ye=Qt(),z=Ge(),ge=~o.indexOf("touch")&&!~o.indexOf("pointer")&&tr[0]==="pointerdown",he=Yl(a),Ht=a.ownerDocument||xs,mt=[0,0,0],pe=[0,0,0],Ft=0,kt=function(){return Ft=ql()},R=function(xt,ot){return($.event=xt)&&d&&jT(xt.target,d)||ot&&ge&&xt.pointerType!=="touch"||U&&U(xt,ot)},T=function(){$._vx.reset(),$._vy.reset(),at.pause(),u&&u($)},X=function(){var xt=$.deltaX=J_(mt),ot=$.deltaY=J_(pe),nt=Math.abs(xt)>=i,Mt=Math.abs(ot)>=i;L&&(nt||Mt)&&L($,xt,ot,mt,pe),nt&&(b&&$.deltaX>0&&b($),w&&$.deltaX<0&&w($),C&&C($),D&&$.deltaX<0!=jt<0&&D($),jt=$.deltaX,mt[0]=mt[1]=mt[2]=0),Mt&&(M&&$.deltaY>0&&M($),x&&$.deltaY<0&&x($),A&&A($),k&&$.deltaY<0!=Te<0&&k($),Te=$.deltaY,pe[0]=pe[1]=pe[2]=0),(At||Ct)&&(V&&V($),Ct&&(_&&Ct===1&&_($),v&&v($),Ct=0),At=!1),Yt&&!(Yt=!1)&&rt&&rt($),Lt&&(j($),Lt=!1),St=0},ct=function(xt,ot,nt){mt[nt]+=xt,pe[nt]+=ot,$._vx.update(xt),$._vy.update(ot),c?St||(St=requestAnimationFrame(X)):X()},st=function(xt,ot){F&&!Zt&&($.axis=Zt=Math.abs(xt)>Math.abs(ot)?"x":"y",Yt=!0),Zt!=="y"&&(mt[2]+=xt,$._vx.update(xt,!0)),Zt!=="x"&&(pe[2]+=ot,$._vy.update(ot,!0)),c?St||(St=requestAnimationFrame(X)):X()},dt=function(xt){if(!R(xt,1)){xt=Xl(xt,h);var ot=xt.clientX,nt=xt.clientY,Mt=ot-$.x,it=nt-$.y,Rt=$.isDragging;$.x=ot,$.y=nt,(Rt||(Mt||it)&&(Math.abs($.startX-ot)>=s||Math.abs($.startY-nt)>=s))&&(Ct||(Ct=Rt?2:1),Rt||($.isDragging=!0),st(Mt,it))}},yt=$.onPress=function(ht){R(ht,1)||ht&&ht.button||($.axis=Zt=null,at.pause(),$.isPressed=!0,ht=Xl(ht),jt=Te=0,$.startX=$.x=ht.clientX,$.startY=$.y=ht.clientY,$._vx.reset(),$._vy.reset(),jn(K?a:Ht,tr[1],dt,ve,!0),$.deltaX=$.deltaY=0,S&&S($))},q=$.onRelease=function(ht){if(!R(ht,1)){Kn(K?a:Ht,tr[1],dt,!0);var xt=!isNaN($.y-$.startY),ot=$.isDragging,nt=ot&&(Math.abs($.x-$.startX)>3||Math.abs($.y-$.startY)>3),Mt=Xl(ht);!nt&&xt&&($._vx.reset(),$._vy.reset(),h&&bt&&bn.delayedCall(.08,function(){if(ql()-Ft>300&&!ht.defaultPrevented){if(ht.target.click)ht.target.click();else if(Ht.createEvent){var it=Ht.createEvent("MouseEvents");it.initMouseEvent("click",!0,!0,hi,1,Mt.screenX,Mt.screenY,Mt.clientX,Mt.clientY,!1,!1,!1,!1,0,null),ht.target.dispatchEvent(it)}}})),$.isDragging=$.isGesturing=$.isPressed=!1,u&&ot&&!K&&at.restart(!0),Ct&&X(),p&&ot&&p($),y&&y($,nt)}},et=function(xt){return xt.touches&&xt.touches.length>1&&($.isGesturing=!0)&&H(xt,$.isDragging)},ft=function(){return($.isGesturing=!1)||P($)},N=function(xt){if(!R(xt)){var ot=Qt(),nt=Ge();ct((ot-Ye)*lt,(nt-z)*lt,1),Ye=ot,z=nt,u&&at.restart(!0)}},tt=function(xt){if(!R(xt)){xt=Xl(xt,h),j&&(Lt=!0);var ot=(xt.deltaMode===1?l:xt.deltaMode===2?hi.innerHeight:1)*m;ct(xt.deltaX*ot,xt.deltaY*ot,0),u&&!K&&at.restart(!0)}},Q=function(xt){if(!R(xt)){var ot=xt.clientX,nt=xt.clientY,Mt=ot-$.x,it=nt-$.y;$.x=ot,$.y=nt,At=!0,u&&at.restart(!0),(Mt||it)&&st(Mt,it)}},gt=function(xt){$.event=xt,I($)},ut=function(xt){$.event=xt,G($)},_t=function(xt){return R(xt)||Xl(xt,h)&&Z($)};at=$._dc=bn.delayedCall(f||.25,T).pause(),$.deltaX=$.deltaY=0,$._vx=$u(0,50,!0),$._vy=$u(0,50,!0),$.scrollX=Qt,$.scrollY=Ge,$.isDragging=$.isGesturing=$.isPressed=!1,Q_(this),$.enable=function(ht){return $.isEnabled||(jn(he?Ht:a,"scroll",Qp),o.indexOf("scroll")>=0&&jn(he?Ht:a,"scroll",N,ve,vt),o.indexOf("wheel")>=0&&jn(a,"wheel",tt,ve,vt),(o.indexOf("touch")>=0&&K_||o.indexOf("pointer")>=0)&&(jn(a,tr[0],yt,ve,vt),jn(Ht,tr[2],q),jn(Ht,tr[3],q),bt&&jn(a,"click",kt,!0,!0),Z&&jn(a,"click",_t),H&&jn(Ht,"gesturestart",et),P&&jn(Ht,"gestureend",ft),I&&jn(a,Ks+"enter",gt),G&&jn(a,Ks+"leave",ut),V&&jn(a,Ks+"move",Q)),$.isEnabled=!0,$.isDragging=$.isGesturing=$.isPressed=At=Ct=!1,$._vx.reset(),$._vy.reset(),Ye=Qt(),z=Ge(),ht&&ht.type&&yt(ht),pt&&pt($)),$},$.disable=function(){$.isEnabled&&(fa.filter(function(ht){return ht!==$&&Yl(ht.target)}).length||Kn(he?Ht:a,"scroll",Qp),$.isPressed&&($._vx.reset(),$._vy.reset(),Kn(K?a:Ht,tr[1],dt,!0)),Kn(he?Ht:a,"scroll",N,vt),Kn(a,"wheel",tt,vt),Kn(a,tr[0],yt,vt),Kn(Ht,tr[2],q),Kn(Ht,tr[3],q),Kn(a,"click",kt,!0),Kn(a,"click",_t),Kn(Ht,"gesturestart",et),Kn(Ht,"gestureend",ft),Kn(a,Ks+"enter",gt),Kn(a,Ks+"leave",ut),Kn(a,Ks+"move",Q),$.isEnabled=$.isPressed=$.isDragging=!1,It&&It($))},$.kill=$.revert=function(){$.disable();var ht=fa.indexOf($);ht>=0&&fa.splice(ht,1),zr===$&&(zr=0)},fa.push($),K&&Yl(a)&&(zr=$),$.enable(g)},$T(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();qe.version="3.15.1";qe.create=function(r){return new qe(r)};qe.register=ix;qe.getAll=function(){return fa.slice()};qe.getById=function(r){return fa.filter(function(t){return t.vars.id===r})[0]};tx()&&bn.registerPlugin(qe);var Dt,xa,ie,we,wi,be,dm,ff,oc,tc,$l,Ju,kn,mf,om,ei,rx,sx,va,Sx,tm,Mx,ti,am,bx,wx,ys,lm,pm,ya,mm,Ss,cm,em,Ku=1,Gn=Date.now,nm=Gn(),ki=0,Jl=0,ox=function(t,e,n){var i=bi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},ax=function(t,e){return e&&(!bi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},QT=function r(){return Jl&&requestAnimationFrame(r)},lx=function(){return mf=1},cx=function(){return mf=0},mr=function(t){return t},Kl=function(t){return Math.round(t*1e5)/1e5||0},Tx=function(){return typeof window!="undefined"},Ex=function(){return Dt||Tx()&&(Dt=window.gsap)&&Dt.registerPlugin&&Dt},io=function(t){return!!~dm.indexOf(t)},Ax=function(t){return(t==="Height"?mm:ie["inner"+t])||wi["client"+t]||be["client"+t]},Cx=function(t){return Gr(t,"getBoundingClientRect")||(io(t)?function(){return uf.width=ie.innerWidth,uf.height=mm,uf}:function(){return Vr(t)})},tE=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Gr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?Ax(s):t["client"+s])||0}},eE=function(t,e){return!e||~er.indexOf(t)?Cx(t):function(){return uf}},gr=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Gr(t,n))?o()-Cx(t)()[s]:io(t)?(wi[n]||be[n])-Ax(i):t[n]-t["offset"+i])},ju=function(t,e){for(var n=0;n<va.length;n+=3)(!e||~e.indexOf(va[n+1]))&&t(va[n],va[n+1],va[n+2])},bi=function(t){return typeof t=="string"},Vn=function(t){return typeof t=="function"},jl=function(t){return typeof t=="number"},js=function(t){return typeof t=="object"},Zl=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},ma=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},ga=Math.abs,Rx="left",Px="top",gm="right",_m="bottom",to="width",eo="height",ec="Right",nc="Left",ic="Top",rc="Bottom",nn="padding",Bi="margin",Ma="Width",xm="Height",fn="px",zi=function(t){return ie.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},nE=function(t){var e=zi(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},hx=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Vr=function(t,e){var n=e&&zi(t)[om]!=="matrix(1, 0, 0, 1, 0, 0)"&&Dt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},df=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},Ix=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},iE=function(t){return function(e){return Dt.utils.snap(Ix(t),e)}},vm=function(t){var e=Dt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},rE=function(t){return function(e,n){return vm(Ix(t))(e,n.direction)}},Qu=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},xn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},_n=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},tf=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},ux={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ef={toggleActions:"play",anticipatePin:0},pf={top:0,left:0,center:.5,bottom:1,right:1},af=function(t,e){if(bi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in pf?pf[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},nf=function(t,e,n,i,s,o,a,l){var c=s.startColor,h=s.endColor,u=s.fontSize,f=s.indent,d=s.fontWeight,m=we.createElement("div"),g=io(n)||Gr(n,"pinType")==="fixed",_=t.indexOf("scroller")!==-1,p=g?be:n.tagName==="IFRAME"?n.contentDocument.body:n,v=t.indexOf("start")!==-1,S=v?c:h,y="border-color:"+S+";font-size:"+u+";color:"+S+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((_||l)&&g?"fixed;":"absolute;"),(_||l||!g)&&(y+=(i===en?gm:_m)+":"+(o+parseFloat(f))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),m.style.cssText=y,m.innerText=e||e===0?t+"-"+e:t,p.children[0]?p.insertBefore(m,p.children[0]):p.appendChild(m),m._offset=m["offset"+i.op.d2],lf(m,0,i,v),m},lf=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Ma]=1,s["border"+a+Ma]=0,s[n.p]=e+"px",Dt.set(t,s)},ne=[],hm={},ac,fx=function(){return Gn()-ki>34&&(ac||(ac=requestAnimationFrame(Hr)))},_a=function(){(!ti||!ti.isPressed||ti.startX>be.clientWidth)&&(ee.cache++,ti?ac||(ac=requestAnimationFrame(Hr)):Hr(),ki||so("scrollStart"),ki=Gn())},im=function(){wx=ie.innerWidth,bx=ie.innerHeight},Ql=function(t){ee.cache++,(t===!0||!kn&&!Mx&&!we.fullscreenElement&&!we.webkitFullscreenElement&&(!am||wx!==ie.innerWidth||Math.abs(ie.innerHeight-bx)>ie.innerHeight*.25))&&ff.restart(!0)},ro={},sE=[],Lx=function r(){return _n(re,"scrollEnd",r)||Qs(!0)},so=function(t){return ro[t]&&ro[t].map(function(e){return e()})||sE},Mi=[],Dx=function(t){for(var e=0;e<Mi.length;e+=5)(!t||Mi[e+4]&&Mi[e+4].query===t)&&(Mi[e].style.cssText=Mi[e+1],Mi[e].getBBox&&Mi[e].setAttribute("transform",Mi[e+2]||""),Mi[e+3].uncache=1)},Nx=function(){ee.cache++,ee.forEach(function(t){return Vn(t)&&(t.rec=t())})},ym=function(t,e){var n;for(ei=0;ei<ne.length;ei++)n=ne[ei],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Ss=!0,e&&Dx(e),e||so("revert")},Ux=function(t,e){ee.cache++,(e||!ni)&&ee.forEach(function(n){return Vn(n)&&n.cacheID++&&(n.rec=0)}),bi(t)&&(pm=t,ie.history.scrollRestoration!==t&&(ie.history.scrollRestoration=t))},ni,no=0,dx,oE=function(){if(dx!==no){var t=dx=no;requestAnimationFrame(function(){return t===no&&Qs(!0)})}},Ox=function(){be.appendChild(ya),mm=!ti&&ya.offsetHeight||ie.innerHeight,be.removeChild(ya)},px=function(t){return oc(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Qs=function(t,e){if(wi=we.documentElement,be=we.body,dm=[ie,we,wi,be],ki&&!t&&!Ss){xn(re,"scrollEnd",Lx);return}Ox(),ni=re.isRefreshing=!0,Ss||Nx();var n=so("refreshInit");Sx&&re.sort(),e||ym(),ee.forEach(function(i){Vn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ne.slice(0).forEach(function(i){return i.refresh()}),Ss=!1,ne.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),cm=1,px(!0),ne.forEach(function(i){var s=gr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),px(!1),cm=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ee.forEach(function(i){Vn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Ux(pm,1),ff.pause(),no++,ni=2,Hr(2),ne.forEach(function(i){return Vn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),ni=re.isRefreshing=!1,so("refresh")},um=0,cf=1,sc,Hr=function(t){if(t===2||!ni&&!Ss){re.isUpdating=!0,sc&&sc.update(0);var e=ne.length,n=Gn(),i=n-nm>=50,s=e&&ne[0].scroll();if(cf=um>s?-1:1,ni||(um=s),i&&(ki&&!mf&&n-ki>200&&(ki=0,so("scrollEnd")),$l=nm,nm=n),cf<0){for(ei=e;ei-- >0;)ne[ei]&&ne[ei].update(0,i);cf=1}else for(ei=0;ei<e;ei++)ne[ei]&&ne[ei].update(0,i);re.isUpdating=!1}ac=0},fm=[Rx,Px,_m,gm,Bi+rc,Bi+ec,Bi+ic,Bi+nc,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],hf=fm.concat([to,eo,"boxSizing","max"+Ma,"max"+xm,"position",Bi,nn,nn+ic,nn+ec,nn+rc,nn+nc]),aE=function(t,e,n){Sa(n);var i=t._gsap;if(i.spacerIsNative)Sa(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},rm=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=fm.length,o=e.style,a=t.style,l;s--;)l=fm[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[_m]=a[gm]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[to]=df(t,zn)+fn,o[eo]=df(t,en)+fn,o[nn]=a[Bi]=a[Px]=a[Rx]="0",Sa(i),a[to]=a["max"+Ma]=n[to],a[eo]=a["max"+xm]=n[eo],a[nn]=n[nn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},lE=/([A-Z])/g,Sa=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Dt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(lE,"-$1").toLowerCase())}},rf=function(t){for(var e=hf.length,n=t.style,i=[],s=0;s<e;s++)i.push(hf[s],n[hf[s]]);return i.t=t,i},cE=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},uf={left:0,top:0},mx=function(t,e,n,i,s,o,a,l,c,h,u,f,d,m){Vn(t)&&(t=t(l)),bi(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?af("0"+t.substr(3),n):0));var g=d?d.time():0,_,p,v;if(d&&d.seek(0),isNaN(t)||(t=+t),jl(t))d&&(t=Dt.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,t)),a&&lf(a,n,i,!0);else{Vn(e)&&(e=e(l));var S=(t||"0").split(" "),y,b,w,x;v=Qn(e,l)||be,y=Vr(v)||{},(!y||!y.left&&!y.top)&&zi(v).display==="none"&&(x=v.style.display,v.style.display="block",y=Vr(v),x?v.style.display=x:v.style.removeProperty("display")),b=af(S[0],y[i.d]),w=af(S[1]||"0",n),t=y[i.p]-c[i.p]-h+b+s-w,a&&lf(a,w,i,n-w<20||a._isStart&&w>20),n-=n-w}if(m&&(l[m]=t||-.001,t<0&&(t=0)),o){var M=t+n,C=o._isStart;_="scroll"+i.d2,lf(o,M,i,C&&M>20||!C&&(u?Math.max(be[_],wi[_]):o.parentNode[_])<=M+1),u&&(c=Vr(a),u&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+fn))}return d&&v&&(_=Vr(v),d.seek(f),p=Vr(v),d._caScrollDist=_[i.p]-p[i.p],t=t/d._caScrollDist*f),d&&d.seek(g),d?t:Math.round(t)},hE=/(webkit|moz|length|cssText|inset)/i,gx=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===be){t._stOrig=s.cssText,a=zi(t);for(o in a)!+o&&!hE.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Dt.core.getCache(t).uncache=1,e.appendChild(t)}},Fx=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},sf=function(t,e,n){var i={};i[e.p]="+="+n,Dt.set(t,i)},_x=function(t,e){var n=kr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,h,u){var f=o.tween,d=l.onComplete,m={};c=c||n();var g=Fx(n,c,function(){f.kill(),o.tween=0});return u=h&&u||0,h=h||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=m,m[i]=function(){return g(c+h*f.ratio+u*f.ratio*f.ratio)},l.onUpdate=function(){ee.cache++,o.tween&&Hr()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=Dt.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},xn(t,"wheel",n.wheelHandler),re.isTouch&&xn(t,"touchmove",n.wheelHandler),s},re=(function(){function r(e,n){xa||r.register(Dt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),lm(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Jl){this.update=this.refresh=this.kill=mr;return}n=hx(bi(n)||jl(n)||n.nodeType?{trigger:n}:n,ef);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,u=s.scrub,f=s.trigger,d=s.pin,m=s.pinSpacing,g=s.invalidateOnRefresh,_=s.anticipatePin,p=s.onScrubComplete,v=s.onSnapComplete,S=s.once,y=s.snap,b=s.pinReparent,w=s.pinSpacer,x=s.containerAnimation,M=s.fastScrollEnd,C=s.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?zn:en,L=!u&&u!==0,D=Qn(n.scroller||ie),k=Dt.core.getCache(D),I=io(D),G=("pinType"in n?n.pinType:Gr(D,"pinType")||I&&"fixed")==="fixed",V=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],U=L&&n.toggleActions.split(" "),K="markers"in n?n.markers:ef.markers,H=I?0:parseFloat(zi(D)["border"+A.p2+Ma])||0,P=this,j=n.onRefreshInit&&function(){return n.onRefreshInit(P)},pt=tE(D,I,A),It=eE(D,I),Z=0,lt=0,vt=0,bt=kr(D,A),F,rt,St,at,Ct,At,Lt,Yt,Zt,$,jt,Te,ve,Qt,Ge,Ye,z,ge,he,Ht,mt,pe,Ft,kt,R,T,X,ct,st,dt,yt,q,et,ft,N,tt,Q,gt,ut;if(P._startClamp=P._endClamp=!1,P._dir=A,_*=45,P.scroller=D,P.scroll=x?x.time.bind(x):bt,at=bt(),Ss&&bt.rec==null&&(bt.rec=at),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(Sx=1,n.refreshPriority===-9999&&(sc=P)),k.tweenScroll=k.tweenScroll||{top:_x(D,en),left:_x(D,zn)},P.tweenTo=F=k.tweenScroll[A.p],P.scrubDuration=function(nt){et=jl(nt)&&nt,et?q?q.duration(nt):q=Dt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:et,paused:!0,onComplete:function(){return p&&p(P)}}):(q&&q.progress(1).kill(),q=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(u),dt=0,l||(l=i.vars.id)),y&&((!js(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in be.style&&Dt.set(I?[be,wi]:D,{scrollBehavior:"auto"}),ee.forEach(function(nt){return Vn(nt)&&nt.target===(I?we.scrollingElement||wi:D)&&(nt.smooth=!1)}),St=Vn(y.snapTo)?y.snapTo:y.snapTo==="labels"?iE(i):y.snapTo==="labelsDirectional"?rE(i):y.directional!==!1?function(nt,Mt){return vm(y.snapTo)(nt,Gn()-lt<500?0:Mt.direction)}:Dt.utils.snap(y.snapTo),ft=y.duration||{min:.1,max:2},ft=js(ft)?tc(ft.min,ft.max):tc(ft,ft),N=Dt.delayedCall(y.delay||et/2||.1,function(){var nt=bt(),Mt=Gn()-lt<500,it=F.tween;if((Mt||Math.abs(P.getVelocity())<10)&&!it&&!mf&&Z!==nt){var Rt=(nt-At)/Qt,se=i&&!L?i.totalProgress():Rt,$t=Mt?0:(se-yt)/(Gn()-$l)*1e3||0,De=Dt.utils.clamp(-Rt,1-Rt,ga($t/2)*$t/.185),Je=Rt+(y.inertia===!1?0:De),Ne,Ae,ye=y,rn=ye.onStart,Ce=ye.onInterrupt,Cn=ye.onComplete;if(Ne=St(Je,P),jl(Ne)||(Ne=Je),Ae=Math.max(0,Math.round(At+Ne*Qt)),nt<=Lt&&nt>=At&&Ae!==nt){if(it&&!it._initted&&it.data<=ga(Ae-nt))return;y.inertia===!1&&(De=Ne-Rt),F(Ae,{duration:ft(ga(Math.max(ga(Je-se),ga(Ne-se))*.185/$t/.05||0)),ease:y.ease||"power3",data:ga(Ae-nt),onInterrupt:function(){return N.restart(!0)&&Ce&&ma(P,Ce)},onComplete:function(){P.update(),Z=bt(),i&&!L&&(q?q.resetTo("totalProgress",Ne,i._tTime/i._tDur):i.progress(Ne)),dt=yt=i&&!L?i.totalProgress():P.progress,v&&v(P),Cn&&ma(P,Cn)}},nt,De*Qt,Ae-nt-De*Qt),rn&&ma(P,rn,F.tween)}}else P.isActive&&Z!==nt&&N.restart(!0)}).pause()),l&&(hm[l]=P),f=P.trigger=Qn(f||d!==!0&&d),ut=f&&f._gsap&&f._gsap.stRevert,ut&&(ut=ut(P)),d=d===!0?f:Qn(d),bi(a)&&(a={targets:f,className:a}),d&&(m===!1||m===Bi||(m=!m&&d.parentNode&&d.parentNode.style&&zi(d.parentNode).display==="flex"?!1:nn),P.pin=d,rt=Dt.core.getCache(d),rt.spacer?Ge=rt.pinState:(w&&(w=Qn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),rt.spacerIsNative=!!w,w&&(rt.spacerState=rf(w))),rt.spacer=ge=w||we.createElement("div"),ge.classList.add("pin-spacer"),l&&ge.classList.add("pin-spacer-"+l),rt.pinState=Ge=rf(d)),n.force3D!==!1&&Dt.set(d,{force3D:!0}),P.spacer=ge=rt.spacer,st=zi(d),kt=st[m+A.os2],Ht=Dt.getProperty(d),mt=Dt.quickSetter(d,A.a,fn),rm(d,ge,st),z=rf(d)),K){Te=js(K)?hx(K,ux):ux,$=nf("scroller-start",l,D,A,Te,0),jt=nf("scroller-end",l,D,A,Te,0,$),he=$["offset"+A.op.d2];var _t=Qn(Gr(D,"content")||D);Yt=this.markerStart=nf("start",l,_t,A,Te,he,0,x),Zt=this.markerEnd=nf("end",l,_t,A,Te,he,0,x),x&&(gt=Dt.quickSetter([Yt,Zt],A.a,fn)),!G&&!(er.length&&Gr(D,"fixedMarkers")===!0)&&(nE(I?be:D),Dt.set([$,jt],{force3D:!0}),T=Dt.quickSetter($,A.a,fn),ct=Dt.quickSetter(jt,A.a,fn))}if(x){var ht=x.vars.onUpdate,xt=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){P.update(0,0,1),ht&&ht.apply(x,xt||[])})}if(P.previous=function(){return ne[ne.indexOf(P)-1]},P.next=function(){return ne[ne.indexOf(P)+1]},P.revert=function(nt,Mt){if(!Mt)return P.kill(!0);var it=nt!==!1||!P.enabled,Rt=kn;it!==P.isReverted&&(it&&(tt=Math.max(bt(),P.scroll.rec||0),vt=P.progress,Q=i&&i.progress()),Yt&&[Yt,Zt,$,jt].forEach(function(se){return se.style.display=it?"none":"block"}),it&&(kn=P,P.update(it)),d&&(!b||!P.isActive)&&(it?aE(d,ge,Ge):rm(d,ge,zi(d),R)),it||P.update(it),kn=Rt,P.isReverted=it)},P.refresh=function(nt,Mt,it,Rt){if(!((kn||!P.enabled)&&!Mt)){if(d&&nt&&ki){xn(r,"scrollEnd",Lx);return}!ni&&j&&j(P),kn=P,F.tween&&!it&&(F.tween.kill(),F.tween=0),q&&q.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(W){return W.vars.immediateRender&&W.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var se=pt(),$t=It(),De=x?x.duration():gr(D,A),Je=Qt<=.01||!Qt,Ne=0,Ae=Rt||0,ye=js(it)?it.end:n.end,rn=n.endTrigger||f,Ce=js(it)?it.start:n.start||(n.start===0||!f?0:d?"0 0":"0 100%"),Cn=P.pinnedContainer=n.pinnedContainer&&Qn(n.pinnedContainer,P),ui=f&&Math.max(0,ne.indexOf(P))||0,Ve=ui,Ke,sn,fi,fo,on,He,Ei,Ra,yc,qr,E,O,J;for(K&&js(it)&&(O=Dt.getProperty($,A.p),J=Dt.getProperty(jt,A.p));Ve-- >0;)He=ne[Ve],He.end||He.refresh(0,1)||(kn=P),Ei=He.pin,Ei&&(Ei===f||Ei===d||Ei===Cn)&&!He.isReverted&&(qr||(qr=[]),qr.unshift(He),He.revert(!0,!0)),He!==ne[Ve]&&(ui--,Ve--);for(Vn(Ce)&&(Ce=Ce(P)),Ce=ox(Ce,"start",P),At=mx(Ce,f,se,A,bt(),Yt,$,P,$t,H,G,De,x,P._startClamp&&"_startClamp")||(d?-.001:0),Vn(ye)&&(ye=ye(P)),bi(ye)&&!ye.indexOf("+=")&&(~ye.indexOf(" ")?ye=(bi(Ce)?Ce.split(" ")[0]:"")+ye:(Ne=af(ye.substr(2),se),ye=bi(Ce)?Ce:(x?Dt.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,At):At)+Ne,rn=f)),ye=ox(ye,"end",P),Lt=Math.max(At,mx(ye||(rn?"100% 0":De),rn,se,A,bt()+Ne,Zt,jt,P,$t,H,G,De,x,P._endClamp&&"_endClamp"))||-.001,Ne=0,Ve=ui;Ve--;)He=ne[Ve]||{},Ei=He.pin,Ei&&He.start-He._pinPush<=At&&!x&&He.end>0&&(Ke=He.end-(P._startClamp?Math.max(0,He.start):He.start),(Ei===f&&He.start-He._pinPush<At||Ei===Cn)&&isNaN(Ce)&&(Ne+=Ke*(1-He.progress)),Ei===d&&(Ae+=Ke));if(At+=Ne,Lt+=Ne,P._startClamp&&(P._startClamp+=Ne),P._endClamp&&!ni&&(P._endClamp=Lt||-.001,Lt=Math.min(Lt,gr(D,A))),Qt=Lt-At||(At-=.01)&&.001,Je&&(vt=Dt.utils.clamp(0,1,Dt.utils.normalize(At,Lt,tt))),P._pinPush=Ae,Yt&&Ne&&(Ke={},Ke[A.a]="+="+Ne,Cn&&(Ke[A.p]="-="+bt()),Dt.set([Yt,Zt],Ke)),d&&!(cm&&P.end>=gr(D,A)))Ke=zi(d),fo=A===en,fi=bt(),pe=parseFloat(Ht(A.a))+Ae,!De&&Lt>1&&(E=(I?we.scrollingElement||wi:D).style,E={style:E,value:E["overflow"+A.a.toUpperCase()]},I&&zi(be)["overflow"+A.a.toUpperCase()]!=="scroll"&&(E.style["overflow"+A.a.toUpperCase()]="scroll")),rm(d,ge,Ke),z=rf(d),sn=Vr(d,!0),Ra=G&&kr(D,fo?zn:en)(),m?(R=[m+A.os2,Qt+Ae+fn],R.t=ge,Ve=m===nn?df(d,A)+Qt+Ae:0,Ve&&(R.push(A.d,Ve+fn),ge.style.flexBasis!=="auto"&&(ge.style.flexBasis=Ve+fn)),Sa(R),Cn&&ne.forEach(function(W){W.pin===Cn&&W.vars.pinSpacing!==!1&&(W._subPinOffset=!0)}),G&&bt(tt)):(Ve=df(d,A),Ve&&ge.style.flexBasis!=="auto"&&(ge.style.flexBasis=Ve+fn)),G&&(on={top:sn.top+(fo?fi-At:Ra)+fn,left:sn.left+(fo?Ra:fi-At)+fn,boxSizing:"border-box",position:"fixed"},on[to]=on["max"+Ma]=Math.ceil(sn.width)+fn,on[eo]=on["max"+xm]=Math.ceil(sn.height)+fn,on[Bi]=on[Bi+ic]=on[Bi+ec]=on[Bi+rc]=on[Bi+nc]="0",on[nn]=Ke[nn],on[nn+ic]=Ke[nn+ic],on[nn+ec]=Ke[nn+ec],on[nn+rc]=Ke[nn+rc],on[nn+nc]=Ke[nn+nc],Ye=cE(Ge,on,b),ni&&bt(0)),i?(yc=i._initted,tm(1),i.render(i.duration(),!0,!0),Ft=Ht(A.a)-pe+Qt+Ae,X=Math.abs(Qt-Ft)>1,G&&X&&Ye.splice(Ye.length-2,2),i.render(0,!0,!0),yc||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),tm(0)):Ft=Qt,E&&(E.value?E.style["overflow"+A.a.toUpperCase()]=E.value:E.style.removeProperty("overflow-"+A.a));else if(f&&bt()&&!x)for(sn=f.parentNode;sn&&sn!==be;)sn._pinOffset&&(At-=sn._pinOffset,Lt-=sn._pinOffset),sn=sn.parentNode;qr&&qr.forEach(function(W){return W.revert(!1,!0)}),P.start=At,P.end=Lt,at=Ct=ni?tt:bt(),!x&&!ni&&!Ss&&(at<tt&&bt(tt),P.scroll.rec=0),P.revert(!1,!0),lt=Gn(),N&&(Z=-1,N.restart(!0)),kn=0,i&&L&&(i._initted||Q)&&i.progress()!==Q&&i.progress(Q||0,!0).render(i.time(),!0,!0),(Je||vt!==P.progress||x||g||i&&!i._initted)&&(i&&!L&&(i._initted||vt||i.vars.immediateRender!==!1)&&i.totalProgress(x&&At<-.001&&!vt?Dt.utils.normalize(At,Lt,0):vt,!0),P.progress=Je||(at-At)/Qt===vt?0:vt),d&&m&&(ge._pinOffset=Math.round(P.progress*Ft)),q&&q.invalidate(),isNaN(O)||(O-=Dt.getProperty($,A.p),J-=Dt.getProperty(jt,A.p),sf($,A,O),sf(Yt,A,O-(Rt||0)),sf(jt,A,J),sf(Zt,A,J-(Rt||0))),Je&&!ni&&P.update(),h&&!ni&&!ve&&(ve=!0,h(P),ve=!1)}},P.getVelocity=function(){return(bt()-Ct)/(Gn()-$l)*1e3||0},P.endAnimation=function(){Zl(P.callbackAnimation),i&&(q?q.progress(1):i.paused()?L||Zl(i,P.direction<0,1):Zl(i,i.reversed()))},P.labelToScroll=function(nt){return i&&i.labels&&(At||P.refresh()||At)+i.labels[nt]/i.duration()*Qt||0},P.getTrailing=function(nt){var Mt=ne.indexOf(P),it=P.direction>0?ne.slice(0,Mt).reverse():ne.slice(Mt+1);return(bi(nt)?it.filter(function(Rt){return Rt.vars.preventOverlaps===nt}):it).filter(function(Rt){return P.direction>0?Rt.end<=At:Rt.start>=Lt})},P.update=function(nt,Mt,it){if(!(x&&!it&&!nt)){var Rt=ni===!0?tt:P.scroll(),se=nt?0:(Rt-At)/Qt,$t=se<0?0:se>1?1:se||0,De=P.progress,Je,Ne,Ae,ye,rn,Ce,Cn,ui;if(Mt&&(Ct=at,at=x?bt():Rt,y&&(yt=dt,dt=i&&!L?i.totalProgress():$t)),_&&d&&!kn&&!Ku&&ki&&(!$t&&At<Rt+(Rt-Ct)/(Gn()-$l)*_?$t=1e-4:$t===1&&Lt>Rt+(Rt-Ct)/(Gn()-$l)*_&&($t=.9999)),$t!==De&&P.enabled){if(Je=P.isActive=!!$t&&$t<1,Ne=!!De&&De<1,Ce=Je!==Ne,rn=Ce||!!$t!=!!De,P.direction=$t>De?1:-1,P.progress=$t,rn&&!kn&&(Ae=$t&&!De?0:$t===1?1:De===1?2:3,L&&(ye=!Ce&&U[Ae+1]!=="none"&&U[Ae+1]||U[Ae],ui=i&&(ye==="complete"||ye==="reset"||ye in i))),C&&(Ce||ui)&&(ui||u||!i)&&(Vn(C)?C(P):P.getTrailing(C).forEach(function(fi){return fi.endAnimation()})),L||(q&&!kn&&!Ku?(q._dp._time-q._start!==q._time&&q.render(q._dp._time-q._start),q.resetTo?q.resetTo("totalProgress",$t,i._tTime/i._tDur):(q.vars.totalProgress=$t,q.invalidate().restart())):i&&i.totalProgress($t,!!(kn&&(lt||nt)))),d){if(nt&&m&&(ge.style[m+A.os2]=kt),!G)mt(Kl(pe+Ft*$t));else if(rn){if(Cn=!nt&&$t>De&&Lt+1>Rt&&Rt+1>=gr(D,A),b)if(!nt&&(Je||Cn)){var Ve=Vr(d,!0),Ke=Rt-At;gx(d,be,Ve.top+(A===en?Ke:0)+fn,Ve.left+(A===en?0:Ke)+fn)}else gx(d,ge);Sa(Je||Cn?Ye:z),X&&$t<1&&Je||mt(pe+($t===1&&!Cn?Ft:0))}}y&&!F.tween&&!kn&&!Ku&&N.restart(!0),a&&(Ce||S&&$t&&($t<1||!em))&&oc(a.targets).forEach(function(fi){return fi.classList[Je||S?"add":"remove"](a.className)}),o&&!L&&!nt&&o(P),rn&&!kn?(L&&(ui&&(ye==="complete"?i.pause().totalProgress(1):ye==="reset"?i.restart(!0).pause():ye==="restart"?i.restart(!0):i[ye]()),o&&o(P)),(Ce||!em)&&(c&&Ce&&ma(P,c),V[Ae]&&ma(P,V[Ae]),S&&($t===1?P.kill(!1,1):V[Ae]=0),Ce||(Ae=$t===1?1:3,V[Ae]&&ma(P,V[Ae]))),M&&!Je&&Math.abs(P.getVelocity())>(jl(M)?M:2500)&&(Zl(P.callbackAnimation),q?q.progress(1):Zl(i,ye==="reverse"?1:!$t,1))):L&&o&&!kn&&o(P)}if(ct){var sn=x?Rt/x.duration()*(x._caScrollDist||0):Rt;T(sn+($._isFlipped?1:0)),ct(sn)}gt&&gt(-Rt/x.duration()*(x._caScrollDist||0))}},P.enable=function(nt,Mt){P.enabled||(P.enabled=!0,xn(D,"resize",Ql),I||xn(D,"scroll",_a),j&&xn(r,"refreshInit",j),nt!==!1&&(P.progress=vt=0,at=Ct=Z=bt()),Mt!==!1&&P.refresh())},P.getTween=function(nt){return nt&&F?F.tween:q},P.setPositions=function(nt,Mt,it,Rt){if(x){var se=x.scrollTrigger,$t=x.duration(),De=se.end-se.start;nt=se.start+De*nt/$t,Mt=se.start+De*Mt/$t}P.refresh(!1,!1,{start:ax(nt,it&&!!P._startClamp),end:ax(Mt,it&&!!P._endClamp)},Rt),P.update()},P.adjustPinSpacing=function(nt){if(R&&nt){var Mt=R.indexOf(A.d)+1;R[Mt]=parseFloat(R[Mt])+nt+fn,R[1]=parseFloat(R[1])+nt+fn,Sa(R)}},P.disable=function(nt,Mt){if(nt!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,Mt||q&&q.pause(),tt=0,rt&&(rt.uncache=1),j&&_n(r,"refreshInit",j),N&&(N.pause(),F.tween&&F.tween.kill()&&(F.tween=0)),!I)){for(var it=ne.length;it--;)if(ne[it].scroller===D&&ne[it]!==P)return;_n(D,"resize",Ql),I||_n(D,"scroll",_a)}},P.kill=function(nt,Mt){P.disable(nt,Mt),q&&!Mt&&q.kill(),l&&delete hm[l];var it=ne.indexOf(P);it>=0&&ne.splice(it,1),it===ei&&cf>0&&ei--,it=0,ne.forEach(function(Rt){return Rt.scroller===P.scroller&&(it=1)}),it||ni||Ss||(P.scroll.rec=0),i&&(i.scrollTrigger=null,nt&&i.revert({kill:!1}),Mt||i.kill()),Yt&&[Yt,Zt,$,jt].forEach(function(Rt){return Rt.parentNode&&Rt.parentNode.removeChild(Rt)}),sc===P&&(sc=0),d&&(rt&&(rt.uncache=1),it=0,ne.forEach(function(Rt){return Rt.pin===d&&it++}),it||(rt.spacer=0)),n.onKill&&n.onKill(P)},ne.push(P),P.enable(!1,!1),ut&&ut(P),i&&i.add&&!Qt){var ot=P.update;P.update=function(){P.update=ot,ee.cache++,At||Lt||P.refresh()},Dt.delayedCall(.01,P.update),Qt=.01,At=Lt=0}else P.refresh();d&&oE()},r.register=function(n){return xa||(Dt=n||Ex(),Tx()&&window.document&&r.enable(),xa=Jl),xa},r.defaults=function(n){if(n)for(var i in n)ef[i]=n[i];return ef},r.disable=function(n,i){Jl=0,ne.forEach(function(o){return o[i?"kill":"disable"](n)}),_n(ie,"wheel",_a),_n(we,"scroll",_a),clearInterval(Ju),_n(we,"touchcancel",mr),_n(be,"touchstart",mr),Qu(_n,we,"pointerdown,touchstart,mousedown",lx),Qu(_n,we,"pointerup,touchend,mouseup",cx),ff.kill(),ju(_n);for(var s=0;s<ee.length;s+=3)tf(_n,ee[s],ee[s+1]),tf(_n,ee[s],ee[s+2])},r.enable=function(){if(ie=window,we=document,wi=we.documentElement,be=we.body,Dt){if(oc=Dt.utils.toArray,tc=Dt.utils.clamp,lm=Dt.core.context||mr,tm=Dt.core.suppressOverwrites||mr,pm=ie.history.scrollRestoration||"auto",um=ie.pageYOffset||0,Dt.core.globals("ScrollTrigger",r),be){Jl=1,ya=document.createElement("div"),ya.style.height="100vh",ya.style.position="absolute",Ox(),QT(),qe.register(Dt),r.isTouch=qe.isTouch,ys=qe.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),am=qe.isTouch===1,xn(ie,"wheel",_a),dm=[ie,we,wi,be],Dt.matchMedia?(r.matchMedia=function(h){var u=Dt.matchMedia(),f;for(f in h)u.add(f,h[f]);return u},Dt.addEventListener("matchMediaInit",function(){Nx(),ym()}),Dt.addEventListener("matchMediaRevert",function(){return Dx()}),Dt.addEventListener("matchMedia",function(){Qs(0,1),so("matchMedia")}),Dt.matchMedia().add("(orientation: portrait)",function(){return im(),im})):console.warn("Requires GSAP 3.11.0 or later"),im(),xn(we,"scroll",_a);var n=be.hasAttribute("style"),i=be.style,s=i.borderTopStyle,o=Dt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Vr(be),en.m=Math.round(a.top+en.sc())||0,zn.m=Math.round(a.left+zn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(be.setAttribute("style",""),be.removeAttribute("style")),Ju=setInterval(fx,250),Dt.delayedCall(.5,function(){return Ku=0}),xn(we,"touchcancel",mr),xn(be,"touchstart",mr),Qu(xn,we,"pointerdown,touchstart,mousedown",lx),Qu(xn,we,"pointerup,touchend,mouseup",cx),om=Dt.utils.checkPrefix("transform"),hf.push(om),xa=Gn(),ff=Dt.delayedCall(.2,Qs).pause(),va=[we,"visibilitychange",function(){var h=ie.innerWidth,u=ie.innerHeight;we.hidden?(rx=h,sx=u):(rx!==h||sx!==u)&&Ql()},we,"DOMContentLoaded",Qs,ie,"load",Qs,ie,"resize",Ql],ju(xn),ne.forEach(function(h){return h.enable(0,1)}),l=0;l<ee.length;l+=3)tf(_n,ee[l],ee[l+1]),tf(_n,ee[l],ee[l+2])}else if(we){var c=function h(){r.enable(),we.removeEventListener("DOMContentLoaded",h)};we.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(em=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Ju)||(Ju=i)&&setInterval(fx,i),"ignoreMobileResize"in n&&(am=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ju(_n)||ju(xn,n.autoRefreshEvents||"none"),Mx=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Qn(n),o=ee.indexOf(s),a=io(s);~o&&ee.splice(o,a?6:2),i&&(a?er.unshift(ie,i,be,i,wi,i):er.unshift(s,i))},r.clearMatchMedia=function(n){ne.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(bi(n)?Qn(n):n).getBoundingClientRect(),a=o[s?to:eo]*i||0;return s?o.right-a>0&&o.left+a<ie.innerWidth:o.bottom-a>0&&o.top+a<ie.innerHeight},r.positionInViewport=function(n,i,s){bi(n)&&(n=Qn(n));var o=n.getBoundingClientRect(),a=o[s?to:eo],l=i==null?a/2:i in pf?pf[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ie.innerWidth:(o.top+l)/ie.innerHeight},r.killAll=function(n){if(ne.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=ro.killAll||[];ro={},i.forEach(function(s){return s()})}},r})();re.version="3.15.1";re.saveStyles=function(r){return r?oc(r).forEach(function(t){if(t&&t.style){var e=Mi.indexOf(t);e>=0&&Mi.splice(e,5),Mi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Dt.core.getCache(t),lm())}}):Mi};re.revert=function(r,t){return ym(!r,t)};re.create=function(r,t){return new re(r,t)};re.refresh=function(r){return r?Ql(!0):(xa||re.register())&&Qs(!0)};re.update=function(r){return++ee.cache&&Hr(r===!0?2:0)};re.clearScrollMemory=Ux;re.maxScroll=function(r,t){return gr(r,t?zn:en)};re.getScrollFunc=function(r,t){return kr(Qn(r),t?zn:en)};re.getById=function(r){return hm[r]};re.getAll=function(){return ne.filter(function(r){return r.vars.id!=="ScrollSmoother"})};re.isScrolling=function(){return!!ki};re.snapDirectional=vm;re.addEventListener=function(r,t){var e=ro[r]||(ro[r]=[]);~e.indexOf(t)||e.push(t)};re.removeEventListener=function(r,t){var e=ro[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};re.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,h){var u=[],f=[],d=Dt.delayedCall(i,function(){h(u,f),u=[],f=[]}).pause();return function(m){u.length||d.restart(!0),u.push(m.trigger),f.push(m),s<=u.length&&d.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Vn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Vn(s)&&(s=s(),xn(re,"refresh",function(){return s=t.batchMax()})),oc(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(re.create(c))}),e};var xx=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},sm=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(qe.isTouch?" pinch-zoom":""):"none",t===wi&&r(be,e)},of={auto:1,scroll:1},uE=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Dt.core.getCache(s),a=Gn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==be&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(of[(l=zi(s)).overflowY]||of[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!io(s)&&(of[(l=zi(s)).overflowY]||of[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Bx=function(t,e,n,i){return qe.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&uE,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&xn(we,qe.eventTypes[0],yx,!1,!0)},onDisable:function(){return _n(we,qe.eventTypes[0],yx,!0)}})},fE=/(input|label|select|textarea)/i,vx,yx=function(t){var e=fE.test(t.target.tagName);(e||vx)&&(t._gsapAllow=!0,vx=e)},dE=function(t){js(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Qn(t.target)||wi,h=Dt.core.globals().ScrollSmoother,u=h&&h.get(),f=ys&&(t.content&&Qn(t.content)||u&&t.content!==!1&&!u.smooth()&&u.content()),d=kr(c,en),m=kr(c,zn),g=1,_=(qe.isTouch&&ie.visualViewport?ie.visualViewport.scale*ie.visualViewport.width:ie.outerWidth)/ie.innerWidth,p=0,v=Vn(i)?function(){return i(a)}:function(){return i||2.8},S,y,b=Bx(c,t.type,!0,s),w=function(){return y=!1},x=mr,M=mr,C=function(){l=gr(c,en),M=tc(ys?1:0,l),n&&(x=tc(0,gr(c,zn))),S=no},A=function(){f._gsap.y=Kl(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},L=function(){if(y){requestAnimationFrame(w);var K=Kl(a.deltaY/2),H=M(d.v-K);if(f&&H!==d.v+d.offset){d.offset=H-d.v;var P=Kl((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",f._gsap.y=P+"px",d.cacheID=ee.cache,Hr()}return!0}d.offset&&A(),y=!0},D,k,I,G,V=function(){C(),D.isActive()&&D.vars.scrollY>l&&(d()>l?D.progress(1)&&d(l):D.resetTo("scrollY",l))};return f&&Dt.set(f,{y:"+=0"}),t.ignoreCheck=function(U){return ys&&U.type==="touchmove"&&L(U)||g>1.05&&U.type!=="touchstart"||a.isGesturing||U.touches&&U.touches.length>1},t.onPress=function(){y=!1;var U=g;g=Kl((ie.visualViewport&&ie.visualViewport.scale||1)/_),D.pause(),U!==g&&sm(c,g>1.01?!0:n?!1:"x"),k=m(),I=d(),C(),S=no},t.onRelease=t.onGestureStart=function(U,K){if(d.offset&&A(),!K)G.restart(!0);else{ee.cache++;var H=v(),P,j;n&&(P=m(),j=P+H*.05*-U.velocityX/.227,H*=xx(m,P,j,gr(c,zn)),D.vars.scrollX=x(j)),P=d(),j=P+H*.05*-U.velocityY/.227,H*=xx(d,P,j,gr(c,en)),D.vars.scrollY=M(j),D.invalidate().duration(H).play(.01),(ys&&D.vars.scrollY>=l||P>=l-1)&&Dt.to({},{onUpdate:V,duration:H})}o&&o(U)},t.onWheel=function(){D._ts&&D.pause(),Gn()-p>1e3&&(S=0,p=Gn())},t.onChange=function(U,K,H,P,j){if(no!==S&&C(),K&&n&&m(x(P[2]===K?k+(U.startX-U.x):m()+K-P[1])),H){d.offset&&A();var pt=j[2]===H,It=pt?I+U.startY-U.y:d()+H-j[1],Z=M(It);pt&&It!==Z&&(I+=Z-It),d(Z)}(H||K)&&Hr()},t.onEnable=function(){sm(c,n?!1:"x"),re.addEventListener("refresh",V),xn(ie,"resize",V),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=m.smooth=!1),b.enable()},t.onDisable=function(){sm(c,!0),_n(ie,"resize",V),re.removeEventListener("refresh",V),b.kill()},t.lockAxis=t.lockAxis!==!1,a=new qe(t),a.iOS=ys,ys&&!d()&&d(1),ys&&Dt.ticker.add(mr),G=a._dc,D=Dt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Fx(d,d(),function(){return D.pause()})},onUpdate:Hr,onComplete:G.vars.onComplete}),a};re.sort=function(r){if(Vn(r))return ne.sort(r);var t=ie.pageYOffset||0;return re.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ie.innerHeight}),ne.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};re.observe=function(r){return new qe(r)};re.normalizeScroll=function(r){if(typeof r=="undefined")return ti;if(r===!0&&ti)return ti.enable();if(r===!1){ti&&ti.kill(),ti=r;return}var t=r instanceof qe?r:dE(r);return ti&&ti.target===t.target&&ti.kill(),io(t.target)&&(ti=t),t};re.core={_getVelocityProp:$u,_inputObserver:Bx,_scrollers:ee,_proxies:er,bridge:{ss:function(){ki||so("scrollStart"),ki=Gn()},ref:function(){return kn}}};Ex()&&Dt.registerPlugin(re);var pE=/[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig,mE=/(?:(-)?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig,gE=/[\+\-]?\d*\.?\d+e[\+\-]?\d+/ig,_E=/(^[#\.][a-z]|[a-y][a-z])/i,xE=Math.PI/180,vE=180/Math.PI,gf=Math.sin,_f=Math.cos,Gi=Math.abs,Wr=Math.sqrt,yE=Math.atan2,Sm=1e8,zx=function(t){return typeof t=="string"},Xx=function(t){return typeof t=="number"},SE=function(t){return typeof t=="undefined"},ME={},bE={},xf=1e5,qx=function(t){return Math.round((t+Sm)%1*xf)/xf||(t<0?0:1)},xe=function(t){return Math.round(t*xf)/xf||0},kx=function(t){return Math.round(t*1e10)/1e10||0},Gx=function(t){return t.closed=Math.abs(t[0]-t[t.length-2])<.001&&Math.abs(t[1]-t[t.length-1])<.001},Vx=function(t,e,n,i){var s=t[e],o=i===1?6:Mm(s,n,i);if((o||!i)&&o+n+2<s.length)return t.splice(e,0,s.slice(0,n+o+2)),s.splice(0,n+o),1},Yx=function(t,e,n){var i=t.length,s=~~(n*i);if(t[s]>e){for(;--s&&t[s]>e;);s<0&&(s=0)}else for(;t[++s]<e&&s<i;);return s<i?s:i-1},wE=function(t,e){var n=t.length;for(e||t.reverse();n--;)t[n].reversed||AE(t[n])},Hx=function(t,e){return e.totalLength=t.totalLength,t.samples?(e.samples=t.samples.slice(0),e.lookup=t.lookup.slice(0),e.minLength=t.minLength,e.resolution=t.resolution):t.totalPoints&&(e.totalPoints=t.totalPoints),e},TE=function(t,e){var n=t.length,i=t[n-1]||[],s=i.length;n&&e[0]===i[s-2]&&e[1]===i[s-1]&&(e=i.concat(e.slice(2)),n--),t[n]=e};function cc(r){r=zx(r)&&_E.test(r)&&document.querySelector(r)||r;var t=r.getAttribute?r:0,e;return t&&(r=r.getAttribute("d"))?(t._gsPath||(t._gsPath={}),e=t._gsPath[r],e&&!e._dirty?e:t._gsPath[r]=lc(r)):r?zx(r)?lc(r):Xx(r[0])?[r]:r:console.warn("Expecting a <path> element or an SVG path data string")}function EE(r){for(var t=[],e=0;e<r.length;e++)t[e]=Hx(r[e],r[e].slice(0));return Hx(r,t)}function AE(r){var t=0,e;for(r.reverse();t<r.length;t+=2)e=r[t],r[t]=r[t+1],r[t+1]=e;r.reversed=!r.reversed}var CE=function(t,e){var n=document.createElementNS("http://www.w3.org/2000/svg","path"),i=[].slice.call(t.attributes),s=i.length,o;for(e=","+e+",";--s>-1;)o=i[s].nodeName.toLowerCase(),e.indexOf(","+o+",")<0&&n.setAttributeNS(null,o,i[s].nodeValue);return n},RE={rect:"rx,ry,x,y,width,height",circle:"r,cx,cy",ellipse:"rx,ry,cx,cy",line:"x1,x2,y1,y2"},PE=function(t,e){for(var n=e?e.split(","):[],i={},s=n.length;--s>-1;)i[n[s]]=+t.getAttribute(n[s])||0;return i};function Zx(r,t){var e=r.tagName.toLowerCase(),n=.552284749831,i,s,o,a,l,c,h,u,f,d,m,g,_,p,v,S,y,b,w,x,M,C;return e==="path"||!r.getBBox?r:(c=CE(r,"x,y,width,height,cx,cy,rx,ry,r,x1,x2,y1,y2,points"),C=PE(r,RE[e]),e==="rect"?(a=C.rx,l=C.ry||a,s=C.x,o=C.y,d=C.width-a*2,m=C.height-l*2,a||l?(g=s+a*(1-n),_=s+a,p=_+d,v=p+a*n,S=p+a,y=o+l*(1-n),b=o+l,w=b+m,x=w+l*n,M=w+l,i="M"+S+","+b+" V"+w+" C"+[S,x,v,M,p,M,p-(p-_)/3,M,_+(p-_)/3,M,_,M,g,M,s,x,s,w,s,w-(w-b)/3,s,b+(w-b)/3,s,b,s,y,g,o,_,o,_+(p-_)/3,o,p-(p-_)/3,o,p,o,v,o,S,y,S,b].join(",")+"z"):i="M"+(s+d)+","+o+" v"+m+" h"+-d+" v"+-m+" h"+d+"z"):e==="circle"||e==="ellipse"?(e==="circle"?(a=l=C.r,u=a*n):(a=C.rx,l=C.ry,u=l*n),s=C.cx,o=C.cy,h=a*n,i="M"+(s+a)+","+o+" C"+[s+a,o+u,s+h,o+l,s,o+l,s-h,o+l,s-a,o+u,s-a,o,s-a,o-u,s-h,o-l,s,o-l,s+h,o-l,s+a,o-u,s+a,o].join(",")+"z"):e==="line"?i="M"+C.x1+","+C.y1+" L"+C.x2+","+C.y2:(e==="polyline"||e==="polygon")&&(f=(r.getAttribute("points")+"").match(mE)||[],s=f.shift(),o=f.shift(),i="M"+s+","+o+" L"+f.join(","),e==="polygon"&&(i+=","+s+","+o+"z")),c.setAttribute("d",Tm(c._gsRawPath=lc(i))),t&&r.parentNode&&(r.parentNode.insertBefore(c,r),r.parentNode.removeChild(r)),c)}function $x(r,t,e){var n=r[t],i=r[t+2],s=r[t+4],o;return n+=(i-n)*e,i+=(s-i)*e,n+=(i-n)*e,o=i+(s+(r[t+6]-s)*e-i)*e-n,n=r[t+1],i=r[t+3],s=r[t+5],n+=(i-n)*e,i+=(s-i)*e,n+=(i-n)*e,xe(yE(i+(s+(r[t+7]-s)*e-i)*e-n,o)*vE)}function bm(r,t,e){e=SE(e)?1:kx(e)||0,t=kx(t)||0;var n=Math.max(0,~~(Gi(e-t)-1e-8)),i=EE(r);if(t>e&&(t=1-t,e=1-e,wE(i),i.totalLength=0),t<0||e<0){var s=Math.abs(~~Math.min(t,e))+1;t+=s,e+=s}i.totalLength||Ms(i);var o=e>1,a=Wx(i,t,ME,!0),l=Wx(i,e,bE),c=l.segment,h=a.segment,u=l.segIndex,f=a.segIndex,d=l.i,m=a.i,g=f===u,_=d===m&&g,p,v,S,y,b,w,x,M;if(o||n){for(p=u<f||g&&d<m||_&&l.t<a.t,Vx(i,f,m,a.t)&&(f++,p||(u++,_?(l.t=(l.t-a.t)/(1-a.t),d=0):g&&(d-=m))),Math.abs(1-(e-t))<1e-5?u=f-1:!l.t&&u?u--:Vx(i,u,d,l.t)&&p&&f++,a.t===1&&(f=(f+1)%i.length),b=[],w=i.length,x=1+w*n,M=f,x+=(w-f+u)%w,y=0;y<x;y++)TE(b,i[M++%w]);i=b}else if(S=l.t===1?6:Mm(c,d,l.t),t!==e)for(v=Mm(h,m,_?a.t/l.t:a.t),g&&(S+=v),c.splice(d+S+2),(v||m)&&h.splice(0,m+v),y=i.length;y--;)(y<f||y>u)&&i.splice(y,1);else c.angle=$x(c,d+S,0),d+=S,a=c[d],l=c[d+1],c.length=c.totalLength=0,c.totalPoints=i.totalPoints=8,c.push(a,l,a,l,a,l,a,l);return i.totalLength=0,i}function IE(r,t,e){t=t||0,r.samples||(r.samples=[],r.lookup=[]);var n=~~r.resolution||12,i=1/n,s=e?t+e*6+1:r.length,o=r[t],a=r[t+1],l=t?t/6*n:0,c=r.samples,h=r.lookup,u=(t?r.minLength:Sm)||Sm,f=c[l+e*n-1],d=t?c[l-1]:0,m,g,_,p,v,S,y,b,w,x,M,C,A,L,D,k,I;for(c.length=h.length=0,g=t+2;g<s;g+=6){if(_=r[g+4]-o,p=r[g+2]-o,v=r[g]-o,b=r[g+5]-a,w=r[g+3]-a,x=r[g+1]-a,S=y=M=C=0,Gi(_)<.01&&Gi(b)<.01&&Gi(v)+Gi(x)<.01)r.length>8&&(r.splice(g,6),g-=6,s-=6);else for(m=1;m<=n;m++)L=i*m,A=1-L,S=y-(y=(L*L*_+3*A*(L*p+A*v))*L),M=C-(C=(L*L*b+3*A*(L*w+A*x))*L),k=Wr(M*M+S*S),k<u&&(u=k),d+=k,c[l++]=d;o+=_,a+=b}if(f)for(f-=d;l<c.length;l++)c[l]+=f;if(c.length&&u){if(r.totalLength=I=c[c.length-1]||0,r.minLength=u,I/u<9999)for(k=D=0,m=0;m<I;m+=u)h[k++]=c[D]<m?++D:D}else r.totalLength=c[0]=0;return t?d-c[t/2-1]:d}function Ms(r,t){var e,n,i;for(i=e=n=0;i<r.length;i++)r[i].resolution=~~t||12,e+=IE(r[i]),n+=r[i].length;return r.totalPoints=n,r.totalLength=e,r}function Mm(r,t,e){if(e<=0||e>=1)return 0;var n=r[t],i=r[t+1],s=r[t+2],o=r[t+3],a=r[t+4],l=r[t+5],c=r[t+6],h=r[t+7],u=n+(s-n)*e,f=s+(a-s)*e,d=i+(o-i)*e,m=o+(l-o)*e,g=u+(f-u)*e,_=d+(m-d)*e,p=a+(c-a)*e,v=l+(h-l)*e;return f+=(p-f)*e,m+=(v-m)*e,r.splice(t+2,4,xe(u),xe(d),xe(g),xe(_),xe(g+(f-g)*e),xe(_+(m-_)*e),xe(f),xe(m),xe(p),xe(v)),r.samples&&r.samples.splice(t/6*r.resolution|0,0,0,0,0,0,0,0),6}function Wx(r,t,e,n){e=e||{},r.totalLength||Ms(r),(t<0||t>1)&&(t=qx(t));var i=0,s=r[0],o,a,l,c,h,u,f;if(!t)f=u=i=0,s=r[0];else if(t===1)f=1,i=r.length-1,s=r[i],u=s.length-8;else{if(r.length>1){for(l=r.totalLength*t,h=u=0;(h+=r[u++].totalLength)<l;)i=u;s=r[i],c=h-s.totalLength,t=(l-c)/(h-c)||0}o=s.samples,a=s.resolution,l=s.totalLength*t,u=s.lookup.length?s.lookup[~~(l/s.minLength)]||0:Yx(o,l,t),c=u?o[u-1]:0,h=o[u],h<l&&(c=h,h=o[++u]),f=1/a*((l-c)/(h-c)+u%a),u=~~(u/a)*6,n&&f===1&&(u+6<s.length?(u+=6,f=0):i+1<r.length&&(u=f=0,s=r[++i]))}return e.t=f,e.i=u,e.path=r,e.segment=s,e.segIndex=i,e}function wm(r,t,e,n){var i=r[0],s=n||{},o,a,l,c,h,u,f,d,m;if((t<0||t>1)&&(t=qx(t)),i.lookup||Ms(r),r.length>1){for(l=r.totalLength*t,h=u=0;(h+=r[u++].totalLength)<l;)i=r[u];c=h-i.totalLength,t=(l-c)/(h-c)||0}return o=i.samples,a=i.resolution,l=i.totalLength*t,u=i.lookup.length?i.lookup[t<1?~~(l/i.minLength):i.lookup.length-1]||0:Yx(o,l,t),c=u?o[u-1]:0,h=o[u],h<l&&(c=h,h=o[++u]),f=1/a*((l-c)/(h-c)+u%a)||0,m=1-f,u=~~(u/a)*6,d=i[u],s.x=xe((f*f*(i[u+6]-d)+3*m*(f*(i[u+4]-d)+m*(i[u+2]-d)))*f+d),s.y=xe((f*f*(i[u+7]-(d=i[u+1]))+3*m*(f*(i[u+5]-d)+m*(i[u+3]-d)))*f+d),e&&(s.angle=i.totalLength?$x(i,u,f>=1?1-1e-9:f||1e-9):i.angle||0),s}function ba(r,t,e,n,i,s,o){for(var a=r.length,l,c,h,u,f;--a>-1;)for(l=r[a],c=l.length,h=0;h<c;h+=2)u=l[h],f=l[h+1],l[h]=u*t+f*n+s,l[h+1]=u*e+f*i+o;return r._dirty=1,r}function LE(r,t,e,n,i,s,o,a,l){if(!(r===a&&t===l)){e=Gi(e),n=Gi(n);var c=i%360*xE,h=_f(c),u=gf(c),f=Math.PI,d=f*2,m=(r-a)/2,g=(t-l)/2,_=h*m+u*g,p=-u*m+h*g,v=_*_,S=p*p,y=v/(e*e)+S/(n*n);y>1&&(e=Wr(y)*e,n=Wr(y)*n);var b=e*e,w=n*n,x=(b*w-b*S-w*v)/(b*S+w*v);x<0&&(x=0);var M=(s===o?-1:1)*Wr(x),C=M*(e*p/n),A=M*-(n*_/e),L=(r+a)/2,D=(t+l)/2,k=L+(h*C-u*A),I=D+(u*C+h*A),G=(_-C)/e,V=(p-A)/n,U=(-_-C)/e,K=(-p-A)/n,H=G*G+V*V,P=(V<0?-1:1)*Math.acos(G/Wr(H)),j=(G*K-V*U<0?-1:1)*Math.acos((G*U+V*K)/Wr(H*(U*U+K*K)));isNaN(j)&&(j=f),!o&&j>0?j-=d:o&&j<0&&(j+=d),P%=d,j%=d;var pt=Math.ceil(Gi(j)/(d/4)),It=[],Z=j/pt,lt=4/3*gf(Z/2)/(1+_f(Z/2)),vt=h*e,bt=u*e,F=u*-n,rt=h*n,St;for(St=0;St<pt;St++)i=P+St*Z,_=_f(i),p=gf(i),G=_f(i+=Z),V=gf(i),It.push(_-lt*p,p+lt*_,G+lt*V,V-lt*G,G,V);for(St=0;St<It.length;St+=2)_=It[St],p=It[St+1],It[St]=_*vt+p*F+k,It[St+1]=_*bt+p*rt+I;return It[St-2]=a,It[St-1]=l,It}}function lc(r){var t=(r+"").replace(gE,function(C){var A=+C;return A<1e-4&&A>-1e-4?0:A}).match(pE)||[],e=[],n=0,i=0,s=2/3,o=t.length,a=0,l="ERROR: malformed path: "+r,c,h,u,f,d,m,g,_,p,v,S,y,b,w,x,M=function(A,L,D,k){v=(D-A)/3,S=(k-L)/3,g.push(A+v,L+S,D-v,k-S,D,k)};if(!r||!isNaN(t[0])||isNaN(t[1]))return console.log(l),e;for(c=0;c<o;c++)if(b=d,isNaN(t[c])?(d=t[c].toUpperCase(),m=d!==t[c]):c--,u=+t[c+1],f=+t[c+2],m&&(u+=n,f+=i),c||(_=u,p=f),d==="M")g&&(g.length<8?e.length-=1:a+=g.length,Gx(g)),n=_=u,i=p=f,g=[u,f],e.push(g),c+=2,d="L";else if(d==="C")g||(g=[0,0]),m||(n=i=0),g.push(u,f,n+t[c+3]*1,i+t[c+4]*1,n+=t[c+5]*1,i+=t[c+6]*1),c+=6;else if(d==="S")v=n,S=i,(b==="C"||b==="S")&&(v+=n-g[g.length-4],S+=i-g[g.length-3]),m||(n=i=0),g.push(v,S,u,f,n+=t[c+3]*1,i+=t[c+4]*1),c+=4;else if(d==="Q")v=n+(u-n)*s,S=i+(f-i)*s,m||(n=i=0),n+=t[c+3]*1,i+=t[c+4]*1,g.push(v,S,n+(u-n)*s,i+(f-i)*s,n,i),c+=4;else if(d==="T")v=n-g[g.length-4],S=i-g[g.length-3],g.push(n+v,i+S,u+(n+v*1.5-u)*s,f+(i+S*1.5-f)*s,n=u,i=f),c+=2;else if(d==="H")M(n,i,n=u,i),c+=1;else if(d==="V")M(n,i,n,i=u+(m?i-n:0)),c+=1;else if(d==="L"||d==="Z")d==="Z"&&(u=_,f=p,g.closed=!0),(d==="L"||Gi(n-u)>.5||Gi(i-f)>.5)&&(M(n,i,u,f),d==="L"&&(c+=2)),n=u,i=f;else if(d==="A"){if(w=t[c+4],x=t[c+5],v=t[c+6],S=t[c+7],h=7,w.length>1&&(w.length<3?(S=v,v=x,h--):(S=x,v=w.substr(2),h-=2),x=w.charAt(1),w=w.charAt(0)),y=LE(n,i,+t[c+1],+t[c+2],+t[c+3],+w,+x,(m?n:0)+v*1,(m?i:0)+S*1),c+=h,y)for(h=0;h<y.length;h++)g.push(y[h]);n=g[g.length-2],i=g[g.length-1]}else console.log(l);return c=g.length,c<6?(e.pop(),c=0):Gx(g),e.totalPoints=a+c,e}function Jx(r,t){t===void 0&&(t=1);for(var e=r[0],n=0,i=[e,n],s=2;s<r.length;s+=2)i.push(e,n,r[s],n=(r[s]-e)*t/2,e=r[s],-n);return i}function vf(r,t){Gi(r[0]-r[2])<1e-4&&Gi(r[1]-r[3])<1e-4&&(r=r.slice(2));var e=r.length-2,n=+r[0],i=+r[1],s=+r[2],o=+r[3],a=[n,i,n,i],l=s-n,c=o-i,h=r.nonSmooth||[],u=Math.abs(r[e]-n)<.001&&Math.abs(r[e+1]-i)<.001,f,d,m,g,_,p,v,S,y,b,w,x,M,C,A;if(!e)return[n,i,n,i,n,i,n,i];for(u&&(r.push(s,o),s=n,o=i,n=r[e-2],i=r[e-1],r.unshift(n,i),e+=4,h=[0,0].concat(h)),t=t||t===0?+t:1,m=2;m<e;m+=2)if(f=n,d=i,n=s,i=o,s=+r[m+2],o=+r[m+3],!(n===s&&i===o)){if(g=l,_=c,l=s-n,c=o-i,h[m]){a.push(n-(n-f)/4,i-(i-d)/4,n,i,n+(s-n)/4,i+(o-i)/4);continue}p=Wr(g*g+_*_),v=Wr(l*l+c*c),S=Wr(Math.pow(l/v+g/p,2)+Math.pow(c/v+_/p,2)),y=(p+v)*t*.25/S,b=n-(n-f)*(p?y/p:0),w=n+(s-n)*(v?y/v:0),x=n-(b+((w-b)*(p*3/(p+v)+.5)/4||0)),M=i-(i-d)*(p?y/p:0),C=i+(o-i)*(v?y/v:0),A=i-(M+((C-M)*(p*3/(p+v)+.5)/4||0)),a.push(xe(b+x),xe(M+A),xe(n),xe(i),xe(w+x),xe(C+A))}return n!==s||i!==o||a.length<4?a.push(xe(s),xe(o),xe(s),xe(o)):a.length-=2,a.length===2?a.push(n,i,n,i,n,i):u&&(a.splice(0,6),a.length-=6),a.closed=u,a}function Tm(r){Xx(r[0])&&(r=[r]);var t="",e=r.length,n,i,s,o;for(i=0;i<e;i++){for(o=r[i],t+="M"+xe(o[0])+","+xe(o[1])+" C",n=o.length,s=2;s<n;s++)t+=xe(o[s++])+","+xe(o[s++])+" "+xe(o[s++])+","+xe(o[s++])+" "+xe(o[s++])+","+xe(o[s])+" ";o.closed&&(t+="z")}return t}var Xr,oo,Rm,Mf,hc,yf,Sf,uc,nr="transform",Cm=nr+"Origin",Kx,jx=function(t){var e=t.ownerDocument||t;for(!(nr in t.style)&&("msTransform"in t.style)&&(nr="msTransform",Cm=nr+"Origin");e.parentNode&&(e=e.parentNode););if(oo=window,Sf=new fc,e){Xr=e,Rm=e.documentElement,Mf=e.body,uc=Xr.createElementNS("http://www.w3.org/2000/svg","g"),uc.style.transform="none";var n=e.createElement("div"),i=e.createElement("div"),s=e&&(e.body||e.firstElementChild);s&&s.appendChild&&(s.appendChild(n),n.appendChild(i),n.style.position="static",n.style.transform="translate3d(0,0,1px)",Kx=i.offsetParent!==n,s.removeChild(n))}return e},DE=function(t){for(var e,n;t&&t!==Mf;)n=t._gsap,n&&n.uncache&&n.get(t,"x"),n&&!n.scaleX&&!n.scaleY&&n.renderTransform&&(n.scaleX=n.scaleY=1e-4,n.renderTransform(1,n),e?e.push(n):e=[n]),t=t.parentNode;return e},Qx=[],tv=[],NE=function(){return oo.pageYOffset||Xr.scrollTop||Rm.scrollTop||Mf.scrollTop||0},UE=function(){return oo.pageXOffset||Xr.scrollLeft||Rm.scrollLeft||Mf.scrollLeft||0},Pm=function(t){return t.ownerSVGElement||((t.tagName+"").toLowerCase()==="svg"?t:null)},OE=function r(t){if(oo.getComputedStyle(t).position==="fixed")return!0;if(t=t.parentNode,t&&t.nodeType===1)return r(t)},Em=function r(t,e){if(t.parentNode&&(Xr||jx(t))){var n=Pm(t),i=n?n.getAttribute("xmlns")||"http://www.w3.org/2000/svg":"http://www.w3.org/1999/xhtml",s=n?e?"rect":"g":"div",o=e!==2?0:100,a=e===3?100:0,l={position:"absolute",display:"block",pointerEvents:"none",margin:"0",padding:"0"},c=Xr.createElementNS?Xr.createElementNS(i.replace(/^https/,"http"),s):Xr.createElement(s);return e&&(n?(yf||(yf=r(t)),c.setAttribute("width",.01),c.setAttribute("height",.01),c.setAttribute("transform","translate("+o+","+a+")"),c.setAttribute("fill","transparent"),yf.appendChild(c)):(hc||(hc=r(t),Object.assign(hc.style,l)),Object.assign(c.style,l,{width:"0.1px",height:"0.1px",top:a+"px",left:o+"px"}),hc.appendChild(c))),c}throw"Need document and parent."},FE=function(t){for(var e=new fc,n=0;n<t.numberOfItems;n++)e.multiply(t.getItem(n).matrix);return e},BE=function(t){var e=t.getCTM(),n;return e||(n=t.style[nr],t.style[nr]="none",t.appendChild(uc),e=uc.getCTM(),t.removeChild(uc),n?t.style[nr]=n:t.style.removeProperty(nr.replace(/([A-Z])/g,"-$1").toLowerCase())),e||Sf.clone()},zE=function(t,e){var n=Pm(t),i=t===n,s=n?Qx:tv,o=t.parentNode,a=o&&!n&&o.shadowRoot&&o.shadowRoot.appendChild?o.shadowRoot:o,l,c,h,u,f,d;if(t===oo)return t;if(s.length||s.push(Em(t,1),Em(t,2),Em(t,3)),l=n?yf:hc,n)i?(h=BE(t),u=-h.e/h.a,f=-h.f/h.d,c=Sf):t.getBBox?(h=t.getBBox(),c=t.transform?t.transform.baseVal:{},c=c.numberOfItems?c.numberOfItems>1?FE(c):c.getItem(0).matrix:Sf,u=c.a*h.x+c.c*h.y,f=c.b*h.x+c.d*h.y):(c=new fc,u=f=0),e&&t.tagName.toLowerCase()==="g"&&(u=f=0),(i||!t.getBoundingClientRect().width?n:o).appendChild(l),l.setAttribute("transform","matrix("+c.a+","+c.b+","+c.c+","+c.d+","+(c.e+u)+","+(c.f+f)+")");else{if(u=f=0,Kx)for(c=t.offsetParent,h=t;h&&(h=h.parentNode)&&h!==c&&h.parentNode;)(oo.getComputedStyle(h)[nr]+"").length>4&&(u=h.offsetLeft,f=h.offsetTop,h=0);if(d=oo.getComputedStyle(t),d.position!=="absolute"&&d.position!=="fixed")for(c=t.offsetParent;o&&o!==c;)u+=o.scrollLeft||0,f+=o.scrollTop||0,o=o.parentNode;h=l.style,h.top=t.offsetTop-f+"px",h.left=t.offsetLeft-u+"px",h[nr]=d[nr],h[Cm]=d[Cm],h.position=d.position==="fixed"?"fixed":"absolute",a.appendChild(l)}return l},Am=function(t,e,n,i,s,o,a){return t.a=e,t.b=n,t.c=i,t.d=s,t.e=o,t.f=a,t},fc=(function(){function r(e,n,i,s,o,a){e===void 0&&(e=1),n===void 0&&(n=0),i===void 0&&(i=0),s===void 0&&(s=1),o===void 0&&(o=0),a===void 0&&(a=0),Am(this,e,n,i,s,o,a)}var t=r.prototype;return t.inverse=function(){var n=this.a,i=this.b,s=this.c,o=this.d,a=this.e,l=this.f,c=n*o-i*s||1e-10;return Am(this,o/c,-i/c,-s/c,n/c,(s*l-o*a)/c,-(n*l-i*a)/c)},t.multiply=function(n){var i=this.a,s=this.b,o=this.c,a=this.d,l=this.e,c=this.f,h=n.a,u=n.c,f=n.b,d=n.d,m=n.e,g=n.f;return Am(this,h*i+f*o,h*s+f*a,u*i+d*o,u*s+d*a,l+m*i+g*o,c+m*s+g*a)},t.clone=function(){return new r(this.a,this.b,this.c,this.d,this.e,this.f)},t.equals=function(n){var i=this.a,s=this.b,o=this.c,a=this.d,l=this.e,c=this.f;return i===n.a&&s===n.b&&o===n.c&&a===n.d&&l===n.e&&c===n.f},t.apply=function(n,i){i===void 0&&(i={});var s=n.x,o=n.y,a=this.a,l=this.b,c=this.c,h=this.d,u=this.e,f=this.f;return i.x=s*a+o*c+u||0,i.y=s*l+o*h+f||0,i},r})();function ao(r,t,e,n){if(!r||!r.parentNode||(Xr||jx(r)).documentElement===r)return new fc;var i=DE(r),s=Pm(r),o=s?Qx:tv,a=zE(r,e),l=o[0].getBoundingClientRect(),c=o[1].getBoundingClientRect(),h=o[2].getBoundingClientRect(),u=a.parentNode,f=!n&&OE(r),d=new fc((c.left-l.left)/100,(c.top-l.top)/100,(h.left-l.left)/100,(h.top-l.top)/100,l.left+(f?0:UE()),l.top+(f?0:NE()));if(u.removeChild(a),i)for(l=i.length;l--;)c=i[l],c.scaleX=c.scaleY=0,c.renderTransform(1,c);return t?d.inverse():d}var kE="x,translateX,left,marginLeft,xPercent".split(","),GE="y,translateY,top,marginTop,yPercent".split(","),VE=Math.PI/180,Vi,rv,wa,Lm,Im,ev,HE=function(){return Vi||typeof window!="undefined"&&(Vi=window.gsap)&&Vi.registerPlugin&&Vi},dc=function(t,e,n,i){for(var s=e.length,o=i===2?0:i,a=0,l;a<s;a++)t[o]=l=parseFloat(e[a][n]),i===2&&(t[o+1]=0),o+=2;return t},Ta=function(t,e,n){return parseFloat(t._gsap.get(t,e,n||"px"))||0},sv=function(t){var e=t[0],n=t[1],i;for(i=2;i<t.length;i+=2)e=t[i]+=e,n=t[i+1]+=n},nv=function(t,e,n,i,s,o,a,l,c){if(a.type==="cubic")e=[e];else{a.fromCurrent!==!1&&e.unshift(Ta(n,i,l),s?Ta(n,s,c):0),a.relative&&sv(e);var h=s?vf:Jx;e=[h(e,a.curviness)]}return e=o(ov(e,n,a)),bf(t,n,i,e,"x",l),s&&bf(t,n,s,e,"y",c),Ms(e,a.resolution||(a.curviness===0?20:12))},WE=function(t){return t},XE=/[-+\.]*\d+\.?(?:e-|e\+)?\d*/g,iv=function(t,e,n){var i=ao(t),s=0,o=0,a;return(t.tagName+"").toLowerCase()==="svg"?(a=t.viewBox.baseVal,a.width||(a={width:+t.getAttribute("width"),height:+t.getAttribute("height")})):a=e&&t.getBBox&&t.getBBox(),e&&e!=="auto"&&(s=e.push?e[0]*(a?a.width:t.offsetWidth||0):e.x,o=e.push?e[1]*(a?a.height:t.offsetHeight||0):e.y),n.apply(s||o?i.apply({x:s,y:o}):{x:i.e,y:i.f})},Dm=function(t,e,n,i){var s=ao(t.parentNode,!0,!0),o=s.clone().multiply(ao(e)),a=iv(t,n,s),l=iv(e,i,s),c=l.x,h=l.y,u;return o.e=o.f=0,i==="auto"&&e.getTotalLength&&e.tagName.toLowerCase()==="path"&&(u=e.getAttribute("d").match(XE)||[],u=o.apply({x:+u[0],y:+u[1]}),c+=u.x,h+=u.y),u&&(u=o.apply(e.getBBox()),c-=u.x,h-=u.y),o.e=c-a.x,o.f=h-a.y,o},ov=function(t,e,n){var i=n.align,s=n.matrix,o=n.offsetX,a=n.offsetY,l=n.alignOrigin,c=t[0][0],h=t[0][1],u=Ta(e,"x"),f=Ta(e,"y"),d,m,g;return!t||!t.length?cc("M0,0L0,0"):(i&&(i==="self"||(d=Lm(i)[0]||e)===e?ba(t,1,0,0,1,u-c,f-h):(l&&l[2]!==!1?Vi.set(e,{transformOrigin:l[0]*100+"% "+l[1]*100+"%"}):l=[Ta(e,"xPercent")/-100,Ta(e,"yPercent")/-100],m=Dm(e,d,l,"auto"),g=m.apply({x:c,y:h}),ba(t,m.a,m.b,m.c,m.d,u+m.e-(g.x-m.e),f+m.f-(g.y-m.f)))),s?ba(t,s.a,s.b,s.c,s.d,s.e,s.f):(o||a)&&ba(t,1,0,0,1,o||0,a||0),t)},bf=function(t,e,n,i,s,o){var a=e._gsap,l=a.harness,c=l&&l.aliases&&l.aliases[n],h=c&&c.indexOf(",")<0?c:n,u=t._pt=new rv(t._pt,e,h,0,0,WE,0,a.set(e,h,t));u.u=wa(a.get(e,h,o))||0,u.path=i,u.pp=s,t._props.push(h)},qE=function(t,e){return function(n){return t||e!==1?bm(n,t,e):n}},Nm={version:"3.15.1",name:"motionPath",register:function(t,e,n){Vi=t,wa=Vi.utils.getUnit,Lm=Vi.utils.toArray,Im=Vi.core.getStyleSaver,ev=Vi.core.reverting||function(){},rv=n},init:function(t,e,n){if(!Vi)return console.warn("Please gsap.registerPlugin(MotionPathPlugin)"),!1;(!(typeof e=="object"&&!e.style)||!e.path)&&(e={path:e});var i=[],s=e,o=s.path,a=s.autoRotate,l=s.unitX,c=s.unitY,h=s.x,u=s.y,f=o[0],d=qE(e.start,"end"in e?e.end:1),m,g;if(this.rawPaths=i,this.target=t,this.tween=n,this.styles=Im&&Im(t,"transform"),(this.rotate=a||a===0)&&(this.rOffset=parseFloat(a)||0,this.radians=!!e.useRadians,this.rProp=e.rotation||"rotation",this.rSet=t._gsap.set(t,this.rProp,this),this.ru=wa(t._gsap.get(t,this.rProp))||0),Array.isArray(o)&&!("closed"in o)&&typeof f!="number"){for(g in f)!h&&~kE.indexOf(g)?h=g:!u&&~GE.indexOf(g)&&(u=g);h&&u?i.push(nv(this,dc(dc([],o,h,0),o,u,1),t,h,u,d,e,l||wa(o[0][h]),c||wa(o[0][u]))):h=u=0;for(g in f)g!==h&&g!==u&&i.push(nv(this,dc([],o,g,2),t,g,0,d,e,wa(o[0][g])))}else m=d(ov(cc(e.path),t,e)),Ms(m,e.resolution),i.push(m),bf(this,t,e.x||"x",m,"x",e.unitX||"px"),bf(this,t,e.y||"y",m,"y",e.unitY||"px");n.vars.immediateRender&&this.render(n.progress(),this)},render:function(t,e){var n=e.rawPaths,i=n.length,s=e._pt;if(e.tween._time||!ev()){for(t>1?t=1:t<0&&(t=0);i--;)wm(n[i],t,!i&&e.rotate,n[i]);for(;s;)s.set(s.t,s.p,s.path[s.pp]+s.u,s.d,t),s=s._next;e.rotate&&e.rSet(e.target,e.rProp,n[0].angle*(e.radians?VE:1)+e.rOffset+e.ru,e,t)}else e.styles.revert()},getLength:function(t){return Ms(cc(t)).totalLength},sliceRawPath:bm,getRawPath:cc,pointsToSegment:vf,stringToRawPath:lc,rawPathToString:Tm,transformRawPath:ba,getGlobalMatrix:ao,getPositionOnPath:wm,cacheRawPathMeasurements:Ms,convertToPath:function(t,e){return Lm(t).map(function(n){return Zx(n,e!==!1)})},convertCoordinates:function(t,e,n){var i=ao(e,!0,!0).multiply(ao(t));return n?i.apply(n):i},getAlignMatrix:Dm,getRelativePosition:function(t,e,n,i){var s=Dm(t,e,n,i);return{x:s.e,y:s.f}},arrayToRawPath:function(t,e){e=e||{};var n=dc(dc([],t,e.x||"x",0),t,e.y||"y",1);return e.relative&&sv(n),[e.type==="cubic"?n:vf(n,e.curviness)]}};HE()&&Vi.registerPlugin(Nm);var pc=new B;function Hi(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;pc.copy(t),pc[n]=0,pc.normalize();let c=.5*o/(o+a),h=1-pc.angleTo(r)/l;return Math.sign(pc[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ea=class r extends Nn{constructor(t=1,e=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,g=new B,_=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),d[v+0]=Hi(g,c,"z","y",s,n),d[v+1]=1-Hi(g,c,"y","z",s,e);break;case 1:g.set(-1,0,0),d[v+0]=1-Hi(g,c,"z","y",s,n),d[v+1]=1-Hi(g,c,"y","z",s,e);break;case 2:g.set(0,1,0),d[v+0]=1-Hi(g,c,"x","z",s,t),d[v+1]=Hi(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),d[v+0]=1-Hi(g,c,"x","z",s,t),d[v+1]=1-Hi(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),d[v+0]=1-Hi(g,c,"x","y",s,t),d[v+1]=1-Hi(g,c,"y","x",s,e);break;case 5:g.set(0,0,-1),d[v+0]=Hi(g,c,"x","y",s,t),d[v+1]=1-Hi(g,c,"y","x",s,e);break}}static fromJSON(t){return new r(t.width,t.height,t.depth,t.segments,t.radius)}};var me={forest:"#1E2A23",paper:"#FAF7F2",sand:"#EFE9DF",rust:"#B4471F",rustText:"#8A3A1A",tan:"#D9B89C",kraft:"#B4844F",kraftIn:"#8F6A42"};function _r(r,t,e){let n=document.createElement("canvas");n.width=r,n.height=t,e(n.getContext("2d"),r,t);let i=new Qa(n);return i.colorSpace=yn,i.anisotropy=8,i}function Um(r,t,e,n=me.kraft){r.fillStyle=n,r.fillRect(0,0,t,e);for(let i=0;i<60;i++)r.fillStyle=`rgba(${Math.random()<.5?"90,60,30":"255,235,200"},${Math.random()*.05})`,r.beginPath(),r.arc(Math.random()*t,Math.random()*e,20+Math.random()*80,0,7),r.fill();for(let i=0;i<2600;i++){r.strokeStyle=`rgba(70,45,20,${Math.random()*.18})`,r.lineWidth=Math.random()*1.2;let s=Math.random()*t,o=Math.random()*e,a=Math.random()*Math.PI;r.beginPath(),r.moveTo(s,o),r.lineTo(s+Math.cos(a)*6,o+Math.sin(a)*6),r.stroke()}}function wf(r,t,e,n,i,s){r.save(),r.beginPath(),r.rect(t,e,n,i),r.clip(),r.fillStyle="#F4EEE4",r.fillRect(t,e,n,i),r.fillStyle="#A63A25";let o=s?i:n,a=s?n:i;for(let l=-a;l<o+a;l+=a*1.1)r.beginPath(),s?(r.moveTo(t,e+l),r.lineTo(t+n,e+l-a*.9),r.lineTo(t+n,e+l-a*.4),r.lineTo(t,e+l+a*.5)):(r.moveTo(t+l,e),r.lineTo(t+l+a*.9,e+i),r.lineTo(t+l+a*.4,e+i),r.lineTo(t+l-a*.5,e)),r.fill();r.restore()}var mc=(r,t,e,n)=>_r(r,t,i=>{i.fillStyle=e,i.fillRect(0,0,r,t),i.textAlign="center",n.forEach(([s,o,a,l])=>{i.font=o,i.fillStyle=a;let c=i.measureText(s).width,h=r*.9;c>h?(i.save(),i.translate(r/2,l),i.scale(h/c,1),i.fillText(s,0,0),i.restore()):i.fillText(s,r/2,l)})}),av=()=>Promise.all([document.fonts.load("400 120px Newsreader"),document.fonts.load("700 40px Manrope")]).catch(()=>{});var bs=2.6,wn=1.35,lo=2.6,ke=.045,Ti=.34,gc=wn-Ti+ke,lv,Om=()=>lv||(lv=_r(1024,1024,(r,t,e)=>Um(r,t,e)));function Tf(r,t,e){return new Xt(new Ji(t,e),new gi({map:r,transparent:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2}))}function Ef(r){let t=new gi({map:Om(),roughness:.88}),e=new gi({map:_r(512,512,(h,u,f)=>Um(h,u,f,me.kraftIn)),roughness:.95}),n=(h,u,f,d,m,g,_)=>{let p=[t,t,t,t,t,t];_!==void 0&&(p[_]=e);let v=new Xt(new Nn(h,u,f),p);return v.position.set(d,m,g),v.castShadow=v.receiveShadow=!0,v},i=new Ze;i.add(n(bs,wn,ke,0,wn/2,lo/2-ke/2,5),n(bs,wn,ke,0,wn/2,-lo/2+ke/2,4),n(ke,wn,lo-2*ke,-bs/2+ke/2,wn/2,0,0),n(ke,wn,lo-2*ke,bs/2-ke/2,wn/2,0,1),n(bs,ke,lo,0,ke/2,0,2));let s=bs+.07,o=lo+.07,a=new Ze;a.position.y=gc;let l=new Xt(new Ea(s,ke*1.4,o,3,.02),t);l.position.y=Ti,l.castShadow=l.receiveShadow=!0,a.add(l),[[s,Ti,ke,0,Ti/2,o/2],[s,Ti,ke,0,Ti/2,-o/2],[ke,Ti,o,s/2,Ti/2,0],[ke,Ti,o,-s/2,Ti/2,0]].forEach(([h,u,f,d,m,g])=>a.add(n(h,u,f,d,m,g))),i.add(a);let c=av().then(()=>{let h=_r(1024,1024,(p,v,S)=>{wf(p,v/2-14,0,28,S,!0),wf(p,0,S/2-14,v,28,!1),p.save(),p.translate(v*.27,S*.27),p.rotate(-.12),p.strokeStyle="rgba(30,42,35,.82)",p.lineWidth=6,p.beginPath(),p.arc(0,0,150,0,7),p.stroke(),p.lineWidth=2,p.beginPath(),p.arc(0,0,136,0,7),p.stroke(),p.fillStyle="rgba(30,42,35,.85)",p.textAlign="center",p.font="400 64px Newsreader",p.fillText("Marlowby",0,12),p.font="700 22px Manrope",p.fillText(`BOX ${r.boxNo} \xB7 ${r.name.toUpperCase()}`,0,64),p.fillText("LOCAL GOODS",0,-56),p.restore()}),u=Tf(h,s,o);u.rotation.x=-Math.PI/2,u.position.y=Ti+ke*.72,a.add(u);let f=_r(256,128,(p,v,S)=>wf(p,v/2-14,0,28,S,!0));[[0,o/2+ke/2+.002,0],[0,-o/2-ke/2-.002,Math.PI],[s/2+ke/2+.002,0,Math.PI/2],[-s/2-ke/2-.002,0,-Math.PI/2]].forEach(([p,v,S])=>{let y=Tf(f,s,Ti);y.position.set(p,Ti/2,v),y.rotation.y=S,a.add(y)});let d=_r(1024,512,(p,v,S)=>{p.fillStyle="rgba(30,42,35,.88)",p.textAlign="center",p.font="400 150px Newsreader",p.fillText("Marlowby",v/2,S*.56),p.font="700 30px Manrope",p.fillText("LOCAL GOODS FROM A DIFFERENT CITY EVERY MONTH",v/2,S*.74)}),m=Tf(d,bs*.92,wn*.72);m.position.set(0,wn*.42,lo/2+.002),i.add(m);let g=_r(512,512,(p,v,S)=>{p.translate(v/2,S/2),p.rotate(-.16),p.strokeStyle="rgba(138,58,26,.9)",p.lineWidth=10,p.strokeRect(-200,-120,400,240),p.lineWidth=3,p.strokeRect(-184,-104,368,208),p.fillStyle="rgba(138,58,26,.9)",p.textAlign="center",p.font=`400 ${r.name.length>9?70:92}px Newsreader`,p.fillText(r.name,0,18),p.font="700 24px Manrope",p.fillText(`${r.state} \xB7 ${Tu(r).toUpperCase()}`,0,72)}),_=Tf(g,1.5,1.5);_.position.set(bs/2+.002,wn*.5,.1),_.rotation.y=Math.PI/2,i.add(_)});return{box:i,lid:a,printed:c}}var ir=r=>new gi(r),Fm=r=>new ol(r),Af=r=>r.split(",")[0],Cf=r=>r.toUpperCase(),cv={bottle(r,t){let e=new Ze,n=[[0,0],[.17,0],[.18,.03],[.18,.6],[.16,.68],[.075,.8],[.065,.98],[0,.98]].map(([o,a])=>new Vt(o,a));e.add(new Xt(new il(n,48),Fm({color:"#8E1F10",roughness:.12,clearcoat:1,clearcoatRoughness:.08})));let i=new Xt(new Li(.08,.08,.16,32),ir({color:"#1b1b1b",roughness:.5}));i.position.y=1.04,e.add(i);let s=new Xt(new Li(.184,.184,.36,48,1,!0),ir({map:mc(512,256,me.paper,[[Cf(t),"700 40px Manrope",me.forest,96],[Af(r.name),"400 50px Newsreader",me.rust,168]]),roughness:.7}));return s.position.y=.32,e.add(s),e},candle(r,t){let e=new Ze;e.add(new Xt(new Li(.33,.31,.62,48),Fm({color:"#e9e4da",roughness:.08,transmission:.85,thickness:.2,transparent:!0})));let n=new Xt(new Li(.29,.28,.5,48),ir({color:"#F1E7D2",roughness:.6}));return n.position.y=-.04,e.add(n),e.add(new Xt(new Li(.335,.325,.26,48,1,!0),ir({map:mc(512,160,me.forest,[[Af(r.name).replace(/ (Soy )?Candle$/,""),"400 56px Newsreader",me.paper,78],[Cf(t),"700 20px Manrope",me.tan,120]]),roughness:.8}))),e.children.forEach(i=>i.position.y+=.31),e},bag(r,t){let e=new Ze,n=new Xt(new Ea(.72,1.05,.34,4,.06),ir({map:Om(),roughness:.9}));n.position.y=.525,e.add(n);let i=Af(r.name).split(" "),s=new Xt(new Ji(.5,.55),ir({map:mc(256,280,me.paper,[[Cf(t),"700 20px Manrope",me.forest,70],[i.slice(0,1).join(" "),"400 40px Newsreader",me.forest,130],[i.slice(1).join(" "),"400 40px Newsreader",me.forest,172]]),roughness:.8}));return s.position.set(0,.5,.176),e.add(s),e},cards(r,t){let e=new Ze,n=_r(600,400,(s,o,a)=>{s.fillStyle=me.sand,s.fillRect(0,0,o,a),s.fillStyle=me.forest;for(let l=0;l<5;l++)s.beginPath(),s.arc(80+l*110,150,90,0,7),s.fill();s.fillStyle=me.sand,s.fillRect(0,210,o,200),s.fillStyle=me.rust,s.fillRect(270,180,60,110),s.beginPath(),s.ellipse(300,290,130,26,0,0,7),s.fill(),s.fillStyle=me.forest,s.font="400 40px Newsreader",s.textAlign="center",s.fillText(t,o/2,360),s.strokeStyle=me.forest,s.lineWidth=8,s.strokeRect(14,14,o-28,a-28)}),i=ir({color:me.paper});for(let s=0;s<3;s++){let o=new Xt(new Nn(.9,.012,.6),[i,i,ir({map:n,roughness:.85}),i,i,i]);o.position.set(s*.03,s*.014,-s*.03),o.rotation.y=s*.12,e.add(o)}return e},tin(r,t){let e=new Ze,n=new Xt(new Li(.4,.4,.2,64),ir({color:"#B87333",metalness:.85,roughness:.32}));n.position.y=.1,e.add(n);let i=Af(r.name).split(" "),s=new Xt(new nl(.34,64),ir({map:mc(256,256,me.paper,[[i.slice(0,2).join(" "),"400 38px Newsreader",me.forest,110],[i.slice(2).join(" "),"400 38px Newsreader",me.forest,150],[Cf(t),"700 14px Manrope",me.rust,192]]),roughness:.7}));return s.rotation.x=-Math.PI/2,s.position.y=.201,e.add(s),e},jar(r,t){let e=new Ze;e.add(new Xt(new Li(.22,.24,.42,48),Fm({color:"#C7621B",roughness:.1,clearcoat:1,transmission:.25,thickness:.4})));let n=new Xt(new Li(.235,.235,.09,48),ir({color:"#C9A227",metalness:.9,roughness:.3}));return n.position.y=.25,e.add(n),e.children.forEach(i=>i.position.y+=.21),e}},Rf=[[-.75,.6],[.1,.6],[.7,-.55],[-.1,-.1],[-.55,-.6],[.78,.45]],YE=[[-2.55,2.85,.6,.3],[-1.45,3.45,.2,-.2],[-.2,3.7,0,.1],[.5,2.75,1.5,0],[1.15,3.5,.2,.5],[2.2,2.95,.5,-.3]],ZE=[[-1.95,2.75,.7,.3],[-1.2,3.75,.2,-.2],[-.35,2.75,1,.1],[.3,3.85,0,0],[1.1,2.75,.8,.5],[1.75,3.7,.2,-.3]];function Pf(r,t,{phone:e=!1}={}){let n=e?ZE:YE;return r.filter(i=>cv[i.model]).slice(0,6).map((i,s)=>{let o=t(i.maker),a=cv[i.model](i,o);i.model==="cards"&&(a.position.y+=.02),a.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),a.position.set(Rf[s][0],.045,Rf[s][1]);let[l,c,h,u]=n[s];return{product:i,maker:o,obj:a,rest:[Rf[s][0],.045,Rf[s][1]],up:[l,c,h],ry:u,rx:i.model==="cards"?1.15:.08,show:{v:0}}})}var hv=new qn,If=new B,Aa=class extends dl{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new de(t,3)),this.setAttribute("uv",new de(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new rs(e,6,1);return this.setAttribute("instanceStart",new $i(n,3,0)),this.setAttribute("instanceEnd",new $i(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new rs(e,6,1);return this.setAttribute("instanceColorStart",new $i(n,3,0)),this.setAttribute("instanceColorEnd",new $i(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new rl(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),hv.setFromBufferAttribute(e),this.boundingBox.union(hv))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)If.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(If)),If.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(If));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Et.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Vt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Zn.line={uniforms:Tl.merge([Et.common,Et.fog,Et.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ws=class extends Yn{constructor(t){super({type:"LineMaterial",uniforms:Tl.clone(Zn.line.uniforms),vertexShader:Zn.line.vertexShader,fragmentShader:Zn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Bm=new Me,uv=new B,fv=new B,Tn=new Me,En=new Me,xr=new Me,zm=new B,km=new fe,An=new pl,dv=new B,Lf=new qn,Df=new ii,vr=new Me,yr,co;function pv(r,t,e){return vr.set(0,0,-t,1).applyMatrix4(r.projectionMatrix),vr.multiplyScalar(1/vr.w),vr.x=co/e.width,vr.y=co/e.height,vr.applyMatrix4(r.projectionMatrixInverse),vr.multiplyScalar(1/vr.w),Math.abs(Math.max(vr.x,vr.y))}function $E(r,t){let e=r.matrixWorld,n=r.geometry,i=n.attributes.instanceStart,s=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,l=o;a<l;a++){An.start.fromBufferAttribute(i,a),An.end.fromBufferAttribute(s,a),An.applyMatrix4(e);let c=new B,h=new B;yr.distanceSqToSegment(An.start,An.end,h,c),h.distanceTo(c)<co*.5&&t.push({point:h,pointOnLine:c,distance:yr.origin.distanceTo(h),object:r,face:null,faceIndex:a,uv:null,uv1:null})}}function JE(r,t,e){let n=t.projectionMatrix,s=r.material.resolution,o=r.matrixWorld,a=r.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),u=-t.near;yr.at(1,xr),xr.w=1,xr.applyMatrix4(t.matrixWorldInverse),xr.applyMatrix4(n),xr.multiplyScalar(1/xr.w),xr.x*=s.x/2,xr.y*=s.y/2,xr.z=0,zm.copy(xr),km.multiplyMatrices(t.matrixWorldInverse,o);for(let f=0,d=h;f<d;f++){if(Tn.fromBufferAttribute(l,f),En.fromBufferAttribute(c,f),Tn.w=1,En.w=1,Tn.applyMatrix4(km),En.applyMatrix4(km),Tn.z>u&&En.z>u)continue;if(Tn.z>u){let S=Tn.z-En.z,y=(Tn.z-u)/S;Tn.lerp(En,y)}else if(En.z>u){let S=En.z-Tn.z,y=(En.z-u)/S;En.lerp(Tn,y)}Tn.applyMatrix4(n),En.applyMatrix4(n),Tn.multiplyScalar(1/Tn.w),En.multiplyScalar(1/En.w),Tn.x*=s.x/2,Tn.y*=s.y/2,En.x*=s.x/2,En.y*=s.y/2,An.start.copy(Tn),An.start.z=0,An.end.copy(En),An.end.z=0;let g=An.closestPointToPointParameter(zm,!0);An.at(g,dv);let _=wl.lerp(Tn.z,En.z,g),p=_>=-1&&_<=1,v=zm.distanceTo(dv)<co*.5;if(p&&v){An.start.fromBufferAttribute(l,f),An.end.fromBufferAttribute(c,f),An.start.applyMatrix4(o),An.end.applyMatrix4(o);let S=new B,y=new B;yr.distanceSqToSegment(An.start,An.end,y,S),e.push({point:y,pointOnLine:S,distance:yr.origin.distanceTo(y),object:r,face:null,faceIndex:f,uv:null,uv1:null})}}}var Nf=class extends Xt{constructor(t=new Aa,e=new ws({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,i=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)uv.fromBufferAttribute(e,o),fv.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+uv.distanceTo(fv);let s=new rs(i,2,1);return t.setAttribute("instanceDistanceStart",new $i(s,1,0)),t.setAttribute("instanceDistanceEnd",new $i(s,1,1)),this}raycast(t,e){let n=this.material.worldUnits,i=t.camera;if(i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let s=t.params.Line2!==void 0&&t.params.Line2.threshold||0;yr=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;co=l.linewidth+s,a.boundingSphere===null&&a.computeBoundingSphere(),Df.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=co*.5;else{let u=Math.max(i.near,Df.distanceToPoint(yr.origin));c=pv(i,u,l.resolution)}if(Df.radius+=c,yr.intersectsSphere(Df)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Lf.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=co*.5;else{let u=Math.max(i.near,Lf.distanceToPoint(yr.origin));h=pv(i,u,l.resolution)}Lf.expandByScalar(h),yr.intersectsBox(Lf)!==!1&&(n?$E(this,e):JE(this,i,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Bm),this.material.uniforms.resolution.value.set(Bm.z,Bm.w))}};var Ca=class extends Aa{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let i=0;i<e;i+=3)n[2*i]=t[i],n[2*i+1]=t[i+1],n[2*i+2]=t[i+2],n[2*i+3]=t[i+3],n[2*i+4]=t[i+4],n[2*i+5]=t[i+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let i=0;i<e;i+=3)n[2*i]=t[i],n[2*i+1]=t[i+1],n[2*i+2]=t[i+2],n[2*i+3]=t[i+3],n[2*i+4]=t[i+4],n[2*i+5]=t[i+5];return super.setColors(n),this}setFromPoints(t){let e=t.length-1,n=new Float32Array(6*e);for(let i=0;i<e;i++)n[6*i]=t[i].x,n[6*i+1]=t[i].y,n[6*i+2]=t[i].z||0,n[6*i+3]=t[i+1].x,n[6*i+4]=t[i+1].y,n[6*i+5]=t[i+1].z||0;return super.setPositions(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var Uf=class extends Nf{constructor(t=new Ca,e=new ws({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var{clamp:ho,lerp:uo,smoothstep:_c,degToRad:Hm,radToDeg:mv}=wl,Of=80,gv=35,Ff=(r,t,e=1)=>{let n=Hm(r),i=Hm(t);return new B(Math.cos(i)*Math.cos(n),Math.sin(i),-Math.cos(i)*Math.sin(n)).multiplyScalar(e)},Gm=r=>[mv(Math.atan2(-r.z,r.x)),mv(Math.asin(r.y/r.length()))],Vm=null;function KE(){return Vm=Vm||new Promise((r,t)=>{let e=document.createElement("script");e.src="js/globe-data.js?v=1",e.onload=()=>r(window.MARLOWBY_GLOBE),e.onerror=()=>t(new Error("globe-data.js did not load")),document.head.append(e)}),Vm}async function _v(r,t){let e=await new ll().loadAsync(r);return e.wrapS=e.wrapT=Ci,e.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),e}function jE(r,t,e){let n=new Yn({uniforms:{world:{value:r},us:{value:t},patch_:{value:[(e.west+180)/360,(e.south+90)/180,(e.east-e.west)/360,(e.north-e.south)/180]}},vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vP;
      void main() { vUv = uv; vN = normalize(position); vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D world; uniform sampler2D us; uniform vec4 patch_; varying vec2 vUv; varying vec3 vN; varying vec3 vP;
      void main() {
        vec3 color = texture2D(world, vUv).rgb;
        vec2 p = (vUv - patch_.xy) / patch_.zw;
        vec3 sharp = texture2D(us, clamp(p, 0.0, 1.0)).rgb;
        vec2 edge = smoothstep(0.0, 0.08, p) * smoothstep(0.0, 0.08, 1.0 - p);
        color = mix(color, sharp, edge.x * edge.y);
        color = pow(color, vec3(0.78)) * 1.08; // lift the dark greens and browns
        float rim = 1.0 - max(dot(normalize(vN), normalize(cameraPosition - vP)), 0.0);
        color = mix(color, vec3(0.50, 0.72, 0.95), 0.7 * pow(rim, 3.5));
        gl_FragColor = vec4(color, 1.0);
      }`});return new Xt(new Vo(1,256,128),n)}function QE(){let r=new Yn({transparent:!0,depthWrite:!1,side:ln,blending:Yo,vertexShader:"varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vP;
      void main() {
        vec3 ray = normalize(vP - cameraPosition);
        float miss = length(cross(cameraPosition, ray));
        float glow = pow(clamp((1.12 - miss) / 0.12, 0.0, 1.0), 2.6);
        gl_FragColor = vec4(vec3(0.36, 0.62, 0.95) * glow * 0.85, 1.0);
      }`});return new Xt(new Vo(1.12,96,64),r)}function tA(r){let t=[];r.forEach(n=>{for(let i=0;i+3<n.length;i+=2){let[s,o,a,l]=n.slice(i,i+4),c=Math.ceil(Math.max(Math.abs(a-s),Math.abs(l-o)));for(let h=0;h<c;h++)t.push(...Ff(uo(s,a,h/c),uo(o,l,h/c),1.0006).toArray(),...Ff(uo(s,a,(h+1)/c),uo(o,l,(h+1)/c),1.0006).toArray())}});let e=new an().setAttribute("position",new de(t,3));return new Ja(e,new ko({color:16777215,transparent:!0,depthWrite:!1}))}function eA(){let r=[];for(let e=0;e<700;e++){let n=1-2*(e+.5)/700,i=e*2.39996+Math.sin(e*12.9898)*2,s=Math.sqrt(1-n*n);r.push(Math.cos(i)*s*12,n*12,Math.sin(i)*s*12)}let t=new an().setAttribute("position",new de(r,3));return new Ka(t,new Go({color:16777215,size:1.4,sizeAttenuation:!1,transparent:!0,opacity:.55}))}function nA(){let r=new Ze,t=(e,n,i,s,o)=>{let a=new Xt(new Nn(e,n,i),new Ls({color:o}));a.position.y=s,r.add(a)};return t(1,.5,.8,.25,13212255),t(1.06,.16,.86,.56,14463610),t(1.08,.67,.09,.33,11814687),t(.09,.67,.88,.33,11814687),r}async function Bf(r,t){let e=await KE(),n=document.createElement("canvas");n.setAttribute("aria-hidden","true");let i=new jo({canvas:n,antialias:!0});i.setClearColor(462091),i.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let[s,o]=await Promise.all([_v(e.world,i),_v(e.us,i)]),a=new Rr,l=new mn(gv,1,.01,30),c=tA(e.lines),h=new Ns(16777215,2.2);a.add(jE(s,o,e.bounds),QE(),c,eA(),new Ds(16777215,10129280,1.8),h,h.target);let u=t.map(F=>Ff(...F.geo)),f=u.slice(1).map((F,rt)=>({a:u[rt],b:F,angle:Math.max(u[rt].angleTo(F),1e-4)})),d=(F,rt=!0)=>{let St=ho(Math.floor(F),0,f.length-1),at=ho(F-St,0,1),{a:Ct,b:At,angle:Lt}=f[St],Yt=Ct.clone().multiplyScalar(Math.sin((1-at)*Lt)).addScaledVector(At,Math.sin(at*Lt)).normalize();return rt?Yt.multiplyScalar(1.002+Math.sin(Math.PI*at)*Lt*.2):Yt},m=[];for(let F=0;F<=f.length*Of;F++)m.push(...d(Math.min(F/Of,f.length-1e-6)).toArray());let g=F=>{let rt=new Uf(new Ca().setPositions(m),new ws({transparent:!0,depthWrite:!1,...F}));return rt.frustumCulled=!1,a.add(rt),rt};g({color:16777215,linewidth:2,opacity:.45});let _=g({color:16742973,linewidth:9,opacity:.22,blending:Yo}),p=g({color:16751196,linewidth:3.5}),v=nA();a.add(v);let S=document.createElement("div");S.className="globe__pins",S.setAttribute("aria-hidden","true"),t.forEach((F,rt)=>{let St=document.createElement("span");St.className="globe__pin"+(rt===0||rt===t.length-1?" globe__pin--end":""),St.append(Object.assign(document.createElement("b"),{textContent:F.name})),S.append(St)}),r.append(n,S);let y=[...S.children].map((F,rt)=>({el:F,width:F.firstChild.offsetWidth,point:u[rt],end:rt===0||rt===t.length-1})),b=u.reduce((F,rt)=>F.add(rt),new B).normalize(),w=Math.max(...u.map(F=>F.angleTo(b))),x=Math.tan(Hm(gv/2)),M=([F,rt])=>F>e.bounds.west&&F<e.bounds.east&&rt>e.bounds.south&&rt<e.bounds.north,C=1,A=1,L=1,D=()=>[...Gm(b),ho(w*1.3/(x*Math.min(1,L)),.5,2.6),.3],k=()=>{let[F,rt]=Gm(b);return[F-50,rt-14,1.5/(x*Math.min(1,L))-1,0]},I=(F,rt)=>{let St=new B;for(let At=-3;At<=3;At++)St.add(d(ho(F+At*.09,0,f.length-1e-6),!1));let at=Gm(St.lerp(u[u.length-1].clone().multiplyScalar(St.length()),rt)),Ct=ho(w*1.5,.42,.75);return[...at,uo(Ct,M(t[t.length-1].geo)?.3:.6,rt),.72]},G=(F,rt,St)=>F.map((at,Ct)=>Ct===2?Math.exp(uo(Math.log(at),Math.log(rt[Ct]),St)):uo(at,rt[Ct],St)),V=new B,U=new B,K=new B,H=new fe,P=null,j=null,pt={dive:1,follow:0,at:0,close:0,blend:1};function It(F){pt={dive:1,follow:0,at:0,close:0,blend:1,...F};let rt=ho(pt.at,0,f.length-1e-6);P=G(G(k(),D(),pt.dive),I(rt,pt.close),pt.follow),pt.blend<1&&j&&(P=G(j,P,pt.blend));let[St,at,Ct,At]=P;V.copy(Ff(St,at)),U.set(0,1,0).addScaledVector(V,-V.y).normalize(),l.position.copy(V).addScaledVector(V,Ct*Math.cos(At)).addScaledVector(U,-Ct*Math.sin(At)),l.up.copy(U),l.lookAt(V),l.updateMatrixWorld(),h.position.copy(l.position).addScaledVector(U,.6),c.material.opacity=.5*(1-_c(Ct,.9,2.4)),p.geometry.instanceCount=_.geometry.instanceCount=Math.round(rt*Of),p.visible=_.visible=rt*Of>=1;let Lt=d(rt),Yt=Lt.clone().normalize(),Zt=d(Math.min(rt+.02,f.length-1e-6)).sub(d(Math.max(rt-.02,0)));Zt.addScaledVector(Yt,-Zt.dot(Yt)).normalize(),H.makeBasis(Zt,Yt,K.crossVectors(Zt,Yt)),v.quaternion.setFromRotationMatrix(H),v.position.copy(Lt),v.scale.setScalar(l.position.distanceTo(Lt)*.05),i.render(a,l),Z(rt,Ct)}function Z(F,rt){S.style.opacity=1-_c(rt,2.4,3.3);let St=[];y.map((at,Ct)=>({...at,boxHere:Math.abs(Ct-F)<.12,rank:at.end?-1:Math.abs(Ct-F)})).sort((at,Ct)=>at.rank-Ct.rank).forEach(({el:at,width:Ct,point:At,boxHere:Lt})=>{at.classList.toggle("has-box",Lt);let Yt=K.copy(l.position).sub(At).dot(At)>0;K.copy(At).project(l);let Zt=(K.x*.5+.5)*C,$=(-K.y*.5+.5)*A,jt=Yt&&Zt>0&&Zt<C&&$>0&&$<A,Te=[Zt-Ct/2-12,$+4,Zt+Ct/2+12,$+38],ve=jt&&Te[0]>0&&Te[2]<C&&!St.some(Qt=>Te[0]<Qt[2]&&Te[2]>Qt[0]&&Te[1]<Qt[3]&&Te[3]>Qt[1]);ve&&St.push(Te),at.style.visibility=jt?"visible":"hidden",at.style.transform=`translate(${Zt.toFixed(1)}px, ${$.toFixed(1)}px)`,at.firstChild.style.opacity=ve?1:0})}function lt(){C=r.clientWidth,A=r.clientHeight,!(!C||!A)&&(L=C/A,i.setSize(C,A,!1),l.aspect=L,l.updateProjectionMatrix(),It(pt))}lt(),new ResizeObserver(lt).observe(r);let vt=f.reduce((F,rt)=>F+rt.angle,0);return{draw:It,trip:F=>{let St=_c(F,.14,.9)*vt,at=0;for(;at<f.length-1&&St>f[at].angle;)St-=f[at++].angle;return{dive:1,follow:_c(F,0,.2),at:at+ho(St/f[at].angle,0,1),close:_c(F,.78,1)}},hold:()=>{j=P}}}var xv="M10.7 23.7L33.3 13.5L403.5 13.5L403.5 6.8L408.8 18.6L478.1 30.4L546 55.8L572.6 76L574 114.9L619.3 109.8L655.2 94.6L673.9 81.1L719.1 81.1L739.1 52.4L768.4 45.6L779.1 84.5L736.5 104.8L731.1 121.7L739.1 136.9L713.8 143.6L685.8 155.5L685.8 170.7L672.5 185.9L660.5 211.2L659.2 218L665.9 245L652.6 255.2L632.6 268.7L616.6 280.5L595.3 299.1L587.3 322.8L598 361.7L605.9 390.4L600.6 415.7L591.3 417.4L582 393.8L570 370.1L568.7 348.1L552.7 332.9L534 339.7L519.4 327.9L499.4 327.9L478.1 331.2L480.8 348.1L470.1 349.8L452.8 343.1L422.2 339.7L408.8 346.4L384.9 366.7L375.6 385.3L376.9 403.9L351.6 395.5L335.6 366.7L320.9 338L307.6 338L297 351.5L279.7 341.4L253 304.2L230.4 304.2L230.4 312.6L191.8 312.6L142.5 292.4L111.9 292.4L93.2 267L65.3 256.9L47.9 223.1L40 202.8L24 182.5L17.3 158.9L17.3 131.8L18.6 103.1L21.3 60.8Z";var iA=.788010753606722,vv=([r,t])=>[(r- -125.5)*16.9*iA,(49.8-t)*16.9];Fi.registerPlugin(re,Nm);var xc=r=>String(r).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function rA(r){let t=r.map(u=>vv(u.geo)),e=`M${t[0][0].toFixed(1)} ${t[0][1].toFixed(1)}`;for(let u=1;u<t.length-1;u++){let f=[(t[u][0]+t[u+1][0])/2,(t[u][1]+t[u+1][1])/2];e+=` Q${t[u][0].toFixed(1)} ${t[u][1].toFixed(1)} ${f[0].toFixed(1)} ${f[1].toFixed(1)}`}let n=t[t.length-1];e+=` L${n[0].toFixed(1)} ${n[1].toFixed(1)}`;let i=t.map(u=>u[0]),s=t.map(u=>u[1]),o=Math.min(...i)-120,a=Math.max(...i)+90,l=Math.min(...s)-55,c=Math.max(...s)+65,h=u=>u===0||u===t.length-1;return`<svg viewBox="${o.toFixed(0)} ${l.toFixed(0)} ${(a-o).toFixed(0)} ${(c-l).toFixed(0)}" aria-hidden="true" focusable="false"><path class="land" d="${xv}"/><path class="road" d="${e}"/><path class="road-done" d="${e}" pathLength="1"/>`+t.map((u,f)=>`<g class="stop${h(f)?" end":""}" transform="translate(${u[0].toFixed(1)} ${u[1].toFixed(1)})"><circle r="${h(f)?4:2.6}"/><text x="7" y="${f===0?12:-6}">${xc(r[f].name)}</text></g>`).join("")+`<g class="truck"><g transform="translate(-11 -12) scale(.5)"><rect x="0" y="4" width="28" height="18" rx="2" fill="${me.paper}" stroke="${me.forest}" stroke-width="2.4"/><path d="M28 9h8l6 6v7H28z" fill="${me.rust}" stroke="${me.forest}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="9" cy="24" r="4" fill="${me.forest}"/><circle cx="34" cy="24" r="4" fill="${me.forest}"/></g></g></svg>`}function yv(r){let t=window.MARLOWBY,e=t.cities.find(F=>F.id===t.currentCity),n=F=>(t.makers.find(rt=>rt.id===F)||{name:""}).name,i=window.matchMedia("(prefers-reduced-motion: reduce)").matches||/[?&]still=1/.test(location.search),s=r.querySelector(".story__stage"),o=s.clientWidth/s.clientHeight<.8;if(o){let F=()=>s.style.setProperty("--caps-h",`${Math.max(...[...r.querySelectorAll(".story__cap")].map(rt=>rt.offsetHeight))+60}px`);F(),document.fonts.ready.then(F),window.addEventListener("resize",F)}let a=wu(r.querySelector("canvas"),s,{fov:32}),{camera:l,target:c,rig:h}=a,{box:u,lid:f,printed:d}=Ef(e);h.add(u);let m=Pf(t.products.filter(F=>F.city===e.id),n,{phone:o});m.forEach(F=>u.add(F.obj));let g=r.querySelector("[data-story-step]");g&&(g.textContent=`${Tu(e).split(" ")[0]} \xB7 Box ${e.boxNo}`);let _=r.querySelector("[data-story-items]");_&&(_.innerHTML=m.map(F=>`<li>${xc(F.product.name)}, from ${xc(F.maker)}</li>`).join(""));let p=r.querySelector("[data-story-makers]");p&&(p.textContent=`Small-batch goods from ${e.name}'s independent makers: ${[...new Set(m.map(F=>F.maker))].join(", ")}.`);let v=r.querySelector(".story__tags");m.forEach(F=>{F.tag=document.createElement("p"),F.tag.className="story__tag",F.tag.innerHTML=`<strong>${xc(F.product.name.split(",")[0])}</strong><span>${xc(F.maker)}</span>`,v.append(F.tag)});let S=t.exampleRoute.stops,y=S[S.length-1],b=r.querySelector(".story__map");b.innerHTML=rA(S);let w=b.querySelector("svg").viewBox.baseVal;b.style.setProperty("--map-r",(w.width/w.height).toFixed(3));let x=r.querySelector("[data-story-route]");x&&(x.textContent=`The box leaves ${S[0].name} on day 1 and reaches ${y.name}, ${y.state}, on day ${S.length}, by way of ${S.slice(1,-1).map(F=>F.name).join(", ")}.`);let M=b.querySelector(".truck"),C=b.querySelector(".road-done"),A=[...r.querySelectorAll(".story__cap")],L=o?{x0:0,cam:[0,4.2,9.2],target:.95,upTarget:2.25,upCam:[0,5.2,10.4],endRig:[0,1.2,-1],endScale:.001}:{x0:1.35,cam:[0,4.2,9.5],target:1.2,upTarget:2.45,upCam:[0,5.4,10.8],endRig:[3.6,.2,-1],endScale:.001};if(!o){let F=s.clientWidth,rt=s.clientHeight,St=Math.tan(a.camera.fov*Math.PI/360)*Math.hypot(...L.cam)*(F/rt),at=r.querySelector(".story__caps").getBoundingClientRect().right-s.getBoundingClientRect().left,Ct=(Math.min(at,F*.6)+F)/2;L.x0=Math.min(St-3.1,Math.max(1,(Ct/F*2-1)*St))}if(!o){let F=s.getBoundingClientRect(),rt=r.querySelector(".story__caps").getBoundingClientRect(),St=A[A.length-1];St.style.bottom=`${(F.bottom-rt.bottom)*-1+s.clientHeight/2}px`,Fi.set(St,{yPercent:50})}h.position.x=L.x0,c.y=L.target,l.position.set(...L.cam);let D=null,k=!1,I=7.2,G=r.querySelector(".story__skip");G&&G.addEventListener("click",F=>{if(!D||(F.preventDefault(),k))return;k=!0;let rt=I/U.duration(),St=D.start+(D.end-D.start)*rt;D.disable(!1),Fi.to(s,{autoAlpha:0,duration:.15,onComplete(){U.progress(rt),a.render(),Fi.to(s,{autoAlpha:1,duration:.25}),window.scrollTo({top:St,behavior:"smooth"});let at=performance.now(),Ct=()=>{if(Math.abs(window.scrollY-St)>2&&performance.now()-at<2500)return requestAnimationFrame(Ct);D.enable(!1,!1),D.update(),k=!1};requestAnimationFrame(Ct)}})});let V=[...r.querySelectorAll(".story__cap")],U=Fi.timeline({defaults:{ease:"power2.inOut"},paused:!0}),K=(F,rt)=>{U.to(V.filter((St,at)=>at!==F),{autoAlpha:0,y:-16,duration:.3},rt),U.fromTo(V[F],{autoAlpha:0,y:16},{autoAlpha:1,y:0,duration:.4},rt+.1)};Fi.set(V.slice(1),{autoAlpha:0}),U.fromTo(u.rotation,{y:-.85},{y:-.42,duration:1},0),U.fromTo(l.position,{y:L.cam[1]+.4,z:L.cam[2]+1},{y:L.cam[1],z:L.cam[2],duration:1},0),K(1,1),U.to(f.position,{y:wn+1.6,duration:.7,ease:"power3.out"},1),U.to(f.rotation,{x:-.45,z:.08,duration:.7},1.1),U.to(f.position,{y:wn+5.5,z:-5,duration:.7,ease:"power2.in"},1.6),U.to(c,{y:L.upTarget,duration:1},1.2),U.to(l.position,{y:L.upCam[1],z:L.upCam[2],duration:1},1.2),K(2,2),m.forEach((F,rt)=>{let St=2+rt*.18;U.to(F.obj.position,{x:F.up[0],y:F.up[1],z:F.up[2],duration:.9,ease:"power3.out"},St),U.to(F.obj.rotation,{x:F.rx,y:F.ry+.42,duration:.9,ease:"power3.out"},St),U.to(F.show,{v:1,duration:.3},St+.5)}),U.to({},{duration:.6}),K(3,4.4),m.forEach((F,rt)=>{let St=4.4+(5-rt)*.08;U.to(F.show,{v:0,duration:.2},St),U.to(F.obj.position,{x:F.rest[0],y:F.rest[1],z:F.rest[2],duration:.6},St),U.to(F.obj.rotation,{x:0,y:0,duration:.6},St)}),U.to(f.position,{y:gc,z:0,duration:.7,ease:"power3.inOut"},4.9),U.to(f.rotation,{x:0,z:0,duration:.6},4.9),U.to(c,{y:L.target,duration:.8},4.9),U.to(l.position,{y:L.cam[1],z:L.cam[2],duration:.8},4.9),K(4,5.6),U.to(h.position,{x:L.endRig[0],y:L.endRig[1],z:L.endRig[2],duration:.9},5.6),U.to(h.scale,{x:L.endScale,y:L.endScale,z:L.endScale,duration:.9},5.6),o||Fi.set(b,{yPercent:-50}),U.fromTo(b,{autoAlpha:0,y:30},{autoAlpha:1,y:0,duration:.6},5.8);let H={dive:0,trip:0},P=null,j=()=>{P&&U.time()>5.7&&P.draw(H.trip>0?P.trip(H.trip):{dive:H.dive})};U.to(H,{dive:1,duration:1.2,ease:"power2.inOut"},5.9),U.to(H,{trip:1,duration:2.8,ease:"none"},7.2);let pt=F=>({path:C,align:C,alignOrigin:[.5,.5],start:0,end:F});U.fromTo(M,{motionPath:pt(0)},{motionPath:pt(1),duration:2.4,ease:"power1.inOut",onUpdate(){C.style.strokeDasharray=`${this.progress()} 1`}},7.4),U.to({},{duration:.4}),U.eventCallback("onUpdate",j);let It=()=>{Bf(b,S).then(F=>{P=F,b.classList.add("globe"),b.style.setProperty("--map-r","1.1"),i?F.draw({dive:1,at:S.length-1}):j()}).catch(F=>console.warn("Marlowby globe could not start:",F))};document.readyState==="complete"?It():window.addEventListener("load",It);let Z=new B,lt=(F=0)=>{let rt=s.clientWidth,St=s.clientHeight;m.forEach((at,Ct)=>{let At=at.show.v;At>0&&F&&(at.obj.position.y+=Math.sin(F*1.4+Ct)*9e-4*At),at.obj.getWorldPosition(Z),Z.y-=.15,Z.project(l);let Lt=Math.min(rt-70,Math.max(70,(Z.x*.5+.5)*rt)),Yt=(-Z.y*.5+.5)*St;at.tag.style.transform=`translate(${Lt.toFixed(0)}px, ${Yt.toFixed(0)}px) translate(-50%, 0)`,at.tag.style.opacity=At})};if(i){r.classList.add("is-still"),U.progress(.47),d.then(()=>{a.resize(),lt(),a.render(),r.classList.add("is-live")});return}let vt={x:0,y:0},bt={x:0,y:0};window.addEventListener("pointermove",F=>{vt.x=F.clientX/innerWidth-.5,vt.y=F.clientY/innerHeight-.5},{passive:!0}),a.onFrame=F=>{bt.x+=(vt.y*.12-bt.x)*.06,bt.y+=(vt.x*.22-bt.y)*.06,h.rotation.x=bt.x,h.rotation.y=bt.y,lt(F)},D=re.create({trigger:r,start:"top top",end:"bottom bottom",scrub:.8,animation:U}),d.then(()=>{a.render(),a.start(),r.classList.add("is-live")})}var vc=r=>String(r).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Sv(r){let t=window.MARLOWBY,e=t.cities.find(x=>x.id===(r.dataset.city||t.currentCity)),n=x=>(t.makers.find(M=>M.id===x)||{name:""}).name,i=window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=r.id||"box",o=t.products.filter(x=>x.city===e.id);r.classList.add("viewer"),r.innerHTML=`<div class="viewer__stage" tabindex="0" role="img" aria-label="The ${vc(e.name)} Marlowby box. Use the left and right arrow keys to turn it."><canvas aria-hidden="true"></canvas></div><div class="viewer__controls"><button class="btn btn--dark" type="button" aria-expanded="false" aria-controls="${s}-items">Open box</button><p class="viewer__hint">Drag the box or use the arrow keys to turn it.</p></div><ul class="viewer__items" id="${s}-items" aria-label="Inside the ${vc(e.name)} box" hidden>`+o.map(x=>`<li><a href="maker.html?id=${vc(x.maker)}"><strong>${vc(x.name)}</strong><span>${vc(n(x.maker))}</span></a></li>`).join("")+"</ul>";let a=r.querySelector(".viewer__stage"),l=wu(r.querySelector("canvas"),a,{fov:30,small:!0}),{camera:c,target:h,rig:u}=l;c.position.set(0,5.6,11.5),h.y=1.6;let{box:f,lid:d,printed:m}=Ef(e);u.add(f);let g=Pf(o,n);g.forEach((x,M)=>{let C=M/g.length*Math.PI*2;x.up=[Math.cos(C)*1.7,2.6+M%2*.35,Math.sin(C)*1.2],f.add(x.obj)});let _=-.6;f.rotation.y=_;let p=i?0:.7,v=()=>Fi.to(f.rotation,{y:_,duration:p,ease:"power3.out",onUpdate:l.render});a.addEventListener("keydown",x=>{x.key!=="ArrowRight"&&x.key!=="ArrowLeft"||(x.preventDefault(),_+=x.key==="ArrowRight"?Math.PI/2:-Math.PI/2,v())});let S=null;a.addEventListener("pointerdown",x=>{S={x:x.clientX,turn:_},a.setPointerCapture(x.pointerId),a.classList.add("is-dragging")}),a.addEventListener("pointermove",x=>{S&&(_=S.turn+(x.clientX-S.x)*.012,f.rotation.y=_,l.render())});let y=()=>{S=null,a.classList.remove("is-dragging")};a.addEventListener("pointerup",y),a.addEventListener("pointercancel",y);let b=r.querySelector("button"),w=r.querySelector(".viewer__items");b.addEventListener("click",()=>{let x=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",String(x)),b.textContent=x?"Close box":"Open box",w.hidden=!x;let M=Fi.timeline({defaults:{duration:p,ease:"power3.out"},onUpdate:l.render});x?(M.to(d.position,{y:wn+2.2,z:-1.8},0).to(d.rotation,{x:-.6},0),g.forEach((C,A)=>M.to(C.obj.position,{x:C.up[0],y:C.up[1],z:C.up[2]},i?0:.15+A*.07)),M.to(h,{y:2.4},0)):(g.forEach(C=>M.to(C.obj.position,{x:C.rest[0],y:C.rest[1],z:C.rest[2]},0)),M.to(d.position,{y:gc,z:0},i?0:.35).to(d.rotation,{x:0},i?0:.35),M.to(h,{y:1.6},0)),i&&l.render()}),m.then(()=>{l.resize(),l.render()})}var Mv=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2;function bv(r){let t=r.route;if(!t)return;let e=r.querySelector(".route__map"),n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=async()=>{e.classList.add("globe");let o;try{o=await Bf(e,t.stops)}catch(u){e.classList.remove("globe"),console.warn("Marlowby globe could not start:",u);return}let a={dive:1,at:t.at};t.view={duration:9e3,still:u=>o.draw({...a,at:u}),begin:()=>{l=!1,o.hold()},play:(u,f)=>{let d=o.trip(u);return o.draw({...d,blend:Mv(Math.min(1,f/1200))}),d.at}};let l=!n;if(n)return o.draw(a);let c=0,h=u=>{if(!l)return;c=c||u;let f=Math.min(1,(u-c)/3200);o.draw({...a,dive:Mv(f)}),f<1?requestAnimationFrame(h):l=!1};requestAnimationFrame(h)},s=new IntersectionObserver(o=>{o.some(a=>a.isIntersecting)&&(s.disconnect(),i())},{threshold:.2});s.observe(e)}function wv(){let r=[...document.querySelectorAll("[data-story], [data-box3d], [data-route]")];if(r.length){if(!W0()){r.forEach(t=>t.classList.add("no-webgl"));return}r.forEach(t=>{try{t.hasAttribute("data-story")?yv(t):t.hasAttribute("data-route")?bv(t):Sv(t)}catch(e){t.classList.add("no-webgl"),console.warn("Marlowby 3D box could not start:",e)}})}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",wv):wv();})();
