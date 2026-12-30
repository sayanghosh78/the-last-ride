(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ga="174",Ol=0,_o=1,kl=2,Bc=1,zc=2,xn=3,On=0,Le=1,Re=2,yn=0,Ci=1,ls=2,vo=3,xo=4,Bl=5,Zn=100,zl=101,Vl=102,Gl=103,Hl=104,Wl=200,Xl=201,ql=202,Yl=203,Jr=204,Qr=205,Kl=206,$l=207,jl=208,Zl=209,Jl=210,Ql=211,th=212,eh=213,nh=214,ta=0,ea=1,na=2,Ii=3,ia=4,sa=5,ra=6,aa=7,Vc=0,ih=1,sh=2,Fn=0,rh=1,ah=2,oh=3,Gc=4,ch=5,lh=6,hh=7,Hc=300,Di=301,Ui=302,oa=303,ca=304,hr=306,Ni=1e3,Nn=1001,la=1002,qe=1003,uh=1004,gs=1005,cn=1006,mr=1007,Qn=1008,Tn=1009,Wc=1010,Xc=1011,hs=1012,Ha=1013,ti=1014,ln=1015,Sn=1016,Wa=1017,Xa=1018,Fi=1020,qc=35902,Yc=1021,Kc=1022,rn=1023,$c=1024,jc=1025,Ri=1026,Oi=1027,qa=1028,Ya=1029,Zc=1030,Ka=1031,$a=1033,Ks=33776,$s=33777,js=33778,Zs=33779,ha=35840,ua=35841,da=35842,fa=35843,pa=36196,ma=37492,ga=37496,_a=37808,va=37809,xa=37810,Ma=37811,ya=37812,Sa=37813,wa=37814,ba=37815,Ta=37816,Ea=37817,Aa=37818,Ca=37819,Ra=37820,Pa=37821,Js=36492,La=36494,Ia=36495,Jc=36283,Da=36284,Ua=36285,Na=36286,dh=3200,fh=3201,Qc=0,ph=1,In="",be="srgb",ki="srgb-linear",er="linear",ce="srgb",ri=7680,Mo=519,mh=512,gh=513,_h=514,tl=515,vh=516,xh=517,Mh=518,yh=519,Fa=35044,yo="300 es",Mn=2e3,nr=2001;class Gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let So=1234567;const ss=Math.PI/180,Bi=180/Math.PI;function wn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[s&255]+Ee[s>>8&255]+Ee[s>>16&255]+Ee[s>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Wt(s,t,e){return Math.max(t,Math.min(e,s))}function ja(s,t){return(s%t+t)%t}function Sh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function wh(s,t,e){return s!==t?(e-s)/(t-s):0}function rs(s,t,e){return(1-e)*s+e*t}function bh(s,t,e,n){return rs(s,t,1-Math.exp(-e*n))}function Th(s,t=1){return t-Math.abs(ja(s,t*2)-t)}function Eh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Ah(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Ch(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Rh(s,t){return s+Math.random()*(t-s)}function Ph(s){return s*(.5-Math.random())}function Lh(s){s!==void 0&&(So=s);let t=So+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ih(s){return s*ss}function Dh(s){return s*Bi}function Uh(s){return(s&s-1)===0&&s!==0}function Nh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Fh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Oh(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),m=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,c*d,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*d,o*l);break;case"ZXZ":s.set(c*d,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*m,o*l);break;case"YXY":s.set(c*m,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ae(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Lt={DEG2RAD:ss,RAD2DEG:Bi,generateUUID:wn,clamp:Wt,euclideanModulo:ja,mapLinear:Sh,inverseLerp:wh,lerp:rs,damp:bh,pingpong:Th,smoothstep:Eh,smootherstep:Ah,randInt:Ch,randFloat:Rh,randFloatSpread:Ph,seededRandom:Lh,degToRad:Ih,radToDeg:Dh,isPowerOfTwo:Uh,ceilPowerOfTwo:Nh,floorPowerOfTwo:Fh,setQuaternionFromProperEuler:Oh,normalize:ae,denormalize:sn};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,i,r,a,o,c,l){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],m=n[5],g=n[8],_=i[0],u=i[3],p=i[6],v=i[1],S=i[4],x=i[7],b=i[2],E=i[5],C=i[8];return r[0]=a*_+o*v+c*b,r[3]=a*u+o*S+c*E,r[6]=a*p+o*x+c*C,r[1]=l*_+h*v+d*b,r[4]=l*u+h*S+d*E,r[7]=l*p+h*x+d*C,r[2]=f*_+m*v+g*b,r[5]=f*u+m*S+g*E,r[8]=f*p+m*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,m=l*r-a*c,g=e*d+n*f+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=f*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(gr.makeScale(t,e)),this}rotate(t){return this.premultiply(gr.makeRotation(-t)),this}translate(t,e){return this.premultiply(gr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const gr=new Vt;function el(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function kh(){const s=ir("canvas");return s.style.display="block",s}const wo={};function Kn(s){s in wo||(wo[s]=!0,console.warn(s))}function Bh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function zh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const bo=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),To=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gh(){const s={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(i.r=bn(i.r),i.g=bn(i.g),i.b=bn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===In?er:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ki]:{primaries:t,whitePoint:n,transfer:er,toXYZ:bo,fromXYZ:To,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:bo,fromXYZ:To,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),s}const te=Gh();function bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Pi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ai;class Hh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ai===void 0&&(ai=ir("canvas")),ai.width=t.width,ai.height=t.height;const n=ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ai}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bn(e[n]/255)*255):e[n]=bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wh=0;class Za{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(_r(i[a].image)):r.push(_r(i[a]))}else r=_r(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function _r(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xh=0;class Ie extends Gi{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=Nn,i=Nn,r=cn,a=Qn,o=rn,c=Tn,l=Ie.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=wn(),this.name="",this.source=new Za(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ni:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ni:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Hc;Ie.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,i=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],m=c[5],g=c[9],_=c[2],u=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+u)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,x=(m+1)/2,b=(p+1)/2,E=(h+f)/4,C=(d+_)/4,A=(g+u)/4;return S>x&&S>b?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=E/n,r=C/n):x>b?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=A/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=C/r,i=A/r),this.set(n,i,r,e),this}let v=Math.sqrt((u-g)*(u-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(u-g)/v,this.y=(d-_)/v,this.z=(f-h)/v,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qh extends Gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ie(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Za(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends qh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nl extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yh extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class us{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const f=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==f||l!==m||h!==g){let u=1-o;const p=c*f+l*m+h*g+d*_,v=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const b=Math.sqrt(S),E=Math.atan2(b,p*v);u=Math.sin(u*E)/b,o=Math.sin(o*E)/b}const x=o*v;if(c=c*u+f*x,l=l*u+m*x,h=h*u+g*x,d=d*u+_*x,u===1-o){const b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*m-l*f,t[e+1]=c*g+h*f+l*d-o*m,t[e+2]=l*g+h*m+o*f-c*d,t[e+3]=h*g-o*d-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(r/2),f=c(n/2),m=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d-f*m*g;break;case"YXZ":this._x=f*h*d+l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d+f*m*g;break;case"ZXY":this._x=f*h*d-l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d-f*m*g;break;case"ZYX":this._x=f*h*d-l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d+f*m*g;break;case"YZX":this._x=f*h*d+l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d-f*m*g;break;case"XZY":this._x=f*h*d-l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-i)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(r+l)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-i)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=i+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vr.copy(this).projectOnVector(t),this.sub(vr)}reflect(t){return this.sub(vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vr=new L,Eo=new us;class ni{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)),_s.applyMatrix4(t.matrixWorld),this.union(_s)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xi),vs.subVectors(this.max,Xi),oi.subVectors(t.a,Xi),ci.subVectors(t.b,Xi),li.subVectors(t.c,Xi),En.subVectors(ci,oi),An.subVectors(li,ci),Gn.subVectors(oi,li);let e=[0,-En.z,En.y,0,-An.z,An.y,0,-Gn.z,Gn.y,En.z,0,-En.x,An.z,0,-An.x,Gn.z,0,-Gn.x,-En.y,En.x,0,-An.y,An.x,0,-Gn.y,Gn.x,0];return!xr(e,oi,ci,li,vs)||(e=[1,0,0,0,1,0,0,0,1],!xr(e,oi,ci,li,vs))?!1:(xs.crossVectors(En,An),e=[xs.x,xs.y,xs.z],xr(e,oi,ci,li,vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const pn=[new L,new L,new L,new L,new L,new L,new L,new L],tn=new L,_s=new ni,oi=new L,ci=new L,li=new L,En=new L,An=new L,Gn=new L,Xi=new L,vs=new L,xs=new L,Hn=new L;function xr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Hn.fromArray(s,r);const o=i.x*Math.abs(Hn.x)+i.y*Math.abs(Hn.y)+i.z*Math.abs(Hn.z),c=t.dot(Hn),l=e.dot(Hn),h=n.dot(Hn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Kh=new ni,qi=new L,Mr=new L;class ii{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qi.subVectors(t,this.center);const e=qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(qi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qi.copy(t.center).add(Mr)),this.expandByPoint(qi.copy(t.center).sub(Mr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mn=new L,yr=new L,Ms=new L,Cn=new L,Sr=new L,ys=new L,wr=new L;class Ja{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){yr.copy(t).add(e).multiplyScalar(.5),Ms.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(yr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ms),o=Cn.dot(this.direction),c=-Cn.dot(Ms),l=Cn.lengthSq(),h=Math.abs(1-a*a);let d,f,m,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){const _=1/h;d*=_,f*=_,m=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(yr).addScaledVector(Ms,f),m}intersectSphere(t,e){mn.subVectors(t.center,this.origin);const n=mn.dot(this.direction),i=mn.dot(mn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,n,i,r){Sr.subVectors(e,t),ys.subVectors(n,t),wr.crossVectors(Sr,ys);let a=this.direction.dot(wr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Cn.subVectors(this.origin,t);const c=o*this.direction.dot(ys.crossVectors(Cn,ys));if(c<0)return null;const l=o*this.direction.dot(Sr.cross(Cn));if(l<0||c+l>a)return null;const h=-o*Cn.dot(wr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,i,r,a,o,c,l,h,d,f,m,g,_,u){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,d,f,m,g,_,u)}set(t,e,n,i,r,a,o,c,l,h,d,f,m,g,_,u){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=m,p[7]=g,p[11]=_,p[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/hi.setFromMatrixColumn(t,0).length(),r=1/hi.setFromMatrixColumn(t,1).length(),a=1/hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,m=a*d,g=o*h,_=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+g*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,m=c*d,g=l*h,_=l*d;e[0]=f+_*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,m=c*d,g=l*h,_=l*d;e[0]=f-_*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,m=a*d,g=o*h,_=o*d;e[0]=c*h,e[4]=g*l-m,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,m=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-f*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*d+g,e[10]=f-_*d}else if(t.order==="XZY"){const f=a*c,m=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($h,t,jh)}lookAt(t,e,n){const i=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Rn.crossVectors(n,We),Rn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Rn.crossVectors(n,We)),Rn.normalize(),Ss.crossVectors(We,Rn),i[0]=Rn.x,i[4]=Ss.x,i[8]=We.x,i[1]=Rn.y,i[5]=Ss.y,i[9]=We.y,i[2]=Rn.z,i[6]=Ss.z,i[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],m=n[13],g=n[2],_=n[6],u=n[10],p=n[14],v=n[3],S=n[7],x=n[11],b=n[15],E=i[0],C=i[4],A=i[8],M=i[12],y=i[1],R=i[5],U=i[9],N=i[13],z=i[2],V=i[6],X=i[10],J=i[14],W=i[3],nt=i[7],it=i[11],ht=i[15];return r[0]=a*E+o*y+c*z+l*W,r[4]=a*C+o*R+c*V+l*nt,r[8]=a*A+o*U+c*X+l*it,r[12]=a*M+o*N+c*J+l*ht,r[1]=h*E+d*y+f*z+m*W,r[5]=h*C+d*R+f*V+m*nt,r[9]=h*A+d*U+f*X+m*it,r[13]=h*M+d*N+f*J+m*ht,r[2]=g*E+_*y+u*z+p*W,r[6]=g*C+_*R+u*V+p*nt,r[10]=g*A+_*U+u*X+p*it,r[14]=g*M+_*N+u*J+p*ht,r[3]=v*E+S*y+x*z+b*W,r[7]=v*C+S*R+x*V+b*nt,r[11]=v*A+S*U+x*X+b*it,r[15]=v*M+S*N+x*J+b*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],m=t[14],g=t[3],_=t[7],u=t[11],p=t[15];return g*(+r*c*d-i*l*d-r*o*f+n*l*f+i*o*m-n*c*m)+_*(+e*c*m-e*l*f+r*a*f-i*a*m+i*l*h-r*c*h)+u*(+e*l*d-e*o*m-r*a*d+n*a*m+r*o*h-n*l*h)+p*(-i*o*h-e*c*d+e*o*f+i*a*d-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],m=t[11],g=t[12],_=t[13],u=t[14],p=t[15],v=d*u*l-_*f*l+_*c*m-o*u*m-d*c*p+o*f*p,S=g*f*l-h*u*l-g*c*m+a*u*m+h*c*p-a*f*p,x=h*_*l-g*d*l+g*o*m-a*_*m-h*o*p+a*d*p,b=g*d*c-h*_*c-g*o*f+a*_*f+h*o*u-a*d*u,E=e*v+n*S+i*x+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=v*C,t[1]=(_*f*r-d*u*r-_*i*m+n*u*m+d*i*p-n*f*p)*C,t[2]=(o*u*r-_*c*r+_*i*l-n*u*l-o*i*p+n*c*p)*C,t[3]=(d*c*r-o*f*r-d*i*l+n*f*l+o*i*m-n*c*m)*C,t[4]=S*C,t[5]=(h*u*r-g*f*r+g*i*m-e*u*m-h*i*p+e*f*p)*C,t[6]=(g*c*r-a*u*r-g*i*l+e*u*l+a*i*p-e*c*p)*C,t[7]=(a*f*r-h*c*r+h*i*l-e*f*l-a*i*m+e*c*m)*C,t[8]=x*C,t[9]=(g*d*r-h*_*r-g*n*m+e*_*m+h*n*p-e*d*p)*C,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*m-e*o*m)*C,t[12]=b*C,t[13]=(h*_*i-g*d*i+g*n*f-e*_*f-h*n*u+e*d*u)*C,t[14]=(g*o*i-a*_*i-g*n*c+e*_*c+a*n*u-e*o*u)*C,t[15]=(a*d*i-h*o*i+h*n*c-e*d*c-a*n*f+e*o*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,m=r*h,g=r*d,_=a*h,u=a*d,p=o*d,v=c*l,S=c*h,x=c*d,b=n.x,E=n.y,C=n.z;return i[0]=(1-(_+p))*b,i[1]=(m+x)*b,i[2]=(g-S)*b,i[3]=0,i[4]=(m-x)*E,i[5]=(1-(f+p))*E,i[6]=(u+v)*E,i[7]=0,i[8]=(g+S)*C,i[9]=(u-v)*C,i[10]=(1-(f+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=hi.set(i[0],i[1],i[2]).length();const a=hi.set(i[4],i[5],i[6]).length(),o=hi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],en.copy(this);const l=1/r,h=1/a,d=1/o;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,e.setFromRotationMatrix(en),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Mn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let m,g;if(o===Mn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===nr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Mn){const c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(a-r),f=(e+t)*l,m=(n+i)*h;let g,_;if(o===Mn)g=(a+r)*d,_=-2*d;else if(o===nr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const hi=new L,en=new ie,$h=new L(0,0,0),jh=new L(1,1,1),Rn=new L,Ss=new L,We=new L,Ao=new ie,Co=new us;class un{constructor(t=0,e=0,n=0,i=un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],f=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ao.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ao,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Co.setFromEuler(this),this.setFromQuaternion(Co,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class il{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zh=0;const Ro=new L,ui=new us,gn=new ie,ws=new L,Yi=new L,Jh=new L,Qh=new us,Po=new L(1,0,0),Lo=new L(0,1,0),Io=new L(0,0,1),Do={type:"added"},tu={type:"removed"},di={type:"childadded",child:null},br={type:"childremoved",child:null};class Jt extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const t=new L,e=new un,n=new us,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new Vt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.multiply(ui),this}rotateOnWorldAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.premultiply(ui),this}rotateX(t){return this.rotateOnAxis(Po,t)}rotateY(t){return this.rotateOnAxis(Lo,t)}rotateZ(t){return this.rotateOnAxis(Io,t)}translateOnAxis(t,e){return Ro.copy(t).applyQuaternion(this.quaternion),this.position.add(Ro.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Po,t)}translateY(t){return this.translateOnAxis(Lo,t)}translateZ(t){return this.translateOnAxis(Io,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ws.copy(t):ws.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Yi,ws,this.up):gn.lookAt(ws,Yi,this.up),this.quaternion.setFromRotationMatrix(gn),i&&(gn.extractRotation(i.matrixWorld),ui.setFromRotationMatrix(gn),this.quaternion.premultiply(ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Do),di.child=t,this.dispatchEvent(di),di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tu),br.child=t,this.dispatchEvent(br),br.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Do),di.child=t,this.dispatchEvent(di),di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,t,Jh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,Qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Jt.DEFAULT_UP=new L(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const nn=new L,_n=new L,Tr=new L,vn=new L,fi=new L,pi=new L,Uo=new L,Er=new L,Ar=new L,Cr=new L,Rr=new le,Pr=new le,Lr=new le;class Ze{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),nn.subVectors(t,e),i.cross(nn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){nn.subVectors(i,e),_n.subVectors(n,e),Tr.subVectors(t,e);const a=nn.dot(nn),o=nn.dot(_n),c=nn.dot(Tr),l=_n.dot(_n),h=_n.dot(Tr),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,m=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vn.x),c.addScaledVector(a,vn.y),c.addScaledVector(o,vn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Rr.setScalar(0),Pr.setScalar(0),Lr.setScalar(0),Rr.fromBufferAttribute(t,e),Pr.fromBufferAttribute(t,n),Lr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Rr,r.x),a.addScaledVector(Pr,r.y),a.addScaledVector(Lr,r.z),a}static isFrontFacing(t,e,n,i){return nn.subVectors(n,e),_n.subVectors(t,e),nn.cross(_n).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),nn.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ze.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ze.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Ze.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Ze.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ze.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;fi.subVectors(i,n),pi.subVectors(r,n),Er.subVectors(t,n);const c=fi.dot(Er),l=pi.dot(Er);if(c<=0&&l<=0)return e.copy(n);Ar.subVectors(t,i);const h=fi.dot(Ar),d=pi.dot(Ar);if(h>=0&&d<=h)return e.copy(i);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(fi,a);Cr.subVectors(t,r);const m=fi.dot(Cr),g=pi.dot(Cr);if(g>=0&&m<=g)return e.copy(r);const _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(pi,o);const u=h*g-m*d;if(u<=0&&d-h>=0&&m-g>=0)return Uo.subVectors(r,i),o=(d-h)/(d-h+(m-g)),e.copy(i).addScaledVector(Uo,o);const p=1/(u+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector(fi,a).addScaledVector(pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Ir(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Et{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=ja(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ir(a,r,t+1/3),this.g=Ir(a,r,t),this.b=Ir(a,r,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=sl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}copyLinearToSRGB(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return te.fromWorkingColorSpace(Ae.copy(this),t),Math.round(Wt(Ae.r*255,0,255))*65536+Math.round(Wt(Ae.g*255,0,255))*256+Math.round(Wt(Ae.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ae.copy(this),e);const n=Ae.r,i=Ae.g,r=Ae.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=be){te.fromWorkingColorSpace(Ae.copy(this),t);const e=Ae.r,n=Ae.g,i=Ae.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(bs);const n=rs(Pn.h,bs.h,e),i=rs(Pn.s,bs.s,e),r=rs(Pn.l,bs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ae=new Et;Et.NAMES=sl;let eu=0;class kn extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=Ci,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jr,this.blendDst=Qr,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jr&&(n.blendSrc=this.blendSrc),this.blendDst!==Qr&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xe extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new L,Ts=new rt;let nu=0;class ke{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fa,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ts.fromBufferAttribute(this,e),Ts.applyMatrix3(t),this.setXY(e,Ts.x,Ts.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fa&&(t.usage=this.usage),t}}class rl extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class al extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}}let iu=0;const $e=new ie,Dr=new Jt,mi=new L,Xe=new ni,Ki=new ni,Se=new L;class de extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(el(t)?al:rl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,n){return $e.makeTranslation(t,e,n),this.applyMatrix4($e),this}scale(t,e,n){return $e.makeScale(t,e,n),this.applyMatrix4($e),this}lookAt(t){return Dr.lookAt(t),Dr.updateMatrix(),this.applyMatrix4(Dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mi).negate(),this.translate(mi.x,mi.y,mi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ki.setFromBufferAttribute(o),this.morphTargetsRelative?(Se.addVectors(Xe.min,Ki.min),Xe.expandByPoint(Se),Se.addVectors(Xe.max,Ki.max),Xe.expandByPoint(Se)):(Xe.expandByPoint(Ki.min),Xe.expandByPoint(Ki.max))}Xe.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Se.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Se));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Se.fromBufferAttribute(o,l),c&&(mi.fromBufferAttribute(t,l),Se.add(mi)),i=Math.max(i,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new L,c[A]=new L;const l=new L,h=new L,d=new L,f=new rt,m=new rt,g=new rt,_=new L,u=new L;function p(A,M,y){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,A),m.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),m.sub(f),g.sub(f);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(R),u.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(R),o[A].add(_),o[M].add(_),o[y].add(_),c[A].add(u),c[M].add(u),c[y].add(u))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,M=v.length;A<M;++A){const y=v[A],R=y.start,U=y.count;for(let N=R,z=R+U;N<z;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const S=new L,x=new L,b=new L,E=new L;function C(A){b.fromBufferAttribute(i,A),E.copy(b);const M=o[A];S.copy(M),S.sub(b.multiplyScalar(b.dot(M))).normalize(),x.crossVectors(E,M);const R=x.dot(c[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,R)}for(let A=0,M=v.length;A<M;++A){const y=v[A],R=y.start,U=y.count;for(let N=R,z=R+U;N<z;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const i=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,d=new L;if(t)for(let f=0,m=t.count;f<m;f+=3){const g=t.getX(f+0),_=t.getX(f+1),u=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,u),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,u),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(u,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h);let m=0,g=0;for(let _=0,u=c.length;_<u;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[m++]}return new ke(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new de,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const f=l[h],m=t(f,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const No=new ie,Wn=new Ja,Es=new ii,Fo=new L,As=new L,Cs=new L,Rs=new L,Ur=new L,Ps=new L,Oo=new L,Ls=new L;class I extends Jt{constructor(t=new de,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Ps.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(Ur.fromBufferAttribute(d,t),a?Ps.addScaledVector(Ur,h):Ps.addScaledVector(Ur.sub(e),h))}e.add(Ps)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(r),Wn.copy(t.ray).recast(t.near),!(Es.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(Es,Fo)===null||Wn.origin.distanceToSquared(Fo)>(t.far-t.near)**2))&&(No.copy(r).invert(),Wn.copy(t.ray).applyMatrix4(No),!(n.boundingBox!==null&&Wn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const u=f[g],p=a[u.materialIndex],v=Math.max(u.start,m.start),S=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));for(let x=v,b=S;x<b;x+=3){const E=o.getX(x),C=o.getX(x+1),A=o.getX(x+2);i=Is(this,p,t,n,l,h,d,E,C,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=u.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let u=g,p=_;u<p;u+=3){const v=o.getX(u),S=o.getX(u+1),x=o.getX(u+2);i=Is(this,a,t,n,l,h,d,v,S,x),i&&(i.faceIndex=Math.floor(u/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const u=f[g],p=a[u.materialIndex],v=Math.max(u.start,m.start),S=Math.min(c.count,Math.min(u.start+u.count,m.start+m.count));for(let x=v,b=S;x<b;x+=3){const E=x,C=x+1,A=x+2;i=Is(this,p,t,n,l,h,d,E,C,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=u.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let u=g,p=_;u<p;u+=3){const v=u,S=u+1,x=u+2;i=Is(this,a,t,n,l,h,d,v,S,x),i&&(i.faceIndex=Math.floor(u/3),e.push(i))}}}}function su(s,t,e,n,i,r,a,o){let c;if(t.side===Le?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===On,o),c===null)return null;Ls.copy(o),Ls.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ls);return l<e.near||l>e.far?null:{distance:l,point:Ls.clone(),object:s}}function Is(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,As),s.getVertexPosition(c,Cs),s.getVertexPosition(l,Rs);const h=su(s,t,e,n,As,Cs,Rs,Oo);if(h){const d=new L;Ze.getBarycoord(Oo,As,Cs,Rs,d),i&&(h.uv=Ze.getInterpolatedAttribute(i,o,c,l,d,new rt)),r&&(h.uv1=Ze.getInterpolatedAttribute(r,o,c,l,d,new rt)),a&&(h.normal=Ze.getInterpolatedAttribute(a,o,c,l,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new L,materialIndex:0};Ze.getNormal(As,Cs,Rs,f.normal),h.face=f,h.barycoord=d}return h}class lt extends de{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let f=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function g(_,u,p,v,S,x,b,E,C,A,M){const y=x/C,R=b/A,U=x/2,N=b/2,z=E/2,V=C+1,X=A+1;let J=0,W=0;const nt=new L;for(let it=0;it<X;it++){const ht=it*R-N;for(let Dt=0;Dt<V;Dt++){const qt=Dt*y-U;nt[_]=qt*v,nt[u]=ht*S,nt[p]=z,l.push(nt.x,nt.y,nt.z),nt[_]=0,nt[u]=0,nt[p]=E>0?1:-1,h.push(nt.x,nt.y,nt.z),d.push(Dt/C),d.push(1-it/A),J+=1}}for(let it=0;it<A;it++)for(let ht=0;ht<C;ht++){const Dt=f+ht+V*it,qt=f+ht+V*(it+1),j=f+(ht+1)+V*(it+1),Y=f+(ht+1)+V*it;c.push(Dt,qt,Y),c.push(qt,j,Y),W+=6}o.addGroup(m,W,M),m+=W,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Fe(s){const t={};for(let e=0;e<s.length;e++){const n=zi(s[e]);for(const i in n)t[i]=n[i]}return t}function ru(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ol(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const sr={clone:zi,merge:Fe};var au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oe extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=au,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=ru(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class cl extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ln=new L,ko=new rt,Bo=new rt;class ze extends cl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bi*2*Math.atan(Math.tan(ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,ko,Bo),e.subVectors(Bo,ko)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ss*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gi=-90,_i=1;class cu extends Jt{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ze(gi,_i,t,e);i.layers=this.layers,this.add(i);const r=new ze(gi,_i,t,e);r.layers=this.layers,this.add(r);const a=new ze(gi,_i,t,e);a.layers=this.layers,this.add(a);const o=new ze(gi,_i,t,e);o.layers=this.layers,this.add(o);const c=new ze(gi,_i,t,e);c.layers=this.layers,this.add(c);const l=new ze(gi,_i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ll extends Ie{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Di,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lu extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ll(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new lt(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:yn});r.uniforms.tEquirect.value=e;const a=new I(i,r),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=cn),new cu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class Tt extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hu={type:"move"};class Nr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const u=e.getJointPose(_,n),p=this._getHandJoint(l,_);u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=u.radius),p.visible=u!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hu)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Qa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new Qa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hl extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class uu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fa,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ne=new L;class rr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new rr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class as extends kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let vi;const $i=new L,xi=new L,Mi=new L,yi=new rt,ji=new rt,ul=new ie,Ds=new L,Zi=new L,Us=new L,zo=new rt,Fr=new rt,Vo=new rt;class dl extends Jt{constructor(t=new as){if(super(),this.isSprite=!0,this.type="Sprite",vi===void 0){vi=new de;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new uu(e,5);vi.setIndex([0,1,2,0,2,3]),vi.setAttribute("position",new rr(n,3,0,!1)),vi.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=vi,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xi.setFromMatrixScale(this.matrixWorld),ul.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xi.multiplyScalar(-Mi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Ns(Ds.set(-.5,-.5,0),Mi,a,xi,i,r),Ns(Zi.set(.5,-.5,0),Mi,a,xi,i,r),Ns(Us.set(.5,.5,0),Mi,a,xi,i,r),zo.set(0,0),Fr.set(1,0),Vo.set(1,1);let o=t.ray.intersectTriangle(Ds,Zi,Us,!1,$i);if(o===null&&(Ns(Zi.set(-.5,.5,0),Mi,a,xi,i,r),Fr.set(0,1),o=t.ray.intersectTriangle(Ds,Us,Zi,!1,$i),o===null))return;const c=t.ray.origin.distanceTo($i);c<t.near||c>t.far||e.push({distance:c,point:$i.clone(),uv:Ze.getInterpolation($i,Ds,Zi,Us,zo,Fr,Vo,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ns(s,t,e,n,i,r){yi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ji.x=r*yi.x-i*yi.y,ji.y=i*yi.x+r*yi.y):ji.copy(yi),s.copy(t),s.x+=ji.x,s.y+=ji.y,s.applyMatrix4(ul)}class du extends Ie{constructor(t=null,e=1,n=1,i,r,a,o,c,l=qe,h=qe,d,f){super(null,a,o,c,l,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Go extends ke{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Si=new ie,Ho=new ie,Fs=[],Wo=new ni,fu=new ie,Ji=new I,Qi=new ii;class Dn extends I{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Go(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Si),Wo.copy(t.boundingBox).applyMatrix4(Si),this.boundingBox.union(Wo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Si),Qi.copy(t.boundingSphere).applyMatrix4(Si),this.boundingSphere.union(Qi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ji.geometry=this.geometry,Ji.material=this.material,Ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qi.copy(this.boundingSphere),Qi.applyMatrix4(n),t.ray.intersectsSphere(Qi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Si),Ho.multiplyMatrices(n,Si),Ji.matrixWorld=Ho,Ji.raycast(t,Fs);for(let a=0,o=Fs.length;a<o;a++){const c=Fs[a];c.instanceId=r,c.object=this,e.push(c)}Fs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new du(new Float32Array(i*this.count),i,this.count,qa,ln));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Or=new L,pu=new L,mu=new Vt;class $n{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Or.subVectors(n,e).cross(pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Or),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||mu.getNormalMatrix(t),i=this.coplanarPoint(Or).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xn=new ii,Os=new L;class to{constructor(t=new $n,e=new $n,n=new $n,i=new $n,r=new $n,a=new $n){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],d=i[6],f=i[7],m=i[8],g=i[9],_=i[10],u=i[11],p=i[12],v=i[13],S=i[14],x=i[15];if(n[0].setComponents(c-r,f-l,u-m,x-p).normalize(),n[1].setComponents(c+r,f+l,u+m,x+p).normalize(),n[2].setComponents(c+a,f+h,u+g,x+v).normalize(),n[3].setComponents(c-a,f-h,u-g,x-v).normalize(),n[4].setComponents(c-o,f-d,u-_,x-S).normalize(),e===Mn)n[5].setComponents(c+o,f+d,u+_,x+S).normalize();else if(e===nr)n[5].setComponents(o,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(t){return Xn.center.set(0,0,0),Xn.radius=.7071067811865476,Xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Os.x=i.normal.x>0?t.max.x:t.min.x,Os.y=i.normal.y>0?t.max.y:t.min.y,Os.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Os)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fl extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ar=new L,or=new L,Xo=new ie,ts=new Ja,ks=new ii,kr=new L,qo=new L;class gu extends Jt{constructor(t=new de,e=new fl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ar.fromBufferAttribute(e,i-1),or.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ar.distanceTo(or);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(i),ks.radius+=r,t.ray.intersectsSphere(ks)===!1)return;Xo.copy(i).invert(),ts.copy(t.ray).applyMatrix4(Xo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=m,u=g-1;_<u;_+=l){const p=h.getX(_),v=h.getX(_+1),S=Bs(this,t,ts,c,p,v,_);S&&e.push(S)}if(this.isLineLoop){const _=h.getX(g-1),u=h.getX(m),p=Bs(this,t,ts,c,_,u,g-1);p&&e.push(p)}}else{const m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=m,u=g-1;_<u;_+=l){const p=Bs(this,t,ts,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Bs(this,t,ts,c,g-1,m,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Bs(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(ar.fromBufferAttribute(o,i),or.fromBufferAttribute(o,r),e.distanceSqToSegment(ar,or,kr,qo)>n)return;kr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(kr);if(!(l<t.near||l>t.far))return{distance:l,point:qo.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Yo=new L,Ko=new L;class _u extends gu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Yo.fromBufferAttribute(e,i),Ko.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yo.distanceTo(Ko);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Oa extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $o=new ie,ka=new Ja,zs=new ii,Vs=new L;class jo extends Jt{constructor(t=new de,e=new Oa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(i),zs.radius+=r,t.ray.intersectsSphere(zs)===!1)return;$o.copy(i).invert(),ka.copy(t.ray).applyMatrix4($o);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=f,_=m;g<_;g++){const u=l.getX(g);Vs.fromBufferAttribute(d,u),Zo(Vs,u,c,i,t,e,this)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,_=m;g<_;g++)Vs.fromBufferAttribute(d,g),Zo(Vs,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Zo(s,t,e,n,i,r,a){const o=ka.distanceSqToPoint(s);if(o<e){const c=new L;ka.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Li extends Ie{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pl extends Ie{constructor(t,e,n,i,r,a,o,c,l,h=Ri){if(h!==Ri&&h!==Oi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ri&&(n=ti),n===void 0&&h===Oi&&(n=Fi),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=c!==void 0?c:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Za(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class dn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,m=(a-h)/f;return(i+m)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new rt:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,i=[],r=[],a=[],o=new L,c=new ie;for(let m=0;m<=t;m++){const g=m/t;i[m]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Wt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,g))}a[m].crossVectors(i[m],r[m])}if(e===!0){let m=Math.acos(Wt(r[0].dot(r[t]),-1,1));m/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],m*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class eo extends dn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new rt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*h-m*d+this.aX,l=f*d+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vu extends eo{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function no(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,m*=h,i(a,o,f,m)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Gs=new L,Br=new no,zr=new no,Vr=new no;class ml extends dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Gs.subVectors(i[0],i[1]).add(i[0]),l=Gs);const d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Gs.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Gs),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(f),m),u=Math.pow(f.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),u<1e-4&&(u=_),Br.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,_,u),zr.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,_,u),Vr.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,_,u)}else this.curveType==="catmullrom"&&(Br.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),zr.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Vr.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(Br.calc(c),zr.calc(c),Vr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Jo(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function xu(s,t){const e=1-s;return e*e*t}function Mu(s,t){return 2*(1-s)*s*t}function yu(s,t){return s*s*t}function os(s,t,e,n){return xu(s,t)+Mu(s,e)+yu(s,n)}function Su(s,t){const e=1-s;return e*e*e*t}function wu(s,t){const e=1-s;return 3*e*e*s*t}function bu(s,t){return 3*(1-s)*s*s*t}function Tu(s,t){return s*s*s*t}function cs(s,t,e,n,i){return Su(s,t)+wu(s,e)+bu(s,n)+Tu(s,i)}class gl extends dn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cs(t,i.x,r.x,a.x,o.x),cs(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eu extends dn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cs(t,i.x,r.x,a.x,o.x),cs(t,i.y,r.y,a.y,o.y),cs(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _l extends dn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Au extends dn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vl extends dn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(os(t,i.x,r.x,a.x),os(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cu extends dn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(os(t,i.x,r.x,a.x),os(t,i.y,r.y,a.y),os(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xl extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Jo(o,c.x,l.x,h.x,d.x),Jo(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new rt().fromArray(i))}return this}}var Qo=Object.freeze({__proto__:null,ArcCurve:vu,CatmullRomCurve3:ml,CubicBezierCurve:gl,CubicBezierCurve3:Eu,EllipseCurve:eo,LineCurve:_l,LineCurve3:Au,QuadraticBezierCurve:vl,QuadraticBezierCurve3:Cu,SplineCurve:xl});class Ru extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Qo[i.type]().fromJSON(i))}return this}}class Pu extends Ru{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new _l(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new vl(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new gl(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new xl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const l=new eo(t,e,n,i,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ur extends de{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Wt(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,d=new L,f=new rt,m=new L,g=new L,_=new L;let u=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:u=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,m.x=p*1,m.y=-u,m.z=p*0,_.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:u=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,m.x=p*1,m.y=-u,m.z=p*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),c.push(m.x,m.y,m.z),_.copy(g)}for(let v=0;v<=e;v++){const S=n+v*h*i,x=Math.sin(S),b=Math.cos(S);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*x,d.y=t[E].y,d.z=t[E].x*b,a.push(d.x,d.y,d.z),f.x=v/e,f.y=E/(t.length-1),o.push(f.x,f.y);const C=c[3*E+0]*x,A=c[3*E+1],M=c[3*E+0]*b;l.push(C,A,M)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){const x=S+v*t.length,b=x,E=x+t.length,C=x+t.length+1,A=x+1;r.push(b,E,A),r.push(C,A,E)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ur(t.points,t.segments,t.phiStart,t.phiLength)}}class Pe extends ur{constructor(t=1,e=1,n=4,i=8){const r=new Pu;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Pe(t.radius,t.length,t.capSegments,t.radialSegments)}}class hn extends de{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new L,h=new rt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const m=n+d/e*i;l.x=t*Math.cos(m),l.y=t*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Mt extends de{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],f=[],m=[];let g=0;const _=[],u=n/2;let p=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(m,2));function v(){const x=new L,b=new L;let E=0;const C=(e-t)/n;for(let A=0;A<=r;A++){const M=[],y=A/r,R=y*(e-t)+t;for(let U=0;U<=i;U++){const N=U/i,z=N*c+o,V=Math.sin(z),X=Math.cos(z);b.x=R*V,b.y=-y*n+u,b.z=R*X,d.push(b.x,b.y,b.z),x.set(V,C,X).normalize(),f.push(x.x,x.y,x.z),m.push(N,1-y),M.push(g++)}_.push(M)}for(let A=0;A<i;A++)for(let M=0;M<r;M++){const y=_[M][A],R=_[M+1][A],U=_[M+1][A+1],N=_[M][A+1];(t>0||M!==0)&&(h.push(y,R,N),E+=3),(e>0||M!==r-1)&&(h.push(R,U,N),E+=3)}l.addGroup(p,E,0),p+=E}function S(x){const b=g,E=new rt,C=new L;let A=0;const M=x===!0?t:e,y=x===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,u*y,0),f.push(0,y,0),m.push(.5,.5),g++;const R=g;for(let U=0;U<=i;U++){const z=U/i*c+o,V=Math.cos(z),X=Math.sin(z);C.x=M*X,C.y=u*y,C.z=M*V,d.push(C.x,C.y,C.z),f.push(0,y,0),E.x=V*.5+.5,E.y=X*.5*y+.5,m.push(E.x,E.y),g++}for(let U=0;U<i;U++){const N=b+U,z=R+U;x===!0?h.push(z,z+1,N):h.push(z+1,z,N),A+=3}l.addGroup(p,A,x===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ve extends Mt{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ve(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class io extends de{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new L,x=new L,b=new L;for(let E=0;E<e.length;E+=3)m(e[E+0],S),m(e[E+1],x),m(e[E+2],b),c(S,x,b,v)}function c(v,S,x,b){const E=b+1,C=[];for(let A=0;A<=E;A++){C[A]=[];const M=v.clone().lerp(x,A/E),y=S.clone().lerp(x,A/E),R=E-A;for(let U=0;U<=R;U++)U===0&&A===E?C[A][U]=M:C[A][U]=M.clone().lerp(y,U/R)}for(let A=0;A<E;A++)for(let M=0;M<2*(E-A)-1;M++){const y=Math.floor(M/2);M%2===0?(f(C[A][y+1]),f(C[A+1][y]),f(C[A][y])):(f(C[A][y+1]),f(C[A+1][y+1]),f(C[A+1][y]))}}function l(v){const S=new L;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(v),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){const v=new L;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];const x=u(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;a.push(x,1-b)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){const S=a[v+0],x=a[v+2],b=a[v+4],E=Math.max(S,x,b),C=Math.min(S,x,b);E>.9&&C<.1&&(S<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function m(v,S){const x=v*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){const v=new L,S=new L,x=new L,b=new L,E=new rt,C=new rt,A=new rt;for(let M=0,y=0;M<r.length;M+=9,y+=6){v.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),E.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),A.set(a[y+4],a[y+5]),b.copy(v).add(S).add(x).divideScalar(3);const R=u(b);_(E,y+0,v,R),_(C,y+2,S,R),_(A,y+4,x,R)}}function _(v,S,x,b){b<0&&v.x===1&&(a[S]=v.x-1),x.x===0&&x.z===0&&(a[S]=b/2/Math.PI+.5)}function u(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new io(t.vertices,t.indices,t.radius,t.details)}}class so extends io{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new so(t.radius,t.detail)}}class Bn extends de{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=t/o,f=e/c,m=[],g=[],_=[],u=[];for(let p=0;p<h;p++){const v=p*f-a;for(let S=0;S<l;S++){const x=S*d-r;g.push(x,-v,0),_.push(0,0,1),u.push(S/o),u.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const S=v+l*p,x=v+l*(p+1),b=v+1+l*(p+1),E=v+1+l*p;m.push(S,x,E),m.push(x,b,E)}this.setIndex(m),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.width,t.height,t.widthSegments,t.heightSegments)}}class fe extends de{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new L,f=new L,m=[],g=[],_=[],u=[];for(let p=0;p<=n;p++){const v=[],S=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const E=b/e;d.x=-t*Math.cos(i+E*r)*Math.sin(a+S*o),d.y=t*Math.cos(a+S*o),d.z=t*Math.sin(i+E*r)*Math.sin(a+S*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),u.push(E+x,1-S),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const S=h[p][v+1],x=h[p][v],b=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&m.push(S,x,E),(p!==n-1||c<Math.PI)&&m.push(x,b,E)}this.setIndex(m),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ge extends de{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new L,d=new L,f=new L;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){const _=g/i*r,u=m/n*Math.PI*2;d.x=(t+e*Math.cos(u))*Math.cos(_),d.y=(t+e*Math.cos(u))*Math.sin(_),d.z=e*Math.sin(u),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){const _=(i+1)*m+g-1,u=(i+1)*(m-1)+g-1,p=(i+1)*(m-1)+g,v=(i+1)*m+g;a.push(_,u,v),a.push(u,p,v)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class q extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ei extends q{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Lu extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Iu extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ds extends Jt{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Du extends ds{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Gr=new ie,tc=new L,ec=new L;class ro{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(tc),ec.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ec),e.updateMatrixWorld(),Gr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Uu extends ro{constructor(){super(new ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Bi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ml extends ds{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Uu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const nc=new ie,es=new L,Hr=new L;class Nu extends ro{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),es.setFromMatrixPosition(t.matrixWorld),n.position.copy(es),Hr.copy(n.position),Hr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Hr),n.updateMatrixWorld(),i.makeTranslation(-es.x,-es.y,-es.z),nc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc)}}class cr extends ds{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ao extends cl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Fu extends ro{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ic extends ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Fu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ou extends ds{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class ku extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Bu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=sc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=sc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function sc(){return performance.now()}function rc(s,t,e,n){const i=zu(n);switch(e){case Yc:return s*t;case $c:return s*t;case jc:return s*t*2;case qa:return s*t/i.components*i.byteLength;case Ya:return s*t/i.components*i.byteLength;case Zc:return s*t*2/i.components*i.byteLength;case Ka:return s*t*2/i.components*i.byteLength;case Kc:return s*t*3/i.components*i.byteLength;case rn:return s*t*4/i.components*i.byteLength;case $a:return s*t*4/i.components*i.byteLength;case Ks:case $s:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case js:case Zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ua:case fa:return Math.max(s,16)*Math.max(t,8)/4;case ha:case da:return Math.max(s,8)*Math.max(t,8)/2;case pa:case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Js:case La:case Ia:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Jc:case Da:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ua:case Na:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zu(s){switch(s){case Tn:case Wc:return{byteLength:1,components:1};case hs:case Xc:case Sn:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case ti:case Ha:case ln:return{byteLength:4,components:1};case qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yl(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Vu(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){const g=d[f],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){const _=d[m];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hu=`#ifdef USE_ALPHAHASH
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
#endif`,Wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ku=`#ifdef USE_AOMAP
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
#endif`,$u=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ju=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ju=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ed=`#ifdef USE_IRIDESCENCE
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
#endif`,nd=`#ifdef USE_BUMPMAP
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
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ud=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,dd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,fd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Md=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ad=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rd=`#ifdef USE_GRADIENTMAP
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
}`,Pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dd=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Ud=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Nd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Od=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,zd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zd=`#if defined( USE_POINTS_UV )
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
#endif`,Jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ef=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`#ifdef USE_MORPHTARGETS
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,of=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_f=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yf=`#ifdef DITHERING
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
#endif`,wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ef=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Af=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rf=`#ifdef USE_SKINNING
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
#endif`,Pf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lf=`#ifdef USE_SKINNING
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
#endif`,If=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ff=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Of=`#ifdef USE_TRANSMISSION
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hf=`uniform sampler2D t2D;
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kf=`#include <common>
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
}`,$f=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jf=`#define DISTANCE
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
}`,Zf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`uniform float scale;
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
}`,ep=`uniform vec3 diffuse;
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
}`,np=`#include <common>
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
}`,ip=`uniform vec3 diffuse;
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
}`,sp=`#define LAMBERT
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
}`,rp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ap=`#define MATCAP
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
}`,op=`#define MATCAP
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
}`,cp=`#define NORMAL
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
}`,lp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hp=`#define PHONG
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
}`,up=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dp=`#define STANDARD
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
}`,fp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,pp=`#define TOON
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
}`,mp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,gp=`uniform float size;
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
}`,_p=`uniform vec3 diffuse;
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
}`,vp=`#include <common>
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
}`,xp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Mp=`uniform float rotation;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Gu,alphahash_pars_fragment:Hu,alphamap_fragment:Wu,alphamap_pars_fragment:Xu,alphatest_fragment:qu,alphatest_pars_fragment:Yu,aomap_fragment:Ku,aomap_pars_fragment:$u,batching_pars_vertex:ju,batching_vertex:Zu,begin_vertex:Ju,beginnormal_vertex:Qu,bsdfs:td,iridescence_fragment:ed,bumpmap_pars_fragment:nd,clipping_planes_fragment:id,clipping_planes_pars_fragment:sd,clipping_planes_pars_vertex:rd,clipping_planes_vertex:ad,color_fragment:od,color_pars_fragment:cd,color_pars_vertex:ld,color_vertex:hd,common:ud,cube_uv_reflection_fragment:dd,defaultnormal_vertex:fd,displacementmap_pars_vertex:pd,displacementmap_vertex:md,emissivemap_fragment:gd,emissivemap_pars_fragment:_d,colorspace_fragment:vd,colorspace_pars_fragment:xd,envmap_fragment:Md,envmap_common_pars_fragment:yd,envmap_pars_fragment:Sd,envmap_pars_vertex:wd,envmap_physical_pars_fragment:Ud,envmap_vertex:bd,fog_vertex:Td,fog_pars_vertex:Ed,fog_fragment:Ad,fog_pars_fragment:Cd,gradientmap_pars_fragment:Rd,lightmap_pars_fragment:Pd,lights_lambert_fragment:Ld,lights_lambert_pars_fragment:Id,lights_pars_begin:Dd,lights_toon_fragment:Nd,lights_toon_pars_fragment:Fd,lights_phong_fragment:Od,lights_phong_pars_fragment:kd,lights_physical_fragment:Bd,lights_physical_pars_fragment:zd,lights_fragment_begin:Vd,lights_fragment_maps:Gd,lights_fragment_end:Hd,logdepthbuf_fragment:Wd,logdepthbuf_pars_fragment:Xd,logdepthbuf_pars_vertex:qd,logdepthbuf_vertex:Yd,map_fragment:Kd,map_pars_fragment:$d,map_particle_fragment:jd,map_particle_pars_fragment:Zd,metalnessmap_fragment:Jd,metalnessmap_pars_fragment:Qd,morphinstance_vertex:tf,morphcolor_vertex:ef,morphnormal_vertex:nf,morphtarget_pars_vertex:sf,morphtarget_vertex:rf,normal_fragment_begin:af,normal_fragment_maps:of,normal_pars_fragment:cf,normal_pars_vertex:lf,normal_vertex:hf,normalmap_pars_fragment:uf,clearcoat_normal_fragment_begin:df,clearcoat_normal_fragment_maps:ff,clearcoat_pars_fragment:pf,iridescence_pars_fragment:mf,opaque_fragment:gf,packing:_f,premultiplied_alpha_fragment:vf,project_vertex:xf,dithering_fragment:Mf,dithering_pars_fragment:yf,roughnessmap_fragment:Sf,roughnessmap_pars_fragment:wf,shadowmap_pars_fragment:bf,shadowmap_pars_vertex:Tf,shadowmap_vertex:Ef,shadowmask_pars_fragment:Af,skinbase_vertex:Cf,skinning_pars_vertex:Rf,skinning_vertex:Pf,skinnormal_vertex:Lf,specularmap_fragment:If,specularmap_pars_fragment:Df,tonemapping_fragment:Uf,tonemapping_pars_fragment:Nf,transmission_fragment:Ff,transmission_pars_fragment:Of,uv_pars_fragment:kf,uv_pars_vertex:Bf,uv_vertex:zf,worldpos_vertex:Vf,background_vert:Gf,background_frag:Hf,backgroundCube_vert:Wf,backgroundCube_frag:Xf,cube_vert:qf,cube_frag:Yf,depth_vert:Kf,depth_frag:$f,distanceRGBA_vert:jf,distanceRGBA_frag:Zf,equirect_vert:Jf,equirect_frag:Qf,linedashed_vert:tp,linedashed_frag:ep,meshbasic_vert:np,meshbasic_frag:ip,meshlambert_vert:sp,meshlambert_frag:rp,meshmatcap_vert:ap,meshmatcap_frag:op,meshnormal_vert:cp,meshnormal_frag:lp,meshphong_vert:hp,meshphong_frag:up,meshphysical_vert:dp,meshphysical_frag:fp,meshtoon_vert:pp,meshtoon_frag:mp,points_vert:gp,points_frag:_p,shadow_vert:vp,shadow_frag:xp,sprite_vert:Mp,sprite_frag:yp},ut={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},on={basic:{uniforms:Fe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Fe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Fe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Fe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Fe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Fe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Fe([ut.points,ut.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Fe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Fe([ut.common,ut.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Fe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Fe([ut.sprite,ut.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Fe([ut.common,ut.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Fe([ut.lights,ut.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};on.physical={uniforms:Fe([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Hs={r:0,b:0,g:0},qn=new un,Sp=new ie;function wp(s,t,e,n,i,r,a){const o=new Et(0);let c=r===!0?0:1,l,h,d=null,f=0,m=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function _(S){let x=!1;const b=g(S);b===null?p(o,c):b&&b.isColor&&(p(b,1),x=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function u(S,x){const b=g(x);b&&(b.isCubeTexture||b.mapping===hr)?(h===void 0&&(h=new I(new lt(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:zi(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),qn.copy(x.backgroundRotation),qn.x*=-1,qn.y*=-1,qn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(qn)),h.material.toneMapped=te.getTransfer(b.colorSpace)!==ce,(d!==b||f!==b.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,d=b,f=b.version,m=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new I(new Bn(2,2),new Oe({name:"BackgroundMaterial",uniforms:zi(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=te.getTransfer(b.colorSpace)!==ce,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,d=b,f=b.version,m=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,x){S.getRGB(Hs,ol(s)),n.buffers.color.setClear(Hs.r,Hs.g,Hs.b,x,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:_,addToRenderList:u,dispose:v}}function bp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(y,R,U,N,z){let V=!1;const X=d(N,U,R);r!==X&&(r=X,l(r.object)),V=m(y,N,U,z),V&&g(y,N,U,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(y,R,U,N),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function d(y,R,U){const N=U.wireframe===!0;let z=n[y.id];z===void 0&&(z={},n[y.id]=z);let V=z[R.id];V===void 0&&(V={},z[R.id]=V);let X=V[N];return X===void 0&&(X=f(c()),V[N]=X),X}function f(y){const R=[],U=[],N=[];for(let z=0;z<e;z++)R[z]=0,U[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:N,object:y,attributes:{},index:null}}function m(y,R,U,N){const z=r.attributes,V=R.attributes;let X=0;const J=U.getAttributes();for(const W in J)if(J[W].location>=0){const it=z[W];let ht=V[W];if(ht===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),it===void 0||it.attribute!==ht||ht&&it.data!==ht.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function g(y,R,U,N){const z={},V=R.attributes;let X=0;const J=U.getAttributes();for(const W in J)if(J[W].location>=0){let it=V[W];it===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(it=y.instanceColor));const ht={};ht.attribute=it,it&&it.data&&(ht.data=it.data),z[W]=ht,X++}r.attributes=z,r.attributesNum=X,r.index=N}function _(){const y=r.newAttributes;for(let R=0,U=y.length;R<U;R++)y[R]=0}function u(y){p(y,0)}function p(y,R){const U=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;U[y]=1,N[y]===0&&(s.enableVertexAttribArray(y),N[y]=1),z[y]!==R&&(s.vertexAttribDivisor(y,R),z[y]=R)}function v(){const y=r.newAttributes,R=r.enabledAttributes;for(let U=0,N=R.length;U<N;U++)R[U]!==y[U]&&(s.disableVertexAttribArray(U),R[U]=0)}function S(y,R,U,N,z,V,X){X===!0?s.vertexAttribIPointer(y,R,U,z,V):s.vertexAttribPointer(y,R,U,N,z,V)}function x(y,R,U,N){_();const z=N.attributes,V=U.getAttributes(),X=R.defaultAttributeValues;for(const J in V){const W=V[J];if(W.location>=0){let nt=z[J];if(nt===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){const it=nt.normalized,ht=nt.itemSize,Dt=t.get(nt);if(Dt===void 0)continue;const qt=Dt.buffer,j=Dt.type,Y=Dt.bytesPerElement,ct=j===s.INT||j===s.UNSIGNED_INT||nt.gpuType===Ha;if(nt.isInterleavedBufferAttribute){const at=nt.data,bt=at.stride,Nt=nt.offset;if(at.isInstancedInterleavedBuffer){for(let Rt=0;Rt<W.locationSize;Rt++)p(W.location+Rt,at.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)u(W.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,qt);for(let Rt=0;Rt<W.locationSize;Rt++)S(W.location+Rt,ht/W.locationSize,j,it,bt*Y,(Nt+ht/W.locationSize*Rt)*Y,ct)}else{if(nt.isInstancedBufferAttribute){for(let at=0;at<W.locationSize;at++)p(W.location+at,nt.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let at=0;at<W.locationSize;at++)u(W.location+at);s.bindBuffer(s.ARRAY_BUFFER,qt);for(let at=0;at<W.locationSize;at++)S(W.location+at,ht/W.locationSize,j,it,ht*Y,ht/W.locationSize*at*Y,ct)}}else if(X!==void 0){const it=X[J];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(W.location,it);break;case 3:s.vertexAttrib3fv(W.location,it);break;case 4:s.vertexAttrib4fv(W.location,it);break;default:s.vertexAttrib1fv(W.location,it)}}}}v()}function b(){A();for(const y in n){const R=n[y];for(const U in R){const N=R[U];for(const z in N)h(N[z].object),delete N[z];delete R[U]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const U in R){const N=R[U];for(const z in N)h(N[z].object),delete N[z];delete R[U]}delete n[y.id]}function C(y){for(const R in n){const U=n[R];if(U[y.id]===void 0)continue;const N=U[y.id];for(const z in N)h(N[z].object),delete N[z];delete U[y.id]}}function A(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:u,disableUnusedAttributes:v}}function Tp(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}function c(l,h,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ep(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==rn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const A=C===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Tn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ln&&!A)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),u=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:b,maxSamples:E}}function Ap(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new $n,o=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||i;return i=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){const g=d.clippingPlanes,_=d.clipIntersection,u=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!u)r?h(null):l();else{const v=r?0:n,S=v*4;let x=p.clippingState||null;c.value=x,x=h(g,f,S,m);for(let b=0;b!==S;++b)x[b]=e[b];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,g){const _=d!==null?d.length:0;let u=null;if(_!==0){if(u=c.value,g!==!0||u===null){const p=m+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(u===null||u.length<p)&&(u=new Float32Array(p));for(let S=0,x=m;S!==_;++S,x+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(u,x),u[x+3]=a.constant}c.value=u,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,u}}function Cp(s){let t=new WeakMap;function e(a,o){return o===oa?a.mapping=Di:o===ca&&(a.mapping=Ui),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===oa||o===ca)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new lu(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ai=4,ac=[.125,.215,.35,.446,.526,.582],Jn=20,Wr=new ao,oc=new Et;let Xr=null,qr=0,Yr=0,Kr=!1;const jn=(1+Math.sqrt(5))/2,wi=1/jn,cc=[new L(-jn,wi,0),new L(jn,wi,0),new L(-wi,0,jn),new L(wi,0,jn),new L(0,jn,-wi),new L(0,jn,wi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Rp=new L;class Ba{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=Rp}=r;Xr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xr,qr,Yr),this._renderer.xr.enabled=Kr,t.scissorTest=!1,Ws(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Di||t.mapping===Ui?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Sn,format:rn,colorSpace:ki,depthBuffer:!1},i=lc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pp(r)),this._blurMaterial=Lp(r,t,e)}return i}_compileMaterial(t){const e=new I(this._lodPlanes[0],t);this._renderer.compile(e,Wr)}_sceneToCubeUV(t,e,n,i,r){const c=new ze(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(oc),d.toneMapping=Fn,d.autoClear=!1;const g=new xe({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),_=new I(new lt,g);let u=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,u=!0):(g.color.copy(oc),u=!0);for(let v=0;v<6;v++){const S=v%3;S===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):S===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const x=this._cubeSize;Ws(i,S*x,v>2?x:0,x,x),d.setRenderTarget(i),u&&d.render(_,c),d.render(t,c)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Di||t.mapping===Ui;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new I(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Ws(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Wr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=cc[(i-r-1)%cc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new I(this._lodPlanes[i],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Jn-1),_=r/g,u=isFinite(r)?1+Math.floor(h*_):Jn;u>Jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${Jn}`);const p=[];let v=0;for(let C=0;C<Jn;++C){const A=C/_,M=Math.exp(-A*A/2);p.push(M),C===0?v+=M:C<u&&(v+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;f.envMap.value=t.texture,f.samples.value=u,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const x=this._sizeLods[i],b=3*x*(i>S-Ai?i-S+Ai:0),E=4*(this._cubeSize-x);Ws(e,b,E,3*x,2*x),c.setRenderTarget(e),c.render(d,Wr)}}function Pp(s){const t=[],e=[],n=[];let i=s;const r=s-Ai+1+ac.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Ai?c=ac[a-s+Ai-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,_=3,u=2,p=1,v=new Float32Array(_*g*m),S=new Float32Array(u*g*m),x=new Float32Array(p*g*m);for(let E=0;E<m;E++){const C=E%3*2/3-1,A=E>2?0:-1,M=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];v.set(M,_*g*E),S.set(f,u*g*E);const y=[E,E,E,E,E,E];x.set(y,p*g*E)}const b=new de;b.setAttribute("position",new ke(v,_)),b.setAttribute("uv",new ke(S,u)),b.setAttribute("faceIndex",new ke(x,p)),t.push(b),i>Ai&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lc(s,t,e){const n=new an(s,t,e);return n.texture.mapping=hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ws(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Lp(s,t,e){const n=new Float32Array(Jn),i=new L(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function hc(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function uc(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function oo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ip(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===oa||c===ca,h=c===Di||c===Ui;if(l||h){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ba(s)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return l&&m&&m.height>0||h&&m&&i(m)?(e===null&&(e=new Ba(s)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Dp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Kn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Up(s,t,e,n){const i={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const m in f)t.update(f[m],s.ARRAY_BUFFER)}function l(d){const f=[],m=d.index,g=d.attributes.position;let _=0;if(m!==null){const v=m.array;_=m.version;for(let S=0,x=v.length;S<x;S+=3){const b=v[S+0],E=v[S+1],C=v[S+2];f.push(b,E,E,C,C,b)}}else if(g!==void 0){const v=g.array;_=g.version;for(let S=0,x=v.length/3-1;S<x;S+=3){const b=S+0,E=S+1,C=S+2;f.push(b,E,E,C,C,b)}}else return;const u=new(el(f)?al:rl)(f,1);u.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,u)}function h(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Np(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){s.drawElements(n,m,r,f*a),e.update(m,n,1)}function l(f,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,f*a,g),e.update(m,n,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let u=0;for(let p=0;p<g;p++)u+=m[p];e.update(u,n,1)}function d(f,m,g,_){if(g===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<f.length;p++)l(f[p]/a,m[p],_[p]);else{u.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=m[v]*_[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Fp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Op(s,t,e){const n=new WeakMap,i=new le;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let y=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var m=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,u=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),u===!0&&(x=3);let b=o.attributes.position.count*x,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const C=new Float32Array(b*E*4*d),A=new nl(C,b,E,d);A.type=ln,A.needsUpdate=!0;const M=x*4;for(let R=0;R<d;R++){const U=p[R],N=v[R],z=S[R],V=b*E*4*R;for(let X=0;X<U.count;X++){const J=X*M;g===!0&&(i.fromBufferAttribute(U,X),C[V+J+0]=i.x,C[V+J+1]=i.y,C[V+J+2]=i.z,C[V+J+3]=0),_===!0&&(i.fromBufferAttribute(N,X),C[V+J+4]=i.x,C[V+J+5]=i.y,C[V+J+6]=i.z,C[V+J+7]=0),u===!0&&(i.fromBufferAttribute(z,X),C[V+J+8]=i.x,C[V+J+9]=i.y,C[V+J+10]=i.z,C[V+J+11]=z.itemSize===4?i.w:1)}}f={count:d,texture:A,size:new rt(b,E)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let u=0;u<l.length;u++)g+=l[u];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function kp(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return d}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Sl=new Ie,dc=new pl(1,1),wl=new nl,bl=new Yh,Tl=new ll,fc=[],pc=[],mc=new Float32Array(16),gc=new Float32Array(9),_c=new Float32Array(4);function Hi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=fc[i];if(r===void 0&&(r=new Float32Array(i),fc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Me(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function dr(s,t){let e=pc[t];e===void 0&&(e=new Int32Array(t),pc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Bp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2fv(this.addr,t),ye(e,t)}}function Vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;s.uniform3fv(this.addr,t),ye(e,t)}}function Gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4fv(this.addr,t),ye(e,t)}}function Hp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;_c.set(n),s.uniformMatrix2fv(this.addr,!1,_c),ye(e,n)}}function Wp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;gc.set(n),s.uniformMatrix3fv(this.addr,!1,gc),ye(e,n)}}function Xp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;mc.set(n),s.uniformMatrix4fv(this.addr,!1,mc),ye(e,n)}}function qp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Yp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2iv(this.addr,t),ye(e,t)}}function Kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3iv(this.addr,t),ye(e,t)}}function $p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4iv(this.addr,t),ye(e,t)}}function jp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2uiv(this.addr,t),ye(e,t)}}function Jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3uiv(this.addr,t),ye(e,t)}}function Qp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4uiv(this.addr,t),ye(e,t)}}function tm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(dc.compareFunction=tl,r=dc):r=Sl,e.setTexture2D(t||r,i)}function em(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bl,i)}function nm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Tl,i)}function im(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||wl,i)}function sm(s){switch(s){case 5126:return Bp;case 35664:return zp;case 35665:return Vp;case 35666:return Gp;case 35674:return Hp;case 35675:return Wp;case 35676:return Xp;case 5124:case 35670:return qp;case 35667:case 35671:return Yp;case 35668:case 35672:return Kp;case 35669:case 35673:return $p;case 5125:return jp;case 36294:return Zp;case 36295:return Jp;case 36296:return Qp;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return im}}function rm(s,t){s.uniform1fv(this.addr,t)}function am(s,t){const e=Hi(t,this.size,2);s.uniform2fv(this.addr,e)}function om(s,t){const e=Hi(t,this.size,3);s.uniform3fv(this.addr,e)}function cm(s,t){const e=Hi(t,this.size,4);s.uniform4fv(this.addr,e)}function lm(s,t){const e=Hi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function hm(s,t){const e=Hi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function um(s,t){const e=Hi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function dm(s,t){s.uniform1iv(this.addr,t)}function fm(s,t){s.uniform2iv(this.addr,t)}function pm(s,t){s.uniform3iv(this.addr,t)}function mm(s,t){s.uniform4iv(this.addr,t)}function gm(s,t){s.uniform1uiv(this.addr,t)}function _m(s,t){s.uniform2uiv(this.addr,t)}function vm(s,t){s.uniform3uiv(this.addr,t)}function xm(s,t){s.uniform4uiv(this.addr,t)}function Mm(s,t,e){const n=this.cache,i=t.length,r=dr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Sl,r[a])}function ym(s,t,e){const n=this.cache,i=t.length,r=dr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||bl,r[a])}function Sm(s,t,e){const n=this.cache,i=t.length,r=dr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Tl,r[a])}function wm(s,t,e){const n=this.cache,i=t.length,r=dr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||wl,r[a])}function bm(s){switch(s){case 5126:return rm;case 35664:return am;case 35665:return om;case 35666:return cm;case 35674:return lm;case 35675:return hm;case 35676:return um;case 5124:case 35670:return dm;case 35667:case 35671:return fm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return _m;case 36295:return vm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return wm}}class Tm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sm(e.type)}}class Em{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bm(e.type)}}class Am{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const $r=/(\w+)(\])?(\[|\.)?/g;function vc(s,t){s.seq.push(t),s.map[t.id]=t}function Cm(s,t,e){const n=s.name,i=n.length;for($r.lastIndex=0;;){const r=$r.exec(n),a=$r.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){vc(e,l===void 0?new Tm(o,s,t):new Em(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Am(o),vc(e,d)),e=d}}}class Qs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Cm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function xc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Rm=37297;let Pm=0;function Lm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Mc=new Vt;function Im(s){te._getMatrix(Mc,te.workingColorSpace,s);const t=`mat3( ${Mc.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case er:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function yc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Lm(s.getShaderSource(t),a)}else return i}function Dm(s,t){const e=Im(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Um(s,t){let e;switch(t){case rh:e="Linear";break;case ah:e="Reinhard";break;case oh:e="Cineon";break;case Gc:e="ACESFilmic";break;case lh:e="AgX";break;case hh:e="Neutral";break;case ch:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xs=new L;function Nm(){te.getLuminanceCoefficients(Xs);const s=Xs.x.toFixed(4),t=Xs.y.toFixed(4),e=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function Om(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function km(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function is(s){return s!==""}function Sc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(s){return s.replace(Bm,Vm)}const zm=new Map;function Vm(s,t){let e=Ht[t];if(e===void 0){const n=zm.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return za(e)}const Gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(s){return s.replace(Gm,Hm)}function Hm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Tc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Wm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===zc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Xm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Di:case Ui:t="ENVMAP_TYPE_CUBE";break;case hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ui:t="ENVMAP_MODE_REFRACTION";break}return t}function Ym(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Vc:t="ENVMAP_BLENDING_MULTIPLY";break;case ih:t="ENVMAP_BLENDING_MIX";break;case sh:t="ENVMAP_BLENDING_ADD";break}return t}function Km(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $m(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Wm(e),l=Xm(e),h=qm(e),d=Ym(e),f=Km(e),m=Fm(e),g=Om(r),_=i.createProgram();let u,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(is).join(`
`),u.length>0&&(u+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(is).join(`
`),p.length>0&&(p+=`
`)):(u=[Tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),p=[Tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Um("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Dm("linearToOutputTexel",e.outputColorSpace),Nm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(is).join(`
`)),a=za(a),a=Sc(a,e),a=wc(a,e),o=za(o),o=Sc(o,e),o=wc(o,e),a=bc(a),o=bc(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,u=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,p=["#define varying in",e.glslVersion===yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=v+u+a,x=v+p+o,b=xc(i,i.VERTEX_SHADER,S),E=xc(i,i.FRAGMENT_SHADER,x);i.attachShader(_,b),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(R){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(_).trim(),N=i.getShaderInfoLog(b).trim(),z=i.getShaderInfoLog(E).trim();let V=!0,X=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,b,E);else{const J=yc(i,b,"vertex"),W=yc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+J+`
`+W)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||z==="")&&(X=!1);X&&(R.diagnostics={runnable:V,programLog:U,vertexShader:{log:N,prefix:u},fragmentShader:{log:z,prefix:p}})}i.deleteShader(b),i.deleteShader(E),A=new Qs(i,_),M=km(i,_)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,Rm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=E,this}let jm=0;class Zm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Jm(t),e.set(t,n)),n}}class Jm{constructor(t){this.id=jm++,this.code=t,this.usedTimes=0}}function Qm(s,t,e,n,i,r,a){const o=new il,c=new Zm,l=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let m=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function u(M,y,R,U,N){const z=U.fog,V=N.geometry,X=M.isMeshStandardMaterial?U.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),W=J&&J.mapping===hr?J.image.height:null,nt=g[M.type];M.precision!==null&&(m=i.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=it!==void 0?it.length:0;let Dt=0;V.morphAttributes.position!==void 0&&(Dt=1),V.morphAttributes.normal!==void 0&&(Dt=2),V.morphAttributes.color!==void 0&&(Dt=3);let qt,j,Y,ct;if(nt){const re=on[nt];qt=re.vertexShader,j=re.fragmentShader}else qt=M.vertexShader,j=M.fragmentShader,c.update(M),Y=c.getVertexShaderID(M),ct=c.getFragmentShaderID(M);const at=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,Rt=N.isBatchedMesh===!0,oe=!!M.map,se=!!M.matcap,Bt=!!J,D=!!M.aoMap,De=!!M.lightMap,Yt=!!M.bumpMap,Xt=!!M.normalMap,$=!!M.displacementMap,At=!!M.emissiveMap,pt=!!M.metalnessMap,P=!!M.roughnessMap,w=M.anisotropy>0,B=M.clearcoat>0,Q=M.dispersion>0,et=M.iridescence>0,Z=M.sheen>0,Ct=M.transmission>0,mt=w&&!!M.anisotropyMap,xt=B&&!!M.clearcoatMap,jt=B&&!!M.clearcoatNormalMap,ot=B&&!!M.clearcoatRoughnessMap,yt=et&&!!M.iridescenceMap,Ut=et&&!!M.iridescenceThicknessMap,Ft=Z&&!!M.sheenColorMap,St=Z&&!!M.sheenRoughnessMap,$t=!!M.specularMap,Gt=!!M.specularColorMap,he=!!M.specularIntensityMap,F=Ct&&!!M.transmissionMap,dt=Ct&&!!M.thicknessMap,K=!!M.gradientMap,tt=!!M.alphaMap,_t=M.alphaTest>0,gt=!!M.alphaHash,zt=!!M.extensions;let pe=Fn;M.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(pe=s.toneMapping);const Te={shaderID:nt,shaderType:M.type,shaderName:M.name,vertexShader:qt,fragmentShader:j,defines:M.defines,customVertexShaderID:Y,customFragmentShaderID:ct,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Rt,batchingColor:Rt&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ki,alphaToCoverage:!!M.alphaToCoverage,map:oe,matcap:se,envMap:Bt,envMapMode:Bt&&J.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:De,bumpMap:Yt,normalMap:Xt,displacementMap:f&&$,emissiveMap:At,normalMapObjectSpace:Xt&&M.normalMapType===ph,normalMapTangentSpace:Xt&&M.normalMapType===Qc,metalnessMap:pt,roughnessMap:P,anisotropy:w,anisotropyMap:mt,clearcoat:B,clearcoatMap:xt,clearcoatNormalMap:jt,clearcoatRoughnessMap:ot,dispersion:Q,iridescence:et,iridescenceMap:yt,iridescenceThicknessMap:Ut,sheen:Z,sheenColorMap:Ft,sheenRoughnessMap:St,specularMap:$t,specularColorMap:Gt,specularIntensityMap:he,transmission:Ct,transmissionMap:F,thicknessMap:dt,gradientMap:K,opaque:M.transparent===!1&&M.blending===Ci&&M.alphaToCoverage===!1,alphaMap:tt,alphaTest:_t,alphaHash:gt,combine:M.combine,mapUv:oe&&_(M.map.channel),aoMapUv:D&&_(M.aoMap.channel),lightMapUv:De&&_(M.lightMap.channel),bumpMapUv:Yt&&_(M.bumpMap.channel),normalMapUv:Xt&&_(M.normalMap.channel),displacementMapUv:$&&_(M.displacementMap.channel),emissiveMapUv:At&&_(M.emissiveMap.channel),metalnessMapUv:pt&&_(M.metalnessMap.channel),roughnessMapUv:P&&_(M.roughnessMap.channel),anisotropyMapUv:mt&&_(M.anisotropyMap.channel),clearcoatMapUv:xt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:St&&_(M.sheenRoughnessMap.channel),specularMapUv:$t&&_(M.specularMap.channel),specularColorMapUv:Gt&&_(M.specularColorMap.channel),specularIntensityMapUv:he&&_(M.specularIntensityMap.channel),transmissionMapUv:F&&_(M.transmissionMap.channel),thicknessMapUv:dt&&_(M.thicknessMap.channel),alphaMapUv:tt&&_(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Xt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(oe||tt),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:bt,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Dt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:pe,decodeVideoTexture:oe&&M.map.isVideoTexture===!0&&te.getTransfer(M.map.colorSpace)===ce,decodeVideoTextureEmissive:At&&M.emissiveMap.isVideoTexture===!0&&te.getTransfer(M.emissiveMap.colorSpace)===ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Re,flipSided:M.side===Le,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)y.push(R),y.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(v(y,M),S(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function v(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){const y=g[M.type];let R;if(y){const U=on[y];R=sr.clone(U.uniforms)}else R=M.uniforms;return R}function b(M,y){let R;for(let U=0,N=h.length;U<N;U++){const z=h[U];if(z.cacheKey===y){R=z,++R.usedTimes;break}}return R===void 0&&(R=new $m(s,y,M,r),h.push(R)),R}function E(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function C(M){c.remove(M)}function A(){c.dispose()}return{getParameters:u,getProgramCacheKey:p,getUniforms:x,acquireProgram:b,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:A}}function t0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function e0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ec(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ac(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,f,m,g,_,u){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:u},s[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=u),t++,p}function o(d,f,m,g,_,u){const p=a(d,f,m,g,_,u);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):e.push(p)}function c(d,f,m,g,_,u){const p=a(d,f,m,g,_,u);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||e0),n.length>1&&n.sort(f||Ec),i.length>1&&i.sort(f||Ec)}function h(){for(let d=t,f=s.length;d<f;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function n0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Ac,s.set(n,[a])):i>=r.length?(a=new Ac,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function i0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Et};break;case"SpotLight":e={position:new L,direction:new L,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function s0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let r0=0;function a0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function o0(s){const t=new i0,e=s0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new ie,a=new ie;function o(l){let h=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,g=0,_=0,u=0,p=0,v=0,S=0,x=0,b=0,E=0,C=0;l.sort(a0);for(let M=0,y=l.length;M<y;M++){const R=l[M],U=R.color,N=R.intensity,z=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*N,d+=U.g*N,f+=U.b*N;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],N);C++}else if(R.isDirectionalLight){const X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const J=R.shadow,W=e.get(R);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=R.shadow.matrix,v++}n.directional[m]=X,m++}else if(R.isSpotLight){const X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(U).multiplyScalar(N),X.distance=z,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[_]=X;const J=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,J.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[_]=J.matrix,R.castShadow){const W=e.get(R);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=V,x++}_++}else if(R.isRectAreaLight){const X=t.get(R);X.color.copy(U).multiplyScalar(N),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[u]=X,u++}else if(R.isPointLight){const X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){const J=R.shadow,W=e.get(R);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=X,g++}else if(R.isHemisphereLight){const X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(N),X.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=X,p++}}u>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==u||A.hemiLength!==p||A.numDirectionalShadows!==v||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==b||A.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=u,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=u,A.hemiLength=p,A.numDirectionalShadows=v,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=b,A.numLightProbes=C,n.version=r0++)}function c(l,h){let d=0,f=0,m=0,g=0,_=0;const u=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const S=l[p];if(S.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(u),d++}else if(S.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(u),x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(u),m++}else if(S.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(u),a.identity(),r.copy(S.matrixWorld),r.premultiply(u),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(u),f++}else if(S.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(u),_++}}}return{setup:o,setupView:c,state:n}}function Cc(s){const t=new o0(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function c0(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Cc(s),t.set(i,[o])):r>=a.length?(o=new Cc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const l0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function u0(s,t,e){let n=new to;const i=new rt,r=new rt,a=new le,o=new Lu({depthPacking:fh}),c=new Iu,l={},h=e.maxTextureSize,d={[On]:Le,[Le]:On,[Re]:Re},f=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:l0,fragmentShader:h0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new de;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new I(g,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let p=this.type;this.render=function(E,C,A){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||E.length===0)return;const M=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),U=s.state;U.setBlending(yn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=p!==xn&&this.type===xn,z=p===xn&&this.type!==xn;for(let V=0,X=E.length;V<X;V++){const J=E[V],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const nt=W.getFrameExtents();if(i.multiply(nt),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/nt.x),i.x=r.x*nt.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/nt.y),i.y=r.y*nt.y,W.mapSize.y=r.y)),W.map===null||N===!0||z===!0){const ht=this.type!==xn?{minFilter:qe,magFilter:qe}:{};W.map!==null&&W.map.dispose(),W.map=new an(i.x,i.y,ht),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const it=W.getViewportCount();for(let ht=0;ht<it;ht++){const Dt=W.getViewport(ht);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),U.viewport(a),W.updateMatrices(J,ht),n=W.getFrustum(),x(C,A,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===xn&&v(W,A),W.needsUpdate=!1}p=this.type,u.needsUpdate=!1,s.setRenderTarget(M,y,R)};function v(E,C){const A=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new an(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(C,null,A,f,_,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(C,null,A,m,_,null)}function S(E,C,A,M){let y=null;const R=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)y=R;else if(y=A.isPointLight===!0?c:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const U=y.uuid,N=C.uuid;let z=l[U];z===void 0&&(z={},l[U]=z);let V=z[N];V===void 0&&(V=y.clone(),z[N]=V,C.addEventListener("dispose",b)),y=V}if(y.visible=C.visible,y.wireframe=C.wireframe,M===xn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=s.properties.get(y);U.light=A}return y}function x(E,C,A,M,y){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===xn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const N=t.update(E),z=E.material;if(Array.isArray(z)){const V=N.groups;for(let X=0,J=V.length;X<J;X++){const W=V[X],nt=z[W.materialIndex];if(nt&&nt.visible){const it=S(E,nt,M,y);E.onBeforeShadow(s,E,C,A,N,it,W),s.renderBufferDirect(A,null,N,it,E,W),E.onAfterShadow(s,E,C,A,N,it,W)}}}else if(z.visible){const V=S(E,z,M,y);E.onBeforeShadow(s,E,C,A,N,V,null),s.renderBufferDirect(A,null,N,V,E,null),E.onAfterShadow(s,E,C,A,N,V,null)}}const U=E.children;for(let N=0,z=U.length;N<z;N++)x(U[N],C,A,M,y)}function b(E){E.target.removeEventListener("dispose",b);for(const A in l){const M=l[A],y=E.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const d0={[ta]:ea,[na]:ra,[ia]:aa,[Ii]:sa,[ea]:ta,[ra]:na,[aa]:ia,[sa]:Ii};function f0(s,t){function e(){let F=!1;const dt=new le;let K=null;const tt=new le(0,0,0,0);return{setMask:function(_t){K!==_t&&!F&&(s.colorMask(_t,_t,_t,_t),K=_t)},setLocked:function(_t){F=_t},setClear:function(_t,gt,zt,pe,Te){Te===!0&&(_t*=pe,gt*=pe,zt*=pe),dt.set(_t,gt,zt,pe),tt.equals(dt)===!1&&(s.clearColor(_t,gt,zt,pe),tt.copy(dt))},reset:function(){F=!1,K=null,tt.set(-1,0,0,0)}}}function n(){let F=!1,dt=!1,K=null,tt=null,_t=null;return{setReversed:function(gt){if(dt!==gt){const zt=t.get("EXT_clip_control");dt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const pe=_t;_t=null,this.setClear(pe)}dt=gt},getReversed:function(){return dt},setTest:function(gt){gt?at(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(gt){K!==gt&&!F&&(s.depthMask(gt),K=gt)},setFunc:function(gt){if(dt&&(gt=d0[gt]),tt!==gt){switch(gt){case ta:s.depthFunc(s.NEVER);break;case ea:s.depthFunc(s.ALWAYS);break;case na:s.depthFunc(s.LESS);break;case Ii:s.depthFunc(s.LEQUAL);break;case ia:s.depthFunc(s.EQUAL);break;case sa:s.depthFunc(s.GEQUAL);break;case ra:s.depthFunc(s.GREATER);break;case aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}tt=gt}},setLocked:function(gt){F=gt},setClear:function(gt){_t!==gt&&(dt&&(gt=1-gt),s.clearDepth(gt),_t=gt)},reset:function(){F=!1,K=null,tt=null,_t=null,dt=!1}}}function i(){let F=!1,dt=null,K=null,tt=null,_t=null,gt=null,zt=null,pe=null,Te=null;return{setTest:function(re){F||(re?at(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(re){dt!==re&&!F&&(s.stencilMask(re),dt=re)},setFunc:function(re,Je,fn){(K!==re||tt!==Je||_t!==fn)&&(s.stencilFunc(re,Je,fn),K=re,tt=Je,_t=fn)},setOp:function(re,Je,fn){(gt!==re||zt!==Je||pe!==fn)&&(s.stencilOp(re,Je,fn),gt=re,zt=Je,pe=fn)},setLocked:function(re){F=re},setClear:function(re){Te!==re&&(s.clearStencil(re),Te=re)},reset:function(){F=!1,dt=null,K=null,tt=null,_t=null,gt=null,zt=null,pe=null,Te=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,m=[],g=null,_=!1,u=null,p=null,v=null,S=null,x=null,b=null,E=null,C=new Et(0,0,0),A=0,M=!1,y=null,R=null,U=null,N=null,z=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,J=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=J>=2);let nt=null,it={};const ht=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),qt=new le().fromArray(ht),j=new le().fromArray(Dt);function Y(F,dt,K,tt){const _t=new Uint8Array(4),gt=s.createTexture();s.bindTexture(F,gt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<K;zt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,tt,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(dt+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return gt}const ct={};ct[s.TEXTURE_2D]=Y(s.TEXTURE_2D,s.TEXTURE_2D,1),ct[s.TEXTURE_CUBE_MAP]=Y(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[s.TEXTURE_2D_ARRAY]=Y(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ct[s.TEXTURE_3D]=Y(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(s.DEPTH_TEST),a.setFunc(Ii),Yt(!1),Xt(_o),at(s.CULL_FACE),D(yn);function at(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function bt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Nt(F,dt){return d[F]!==dt?(s.bindFramebuffer(F,dt),d[F]=dt,F===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=dt),F===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Rt(F,dt){let K=m,tt=!1;if(F){K=f.get(dt),K===void 0&&(K=[],f.set(dt,K));const _t=F.textures;if(K.length!==_t.length||K[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,zt=_t.length;gt<zt;gt++)K[gt]=s.COLOR_ATTACHMENT0+gt;K.length=_t.length,tt=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,tt=!0);tt&&s.drawBuffers(K)}function oe(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const se={[Zn]:s.FUNC_ADD,[zl]:s.FUNC_SUBTRACT,[Vl]:s.FUNC_REVERSE_SUBTRACT};se[Gl]=s.MIN,se[Hl]=s.MAX;const Bt={[Wl]:s.ZERO,[Xl]:s.ONE,[ql]:s.SRC_COLOR,[Jr]:s.SRC_ALPHA,[Jl]:s.SRC_ALPHA_SATURATE,[jl]:s.DST_COLOR,[Kl]:s.DST_ALPHA,[Yl]:s.ONE_MINUS_SRC_COLOR,[Qr]:s.ONE_MINUS_SRC_ALPHA,[Zl]:s.ONE_MINUS_DST_COLOR,[$l]:s.ONE_MINUS_DST_ALPHA,[Ql]:s.CONSTANT_COLOR,[th]:s.ONE_MINUS_CONSTANT_COLOR,[eh]:s.CONSTANT_ALPHA,[nh]:s.ONE_MINUS_CONSTANT_ALPHA};function D(F,dt,K,tt,_t,gt,zt,pe,Te,re){if(F===yn){_===!0&&(bt(s.BLEND),_=!1);return}if(_===!1&&(at(s.BLEND),_=!0),F!==Bl){if(F!==u||re!==M){if((p!==Zn||x!==Zn)&&(s.blendEquation(s.FUNC_ADD),p=Zn,x=Zn),re)switch(F){case Ci:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ls:s.blendFunc(s.ONE,s.ONE);break;case vo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ci:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ls:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case vo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,S=null,b=null,E=null,C.set(0,0,0),A=0,u=F,M=re}return}_t=_t||dt,gt=gt||K,zt=zt||tt,(dt!==p||_t!==x)&&(s.blendEquationSeparate(se[dt],se[_t]),p=dt,x=_t),(K!==v||tt!==S||gt!==b||zt!==E)&&(s.blendFuncSeparate(Bt[K],Bt[tt],Bt[gt],Bt[zt]),v=K,S=tt,b=gt,E=zt),(pe.equals(C)===!1||Te!==A)&&(s.blendColor(pe.r,pe.g,pe.b,Te),C.copy(pe),A=Te),u=F,M=!1}function De(F,dt){F.side===Re?bt(s.CULL_FACE):at(s.CULL_FACE);let K=F.side===Le;dt&&(K=!K),Yt(K),F.blending===Ci&&F.transparent===!1?D(yn):D(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const tt=F.stencilWrite;o.setTest(tt),tt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),At(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(F){y!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),y=F)}function Xt(F){F!==Ol?(at(s.CULL_FACE),F!==R&&(F===_o?s.cullFace(s.BACK):F===kl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),R=F}function $(F){F!==U&&(X&&s.lineWidth(F),U=F)}function At(F,dt,K){F?(at(s.POLYGON_OFFSET_FILL),(N!==dt||z!==K)&&(s.polygonOffset(dt,K),N=dt,z=K)):bt(s.POLYGON_OFFSET_FILL)}function pt(F){F?at(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function P(F){F===void 0&&(F=s.TEXTURE0+V-1),nt!==F&&(s.activeTexture(F),nt=F)}function w(F,dt,K){K===void 0&&(nt===null?K=s.TEXTURE0+V-1:K=nt);let tt=it[K];tt===void 0&&(tt={type:void 0,texture:void 0},it[K]=tt),(tt.type!==F||tt.texture!==dt)&&(nt!==K&&(s.activeTexture(K),nt=K),s.bindTexture(F,dt||ct[F]),tt.type=F,tt.texture=dt)}function B(){const F=it[nt];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function jt(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(F){qt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),qt.copy(F))}function St(F){j.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function $t(F,dt){let K=l.get(dt);K===void 0&&(K=new WeakMap,l.set(dt,K));let tt=K.get(F);tt===void 0&&(tt=s.getUniformBlockIndex(dt,F.name),K.set(F,tt))}function Gt(F,dt){const tt=l.get(dt).get(F);c.get(dt)!==tt&&(s.uniformBlockBinding(dt,tt,F.__bindingPointIndex),c.set(dt,tt))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,it={},d={},f=new WeakMap,m=[],g=null,_=!1,u=null,p=null,v=null,S=null,x=null,b=null,E=null,C=new Et(0,0,0),A=0,M=!1,y=null,R=null,U=null,N=null,z=null,qt.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:bt,bindFramebuffer:Nt,drawBuffers:Rt,useProgram:oe,setBlending:D,setMaterial:De,setFlipSided:Yt,setCullFace:Xt,setLineWidth:$,setPolygonOffset:At,setScissorTest:pt,activeTexture:P,bindTexture:w,unbindTexture:B,compressedTexImage2D:Q,compressedTexImage3D:et,texImage2D:yt,texImage3D:Ut,updateUBOMapping:$t,uniformBlockBinding:Gt,texStorage2D:jt,texStorage3D:ot,texSubImage2D:Z,texSubImage3D:Ct,compressedTexSubImage2D:mt,compressedTexSubImage3D:xt,scissor:Ft,viewport:St,reset:he}}function p0(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return m?new OffscreenCanvas(P,w):ir("canvas")}function _(P,w,B){let Q=1;const et=pt(P);if((et.width>B||et.height>B)&&(Q=B/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Z=Math.floor(Q*et.width),Ct=Math.floor(Q*et.height);d===void 0&&(d=g(Z,Ct));const mt=w?g(Z,Ct):d;return mt.width=Z,mt.height=Ct,mt.getContext("2d").drawImage(P,0,0,Z,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+Ct+")."),mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function u(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,w,B,Q,et=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=w;if(w===s.RED&&(B===s.FLOAT&&(Z=s.R32F),B===s.HALF_FLOAT&&(Z=s.R16F),B===s.UNSIGNED_BYTE&&(Z=s.R8)),w===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.R8UI),B===s.UNSIGNED_SHORT&&(Z=s.R16UI),B===s.UNSIGNED_INT&&(Z=s.R32UI),B===s.BYTE&&(Z=s.R8I),B===s.SHORT&&(Z=s.R16I),B===s.INT&&(Z=s.R32I)),w===s.RG&&(B===s.FLOAT&&(Z=s.RG32F),B===s.HALF_FLOAT&&(Z=s.RG16F),B===s.UNSIGNED_BYTE&&(Z=s.RG8)),w===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RG8UI),B===s.UNSIGNED_SHORT&&(Z=s.RG16UI),B===s.UNSIGNED_INT&&(Z=s.RG32UI),B===s.BYTE&&(Z=s.RG8I),B===s.SHORT&&(Z=s.RG16I),B===s.INT&&(Z=s.RG32I)),w===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),B===s.UNSIGNED_INT&&(Z=s.RGB32UI),B===s.BYTE&&(Z=s.RGB8I),B===s.SHORT&&(Z=s.RGB16I),B===s.INT&&(Z=s.RGB32I)),w===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),B===s.UNSIGNED_INT&&(Z=s.RGBA32UI),B===s.BYTE&&(Z=s.RGBA8I),B===s.SHORT&&(Z=s.RGBA16I),B===s.INT&&(Z=s.RGBA32I)),w===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),w===s.RGBA){const Ct=et?er:te.getTransfer(Q);B===s.FLOAT&&(Z=s.RGBA32F),B===s.HALF_FLOAT&&(Z=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Z=Ct===ce?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(P,w){let B;return P?w===null||w===ti||w===Fi?B=s.DEPTH24_STENCIL8:w===ln?B=s.DEPTH32F_STENCIL8:w===hs&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ti||w===Fi?B=s.DEPTH_COMPONENT24:w===ln?B=s.DEPTH_COMPONENT32F:w===hs&&(B=s.DEPTH_COMPONENT16),B}function b(P,w){return u(P)===!0||P.isFramebufferTexture&&P.minFilter!==qe&&P.minFilter!==cn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){const w=P.target;w.removeEventListener("dispose",E),A(w),w.isVideoTexture&&h.delete(w)}function C(P){const w=P.target;w.removeEventListener("dispose",C),y(w)}function A(P){const w=n.get(P);if(w.__webglInit===void 0)return;const B=P.source,Q=f.get(B);if(Q){const et=Q[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(P),Object.keys(Q).length===0&&f.delete(B)}n.remove(P)}function M(P){const w=n.get(P);s.deleteTexture(w.__webglTexture);const B=P.source,Q=f.get(B);delete Q[w.__cacheKey],a.memory.textures--}function y(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let et=0;et<w.__webglFramebuffer[Q].length;et++)s.deleteFramebuffer(w.__webglFramebuffer[Q][et]);else s.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[Q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const B=P.textures;for(let Q=0,et=B.length;Q<et;Q++){const Z=n.get(B[Q]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[Q])}n.remove(P)}let R=0;function U(){R=0}function N(){const P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function z(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function V(P,w){const B=n.get(P);if(P.isVideoTexture&&$(P),P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(B,P,w);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+w)}function X(P,w){const B=n.get(P);if(P.version>0&&B.__version!==P.version){j(B,P,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+w)}function J(P,w){const B=n.get(P);if(P.version>0&&B.__version!==P.version){j(B,P,w);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+w)}function W(P,w){const B=n.get(P);if(P.version>0&&B.__version!==P.version){Y(B,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+w)}const nt={[Ni]:s.REPEAT,[Nn]:s.CLAMP_TO_EDGE,[la]:s.MIRRORED_REPEAT},it={[qe]:s.NEAREST,[uh]:s.NEAREST_MIPMAP_NEAREST,[gs]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[mr]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},ht={[mh]:s.NEVER,[yh]:s.ALWAYS,[gh]:s.LESS,[tl]:s.LEQUAL,[_h]:s.EQUAL,[Mh]:s.GEQUAL,[vh]:s.GREATER,[xh]:s.NOTEQUAL};function Dt(P,w){if(w.type===ln&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===cn||w.magFilter===mr||w.magFilter===gs||w.magFilter===Qn||w.minFilter===cn||w.minFilter===mr||w.minFilter===gs||w.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,nt[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,nt[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,nt[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,it[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,it[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qe||w.minFilter!==gs&&w.minFilter!==Qn||w.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function qt(P,w){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));const Q=w.source;let et=f.get(Q);et===void 0&&(et={},f.set(Q,et));const Z=z(w);if(Z!==P.__cacheKey){et[Z]===void 0&&(et[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),et[Z].usedTimes++;const Ct=et[P.__cacheKey];Ct!==void 0&&(et[P.__cacheKey].usedTimes--,Ct.usedTimes===0&&M(w)),P.__cacheKey=Z,P.__webglTexture=et[Z].texture}return B}function j(P,w,B){let Q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=s.TEXTURE_3D);const et=qt(P,w),Z=w.source;e.bindTexture(Q,P.__webglTexture,s.TEXTURE0+B);const Ct=n.get(Z);if(Z.version!==Ct.__version||et===!0){e.activeTexture(s.TEXTURE0+B);const mt=te.getPrimaries(te.workingColorSpace),xt=w.colorSpace===In?null:te.getPrimaries(w.colorSpace),jt=w.colorSpace===In||mt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let ot=_(w.image,!1,i.maxTextureSize);ot=At(w,ot);const yt=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type);let Ft=S(w.internalFormat,yt,Ut,w.colorSpace,w.isVideoTexture);Dt(Q,w);let St;const $t=w.mipmaps,Gt=w.isVideoTexture!==!0,he=Ct.__version===void 0||et===!0,F=Z.dataReady,dt=b(w,ot);if(w.isDepthTexture)Ft=x(w.format===Oi,w.type),he&&(Gt?e.texStorage2D(s.TEXTURE_2D,1,Ft,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,Ft,ot.width,ot.height,0,yt,Ut,null));else if(w.isDataTexture)if($t.length>0){Gt&&he&&e.texStorage2D(s.TEXTURE_2D,dt,Ft,$t[0].width,$t[0].height);for(let K=0,tt=$t.length;K<tt;K++)St=$t[K],Gt?F&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,St.width,St.height,yt,Ut,St.data):e.texImage2D(s.TEXTURE_2D,K,Ft,St.width,St.height,0,yt,Ut,St.data);w.generateMipmaps=!1}else Gt?(he&&e.texStorage2D(s.TEXTURE_2D,dt,Ft,ot.width,ot.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot.width,ot.height,yt,Ut,ot.data)):e.texImage2D(s.TEXTURE_2D,0,Ft,ot.width,ot.height,0,yt,Ut,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Gt&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Ft,$t[0].width,$t[0].height,ot.depth);for(let K=0,tt=$t.length;K<tt;K++)if(St=$t[K],w.format!==rn)if(yt!==null)if(Gt){if(F)if(w.layerUpdates.size>0){const _t=rc(St.width,St.height,w.format,w.type);for(const gt of w.layerUpdates){const zt=St.data.subarray(gt*_t/St.data.BYTES_PER_ELEMENT,(gt+1)*_t/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,gt,St.width,St.height,1,yt,zt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,St.width,St.height,ot.depth,yt,St.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Ft,St.width,St.height,ot.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,St.width,St.height,ot.depth,yt,Ut,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Ft,St.width,St.height,ot.depth,0,yt,Ut,St.data)}else{Gt&&he&&e.texStorage2D(s.TEXTURE_2D,dt,Ft,$t[0].width,$t[0].height);for(let K=0,tt=$t.length;K<tt;K++)St=$t[K],w.format!==rn?yt!==null?Gt?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,St.width,St.height,yt,St.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Ft,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,St.width,St.height,yt,Ut,St.data):e.texImage2D(s.TEXTURE_2D,K,Ft,St.width,St.height,0,yt,Ut,St.data)}else if(w.isDataArrayTexture)if(Gt){if(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Ft,ot.width,ot.height,ot.depth),F)if(w.layerUpdates.size>0){const K=rc(ot.width,ot.height,w.format,w.type);for(const tt of w.layerUpdates){const _t=ot.data.subarray(tt*K/ot.data.BYTES_PER_ELEMENT,(tt+1)*K/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,ot.width,ot.height,1,yt,Ut,_t)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,yt,Ut,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ft,ot.width,ot.height,ot.depth,0,yt,Ut,ot.data);else if(w.isData3DTexture)Gt?(he&&e.texStorage3D(s.TEXTURE_3D,dt,Ft,ot.width,ot.height,ot.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,yt,Ut,ot.data)):e.texImage3D(s.TEXTURE_3D,0,Ft,ot.width,ot.height,ot.depth,0,yt,Ut,ot.data);else if(w.isFramebufferTexture){if(he)if(Gt)e.texStorage2D(s.TEXTURE_2D,dt,Ft,ot.width,ot.height);else{let K=ot.width,tt=ot.height;for(let _t=0;_t<dt;_t++)e.texImage2D(s.TEXTURE_2D,_t,Ft,K,tt,0,yt,Ut,null),K>>=1,tt>>=1}}else if($t.length>0){if(Gt&&he){const K=pt($t[0]);e.texStorage2D(s.TEXTURE_2D,dt,Ft,K.width,K.height)}for(let K=0,tt=$t.length;K<tt;K++)St=$t[K],Gt?F&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,yt,Ut,St):e.texImage2D(s.TEXTURE_2D,K,Ft,yt,Ut,St);w.generateMipmaps=!1}else if(Gt){if(he){const K=pt(ot);e.texStorage2D(s.TEXTURE_2D,dt,Ft,K.width,K.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Ut,ot)}else e.texImage2D(s.TEXTURE_2D,0,Ft,yt,Ut,ot);u(w)&&p(Q),Ct.__version=Z.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Y(P,w,B){if(w.image.length!==6)return;const Q=qt(P,w),et=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+B);const Z=n.get(et);if(et.version!==Z.__version||Q===!0){e.activeTexture(s.TEXTURE0+B);const Ct=te.getPrimaries(te.workingColorSpace),mt=w.colorSpace===In?null:te.getPrimaries(w.colorSpace),xt=w.colorSpace===In||Ct===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const jt=w.isCompressedTexture||w.image[0].isCompressedTexture,ot=w.image[0]&&w.image[0].isDataTexture,yt=[];for(let tt=0;tt<6;tt++)!jt&&!ot?yt[tt]=_(w.image[tt],!0,i.maxCubemapSize):yt[tt]=ot?w.image[tt].image:w.image[tt],yt[tt]=At(w,yt[tt]);const Ut=yt[0],Ft=r.convert(w.format,w.colorSpace),St=r.convert(w.type),$t=S(w.internalFormat,Ft,St,w.colorSpace),Gt=w.isVideoTexture!==!0,he=Z.__version===void 0||Q===!0,F=et.dataReady;let dt=b(w,Ut);Dt(s.TEXTURE_CUBE_MAP,w);let K;if(jt){Gt&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,$t,Ut.width,Ut.height);for(let tt=0;tt<6;tt++){K=yt[tt].mipmaps;for(let _t=0;_t<K.length;_t++){const gt=K[_t];w.format!==rn?Ft!==null?Gt?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,gt.width,gt.height,Ft,gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,$t,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,gt.width,gt.height,Ft,St,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,$t,gt.width,gt.height,0,Ft,St,gt.data)}}}else{if(K=w.mipmaps,Gt&&he){K.length>0&&dt++;const tt=pt(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,$t,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ot){Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,yt[tt].width,yt[tt].height,Ft,St,yt[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,$t,yt[tt].width,yt[tt].height,0,Ft,St,yt[tt].data);for(let _t=0;_t<K.length;_t++){const zt=K[_t].image[tt].image;Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,zt.width,zt.height,Ft,St,zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,$t,zt.width,zt.height,0,Ft,St,zt.data)}}else{Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ft,St,yt[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,$t,Ft,St,yt[tt]);for(let _t=0;_t<K.length;_t++){const gt=K[_t];Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,Ft,St,gt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,$t,Ft,St,gt.image[tt])}}}u(w)&&p(s.TEXTURE_CUBE_MAP),Z.__version=et.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ct(P,w,B,Q,et,Z){const Ct=r.convert(B.format,B.colorSpace),mt=r.convert(B.type),xt=S(B.internalFormat,Ct,mt,B.colorSpace),jt=n.get(w),ot=n.get(B);if(ot.__renderTarget=w,!jt.__hasExternalTextures){const yt=Math.max(1,w.width>>Z),Ut=Math.max(1,w.height>>Z);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,Z,xt,yt,Ut,w.depth,0,Ct,mt,null):e.texImage2D(et,Z,xt,yt,Ut,0,Ct,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Xt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,et,ot.__webglTexture,0,Yt(w)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,et,ot.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(P,w,B){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){const Q=w.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,Z=x(w.stencilBuffer,et),Ct=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=Yt(w);Xt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,Z,w.width,w.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,Z,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Z,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,P)}else{const Q=w.textures;for(let et=0;et<Q.length;et++){const Z=Q[et],Ct=r.convert(Z.format,Z.colorSpace),mt=r.convert(Z.type),xt=S(Z.internalFormat,Ct,mt,Z.colorSpace),jt=Yt(w);B&&Xt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,jt,xt,w.width,w.height):Xt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,jt,xt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,xt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const et=Q.__webglTexture,Z=Yt(w);if(w.depthTexture.format===Ri)Xt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(w.depthTexture.format===Oi)Xt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Nt(P){const w=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=Q}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");bt(w.__webglFramebuffer,P)}else if(B){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=s.createRenderbuffer(),at(w.__webglDepthbuffer[Q],P,!1);else{const et=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),at(w.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,et)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(P,w,B){const Q=n.get(P);w!==void 0&&ct(Q.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Nt(P)}function oe(P){const w=P.texture,B=n.get(P),Q=n.get(w);P.addEventListener("dispose",C);const et=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Ct=et.length>1;if(Ct||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=w.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[mt]=[];for(let xt=0;xt<w.mipmaps.length;xt++)B.__webglFramebuffer[mt][xt]=s.createFramebuffer()}else B.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)B.__webglFramebuffer[mt]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let mt=0,xt=et.length;mt<xt;mt++){const jt=n.get(et[mt]);jt.__webglTexture===void 0&&(jt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Xt(P)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let mt=0;mt<et.length;mt++){const xt=et[mt];B.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[mt]);const jt=r.convert(xt.format,xt.colorSpace),ot=r.convert(xt.type),yt=S(xt.internalFormat,jt,ot,xt.colorSpace,P.isXRRenderTarget===!0),Ut=Yt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut,yt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,B.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),at(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),Dt(s.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)ct(B.__webglFramebuffer[mt][xt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,xt);else ct(B.__webglFramebuffer[mt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);u(w)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let mt=0,xt=et.length;mt<xt;mt++){const jt=et[mt],ot=n.get(jt);e.bindTexture(s.TEXTURE_2D,ot.__webglTexture),Dt(s.TEXTURE_2D,jt),ct(B.__webglFramebuffer,P,jt,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),u(jt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,Q.__webglTexture),Dt(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)ct(B.__webglFramebuffer[xt],P,w,s.COLOR_ATTACHMENT0,mt,xt);else ct(B.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,mt,0);u(w)&&p(mt),e.unbindTexture()}P.depthBuffer&&Nt(P)}function se(P){const w=P.textures;for(let B=0,Q=w.length;B<Q;B++){const et=w[B];if(u(et)){const Z=v(P),Ct=n.get(et).__webglTexture;e.bindTexture(Z,Ct),p(Z),e.unbindTexture()}}}const Bt=[],D=[];function De(P){if(P.samples>0){if(Xt(P)===!1){const w=P.textures,B=P.width,Q=P.height;let et=s.COLOR_BUFFER_BIT;const Z=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(P),mt=w.length>1;if(mt)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[xt]);const jt=n.get(w[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,jt,0)}s.blitFramebuffer(0,0,B,Q,0,0,B,Q,et,s.NEAREST),c===!0&&(Bt.length=0,D.length=0,Bt.push(s.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Bt.push(Z),D.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[xt]);const jt=n.get(w[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,jt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Yt(P){return Math.min(i.maxSamples,P.samples)}function Xt(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $(P){const w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function At(P,w){const B=P.colorSpace,Q=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==ki&&B!==In&&(te.getTransfer(B)===ce?(Q!==rn||et!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=Rt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Xt}function m0(s,t){function e(n,i=In){let r;const a=te.getTransfer(i);if(n===Tn)return s.UNSIGNED_BYTE;if(n===Wa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return s.BYTE;if(n===Xc)return s.SHORT;if(n===hs)return s.UNSIGNED_SHORT;if(n===Ha)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===ln)return s.FLOAT;if(n===Sn)return s.HALF_FLOAT;if(n===Yc)return s.ALPHA;if(n===Kc)return s.RGB;if(n===rn)return s.RGBA;if(n===$c)return s.LUMINANCE;if(n===jc)return s.LUMINANCE_ALPHA;if(n===Ri)return s.DEPTH_COMPONENT;if(n===Oi)return s.DEPTH_STENCIL;if(n===qa)return s.RED;if(n===Ya)return s.RED_INTEGER;if(n===Zc)return s.RG;if(n===Ka)return s.RG_INTEGER;if(n===$a)return s.RGBA_INTEGER;if(n===Ks||n===$s||n===js||n===Zs)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ha||n===ua||n===da||n===fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pa||n===ma)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ga)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_a||n===va||n===xa||n===Ma||n===ya||n===Sa||n===wa||n===ba||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Pa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_a)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===va)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ta)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ca)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ra)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Js||n===La||n===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Js)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Da||n===Ua||n===Na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Js)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const g0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_0=`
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

}`;class v0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ie,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Oe({vertexShader:g0,fragmentShader:_0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new I(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x0 extends Gi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,m=null,g=null;const _=new v0,u=e.getContextAttributes();let p=null,v=null;const S=[],x=[],b=new rt;let E=null;const C=new ze;C.viewport=new le;const A=new ze;A.viewport=new le;const M=[C,A],y=new ku;let R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Y=S[j];return Y===void 0&&(Y=new Nr,S[j]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(j){let Y=S[j];return Y===void 0&&(Y=new Nr,S[j]=Y),Y.getGripSpace()},this.getHand=function(j){let Y=S[j];return Y===void 0&&(Y=new Nr,S[j]=Y),Y.getHandSpace()};function N(j){const Y=x.indexOf(j.inputSource);if(Y===-1)return;const ct=S[Y];ct!==void 0&&(ct.update(j.inputSource,j.frame,l||a),ct.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",V);for(let j=0;j<S.length;j++){const Y=x[j];Y!==null&&(x[j]=null,S[j].disconnect(Y))}R=null,U=null,_.reset(),t.setRenderTarget(p),m=null,f=null,d=null,i=null,v=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",z),i.addEventListener("inputsourceschange",V),u.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(b),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,at=null,bt=null;u.depth&&(bt=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=u.stencil?Oi:Ri,at=u.stencil?Fi:ti);const Nt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(Nt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new an(f.textureWidth,f.textureHeight,{format:rn,type:Tn,depthTexture:new pl(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ct={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new an(m.framebufferWidth,m.framebufferHeight,{format:rn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),qt.setContext(i),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(j){for(let Y=0;Y<j.removed.length;Y++){const ct=j.removed[Y],at=x.indexOf(ct);at>=0&&(x[at]=null,S[at].disconnect(ct))}for(let Y=0;Y<j.added.length;Y++){const ct=j.added[Y];let at=x.indexOf(ct);if(at===-1){for(let Nt=0;Nt<S.length;Nt++)if(Nt>=x.length){x.push(ct),at=Nt;break}else if(x[Nt]===null){x[Nt]=ct,at=Nt;break}if(at===-1)break}const bt=S[at];bt&&bt.connect(ct)}}const X=new L,J=new L;function W(j,Y,ct){X.setFromMatrixPosition(Y.matrixWorld),J.setFromMatrixPosition(ct.matrixWorld);const at=X.distanceTo(J),bt=Y.projectionMatrix.elements,Nt=ct.projectionMatrix.elements,Rt=bt[14]/(bt[10]-1),oe=bt[14]/(bt[10]+1),se=(bt[9]+1)/bt[5],Bt=(bt[9]-1)/bt[5],D=(bt[8]-1)/bt[0],De=(Nt[8]+1)/Nt[0],Yt=Rt*D,Xt=Rt*De,$=at/(-D+De),At=$*-D;if(Y.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(At),j.translateZ($),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),bt[10]===-1)j.projectionMatrix.copy(Y.projectionMatrix),j.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const pt=Rt+$,P=oe+$,w=Yt-At,B=Xt+(at-At),Q=se*oe/P*pt,et=Bt*oe/P*pt;j.projectionMatrix.makePerspective(w,B,Q,et,pt,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function nt(j,Y){Y===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Y.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let Y=j.near,ct=j.far;_.texture!==null&&(_.depthNear>0&&(Y=_.depthNear),_.depthFar>0&&(ct=_.depthFar)),y.near=A.near=C.near=Y,y.far=A.far=C.far=ct,(R!==y.near||U!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,U=y.far),C.layers.mask=j.layers.mask|2,A.layers.mask=j.layers.mask|4,y.layers.mask=C.layers.mask|A.layers.mask;const at=j.parent,bt=y.cameras;nt(y,at);for(let Nt=0;Nt<bt.length;Nt++)nt(bt[Nt],at);bt.length===2?W(y,C,A):y.projectionMatrix.copy(C.projectionMatrix),it(j,y,at)};function it(j,Y,ct){ct===null?j.matrix.copy(Y.matrixWorld):(j.matrix.copy(ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(Y.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Y.projectionMatrix),j.projectionMatrixInverse.copy(Y.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Bi*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ht=null;function Dt(j,Y){if(h=Y.getViewerPose(l||a),g=Y,h!==null){const ct=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let at=!1;ct.length!==y.cameras.length&&(y.cameras.length=0,at=!0);for(let Rt=0;Rt<ct.length;Rt++){const oe=ct[Rt];let se=null;if(m!==null)se=m.getViewport(oe);else{const D=d.getViewSubImage(f,oe);se=D.viewport,Rt===0&&(t.setRenderTargetTextures(v,D.colorTexture,f.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(v))}let Bt=M[Rt];Bt===void 0&&(Bt=new ze,Bt.layers.enable(Rt),Bt.viewport=new le,M[Rt]=Bt),Bt.matrix.fromArray(oe.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(oe.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(se.x,se.y,se.width,se.height),Rt===0&&(y.matrix.copy(Bt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),at===!0&&y.cameras.push(Bt)}const bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const Rt=d.getDepthInformation(ct[0]);Rt&&Rt.isValid&&Rt.texture&&_.init(t,Rt,i.renderState)}}for(let ct=0;ct<S.length;ct++){const at=x[ct],bt=S[ct];at!==null&&bt!==void 0&&bt.update(at,Y,l||a)}ht&&ht(j,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const qt=new yl;qt.setAnimationLoop(Dt),this.setAnimationLoop=function(j){ht=j},this.dispose=function(){}}}const Yn=new un,M0=new ie;function y0(s,t){function e(u,p){u.matrixAutoUpdate===!0&&u.updateMatrix(),p.value.copy(u.matrix)}function n(u,p){p.color.getRGB(u.fogColor.value,ol(s)),p.isFog?(u.fogNear.value=p.near,u.fogFar.value=p.far):p.isFogExp2&&(u.fogDensity.value=p.density)}function i(u,p,v,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(u,p):p.isMeshToonMaterial?(r(u,p),d(u,p)):p.isMeshPhongMaterial?(r(u,p),h(u,p)):p.isMeshStandardMaterial?(r(u,p),f(u,p),p.isMeshPhysicalMaterial&&m(u,p,x)):p.isMeshMatcapMaterial?(r(u,p),g(u,p)):p.isMeshDepthMaterial?r(u,p):p.isMeshDistanceMaterial?(r(u,p),_(u,p)):p.isMeshNormalMaterial?r(u,p):p.isLineBasicMaterial?(a(u,p),p.isLineDashedMaterial&&o(u,p)):p.isPointsMaterial?c(u,p,v,S):p.isSpriteMaterial?l(u,p):p.isShadowMaterial?(u.color.value.copy(p.color),u.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(u,p){u.opacity.value=p.opacity,p.color&&u.diffuse.value.copy(p.color),p.emissive&&u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(u.map.value=p.map,e(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.bumpMap&&(u.bumpMap.value=p.bumpMap,e(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===Le&&(u.bumpScale.value*=-1)),p.normalMap&&(u.normalMap.value=p.normalMap,e(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===Le&&u.normalScale.value.negate()),p.displacementMap&&(u.displacementMap.value=p.displacementMap,e(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias),p.emissiveMap&&(u.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,u.emissiveMapTransform)),p.specularMap&&(u.specularMap.value=p.specularMap,e(p.specularMap,u.specularMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest);const v=t.get(p),S=v.envMap,x=v.envMapRotation;S&&(u.envMap.value=S,Yn.copy(x),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),u.envMapRotation.value.setFromMatrix4(M0.makeRotationFromEuler(Yn)),u.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio),p.lightMap&&(u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,u.lightMapTransform)),p.aoMap&&(u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,u.aoMapTransform))}function a(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map&&(u.map.value=p.map,e(p.map,u.mapTransform))}function o(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function c(u,p,v,S){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*v,u.scale.value=S*.5,p.map&&(u.map.value=p.map,e(p.map,u.uvTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function l(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map&&(u.map.value=p.map,e(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function h(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,1e-4)}function d(u,p){p.gradientMap&&(u.gradientMap.value=p.gradientMap)}function f(u,p){u.metalness.value=p.metalness,p.metalnessMap&&(u.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,u.metalnessMapTransform)),u.roughness.value=p.roughness,p.roughnessMap&&(u.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,u.roughnessMapTransform)),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)}function m(u,p,v){u.ior.value=p.ior,p.sheen>0&&(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(u.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,u.sheenColorMapTransform)),p.sheenRoughnessMap&&(u.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,u.sheenRoughnessMapTransform))),p.clearcoat>0&&(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(u.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,u.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(u.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Le&&u.clearcoatNormalScale.value.negate())),p.dispersion>0&&(u.dispersion.value=p.dispersion),p.iridescence>0&&(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(u.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,u.iridescenceMapTransform)),p.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),p.transmission>0&&(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=v.texture,u.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(u.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,u.transmissionMapTransform)),u.thickness.value=p.thickness,p.thicknessMap&&(u.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(u.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap&&(u.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,u.specularColorMapTransform)),p.specularIntensityMap&&(u.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,p){p.matcap&&(u.matcap.value=p.matcap)}function _(u,p){const v=t.get(p).light;u.referencePosition.value.setFromMatrixPosition(v.matrixWorld),u.nearDistance.value=v.shadow.camera.near,u.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function S0(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){const x=S.program;n.uniformBlockBinding(v,x)}function l(v,S){let x=i[v.id];x===void 0&&(g(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",u));const b=S.program;n.updateUBOMapping(v,b);const E=t.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function h(v){const S=d();v.__bindingPointIndex=S;const x=s.createBuffer(),b=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,b,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,x),x}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const S=i[v.id],x=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,C=x.length;E<C;E++){const A=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,y=A.length;M<y;M++){const R=A[M];if(m(R,E,M,b)===!0){const U=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let z=0;for(let V=0;V<N.length;V++){const X=N[V],J=_(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,U+z,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(v,S,x,b){const E=v.value,C=S+"_"+x;if(b[C]===void 0)return typeof E=="number"||typeof E=="boolean"?b[C]=E:b[C]=E.clone(),!0;{const A=b[C];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return b[C]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(v){const S=v.uniforms;let x=0;const b=16;for(let C=0,A=S.length;C<A;C++){const M=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,R=M.length;y<R;y++){const U=M[y],N=Array.isArray(U.value)?U.value:[U.value];for(let z=0,V=N.length;z<V;z++){const X=N[z],J=_(X),W=x%b,nt=W%J.boundary,it=W+nt;x+=nt,it!==0&&b-it<J.storage&&(x+=b-it),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=J.storage}}}const E=x%b;return E>0&&(x+=b-E),v.__size=x,v.__cache={},this}function _(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function u(v){const S=v.target;S.removeEventListener("dispose",u);const x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class w0{constructor(t={}){const{canvas:e=kh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let u=null,p=null;const v=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=Fn,this.toneMappingExposure=1;const x=this;let b=!1,E=0,C=0,A=null,M=-1,y=null;const R=new le,U=new le;let N=null;const z=new Et(0);let V=0,X=e.width,J=e.height,W=1,nt=null,it=null;const ht=new le(0,0,X,J),Dt=new le(0,0,X,J);let qt=!1;const j=new to;let Y=!1,ct=!1;this.transmissionResolutionScale=1;const at=new ie,bt=new ie,Nt=new L,Rt=new le,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function Bt(){return A===null?W:1}let D=n;function De(T,O){return e.getContext(T,O)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ga}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),D===null){const O="webgl2";if(D=De(O,T),D===null)throw De(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Yt,Xt,$,At,pt,P,w,B,Q,et,Z,Ct,mt,xt,jt,ot,yt,Ut,Ft,St,$t,Gt,he,F;function dt(){Yt=new Dp(D),Yt.init(),Gt=new m0(D,Yt),Xt=new Ep(D,Yt,t,Gt),$=new f0(D,Yt),Xt.reverseDepthBuffer&&f&&$.buffers.depth.setReversed(!0),At=new Fp(D),pt=new t0,P=new p0(D,Yt,$,pt,Xt,Gt,At),w=new Cp(x),B=new Ip(x),Q=new Vu(D),he=new bp(D,Q),et=new Up(D,Q,At,he),Z=new kp(D,et,Q,At),Ft=new Op(D,Xt,P),ot=new Ap(pt),Ct=new Qm(x,w,B,Yt,Xt,he,ot),mt=new y0(x,pt),xt=new n0,jt=new c0(Yt),Ut=new wp(x,w,B,$,Z,m,c),yt=new u0(x,Z,Xt),F=new S0(D,At,Xt,$),St=new Tp(D,Yt,At),$t=new Np(D,Yt,At),At.programs=Ct.programs,x.capabilities=Xt,x.extensions=Yt,x.properties=pt,x.renderLists=xt,x.shadowMap=yt,x.state=$,x.info=At}dt();const K=new x0(x,D);this.xr=K,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Yt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Yt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(X,J,!1))},this.getSize=function(T){return T.set(X,J)},this.setSize=function(T,O,G=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,J=O,e.width=Math.floor(T*W),e.height=Math.floor(O*W),G===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(X*W,J*W).floor()},this.setDrawingBufferSize=function(T,O,G){X=T,J=O,W=G,e.width=Math.floor(T*G),e.height=Math.floor(O*G),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(ht)},this.setViewport=function(T,O,G,H){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,O,G,H),$.viewport(R.copy(ht).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Dt)},this.setScissor=function(T,O,G,H){T.isVector4?Dt.set(T.x,T.y,T.z,T.w):Dt.set(T,O,G,H),$.scissor(U.copy(Dt).multiplyScalar(W).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(T){$.setScissorTest(qt=T)},this.setOpaqueSort=function(T){nt=T},this.setTransparentSort=function(T){it=T},this.getClearColor=function(T){return T.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,G=!0){let H=0;if(T){let k=!1;if(A!==null){const st=A.texture.format;k=st===$a||st===Ka||st===Ya}if(k){const st=A.texture.type,ft=st===Tn||st===ti||st===hs||st===Fi||st===Wa||st===Xa,vt=Ut.getClearColor(),wt=Ut.getClearAlpha(),Ot=vt.r,kt=vt.g,Pt=vt.b;ft?(g[0]=Ot,g[1]=kt,g[2]=Pt,g[3]=wt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ot,_[1]=kt,_[2]=Pt,_[3]=wt,D.clearBufferiv(D.COLOR,0,_))}else H|=D.COLOR_BUFFER_BIT}O&&(H|=D.DEPTH_BUFFER_BIT),G&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ut.dispose(),xt.dispose(),jt.dispose(),pt.dispose(),w.dispose(),B.dispose(),Z.dispose(),he.dispose(),F.dispose(),Ct.dispose(),K.dispose(),K.removeEventListener("sessionstart",lo),K.removeEventListener("sessionend",ho),zn.stop()};function tt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const T=At.autoReset,O=yt.enabled,G=yt.autoUpdate,H=yt.needsUpdate,k=yt.type;dt(),At.autoReset=T,yt.enabled=O,yt.autoUpdate=G,yt.needsUpdate=H,yt.type=k}function gt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function zt(T){const O=T.target;O.removeEventListener("dispose",zt),pe(O)}function pe(T){Te(T),pt.remove(T)}function Te(T){const O=pt.get(T).programs;O!==void 0&&(O.forEach(function(G){Ct.releaseProgram(G)}),T.isShaderMaterial&&Ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,G,H,k,st){O===null&&(O=oe);const ft=k.isMesh&&k.matrixWorld.determinant()<0,vt=Ll(T,O,G,H,k);$.setMaterial(H,ft);let wt=G.index,Ot=1;if(H.wireframe===!0){if(wt=et.getWireframeAttribute(G),wt===void 0)return;Ot=2}const kt=G.drawRange,Pt=G.attributes.position;let Zt=kt.start*Ot,ee=(kt.start+kt.count)*Ot;st!==null&&(Zt=Math.max(Zt,st.start*Ot),ee=Math.min(ee,(st.start+st.count)*Ot)),wt!==null?(Zt=Math.max(Zt,0),ee=Math.min(ee,wt.count)):Pt!=null&&(Zt=Math.max(Zt,0),ee=Math.min(ee,Pt.count));const ge=ee-Zt;if(ge<0||ge===1/0)return;he.setup(k,H,vt,G,wt);let me,Qt=St;if(wt!==null&&(me=Q.get(wt),Qt=$t,Qt.setIndex(me)),k.isMesh)H.wireframe===!0?($.setLineWidth(H.wireframeLinewidth*Bt()),Qt.setMode(D.LINES)):Qt.setMode(D.TRIANGLES);else if(k.isLine){let It=H.linewidth;It===void 0&&(It=1),$.setLineWidth(It*Bt()),k.isLineSegments?Qt.setMode(D.LINES):k.isLineLoop?Qt.setMode(D.LINE_LOOP):Qt.setMode(D.LINE_STRIP)}else k.isPoints?Qt.setMode(D.POINTS):k.isSprite&&Qt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Kn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const It=k._multiDrawStarts,we=k._multiDrawCounts,ne=k._multiDrawCount,Qe=wt?Q.get(wt).bytesPerElement:1,si=pt.get(H).currentProgram.getUniforms();for(let He=0;He<ne;He++)si.setValue(D,"_gl_DrawID",He),Qt.render(It[He]/Qe,we[He])}else if(k.isInstancedMesh)Qt.renderInstances(Zt,ge,k.count);else if(G.isInstancedBufferGeometry){const It=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,we=Math.min(G.instanceCount,It);Qt.renderInstances(Zt,ge,we)}else Qt.render(Zt,ge)};function re(T,O,G){T.transparent===!0&&T.side===Re&&T.forceSinglePass===!1?(T.side=Le,T.needsUpdate=!0,ms(T,O,G),T.side=On,T.needsUpdate=!0,ms(T,O,G),T.side=Re):ms(T,O,G)}this.compile=function(T,O,G=null){G===null&&(G=T),p=jt.get(G),p.init(O),S.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==G&&T.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const H=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const st=k.material;if(st)if(Array.isArray(st))for(let ft=0;ft<st.length;ft++){const vt=st[ft];re(vt,G,k),H.add(vt)}else re(st,G,k),H.add(st)}),p=S.pop(),H},this.compileAsync=function(T,O,G=null){const H=this.compile(T,O,G);return new Promise(k=>{function st(){if(H.forEach(function(ft){pt.get(ft).currentProgram.isReady()&&H.delete(ft)}),H.size===0){k(T);return}setTimeout(st,10)}Yt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Je=null;function fn(T){Je&&Je(T)}function lo(){zn.stop()}function ho(){zn.start()}const zn=new yl;zn.setAnimationLoop(fn),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(T){Je=T,K.setAnimationLoop(T),T===null?zn.stop():zn.start()},K.addEventListener("sessionstart",lo),K.addEventListener("sessionend",ho),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,O,A),p=jt.get(T,S.length),p.init(O),S.push(p),bt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(bt),ct=this.localClippingEnabled,Y=ot.init(this.clippingPlanes,ct),u=xt.get(T,v.length),u.init(),v.push(u),K.enabled===!0&&K.isPresenting===!0){const st=x.xr.getDepthSensingMesh();st!==null&&fr(st,O,-1/0,x.sortObjects)}fr(T,O,0,x.sortObjects),u.finish(),x.sortObjects===!0&&u.sort(nt,it),se=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,se&&Ut.addToRenderList(u,T),this.info.render.frame++,Y===!0&&ot.beginShadows();const G=p.state.shadowsArray;yt.render(G,T,O),Y===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=u.opaque,k=u.transmissive;if(p.setupLights(),O.isArrayCamera){const st=O.cameras;if(k.length>0)for(let ft=0,vt=st.length;ft<vt;ft++){const wt=st[ft];fo(H,k,T,wt)}se&&Ut.render(T);for(let ft=0,vt=st.length;ft<vt;ft++){const wt=st[ft];uo(u,T,wt,wt.viewport)}}else k.length>0&&fo(H,k,T,O),se&&Ut.render(T),uo(u,T,O);A!==null&&C===0&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(x,T,O),he.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],Y===!0&&ot.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?u=v[v.length-1]:u=null};function fr(T,O,G,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||j.intersectsSprite(T)){H&&Rt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(bt);const ft=Z.update(T),vt=T.material;vt.visible&&u.push(T,ft,vt,G,Rt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||j.intersectsObject(T))){const ft=Z.update(T),vt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Rt.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Rt.copy(ft.boundingSphere.center)),Rt.applyMatrix4(T.matrixWorld).applyMatrix4(bt)),Array.isArray(vt)){const wt=ft.groups;for(let Ot=0,kt=wt.length;Ot<kt;Ot++){const Pt=wt[Ot],Zt=vt[Pt.materialIndex];Zt&&Zt.visible&&u.push(T,ft,Zt,G,Rt.z,Pt)}}else vt.visible&&u.push(T,ft,vt,G,Rt.z,null)}}const st=T.children;for(let ft=0,vt=st.length;ft<vt;ft++)fr(st[ft],O,G,H)}function uo(T,O,G,H){const k=T.opaque,st=T.transmissive,ft=T.transparent;p.setupLightsView(G),Y===!0&&ot.setGlobalState(x.clippingPlanes,G),H&&$.viewport(R.copy(H)),k.length>0&&ps(k,O,G),st.length>0&&ps(st,O,G),ft.length>0&&ps(ft,O,G),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function fo(T,O,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new an(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Sn:Tn,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const st=p.state.transmissionRenderTarget[H.id],ft=H.viewport||R;st.setSize(ft.z*x.transmissionResolutionScale,ft.w*x.transmissionResolutionScale);const vt=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(z),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),se&&Ut.render(G);const wt=x.toneMapping;x.toneMapping=Fn;const Ot=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),Y===!0&&ot.setGlobalState(x.clippingPlanes,H),ps(T,G,H),P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Pt=0,Zt=O.length;Pt<Zt;Pt++){const ee=O[Pt],ge=ee.object,me=ee.geometry,Qt=ee.material,It=ee.group;if(Qt.side===Re&&ge.layers.test(H.layers)){const we=Qt.side;Qt.side=Le,Qt.needsUpdate=!0,po(ge,G,H,me,Qt,It),Qt.side=we,Qt.needsUpdate=!0,kt=!0}}kt===!0&&(P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st))}x.setRenderTarget(vt),x.setClearColor(z,V),Ot!==void 0&&(H.viewport=Ot),x.toneMapping=wt}function ps(T,O,G){const H=O.isScene===!0?O.overrideMaterial:null;for(let k=0,st=T.length;k<st;k++){const ft=T[k],vt=ft.object,wt=ft.geometry,Ot=H===null?ft.material:H,kt=ft.group;vt.layers.test(G.layers)&&po(vt,O,G,wt,Ot,kt)}}function po(T,O,G,H,k,st){T.onBeforeRender(x,O,G,H,k,st),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(x,O,G,H,T,st),k.transparent===!0&&k.side===Re&&k.forceSinglePass===!1?(k.side=Le,k.needsUpdate=!0,x.renderBufferDirect(G,O,H,k,T,st),k.side=On,k.needsUpdate=!0,x.renderBufferDirect(G,O,H,k,T,st),k.side=Re):x.renderBufferDirect(G,O,H,k,T,st),T.onAfterRender(x,O,G,H,k,st)}function ms(T,O,G){O.isScene!==!0&&(O=oe);const H=pt.get(T),k=p.state.lights,st=p.state.shadowsArray,ft=k.state.version,vt=Ct.getParameters(T,k.state,st,O,G),wt=Ct.getProgramCacheKey(vt);let Ot=H.programs;H.environment=T.isMeshStandardMaterial?O.environment:null,H.fog=O.fog,H.envMap=(T.isMeshStandardMaterial?B:w).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",zt),Ot=new Map,H.programs=Ot);let kt=Ot.get(wt);if(kt!==void 0){if(H.currentProgram===kt&&H.lightsStateVersion===ft)return go(T,vt),kt}else vt.uniforms=Ct.getUniforms(T),T.onBeforeCompile(vt,x),kt=Ct.acquireProgram(vt,wt),Ot.set(wt,kt),H.uniforms=vt.uniforms;const Pt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pt.clippingPlanes=ot.uniform),go(T,vt),H.needsLights=Dl(T),H.lightsStateVersion=ft,H.needsLights&&(Pt.ambientLightColor.value=k.state.ambient,Pt.lightProbe.value=k.state.probe,Pt.directionalLights.value=k.state.directional,Pt.directionalLightShadows.value=k.state.directionalShadow,Pt.spotLights.value=k.state.spot,Pt.spotLightShadows.value=k.state.spotShadow,Pt.rectAreaLights.value=k.state.rectArea,Pt.ltc_1.value=k.state.rectAreaLTC1,Pt.ltc_2.value=k.state.rectAreaLTC2,Pt.pointLights.value=k.state.point,Pt.pointLightShadows.value=k.state.pointShadow,Pt.hemisphereLights.value=k.state.hemi,Pt.directionalShadowMap.value=k.state.directionalShadowMap,Pt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Pt.spotShadowMap.value=k.state.spotShadowMap,Pt.spotLightMatrix.value=k.state.spotLightMatrix,Pt.spotLightMap.value=k.state.spotLightMap,Pt.pointShadowMap.value=k.state.pointShadowMap,Pt.pointShadowMatrix.value=k.state.pointShadowMatrix),H.currentProgram=kt,H.uniformsList=null,kt}function mo(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=Qs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function go(T,O){const G=pt.get(T);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Ll(T,O,G,H,k){O.isScene!==!0&&(O=oe),P.resetTextureUnits();const st=O.fog,ft=H.isMeshStandardMaterial?O.environment:null,vt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ki,wt=(H.isMeshStandardMaterial?B:w).get(H.envMap||ft),Ot=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,kt=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pt=!!G.morphAttributes.position,Zt=!!G.morphAttributes.normal,ee=!!G.morphAttributes.color;let ge=Fn;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ge=x.toneMapping);const me=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qt=me!==void 0?me.length:0,It=pt.get(H),we=p.state.lights;if(Y===!0&&(ct===!0||T!==y)){const Ue=T===y&&H.id===M;ot.setState(H,T,Ue)}let ne=!1;H.version===It.__version?(It.needsLights&&It.lightsStateVersion!==we.state.version||It.outputColorSpace!==vt||k.isBatchedMesh&&It.batching===!1||!k.isBatchedMesh&&It.batching===!0||k.isBatchedMesh&&It.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&It.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&It.instancing===!1||!k.isInstancedMesh&&It.instancing===!0||k.isSkinnedMesh&&It.skinning===!1||!k.isSkinnedMesh&&It.skinning===!0||k.isInstancedMesh&&It.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&It.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&It.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&It.instancingMorph===!1&&k.morphTexture!==null||It.envMap!==wt||H.fog===!0&&It.fog!==st||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==ot.numPlanes||It.numIntersection!==ot.numIntersection)||It.vertexAlphas!==Ot||It.vertexTangents!==kt||It.morphTargets!==Pt||It.morphNormals!==Zt||It.morphColors!==ee||It.toneMapping!==ge||It.morphTargetsCount!==Qt)&&(ne=!0):(ne=!0,It.__version=H.version);let Qe=It.currentProgram;ne===!0&&(Qe=ms(H,O,k));let si=!1,He=!1,Wi=!1;const ue=Qe.getUniforms(),Ye=It.uniforms;if($.useProgram(Qe.program)&&(si=!0,He=!0,Wi=!0),H.id!==M&&(M=H.id,He=!0),si||y!==T){$.buffers.depth.getReversed()?(at.copy(T.projectionMatrix),zh(at),Vh(at),ue.setValue(D,"projectionMatrix",at)):ue.setValue(D,"projectionMatrix",T.projectionMatrix),ue.setValue(D,"viewMatrix",T.matrixWorldInverse);const Be=ue.map.cameraPosition;Be!==void 0&&Be.setValue(D,Nt.setFromMatrixPosition(T.matrixWorld)),Xt.logarithmicDepthBuffer&&ue.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ue.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,He=!0,Wi=!0)}if(k.isSkinnedMesh){ue.setOptional(D,k,"bindMatrix"),ue.setOptional(D,k,"bindMatrixInverse");const Ue=k.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),ue.setValue(D,"boneTexture",Ue.boneTexture,P))}k.isBatchedMesh&&(ue.setOptional(D,k,"batchingTexture"),ue.setValue(D,"batchingTexture",k._matricesTexture,P),ue.setOptional(D,k,"batchingIdTexture"),ue.setValue(D,"batchingIdTexture",k._indirectTexture,P),ue.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&ue.setValue(D,"batchingColorTexture",k._colorsTexture,P));const Ke=G.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&Ft.update(k,G,Qe),(He||It.receiveShadow!==k.receiveShadow)&&(It.receiveShadow=k.receiveShadow,ue.setValue(D,"receiveShadow",k.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ye.envMap.value=wt,Ye.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&O.environment!==null&&(Ye.envMapIntensity.value=O.environmentIntensity),He&&(ue.setValue(D,"toneMappingExposure",x.toneMappingExposure),It.needsLights&&Il(Ye,Wi),st&&H.fog===!0&&mt.refreshFogUniforms(Ye,st),mt.refreshMaterialUniforms(Ye,H,W,J,p.state.transmissionRenderTarget[T.id]),Qs.upload(D,mo(It),Ye,P)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Qs.upload(D,mo(It),Ye,P),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ue.setValue(D,"center",k.center),ue.setValue(D,"modelViewMatrix",k.modelViewMatrix),ue.setValue(D,"normalMatrix",k.normalMatrix),ue.setValue(D,"modelMatrix",k.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ue=H.uniformsGroups;for(let Be=0,pr=Ue.length;Be<pr;Be++){const Vn=Ue[Be];F.update(Vn,Qe),F.bind(Vn,Qe)}}return Qe}function Il(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Dl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,O,G){pt.get(T.texture).__webglTexture=O,pt.get(T.depthTexture).__webglTexture=G;const H=pt.get(T);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){const G=pt.get(T);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};const Ul=D.createFramebuffer();this.setRenderTarget=function(T,O=0,G=0){A=T,E=O,C=G;let H=!0,k=null,st=!1,ft=!1;if(T){const wt=pt.get(T);if(wt.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(wt.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(wt.__hasExternalTextures)P.rebindTextures(T,pt.get(T.texture).__webglTexture,pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Pt=T.depthTexture;if(wt.__boundDepthTexture!==Pt){if(Pt!==null&&pt.has(Pt)&&(T.width!==Pt.image.width||T.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Ot=T.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(ft=!0);const kt=pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?k=kt[O][G]:k=kt[O],st=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?k=pt.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?k=kt[G]:k=kt,R.copy(T.viewport),U.copy(T.scissor),N=T.scissorTest}else R.copy(ht).multiplyScalar(W).floor(),U.copy(Dt).multiplyScalar(W).floor(),N=qt;if(G!==0&&(k=Ul),$.bindFramebuffer(D.FRAMEBUFFER,k)&&H&&$.drawBuffers(T,k),$.viewport(R),$.scissor(U),$.setScissorTest(N),st){const wt=pt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,G)}else if(ft){const wt=pt.get(T.texture),Ot=O;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.__webglTexture,G,Ot)}else if(T!==null&&G!==0){const wt=pt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wt.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(T,O,G,H,k,st,ft){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){$.bindFramebuffer(D.FRAMEBUFFER,vt);try{const wt=T.texture,Ot=wt.format,kt=wt.type;if(!Xt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&G>=0&&G<=T.height-k&&D.readPixels(O,G,H,k,Gt.convert(Ot),Gt.convert(kt),st)}finally{const wt=A!==null?pt.get(A).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(T,O,G,H,k,st,ft){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){const wt=T.texture,Ot=wt.format,kt=wt.type;if(!Xt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-H&&G>=0&&G<=T.height-k){$.bindFramebuffer(D.FRAMEBUFFER,vt);const Pt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.bufferData(D.PIXEL_PACK_BUFFER,st.byteLength,D.STREAM_READ),D.readPixels(O,G,H,k,Gt.convert(Ot),Gt.convert(kt),0);const Zt=A!==null?pt.get(A).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,Zt);const ee=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Bh(D,ee,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,st),D.deleteBuffer(Pt),D.deleteSync(ee),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,G=0){T.isTexture!==!0&&(Kn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);const H=Math.pow(2,-G),k=Math.floor(T.image.width*H),st=Math.floor(T.image.height*H),ft=O!==null?O.x:0,vt=O!==null?O.y:0;P.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,ft,vt,k,st),$.unbindTexture()};const Nl=D.createFramebuffer(),Fl=D.createFramebuffer();this.copyTextureToTexture=function(T,O,G=null,H=null,k=0,st=null){T.isTexture!==!0&&(Kn("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1],O=arguments[2],st=arguments[3]||0,G=null),st===null&&(k!==0?(Kn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=k,k=0):st=0);let ft,vt,wt,Ot,kt,Pt,Zt,ee,ge;const me=T.isCompressedTexture?T.mipmaps[st]:T.image;if(G!==null)ft=G.max.x-G.min.x,vt=G.max.y-G.min.y,wt=G.isBox3?G.max.z-G.min.z:1,Ot=G.min.x,kt=G.min.y,Pt=G.isBox3?G.min.z:0;else{const Ke=Math.pow(2,-k);ft=Math.floor(me.width*Ke),vt=Math.floor(me.height*Ke),T.isDataArrayTexture?wt=me.depth:T.isData3DTexture?wt=Math.floor(me.depth*Ke):wt=1,Ot=0,kt=0,Pt=0}H!==null?(Zt=H.x,ee=H.y,ge=H.z):(Zt=0,ee=0,ge=0);const Qt=Gt.convert(O.format),It=Gt.convert(O.type);let we;O.isData3DTexture?(P.setTexture3D(O,0),we=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),we=D.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),we=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const ne=D.getParameter(D.UNPACK_ROW_LENGTH),Qe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),si=D.getParameter(D.UNPACK_SKIP_PIXELS),He=D.getParameter(D.UNPACK_SKIP_ROWS),Wi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pt);const ue=T.isDataArrayTexture||T.isData3DTexture,Ye=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const Ke=pt.get(T),Ue=pt.get(O),Be=pt.get(Ke.__renderTarget),pr=pt.get(Ue.__renderTarget);$.bindFramebuffer(D.READ_FRAMEBUFFER,Be.__webglFramebuffer),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,pr.__webglFramebuffer);for(let Vn=0;Vn<wt;Vn++)ue&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pt.get(T).__webglTexture,k,Pt+Vn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pt.get(O).__webglTexture,st,ge+Vn)),D.blitFramebuffer(Ot,kt,ft,vt,Zt,ee,ft,vt,D.DEPTH_BUFFER_BIT,D.NEAREST);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||pt.has(T)){const Ke=pt.get(T),Ue=pt.get(O);$.bindFramebuffer(D.READ_FRAMEBUFFER,Nl),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fl);for(let Be=0;Be<wt;Be++)ue?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ke.__webglTexture,k,Pt+Be):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ke.__webglTexture,k),Ye?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.__webglTexture,st,ge+Be):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ue.__webglTexture,st),k!==0?D.blitFramebuffer(Ot,kt,ft,vt,Zt,ee,ft,vt,D.COLOR_BUFFER_BIT,D.NEAREST):Ye?D.copyTexSubImage3D(we,st,Zt,ee,ge+Be,Ot,kt,ft,vt):D.copyTexSubImage2D(we,st,Zt,ee,Ot,kt,ft,vt);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ye?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(we,st,Zt,ee,ge,ft,vt,wt,Qt,It,me.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(we,st,Zt,ee,ge,ft,vt,wt,Qt,me.data):D.texSubImage3D(we,st,Zt,ee,ge,ft,vt,wt,Qt,It,me):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,st,Zt,ee,ft,vt,Qt,It,me.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,st,Zt,ee,me.width,me.height,Qt,me.data):D.texSubImage2D(D.TEXTURE_2D,st,Zt,ee,ft,vt,Qt,It,me);D.pixelStorei(D.UNPACK_ROW_LENGTH,ne),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Qe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,si),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wi),st===0&&O.generateMipmaps&&D.generateMipmap(we),$.unbindTexture()},this.copyTextureToTexture3D=function(T,O,G=null,H=null,k=0){return T.isTexture!==!0&&(Kn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,T=arguments[2],O=arguments[3],k=arguments[4]||0),Kn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,G,H,k)},this.initRenderTarget=function(T){pt.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),$.unbindTexture()},this.resetState=function(){E=0,C=0,A=null,$.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}const El={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class fs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const b0=new ao(-1,1,1,-1,0,1);class T0 extends de{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}}const E0=new T0;class Al{constructor(t){this._mesh=new I(E0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,b0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class A0 extends fs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=sr.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Al(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Rc extends fs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class C0 extends fs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class R0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new A0(El),this.copyPass.material.blending=yn,this.clock=new Bu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Rc!==void 0&&(a instanceof Rc?n=!0:a instanceof C0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class P0 extends fs{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Et}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const L0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Vi extends fs{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Et(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,a,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new an(r,a,{type:Sn});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const m=new an(r,a,{type:Sn});m.texture.name="UnrealBloomPass.v"+d,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}const o=L0;this.highPassUniforms=sr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=El;this.copyUniforms=sr.clone(h.uniforms),this.blendMaterial=new Oe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ls,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Et,this.oldClearAlpha=1,this.basic=new xe,this.fsQuad=new Al(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Vi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Vi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Oe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Oe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Vi.BlurDirectionX=new rt(1,0);Vi.BlurDirectionY=new rt(0,1);class I0 extends hl{constructor(){super();const t=new lt;t.deleteAttribute("uv");const e=new q({side:Le}),n=new q,i=new cr(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new I(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new I(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new I(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new I(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new I(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new I(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new I(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const f=new I(t,bi(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const m=new I(t,bi(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);const g=new I(t,bi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new I(t,bi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const u=new I(t,bi(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const p=new I(t,bi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function bi(s){const t=new xe;return t.color.setScalar(s),t}const Un=[{id:"copper",name:"Mystic Copper",hex:"#b0512a",accent:"#ecc596",seat:"#5f351d",rim:"#1f2328"},{id:"white",name:"Moonstone White",hex:"#dfdace",accent:"#8a6240",seat:"#472a19",rim:"#232629"},{id:"red",name:"Jasper Red",hex:"#921f25",accent:"#dab684",seat:"#3e2518",rim:"#1e2124"}],Pc={id:"full-story",code:"FULL STORY MODE",title:"The Last Letter to Kanchenjunga",durationLabel:"~3 HR FULL JOURNEY",location:"Batasia Loop → Ghoom → Happy Valley → Chowrasta → Hill Cart Rd → Tiger Hill",elevation:"2,120 m → 2,590 m",length:8400,roadWidth:8.8,trafficCount:16,seed:2026,totalPostcards:12,zones:[{at:0,name:"Batasia Loop",elev:"2,120 m",mood:"dawn",bikeHint:"jawa",note:"Dawn Whistle of the Toy Train"},{at:.17,name:"Ghoom Monastery",elev:"2,258 m",mood:"mist",bikeHint:"jawa",note:"Butter Lamps & Prayer Wheels"},{at:.34,name:"Happy Valley Tea Estate",elev:"2,040 m",mood:"mist",bikeHint:"mtb",note:"Rain Over Emerald Terraces"},{at:.54,name:"Chowrasta Mall Road",elev:"2,140 m",mood:"midday",bikeHint:"jawa",note:"Echoes of the Old Bazaar"},{at:.72,name:"Hill Cart Switchbacks",elev:"2,360 m",mood:"golden",bikeHint:"jawa",note:"Copper Light on Kanchenjunga"},{at:.87,name:"Tiger Hill Ridge",elev:"2,590 m",mood:"dusk",bikeHint:"jawa",note:"The Last Letter at Sunset"}],openingLine:{speaker:"aarav",text:"Five years away, and Darjeeling still smells of pine smoke and wet slate. Dada's wax-sealed letter has to reach Tiger Hill before the last light leaves Kanchenjunga."},beats:[{at:.015,speaker:"pema",duration:7,text:"Aarav? Tenzing Dada's boy! Take hot masala chai before you climb—listen to that toy train whistle echoing across Batasia Loop."},{at:.06,speaker:"aarav",duration:6.4,text:"The Jawa 42 Bobber settles right into the hairpins. Look at those Lung Ta prayer flags whipping hard against the dawn."},{at:.11,speaker:"pema",duration:6,text:"Watch the outer bend—last night's drizzle loosened a few slate boulders! Honk your horn if mountain goats wander onto the edge."},{at:.17,speaker:"lama",duration:6.8,text:"Welcome to Ghoom, young traveler. The morning butter lamps are warm. Let me read the first line stamped beneath Tenzing's wax seal…"},{at:.22,speaker:"lama",duration:7.2,text:"'When the bell tolls through the fog, follow the green terraces where my brother first planted tea.' Monsoon mist is thickening ahead—ride with calm hands."},{at:.28,speaker:"aarav",duration:6.4,text:"Raindrops streaking off the visor. You can press B anytime if you want to take the narrow tea-garden stretches on the Trail MTB."},{at:.34,speaker:"maya",duration:7,text:"Aarav! Happy Valley got soaked overnight. Watch for slick mud puddles, fallen pine logs, and wet slate rocks across the tea terraces."},{at:.4,speaker:"aarav",duration:6.2,text:"Smells like crushed tea leaves and wet cedar. Every ridge holds another piece of Dada's story."},{at:.46,speaker:"maya",duration:7.2,text:"In '68, the hillside gave way below Observatory Hill. Tenzing didn't just drive the DHR locomotive—he carried lantern warnings straight through the storm."},{at:.52,speaker:"maya",duration:6.4,text:"The rain's breaking above Chowrasta! Look up—there's blue sky opening behind the ridge."},{at:.57,speaker:"bikram",duration:6.8,text:"Ey, Aarav! Pull smooth past Mall Road—road crews left striped barricades and fresh speed breakers near the old clock tower bend."},{at:.63,speaker:"aarav",duration:6,text:"The bike feels alive on dry slate now. Every postcard I pick up has another handwriting note from Dada's railway logbook."},{at:.68,speaker:"bikram",duration:6.4,text:"You're hitting Hill Cart Road next. Steep climb, clean asphalt, and golden hour is rolling in early across the valley!"},{at:.74,speaker:"subba",duration:6.8,text:"Aarav—can you hear me over those twin exhausts? This is Mr. Subba up at Tiger Hill. Kanchenjunga just caught first copper light!"},{at:.79,speaker:"aarav",duration:6.2,text:"Never seen the mountains glow like that… rose gold over a sea of clouds. Twin pipes singing off the cliff wall."},{at:.85,speaker:"subba",duration:6.8,text:"Mind the evening Sumo taxis coming down fast with market crates! Watch the hairpin landslide markers above 2,400 metres."},{at:.9,speaker:"aarav",duration:6,text:"Alpenglow dusk settling across the Five Treasures. The observatory dome lanterns are glowing right up ahead."},{at:.95,speaker:"subba",duration:6.4,text:"Bring it home, Aarav. Your grandfather waited forty winters for this letter to reach the ridge."}],epilogue:{speaker:"subba",text:"Tenzing sealed this the morning the skies cleared after the great rains: 'Tell my grandson the mountains don't keep us small—they teach us how wide the world can be. Come back whenever the city makes you forget the sound of wind in the pines.' Look up, Aarav. Kanchenjunga is glowing for both of you."}},je=[{id:"jawa",name:"Jawa 42 Bobber",short:"Jawa 42",spec:"334cc Cruiser · 165 km/h",maxSpeed:46,accel:16.8,boostAccel:24,snowGrip:.78,hasEngine:!0,pitchMul:1},{id:"himalayan",name:"Himalayan 450",short:"Himalayan 450",spec:"452cc Adventure · 178 km/h",maxSpeed:49.5,accel:18.2,boostAccel:26,snowGrip:.96,hasEngine:!0,pitchMul:.88},{id:"interceptor",name:"Interceptor 650",short:"Interceptor 650",spec:"648cc Twin · 205 km/h",maxSpeed:57,accel:21.5,boostAccel:30,snowGrip:.72,hasEngine:!0,pitchMul:1.24},{id:"mtb",name:"Trail MTB 29",short:"Trail MTB",spec:'29" Full-Susp · 100 km/h',maxSpeed:28,accel:9.8,boostAccel:14.5,snowGrip:.86,hasEngine:!1,pitchMul:1}],Ei=[{id:"shimla",name:"Shimla",region:"Himachal Pradesh",subtitle:"Mall Road Night · Jakhoo Pines · The Ridge",altMin:1980,altMax:2455,roadLabel:"SHIMLA MALL RIDGE",snow:.12,seed:1864,hasTowns:!0,terrainPalette:{base:"#9ab09e",edge:"#47463d",mid:"#2a4734",high:"#182b24",far:"#22313b",treeColors:["#13291e","#193524","#1f3e2a","#162f28","#23422f"],bushColor:"#254230",peakRock:"#263247",peakSnow:"#c2d0de",ridgeBot:"#18242e",ridgeTop:"#314454"}},{id:"darjeeling",name:"Darjeeling",region:"West Bengal",subtitle:"Tea Gardens · Ghoom Bazaar · Kanchenjunga",altMin:1380,altMax:2590,roadLabel:"DARJEELING RIDGE",snow:0,seed:1881,hasTowns:!0,terrainPalette:{base:"#bfd0ac",edge:"#5f5440",mid:"#3f6934",high:"#223b26",far:"#34483f",treeColors:["#193722","#1f4328","#274f2d","#2c5832","#1c3c29"],bushColor:"#356129",peakRock:"#2d3a52",peakSnow:"#d4dde6",ridgeBot:"#213634",ridgeTop:"#3e5a49"}},{id:"manali",name:"Manali",region:"Himachal Pradesh",subtitle:"Solang Snow Highway · Deodar Pines · Rohtang Pass",altMin:2050,altMax:3978,roadLabel:"ROHTANG SNOW PASS",snow:1,seed:2050,hasTowns:!0,terrainPalette:{base:"#e4ecf2",edge:"#525b66",mid:"#cfdbe6",high:"#e7f0f8",far:"#9db1c4",treeColors:["#b9cad6","#cad9e4","#9fb3c2","#dce7ef","#8ea6b8"],bushColor:"#d9e5ee",peakRock:"#344358",peakSnow:"#eaf2f8",ridgeBot:"#46586e",ridgeTop:"#b7cad9"}},{id:"ladakh",name:"Ladakh",region:"Leh Highway",subtitle:"Khardung La 5,359 m · Ochre Canyons · Open Sky",altMin:3524,altMax:5359,roadLabel:"KHARDUNG LA PASS",snow:0,seed:5359,hasTowns:!1,terrainPalette:{base:"#d9bc94",edge:"#6b533b",mid:"#b58d60",high:"#8a684a",far:"#6b5d54",treeColors:["#6e6145","#5a523b","#7d6b4b","#524b38","#877250"],bushColor:"#7c6a4a",peakRock:"#634f44",peakSnow:"#e5ddd2",ridgeBot:"#4a3d34",ridgeTop:"#9c7d5e"}}],tr=[{id:"day",label:"DAY"},{id:"golden",label:"GOLDEN"},{id:"night",label:"NIGHT"}];function Lc(s="shimla",t="night"){const e=s==="manali",n=s==="ladakh",i=s==="shimla";return t==="night"?{id:"night",label:e?"Snow Night · -4°C":n?"Starry Pass · -6°C":i?"Shimla Night · 6°C":"Hill Night · 7°C",zenithColor:i?"#040a16":"#050b18",horizonColor:e?"#1a2d4a":i?"#1d2842":"#142038",sunColor:i?"#b8ccf0":"#a6c4f0",sunGlow:i?"#5c7fb8":"#5278b0",sunDir:[-.45,.52,-.72],sunIntensity:e?.78:i?.72:.56,ambientColor:e?"#2a3d5a":i?"#26344d":"#1c2a42",ambientIntensity:e?.62:i?.58:.44,hemiSky:e?"#526f99":i?"#4a648a":"#2f4569",hemiGround:e?"#2a3848":i?"#1e2420":"#111820",hemiIntensity:e?.78:i?.72:.48,fogColor:e?"#1b2b42":i?"#162033":"#0f192b",fogDensity:e?.0046:i?.0036:.0038,cloudColor:"#364d70",rain:0,snow:e?1:i?.14:0,night:1,exposure:e?1.12:i?1.14:1.02,snowTint:"#8da9cc",headlightOn:!0,envIntensity:e?.42:i?.4:.28,musicMode:"night"}:t==="golden"?{id:"golden",label:e?"Snow Sunset · 1°C":n?"Sunset Pass · 6°C":"Golden Hour · 12°C",zenithColor:n?"#223b66":"#2b4466",horizonColor:e?"#f0a67c":"#f29e5e",sunColor:"#ffcb8a",sunGlow:"#ff8a48",sunDir:[.72,.16,-.68],sunIntensity:2.75,ambientColor:"#9c7864",ambientIntensity:.78,hemiSky:"#f2b88f",hemiGround:e?"#6e7f91":"#3d3326",hemiIntensity:.92,fogColor:e?"#d4a699":"#d69d78",fogDensity:.0034,cloudColor:"#f7c8a6",rain:0,snow:e?.6:0,night:0,exposure:1.08,snowTint:"#ffd8ba",headlightOn:!0,envIntensity:.88,musicMode:"golden"}:{id:"day",label:e?"Snow Day · -1°C":n?"Clear Sky · 11°C":"Morning · 14°C",zenithColor:e?"#2f6ea8":n?"#1c569e":"#2a6096",horizonColor:e?"#dceaf5":n?"#cfe0eb":"#d5e0e6",sunColor:"#fff5e2",sunGlow:"#ffd89e",sunDir:[.54,.62,-.58],sunIntensity:e?2.85:2.65,ambientColor:e?"#b3cce0":"#94b2cc",ambientIntensity:e?.94:.84,hemiSky:e?"#e0eef8":"#cfe0f0",hemiGround:e?"#9eb2c4":"#3b4e38",hemiIntensity:e?1.15:.98,fogColor:e?"#d5e4ef":n?"#c9d7e0":"#c6d4db",fogDensity:e?.0032:n?.0022:.0032,cloudColor:"#f2f7fb",rain:0,snow:e?.85:0,night:0,exposure:e?1.04:1.06,snowTint:"#eef5fa",headlightOn:e,envIntensity:e?.92:.78,musicMode:"dawn"}}const qs=[{id:"hindi_rain",title:"Yaadon Ki Baarish",lang:"HINDI",mood:"piano",subtitle:"Emotional Ballad · Kolkata Rain & Memories",bpm:74,scale:[220,246.94,261.63,293.66,329.63,392,440],chords:[[110,164.81,220],[87.31,130.81,174.61],[130.81,196,261.63],[98,146.83,196]],lead:[4,3,2,1,2,3,4,-1,5,4,2,1,0,-1,2,3],madal:!1,guitar:!0,strings:!0},{id:"nepali_dawn",title:"Darjeeling Ko Bihana",lang:"NEPALI",mood:"dawn",subtitle:"Himalayan Folk · Batasia Loop & Morning",bpm:96,scale:[293.66,329.63,392,440,493.88,587.33],chords:[[146.83,220,293.66],[123.47,185,246.94],[98,146.83,196],[110,164.81,220]],lead:[0,2,3,4,3,2,3,5,4,3,2,0,2,3,2,-1],madal:!0,guitar:!0,strings:!1},{id:"nepali_tea",title:"Chiya Bari Ko Haawa",lang:"NEPALI",mood:"exploration",subtitle:"Tea-Garden Flute · Happy Valley & Ghoom",bpm:88,scale:[261.63,293.66,329.63,392,440,523.25],chords:[[130.81,196,261.63],[110,164.81,220],[87.31,130.81,174.61],[98,146.83,196]],lead:[2,3,4,5,4,3,2,-1,3,2,1,0,1,2,3,-1],madal:!0,guitar:!0,strings:!0},{id:"hindi_mist",title:"Dhundh Ke Paar",lang:"HINDI",mood:"suspense",subtitle:"Mystery Score · Fog & Secret Clues",bpm:78,scale:[196,207.65,246.94,261.63,293.66,311.13,392],chords:[[98,146.83,196],[103.83,155.56,207.65],[87.31,130.81,174.61],[98,146.83,196]],lead:[0,1,0,-1,2,3,2,-1,4,3,1,0,-1,1,0,-1],madal:!1,guitar:!1,strings:!0},{id:"hindi_night",title:"Raat Ka Musafir",lang:"HINDI",mood:"intense",subtitle:"Night Ride Drive · Rain & Thunder",bpm:108,scale:[164.81,196,220,246.94,293.66,329.63],chords:[[82.41,123.47,164.81],[65.41,98,130.81],[73.42,110,146.83],[61.74,92.5,123.47]],lead:[0,2,3,4,5,4,3,2,0,-1,3,4,5,-1,4,2],madal:!0,guitar:!0,strings:!0},{id:"nepali_finale",title:"Kanchenjunga Sunrise",lang:"NEPALI · HINDI",mood:"ending",subtitle:"Orchestral Anthem · Tiger Hill Finale",bpm:84,scale:[329.63,369.99,392,440,493.88,587.33,659.25],chords:[[130.81,196,261.63],[98,146.83,196],[110,164.81,220],[146.83,220,293.66]],lead:[0,2,4,5,6,5,4,-1,3,4,5,4,2,3,4,-1],madal:!0,guitar:!0,strings:!0}],D0={piano:"hindi_rain",dawn:"nepali_dawn",morning:"nepali_dawn",daytime:"nepali_tea",exploration:"nepali_tea",mist:"hindi_mist",suspense:"hindi_mist",night:"hindi_night",intense:"hindi_night",golden:"nepali_finale",ending:"nepali_finale"};class U0{constructor(){this.ctx=null,this.out=null,this.padGain=null,this.padOscs=[],this.timer=null,this.mode="dawn",this.trackIndex=1,this.manualOverride=!1,this.volume=.68,this.duck=1,this.duckTarget=1,this.muted=!1,this.stepIdx=0,this.customAudioEl=null,this.customHomeUrl=null,this.customActive=!1,this.onTrackChange=null,this.noiseBuf=null}setCustomHomeSong(t,e="Custom Home Music"){if(!t)return;this.customAudioEl&&(this.customAudioEl.pause(),this.customAudioEl.src="");const n=new Audio(t);n.loop=!0,n.volume=this.muted?0:Math.min(1,this.volume*this.duck),this.customAudioEl=n,this.customHomeUrl=t,this.customHomeLabel=e,this.customActive=!0,n.play().catch(()=>{}),this.padGain&&this.ctx&&this.padGain.gain.setTargetAtTime(0,this.ctx.currentTime,.25),this.onTrackChange&&this.onTrackChange({id:"custom_home",lang:"CUSTOM",title:e})}resumeCustomIfPaused(t=!1){t&&this.customAudioEl&&this.customHomeUrl&&(this.customActive=!0,this.padGain&&this.ctx&&this.padGain.gain.setTargetAtTime(0,this.ctx.currentTime,.25)),this.customActive&&this.customAudioEl&&!this.muted&&this.customAudioEl.play().catch(()=>{})}stopCustomSong(){this.customActive=!1,this.customAudioEl&&(this.customAudioEl.pause(),this.customAudioEl.currentTime=0),this.padGain&&this.ctx&&this.padGain.gain.setTargetAtTime(.048,this.ctx.currentTime,.35)}async tryLoadPublicHomeSong(){return this.customHomeUrl?(this.resumeCustomIfPaused(),!0):!1}attach(t,e){if(this.ctx)return;this.ctx=t,this.out=t.createGain(),this.out.gain.value=this.muted?0:this.volume,this.out.connect(e);const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=540,this.padFilt=n,this.padGain=t.createGain(),this.padGain.gain.value=.048,n.connect(this.padGain),this.padGain.connect(this.out);for(let a=0;a<3;a++){const o=t.createOscillator();o.type=a===0?"sine":"triangle",o.frequency.value=146.83*(a===0?1:a===1?1.5:2),o.connect(n),o.start(),this.padOscs.push(o)}const i=t.sampleRate*.5;this.noiseBuf=t.createBuffer(1,i,t.sampleRate);const r=this.noiseBuf.getChannelData(0);for(let a=0;a<i;a++)r[a]=Math.random()*2-1;this._startSequencer()}currentTrack(){return qs[this.trackIndex]||qs[0]}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.out&&this.ctx&&this.out.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.08),this.customAudioEl&&(this.customAudioEl.volume=this.muted?0:this.volume*this.duck)}setMuted(t){this.muted=t,this.out&&this.ctx&&this.out.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.06),this.customAudioEl&&(this.customAudioEl.volume=t?0:this.volume*this.duck,t?this.customAudioEl.pause():this.customActive&&this.customAudioEl.play().catch(()=>{}))}setDialogueDuck(t){this.duckTarget=t?.25:1,this.padGain&&this.ctx&&!this.customActive&&this.padGain.gain.setTargetAtTime(t?.018:.048,this.ctx.currentTime,.35),this.customAudioEl&&(this.customAudioEl.volume=this.muted?0:this.volume*(t?.25:1))}nextTrack(){return this.manualOverride=!0,this.trackIndex=(this.trackIndex+1)%qs.length,this._applyTrack(),this.currentTrack()}setMode(t){if(this.mode===t&&!this.manualOverride||(this.mode=t,this.manualOverride))return;const e=D0[t]||"nepali_dawn",n=qs.findIndex(i=>i.id===e);n>=0&&n!==this.trackIndex&&(this.trackIndex=n,this._applyTrack())}_applyTrack(){const t=this.currentTrack();if(this.stepIdx=0,this.ctx&&this.padOscs.length===3){const e=t.chords[0],n=this.ctx.currentTime;for(let i=0;i<3;i++)this.padOscs[i].frequency.setTargetAtTime(e[i],n,.85);this.padFilt.frequency.setTargetAtTime(t.mood==="suspense"?320:t.mood==="ending"?880:560,n,.9)}this.timer&&(clearInterval(this.timer),this._startSequencer()),this.onTrackChange&&this.onTrackChange(t)}_playMadal(t,e,n){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",e?(i.frequency.setValueAtTime(118,t),i.frequency.exponentialRampToValueAtTime(64,t+.14),r.gain.setValueAtTime(n*1.15,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.22)):(i.frequency.setValueAtTime(340,t),i.frequency.exponentialRampToValueAtTime(190,t+.06),r.gain.setValueAtTime(n*.55,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.09)),i.connect(r),r.connect(this.out),i.start(t),i.stop(t+.24)}_playPluck(t,e,n,i=.72){const r=this.ctx.createOscillator(),a=this.ctx.createBiquadFilter(),o=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(e,t),a.type="lowpass",a.frequency.setValueAtTime(1900,t),a.frequency.exponentialRampToValueAtTime(480,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(n,t+.015),o.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(a),a.connect(o),o.connect(this.out),r.start(t),r.stop(t+i+.04)}_playFlute(t,e,n,i=.95){const r=this.ctx.createOscillator(),a=this.ctx.createOscillator(),o=this.ctx.createGain(),c=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(e,t),a.frequency.value=4.9,o.gain.value=3.2,a.connect(o),o.connect(r.frequency),c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(n,t+.14),c.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(c),c.connect(this.out),r.start(t),a.start(t),r.stop(t+i+.05),a.stop(t+i+.05)}_startSequencer(){this.timer&&clearInterval(this.timer);const t=this.currentTrack(),e=Math.round(60/t.bpm*500);this.timer=setInterval(()=>{if(!this.ctx||this.muted||this.ctx.state!=="running"||this.customActive)return;this.duck+=(this.duckTarget-this.duck)*.28;const n=this.currentTrack(),i=this.ctx.currentTime,r=this.stepIdx++,a=Math.floor(r/8)%n.chords.length,o=n.chords[a];if(r%8===0&&n.strings)for(let c=0;c<3;c++)this.padOscs[c].frequency.setTargetAtTime(o[c],i,.35);if(n.madal){const c=r%8;c===0||c===4||c===5?this._playMadal(i,!0,.065*this.duck):(c===2||c===7)&&this._playMadal(i,!1,.05*this.duck)}if(n.guitar&&r%2===0){const c=o[r/2%3]*(r%4===0?1:2);this._playPluck(i,c,.036*this.duck,.68)}if(r%2===0){const c=n.lead[r/2%n.lead.length];c>=0&&n.scale[c]&&this._playFlute(i,n.scale[c],(n.mood==="ending"?.062:.048)*this.duck,1.15)}},e)}}class N0{constructor(){this.ctx=null,this.out=null,this.noiseBuf=null,this.muted=!1,this.volume=.85}attach(t,e){this.ctx=t,this.out=t.createGain(),this.out.gain.value=this.muted?0:this.volume,this.out.connect(e);const n=t.sampleRate*1.5;this.noiseBuf=t.createBuffer(1,n,t.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let r=0;r<n;r++)i[r]=Math.random()*2-1}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.out&&this.ctx&&this.out.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.04)}setMuted(t){this.muted=t,this.out&&this.ctx&&this.out.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.04)}_noiseBurst(t,e,n,i,r="bandpass",a=0){if(!this.ctx||!this.out||this.muted)return;const o=this.ctx.currentTime+a,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type=r,l.frequency.value=t,l.Q.value=e;const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(i,o+.015),h.gain.exponentialRampToValueAtTime(1e-4,o+n),c.connect(l),l.connect(h),h.connect(this.out),c.start(o),c.stop(o+n+.02)}playPaperRustle(){this._noiseBurst(2800,1.4,.22,.16,"bandpass",0),this._noiseBurst(4200,1.8,.18,.12,"bandpass",.14),this._noiseBurst(2200,1.2,.24,.1,"bandpass",.29)}playGarageShutter(){for(let t=0;t<6;t++)this._noiseBurst(480+t%2*180,2.2,.14,.15,"bandpass",t*.11);this._noiseBurst(160,.8,.28,.2,"lowpass",.68)}playHelmetPickup(){this._noiseBurst(380,1.2,.12,.14,"lowpass",0),this._noiseBurst(3200,4,.05,.18,"bandpass",.18)}playToolboxOpen(){this._noiseBurst(1850,3,.07,.2,"bandpass",0),this._noiseBurst(950,2,.24,.12,"bandpass",.12),this._noiseBurst(320,1.4,.16,.18,"lowpass",.36)}playCassetteClick(){this._noiseBurst(2600,3.8,.045,.22,"bandpass",0),this._noiseBurst(1400,2.8,.05,.16,"bandpass",.09),this._noiseBurst(620,1.1,.75,.045,"bandpass",.16)}playPhoneVibrate(){if(!(!this.ctx||!this.out||this.muted))for(const t of[0,.62]){const e=this.ctx.currentTime+t,n=this.ctx.createOscillator(),i=this.ctx.createOscillator(),r=this.ctx.createGain(),a=this.ctx.createGain();n.type="sawtooth",n.frequency.value=115,i.frequency.value=26,r.gain.value=.045,a.gain.setValueAtTime(.06,e),a.gain.setValueAtTime(1e-4,e+.42),i.connect(r),r.connect(a.gain),n.connect(a),a.connect(this.out),n.start(e),i.start(e),n.stop(e+.46),i.stop(e+.46)}}playFootstep(){this._noiseBurst(420+Math.random()*140,1.1,.085,.11,"bandpass",0)}playCupClink(){if(!this.ctx||!this.out||this.muted)return;const t=this.ctx.currentTime;for(const[e,n]of[[3120,0],[4280,.03]]){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.value=e,r.gain.setValueAtTime(.06,t+n),r.gain.exponentialRampToValueAtTime(1e-4,t+n+.24),i.connect(r),r.connect(this.out),i.start(t+n),i.stop(t+n+.26)}}playBonfireCrackle(){this._noiseBurst(3400,3,.035,.09,"bandpass",0),this._noiseBurst(1900,2.2,.05,.06,"bandpass",.12)}playAmbulanceSiren(){if(!this.ctx||!this.out||this.muted)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(640,t+e*.6),n.frequency.linearRampToValueAtTime(920,t+e*.6+.3),n.frequency.linearRampToValueAtTime(640,t+e*.6+.6),i.gain.setValueAtTime(.055,t+e*.6),i.gain.exponentialRampToValueAtTime(.001,t+e*.6+.58),n.connect(i),i.connect(this.out),n.start(t+e*.6),n.stop(t+e*.6+.6)}}playForOverlay(t){t==="phone"?this.playPhoneVibrate():t==="cassette"?this.playCassetteClick():t==="letter"?(this.playToolboxOpen(),setTimeout(()=>this.playPaperRustle(),320)):t==="photo"||t==="note"||t==="diary"?this.playPaperRustle():t==="garage"&&this.playGarageShutter()}}const Ic={arjun:{jacket:"#41392c",pants:"#222833",skin:"#ba845c",hair:"#1c1816",accent:"#c43e31"},samir:{jacket:"#395c3f",pants:"#242b33",skin:"#c48d66",hair:"#1e1916",accent:"#e0b052"},maya:{jacket:"#7d3b46",pants:"#242836",skin:"#c99774",hair:"#1b1614",accent:"#e8c49a"},rohan:{jacket:"#574231",pants:"#23272f",skin:"#b37d56",hair:"#595550",accent:"#e0b052"},inspector:{jacket:"#6e6042",pants:"#4d4430",skin:"#b07952",hair:"#2e2b29",accent:"#c9a438"},tenzing:{jacket:"#4a3d52",pants:"#27252b",skin:"#b88662",hair:"#c8c4be",accent:"#b83c32"},teaSeller:{jacket:"#8f4b2c",pants:"#2c2926",skin:"#ba845c",hair:"#3b3532",accent:"#e8c170"},shopkeeper:{jacket:"#4f5c45",pants:"#2e2d29",skin:"#b88560",hair:"#b8b2a8",accent:"#d9a441"},worker:{jacket:"#3b634a",pants:"#242c29",skin:"#b5805a",hair:"#2c2926",accent:"#d4b276"},mechanic:{jacket:"#45515e",pants:"#21262c",skin:"#b07d57",hair:"#8c8882",accent:"#c97a3a"}};function F0(s){const t=Ic[s]||Ic.arjun,e=new Tt,n=new q({color:t.jacket,roughness:.84}),i=new q({color:t.pants,roughness:.9}),r=new q({color:t.skin,roughness:.68}),a=new q({color:t.hair,roughness:.82}),o=new q({color:t.accent,roughness:.78}),c=new q({color:"#451d1b",roughness:.6}),l=new xe({color:"#141312"}),h=new q({color:"#f2e4c4",emissive:"#e0b052",emissiveIntensity:.15,roughness:.7}),d=new I(new lt(.32,.18,.22),i);d.position.set(0,.8,0),e.add(d);const f=new I(new Pe(.072,.66,6,10),i);f.position.set(-.105,.44,0),f.castShadow=!0;const m=f.clone();m.position.x=.105,e.add(f,m);const g=new Tt;g.position.set(0,.86,0),e.add(g);const _=new I(new Pe(.16,.34,8,14),n);_.scale.set(1.16,1,.74),_.position.y=.24,_.castShadow=!0,g.add(_);const u=new I(new Ge(.1,.03,8,14),o);u.rotation.x=Math.PI*.5,u.position.set(0,.52,0),g.add(u);const p=new Tt;p.position.set(0,.66,0),g.add(p);const v=new I(new fe(.135,18,14),r);v.scale.set(.92,1.06,.96),v.castShadow=!0,p.add(v);const S=new I(new fe(.136,16,12,0,Math.PI*2,0,Math.PI*.43),a);S.position.set(0,.032,-.012),p.add(S);const x=[];for(const R of[-.046,.046]){const U=new I(new fe(.014,8,8),l);U.position.set(R,.018,.122),p.add(U),x.push(U)}const b=new I(new lt(.056,.014,.015),c);b.position.set(0,-.048,.124),p.add(b);const E=new Tt;E.position.set(-.18,.42,0);const C=new Tt;C.position.set(.18,.42,0);for(const[R,U]of[[E,-1],[C,1]]){const N=new I(new fe(.06,10,10),n);R.add(N);const z=new I(new Pe(.048,.42,6,8),n);z.position.y=-.22,z.castShadow=!0,R.add(z);const V=new I(new fe(.044,8,8),r);V.position.y=-.46,R.add(V),R.rotation.z=U*.1,g.add(R)}const A=new I(new lt(.18,.24,.012),h);A.position.set(0,-.46,.1),A.rotation.x=-.5,A.visible=!1,C.add(A);const M=new Jt;M.position.set(0,1.54,0),e.add(M);const y=Math.random()*4;return{key:s,root:e,body:g,headPivot:p,headTarget:M,mouth:b,eyes:x,leftArm:E,rightArm:C,docProp:A,update(R,U,N,z,V=!1,X=null){if(g.position.y=.86+Math.sin(U*1.9+y)*.012,g.rotation.z=Math.sin(U*.9+y)*.018,X){const it=X.clone();e.worldToLocal(it);const ht=Lt.clamp(Math.atan2(it.x,it.z),-.65,.65);p.rotation.y=Lt.lerp(p.rotation.y,ht,Math.min(1,R*6))}else p.rotation.y=Lt.lerp(p.rotation.y,Math.sin(U*.6+y)*.08,R*3);p.rotation.x=N?Math.sin(U*4.2)*.055-.04:Math.sin(U*1.3+y)*.02;const J=N?Math.max(.15,z):0;b.scale.y=1+J*2.6,b.scale.x=1+J*.22;const nt=(U+y)%4.4>4.24?.14:1;for(const it of x)it.scale.y=nt;A.visible=V,V?(C.rotation.x=Lt.lerp(C.rotation.x,-1.05,Math.min(1,R*6)),E.rotation.x=Lt.lerp(E.rotation.x,-.35,Math.min(1,R*5))):N?(C.rotation.x=Lt.lerp(C.rotation.x,-.65+Math.sin(U*3.8)*.24,Math.min(1,R*7)),E.rotation.x=Lt.lerp(E.rotation.x,-.42+Math.cos(U*3.2)*.18,Math.min(1,R*7))):(C.rotation.x=Lt.lerp(C.rotation.x,Math.sin(U*1.1)*.04,R*4),E.rotation.x=Lt.lerp(E.rotation.x,-Math.sin(U*1.1)*.04,R*4))}}}class O0{constructor(t){this.scene=t,this.mode="riding",this.timer=0,this.walkPhase=0,this.walker=F0("arjun"),this.walker.root.visible=!1,this.scene.add(this.walker.root),this.startPos=new L,this.targetPos=new L}isRiding(){return this.mode==="riding"}isWalking(){return this.mode==="walking"}isTransitioning(){return this.mode==="dismounting"||this.mode==="mounting"||this.mode==="starting"}canMount(t){return this.mode==="walking"&&this.walker.root.position.distanceTo(t)<4.4}beginDismount(t,e,n){if(this.mode!=="riding")return;this.mode="dismounting",this.timer=0;const i=new L(1,0,0).applyQuaternion(t.root.quaternion);this.targetPos.copy(t.root.position).addScaledVector(i,-1.05),this.walker.root.position.copy(t.root.position).addScaledVector(i,-.35),this.walker.root.rotation.copy(t.root.rotation),this.walker.root.visible=!0,e&&e.playHelmetPickup(),this._onDone=n}beginMount(t,e,n,i){if(this.mode!=="walking")return;this.mode="mounting",this.timer=0,this.startPos.copy(this.walker.root.position);const r=new L(1,0,0).applyQuaternion(t.root.quaternion);this.targetPos.copy(t.root.position).addScaledVector(r,-.95),this._foley=e,this._audio=n,this._onDone=i}update(t,e,n,i,r){if(this.mode==="riding")return this.walker.root.visible=!1,{prompt:null,walkerPos:null};if(this.mode==="dismounting"){this.timer+=t;const a=Math.min(1,this.timer/1);return this.walker.root.position.lerp(this.targetPos,Math.min(1,t*5.5)),this.walker.body.rotation.z=Math.sin(a*Math.PI)*.16,this.walker.update(t,e,!1,0,!1,null),a>=1&&(this.mode="walking",this.walker.body.rotation.z=0,this._onDone&&this._onDone("walking")),{prompt:"Getting off motorcycle…",walkerPos:this.walker.root.position}}if(this.mode==="walking"){const a=(n.right?1:0)-(n.left?1:0),o=(n.forward?1:0)-(n.brake?1:0);if(Math.abs(a)>0||Math.abs(o)>0){const h=new L().addScaledVector(r.tangent,o).addScaledVector(r.right,a).normalize(),d=n.boost?5.6:3.2;this.walker.root.position.addScaledVector(h,d*t);const f=this.walker.root.position.x-i.root.position.x,m=this.walker.root.position.z-i.root.position.z,g=(r.slope||0)*(-m*r.tangent.z-f*r.tangent.x);this.walker.root.position.y=i.root.position.y+g*.5;const _=Math.atan2(h.x,h.z);this.walker.root.rotation.y=_,this.walkPhase+=t*(n.boost?11.5:7.5),this.walker.leftArm.rotation.x=Math.sin(this.walkPhase)*.45,this.walker.rightArm.rotation.x=-Math.sin(this.walkPhase)*.45,this.walker.body.position.y=.86+Math.abs(Math.sin(this.walkPhase))*.032}else this.walker.update(t,e,!1,0,!1,null);return{prompt:this.canMount(i.root.position)?"[F] Mount Motorcycle & Start Engine":"Walk around · Return to bike & press F",walkerPos:this.walker.root.position}}if(this.mode==="mounting"){this.timer+=t;const a=Math.min(1,this.timer/1.15);return this.walker.root.position.lerpVectors(this.startPos,this.targetPos,a),this.walkPhase+=t*7,this.walker.leftArm.rotation.x=Math.sin(this.walkPhase)*.35,this.walker.rightArm.rotation.x=-Math.sin(this.walkPhase)*.35,a>=1&&(this.mode="starting",this.timer=0,this.walker.root.visible=!1,this._foley&&this._foley.playHelmetPickup(),this._audio&&this._audio.playIgnition()),{prompt:"Walking to motorcycle…",walkerPos:this.walker.root.position}}return this.mode==="starting"?(this.timer+=t,i.leanGroup.position.y=Math.sin(e*42)*.008*(1-Math.min(1,this.timer)),this.timer>=1.15&&(this.mode="riding",i.setHeadlight&&i.setHeadlight(!0),this._onDone&&this._onDone("riding")),{prompt:"Starting engine · Settling idle RPM…",walkerPos:null}):{prompt:null,walkerPos:null}}}function Ti(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ve(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Ce(s,t=1,e=1,n=!0){const i=new Li(s);return i.wrapS=Ni,i.wrapT=Ni,i.repeat.set(t,e),i.anisotropy=8,n&&(i.colorSpace=be),i.needsUpdate=!0,i}function k0(){const s={},t=(()=>{const _=ve(512,512),u=_.getContext("2d"),p=ve(512,512),v=p.getContext("2d"),S=ve(512,512),x=S.getContext("2d"),b=Ti(42);u.fillStyle="#33363b",u.fillRect(0,0,512,512),v.fillStyle="#808080",v.fillRect(0,0,512,512),x.fillStyle="#c8c8c8",x.fillRect(0,0,512,512);for(let A=0;A<16e3;A++){const M=b()*512,y=b()*512,R=b()<.85?1:2,U=Math.floor(38+b()*34);u.fillStyle=`rgb(${U},${U+1},${U+4})`,u.fillRect(M,y,R,R);const N=Math.floor(90+b()*80);v.fillStyle=`rgb(${N},${N},${N})`,v.fillRect(M,y,R,R)}for(let A=0;A<24;A++){const M=b()*512,y=b()*512,R=28+b()*68,U=40+b()*90,N=u.createRadialGradient(M,y,4,M,y,Math.max(R,U));N.addColorStop(0,"rgba(20, 24, 30, 0.34)"),N.addColorStop(1,"rgba(20, 24, 30, 0)"),u.fillStyle=N,u.beginPath(),u.ellipse(M,y,R,U,0,0,Math.PI*2),u.fill();const z=x.createRadialGradient(M,y,4,M,y,Math.max(R,U));z.addColorStop(0,"rgba(52, 52, 52, 0.9)"),z.addColorStop(1,"rgba(180, 180, 180, 0)"),x.fillStyle=z,x.beginPath(),x.ellipse(M,y,R,U,0,0,Math.PI*2),x.fill()}const E=u.createLinearGradient(0,0,56,0);E.addColorStop(0,"rgba(64, 70, 48, 0.72)"),E.addColorStop(1,"rgba(64, 70, 48, 0)"),u.fillStyle=E,u.fillRect(0,0,56,512);const C=u.createLinearGradient(456,0,512,0);C.addColorStop(0,"rgba(64, 70, 48, 0)"),C.addColorStop(1,"rgba(64, 70, 48, 0.72)"),u.fillStyle=C,u.fillRect(456,0,56,512),u.fillStyle="rgba(226, 224, 214, 0.76)",u.fillRect(28,0,8,512),u.fillRect(476,0,8,512),u.fillStyle="rgba(232, 183, 66, 0.85)";for(let A=20;A<512;A+=128)u.fillRect(251,A,10,72);u.strokeStyle="rgba(18, 19, 22, 0.65)",u.lineWidth=1.5,v.strokeStyle="#303030",v.lineWidth=2;for(let A=0;A<6;A++){let M=60+b()*392,y=b()*512;u.beginPath(),v.beginPath(),u.moveTo(M,y),v.moveTo(M,y);for(let R=0;R<10;R++)M+=(b()-.5)*28,y+=b()*34,u.lineTo(M,y),v.lineTo(M,y);u.stroke(),v.stroke()}return{map:Ce(_,1,1,!0),bumpMap:Ce(p,1,1,!1),roughnessMap:Ce(S,1,1,!1)}})(),e=(()=>{const _=ve(512,512),u=_.getContext("2d"),p=ve(512,512),v=p.getContext("2d"),S=ve(512,512),x=S.getContext("2d"),b=Ti(137);u.fillStyle="#5c4632",u.fillRect(0,0,512,512),v.fillStyle="#808080",v.fillRect(0,0,512,512),x.fillStyle="#b4b4b4",x.fillRect(0,0,512,512);for(const[C,A]of[[0,108],[404,512]]){const M=u.createLinearGradient(C,0,A,0);C===0?(M.addColorStop(0,"rgba(42, 74, 34, 0.96)"),M.addColorStop(1,"rgba(42, 74, 34, 0)")):(M.addColorStop(0,"rgba(42, 74, 34, 0)"),M.addColorStop(1,"rgba(42, 74, 34, 0.96)")),u.fillStyle=M,u.fillRect(C,0,108,512)}const E=u.createLinearGradient(140,0,372,0);E.addColorStop(0,"rgba(48, 34, 22, 0)"),E.addColorStop(.5,"rgba(46, 33, 21, 0.55)"),E.addColorStop(1,"rgba(48, 34, 22, 0)"),u.fillStyle=E,u.fillRect(140,0,232,512);for(let C=0;C<1100;C++){const A=60+b()*392,M=b()*512,y=2+b()*8;if(b()<.35){const U=Math.floor(85+b()*50);u.fillStyle=`rgb(${U},${U+2},${U+4})`,v.fillStyle=`rgb(${180+Math.floor(b()*50)},${180+Math.floor(b()*50)},${180+Math.floor(b()*50)})`}else u.fillStyle=`rgb(${70+Math.floor(b()*48)},${50+Math.floor(b()*34)},${34+Math.floor(b()*24)})`,v.fillStyle=`rgb(${80+Math.floor(b()*80)},${80+Math.floor(b()*80)},${80+Math.floor(b()*80)})`;u.beginPath(),u.ellipse(A,M,y*1.15,y*.78,b()*Math.PI,0,Math.PI*2),u.fill(),v.beginPath(),v.ellipse(A,M,y*1.15,y*.78,b()*Math.PI,0,Math.PI*2),v.fill()}for(let C=0;C<10;C++){const A=150+b()*212,M=b()*512,y=22+b()*34,R=x.createRadialGradient(A,M,2,A,M,y);R.addColorStop(0,"rgba(32,32,32,0.92)"),R.addColorStop(1,"rgba(180,180,180,0)"),x.fillStyle=R,x.beginPath(),x.ellipse(A,M,y,y*1.5,0,0,Math.PI*2),x.fill(),u.fillStyle="rgba(28, 22, 16, 0.25)",u.beginPath(),u.ellipse(A,M,y*.85,y*1.25,0,0,Math.PI*2),u.fill()}return{map:Ce(_,1,1,!0),bumpMap:Ce(p,1,1,!1),roughnessMap:Ce(S,1,1,!1)}})(),n=(()=>{const _=ve(512,512),u=_.getContext("2d"),p=ve(512,512),v=p.getContext("2d"),S=Ti(88);u.fillStyle="#2d4f28",u.fillRect(0,0,512,512),v.fillStyle="#707070",v.fillRect(0,0,512,512);for(let x=0;x<140;x++){const b=S()*512,E=S()*512,C=28+S()*76,A=18+S()*44,M=u.createRadialGradient(b,E,4,b,E,C),y=S()>.42;M.addColorStop(0,y?"rgba(82, 134, 58, 0.34)":"rgba(26, 48, 26, 0.36)"),M.addColorStop(1,"rgba(45, 79, 40, 0)"),u.fillStyle=M,u.beginPath(),u.ellipse(b,E,C,A,S()*Math.PI,0,Math.PI*2),u.fill()}for(let x=0;x<6500;x++){const b=S()*512,E=S()*512,C=72+Math.floor(S()*88),A=30+Math.floor(S()*44),M=20+Math.floor(S()*28);u.fillStyle=`rgb(${A},${C},${M})`,u.fillRect(b,E,2+S()*3,2+S()*2);const y=90+Math.floor(S()*140);v.fillStyle=`rgb(${y},${y},${y})`,v.fillRect(b,E,2,2)}return{map:Ce(_,16,16,!0),bumpMap:Ce(p,16,16,!1)}})(),i=(()=>{const _=ve(512,256),u=_.getContext("2d"),p=ve(512,256),v=p.getContext("2d"),S=Ti(515);u.fillStyle="#2d312e",u.fillRect(0,0,512,256),v.fillStyle="#202020",v.fillRect(0,0,512,256);const x=8,b=256/x;for(let E=0;E<x;E++){let C=E%2*-32;for(;C<512;){const A=42+S()*46,M=76+Math.floor(S()*52),y=Math.floor(S()*14);u.fillStyle=`rgb(${M-2},${M+y},${M-6})`,u.fillRect(C+2,E*b+2,A-4,b-4),S()<.45&&(u.fillStyle=`rgba(60, 88, 42, ${.25+S()*.4})`,u.fillRect(C+2,E*b+2,A-4,5+S()*8));const R=135+Math.floor(S()*85);v.fillStyle=`rgb(${R},${R},${R})`,v.fillRect(C+3,E*b+3,A-6,b-6),C+=A}}return{map:Ce(_,4,1,!0),bumpMap:Ce(p,4,1,!1)}})(),r=(()=>{const _=ve(512,128),u=_.getContext("2d"),p=["#2b61b8","#eceae1","#c73a32","#2f8249","#e6b733"],v=512/5;p.forEach((x,b)=>{const E=b*v;u.fillStyle=x,u.fillRect(E+3,4,v-6,118),u.strokeStyle="rgba(20,20,20,0.42)",u.lineWidth=2,u.strokeRect(E+11,12,v-22,102),u.fillStyle="rgba(20,20,20,0.34)";for(let C=26;C<100;C+=11)u.fillRect(E+18,C,v-36,3);u.beginPath(),u.arc(E+v*.5,128*.48,12,0,Math.PI*2),u.stroke()}),u.fillStyle="#5c4b36",u.fillRect(0,0,512,5);const S=Ce(_,1,1,!0);return S.wrapS=Ni,S.wrapT=Nn,S})(),a=(()=>{const _=ve(256,256),u=_.getContext("2d"),p=ve(256,256),v=p.getContext("2d"),S=Ti(99);for(let x=0;x<256;x+=8){const b=u.createLinearGradient(x,0,x+8,0);b.addColorStop(0,"#5a6368"),b.addColorStop(.5,"#9ea7ac"),b.addColorStop(1,"#4c5459"),u.fillStyle=b,u.fillRect(x,0,8,256);const E=v.createLinearGradient(x,0,x+8,0);E.addColorStop(0,"#404040"),E.addColorStop(.5,"#dedede"),E.addColorStop(1,"#404040"),v.fillStyle=E,v.fillRect(x,0,8,256)}for(let x=0;x<65;x++)u.fillStyle=`rgba(125, 64, 34, ${.12+S()*.2})`,u.fillRect(S()*256,S()*256,4+S()*14,18+S()*64);return{map:Ce(_,2,2,!0),bumpMap:Ce(p,2,2,!1)}})(),o=(()=>{const _=ve(256,256),u=_.getContext("2d");u.fillStyle="#8b2421",u.fillRect(0,0,256,256),u.fillStyle="#d9a441",u.fillRect(0,0,256,26),u.fillStyle="#202b38",u.fillRect(0,26,256,16),u.fillStyle="#f2e8cf",u.fillRect(0,42,256,8);for(let v=16;v<256;v+=32)u.fillStyle="#f2d06b",u.beginPath(),u.arc(v,13,6,0,Math.PI*2),u.fill();const p=Ti(77);for(let v=0;v<1200;v++)u.fillStyle=`rgba(0,0,0,${p()*.08})`,u.fillRect(p()*256,50+p()*206,3,3);return Ce(_,2,1,!0)})(),c=(()=>{const m=ve(128,128),g=m.getContext("2d"),_=g.createRadialGradient(64,64,2,64,64,62);_.addColorStop(0,"rgba(255,255,255,1)"),_.addColorStop(.28,"rgba(255,255,255,0.58)"),_.addColorStop(.65,"rgba(255,255,255,0.16)"),_.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=_,g.fillRect(0,0,128,128);const u=new Li(m);return u.needsUpdate=!0,u})(),l=(()=>{const _=ve(128,256),u=_.getContext("2d");u.fillStyle="#252525",u.fillRect(0,0,128,256),u.strokeStyle="#d8d8d8",u.lineWidth=8;for(let p=0;p<256;p+=28)u.beginPath(),u.moveTo(128*.5,p),u.lineTo(12,p+16),u.moveTo(128*.5,p+10),u.lineTo(116,p+26),u.stroke();return Ce(_,1,6,!1)})(),h=(()=>{const _=ve(512,160),u=_.getContext("2d");u.fillStyle="#24588a",u.fillRect(0,0,512,160),u.fillStyle="#efe4c8",u.fillRect(0,30,512,62),u.fillStyle="#c89b3c",u.fillRect(0,92,512,6),u.fillRect(0,26,512,4);for(let p=22;p<482;p+=68)u.fillStyle="#1b2c3b",u.fillRect(p,40,48,42),u.fillStyle="rgba(255, 220, 170, 0.35)",u.fillRect(p+4,44,16,34);return u.fillStyle="#f2d37c",u.font="bold 26px serif",u.textAlign="center",u.fillText("D. H. R.   DARJEELING",512*.5,134),Ce(_,1,1,!0)})();function d(m,g="",_="#1e573b",u="#f7f3e4"){const p=ve(512,220),v=p.getContext("2d");v.fillStyle=_,v.fillRect(0,0,512,220),v.strokeStyle=u,v.lineWidth=10,v.strokeRect(14,14,484,192),v.fillStyle=u,v.font="bold 46px Inter, sans-serif",v.textAlign="center",v.textBaseline="middle",v.fillText(m,256,g?86:112),g&&(v.font="600 28px Inter, sans-serif",v.fillStyle="rgba(247,243,228,0.88)",v.fillText(g,256,146));const S=new Li(p);return S.colorSpace=be,S.anisotropy=4,S}function f(m="#d8cbb4",g=3,_=2){const u=ve(256,256),p=u.getContext("2d");p.fillStyle=m,p.fillRect(0,0,256,256),p.fillStyle="#505250",p.fillRect(0,206,256,50),p.fillStyle="rgba(40,42,46,0.22)";for(let b=0;b<_;b++)p.fillRect(0,b*(206/_),256,6);const v=256/g,S=190/_;for(let b=0;b<_;b++)for(let E=0;E<g;E++){const C=E*v+v*.24,A=b*S+22,M=v*.52,y=S*.54;p.fillStyle="#2d3540",p.fillRect(C-4,A-4,M+8,y+8);const R=(b+E*3)%2===0;p.fillStyle=R?"#e8b976":"#3a4a5a",p.fillRect(C,A,M,y),p.strokeStyle="#252930",p.lineWidth=3,p.beginPath(),p.moveTo(C+M*.5,A),p.lineTo(C+M*.5,A+y),p.moveTo(C,A+y*.5),p.lineTo(C+M,A+y*.5),p.stroke()}const x=new Li(u);return x.colorSpace=be,x}return Object.assign(s,{asphalt:t,trail:e,teaGarden:n,stoneWall:i,prayerFlag:r,tinRoof:a,monasteryWall:o,glowSprite:c,tireTread:l,dhrTrainSide:h,makeSignTexture:d,makeBuildingFacade:f}),s}function Dc(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}class B0{constructor(t,e){this.chapter=t,this.textures=e,this.length=t.length,this.halfWidth=t.roadWidth*.5,this.surface=t.surface,this.slopeDir=t.slopeDir||1,this.group=new Tt,this._buildSpline(t.seed),this._buildZonesAndConditions(),this._buildSamples(1200),this._buildMesh(),this._buildRoadConditionPatches(),this._buildParapetsAndWalls()}_buildZonesAndConditions(){const t=this.chapter.locationId||"shimla";if(t==="shimla"){this.townZones=[{id:"RIDGE",name:"Shimla Mall Road",startS:340,endS:1320,chaiStopS:1350},{id:"KUFRI",name:"Kufri Market",startS:4050,endS:4920,chaiStopS:4950}],this.conditionZones=[{startS:0,endS:340,cond:"good",label:"Shimla Approach"},{startS:340,endS:1320,cond:"town",label:"Shimla Mall Road"},{startS:1320,endS:2200,cond:"good",label:"Pine Ridge Highway"},{startS:2200,endS:3e3,cond:"rough",label:"Jakhoo Rough Bends"},{startS:3e3,endS:3650,cond:"broken",label:"Broken Hill Section"},{startS:3650,endS:4050,cond:"good",label:"Smooth Descent"},{startS:4050,endS:4920,cond:"town",label:"Kufri Market"},{startS:4920,endS:6200,cond:"good",label:"Kufri Fast Highway"},{startS:6200,endS:7100,cond:"rough",label:"Patchy Ridge Climb"},{startS:7100,endS:99999,cond:"good",label:"Shimla Summit View"}];return}if(t==="ladakh"){this.townZones=[],this.conditionZones=[{startS:0,endS:2600,cond:"good",label:"Leh Fast Highway"},{startS:2600,endS:3800,cond:"rough",label:"Gravel Pass Section"},{startS:3800,endS:6200,cond:"good",label:"High Altitude Tarmac"},{startS:6200,endS:7200,cond:"broken",label:"Khardung La Broken Ascent"},{startS:7200,endS:99999,cond:"good",label:"Summit Ridge"}];return}if(t==="manali"){this.townZones=[{id:"MANALI",name:"Old Manali",startS:380,endS:1280,chaiStopS:1310},{id:"SOLANG",name:"Solang Bazaar",startS:4100,endS:4950,chaiStopS:4980}],this.conditionZones=[{startS:0,endS:380,cond:"snow",label:"Snow Highway"},{startS:380,endS:1280,cond:"town",label:"Old Manali (Snow Town)"},{startS:1280,endS:2500,cond:"snow",label:"Fresh Snow Stretch"},{startS:2500,endS:3500,cond:"broken",label:"Icy Landslide Pass"},{startS:3500,endS:4100,cond:"snow",label:"Solang Valley Road"},{startS:4100,endS:4950,cond:"town",label:"Solang Bazaar"},{startS:4950,endS:6400,cond:"snow",label:"Rohtang Snow Climb"},{startS:6400,endS:7300,cond:"rough",label:"Slush & Gravel Bend"},{startS:7300,endS:99999,cond:"snow",label:"Rohtang Pass Top"}];return}this.townZones=[{id:"GHOOM",name:"Ghoom Bazaar",startS:340,endS:1380,chaiStopS:1410},{id:"DARJEELING",name:"Darjeeling Town",startS:4100,endS:5180,chaiStopS:5210}],this.conditionZones=[{startS:0,endS:340,cond:"good",label:"Smooth Highway"},{startS:340,endS:1380,cond:"town",label:"Ghoom Bazaar (Town)"},{startS:1380,endS:2050,cond:"good",label:"Smooth Highway"},{startS:2050,endS:2850,cond:"rough",label:"Rough Hill Road"},{startS:2850,endS:3500,cond:"broken",label:"Broken Landslide Road"},{startS:3500,endS:4100,cond:"good",label:"Repaired Tarmac"},{startS:4100,endS:5180,cond:"town",label:"Darjeeling Town"},{startS:5180,endS:5900,cond:"good",label:"Mall Approach"},{startS:5900,endS:6650,cond:"rough",label:"Patchy Ridge Road"},{startS:6650,endS:7400,cond:"broken",label:"Damaged Steep Climb"},{startS:7400,endS:99999,cond:"good",label:"Tiger Hill Road"}]}getTownZone(t){return this.townZones.find(e=>t>=e.startS&&t<=e.endS)||null}getRoadCondition(t){return this.conditionZones.find(n=>t>=n.startS&&t<=n.endS)||{cond:"good",label:"Smooth Highway"}}getAltitudeMeters(t){const e=this.sampleAtDistance(t),n=e.u,i=this._minY??-40,r=this._maxY??220,a=this.chapter.altMin??1380,o=this.chapter.altMax??2590,c=Lt.clamp((e.pos.y-i)/Math.max(1,r-i),0,1);return Math.round(a+c*(o-a)+n*18)}_buildSpline(t){const e=Dc(t),n=[],i=68,r=this.length/i;let a=0,o=0,c=60,l=0,h=0,d=0;for(let f=0;f<=i;f++){if(n.push(new L(a,o,c)),o<h&&(h=o),o>d&&(d=o),f<4||f>i-4)l*=.55;else{const _=f/i,u=Math.sin(f*.52+t*.09)*.24,p=(e()-.5)*.16,v=_>.7?.92:.72;l=Lt.clamp(l+u+p,-v,v)}a+=Math.sin(l)*r,c-=Math.cos(l)*r;const m=f/i;let g=2;m<.06?g=6.8:m<.17?g=1.2:m<.3?g=-7.2:m<.41?g=8.4:m<.49?g=-3.8:m<.62?g=1.1:m<.74?g=-6.5:g=9.4,o+=g+Math.sin(m*Math.PI*12)*1.4}this._minY=h,this._maxY=d,this.curve=new ml(n,!1,"catmullrom",.5),this.arcLength=this.curve.getLength()}_buildRoadConditionPatches(){const t=Dc(this.chapter.seed+551),e=new q({color:"#4d473d",roughness:.98}),n=new q({color:"#3b2e21",roughness:.68}),i=new q({color:"#e6eff6",roughness:.52,metalness:.06}),r=new hn(1,9);for(const a of this.conditionZones){if(a.cond!=="rough"&&a.cond!=="broken"&&a.cond!=="snow")continue;const o=a.cond==="broken"?14:a.cond==="snow"?16:26,c=Math.min(this.arcLength-20,a.endS);for(let l=a.startS;l<c;l+=o+t()*8){const h=this.sampleAtDistance(l),d=a.cond==="snow"?(t()<.5?-1:1)*(this.halfWidth*(.45+t()*.42)):(t()-.5)*(this.halfWidth*1.45),f=h.pos.clone().addScaledVector(h.right,d),m=a.cond==="snow"?i:a.cond==="broken"&&t()<.65?n:e,g=new I(r,m);g.position.set(f.x,f.y+.045,f.z),g.rotation.x=-Math.PI*.5,g.rotation.z=t()*Math.PI*2;const _=a.cond==="broken"?.9+t()*1.4:a.cond==="snow"?1.1+t()*1.8:.6+t()*.9;g.scale.set(_*1.3,_*.85,1),this.group.add(g)}}}_buildSamples(t){this.sampleCount=t,this.samples=[];const e=new L(0,1,0);for(let n=0;n<=t;n++){const i=n/t,r=this.curve.getPointAt(i),a=this.curve.getTangentAt(i).normalize(),o=new L().crossVectors(a,e).normalize(),c=new L().crossVectors(o,a).normalize(),l=i*this.arcLength;this.samples.push({u:i,s:l,pos:r,tangent:a,right:o,up:c,curvature:0,bank:0})}for(let n=2;n<t-2;n++){const i=this.samples[n-2].tangent,r=this.samples[n+2].tangent,a=i.x*r.z-i.z*r.x,o=Lt.clamp(a*14,-1,1);this.samples[n].curvature=o,this.samples[n].bank=this.surface==="trail"?o*.11:o*.032}for(let n=0;n<3;n++)for(let i=1;i<t;i++)this.samples[i].bank=(this.samples[i-1].bank+this.samples[i].bank*2+this.samples[i+1].bank)*.25}sampleAtDistance(t){const e=Lt.clamp(t,0,this.arcLength-.01),n=e/this.arcLength*this.sampleCount,i=Math.floor(n),r=Math.min(this.sampleCount,i+1),a=n-i,o=this.samples[i],c=this.samples[r],l=o.pos.clone().lerp(c.pos,a),h=o.tangent.clone().lerp(c.tangent,a).normalize(),d=o.right.clone().lerp(c.right,a).normalize(),f=o.up.clone().lerp(c.up,a).normalize(),m=Lt.lerp(o.bank,c.bank,a),g=Lt.lerp(o.curvature,c.curvature,a),_=h.y,u=Math.atan2(-h.x,-h.z);return{pos:l,tangent:h,right:d,up:f,bank:m,curvature:g,slope:_,heading:u,s:e,u:e/this.arcLength}}terrainOffsetY(t,e){const n=this.halfWidth,i=this.surface==="trail",r=(a,o,c)=>{const l=Lt.clamp((c-a)/(o-a),0,1);return l*l*(3-2*l)};if(e<-n){const a=Math.abs(e+n),o=r(0,16,a),c=Math.sin(t*.022+a*.05)*3.8*o,l=i?Math.sin(a*.52)*.55*o:0;return-(a*(i?.34:.44)+Math.pow(a*.052,1.3)*1.9)+c-l-.14}if(e>n){const a=e-n,o=r(0,16,a),c=Math.sin(a*.58)*.62*o,l=Math.cos(t*.028+a*.04)*3.2*o;return a*(i?.28:.42)+c+l-.14}return-.25}worldTerrainPoint(t,e){const n=this.sampleAtDistance(t),i=n.pos.clone().addScaledVector(n.right,e);return i.y+=Math.sin(n.bank)*e+this.terrainOffsetY(t,e),i}_buildMesh(){const e=this.halfWidth,n=1.45,i=[],r=[],a=[],o=this.surface==="trail"?this.textures.trail:this.textures.asphalt,c=this.surface==="trail"?.14:.1;for(let f=0;f<=820;f++){const m=f/820*this.arcLength,g=this.sampleAtDistance(m),_=m*c,u=-(e+n*.5),p=e+n*.5,v=Math.sin(g.bank)*u,S=Math.sin(g.bank)*p,x=g.pos.clone().addScaledVector(g.right,u);x.y+=v-.08;const b=g.pos.clone().addScaledVector(g.right,-e*.18);b.y+=.03;const E=g.pos.clone().addScaledVector(g.right,e*.18);E.y+=.03;const C=g.pos.clone().addScaledVector(g.right,p);C.y+=S-.08;for(const[A,M]of[[x,0],[b,.44],[E,.56],[C,1]])i.push(A.x,A.y,A.z),r.push(M,_);if(f<820){const A=f*4;for(let M=0;M<3;M++)a.push(A+M,A+M+1,A+M+4),a.push(A+M+1,A+M+5,A+M+4)}}const l=new de;l.setAttribute("position",new Kt(i,3)),l.setAttribute("uv",new Kt(r,2)),l.setIndex(a),l.computeVertexNormals();const h=new q({map:o.map,bumpMap:o.bumpMap,bumpScale:this.surface==="trail"?.12:.045,roughnessMap:o.roughnessMap,roughness:this.surface==="trail"?.88:.56,metalness:this.surface==="trail"?.02:.08,envMapIntensity:.9});this.roadMat=h;const d=new I(l,h);d.receiveShadow=!0,this.group.add(d)}setWetness(t=0){if(!this.roadMat||this.surface==="trail")return;const e=Lt.clamp(t,0,1);this.roadMat.roughness=.64-e*.36,this.roadMat.metalness=.06+e*.16,this.roadMat.envMapIntensity=.72+e*.78}_buildParapetsAndWalls(){const t=this.halfWidth,e=this.surface==="trail";if(!e){const f=[],m=[],g=[];for(let v=0;v<=360;v++){const S=v/360*this.arcLength,x=this.sampleAtDistance(S),b=x.pos.clone().addScaledVector(x.right,t+.72);b.y+=Math.sin(x.bank)*(t+.72)-.55;const E=b.clone().addScaledVector(x.right,.7);E.y+=2.35,f.push(b.x,b.y,b.z,E.x,E.y,E.z);const C=S*.14;if(m.push(C,0,C,1),v<360){const A=v*2;g.push(A,A+2,A+1,A+1,A+2,A+3)}}const _=new de;_.setAttribute("position",new Kt(f,3)),_.setAttribute("uv",new Kt(m,2)),_.setIndex(g),_.computeVertexNormals();const u=new q({map:this.textures.stoneWall.map,bumpMap:this.textures.stoneWall.bumpMap,bumpScale:.15,roughness:.92}),p=new I(_,u);p.receiveShadow=!0,this.group.add(p)}const n=e?180:340,i=e?new Mt(.08,.1,1.15,6):new lt(.68,.86,.84),r=e?new q({color:"#5c4028",roughness:.92}):new q({color:"#e2dfd6",roughness:.82}),a=e?null:new lt(.72,.16,.88),o=e?null:new q({color:"#a82c26",roughness:.72}),c=new Dn(i,r,n);c.castShadow=!0,c.receiveShadow=!0;const l=a?new Dn(a,o,n):null,h=new Jt;for(let d=0;d<n;d++){const f=(d+.5)/n*this.arcLength,m=this.sampleAtDistance(f),g=-(t+(e?.55:.68)),_=m.pos.clone().addScaledVector(m.right,g);_.y+=Math.sin(m.bank)*g+(e?.42:.28),h.position.copy(_),h.rotation.set(0,Math.atan2(-m.tangent.x,-m.tangent.z),0),h.updateMatrix(),c.setMatrixAt(d,h.matrix),l&&(h.position.y+=.48,h.updateMatrix(),l.setMatrixAt(d,h.matrix))}if(this.group.add(c),l&&this.group.add(l),!e){const f=new lt(.12,.88,.06),m=new q({color:"#f2b705",emissive:"#a16a00",emissiveIntensity:.42,roughness:.3}),g=new Dn(f,m,140);for(let _=0;_<140;_++){const u=(_+.3)/140*this.arcLength,p=this.sampleAtDistance(u),S=(p.curvature>0?-1:1)*(t+.58),x=p.pos.clone().addScaledVector(p.right,S);x.y+=Math.sin(p.bank)*S+.44,h.position.copy(x),h.rotation.set(0,Math.atan2(-p.tangent.x,-p.tangent.z),0),h.updateMatrix(),g.setMatrixAt(_,h.matrix)}this.group.add(g)}}}function jr(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}class z0{constructor(t,e,n,i,r=null){this.scene=t,this.road=e,this.mood=n,this.textures=i,this.loc=r,this.pal=r?.terrainPalette||null,this.group=new Tt,this.cloudSprites=[],this._buildSky(n),this._buildLights(n),this._buildTerrain(e),this._buildKanchenjunga(e,n),this._buildVegetation(e),this._buildCloudSea(e,n),this.scene.add(this.group),this.scene.fog=new Qa(new Et(n.fogColor),n.fogDensity)}_buildSky(t){const e=new fe(2400,64,48);this.skyUniforms={uZenith:{value:new Et(t.zenithColor)},uHorizon:{value:new Et(t.horizonColor)},uSunColor:{value:new Et(t.sunGlow)},uSunDir:{value:new L(...t.sunDir).normalize()},uTime:{value:0},uNight:{value:t.night||0}};const n=new Oe({side:Le,depthWrite:!1,fog:!1,uniforms:this.skyUniforms,vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uTime;
        uniform float uNight;
        varying vec3 vWorldPos;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * vnoise(p);
            p = m * p * 2.04;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = clamp(dir.y * 1.15 + 0.06, 0.0, 1.0);
          vec3 col = mix(uHorizon, uZenith, pow(h, 0.62));

          float band = smoothstep(0.24, -0.05, dir.y);
          col = mix(col, uHorizon * 1.06, band * 0.44);

          // Photographic drifting Himalayan cirrus/cumulus clouds lit by the sun
          if (dir.y > 0.02) {
            vec2 cuv = dir.xz / (dir.y + 0.24) * 1.35 + vec2(uTime * 0.008, uTime * 0.003);
            float cl = fbm(cuv);
            float clMask = smoothstep(0.46, 0.78, cl) * smoothstep(0.02, 0.18, dir.y) * smoothstep(0.95, 0.35, dir.y);
            float sunDotC = max(dot(dir, normalize(uSunDir)), 0.0);
            vec3 cloudCol = mix(uHorizon * 1.08 + vec3(0.14), uSunColor * 1.18, pow(sunDotC, 3.0) * 0.72 + 0.12);
            col = mix(col, cloudCol, clMask * 0.52);
          }

          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          float wideHalo = pow(sunDot, 5.0) * (uNight > 0.5 ? 0.14 : 0.32);
          float innerHalo = pow(sunDot, 42.0) * (uNight > 0.5 ? 0.3 : 0.52);
          float core = smoothstep(0.9978, 0.9996, sunDot) * 1.25;
          col += uSunColor * (wideHalo + innerHalo + core);

          // Crisp twinkling Himalayan night stars when Night mode is active!
          if (uNight > 0.1 && dir.y > 0.06) {
            vec2 sg = dir.xz / (dir.y + 0.35) * 110.0;
            float star = hash21(floor(sg));
            float tw = 0.65 + 0.35 * sin(uTime * 2.5 + star * 90.0);
            if (star > 0.992) {
              col += vec3(0.92, 0.95, 1.0) * smoothstep(0.06, 0.25, dir.y) * uNight * tw * 1.1;
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyMesh=new I(e,n),this.group.add(this.skyMesh)}_buildLights(t){this.hemi=new Du(t.hemiSky,t.hemiGround,t.hemiIntensity*1.18),this.group.add(this.hemi),this.ambient=new Ou(t.ambientColor,t.ambientIntensity*1.15),this.group.add(this.ambient),this.sun=new ic(t.sunColor,t.sunIntensity),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=10,this.sun.shadow.camera.far=260;const e=80;this.sun.shadow.camera.left=-e,this.sun.shadow.camera.right=e,this.sun.shadow.camera.top=e,this.sun.shadow.camera.bottom=-e,this.sun.shadow.bias=-.0042,this.sun.shadow.normalBias=.32,this.sun.shadow.radius=2.5,this.sunDirVec=new L(...t.sunDir).normalize(),this.sun.position.copy(this.sunDirVec).multiplyScalar(120),this.group.add(this.sun),this.group.add(this.sun.target),this.rim=new ic("#b7d0f2",.85),this.rim.position.set(-this.sunDirVec.x*80,45,-this.sunDirVec.z*80),this.group.add(this.rim)}updateSunFollow(t){this.skyMesh.position.copy(t),this.sun.position.copy(t).addScaledVector(this.sunDirVec,110),this.sun.target.position.copy(t),this.kanchenjungaGroup&&this.kanchenjungaGroup.position.set(t.x-140,t.y-32,t.z-940)}_buildTerrain(t){const n=t.halfWidth,i=t.surface==="trail",r=this.loc?.id==="manali",a=this.loc?.id==="ladakh",o=new q({map:r||a?null:this.textures.teaGarden.map,bumpMap:r||a?null:this.textures.teaGarden.bumpMap,bumpScale:r||a?.04:.09,roughness:r?.82:.92,metalness:r?.04:0,vertexColors:!0,color:this.pal?this.pal.base:i?"#c6d6b0":"#bfd0ac",side:Re}),c=x=>{const b=x.length,E=[],C=[],A=[],M=[],y=new Et(this.pal?.edge||"#5f5440"),R=new Et(this.pal?.mid||(i?"#4f7a38":"#3f6934")),U=new Et(this.pal?.high||"#223b26"),N=new Et(this.pal?.far||"#34483f"),z=new Et;for(let J=0;J<=460;J++){const W=J/460*t.arcLength;for(let nt=0;nt<b;nt++){const it=x[nt],ht=Math.abs(it),Dt=t.worldTerrainPoint(W,it);E.push(Dt.x,Dt.y,Dt.z),C.push(ht*.06,W*.028);const qt=.88+.24*Math.sin(W*.045+ht*.09);ht<n+2.5?z.copy(y).lerp(R,.35):ht<34?z.copy(R).lerp(U,Math.min(1,(ht-8)/28)):z.copy(U).lerp(N,Math.min(1,(ht-34)/140)),z.multiplyScalar(qt),A.push(z.r,z.g,z.b)}if(J<460){const nt=J*b;for(let it=0;it<b-1;it++)M.push(nt+it,nt+it+1,nt+it+b),M.push(nt+it+1,nt+it+b+1,nt+it+b)}}const V=new de;V.setAttribute("position",new Kt(E,3)),V.setAttribute("uv",new Kt(C,2)),V.setAttribute("color",new Kt(A,3)),V.setIndex(M),V.computeVertexNormals();const X=new I(V,o);return X.receiveShadow=!0,X},l=[-190,-120,-68,-36,-18,-9,-(n+.45)],h=[n+.45,9,18,36,68,120,190];this.group.add(c(l)),this.group.add(c(h));const d=new de,f=[],m=[],g=[],_=jr(t.chapter.seed+77),u=2,p=72,v=t.sampleAtDistance(t.arcLength*.5).pos;for(let x=0;x<u;x++){const b=560+x*360,E=x===0?-55:-30,C=x===0?145:230;for(let A=0;A<=p;A++){const M=A/p*Math.PI*2,y=v.x+Math.sin(M)*b,R=v.z+Math.cos(M)*b,U=E+(Math.sin(M*5+x)*.5+.5)*C+(Math.cos(M*13+x*2)*.3+.3)*C*.42+_()*20;f.push(y,E-180,R,y,U,R);const N=x===0?new Et(this.pal?.ridgeBot||"#213634"):new Et("#2e3e52"),z=x===0?new Et(this.pal?.ridgeTop||"#3e5a49"):new Et("#5a6d82");if(g.push(N.r,N.g,N.b,z.r,z.g,z.b),A<p){const V=(x*(p+1)+A)*2;m.push(V,V+1,V+2,V+1,V+3,V+2)}}}d.setAttribute("position",new Kt(f,3)),d.setAttribute("color",new Kt(g,3)),d.setIndex(m),d.computeVertexNormals();const S=new q({vertexColors:!0,roughness:1,side:Re});this.group.add(new I(d,S))}_buildKanchenjunga(t,e){const n=new Tt,i=t.sampleAtDistance(t.arcLength*.85).pos;n.position.set(i.x-160,i.y-38,i.z-960);const r=[{x:-560,h:320,r:300},{x:-275,h:435,r:325},{x:0,h:540,r:380},{x:270,h:415,r:305},{x:540,h:305,r:285}],a=new q({color:this.pal?.peakRock||"#2d3a52",roughness:.94,flatShading:!0,fog:!0}),o=new q({color:this.pal?.peakSnow||"#d4dde6",emissive:e.sunGlow,emissiveIntensity:.03,roughness:.72,flatShading:!0,fog:!0});r.forEach((c,l)=>{const h=new Ve(c.r,c.h,14),d=new I(h,a);d.position.set(c.x,c.h*.42,l%2*-65),d.rotation.y=l*.7,d.scale.set(1.25,1,.82),n.add(d);const f=new Ve(c.r*.62,c.h*.57,14),m=new I(f,o);m.position.set(c.x,c.h*.71,l%2*-65),m.rotation.y=l*.7,m.scale.set(1.26,1,.84),n.add(m)}),this.kanchenjungaGroup=n,this.snowMat=o,this.group.add(n)}applyMood(t){this.mood=t,this.skyUniforms.uZenith.value.set(t.zenithColor),this.skyUniforms.uHorizon.value.set(t.horizonColor),this.skyUniforms.uSunColor.value.set(t.sunGlow),this.skyUniforms.uNight&&(this.skyUniforms.uNight.value=t.night||0),this.sunDirVec.set(...t.sunDir).normalize(),this.skyUniforms.uSunDir.value.copy(this.sunDirVec),this.sun.color.set(t.sunColor),this.sun.intensity=t.sunIntensity,this.ambient.color.set(t.ambientColor),this.ambient.intensity=t.ambientIntensity*1.12,this.hemi.color.set(t.hemiSky),this.hemi.groundColor.set(t.hemiGround),this.hemi.intensity=t.hemiIntensity*1.15,this.scene.fog&&(this.scene.fog.color.set(t.fogColor),this.scene.fog.density=t.fogDensity),this.snowMat&&(this.snowMat.color.set("#d4dde6").lerp(new Et(t.snowTint),.35),this.snowMat.emissive.set(t.sunGlow),this.snowMat.emissiveIntensity=t.id==="golden"?.08:t.id==="dusk"?.09:t.id==="dawn"?.04:.015),this.cloudMat&&(this.cloudMat.color.set(t.cloudColor),this.cloudMat.opacity=t.rain>.3?.44:.28)}_buildVegetation(t){const e=jr(t.chapter.seed+303),n=t.surface==="trail",i=n?680:620,r=new Mt(.16,.34,8.2,8),a=new q({color:"#3e2c1d",roughness:.96}),o=new Ve(2.85,5.4,9),c=new Ve(2.2,4.9,9),l=new Ve(1.45,4.2,9),h=new q({color:"#ffffff",roughness:.84,flatShading:!0}),d=new Dn(r,a,i),f=new Dn(o,h,i),m=new Dn(c,h,i),g=new Dn(l,h,i);f.castShadow=!0,m.castShadow=!0,g.castShadow=!0;const _=(this.pal?.treeColors||["#193722","#1f4328","#274f2d","#2c5832","#1c3c29"]).map(b=>new Et(b)),u=new Jt;for(let b=0;b<i;b++){const E=15+e()*(t.arcLength-35),A=(e()<.38?-1:1)<0?-(t.halfWidth+8.5+e()*52):t.halfWidth+(n?5.2:8.5)+e()*48,M=t.worldTerrainPoint(E,A),y=.72+e()*1.02,R=e()*Math.PI*2;u.position.set(M.x,M.y+2.4*y-.8,M.z),u.rotation.set(0,R,0),u.scale.set(y,y,y),u.updateMatrix(),d.setMatrixAt(b,u.matrix),u.position.set(M.x,M.y+5.7*y,M.z),u.updateMatrix(),f.setMatrixAt(b,u.matrix),u.position.set(M.x,M.y+8.3*y,M.z),u.rotation.set(0,R+.55,0),u.updateMatrix(),m.setMatrixAt(b,u.matrix),u.position.set(M.x,M.y+10.6*y,M.z),u.rotation.set(0,R+1.1,0),u.updateMatrix(),g.setMatrixAt(b,u.matrix);const U=_[Math.floor(e()*_.length)];f.setColorAt(b,U),m.setColorAt(b,U.clone().multiplyScalar(1.12)),g.setColorAt(b,U.clone().multiplyScalar(1.22))}this.group.add(d,f,m,g);const p=n?680:420,v=new lt(2.6,1.35,1.25),S=new q({color:this.pal?.bushColor||(n?"#3d7029":"#356129"),roughness:.92,flatShading:!0}),x=new Dn(v,S,p);x.receiveShadow=!0;for(let b=0;b<p;b++){const E=12+e()*(t.arcLength-28),A=(e()<.5?-1:1)<0?-(t.halfWidth+2.8+e()*26):t.halfWidth+(n?2.1:5.4)+e()*22,M=t.worldTerrainPoint(E,A),y=t.sampleAtDistance(E),R=.72+e()*.65;u.position.set(M.x,M.y+.15,M.z),u.rotation.set(0,Math.atan2(-y.tangent.x,-y.tangent.z),0),u.scale.set(R,.8+e()*.35,R*1.1),u.updateMatrix(),x.setMatrixAt(b,u.matrix)}this.group.add(x)}_buildCloudSea(t,e){const n=jr(901),i=new as({map:this.textures.glowSprite,color:e.cloudColor,transparent:!0,opacity:e.id==="mist"?.42:.28,depthWrite:!1});this.cloudMat=i;for(let r=0;r<60;r++){const a=n()*t.arcLength,o=t.sampleAtDistance(a),c=-(32+n()*190),l=new dl(i),h=o.pos.clone().addScaledVector(o.right,c);h.y-=18+n()*34,l.position.copy(h);const d=65+n()*115;l.scale.set(d*1.8,d*.72,1),l.userData={baseX:h.x,speed:1.5+n()*2.5,phase:n()*Math.PI*2},this.group.add(l),this.cloudSprites.push(l)}}update(t,e){this.skyUniforms?.uTime&&(this.skyUniforms.uTime.value=e);for(const n of this.cloudSprites)n.position.x=n.userData.baseX+Math.sin(e*.08+n.userData.phase)*14}}function V0(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Ys(s,t,e,n,i,r="#5e6d73"){const a=new Tt,o=new I(new lt(t,e,n),new q({map:s.makeBuildingFacade(i,Math.max(2,Math.round(t/2.2)),Math.max(1,Math.round(e/2.8))),roughness:.85}));o.position.y=e*.5,o.castShadow=!0,o.receiveShadow=!0,a.add(o);const c=new I(new lt(t*1.02,8.5,n*1.02),new q({map:s.stoneWall.map,bumpMap:s.stoneWall.bumpMap,bumpScale:.14,roughness:.94}));c.position.y=-4.2,c.receiveShadow=!0,a.add(c);const l=new I(new Ve(Math.hypot(t,n)*.58,2.1,4),new q({map:s.tinRoof.map,bumpMap:s.tinRoof.bumpMap,bumpScale:.1,color:r,roughness:.58,metalness:.35}));return l.rotation.y=Math.PI*.25,l.position.y=e+1.02,l.scale.set(1.06,1,n/t),l.castShadow=!0,a.add(l),a}function G0(s,t,e,n="#1b5139"){const i=new Tt,r=new q({color:"#2b2d30",metalness:.5,roughness:.5});for(const o of[-1.25,1.25]){const c=new I(new Mt(.06,.06,7.6,6),r);c.position.set(o,-.6,0),i.add(c)}const a=new I(new lt(3.2,1.38,.1),new q({map:s.makeSignTexture(t,e,n),roughness:.45}));return a.position.y=2.7,a.castShadow=!0,i.add(a),i}function H0(s,t,e,n){const i=t.sampleAtDistance(e),r=new Tt,a=new q({color:"#4d3a27",roughness:.92}),o=6.2;for(const m of[-1,1]){const g=i.pos.clone().addScaledVector(i.right,m*(n+1.1)),_=new I(new Mt(.07,.1,o,6),a);_.position.set(g.x,g.y+o*.5-.2,g.z),_.castShadow=!0,r.add(_)}const c=(n+1.1)*2,l=new Bn(c,.65,14,2),h=l.attributes.position;for(let m=0;m<h.count;m++){const _=h.getX(m)/(c*.5);h.setY(m,h.getY(m)-(1-_*_)*.68)}l.computeVertexNormals();const d=new q({map:s.prayerFlag,side:Re,roughness:.85}),f=new I(l,d);return f.position.copy(i.pos),f.position.y+=o-.72,f.rotation.y=Math.atan2(-i.tangent.x,-i.tangent.z),r.add(f),{group:r,mesh:f,phase:e*.17}}function ns(s,t="#2a221c"){const e=new Tt,n=new I(new Mt(.24,.3,1.12,8),new q({color:s,roughness:.88}));n.position.y=.72,n.castShadow=!0,e.add(n);const i=new I(new fe(.18,10,10),new q({color:"#c48d68",roughness:.75}));i.position.y=1.48,e.add(i);const r=new I(new Mt(.2,.23,.14,10),new q({color:t,roughness:.85}));return r.position.y=1.62,e.add(r),e}class W0{constructor(t,e,n,i){this.scene=t,this.road=e,this.chapter=n,this.textures=i,this.group=new Tt,this.prayerFlags=[],this.trainState=null,this._buildPrayerFlags(),this._buildRoadsideSettlements(),this._buildSignposts(),this._buildBatasiaLoop(),this._buildGhoomMonastery(),this._buildHappyValleyEstate(),this._buildChowrastaMall(),this._buildTigerHillObservatory(),this.scene.add(this.group)}_buildPrayerFlags(){for(let e=0;e<28;e++){const n=90+(e+.3)/28*(this.road.arcLength-140),i=H0(this.textures,this.road,n,this.road.halfWidth);this.group.add(i.group),this.prayerFlags.push(i)}}_buildRoadsideSettlements(){const t=V0(this.chapter.seed+505),e=["#d6c7ac","#b6cbd6","#dfc3a8","#c6d1b6","#e0d6c2"],n=["#3d5c66","#7d3a2d","#495259","#2f5e4d"],i=34;for(let r=0;r<i;r++){const a=90+r/i*(this.road.arcLength-190)+(t()-.5)*32,o=this.road.sampleAtDistance(a),l=(t()<.25?-1:1)*(this.road.halfWidth+9.2+t()*4.5),h=this.road.worldTerrainPoint(a,l),d=Ys(this.textures,5+t()*4.5,4.6+t()*3.8,4.6+t()*3.2,e[Math.floor(t()*e.length)],n[Math.floor(t()*n.length)]);d.position.copy(h),d.position.y-=.4,d.rotation.y=Math.atan2(-o.tangent.x,-o.tangent.z),this.group.add(d)}{const a=this.road.sampleAtDistance(128),o=this.road.worldTerrainPoint(128,this.road.halfWidth+5.2),c=Ys(this.textures,4.6,3.2,3.4,"#e0c79c","#8f3224");c.position.copy(o),c.position.y-=.1,c.rotation.y=Math.atan2(-a.tangent.x,-a.tangent.z)-.35,this.group.add(c);const l=this.road.worldTerrainPoint(124,this.road.halfWidth+2.2),h=ns("#b54242","#e0a938");h.position.copy(l),h.position.y+=.05,this.group.add(h)}}_buildSignposts(){const t=(e,n,i,r,a)=>{const o=e*this.road.arcLength,c=this.road.sampleAtDistance(o),l=G0(this.textures,i,r,a),h=n*(this.road.halfWidth+1.5),d=this.road.worldTerrainPoint(o,h);l.position.set(d.x,Math.max(d.y,c.pos.y-.1),d.z),l.rotation.y=Math.atan2(c.tangent.x,c.tangent.z),this.group.add(l)};t(.015,-1,"BATASIA LOOP","ELEV. 2,120 M","#1b5139"),t(.16,-1,"GHOOM MONASTERY","ELEV. 2,258 M","#702b24"),t(.32,1,"HAPPY VALLEY","TEA ESTATE · RAIN","#235933"),t(.52,-1,"CHOWRASTA","MALL ROAD · 2,140 M","#1b5139"),t(.7,1,"HILL CART RD","HAIRPIN CLIMB","#b87a14"),t(.86,-1,"TIGER HILL","OBSERVATORY 2,590 M","#702b24")}_buildBatasiaLoop(){const e=this.road.worldTerrainPoint(148,-26);e.y+=1.2;const n=new Tt;n.position.copy(e);const i=new I(new Mt(20,25,18,36),new q({map:this.textures.stoneWall.map,bumpMap:this.textures.stoneWall.bumpMap,bumpScale:.18,roughness:.92}));i.position.y=-6.75,i.receiveShadow=!0,n.add(i);const r=new I(new Mt(19.6,19.6,.35,36),new q({color:"#3b6633",roughness:.92}));r.position.y=2.2,r.receiveShadow=!0,n.add(r);const a=new I(new lt(5.5,2.2,5.5),new q({color:"#c8c4b8",roughness:.85}));a.position.y=3.2,n.add(a);const o=new I(new Mt(.65,1.35,9.5,4),new q({color:"#d8d4c8",roughness:.8}));o.position.y=8.8,o.rotation.y=Math.PI*.25,o.castShadow=!0,n.add(o);const c=17.5,l=new I(new Ge(c,.55,6,48),new q({color:"#45484c",roughness:.9}));l.rotation.x=Math.PI*.5,l.position.y=2.45,n.add(l);const h=new Tt;h.position.y=2.65,n.add(h);const d=[],f=new q({map:this.textures.dhrTrainSide,roughness:.45}),m=new q({color:"#dfe3e6",roughness:.5}),g=new Tt,_=new I(new Mt(.75,.78,3.2,14),new q({color:"#215486",metalness:.55,roughness:.35}));_.rotation.x=Math.PI*.5,_.position.set(0,1.15,.5),g.add(_);const u=new I(new lt(1.75,2.2,1.85),new q({color:"#215486",roughness:.45}));u.position.set(0,1.3,-1.5),g.add(u);const p=new I(new Mt(.24,.32,1.15,10),new q({color:"#1b1d20",metalness:.7,roughness:.35}));p.position.set(0,2.05,1.35),g.add(p),d.push(g),h.add(g);for(let v=0;v<2;v++){const S=new Tt,x=new I(new lt(1.85,2,4.6),f);x.position.y=1.25,S.add(x);const b=new I(new lt(2,.28,4.85),m);b.position.y=2.38,S.add(b),d.push(S),h.add(S)}this.group.add(n),this.trainState={center:e,trackRadius:c,cars:d,angle:.4,steamPoint:new Jt},p.add(this.trainState.steamPoint),this.trainState.steamPoint.position.y=.65}_buildGhoomMonastery(){const t=this.road.arcLength*.175,e=this.road.sampleAtDistance(t),n=this.road.worldTerrainPoint(t,13.5);n.y+=.2;const i=new Tt;i.position.copy(n),i.rotation.y=Math.atan2(-e.tangent.x,-e.tangent.z);const r=new q({map:this.textures.monasteryWall,roughness:.78}),a=new q({color:"#e6b742",emissive:"#784e00",emissiveIntensity:.35,metalness:.85,roughness:.22}),o=new I(new lt(15,7.5,11),r);o.position.y=3.75,o.castShadow=!0,o.receiveShadow=!0,i.add(o);const c=new I(new Ve(11.5,3.2,4),a);c.position.y=9,c.rotation.y=Math.PI*.25,i.add(c);const l=new I(new lt(7.2,2.8,5.4),r);l.position.y=10.2,i.add(l);const h=new I(new Ve(6.2,2.6,4),a);h.position.y=12.6,h.rotation.y=Math.PI*.25,i.add(h);const d=new I(new Mt(.1,.55,2.6,10),a);d.position.y=14.8,i.add(d);const f=new cr("#ffbb66",14,24);f.position.set(-4,3,6.2),i.add(f);for(let g=0;g<5;g++){const _=new I(new Mt(.28,.28,.65,10),a);_.position.set(-5+g*1.1,1.35,5.9),i.add(_)}const m=ns("#9e1f1f","#e0a938");m.position.set(-7.2,0,6.6),i.add(m),this.group.add(i)}_buildHappyValleyEstate(){const t=this.road.arcLength*.35,e=this.road.sampleAtDistance(t),n=this.road.worldTerrainPoint(t,14.5),i=new Tt;i.position.copy(n),i.rotation.y=Math.atan2(-e.tangent.x,-e.tangent.z);const r=Ys(this.textures,16,7.2,9.5,"#e8e2d2","#2b6147");i.add(r);const a=new I(new Mt(.45,.72,11,10),new q({color:"#6b4739",roughness:.9}));a.position.set(6.2,5.5,-2.5),i.add(a);const o=ns("#3a7352","#4a372a");o.position.set(-5.8,0,5.5),i.add(o),this.group.add(i)}_buildChowrastaMall(){const t=this.road.arcLength*.545,e=this.road.sampleAtDistance(t),n=this.road.worldTerrainPoint(t,12.5),i=new Tt;i.position.copy(n),i.rotation.y=Math.atan2(-e.tangent.x,-e.tangent.z);const r=Ys(this.textures,6.5,11.5,6.5,"#dfd4bf","#702b24");i.add(r);const a=new I(new hn(1.15,20),new q({color:"#f7efd8",emissive:"#ffcf88",emissiveIntensity:.55}));a.position.set(0,9.2,3.32),i.add(a);const o=ns("#9c6334","#262b30");o.position.set(-6.2,0,2.5),i.add(o),this.group.add(i)}_buildTigerHillObservatory(){const t=this.road.arcLength-22,e=this.road.sampleAtDistance(t),n=e.pos.clone().addScaledVector(e.right,-1.5),i=new Tt;i.position.copy(n),i.rotation.y=Math.atan2(-e.tangent.x,-e.tangent.z);const r=new I(new Mt(14,16,1.2,24),new q({map:this.textures.stoneWall.map,roughness:.85}));r.position.set(0,-.4,-14),r.receiveShadow=!0,i.add(r);const a=new I(new Mt(4.2,4.9,8.2,16),new q({color:"#dfd6c5",roughness:.75}));a.position.set(6.5,4.1,-12),a.castShadow=!0,i.add(a);const o=new I(new fe(4.5,18,12,0,Math.PI*2,0,Math.PI*.5),new q({color:"#39556e",metalness:.6,roughness:.3}));o.position.set(6.5,8.1,-12),i.add(o);const c=new cr("#ffaa55",22,42);c.position.set(0,6.2,-10),i.add(c);const l=ns("#465a73","#2e2924");l.position.set(-2.5,.2,-6.5),i.add(l),this._buildArrivalBeacon(e,"#ff9f5a"),this.group.add(i)}_buildArrivalBeacon(t,e){const n=new Tt,i=new xe({color:e,transparent:!0,opacity:.22,depthWrite:!1,blending:ls,side:Re}),r=new I(new Mt(2.6,3.8,34,18,1,!0),i);r.position.copy(t.pos),r.position.y+=17,n.add(r);const a=new I(new Ge(this.road.halfWidth*.92,.14,10,32),new xe({color:e}));a.rotation.x=Math.PI*.5,a.position.copy(t.pos),a.position.y+=.2,n.add(a),this.group.add(n)}update(t,e){for(const n of this.prayerFlags)n.mesh.rotation.x=Math.sin(e*2.6+n.phase)*.18;this.trainState&&(this.trainState.angle+=t*.18,this.trainState.cars.forEach((n,i)=>{const r=this.trainState.angle-i*.34;n.position.set(Math.cos(r)*this.trainState.trackRadius,0,Math.sin(r)*this.trainState.trackRadius),n.rotation.y=-r}))}}function X0(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}const Uc=[{t:"DARJEELING CHAI",s:"Fresh First Flush",bg:"#7a3322"},{t:"HOT MOMOS",s:"Steamed & Fried",bg:"#91421e"},{t:"GHOOM BAZAAR",s:"Local Market",bg:"#1b5139"},{t:"HILL BAKERY",s:"Warm Buns & Tea",bg:"#5a3a22"},{t:"TEA HOUSE",s:"Since 1954",bg:"#264f44"},{t:"PHARMACY",s:"Hill Medical Store",bg:"#204a6c"},{t:"WOOLEN SHOP",s:"Shawls & Caps",bg:"#6b3248"},{t:"MOTO GARAGE",s:"Tyres & Repairs",bg:"#3a424c"}],Nc=["#d9ccb8","#c7b8a3","#b8c4bc","#d4b898","#c4a892","#b9c2cc","#c9b498"],Fc=["#4f6166","#6e4738","#48594f","#57616d","#73543d"];function q0(s,t,e,n,i,r,a){const o=new Tt,c=new I(new lt(t,e,n),new q({map:s.makeBuildingFacade(i,Math.max(2,Math.round(t/2.2)),Math.max(1,Math.round(e/2.6))),roughness:.85}));c.position.y=e*.5,c.castShadow=!0,c.receiveShadow=!0,o.add(c);const l=new I(new lt(t*1.03,12,n*1.03),new q({map:s.stoneWall.map,bumpMap:s.stoneWall.bumpMap,bumpScale:.14,roughness:.94}));l.position.y=-5.9,o.add(l);const h=new I(new lt(t*.96,.14,1.5),new q({color:a.bg,roughness:.72}));h.position.set(0,2.75,n*.5+.65),h.rotation.x=.24,o.add(h);const d=new I(new lt(Math.min(t*.88,3.6),.96,.12),new q({map:s.makeSignTexture(a.t,a.s,a.bg),roughness:.48}));d.position.set(0,3.4,n*.5+.12),o.add(d);const f=new I(new Ve(Math.hypot(t,n)*.59,2,4),new q({map:s.tinRoof.map,color:r,roughness:.55,metalness:.35}));f.rotation.y=Math.PI*.25,f.position.y=e+.96,f.scale.set(1.06,1,n/t),f.castShadow=!0,o.add(f);const m=new I(new fe(.11,8,8),new xe({color:"#ffd994"}));return m.position.set(0,2.48,n*.5+1.05),o.add(m),o}function Va(s,t){const e=new Tt,n=new I(new Mt(.1,.11,.82,8),new q({color:"#242933",roughness:.9}));n.position.y=.41,e.add(n);const i=new I(new Pe(.15,.34,6,10),new q({color:s,roughness:.86}));i.position.y=1.05,e.add(i);const r=new I(new Ge(.1,.03,6,10),new q({color:t,roughness:.88}));r.rotation.x=Math.PI*.5,r.position.y=1.32,e.add(r);const a=new I(new fe(.125,10,10),new q({color:"#b8825a",roughness:.7}));return a.position.y=1.48,e.add(a),e}function Y0(s,t,e,n){const i=t.sampleAtDistance(e),r=t.worldTerrainPoint(e,t.halfWidth+4.2),a=new Tt;a.position.copy(r),a.rotation.y=Math.atan2(-i.tangent.x,-i.tangent.z);const o=new q({color:"#614026",roughness:.88}),c=new q({map:s.tinRoof.map,color:"#6e4e38",roughness:.58,metalness:.32});for(const[S,x]of[[-1.9,-1],[1.9,-1],[-1.9,1],[1.9,1]]){const b=new I(new Mt(.065,.075,2.75,6),o);b.position.set(S,1.37,x),a.add(b)}const l=new I(new lt(4.4,.14,2.8),c);l.position.set(0,2.82,0),l.rotation.x=-.14,l.castShadow=!0,a.add(l);const h=new I(new lt(3.6,.92,.9),o);h.position.set(0,.46,-.35),h.castShadow=!0,a.add(h);const d=new I(new lt(3.4,.9,.1),new q({map:s.makeSignTexture(`${n.split(" ")[0].toUpperCase()} CHAI`,"Hot Darjeeling Tea · Rest Stop","#7a3322"),roughness:.46}));d.position.set(0,3.25,.95),a.add(d);const f=new I(new fe(.14,10,10),new xe({color:"#ffcf7a"}));f.position.set(0,2.48,.35),a.add(f);const m=new cr("#ffb963",4.5,16,1.6);m.position.set(0,2.4,.5),a.add(m);const g=new I(new Mt(.14,.18,.24,10),new q({color:"#b8bec4",metalness:.9,roughness:.25}));g.position.set(-.7,1.04,-.35),a.add(g);const _=new q({color:"#f2ece1",roughness:.3});for(const S of[-.1,.35,.78]){const x=new I(new Mt(.048,.036,.095,10),_);x.position.set(S,.97,-.2),a.add(x)}const u=Va("#8f4b2c","#e8c170");u.position.set(-.85,0,-1.2),a.add(u);const p=Va("#425948","#c44536");p.position.set(1.05,0,.75),p.rotation.y=-1.2,a.add(p);const v=new I(new lt(4.6,6,3.4),new q({map:s.stoneWall.map,roughness:.95}));return v.position.y=-3,a.add(v),a}class K0{constructor(t,e,n){this.group=new Tt,this.bulbs=[],this.locals=[],this.flags=[];const i=X0(2027),r=new q({color:"#24292f",metalness:.65,roughness:.42}),a=new xe({color:"#ffcf80"}),o=new q({color:"#787b7d",roughness:.9});for(const c of e.townZones||[]){const l=c.startS,h=c.endS;for(let d=l;d<h;d+=16+i()*8){const f=e.sampleAtDistance(d),m=Math.atan2(-f.tangent.x,-f.tangent.z);for(const g of[-1,1]){if(g===-1&&i()<.34)continue;const _=5.4+i()*3.8,u=4.6+i()*4.4,p=4.4+i()*2.2,v=g*(e.halfWidth+4+p*.45),S=e.worldTerrainPoint(d,v),x=Uc[Math.floor(i()*Uc.length)],b=Nc[Math.floor(i()*Nc.length)],E=Fc[Math.floor(i()*Fc.length)],C=q0(n,_,u,p,b,E,x);if(C.position.copy(S),C.rotation.y=m+(g===1?-Math.PI*.5:Math.PI*.5),this.group.add(C),i()<.55){const A=e.worldTerrainPoint(d+(i()-.5)*4,g*(e.halfWidth+1.45)),M=Va(["#7d3b46","#3b5c49","#5e4b3a","#44586e","#8c5233"][Math.floor(i()*5)],["#e8b366","#c44536","#e6dfd3","#6da384"][Math.floor(i()*4)]);M.position.copy(A),M.rotation.y=m+(g===1?-Math.PI*.5:Math.PI*.5)+(i()-.5)*.6,M.userData={baseY:A.y,phase:i()*Math.PI*2},this.group.add(M),this.locals.push(M)}}if(Math.floor(d)%32<20)for(const g of[-1,1]){const _=f.pos.clone().addScaledVector(f.right,g*(e.halfWidth+.55)),u=new I(new lt(.95,.24,14),o);u.position.set(_.x,_.y+.08,_.z),u.rotation.y=m,this.group.add(u)}if(Math.floor(d-l)%42<18){for(const v of[-1,1]){const S=f.pos.clone().addScaledVector(f.right,v*(e.halfWidth+1)),x=new I(new Mt(.06,.09,5.4,6),r);x.position.set(S.x,S.y+2.5,S.z),this.group.add(x);const b=new I(new fe(.16,8,8),a);b.position.set(S.x,S.y+5.2,S.z),this.group.add(b)}const g=(e.halfWidth+1.1)*2,_=new Bn(g,.45,10,1),u=_.attributes.position;for(let v=0;v<u.count;v++){const S=u.getX(v)/(g*.5);u.setY(v,u.getY(v)-(1-S*S)*.55)}_.computeVertexNormals();const p=new I(_,new q({map:n.prayerFlag,side:Re,roughness:.85}));p.position.copy(f.pos),p.position.y+=5.1,p.rotation.y=m,this.group.add(p),this.flags.push({mesh:p,phase:d*.13})}}this.group.add(Y0(n,e,c.chaiStopS,c.name))}t.add(this.group)}update(t){for(const e of this.flags)e.mesh.rotation.x=Math.sin(t*2.1+e.phase)*.06;for(const e of this.locals)e.position.y=e.userData.baseY+Math.abs(Math.sin(t*1.4+e.userData.phase))*.025}}function $0(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function j0(){const s=new Tt,t=new q({color:"#5a5f5d",roughness:.94,flatShading:!0}),e=new q({color:"#3f5a38",roughness:.95,flatShading:!0});for(let n=0;n<3;n++){const i=n===0?.68:.42+Math.random()*.16,r=new I(new so(i,0),n===2?e:t);r.position.set((n-1)*.56,i*.52,n%2*.25),r.scale.set(1.2,.78,1),r.rotation.set(n*.5,n*1.1,0),r.castShadow=!0,r.receiveShadow=!0,s.add(r)}return s}function Z0(){const s=new Tt,t=new q({color:"#e6631e",roughness:.55}),e=new q({color:"#f2eee4",roughness:.6}),n=new q({color:"#26292e",metalness:.5,roughness:.5});for(const r of[-1,1]){const a=new I(new Mt(.05,.06,1.15,6),n);a.position.set(r,.57,0),a.castShadow=!0,s.add(a)}for(let r=0;r<5;r++){const a=new I(new lt(.46,.26,.09),r%2===0?t:e);a.position.set(-.92+r*.46,.86,0),a.castShadow=!0,s.add(a)}const i=new I(new fe(.09,10,8),new q({color:"#ffb324",emissive:"#ff9000",emissiveIntensity:2.2}));i.position.set(0,1.12,0),s.add(i);for(const r of[-1.45,1.45]){const a=new I(new Ve(.18,.48,8),t);a.position.set(r,.24,.35),a.castShadow=!0,s.add(a)}return{group:s,beacon:i}}function J0(){const s=new Tt,t=new q({color:"#4c3522",roughness:.96}),e=new I(new Mt(.24,.29,3.1,8),t);return e.rotation.z=Math.PI*.5,e.position.y=.22,e.castShadow=!0,s.add(e),s}function Q0(){const s=new I(new hn(1.75,18),new q({color:"#2e4147",metalness:.78,roughness:.08,transparent:!0,opacity:.72}));return s.rotation.x=-Math.PI*.5,s.scale.set(1.25,.9,1),s.position.y=.05,s}function tg(s){const t=new Tt,e=new q({color:"#e8b31e",roughness:.65}),n=new q({color:"#222428",roughness:.75}),i=6,r=s*1.85/i;for(let a=0;a<i;a++){const o=new I(new Mt(.24,.24,r,10,1,!1,0,Math.PI),a%2===0?e:n);o.rotation.z=Math.PI*.5,o.rotation.x=-Math.PI*.5,o.position.set(-s*.92+(a+.5)*r,.01,0),o.scale.set(.65,1,1.8),t.add(o)}return t}function eg(s="#d9d3c7"){const t=new Tt,e=new q({color:s,roughness:.95}),n=new q({color:"#2e2721",roughness:.85}),i=new I(new lt(.46,.44,.92),e);i.position.y=.56,i.castShadow=!0,t.add(i);const r=new I(new lt(.26,.28,.34),e);r.position.set(0,.78,-.52),t.add(r);for(const a of[-.09,.09]){const o=new I(new Ve(.032,.2,6),n);o.position.set(a,.97,-.44),o.rotation.x=-.5,t.add(o)}for(const[a,o]of[[-.14,-.32],[.14,-.32],[-.14,.32],[.14,.32]]){const c=new I(new Mt(.045,.038,.42,6),n);c.position.set(a,.21,o),t.add(c)}return t}function ng(){const s=new Tt,t=new I(new lt(.75,.52,.06),new q({color:"#f7ebd0",emissive:"#f2b857",emissiveIntensity:.55,roughness:.4}));t.position.y=1.15,s.add(t);const e=new I(new Mt(.11,.11,.08,12),new q({color:"#c22929",emissive:"#941818",emissiveIntensity:.65}));e.rotation.x=Math.PI*.5,e.position.set(0,1.15,.04),s.add(e);const n=new I(new Ge(.65,.035,8,22),new xe({color:"#ffd37a",transparent:!0,opacity:.72}));return n.rotation.x=Math.PI*.5,n.position.y=.18,s.add(n),{group:s,card:t,seal:e}}class ig{constructor(t,e,n=404){this.scene=t,this.road=e,this.group=new Tt,this.items=[],this.postcards=[],this.goats=[],this.beacons=[];const i=$0(n),r=185,o=e.arcLength-180-r,c=56;for(let h=0;h<c;h++){const d=(h+.35+i()*.4)/c,f=r+d*o,m=e.sampleAtDistance(f),_=(i()<.5?-1:1)*(1.55+i()*1.45),u=i();let p="boulder",v,S=1.1;if(d>.25&&d<.55&&u<.35)p="puddle",v=Q0(),S=1.65;else if(d>.28&&d<.58&&u<.58)p="log",v=J0(),S=1.35;else if(u<.72)p="boulder",v=j0(),S=1.1;else if(u<.88){p="barricade";const b=Z0();v=b.group,this.beacons.push(b.beacon),S=1.2}else{p="breaker",v=tg(e.halfWidth),v.position.copy(m.pos),v.rotation.y=Math.atan2(-m.tangent.x,-m.tangent.z),this.group.add(v),this.items.push({type:p,mesh:v,s:f,lat:0,radius:e.halfWidth,hitCd:0});continue}const x=m.pos.clone().addScaledVector(m.right,_);x.y+=Math.sin(m.bank)*_,v.position.copy(x),v.rotation.y=Math.atan2(-m.tangent.x,-m.tangent.z),this.group.add(v),this.items.push({type:p,mesh:v,s:f,lat:_,radius:S,hitCd:0,knocked:!1,velS:0,velLat:0,velY:0,rotVelX:0,rotVelZ:0,baseY:x.y,offY:0})}const l=12;for(let h=0;h<l;h++){const d=r+(h+.5)/l*o,f=e.sampleAtDistance(d),m=(h%2===0?-1:1)*(e.halfWidth*.42),g=eg(h%3===0?"#3c352f":"#e0d9cb"),_=f.pos.clone().addScaledVector(f.right,m);_.y+=Math.sin(f.bank)*m,g.position.copy(_),g.rotation.y=Math.atan2(-f.tangent.x,-f.tangent.z)+Math.PI*.5*(m>0?1:-1),this.group.add(g),this.goats.push({mesh:g,s:d,lat:m,targetLat:m,scooted:!1,hitCd:0,smp:f})}for(let h=0;h<12;h++){const d=210+h/11.4*(e.arcLength-360),f=e.sampleAtDistance(d),m=Math.sin(h*1.9)*(e.halfWidth*.46),g=ng(),_=f.pos.clone().addScaledVector(f.right,m);_.y+=Math.sin(f.bank)*m,g.group.position.copy(_),this.group.add(g.group),this.postcards.push({...g,s:d,lat:m,collected:!1,phase:h*.8})}this.scene.add(this.group)}shooGoatsNear(t){let e=!1;for(const n of this.goats)Math.abs(n.s-t)<42&&!n.scooted&&(n.scooted=!0,n.targetLat=Math.sign(n.lat||1)*(this.road.halfWidth+1.8),e=!0);return e}update(t,e,n,i){const r={hitObstacle:null,splash:!1,jump:!1,postcardIndex:-1},a=1.2+Math.sin(e*7)*1.2;for(const o of this.beacons)o.material.emissiveIntensity=a;for(let o=0;o<this.postcards.length;o++){const c=this.postcards[o];i&&i.has(o)&&(c.collected=!0),c.group.visible=!c.collected,!c.collected&&(c.card.rotation.y=e*1.8+c.phase,c.card.position.y=1.15+Math.sin(e*3+c.phase)*.14,c.seal.rotation.z=e*1.8+c.phase,c.seal.position.y=c.card.position.y,Math.abs(c.s-n.s)<2.2&&Math.abs(c.lat-n.lat)<1.85&&(c.collected=!0,c.group.visible=!1,r.postcardIndex=o))}for(const o of this.goats){if(Math.abs(o.lat-o.targetLat)>.08){o.lat+=Math.sign(o.targetLat-o.lat)*t*4.5;const c=o.smp.pos.clone().addScaledVector(o.smp.right,o.lat);c.y+=Math.sin(o.smp.bank)*o.lat+Math.abs(Math.sin(e*12))*.12,o.mesh.position.copy(c)}if(o.hitCd=Math.max(0,o.hitCd-t),!o.scooted&&o.hitCd<=0&&Math.abs(o.s-n.s)<1.65&&Math.abs(o.lat-n.lat)<1.05){o.hitCd=1.5,o.scooted=!0,o.targetLat=Math.sign(o.lat||1)*(this.road.halfWidth+1.8);const c=Math.sign(n.lat-o.lat||1);n.applyImpact?n.applyImpact({speedScale:.72,deflectLatVel:c*3.8,shake:.65,suspKick:-2.8,pitchKick:-.1,wobbleSec:.45,wobbleAmp:.12}):(n.speed*=.68,n.bumpShake=.7),r.hitObstacle="goat"}}for(const o of this.items){if(o.knocked){o.s+=o.velS*t,o.lat+=o.velLat*t,o.velY-=19*t,o.offY+=o.velY*t,o.offY<0&&(o.offY=0,o.velY=-o.velY*.25,o.velS*=.72,o.velLat*=.72),o.velS*=Math.max(0,1-t*1.4),o.velLat*=Math.max(0,1-t*1.4),o.mesh.rotation.x+=o.rotVelX*t,o.mesh.rotation.z+=o.rotVelZ*t,o.rotVelX*=Math.max(0,1-t*2.2),o.rotVelZ*=Math.max(0,1-t*2.2);const d=this.road.sampleAtDistance(Math.min(this.road.arcLength-10,o.s)),f=d.pos.clone().addScaledVector(d.right,o.lat);f.y+=Math.sin(d.bank)*o.lat+o.offY,o.mesh.position.copy(f);continue}o.hitCd>0&&(o.hitCd-=t);const c=Math.abs(o.s-n.s);if(c>2.6)continue;if(o.type==="breaker"){o.hitCd<=0&&c<1.05&&n.speed>7&&(o.hitCd=1.2,n.triggerJump(Math.min(5,n.speed*.19)),r.jump=!0);continue}const l=n.lat-o.lat,h=Math.hypot(c/1.55,l/o.radius);if(h<1&&o.hitCd<=0){o.hitCd=1.05;const d=l===0?1:Math.sign(l),f=h>.62,m=n.speed;o.type==="puddle"?(n.applyImpact?.({speedScale:.88,deflectLatVel:Math.sin(e*9)*1.4,shake:.3,suspKick:-1.1,pitchKick:-.02,slipSec:1.1}),r.splash=!0):o.type==="barricade"&&n.jumpHeight<.7?(o.knocked=!0,o.velS=Math.max(8,m*1.15),o.velLat=-d*(2.6+Math.random()*2.5),o.velY=3.2+Math.min(3,m*.1),o.rotVelX=7.5,o.rotVelZ=d*6,n.applyImpact?.({speedScale:f?.84:.72,deflectLatVel:d*2.4,shake:.78,suspKick:-3.2,pitchKick:-.11,wobbleSec:.45,wobbleAmp:.14}),r.hitObstacle="barricade"):o.type==="log"&&n.jumpHeight<.45?(m>14?(n.triggerJump(Math.min(4.6,m*.18)),n.applyImpact?.({speedScale:.78,shake:.72,suspKick:-4.2,pitchKick:.08,wobbleSec:.48,wobbleAmp:.13}),r.jump=!0):n.applyImpact?.({speedScale:.58,deflectLatVel:d*4.2,shake:.85,suspKick:-4,pitchKick:-.16,wobbleSec:.58,wobbleAmp:.16}),r.hitObstacle="log"):o.type==="boulder"&&n.jumpHeight<.55&&(n.applyImpact?.({speedScale:f?.78:.38,deflectLatVel:d*(f?4.8:7.8),shake:f?.75:1,suspKick:f?-3.4:-5.8,jumpVel:f?0:2.6,pitchKick:f?-.1:-.22,wobbleSec:f?.48:.85,wobbleAmp:f?.13:.22}),r.hitObstacle="boulder")}}return r}}function lr(s,t,e,n,i=.16,r=18){const a=new Tt,o=new Ge(s-t*.84,t,18,40),c=new I(o,n);c.rotation.y=Math.PI*.5,c.castShadow=!0,a.add(c);const l=new q({color:e,metalness:.86,roughness:.22}),h=new Ge(s-t*1.54,t*.34,12,34),d=new I(h,l);d.rotation.y=Math.PI*.5,a.add(d);const f=new q({color:"#22262c",metalness:.82,roughness:.3}),m=new I(new Mt(.058,.058,.135,16),f);m.rotation.z=Math.PI*.5,a.add(m);const g=new q({color:"#b4bcc4",metalness:.92,roughness:.2}),_=(s-t*1.58)*2,u=new Mt(.005,.005,_,5);for(let S=0;S<r/2;S++){const x=new I(u,g);x.rotation.x=S/(r/2)*Math.PI,x.position.x=S%2===0?.019:-.019,a.add(x)}const p=new q({color:"#c4cbd2",metalness:.96,roughness:.24}),v=new I(new Mt(i,i,.012,26),p);return v.rotation.z=Math.PI*.5,v.position.x=-.072,a.add(v),a}function sg(s,t){const e=[new rt(.001,-.34),new rt(.11,-.29),new rt(.18,-.18),new rt(.215,-.03),new rt(.195,.12),new rt(.13,.25),new rt(.065,.33),new rt(.001,.35)],n=new ur(e,28);n.rotateX(Math.PI*.5),n.scale(1.04,.72,1);const i=new I(n,s);i.castShadow=!0,i.receiveShadow=!0;const r=new Tt;r.add(i);const a=new I(new lt(.032,.016,.56),t);a.position.set(0,.155,-.02),r.add(a);const o=new q({color:"#1b1d20",roughness:.92});for(const c of[-1,1]){const l=new I(new lt(.02,.085,.21),o);l.position.set(c*.195,-.01,.09),l.rotation.y=c*-.14,r.add(l);const h=new I(new Mt(.038,.038,.012,16),t);h.rotation.z=Math.PI*.5,h.position.set(c*.21,.02,-.09),r.add(h)}return r}function rg(s=`WB 74
J 4208`){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d");e.fillStyle="#f2f0e6",e.fillRect(0,0,256,128),e.strokeStyle="#1b1d20",e.lineWidth=8,e.strokeRect(6,6,244,116),e.fillStyle="#1b1d20",e.font="bold 42px monospace",e.textAlign="center",e.textBaseline="middle";const n=s.split(`
`);e.fillText(n[0],128,42),e.fillText(n[1]||"",128,88);const i=new Li(t);return i.colorSpace=be,i}function Cl(s=!1){const t=new Tt,e=new q({color:s?"#2a5250":"#3a3228",roughness:.88}),n=new q({color:s?"#182022":"#231b14",roughness:.72}),i=new ei({color:s?"#1f2327":"#3a2214",roughness:.56,clearcoat:.18}),r=new q({color:s?"#c95b2a":"#1b120c",roughness:.42,metalness:.18}),a=new q({color:"#c9a672",roughness:.82}),o=new q({color:"#d9a854",metalness:.9,roughness:.22}),c=new q({color:"#181c20",roughness:.55,metalness:.35}),l=[],h=[],d=[];for(const f of[-1,1]){const m=s?new L(f*.31,.11,-.07):new L(f*.32,.14,.02),g=s?new L(f*.48,-.09,.34):new L(f*.49,-.1,.37);if(!s){const N=new I(new lt(.048,.056,.058),c);N.position.set(f*.235,.142,.02),t.add(N);const z=new I(new lt(.018,.016,.022),new xe({color:f===1?"#d94232":"#e0a938"}));z.position.set(f*.235,.168,.04),t.add(z)}const _=m.clone().add(new L(f*.02,-.012,.072)),u=_.clone().sub(g),p=u.length(),v=new Tt,S=new I(new Pe(.044,Math.max(.18,p-.08),8,14),e);S.position.copy(g).addScaledVector(u,.5),S.quaternion.setFromUnitVectors(new L(0,1,0),u.clone().normalize()),v.add(S);const x=new I(new Mt(.041,.046,.055,16),n);x.position.copy(_).addScaledVector(u.clone().normalize(),-.028),x.quaternion.copy(S.quaternion),v.add(x);const b=new I(new Ge(.042,.004,6,16),a);if(b.position.copy(_).addScaledVector(u.clone().normalize(),-.004),b.quaternion.copy(S.quaternion),b.rotateX(Math.PI*.5),v.add(b),f===-1){const N=new I(new Mt(.022,.022,.012,18),o);N.position.copy(_).add(new L(-.006,.036,.018)),N.rotation.z=.22,v.add(N);const z=new I(new hn(.0175,18),new xe({color:"#14191e"}));z.position.copy(N.position).add(new L(0,.007,0)),z.rotation.x=-Math.PI*.5,v.add(z);const V=new I(new lt(.002,.002,.012),new xe({color:"#f0b864"}));V.position.copy(z.position).add(new L(.002,.001,-.003)),V.rotation.y=.6,v.add(V)}t.add(v),d.push(v);const E=new Tt;E.position.copy(m),E.rotation.y=f*-.1;const C=new I(new Pe(.028,.056,8,14),i);C.rotation.z=Math.PI*.5,C.scale.set(.86,1,1.32),C.position.set(0,.02,.028),E.add(C);const A=new I(new Pe(.013,.068,6,12),r);A.rotation.z=Math.PI*.5,A.position.set(0,.038,.003),E.add(A);const M=new I(new lt(.072,.01,.022),a);M.position.set(0,.026,.06),E.add(M);const y=new I(new Pe(.0115,.042,6,10),i);y.position.set(-f*.048,-.002,.004),y.rotation.set(.28,0,f*1.05),E.add(y);const R=new Tt;R.position.set(0,.022,-.016);const U=[.048,.055,.052,.043];for(let N=0;N<4;N++){const z=(-.035+N*.0235)*(f===1?1:-1),V=new I(new Pe(.0102,U[N],6,10),i);V.position.set(z,-.018,-.018),V.rotation.x=1.08,R.add(V)}E.add(R),l.push(R),h.push(E),t.add(E)}return t.visible=!1,{group:t,fingerGroups:l,handGroups:h,forearmGroups:d}}function Rl(s=!1){const t=new Tt,e=new q({color:s?"#2f5e5b":"#41392c",roughness:.82}),n=new q({color:"#241e18",roughness:.78}),i=new q({color:"#222833",roughness:.9}),r=new q({color:"#b57f58",roughness:.68}),a=new q({color:"#2b1c13",roughness:.65}),o=new q({color:"#6b4c30",roughness:.86}),c=new q({color:"#3b291a",roughness:.88}),l=new q({color:s?"#222529":"#3d2415",roughness:.65}),h=new Tt;h.position.set(0,s?.99:.77,s?.16:.22),h.rotation.x=s?-.52:-.22;const d=new I(new Pe(.16,.3,8,14),e);d.scale.set(1.18,1,.72),d.position.y=.26,d.castShadow=!0,h.add(d);const f=new I(new Ge(.085,.024,8,16),n);f.rotation.x=Math.PI*.5,f.position.set(0,.49,-.01),h.add(f);const m=new I(new lt(.28,.34,.14),o);m.position.set(0,.29,.16),m.castShadow=!0,h.add(m);for(const A of[-1,1]){const M=new I(new lt(.04,.36,.24),c);M.position.set(A*.11,.31,.04),h.add(M)}const g=new I(new lt(.125,.085,.022),new q({color:"#eeddb8",roughness:.72}));g.position.set(.05,.42,.24),g.rotation.z=-.18,h.add(g);const _=new I(new Mt(.019,.019,.01,12),new q({color:"#bf2222",emissive:"#6e0e0e",emissiveIntensity:.6}));_.rotation.x=Math.PI*.5,_.position.set(.05,.42,.254),h.add(_);const u=new I(new Mt(.054,.06,.08,12),r);u.position.set(0,.52,-.02),h.add(u);const p=new ei({color:s?"#d95b26":"#232830",metalness:s?.25:.45,roughness:s?.3:.24,clearcoat:.78,clearcoatRoughness:.14}),v=new I(new fe(.146,22,18),p);v.position.set(0,.65,-.03),v.scale.set(.95,1.03,1.12),v.castShadow=!0,h.add(v);const S=new I(new lt(.035,.02,.26),new q({color:"#e8b366",roughness:.3}));if(S.position.set(0,.79,-.03),h.add(S),s){const A=new I(new lt(.22,.024,.15),p);A.position.set(0,.69,-.18),A.rotation.x=.24,h.add(A)}else{const A=new ei({color:"#d89d4a",metalness:.9,roughness:.08,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.92}),M=new I(new fe(.14,16,12,-Math.PI*.34,Math.PI*.68,Math.PI*.32,Math.PI*.36),A);M.position.set(0,.65,-.048),M.rotation.y=Math.PI,h.add(M)}const x=new q({color:"#c43e31",roughness:.92,side:Re}),b=new I(new Bn(.12,.62,2,8),x);b.position.set(.06,.45,.25),b.rotation.x=Math.PI*.42,h.add(b);for(const A of[-1,1]){const M=new I(new fe(.068,10,10),e);M.position.set(A*.19,.42,-.01),h.add(M);const y=new I(new Pe(.044,.22,6,8),e);y.position.set(A*.24,.36,-.11),y.rotation.set(1.05,0,A*-.22),h.add(y);const R=new I(new Pe(.038,.22,6,8),e);R.position.set(A*.29,.32,-.29),R.rotation.set(1.38,0,A*-.08),h.add(R);const U=new I(new fe(.046,10,10),l);U.position.set(A*(s?.31:.33),.32,s?-.45:-.42),h.add(U)}t.add(h);const E=new Tt,C=new Tt;for(const[A,M]of[[-1,E],[1,C]]){M.position.set(A*.145,s?.88:.72,s?.12:.18);const y=new I(new Pe(.062,.28,6,10),i);y.position.set(A*.045,-.12,-.14),y.rotation.x=.86,M.add(y);const R=new I(new fe(.06,8,8),n);R.position.set(A*.058,-.22,-.27),M.add(R);const U=new I(new Pe(.05,.28,6,10),i);U.position.set(A*.06,-.36,-.24),U.rotation.x=-.3,M.add(U);const N=new I(new lt(.1,.085,.22),a);N.position.set(A*.06,-.51,-.22),M.add(N),t.add(M)}return{rider:t,torsoPivot:h,scarf:b,leftLeg:E,rightLeg:C}}function Pl(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d"),e=new Li(s);return e.colorSpace=be,{canvas:s,ctx:t,tex:e,draw(n,i,r,a="KM/H"){t.fillStyle="#0d1318",t.fillRect(0,0,256,256),t.strokeStyle="#2d3a46",t.lineWidth=14,t.beginPath(),t.arc(128,128,102,Math.PI*.78,Math.PI*2.22),t.stroke(),t.strokeStyle=r>.82?"#ff5138":"#e8b664",t.lineWidth=14,t.beginPath(),t.arc(128,128,102,Math.PI*.78,Math.PI*(.78+r*1.44)),t.stroke(),t.fillStyle="#f2f5f8",t.font="bold 74px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText(String(Math.round(n)),128,126),t.fillStyle="#9aa8b8",t.font="bold 20px sans-serif",t.fillText(a,128,174),t.fillStyle="#f0a653",t.font="bold 26px monospace",t.fillText(i===0?"N":`G${i}`,128,214),e.needsUpdate=!0}}}function co(s,t){const e=new Tt,n=new Tt;e.add(n);const i=new ei({color:t.hex,metalness:.7,roughness:.15,clearcoat:1,clearcoatRoughness:.05}),r=new q({color:t.accent,metalness:.78,roughness:.22}),a=new q({color:"#1b1e23",metalness:.56,roughness:.42}),o=new q({color:"#dce2e8",metalness:.98,roughness:.12}),c=new q({color:"#2b2f35",metalness:.82,roughness:.32}),l=new q({color:t.seat,roughness:.72,metalness:.06}),h=new q({color:"#ffaa22",emissive:"#e07a00",emissiveIntensity:.7}),d=new q({color:"#191b1f",bumpMap:s.tireTread,bumpScale:.03,roughness:.92}),f=.34,m=.35,g=lr(f,.095,t.rim,d,.155,18);g.position.set(0,f,.74),n.add(g);const _=($,At,pt=.026,P=a,w=n)=>{const B=new L(...$),Q=new L(...At),et=B.distanceTo(Q),Z=new I(new Mt(pt,pt,et,10),P);Z.position.copy(B).addScaledVector(Q.clone().sub(B),.5),Z.quaternion.setFromUnitVectors(new L(0,1,0),Q.clone().sub(B).normalize()),Z.castShadow=!0,w.add(Z)};_([0,.78,-.45],[0,.64,.2],.032),_([0,.78,-.45],[0,.28,-.26],.028),_([0,.28,-.26],[0,.26,.24],.028);for(const $ of[-1,1])_([$*.12,.34,.24],[$*.145,f,.74],.023),_([$*.1,.58,.26],[$*.145,f+.02,.74],.02);const u=sg(i,r);u.position.set(0,.81,-.09),u.rotation.x=.16,n.add(u);const p=new I(new Mt(.042,.042,.026,16),o);p.position.set(0,.965,-.14),n.add(p);const v=new I(new lt(.32,.034,.38),a);v.position.set(0,.67,.3),v.rotation.x=-.12,n.add(v);const S=new I(new lt(.3,.056,.35),l);S.position.set(0,.708,.3),S.rotation.x=-.12,S.castShadow=!0,n.add(S);for(const $ of[-1,1]){const At=new I(new Mt(.024,.024,.09,10),o);At.position.set($*.1,.62,.38),n.add(At)}const x=new I(new Ge(f+.035,.08,10,26,Math.PI*.68),i);x.rotation.set(0,Math.PI*.5,.58),x.position.set(0,f,.74),x.scale.set(1,1,1.38),x.castShadow=!0,n.add(x);const b=new q({color:"#ff2b2b",emissive:"#ff1f1f",emissiveIntensity:1.4,roughness:.2}),E=new I(new lt(.18,.028,.032),b);E.position.set(0,.61,1.01),E.rotation.x=-.45,n.add(E);const C=new I(new lt(.16,.09,.015),new xe({map:rg(`WB 74
J 4208`)}));C.position.set(0,.5,1.05),C.rotation.x=-.3,n.add(C);for(const $ of[-1,1]){const At=new I(new fe(.024,8,8),h);At.position.set($*.14,.58,.99),n.add(At)}const A=new I(new lt(.28,.28,.36),a);A.position.set(0,.44,-.02),A.castShadow=!0,n.add(A);const M=new I(new Mt(.118,.122,.24,12),c);M.position.set(0,.58,-.08),M.rotation.x=-.18,n.add(M);for(let $=0;$<6;$++){const At=new I(new lt(.27,.011,.2),o);At.position.set(0,.5+$*.03,-.08),n.add(At)}const y=new I(new lt(.26,.24,.045),c);y.position.set(0,.48,-.34),y.rotation.x=-.25,n.add(y);const R=[];for(const $ of[-1,1]){_([$*.09,.56,-.16],[$*.17,.32,-.22],.026,o),_([$*.17,.32,-.22],[$*.21,.25,.28],.029,o);const At=new I(new Mt(.045,.035,.64,14),c);At.rotation.x=Math.PI*.47,At.position.set($*.22,.28,.57),At.castShadow=!0,n.add(At);const pt=new I(new hn(.034,12),new xe({color:"#0b0c0d"}));pt.position.set($*.22,.31,.892),n.add(pt);const P=new Jt;P.position.set($*.22,.31,.9),n.add(P),R.push(P)}const U=new Tt;U.position.set(0,.79,-.45),n.add(U);const N=-.46,z=new Tt;z.rotation.x=N,U.add(z);for(const $ of[-1,1]){const At=new I(new Mt(.029,.029,.46,12),a);At.position.set($*.125,-.18,0),z.add(At);const pt=new I(new Mt(.022,.022,.38,12),o);pt.position.set($*.125,-.42,0),z.add(pt);for(let P=0;P<4;P++){const w=new I(new Ge(.031,.008,6,12),a);w.rotation.x=Math.PI*.5,w.position.set($*.125,-.26-P*.028,0),z.add(w)}}const V=new I(new lt(.32,.042,.115),a);V.position.set(0,.04,0),z.add(V);const X=lr(m,.08,t.rim,d,.17,18);X.position.set(0,-.62,.02),z.add(X);const J=new I(new lt(.055,.09,.065),new q({color:"#c94c24",metalness:.72,roughness:.28}));J.position.set(-.09,-.58,-.11),z.add(J);const W=new I(new Ge(m+.032,.07,8,22,Math.PI*.44),i);W.rotation.set(0,Math.PI*.5,1),W.position.set(0,-.62,.02),z.add(W);const nt=new I(new Mt(.112,.092,.125,22),a);nt.rotation.x=Math.PI*.5,nt.position.set(0,.06,-.18),z.add(nt);const it=new I(new hn(.098,22),new q({color:"#fff6e0",emissive:"#ffe7b3",emissiveIntensity:2.3,roughness:.12}));it.position.set(0,.06,-.246),it.rotation.y=Math.PI,z.add(it);const ht=new Ml("#ffefd1",15,62,Math.PI*.23,.55,1.25);ht.position.set(0,.06,-.25);const Dt=new Jt;Dt.position.set(0,-2.5,-24),z.add(Dt),ht.target=Dt,z.add(ht);const qt=new I(new Mt(.015,.015,.78,12),a);qt.rotation.z=Math.PI*.5,qt.position.set(0,.14,.02),U.add(qt);const j=[];for(const $ of[-1,1]){const At=new I(new Mt(.022,.022,.14,10),l);At.rotation.z=Math.PI*.5,At.position.set($*.34,.14,.02),U.add(At);const pt=new I(new lt(.115,.013,.019),o);pt.position.set($*.28,.136,-.045),U.add(pt),j.push(pt);const P=new I(new Mt(.008,.008,.1,6),a);P.position.set($*.41,.09,.02),P.rotation.z=$*.42,U.add(P);const w=new I(new Mt(.056,.056,.014,18),a);w.rotation.x=Math.PI*.5,w.position.set($*.43,.04,.03),U.add(w);const B=new I(new hn(.049,18),new q({color:"#9ab4cc",metalness:1,roughness:.06}));B.position.set($*.43,.04,.038),U.add(B)}const Y=Pl();Y.draw(0,1,.12);const ct=new I(new Mt(.068,.062,.042,22),a);ct.rotation.x=Math.PI*.32,ct.position.set(.08,.17,-.09),U.add(ct);const at=new I(new hn(.058,22),new xe({map:Y.tex}));at.rotation.x=-Math.PI*.18,at.position.set(.08,.185,-.071),U.add(at);for(const $ of[-1,1]){const At=new I(new Mt(.018,.021,.09,12),o);At.position.set($*.065,.095,.015),U.add(At)}const bt=new I(new lt(.16,.028,.056),a);bt.position.set(0,.142,.018),U.add(bt);const Nt=Cl(!1);U.add(Nt.group);const{rider:Rt,torsoPivot:oe,scarf:se}=Rl(!1);n.add(Rt);const Bt=new Jt;Bt.position.set(0,.08,1.05),n.add(Bt);const D=new Jt;D.position.set(0,1.15,.16),n.add(D);let De=!0,Yt=0,Xt=0;return{type:"jawa",root:e,leanGroup:n,steerGroup:U,frontWheel:X,rearWheel:g,rider:Rt,torsoPivot:oe,scarf:se,headlight:ht,tailLightMat:b,exhaustAnchors:R,rearTireAnchor:Bt,fpvAnchor:D,setHeadlight($){De=$,ht.intensity=$?15:0,it.material.emissiveIntensity=$?2.3:.2},isHeadlightOn(){return De},setLivery($){i.color.set($.hex),r.color.set($.accent),l.color.set($.seat)},updateVisuals($,At,pt){X.rotation.x-=$.speed*At/m,g.rotation.x-=$.speed*At/f,n.rotation.z=$.lean,n.rotation.x=$.pitch,U.rotation.y=$.steer*.48;const P=Math.sin(pt*(18+$.rpm*48))*(.002+$.rpm*.0025);n.position.y=($.suspOffset||0)+($.jumpHeight||0)+P,z.position.y=-($.suspOffset||0)*.45,Yt=Lt.lerp(Yt,$.braking?.42:0,Math.min(1,At*14)),Xt=Lt.lerp(Xt,$.throttle*.28,Math.min(1,At*10));for(let B=0;B<j.length;B++)j[B].position.z=Lt.lerp(j[B].position.z,$.braking?-.022:-.045,Math.min(1,At*16));for(let B=0;B<Nt.fingerGroups.length;B++)Nt.fingerGroups[B].rotation.x=Yt;if(Nt.handGroups?.[1]&&(Nt.handGroups[1].rotation.x=Xt),Nt.forearmGroups?.length){const B=Math.sin(pt*2.2)*.004,Q=($.suspOffset||0)*-.18;Nt.forearmGroups[0].position.y=B+Q,Nt.forearmGroups[1].position.y=B+Q+Xt*.012}oe.rotation.z=$.lean*.32,se.rotation.z=Math.sin(pt*(8+$.speed*.45))*(.16+$.speed*.008),se.rotation.x=Math.PI*.42-Math.min(.45,$.speed*.015),b.emissiveIntensity=$.braking?5.2:1.3,Math.random()<.4&&Y.draw($.speedKmh,$.gear,$.rpm,"KM/H");const w=$.cameraMode==="fpv";Rt.visible=!w&&!$.hideRider,Nt.group.visible=w}}}function ag(s,t){const e={...t,hex:t.id==="copper"?"#2c3d35":t.id==="white"?"#dcdbd2":"#8a3522",accent:"#e0b052",seat:"#2a241f"},n=co(s,e);n.type="himalayan",n.leanGroup.scale.set(1.06,1.09,1.05);const i=new q({color:"#b4bcc2",metalness:.88,roughness:.28}),r=new q({color:"#1d2126",roughness:.52,metalness:.45}),a=new ei({color:"#d8e8f2",transparent:!0,opacity:.42,roughness:.08,metalness:.1,clearcoat:1,side:Re}),o=new I(new lt(.38,.42,.024),a);o.position.set(0,.32,-.18),o.rotation.x=-.34,n.steerGroup.add(o);for(const d of[-1,1]){const f=new I(new lt(.16,.085,.055),r);f.position.set(d*.34,.14,-.055),n.steerGroup.add(f)}const c=new I(new Ve(.13,.42,4),r);c.rotation.x=-Math.PI*.46,c.scale.set(1.2,1,.45),c.position.set(0,-.06,-.34),n.steerGroup.add(c);for(const d of[-1,1]){const f=new I(new lt(.19,.34,.46),i);f.position.set(d*.28,.62,.72),f.castShadow=!0,n.leanGroup.add(f)}const l=new I(new lt(.34,.035,.32),r);l.position.set(0,.78,.94),n.leanGroup.add(l);const h=new I(new lt(.3,.05,.42),i);return h.position.set(0,.24,-.06),n.leanGroup.add(h),n}function og(s,t){const e={...t,hex:t.id==="copper"?"#c95c24":t.id==="white"?"#e5e2d8":"#9c1c28",accent:"#dce2e8",seat:"#2e1d15"},n=co(s,e);n.type="interceptor",n.leanGroup.scale.set(1.04,1,1.08),n.torsoPivot.rotation.x=-.38;const i=new q({color:"#e6ecf2",metalness:.98,roughness:.09}),r=new ei({color:e.hex,metalness:.72,roughness:.14,clearcoat:1,clearcoatRoughness:.05});for(const c of[-1,1]){const l=new I(new Mt(.052,.032,.78,16),i);l.rotation.x=Math.PI*.43,l.position.set(c*.22,.44,.62),l.castShadow=!0,n.leanGroup.add(l)}const a=new I(new fe(.16,16,12,0,Math.PI*2,0,Math.PI*.52),r);a.scale.set(1,.75,1.45),a.position.set(0,.72,.62),n.leanGroup.add(a);const o=new I(new Mt(.058,.052,.04,18),i);return o.rotation.x=Math.PI*.32,o.position.set(-.08,.17,-.09),n.steerGroup.add(o),n}function cg(s){const t=new Tt,e=new Tt;t.add(e);const n=new ei({color:"#2e6f56",metalness:.48,roughness:.26,clearcoat:.78}),i=new q({color:"#1b1d20",metalness:.5,roughness:.44}),r=new q({color:"#d09b3b",metalness:.92,roughness:.16}),a=new q({color:"#d9482c",metalness:.8,roughness:.22}),o=new q({color:"#181a1c",bumpMap:s.tireTread,bumpScale:.045,roughness:.94}),c=(Y,ct,at=.02,bt=n,Nt=e)=>{const Rt=new L(...Y),oe=new L(...ct),se=Rt.distanceTo(oe),Bt=new I(new Mt(at,at,se,10),bt);Bt.position.copy(Rt).addScaledVector(oe.clone().sub(Rt),.5),Bt.quaternion.setFromUnitVectors(new L(0,1,0),oe.clone().sub(Rt).normalize()),Bt.castShadow=!0,Nt.add(Bt)},l=.37,h=lr(l,.05,"#232629",o,.115,22);h.position.set(0,l,.62),e.add(h),c([0,.86,-.34],[0,.66,.16],.025),c([0,.76,-.36],[0,.38,.11],.03),c([0,.38,.11],[0,.84,.22],.021);for(const Y of[-1,1])c([Y*.045,.38,.12],[Y*.072,l,.62],.014),c([Y*.045,.62,.2],[Y*.072,l,.62],.012);c([.055,.44,.11],[.055,.42,.62],.005,i),c([.055,.32,.11],[.055,.31,.62],.005,i);const d=new I(new Mt(.034,.034,.17,12),new q({color:"#d8e3e6",roughness:.4}));d.position.set(0,.56,-.09),d.rotation.x=.75,e.add(d);const f=new I(new Mt(.027,.027,.22,12),a);f.position.set(0,.62,-.02),f.rotation.x=1.2,e.add(f),c([0,.82,.22],[0,.96,.26],.016,i);const m=new I(new lt(.13,.036,.27),i);m.position.set(0,.98,.25),e.add(m);const g=new Tt;g.position.set(0,.38,.11);const _=new I(new Mt(.09,.09,.01,20),i);_.rotation.z=Math.PI*.5,_.position.x=.055,g.add(_);for(const Y of[-1,1]){const ct=new I(new lt(.016,.18,.028),i);ct.position.set(Y*.08,Y*.085,0),g.add(ct);const at=new I(new lt(.092,.02,.092),a);at.position.set(Y*.13,Y*.16,0),g.add(at)}e.add(g);const u=new Tt;u.position.set(0,.86,-.35),e.add(u);const p=-.52,v=new Tt;v.rotation.x=p,u.add(v);for(const Y of[-1,1]){const ct=new I(new Mt(.019,.019,.34,10),r);ct.position.set(Y*.072,-.15,0),v.add(ct);const at=new I(new Mt(.023,.023,.38,10),i);at.position.set(Y*.072,-.41,0),v.add(at);const bt=new I(new Mt(.018,.018,.016,10),a);bt.position.set(Y*.072,.03,0),v.add(bt)}const S=new I(new lt(.18,.034,.056),i);S.position.set(0,.02,0),v.add(S);const x=lr(l,.05,"#232629",o,.115,22);x.position.set(0,-.58,.02),v.add(x);const b=new I(new lt(.045,.04,.08),a);b.position.set(0,.08,-.04),u.add(b);const E=Pl();E.draw(0,1,.1,"MTB");const C=new I(new lt(.088,.022,.098),i);C.position.set(0,.155,-.09),C.rotation.x=.65,u.add(C);const A=new I(new Bn(.076,.084),new xe({map:E.tex}));A.position.set(0,.164,-.08),A.rotation.x=-Math.PI*.5+.65,u.add(A);const M=new I(new Mt(.014,.014,.78,10),i);M.rotation.z=Math.PI*.5,M.position.set(0,.11,-.07),u.add(M);for(const Y of[-1,1]){const ct=new I(new Mt(.02,.02,.135,10),a);ct.rotation.z=Math.PI*.5,ct.position.set(Y*.33,.11,-.07),u.add(ct)}const y=new I(new fe(.023,14,12),r);y.position.set(-.22,.136,-.07),u.add(y);const R=new Ml("#e8f4ff",10,48,Math.PI*.24,.55,1.3);R.position.set(0,.13,-.12);const U=new Jt;U.position.set(0,-2.2,-22),u.add(U),R.target=U,u.add(R);const N=new q({color:"#ff2b2b",emissive:"#ff1f1f",emissiveIntensity:1}),z=new I(new lt(.05,.028,.02),N);z.position.set(0,.94,.3),e.add(z);const V=Cl(!0);u.add(V.group);const{rider:X,torsoPivot:J,scarf:W,leftLeg:nt,rightLeg:it}=Rl(!0);e.add(X);const ht=new Jt;ht.position.set(0,.08,.92),e.add(ht);const Dt=new Jt;Dt.position.set(0,1.29,.23),e.add(Dt);let qt=0,j=!0;return{type:"mtb",root:t,leanGroup:e,steerGroup:u,frontWheel:x,rearWheel:h,rider:X,torsoPivot:J,scarf:W,headlight:R,tailLightMat:N,exhaustAnchors:[],rearTireAnchor:ht,fpvAnchor:Dt,setHeadlight(Y){j=Y,R.intensity=Y?10:0},isHeadlightOn(){return j},setLivery(){},updateVisuals(Y,ct,at){x.rotation.x-=Y.speed*ct/l,h.rotation.x-=Y.speed*ct/l,e.rotation.z=Y.lean*1.15,e.rotation.x=Y.pitch*1.15,e.position.y=(Y.suspOffset||0)+(Y.jumpHeight||0),v.position.y=-(Y.suspOffset||0)*.55,u.rotation.y=Y.steer*.52,Y.throttle>.1&&Y.speed>.6&&(qt+=ct*(4.5+Y.speed*.42)),g.rotation.x=qt,nt.position.y=.88+Math.sin(qt)*.06,it.position.y=.88-Math.sin(qt)*.06;for(const Nt of V.fingerGroups)Nt.rotation.x=Y.braking?.32:0;J.rotation.z=Y.lean*.45,J.rotation.x=-.52-Y.throttle*.12,W.rotation.z=Math.sin(at*(7+Y.speed*.4))*(.14+Y.speed*.008),N.emissiveIntensity=Y.braking?3.8:.8,Math.random()<.35&&E.draw(Y.speedKmh,Y.gear,Y.rpm,"KM/H");const bt=Y.cameraMode==="fpv";X.visible=!bt&&!Y.hideRider,V.group.visible=bt}}}class lg{constructor(t="jawa"){this.bikeType=t,this.reset(0,0)}_spec(){return je.find(t=>t.id===this.bikeType)||je[0]}setBikeType(t){this.bikeType=t,this.speed>this.maxSpeed()&&(this.speed=this.maxSpeed())}maxSpeed(){return this._spec().maxSpeed}reset(t=4,e=0){this.s=t,this.lat=e,this.speed=0,this.latVel=0,this.lean=0,this.pitch=0,this.steer=0,this.rpm=.14,this.gear=1,this.manualGear=!1,this.throttle=0,this.braking=!1,this.boosting=!1,this.stamina=1,this.hitCooldown=0,this.bumpShake=0,this.offroad=!1,this.suspOffset=0,this.suspVel=0,this.jumpHeight=0,this.jumpVel=0,this.slipTimer=0,this.wobbleTimer=0,this.wobblePhase=0,this.wobbleAmp=0}applyImpact({speedScale:t=.7,deflectLatVel:e=0,shake:n=.7,suspKick:i=-3,jumpVel:r=0,pitchKick:a=-.14,wobbleSec:o=.55,wobbleAmp:c=.16,slipSec:l=0}={}){this.speed=Math.max(0,this.speed*t),e!==0&&(this.latVel=Lt.clamp(this.latVel*.2+e,-12,12)),this.bumpShake=Math.max(this.bumpShake,n),this.suspVel+=i,r>0&&this.jumpHeight<.15&&(this.jumpVel=Math.max(this.jumpVel,r)),this.pitch=Lt.clamp(this.pitch+a,-.26,.26),o>this.wobbleTimer&&(this.wobbleTimer=o,this.wobbleAmp=c),l>this.slipTimer&&(this.slipTimer=l)}shiftGear(t){const e=this.bikeType==="jawa"?6:12;this.manualGear=!0,this.gear=Lt.clamp(this.gear+t,1,e)}triggerJump(t=4.2){this.jumpHeight<.08&&(this.jumpVel=t,this.suspVel+=2.2)}update(t,e,n,i=0){const r=this._spec(),a=r.hasEngine,o=n.sampleAtDistance(this.s),c=n.getRoadCondition?n.getRoadCondition(this.s).cond:"good";this.throttle=e.forward?1:0,this.braking=!!e.brake,this.boosting=!!e.boost&&this.throttle>0&&this.stamina>.04,this.boosting?this.stamina=Math.max(0,this.stamina-t*.22):this.stamina=Math.min(1,this.stamina+t*(a?.16:.24));const l=Math.min(1,22.22/Math.max(1,r.maxSpeed)),h=c==="town"?l:c==="broken"?.65:c==="rough"?.85:c==="snow"?.76+(r.snowGrip-.7)*.45:1,d=c==="broken"?.62:c==="rough"?.82:c==="snow"?r.snowGrip:c==="town"?.94:1,f=-o.slope*(a?11.5:17),m=this.maxSpeed()*h*(this.boosting&&c!=="town"?a?1.18:1.24:1),g=this.boosting&&c!=="town"?r.boostAccel:r.accel;let _=f;if(this.throttle>0){const V=Lt.clamp(this.speed/m,0,1);_+=g*(1-V*.62)}else _-=this.speed*(a?.32:.18)+(a?1.05:.42);const u=(i>.35||this.slipTimer>0?.72:1)*d;if(this.braking&&this.jumpHeight<.05&&(_-=(a?22:17)*u),this.speed>2&&this.jumpHeight<.05)if(c==="broken"){const V=Math.sin(this.s*1.9)*Math.cos(this.s*.73);this.bumpShake=Math.max(this.bumpShake,Math.min(.85,this.speed/20*Math.abs(V)*.95)),this.suspVel+=V*t*20}else if(c==="rough"){const V=Math.sin(this.s*2.6);this.bumpShake=Math.max(this.bumpShake,Math.min(.38,this.speed/26*Math.abs(V)*.45)),this.suspVel+=V*t*7}else c==="town"&&(this.bumpShake=Math.max(this.bumpShake,.04*(this.speed/12)));const p=n.halfWidth-.65;this.offroad=Math.abs(this.lat)>n.halfWidth-.3,this.offroad&&this.jumpHeight<.05&&(_-=this.speed*.65,this.bumpShake=Math.max(this.bumpShake,Math.min(1,this.speed*.04)),this.suspVel-=Math.sin(this.s*3.1)*t*12),this.speed=Lt.clamp(this.speed+_*t,0,m),e.brake&&this.speed<.2&&(this.speed=0);const v=(e.right?1:0)-(e.left?1:0);this.steer=Lt.lerp(this.steer,-v,Math.min(1,t*11));const S=Lt.clamp(this.speed/5.5,.28,1),x=(a?10.2:11.8)*S,b=v*x,E=o.curvature*this.speed*this.speed*(a?.0085:.011),C=(i>.35||this.slipTimer>0?4.4:8.2)*Math.max(.65,d);this.latVel=Lt.lerp(this.latVel,b-E,Math.min(1,t*C)),this.lat+=this.latVel*t,Math.abs(this.lat)>p&&(this.lat=Math.sign(this.lat)*p,this.latVel*=-.25,this.speed*=.9,this.bumpShake=.65,this.suspVel-=2.4),this.s=Math.min(n.arcLength-6,this.s+this.speed*t),(this.jumpHeight>0||this.jumpVel>0)&&(this.jumpVel-=18*t,this.jumpHeight+=this.jumpVel*t,this.jumpHeight<=0&&(this.jumpHeight=0,this.suspVel=Math.max(-5.5,this.jumpVel*.55),this.bumpShake=Math.max(this.bumpShake,.45),this.jumpVel=0));const M=(this.jumpHeight===0&&this.speed>2?Math.sin(this.s*.65)*.008+Math.cos(this.s*1.45)*.005:0)+(this.braking?-.025:this.throttle>0?.012:0),y=110,R=14;this.suspVel+=(y*(M-this.suspOffset)-R*this.suspVel)*t,this.suspOffset=Lt.clamp(this.suspOffset+this.suspVel*t,-.09,.08);const U=Lt.clamp(-v*(a?.44:.52)*Lt.clamp(this.speed/9,.15,1)-o.curvature*.12,-.58,.58);this.lean=Lt.lerp(this.lean,U,Math.min(1,t*8.5));const N=this.jumpHeight>.05?Math.min(.18,this.jumpVel*.03):this.braking?-.105:this.throttle>0?this.boosting?a?.115:.09:.045:0;if(this.pitch=Lt.lerp(this.pitch,N,Math.min(1,t*8.5)),this.bumpShake=Math.max(0,this.bumpShake-t*2.8),this.hitCooldown=Math.max(0,this.hitCooldown-t),this.slipTimer=Math.max(0,this.slipTimer-t),this.wobbleTimer>0){this.wobbleTimer=Math.max(0,this.wobbleTimer-t),this.wobblePhase+=t*26;const V=Math.min(1,this.wobbleTimer*1.8),X=Math.sin(this.wobblePhase)*this.wobbleAmp*V;this.steer=Lt.clamp(this.steer+X*1.6,-1,1),this.lean=Lt.clamp(this.lean+X*.55,-.62,.62)}const z=this.speed*3.6;if(a){const V=[0,30,58,86,116,146,205];if(!this.manualGear){let it=1;for(let ht=1;ht<=5;ht++)z>V[ht]&&(it=ht+1);this.gear=it}const X=V[this.gear-1]||0,J=V[this.gear]||205,W=.14+Lt.clamp((z-X)/Math.max(12,J-X),0,1)*.72,nt=this.throttle>0?Math.min(1,W+.14):Math.max(.13,W-.12);this.rpm=Lt.lerp(this.rpm,nt,Math.min(1,t*7))}else this.manualGear||(this.gear=Math.min(12,Math.max(1,Math.ceil(z/5.5)))),this.rpm=Lt.clamp(this.speed/this.maxSpeed(),0,1);return{s:this.s,lat:this.lat,speed:this.speed,speedKmh:z,lean:this.lean,pitch:this.pitch,steer:this.steer,gear:this.gear,rpm:this.rpm,throttle:this.throttle,braking:this.braking,boosting:this.boosting,stamina:this.stamina,bumpShake:this.bumpShake,suspOffset:this.suspOffset,jumpHeight:this.jumpHeight,slipping:this.slipTimer>0,sample:n.sampleAtDistance(this.s)}}}function hg(s="#f2f0e6",t="#1e4d7a"){const e=new Tt,n=new q({color:s,roughness:.35,metalness:.3}),i=new q({color:t,roughness:.4}),r=new q({color:"#1b2836",roughness:.15,metalness:.7}),a=new q({color:"#1b1d20",roughness:.85}),o=new I(new lt(1.95,.85,4.35),n);o.position.y=.78,o.castShadow=!0,o.receiveShadow=!0,e.add(o);const c=new I(new lt(1.98,.18,4.37),i);c.position.y=.85,e.add(c);const l=new I(new lt(1.86,.78,2.75),n);l.position.set(0,1.56,.25),l.castShadow=!0,e.add(l);const h=new I(new lt(1.9,.46,2.45),r);h.position.set(0,1.62,.25),e.add(h);const d=new I(new lt(1.62,.1,2.15),a);d.position.set(0,2.02,.35),e.add(d);const f=new I(new lt(1.22,.28,1.1),new q({color:"#2b5948",roughness:.9}));f.position.set(0,2.2,.45),e.add(f);const m=new Mt(.38,.38,.26,14);m.rotateZ(Math.PI*.5);for(const[p,v]of[[-.96,-1.35],[.96,-1.35],[-.96,1.35],[.96,1.35]]){const S=new I(m,a);S.position.set(p,.38,v),e.add(S)}const g=new q({color:"#fff2cc",emissive:"#ffdf9e",emissiveIntensity:2.2}),_=new q({color:"#ff2b2b",emissive:"#ff1f1f",emissiveIntensity:1.8});for(const p of[-.68,.68]){const v=new I(new lt(.28,.16,.06),g);v.position.set(p,.85,-2.18),e.add(v);const S=new I(new lt(.22,.18,.06),_);S.position.set(p,.86,2.18),e.add(S)}const u=new I(new lt(.45,.14,.05),new xe({color:"#f2bd1d"}));return u.position.set(0,.56,2.19),e.add(u),e}class ug{constructor(t,e,n){this.scene=t,this.road=e,this.group=new Tt,this.vehicles=[];const i=[["#f2f0e6","#1e4d7a"],["#f5c536","#1c1d20"],["#d6d9dc","#8f2924"],["#d8d2c5","#2a5a42"]];for(let r=0;r<n;r++){const[a,o]=i[r%i.length],c=hg(a,o),l=r%2===0,h=140+r/Math.max(1,n)*(e.arcLength-220),d=l?-e.halfWidth*.48:e.halfWidth*.48,f=l?-(11.5+r%3*2.2):9.2+r%2*2.4;this.group.add(c),this.vehicles.push({mesh:c,s:h,lat:d,speed:f,oncoming:l})}this.scene.add(this.group)}update(t,e){let n=!1;for(const i of this.vehicles){i.s+=i.speed*t,i.s<40&&(i.s=this.road.arcLength-70),i.s>this.road.arcLength-65&&(i.s=50);const r=this.road.sampleAtDistance(i.s),a=r.pos.clone().addScaledVector(r.right,i.lat);a.y+=Math.sin(r.bank)*i.lat,i.mesh.position.copy(a);const o=Math.atan2(-r.tangent.x,-r.tangent.z)+(i.oncoming?Math.PI:0);if(i.mesh.rotation.set(0,o,0),e.hitCooldown<=0){const c=Math.abs(i.s-e.s),l=Math.abs(i.lat-e.lat);c<2.65&&l<1.38&&(n=!0,e.hitCooldown=1.05,e.speed*=.48,e.latVel=Math.sign(e.lat-i.lat||1)*5.2,e.bumpShake=1)}}return n}}class dg{constructor(t,e,n){this.scene=t,this.textures=e,this.mood=n,this.particles=[],this.pool=[],this.group=new Tt,this.scene.add(this.group),this.exhaustMat=new as({map:e.glowSprite,color:"#dfe3e8",transparent:!0,opacity:.35,depthWrite:!1}),this.sprayMat=new as({map:e.glowSprite,color:n.id==="mist"?"#c5d4d6":"#857a6c",transparent:!0,opacity:.4,depthWrite:!1}),this.steamMat=new as({map:e.glowSprite,color:"#f5f2eb",transparent:!0,opacity:.52,depthWrite:!1}),this._buildRain(),this._buildSnow(),this._buildAmbientMotes(n)}updateMood(t){this.mood=t,this.rainLines&&(this.rainLines.visible=(t.rain||0)>.04,this.rainLines.material.opacity=(t.rain||0)*.38),this.snowPoints&&(this.snowPoints.visible=(t.snow||0)>.04,this.snowPoints.material.opacity=Math.min(.92,(t.snow||0)*.86)),this.motes&&(this.motes.visible=(t.snow||0)<.1,this.motes.material.color.set(t.id==="golden"||t.id==="dusk"?"#ffcf8f":t.id==="dawn"?"#ffd9b0":"#dce8e6"),this.motes.material.opacity=t.id==="golden"||t.id==="dusk"?.36:.14)}_buildSnow(){const e=new Float32Array(2700),n=new Float32Array(900);for(let a=0;a<900;a++)e[a*3]=(Math.random()-.5)*64,e[a*3+1]=Math.random()*28-2,e[a*3+2]=(Math.random()-.5)*64,n[a]=Math.random()*Math.PI*2;const i=new de;i.setAttribute("position",new ke(e,3));const r=new Oa({map:this.textures.glowSprite,color:"#f2f7fc",size:.34,transparent:!0,opacity:(this.mood.snow||0)*.86,depthWrite:!1});this.snowDrifts=n,this.snowPoints=new jo(i,r),this.snowPoints.visible=(this.mood.snow||0)>.04,this.group.add(this.snowPoints)}_buildRain(){const e=new Float32Array(2880);for(let r=0;r<480;r++){const a=(Math.random()-.5)*44,o=Math.random()*26,c=(Math.random()-.5)*44,l=r*6;e[l]=a,e[l+1]=o,e[l+2]=c,e[l+3]=a-.08,e[l+4]=o-1.15,e[l+5]=c}const n=new de;n.setAttribute("position",new ke(e,3));const i=new fl({color:"#dce9ed",transparent:!0,opacity:this.mood.rain*.38,depthWrite:!1});this.rainLines=new _u(n,i),this.rainLines.visible=this.mood.rain>.04,this.group.add(this.rainLines)}_buildAmbientMotes(t){const e=t.id==="golden"?140:70,n=new Float32Array(e*3);for(let a=0;a<e;a++)n[a*3]=(Math.random()-.5)*58,n[a*3+1]=Math.random()*14+.5,n[a*3+2]=(Math.random()-.5)*58;const i=new de;i.setAttribute("position",new ke(n,3));const r=new Oa({map:this.textures.glowSprite,color:t.id==="golden"?"#ffcf8f":t.id==="dawn"?"#ffd9b0":"#dce8e6",size:t.id==="golden"?.28:.16,transparent:!0,opacity:t.id==="golden"?.36:.14,depthWrite:!1,blending:ls});this.motes=new jo(i,r),this.group.add(this.motes)}_spawn(t,e,n,i,r){let a=this.pool.pop();a?(a.material.color.copy(r.color),a.material.opacity=r.opacity,a.visible=!0):(a=new dl(r.clone()),this.group.add(a)),a.position.copy(t),a.scale.setScalar(n),this.particles.push({sp:a,vel:e,age:0,life:i,startSize:n})}update(t,e,n,i,r,a){if(n.type!=="mtb"&&n.exhaustAnchors?.length&&Math.random()<.35+i.throttle*.45)for(const o of n.exhaustAnchors){const c=new L;o.getWorldPosition(c);const l=new L((Math.random()-.5)*.5,.35+Math.random()*.55,(Math.random()-.5)*.5);this._spawn(c,l,.2+i.rpm*.12,.48,this.exhaustMat)}if(i.speed>5&&(this.mood.rain>0||i.offroad||i.speed>14)&&Math.random()<(this.mood.rain>0?.72:.42)){const o=new L;n.rearTireAnchor.getWorldPosition(o);const c=new L((Math.random()-.5)*1.4,.8+Math.random()*1.1,(Math.random()-.5)*1.4);this._spawn(o,c,.26+i.speed*.012,.45,this.sprayMat)}if(r.trainState&&Math.random()<.45){const o=new L;r.trainState.steamPoint.getWorldPosition(o);const c=new L((Math.random()-.5)*1.4,3.6+Math.random()*1.8,(Math.random()-.5)*1.4);this._spawn(o,c,1.35,2.2,this.steamMat)}for(let o=this.particles.length-1;o>=0;o--){const c=this.particles[o];if(c.age+=t,c.age>=c.life){c.sp.visible=!1,this.pool.push(c.sp),this.particles.splice(o,1);continue}const l=c.age/c.life;c.sp.position.addScaledVector(c.vel,t),c.sp.scale.setScalar(c.startSize*(1+l*2.4)),c.sp.material.opacity=(1-l)*.36}if(this.rainLines&&this.rainLines.visible){this.rainLines.position.set(a.x,a.y-4,a.z);const o=this.rainLines.geometry.attributes.position.array;for(let c=0;c<o.length;c+=6)if(o[c+1]-=t*32,o[c+4]-=t*32,o[c+1]<-5){const l=(Math.random()-.5)*44,h=21+Math.random()*6,d=(Math.random()-.5)*44;o[c]=l,o[c+1]=h,o[c+2]=d,o[c+3]=l-.08,o[c+4]=h-1.15,o[c+5]=d}this.rainLines.geometry.attributes.position.needsUpdate=!0}if(this.snowPoints&&this.snowPoints.visible){this.snowPoints.position.set(a.x,a.y-4,a.z);const o=this.snowPoints.geometry.attributes.position.array,c=this.snowDrifts;for(let l=0;l<o.length;l+=3){const h=l/3;o[l]+=Math.sin(e*.9+c[h])*t*1.4,o[l+1]-=t*(3.2+h%5*.45),o[l+2]+=Math.cos(e*.7+c[h])*t*.9,o[l+1]<-6&&(o[l]=(Math.random()-.5)*64,o[l+1]=22+Math.random()*8,o[l+2]=(Math.random()-.5)*64)}this.snowPoints.geometry.attributes.position.needsUpdate=!0}this.motes&&this.motes.position.set(a.x,a.y-3+Math.sin(e*.4)*.3,a.z)}}class fg{constructor(){this.ctx=null,this.muted=!1,this.unlocked=!1,this.engineOn=!1,this.usingSamples=!1,this.volumes={master:.88,engine:1,env:.58,sfx:.88},this.lastHubTick=0,this.lastGear=1,this.lastThrottle=0,this.popCooldown=0,this.birdTimer=0,this.cricketTimer=0}unlock(){if(this.unlocked){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.limiter=this.ctx.createDynamicsCompressor(),this.limiter.threshold.value=-8,this.limiter.knee.value=16,this.limiter.ratio.value=6,this.limiter.attack.value=.006,this.limiter.release.value=.12,this.limiter.connect(this.ctx.destination),this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.volumes.master,this.master.connect(this.limiter),this.engineBus=this.ctx.createGain(),this.engineBus.gain.value=this.volumes.engine*2.15,this.engineBus.connect(this.master),this.envBus=this.ctx.createGain(),this.envBus.gain.value=this.volumes.env,this.envBus.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.volumes.sfx,this.sfxGain.connect(this.master),this.engDistGain=this.ctx.createGain(),this.engDistGain.gain.value=1,this.engEnvFilter=this.ctx.createBiquadFilter(),this.engEnvFilter.type="lowpass",this.engEnvFilter.frequency.value=2400,this.engEnvFilter.connect(this.engDistGain),this.engDistGain.connect(this.engineBus);const e=new Float32Array([0,1,.58,.28,.14,.07,.03]),n=new Float32Array(e.length),i=this.ctx.createPeriodicWave(e,n,{disableNormalization:!1});this.engOscSub=this.ctx.createOscillator(),this.engOsc1=this.ctx.createOscillator(),this.engOsc2=this.ctx.createOscillator(),this.engOscSub.type="sine",this.engOsc1.setPeriodicWave(i),this.engOsc2.setPeriodicWave(i),this.engSat=this.ctx.createWaveShaper();const r=new Float32Array(256);for(let f=0;f<256;f++){const m=f/127.5-1;r[f]=Math.tanh(m*1.45)}this.engSat.curve=r,this.engSat.oversample="2x",this.engBodyBoost=this.ctx.createBiquadFilter(),this.engBodyBoost.type="peaking",this.engBodyBoost.frequency.value=112,this.engBodyBoost.Q.value=1.35,this.engBodyBoost.gain.value=10.5,this.engShapeFilter=this.ctx.createBiquadFilter(),this.engShapeFilter.type="lowpass",this.engShapeFilter.frequency.value=260,this.engShapeFilter.Q.value=.85,this.engPulseLfo=this.ctx.createOscillator(),this.engPulseLfo.type="sine",this.engPulseGain=this.ctx.createGain(),this.engPulseGain.gain.value=0,this.engLevel=this.ctx.createGain(),this.engLevel.gain.value=0;const a=this.ctx.createGain();a.gain.value=.78;const o=this.ctx.createGain();o.gain.value=.52;const c=this.ctx.createGain();c.gain.value=.14,this.engOscSub.connect(a),a.connect(this.engBodyBoost),this.engOsc1.connect(o),o.connect(this.engBodyBoost),this.engOsc2.connect(c),c.connect(this.engBodyBoost),this.engBodyBoost.connect(this.engSat),this.engSat.connect(this.engShapeFilter),this.engShapeFilter.connect(this.engLevel),this.engPulseLfo.connect(this.engPulseGain),this.engPulseGain.connect(this.engLevel.gain),this.engLevel.connect(this.engEnvFilter),this.engOscSub.start(),this.engOsc1.start(),this.engOsc2.start(),this.engPulseLfo.start();const l=this.ctx.sampleRate*3;this.noiseBuf=this.ctx.createBuffer(1,l,this.ctx.sampleRate);const h=this.noiseBuf.getChannelData(0);let d=0;for(let f=0;f<l;f++){const m=Math.random()*2-1;d=(d+.045*m)/1.045,h[f]=d*3.1}this.tyreSrc=null,this.tyreGain={gain:{value:0,setTargetAtTime(){}}},this.windSrc=null,this.windGain={gain:{value:0,setTargetAtTime(){}}},this.windFilter={frequency:{value:260,setTargetAtTime(){}}},this.rainSrc=null,this.rainGain={gain:{value:0,setTargetAtTime(){}}},this.unlocked=!0}setBusVolume(t,e){const n=Math.max(0,Math.min(1,e));if(this.volumes[t]=n,!this.unlocked||!this.ctx)return;const i=this.ctx.currentTime;t==="master"&&this.master.gain.setTargetAtTime(this.muted?0:n,i,.04),t==="engine"&&this.engineBus.gain.setTargetAtTime(n*2.15,i,.04),t==="env"&&this.envBus.gain.setTargetAtTime(n,i,.04),t==="sfx"&&this.sfxGain.gain.setTargetAtTime(n,i,.04)}setSfxVolume(t){this.setBusVolume("sfx",t)}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:this.volumes.master,this.ctx.currentTime,.05)}setEngineOn(t){this.engineOn=!!t,!(!this.unlocked||!this.ctx)&&(this.engineOn||(this.engLevel.gain.setTargetAtTime(0,this.ctx.currentTime,.14),this.engPulseGain.gain.setTargetAtTime(0,this.ctx.currentTime,.1)))}setDialogueDuck(t){!this.unlocked||!this.ctx||this.engineBus.gain.setTargetAtTime(t?this.volumes.engine*.72:this.volumes.engine*2.15,this.ctx.currentTime,.22)}setMood(t){this.curMood=t}playIgnition(){if(this.engineOn=!0,!this.unlocked||this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(920,t),e.frequency.exponentialRampToValueAtTime(420,t+.028),n.gain.setValueAtTime(.065,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.032),e.connect(n),n.connect(this.sfxGain),e.start(t),e.stop(t+.036);const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(580,t+.07),i.frequency.exponentialRampToValueAtTime(860,t+.25),r.gain.setValueAtTime(.028,t+.07),r.gain.exponentialRampToValueAtTime(1e-4,t+.32),i.connect(r),r.connect(this.sfxGain),i.start(t+.07),i.stop(t+.34);for(let h=0;h<4;h++){const d=t+.26+h*.14,f=this.ctx.createOscillator(),m=this.ctx.createBiquadFilter(),g=this.ctx.createGain();f.type="triangle",f.frequency.setValueAtTime(88+h*6,d),f.frequency.exponentialRampToValueAtTime(48,d+.11),m.type="lowpass",m.frequency.value=260,g.gain.setValueAtTime(.28,d),g.gain.exponentialRampToValueAtTime(.001,d+.125),f.connect(m),m.connect(g),g.connect(this.engineBus),f.start(d),f.stop(d+.135)}const a=this.ctx.createOscillator(),o=this.ctx.createOscillator(),c=this.ctx.createBiquadFilter(),l=this.ctx.createGain();a.type="triangle",o.type="sine",a.frequency.setValueAtTime(52,t+.78),a.frequency.exponentialRampToValueAtTime(118,t+.96),a.frequency.exponentialRampToValueAtTime(52,t+1.42),o.frequency.setValueAtTime(34,t+.78),o.frequency.exponentialRampToValueAtTime(62,t+.96),o.frequency.exponentialRampToValueAtTime(34,t+1.42),c.type="lowpass",c.frequency.value=250,l.gain.setValueAtTime(.001,t+.78),l.gain.linearRampToValueAtTime(.46,t+.93),l.gain.exponentialRampToValueAtTime(.001,t+1.48),a.connect(c),o.connect(c),c.connect(l),l.connect(this.engineBus),a.start(t+.78),o.start(t+.78),a.stop(t+1.5),o.stop(t+1.5),this.engineOn=!0}_playGearClunk(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(185,t),e.frequency.exponentialRampToValueAtTime(58,t+.08),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(n),n.connect(this.engineBus),e.start(t),e.stop(t+.1)}_playExhaustPop(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),i=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(98+Math.random()*26,t),e.frequency.exponentialRampToValueAtTime(42,t+.085),n.type="lowpass",n.frequency.value=260,i.gain.setValueAtTime(.28,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.095),e.connect(n),n.connect(i),i.connect(this.engineBus),e.start(t),e.stop(t+.11)}_playBirdChirp(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain(),i=2400+Math.random()*1100;e.type="sine",e.frequency.setValueAtTime(i,t),e.frequency.exponentialRampToValueAtTime(i*1.32,t+.08),e.frequency.exponentialRampToValueAtTime(i*.9,t+.16),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.018,t+.03),n.gain.exponentialRampToValueAtTime(1e-4,t+.18),e.connect(n),n.connect(this.envBus),e.start(t),e.stop(t+.2)}_playNightCricket(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.value=4150+Math.random()*350,n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.012,t+.04),n.gain.exponentialRampToValueAtTime(1e-4,t+.12),e.connect(n),n.connect(this.envBus),e.start(t),e.stop(t+.14)}update(t,e,n,i=4.8){if(!this.unlocked||!this.ctx)return;const r=this.ctx.currentTime,a=1/(1+Math.max(0,i-2)*.08);if(this.engDistGain.gain.setTargetAtTime(a,r,.08),this.engEnvFilter.frequency.setTargetAtTime(1120+a*820,r,.1),!n||!this.engineOn){this.engLevel.gain.setTargetAtTime(0,r,.1),this.engPulseGain.gain.setTargetAtTime(0,r,.08);return}if(t!=="mtb"){e.gear!==this.lastGear&&e.speed>1.5&&(this.lastGear=e.gear,this._playGearClunk()),this.popCooldown=Math.max(0,this.popCooldown-.016),this.lastThrottle>.5&&e.throttle<.1&&e.speed>8&&this.popCooldown<=0&&(this._playExhaustPop(),this.popCooldown=.55),this.lastThrottle=e.throttle;const o=t==="interceptor"?1.26:t==="himalayan"?.86:1,c=(36+e.rpm*74+(e.boosting?14:0))*o;this.engOscSub.frequency.setTargetAtTime(c*.5,r,.045),this.engOsc1.frequency.setTargetAtTime(c,r,.045),this.engOsc2.frequency.setTargetAtTime(c*(t==="interceptor"?2:1.5),r,.045),this.engPulseLfo.frequency.setTargetAtTime((8.6+e.rpm*21.5)*(t==="interceptor"?1.45:1),r,.06);const l=e.throttle>0?.38+e.rpm*.24:.22+e.rpm*.06;this.engLevel.gain.setTargetAtTime(l,r,.055),this.engPulseGain.gain.setTargetAtTime(l*(.5-e.rpm*.14),r,.05),this.engShapeFilter.frequency.setTargetAtTime(195+e.rpm*520+e.throttle*180,r,.065)}else if(this.engLevel.gain.setTargetAtTime(0,r,.08),e.speed>2.2&&e.throttle<.1){const o=Math.max(.024,.095-e.speed*.0038);r-this.lastHubTick>o&&(this.lastHubTick=r,this._playFreehubClick())}}_playFreehubClick(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(2400+Math.random()*220,t),n.gain.setValueAtTime(.018,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.012),e.connect(n),n.connect(this.sfxGain),e.start(t),e.stop(t+.014)}playHorn(t="jawa"){if(!this.unlocked||this.muted)return;const e=this.ctx.currentTime;if(t==="mtb")for(const n of[0,.16]){const i=this.ctx.createOscillator(),r=this.ctx.createOscillator(),a=this.ctx.createGain();i.type="sine",r.type="sine",i.frequency.setValueAtTime(2350,e+n),r.frequency.setValueAtTime(4720,e+n),a.gain.setValueAtTime(.14,e+n),a.gain.exponentialRampToValueAtTime(1e-4,e+n+.72),i.connect(a),r.connect(a),a.connect(this.sfxGain),i.start(e+n),r.start(e+n),i.stop(e+n+.75),r.stop(e+n+.75)}else for(const n of[392,494]){const i=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),a=this.ctx.createGain();i.type="sawtooth",i.frequency.value=n,r.type="bandpass",r.frequency.value=820,a.gain.setValueAtTime(.09,e),a.gain.setValueAtTime(.09,e+.24),a.gain.exponentialRampToValueAtTime(1e-4,e+.34),i.connect(r),r.connect(a),a.connect(this.sfxGain),i.start(e),i.stop(e+.36)}}playTrainWhistle(){if(!this.unlocked||this.muted)return;const t=this.ctx.currentTime;for(const e of[520,654]){const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e,t),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.06,t+.14),i.gain.setValueAtTime(.055,t+.75),i.gain.exponentialRampToValueAtTime(1e-4,t+1.35),n.connect(i),i.connect(this.envBus),n.start(t),n.stop(t+1.4)}}playSingingBowl(){if(!this.unlocked||this.muted)return;const t=this.ctx.currentTime;for(const[e,n]of[[293.66,.11],[588.5,.04],[879,.02]]){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.value=e,r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(n,t+.06),r.gain.exponentialRampToValueAtTime(1e-4,t+3.2),i.connect(r),r.connect(this.envBus),i.start(t),i.stop(t+3.3)}}playImpact(){if(!this.unlocked||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(38,t+.2),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.25),e.connect(n),n.connect(this.sfxGain),e.start(t),e.stop(t+.26)}playPickupChime(){if(!this.unlocked||this.muted)return;const t=this.ctx.currentTime;for(const[e,n]of[587.33,880,1174.66].entries()){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.value=n,r.gain.setValueAtTime(1e-4,t+e*.08),r.gain.linearRampToValueAtTime(.08,t+e*.08+.02),r.gain.exponentialRampToValueAtTime(1e-4,t+e*.08+.65),i.connect(r),r.connect(this.sfxGain),i.start(t+e*.08),i.stop(t+e*.08+.7)}}playSplash(){}playThunder(){}}const Zr=["chase","fpv","side","closeup","front"],pg={chase:"3rd-Person Chase Cam",fpv:"1st-Person Cockpit (Hands on Bars)",side:"Side Tracking Cinema Cam",closeup:"Motorcycle Close-Up Cam",front:"Front-Facing Cinema Cam"};class mg{constructor(t){this.camera=t,this.mode="chase",this.sensitivity=1,this.smoothPos=new L,this.smoothLook=new L,this.orbitAngle=.65,this.initialized=!1,this.titleSnapped=!1,this._tmpVec=new L}setSensitivity(t){this.sensitivity=Lt.clamp(t,.4,2)}toggleMode(){const t=(Zr.indexOf(this.mode)+1)%Zr.length;return this.mode=Zr[t],this.mode}getModeLabel(){return pg[this.mode]||this.mode}getDistanceTo(t){return this.camera.position.distanceTo(t)}update(t,e,n,i,r,a=0){const o=Math.min(1,t*(5.5*this.sensitivity));if(r==="autoride"){const _=i.sample,u=n.root.position;let p,v,S=54;if(a<.25)p=u.clone().addScaledVector(_.tangent,3.3).addScaledVector(_.right,-2.1),p.y=u.y+1.15,v=u.clone().addScaledVector(_.tangent,.2),v.y=u.y+.92,S=48;else if(a<.65)p=u.clone().addScaledVector(_.right,-3.4).addScaledVector(_.tangent,-1.2),p.y=u.y+1.28,v=u.clone().addScaledVector(_.tangent,2.8),v.y=u.y+.96,S=54;else{const x=n.type==="jawa"?4.8+i.speed*.045:4.2+i.speed*.035;p=u.clone().addScaledVector(_.tangent,-x),p.y=Math.max(p.y+2.15,u.y+2.25),v=u.clone().addScaledVector(_.tangent,12.5),v.y=u.y+1.25,S=58+i.speed/32*15}if(!this.initialized)this.smoothPos.copy(p),this.smoothLook.copy(v),this.initialized=!0;else{const x=Math.min(1,t*(a<.25?4:3.2));this.smoothPos.lerp(p,x),this.smoothLook.lerp(v,Math.min(1,x*1.25))}this.camera.position.copy(this.smoothPos),this.camera.lookAt(this.smoothLook),this.camera.fov=Lt.lerp(this.camera.fov,S,Math.min(1,t*3.5)),this.camera.updateProjectionMatrix();return}if(r==="title"){const _=Math.sin(e*.2)*.35,u=i.sample,p=n.root.position,v=p.clone().addScaledVector(u.tangent,-5).addScaledVector(u.right,-1+_);v.y=p.y+2.1;const S=p.clone().addScaledVector(u.tangent,22).addScaledVector(u.right,-2.2);S.y=p.y+3,this.titleSnapped?this.camera.position.lerp(v,Math.min(1,t*3)):(this.camera.position.copy(v),this.titleSnapped=!0),this.camera.lookAt(S),this.camera.fov=Lt.lerp(this.camera.fov,54,Math.min(1,t*3)),this.camera.updateProjectionMatrix(),this.initialized=!1;return}if(this.titleSnapped=!1,r==="epilogue"){this.orbitAngle+=t*.16;const _=this._tmpVec.copy(n.root.position);_.y+=1.1;const u=new L(_.x+Math.sin(this.orbitAngle)*6.8,_.y+2.3,_.z+Math.cos(this.orbitAngle)*6.8);this.camera.position.lerp(u,Math.min(1,t*3)),this.camera.lookAt(_),this.camera.fov=Lt.lerp(this.camera.fov,50,Math.min(1,t*4)),this.camera.updateProjectionMatrix(),this.initialized=!1;return}const c=i.bumpShake*.11+(i.speed>20?.012:0),l=(Math.random()-.5)*c,h=(Math.random()-.5)*c,d=i.sample;if(this.mode==="fpv"){const _=new L;n.fpvAnchor.getWorldPosition(_),_.x+=l*.35,_.y+=h*.35;const u=n.type!=="mtb",p=Lt.clamp(i.speed/(u?46:28),0,1.15),v=Lt.lerp(1.45,.85,p),S=_.clone().addScaledVector(d.tangent,16).addScaledVector(d.right,-i.lean*4.5);S.y-=v,this.camera.position.copy(_),this.camera.lookAt(S);const x=Lt.clamp(-i.lean*.24,-.14,.14);this._fpvRoll=Lt.lerp(this._fpvRoll||0,x,Math.min(1,t*7.5)),this.camera.rotateZ(this._fpvRoll);const b=72+p*14+(i.boosting?4.5:0);this.camera.fov=Lt.lerp(this.camera.fov,b,Math.min(1,t*5)),this.camera.updateProjectionMatrix();return}let f,m,g=58;if(this.mode==="side")f=n.root.position.clone().addScaledVector(d.right,-3.9).addScaledVector(d.tangent,-.4),f.y=n.root.position.y+1.35+h,m=n.root.position.clone().addScaledVector(d.tangent,1.5),m.y+=.85,g=50;else if(this.mode==="closeup")f=n.root.position.clone().addScaledVector(d.right,-1.95).addScaledVector(d.tangent,-2.35),f.y=n.root.position.y+1.1+h,m=n.root.position.clone().addScaledVector(d.tangent,.8),m.y+=.72,g=46;else if(this.mode==="front")f=n.root.position.clone().addScaledVector(d.tangent,4.4).addScaledVector(d.right,-.85),f.y=n.root.position.y+1.45+h,m=n.root.position.clone(),m.y+=.92,g=52;else{const _=n.type==="jawa",u=Lt.clamp(i.speed/(_?46:28),0,1.15),p=_?3.85+u*1.55:3.45+u*1.15,v=_?1.72+u*.22:1.62+u*.18,S=14+u*10;f=n.root.position.clone().addScaledVector(d.tangent,-p).addScaledVector(d.right,-i.lean*1.12),f.y=Math.max(f.y+v+h,n.root.position.y+1.62),f.x+=l*.7,m=n.root.position.clone().addScaledVector(d.tangent,S).addScaledVector(d.right,-i.lean*.52),m.y+=1.38,g=56+u*17+(i.boosting?5.5:0)}if(this.initialized?(this.smoothPos.lerp(f,o),this.smoothLook.lerp(m,Math.min(1,o*1.3))):(this.smoothPos.copy(f),this.smoothLook.copy(m),this.initialized=!0),this.camera.position.copy(this.smoothPos),this.camera.lookAt(this.smoothLook),this.mode==="chase"){const _=Lt.clamp(-i.lean*.085,-.06,.06);this._curRoll=Lt.lerp(this._curRoll||0,_,Math.min(1,t*6.5)),this.camera.rotateZ(this._curRoll)}else this._curRoll=0;this.camera.fov=Lt.lerp(this.camera.fov,g,Math.min(1,t*4.5)),this.camera.updateProjectionMatrix()}}function Oc(s,t="#c96a35"){if(s==="mtb")return`<svg viewBox="0 0 280 120" class="gm-svg" aria-hidden="true">
      <circle cx="62" cy="84" r="26" fill="none" stroke="#dce4e8" stroke-width="5"/>
      <circle cx="218" cy="84" r="26" fill="none" stroke="#dce4e8" stroke-width="5"/>
      <path d="M62 84 L128 84 L178 40 L108 40 Z" fill="none" stroke="#53b488" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M128 84 L108 40 M178 40 L218 84" stroke="#c8d2d8" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M92 33 L122 33" stroke="#1b2024" stroke-width="6" stroke-linecap="round"/>
      <path d="M168 32 L194 28" stroke="#1b2024" stroke-width="5.5" stroke-linecap="round"/>
    </svg>`;const e=s==="himalayan"?`<rect x="44" y="42" width="36" height="25" rx="3" fill="#9aa4ac" stroke="#1f2529" stroke-width="2.5"/>
       <path d="M180 28 L196 12" stroke="#b9d6ea" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>`:"",n=s==="interceptor"?`<path d="M74 50 Q96 36 118 50 Z" fill="${t}" opacity="0.95"/>`:"";return`<svg viewBox="0 0 280 120" class="gm-svg" aria-hidden="true">
    <circle cx="64" cy="84" r="27" fill="none" stroke="#1a1f24" stroke-width="10"/>
    <circle cx="64" cy="84" r="20" fill="none" stroke="#c2cbd1" stroke-width="2.5"/>
    <circle cx="216" cy="84" r="27" fill="none" stroke="#1a1f24" stroke-width="10"/>
    <circle cx="216" cy="84" r="20" fill="none" stroke="#c2cbd1" stroke-width="2.5"/>
    <path d="M40 82 L126 76" stroke="#c9d1d6" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M68 84 L112 58 L178 52 L216 84" fill="none" stroke="#2c3338" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M114 48 Q144 30 178 44 L172 58 L118 58 Z" fill="${t}" stroke="#f3ede2" stroke-opacity="0.28" stroke-width="1.5"/>
    ${n}
    ${e}
    <path d="M74 52 L116 52" stroke="#5c3822" stroke-width="7" stroke-linecap="round"/>
    <path d="M180 48 L204 34" stroke="#1f2529" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="204" cy="44" r="6.5" fill="#ffe2a3"/>
    <rect x="122" y="62" width="38" height="20" rx="3" fill="#2c3338" stroke="#7d8790" stroke-width="1.8"/>
  </svg>`}class gg{constructor(t,e){this.root=t,this.cb=e,this.toastTimer=null,this.muted=!1,this.currentSel={locationId:"shimla",timeId:"night",bikeType:"jawa",liveryId:"copper"},this._buildMarkup(),this._bindUI()}_buildMarkup(){this.root.innerHTML=`
      <div class="impact-flash" id="impact-flash"></div>
      <div class="toast-msg" id="toast-msg" role="status" aria-live="polite"></div>

      <!-- ================================================================
           SINGLE-SCREEN AAA VIDEO GAME MAIN MENU (100vw x 100dvh, NO SCROLL)
           ================================================================ -->
      <section class="menu-shell" id="title-screen" aria-label="Main Menu">
        <div class="menu-scrim" aria-hidden="true"></div>

        <!-- TOP BAR -->
        <header class="menu-topbar">
          <div class="brand-lockup">
            <span class="brand-dot" aria-hidden="true"></span>
            <div class="brand-stack">
              <span class="brand-name">THE LAST RIDE</span>
              <span class="brand-sub">HIMALAYAN MOTORCYCLE ADVENTURE</span>
            </div>
          </div>

          <div class="topbar-actions">
            <button class="tb-btn" id="btn-title-mute" type="button" aria-label="Toggle Sound">
              <span id="title-mute-label">SOUND</span>
            </button>
            <button class="tb-btn" id="btn-menu-settings" type="button" aria-label="Settings">SETTINGS</button>
            <button class="tb-btn tb-icon" id="btn-title-fullscreen" type="button" aria-label="Fullscreen" title="Fullscreen">⛶</button>
          </div>
        </header>

        <!-- MIDDLE STAGE (open center so live 3D motorcycle & road shine!) -->
        <div class="menu-stage">
          <!-- LEFT: Hero Title & Primary CTA -->
          <div class="menu-hero">
            <h1 class="hero-title">THE LAST RIDE</h1>
            <p class="hero-desc">Ride across Shimla night ridges, Darjeeling, Manali snow passes, and Ladakh highways.</p>
            <div class="hero-cta-row">
              <button class="btn-start" id="btn-start" type="button">START RIDE</button>
              <span class="hero-mini-info">4 Bikes · 4 Passes · Free Ride</span>
            </div>
          </div>

          <!-- RIGHT: Compact Motorcycle Garage Panel -->
          <aside class="garage-panel" aria-label="Motorcycle Garage">
            <div class="gp-head">
              <span class="eyebrow">GARAGE</span>
              <span class="gp-spec" id="garage-spec">334cc · 165 km/h</span>
            </div>
            <div class="gp-preview" id="garage-preview">
              ${Oc("jawa",Un[0].hex)}
            </div>
            <div class="gp-info-row">
              <strong id="garage-name">Jawa 42</strong>
              <span class="gp-badge" id="garage-grip">Cruiser</span>
            </div>
            <div class="gp-bikes">
              ${je.map((t,e)=>`
                <button class="gp-bike-btn ${e===0?"active":""}" data-bike="${t.id}" type="button">${t.short}</button>
              `).join("")}
            </div>
            <div class="gp-paint" id="livery-group">
              <span class="gp-paint-label" id="paint-name">${Un[0].name}</span>
              <div class="swatch-row">
                ${Un.map((t,e)=>`
                  <button class="swatch ${e===0?"active":""}" data-livery="${t.id}" data-name="${t.name}" type="button" aria-label="Paint ${t.name}" style="--sw:${t.hex}"></button>
                `).join("")}
              </div>
            </div>
          </aside>
        </div>

        <!-- BOTTOM CONTROL DOCK (Destination + Time + Compact Indicators) -->
        <footer class="menu-dock">
          <div class="dock-group">
            <span class="dock-label">DESTINATION</span>
            <div class="seg-row seg-row-4">
              ${Ei.map(t=>`
                <button class="seg-btn ${t.id==="shimla"?"active":""}" data-loc="${t.id}" type="button">
                  <span>${t.name}</span>
                </button>
              `).join("")}
            </div>
          </div>

          <div class="dock-group">
            <span class="dock-label">TIME</span>
            <div class="seg-row">
              ${tr.map(t=>`
                <button class="seg-btn ${t.id==="night"?"active":""}" data-time="${t.id}" type="button">
                  <span>${t.id==="golden"?"Golden Hour":t.label.charAt(0)+t.label.slice(1).toLowerCase()}</span>
                </button>
              `).join("")}
            </div>
          </div>

          <div class="dock-features" aria-hidden="true">
            <span>Day · Golden · Night</span>
            <span>Dynamic Weather</span>
            <span>Touch &amp; Keyboard</span>
          </div>
        </footer>
      </section>

      <!-- ================================================================
           GAMEPLAY HUD (Clean, Grouped, Responsive)
           ================================================================ -->
      <section class="gameplay-hud hidden" id="gameplay-hud">
        <div class="hud-top">
          <div class="hud-loc-card">
            <div class="hud-loc-top">
              <span class="hud-loc-name" id="hud-loc-tag">SHIMLA</span>
              <span class="hud-alt" id="hud-alt">1,980 m</span>
            </div>
            <div class="hud-road-line">
              <span id="hud-road-title">SHIMLA MALL RIDGE</span>
              <span class="cond-badge cond-good" id="hud-cond">SMOOTH</span>
            </div>
            <div class="hud-meta-line">
              <span id="hud-dist-km">0.00 km</span> · <span id="hud-weather-inline">Night</span>
            </div>
          </div>

          <div class="hud-actions">
            <div class="hud-btn-group hud-desktop-extras">
              <button class="h-btn" id="btn-time" type="button" title="Day / Golden / Night (T)">NIGHT</button>
              <button class="h-btn" id="btn-bike" type="button" title="Swap Bike (B)">BIKE</button>
              <button class="h-btn" id="btn-eng" type="button" title="Ignition (K)">ENG</button>
              <button class="h-btn" id="btn-lamp" type="button" title="Headlight (L)">LAMP</button>
              <button class="h-btn" id="btn-horn" type="button" title="Horn (H)">HORN</button>
              <button class="h-btn h-music" id="btn-next-track" type="button" title="Switch Music (N)">♫ <span id="hud-track-name">Theme</span></button>
            </div>
            <div class="hud-btn-group">
              <button class="h-btn" id="btn-loc" type="button" title="Switch Location (G)">MAP</button>
              <button class="h-btn" id="btn-cam" type="button" title="Switch Camera (C)">CAM</button>
              <button class="h-btn" id="btn-mute" type="button" title="Mute (M)">SFX</button>
              <button class="h-btn" id="btn-fullscreen" type="button" title="Fullscreen">⛶</button>
              <button class="h-btn h-pause" id="btn-pause" type="button" title="Pause (Esc)">II</button>
            </div>
          </div>
        </div>

        <button class="interact-prompt hidden" id="interact-prompt" type="button">Get Off Bike</button>

        <div class="hud-bottom">
          <div class="speed-cluster">
            <div class="sc-top">
              <span class="gear-badge" id="hud-gear">G1</span>
              <span class="engine-pill on" id="hud-eng-state">ON</span>
              <span class="sc-bike" id="hud-bike-tag">JAWA 42</span>
            </div>
            <div class="sc-speed">
              <span class="sc-val" id="hud-speed">0</span>
              <span class="sc-unit">KM/H</span>
            </div>
            <div class="sc-bar"><div class="sc-fill rpm" id="hud-rpm"></div></div>
            <div class="sc-boost-row">
              <span>BOOST</span>
              <div class="sc-bar"><div class="sc-fill boost" id="hud-stamina"></div></div>
            </div>
          </div>
        </div>

        <div class="touch-controls" aria-label="Touch Riding Controls">
          <div class="touch-left">
            <button class="touch-btn" data-touch="left" type="button" aria-label="Steer Left">‹</button>
            <button class="touch-btn" data-touch="right" type="button" aria-label="Steer Right">›</button>
          </div>
          <div class="touch-right">
            <button class="touch-btn touch-boost" data-touch="boost" type="button" aria-label="Boost">⚡</button>
            <button class="touch-btn touch-brake" data-touch="brake" type="button" aria-label="Brake">BRK</button>
            <button class="touch-btn touch-gas" data-touch="forward" type="button" aria-label="Throttle">GAS</button>
          </div>
        </div>
      </section>

      <!-- SETTINGS SHEET -->
      <section class="modal-backdrop hidden" id="settings-screen" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <div class="sheet-card settings-card">
          <div class="sheet-head">
            <div>
              <p class="eyebrow">PREFERENCES</p>
              <h2 id="settings-title">Settings</h2>
            </div>
            <button class="h-btn" id="btn-settings-close" type="button" aria-label="Close Settings">✕</button>
          </div>

          <div class="settings-grid">
            <div class="set-group">
              <div class="eyebrow">AUDIO</div>
              <label class="set-row"><span>Master Volume</span><input type="range" id="set-master" min="0" max="100" value="88" /></label>
              <label class="set-row"><span>Music Volume</span><input type="range" id="set-music" min="0" max="100" value="65" /></label>
              <label class="set-row"><span>Engine Volume</span><input type="range" id="set-engine" min="0" max="100" value="100" /></label>
              <label class="set-row"><span>Environment Volume</span><input type="range" id="set-env" min="0" max="100" value="0" /></label>
              <label class="set-row"><span>Dialogue Volume</span><input type="range" id="set-dialogue" min="0" max="100" value="0" /></label>
              <label class="set-row">
                <span>Custom Home Song</span>
                <input type="file" id="set-custom-music" accept="audio/*" class="set-file" />
              </label>
            </div>
            <div class="set-group">
              <div class="eyebrow">GRAPHICS &amp; CAMERA</div>
              <label class="set-row">
                <span>Graphics Quality</span>
                <select id="set-gfx" class="set-select">
                  <option value="high" selected>High (Bloom + IBL)</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low (Performance)</option>
                </select>
              </label>
              <label class="set-row">
                <span>Shadow Quality</span>
                <select id="set-shadow" class="set-select">
                  <option value="high" selected>High (Soft 2K)</option>
                  <option value="medium">Medium (1K)</option>
                  <option value="off">Off</option>
                </select>
              </label>
              <label class="set-row"><span>Camera Sensitivity</span><input type="range" id="set-cam-sens" min="40" max="200" value="100" /></label>
              <div class="set-note">
                Free Ride uses pure engine &amp; throttle sound by default. Settings are saved automatically.
              </div>
            </div>
          </div>

          <div class="controls-guide-box ctrl-desktop-only">
            <strong>Keyboard:</strong> <kbd>W/A/S/D</kbd> Ride · <kbd>Shift</kbd> Boost · <kbd>T</kbd> Time · <kbd>G</kbd> Map · <kbd>B</kbd> Bike · <kbd>C</kbd> Camera · <kbd>K</kbd> Ignition · <kbd>L</kbd> Lamp · <kbd>F</kbd> Dismount · <kbd>E/Q</kbd> Gears · <kbd>Esc</kbd> Pause
          </div>
          <div class="controls-guide-box ctrl-touch-only">
            <strong>Touch:</strong> Arrows steer, <strong>GAS</strong> accelerates, <strong>BRK</strong> brakes, <strong>NOS</strong> boosts. Tap the bike prompt when stopped to dismount.
          </div>
        </div>
      </section>

      <!-- PAUSE SHEET -->
      <section class="modal-backdrop hidden" id="pause-screen" role="dialog" aria-modal="true" aria-labelledby="pause-title">
        <div class="sheet-card pause-card">
          <p class="eyebrow">PAUSED</p>
          <h2 id="pause-title">Take a Breather</h2>
          <p class="pause-sub">Switch time, bike, or controls anytime.</p>

          <div class="pause-quick-row">
            <button class="h-btn" id="btn-pause-time" type="button">Time</button>
            <button class="h-btn" id="btn-pause-bike" type="button">Bike</button>
            <button class="h-btn" id="btn-pause-eng" type="button">Engine</button>
            <button class="h-btn" id="btn-pause-lamp" type="button">Lamp</button>
            <button class="h-btn" id="btn-pause-horn" type="button">Horn</button>
          </div>

          <div class="pause-actions">
            <button class="btn-start btn-block" id="btn-resume" type="button">RESUME RIDE</button>
            <button class="tb-btn btn-block" id="btn-reward-boost" type="button">⚡ FULL BOOST (AD)</button>
            <div class="pause-sub-actions">
              <button class="tb-btn" id="btn-pause-settings" type="button">Settings</button>
              <button class="tb-btn" id="btn-title" type="button">Main Menu</button>
            </div>
          </div>
        </div>
      </section>
    `,this.els={title:this.root.querySelector("#title-screen"),hud:this.root.querySelector("#gameplay-hud"),pause:this.root.querySelector("#pause-screen"),settings:this.root.querySelector("#settings-screen"),impact:this.root.querySelector("#impact-flash"),toast:this.root.querySelector("#toast-msg"),locTag:this.root.querySelector("#hud-loc-tag"),roadTitle:this.root.querySelector("#hud-road-title"),distKm:this.root.querySelector("#hud-dist-km"),weatherInline:this.root.querySelector("#hud-weather-inline"),alt:this.root.querySelector("#hud-alt"),cond:this.root.querySelector("#hud-cond"),btnTime:this.root.querySelector("#btn-time"),trackName:this.root.querySelector("#hud-track-name"),speed:this.root.querySelector("#hud-speed"),gear:this.root.querySelector("#hud-gear"),engState:this.root.querySelector("#hud-eng-state"),rpm:this.root.querySelector("#hud-rpm"),stamina:this.root.querySelector("#hud-stamina"),bikeTag:this.root.querySelector("#hud-bike-tag"),interactPrompt:this.root.querySelector("#interact-prompt"),btnMute:this.root.querySelector("#btn-mute"),btnTitleMute:this.root.querySelector("#btn-title-mute"),titleMuteLabel:this.root.querySelector("#title-mute-label"),garagePreview:this.root.querySelector("#garage-preview"),garageName:this.root.querySelector("#garage-name"),garageSpec:this.root.querySelector("#garage-spec"),garageGrip:this.root.querySelector("#garage-grip"),paintName:this.root.querySelector("#paint-name"),liveryGroup:this.root.querySelector("#livery-group")}}_bindUI(){this.root.querySelector("#btn-start").addEventListener("click",()=>this.cb.onStartRide()),this.root.querySelector("#btn-menu-settings").addEventListener("click",()=>this.showSettings(!0)),this.root.querySelector("#btn-settings-close").addEventListener("click",()=>this.showSettings(!1)),this.root.querySelector("#btn-title-fullscreen").addEventListener("click",()=>this.cb.onToggleFullscreen?.()),this.root.querySelector("#btn-pause-settings").addEventListener("click",()=>{this.els.pause.classList.add("hidden"),this.showSettings(!0)}),this.root.querySelector("#btn-time").addEventListener("click",()=>this.cb.onCycleTime()),this.root.querySelector("#btn-loc").addEventListener("click",()=>this.cb.onCycleLocation()),this.root.querySelector("#btn-bike").addEventListener("click",()=>this.cb.onCycleBike()),this.root.querySelector("#btn-cam").addEventListener("click",()=>this.cb.onToggleCamera()),this.root.querySelector("#btn-eng").addEventListener("click",()=>this.cb.onToggleIgnition?.()),this.root.querySelector("#btn-next-track").addEventListener("click",()=>this.cb.onNextTrack()),this.root.querySelector("#btn-lamp").addEventListener("click",()=>this.cb.onToggleHeadlight()),this.root.querySelector("#btn-horn").addEventListener("click",()=>this.cb.onHorn()),this.root.querySelector("#btn-fullscreen").addEventListener("click",()=>this.cb.onToggleFullscreen?.()),this.root.querySelector("#interact-prompt").addEventListener("click",()=>this.cb.onInteract?.()),this.root.querySelector("#btn-mute").addEventListener("click",()=>this.cb.onToggleMute()),this.root.querySelector("#btn-title-mute").addEventListener("click",()=>this.cb.onToggleMute()),this.root.querySelector("#btn-pause").addEventListener("click",()=>this.cb.onTogglePause()),this.root.querySelector("#btn-resume").addEventListener("click",()=>this.cb.onResume()),this.root.querySelector("#btn-reward-boost").addEventListener("click",()=>this.cb.onRewardedBoost?.()),this.root.querySelector("#btn-title").addEventListener("click",()=>this.cb.onBackToTitle()),this.root.querySelector("#btn-pause-time").addEventListener("click",()=>this.cb.onCycleTime()),this.root.querySelector("#btn-pause-bike").addEventListener("click",()=>this.cb.onCycleBike()),this.root.querySelector("#btn-pause-eng").addEventListener("click",()=>this.cb.onToggleIgnition?.()),this.root.querySelector("#btn-pause-lamp").addEventListener("click",()=>this.cb.onToggleHeadlight()),this.root.querySelector("#btn-pause-horn").addEventListener("click",()=>this.cb.onHorn()),this.root.querySelector("#set-master").addEventListener("input",t=>this.cb.onMixerChange("master",Number(t.target.value)/100)),this.root.querySelector("#set-music").addEventListener("input",t=>this.cb.onMixerChange("music",Number(t.target.value)/100)),this.root.querySelector("#set-engine").addEventListener("input",t=>this.cb.onMixerChange("engine",Number(t.target.value)/100)),this.root.querySelector("#set-env").addEventListener("input",t=>this.cb.onMixerChange("env",Number(t.target.value)/100)),this.root.querySelector("#set-dialogue").addEventListener("input",t=>this.cb.onMixerChange("dialogue",Number(t.target.value)/100)),this.root.querySelector("#set-gfx").addEventListener("change",t=>this.cb.onGraphicsQuality(t.target.value)),this.root.querySelector("#set-shadow").addEventListener("change",t=>this.cb.onShadowQuality(t.target.value)),this.root.querySelector("#set-cam-sens").addEventListener("input",t=>this.cb.onCameraSens(Number(t.target.value)/100)),this.root.querySelector("#set-custom-music").addEventListener("change",t=>{const e=t.target.files?.[0];e&&this.cb.onPickCustomMusic&&this.cb.onPickCustomMusic(e)}),this.root.querySelectorAll("[data-loc]").forEach(t=>{t.addEventListener("click",()=>this.cb.onPickLocation(t.dataset.loc))}),this.root.querySelectorAll("[data-time]").forEach(t=>{t.addEventListener("click",()=>this.cb.onPickTime(t.dataset.time))}),this.root.querySelectorAll("[data-bike]").forEach(t=>{t.addEventListener("click",()=>this.cb.onPickBike(t.dataset.bike))}),this.root.querySelectorAll("[data-livery]").forEach(t=>{t.addEventListener("click",()=>this.cb.onPickLivery(t.dataset.livery))}),this.root.querySelectorAll("[data-touch]").forEach(t=>{const e=t.dataset.touch,n=r=>{r.preventDefault(),t.classList.add("pressed");try{t.setPointerCapture?.(r.pointerId)}catch{}this.cb.onTouchInput(e,!0)},i=r=>{r.preventDefault(),t.classList.remove("pressed"),this.cb.onTouchInput(e,!1)};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",i),t.addEventListener("contextmenu",r=>r.preventDefault())})}applySavedSettings(t){if(!t)return;const e=(n,i)=>{const r=this.root.querySelector(n);r&&i!==void 0&&i!==null&&(r.value=String(i))};Number.isFinite(t.master)&&e("#set-master",Math.round(t.master*100)),Number.isFinite(t.music)&&e("#set-music",Math.round(t.music*100)),Number.isFinite(t.engine)&&e("#set-engine",Math.round(t.engine*100)),Number.isFinite(t.env)&&e("#set-env",Math.round(t.env*100)),Number.isFinite(t.dialogue)&&e("#set-dialogue",Math.round(t.dialogue*100)),t.gfx&&e("#set-gfx",t.gfx),t.shadow&&e("#set-shadow",t.shadow),Number.isFinite(t.camSens)&&e("#set-cam-sens",Math.round(t.camSens*100))}showSettings(t){this.els.settings.classList.toggle("hidden",!t)}updateSelection({locationId:t,timeId:e,bikeType:n,liveryId:i}){this.currentSel={locationId:t,timeId:e,bikeType:n,liveryId:i},this.root.querySelectorAll("[data-loc]").forEach(o=>{o.classList.toggle("active",o.dataset.loc===t)}),this.root.querySelectorAll("[data-time]").forEach(o=>{o.classList.toggle("active",o.dataset.time===e)}),this.root.querySelectorAll("[data-bike]").forEach(o=>{o.classList.toggle("active",o.dataset.bike===n)}),this.root.querySelectorAll("[data-livery]").forEach(o=>{o.classList.toggle("active",o.dataset.livery===i)});const r=je.find(o=>o.id===n)||je[0],a=Un.find(o=>o.id===i)||Un[0];this.els.liveryGroup.style.opacity=n==="mtb"?"0.4":"1",this.els.garageName.textContent=r.short,this.els.garageSpec.textContent=r.spec.replace(" Cruiser","").replace(" Adventure","").replace(" Twin","").replace(" Full-Susp",""),this.els.garageGrip.textContent=n==="himalayan"?"Snow Grip":n==="interceptor"?"Top Speed":n==="mtb"?"Off-Road":"Cruiser",this.els.paintName.textContent=a.name,this.els.garagePreview.innerHTML=Oc(n,a.hex),this.els.btnTime&&e&&(this.els.btnTime.textContent=e.toUpperCase())}showTitle(t){this.els.title.classList.remove("hidden"),this.els.hud.classList.add("hidden"),this.els.pause.classList.add("hidden"),this.els.settings.classList.add("hidden"),this.updateSelection(t)}startRideHUD(t,e){this.els.title.classList.add("hidden"),this.els.pause.classList.add("hidden"),this.els.settings.classList.add("hidden"),this.els.hud.classList.remove("hidden"),this.els.locTag.textContent=t.name.toUpperCase(),this.els.roadTitle.textContent=t.roadLabel;const n=je.find(i=>i.id===e);this.els.bikeTag.textContent=(n?.short||e).toUpperCase()}updateTelemetry(t){if(this.els.locTag.textContent=t.locationName.toUpperCase(),this.els.roadTitle.textContent=t.roadLabel,this.els.distKm.textContent=`${t.distanceKm.toFixed(2)} km`,this.els.weatherInline.textContent=t.weather,this.els.speed.textContent=String(Math.round(t.speedKmh)),this.els.gear.textContent=t.bikeType==="mtb"?`${t.gear}T`:`G${t.gear}`,this.els.engState.textContent=t.engineOn?"ON":"OFF",this.els.engState.classList.toggle("on",!!t.engineOn),this.els.bikeTag.textContent=t.bikeName,this.els.rpm.style.width=`${Math.round(t.rpm*100)}%`,this.els.rpm.classList.toggle("hot",t.rpm>.84||t.boosting),this.els.stamina.style.width=`${Math.round(t.stamina*100)}%`,this.els.btnTime&&(this.els.btnTime.textContent=t.timeId.toUpperCase()),this.els.alt&&Number.isFinite(t.altitudeM)){const e=t.slope>.03?" ▲":t.slope<-.03?" ▼":"";this.els.alt.textContent=`${t.altitudeM.toLocaleString()} m${e}`}this.els.cond&&t.roadCondition&&(this.els.cond.textContent=t.roadCondition.label.toUpperCase(),this.els.cond.className=`cond-badge cond-${t.roadCondition.cond}`)}setPrompt(t){t?(this.els.interactPrompt.textContent=t.replace(/^\[F\]\s*/,""),this.els.interactPrompt.classList.remove("hidden")):this.els.interactPrompt.classList.add("hidden")}setNowPlaying(t){this.els.trackName&&t&&(this.els.trackName.textContent=t.title)}showToast(t){this.els.toast.textContent=t,this.els.toast.classList.add("show"),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.els.toast.classList.remove("show"),2200)}flashImpact(){this.els.impact.classList.add("flash"),setTimeout(()=>this.els.impact.classList.remove("flash"),220)}setMutedUI(t){this.muted=t,this.els.btnMute.textContent=t?"OFF":"SFX",this.els.btnMute.classList.toggle("muted",t),this.els.btnTitleMute.classList.toggle("muted",t),this.els.titleMuteLabel&&(this.els.titleMuteLabel.textContent=t?"MUTED":"SOUND")}showPause(t){this.els.pause.classList.toggle("hidden",!t)}}class _g{constructor(){this.sdk=null,this.initialized=!1,this.environment="unavailable",this.gameplayActive=!1,this.loadingActive=!1,this.adInProgress=!1,this.cinematicActive=!1,this.platformMuted=!1,this._settingsListener=null,this._onSettingsChange=null,this._lastMidgameAt=0,this.midgameCooldownMs=9e4}_getRawSDK(){return typeof window>"u"?null:window.CrazyGames&&window.CrazyGames.SDK?window.CrazyGames.SDK:null}_readLocalMuteParam(){try{const t=new URLSearchParams(window.location.search);if(t.get("muteAudio")==="true")return!0;if(t.get("muteAudio")==="false")return!1}catch{}return null}async init(t=null){this._onSettingsChange=t;const e=this._readLocalMuteParam();e===!0&&(this.platformMuted=!0,this._onSettingsChange&&this._onSettingsChange({muteAudio:!0}));const n=this._getRawSDK();if(!n||typeof n.init!="function")return this.environment="unavailable",{ok:!1,environment:this.environment};try{await n.init(),this.sdk=n,this.initialized=!0,this.environment=n.environment||"local";const i=n.game?.settings;return i&&typeof i.muteAudio=="boolean"&&(this.platformMuted=i.muteAudio||e===!0,this._onSettingsChange&&this._onSettingsChange({...i,muteAudio:this.platformMuted})),typeof n.game?.addSettingsChangeListener=="function"&&(this._settingsListener=r=>{r&&(typeof r.muteAudio=="boolean"&&(this.platformMuted=r.muteAudio),this._onSettingsChange&&this._onSettingsChange({...r,muteAudio:this.platformMuted}))},n.game.addSettingsChangeListener(this._settingsListener)),{ok:!0,environment:this.environment}}catch(i){return this.sdk=null,this.initialized=!1,this.environment="disabled",{ok:!1,environment:this.environment,error:i}}}isAvailable(){return this.initialized&&this.sdk!==null&&this.environment!=="disabled"}isAudioMutedByPlatform(){return this.platformMuted}setCinematicActive(t){this.cinematicActive=!!t}loadingStart(){if(!this.loadingActive){this.loadingActive=!0;try{this.isAvailable()&&typeof this.sdk.game?.loadingStart=="function"&&this.sdk.game.loadingStart()}catch{}}}loadingStop(){if(this.loadingActive){this.loadingActive=!1;try{this.isAvailable()&&typeof this.sdk.game?.loadingStop=="function"&&this.sdk.game.loadingStop()}catch{}}}gameplayStart(){if(!(this.gameplayActive||this.adInProgress)){this.gameplayActive=!0;try{this.isAvailable()&&typeof this.sdk.game?.gameplayStart=="function"&&this.sdk.game.gameplayStart()}catch{}}}gameplayStop(){if(this.gameplayActive){this.gameplayActive=!1;try{this.isAvailable()&&typeof this.sdk.game?.gameplayStop=="function"&&this.sdk.game.gameplayStop()}catch{}}}_canShowAd(){return!(this.cinematicActive||this.adInProgress||!this.isAvailable()||typeof this.sdk.ad?.requestAd!="function")}requestMidgameAd({onPause:t,onResume:e,ignoreCooldown:n=!1}={}){if(!this._canShowAd())return!1;const i=Date.now();if(!n&&i-this._lastMidgameAt<this.midgameCooldownMs)return!1;this._lastMidgameAt=i,this.adInProgress=!0;let r=!1;const a=()=>{r||(r=!0,this.adInProgress=!1,e&&e())};try{return this.sdk.ad.requestAd("midgame",{adStarted:()=>{this.gameplayStop(),t&&t()},adFinished:()=>{a()},adError:()=>{a()}}),!0}catch{return a(),!1}}requestRewardedAd({onPause:t,onResume:e,onReward:n,onUnavailable:i}={}){if(!this._canShowAd())return i&&i("Rewarded video unavailable right now."),!1;this.adInProgress=!0;let r=!1;const a=(o,c=null)=>{r||(r=!0,this.adInProgress=!1,o&&n&&n(),!o&&c&&i&&i(c),e&&e())};try{return this.sdk.ad.requestAd("rewarded",{adStarted:()=>{this.gameplayStop(),t&&t()},adFinished:()=>{a(!0)},adError:()=>{a(!1,"No ad available right now — try again shortly.")}}),!0}catch{return a(!1,"No ad available right now — keep riding!"),!1}}destroy(){try{this.sdk?.game&&this._settingsListener&&typeof this.sdk.game.removeSettingsChangeListener=="function"&&this.sdk.game.removeSettingsChangeListener(this._settingsListener)}catch{}this._settingsListener=null}}const kc="the_last_ride_settings_v1";class vg{constructor(t,e){this.canvas=t,this.cg=new _g,this.userMuted=!1,this.platformMuted=!1,this.adMuted=!1,this.adPaused=!1,this.settings=this._loadSettings(),this.music=new U0,this.foley=new N0,this.music.onTrackChange=i=>{this.hud&&(this.hud.setNowPlaying(i),this.state==="playing"&&this.hud.showToast(`♫ ${i.lang} · ${i.title}`))},this.activeLocation="shimla",this.activeTime="night",this.activeBikeType="jawa",this.selectedLivery=Un[0],this.totalDistanceM=0,this.hud=new gg(e,{onStartRide:()=>this.startRide(),onPickLocation:i=>this.pickLocation(i),onPickTime:i=>this.pickTime(i),onPickBike:i=>this.pickBike(i),onPickLivery:i=>this.pickLivery(i),onCycleLocation:()=>this.cycleLocation(),onCycleTime:()=>this.cycleTime(),onCycleBike:()=>this.cycleBike(),onToggleCamera:()=>this.toggleCamera(),onToggleIgnition:()=>this.toggleIgnition(),onInteract:()=>this.handleInteract(),onToggleMute:()=>this.toggleMute(),onTogglePause:()=>this.togglePause(),onResume:()=>this.setState("playing"),onRewardedBoost:()=>this.requestRewardedBoost(),onBackToTitle:()=>this.returnToTitle(),onHorn:()=>this.triggerHorn(),onToggleHeadlight:()=>this.toggleHeadlight(),onToggleFullscreen:()=>this.toggleFullscreen(),onNextTrack:()=>this.nextMusicTrack(),onMixerChange:(i,r)=>this.setMixerChannel(i,r),onGraphicsQuality:i=>this.setGraphicsQuality(i),onShadowQuality:i=>this.setShadowQuality(i),onCameraSens:i=>{this.settings.camSens=i,this._saveSettings(),this.cameraRig.setSensitivity(i)},onPickCustomMusic:i=>this.loadCustomHomeSong(i),onTouchInput:(i,r)=>{this.touchInput[i]=r}}),this.renderer=new w0({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=zc,this.renderer.toneMapping=Gc,this.renderer.toneMappingExposure=1.06,this.scene=new hl;const n=new Ba(this.renderer);this.envTex=n.fromScene(new I0,.04).texture,this.scene.environment=this.envTex,this.scene.environmentIntensity=.78,n.dispose(),this.camera=new ze(58,window.innerWidth/window.innerHeight,.15,3400),this.composer=new R0(this.renderer),this.composer.addPass(new P0(this.scene,this.camera)),this.bloomPass=new Vi(new rt(window.innerWidth,window.innerHeight),.2,.44,.9),this.composer.addPass(this.bloomPass),this.textures=k0(),this.audio=new fg,this.cameraRig=new mg(this.camera),this.audioSubsystemsAttached=!1,this.state="title",this.elapsedTime=0,this.lastFrame=performance.now(),this.keys={},this.touchInput={forward:!1,brake:!1,left:!1,right:!1,boost:!1},this._bindEvents(),this.hud.applySavedSettings(this.settings),this.setGraphicsQuality(this.settings.gfx||"high"),this.setShadowQuality(this.settings.shadow||"high"),this.cameraRig.setSensitivity(this.settings.camSens||1),this._buildWorld(this.activeLocation,this.activeTime,this.activeBikeType,112),this.hud.showTitle({locationId:this.activeLocation,timeId:this.activeTime,bikeType:this.activeBikeType,liveryId:this.selectedLivery.id}),this.music.setCustomHomeSong("/audio/songs/home.m4a","Dard-e-Dil (Home Theme)"),this._initCrazyGames(),this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}async _initCrazyGames(){const t=await this.cg.init(e=>{e&&typeof e.muteAudio=="boolean"&&(this.platformMuted=e.muteAudio,this._applyEffectiveMute())});this.cg.loadingStart(),requestAnimationFrame(()=>{this.cg.loadingStop()}),t?.ok&&this.cg.isAudioMutedByPlatform()&&(this.platformMuted=!0,this._applyEffectiveMute())}_applyEffectiveMute(){const t=this.platformMuted||this.adMuted||this.userMuted;this.audio.setMuted(t),this.foley.setMuted(t),this.music.setMuted(t),this.hud.setMutedUI(t)}_locationConfig(t=this.activeLocation){return Ei.find(e=>e.id===t)||Ei[0]}_ensureAudioAttached(){this.audio.unlock(),!this.audioSubsystemsAttached&&this.audio.ctx&&this.audio.master&&(this.foley.attach(this.audio.ctx,this.audio.master),this.music.attach(this.audio.ctx,this.audio.master),this.audioSubsystemsAttached=!0)}_bindEvents(){const t=()=>{this.state==="title"&&!this.platformMuted&&!this.adMuted&&!this.userMuted&&this.music.resumeCustomIfPaused()};window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t,{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?(this._wasPlayingBeforeHide=this.state==="playing",this._wasPlayingBeforeHide&&this.cg.gameplayStop(),this.adMuted=!0,this._applyEffectiveMute()):(this.cg.adInProgress||(this.adMuted=!1,this._applyEffectiveMute(),this._wasPlayingBeforeHide&&this.state==="playing"&&this.cg.gameplayStart()),this._wasPlayingBeforeHide=!1)}),window.addEventListener("resize",()=>{const e=window.innerWidth,n=window.innerHeight;this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n),this.composer.setSize(e,n),this.bloomPass.setSize(e,n)}),window.addEventListener("keydown",e=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault();const n=!this.keys[e.code];if(this.keys[e.code]=!0,n){if(e.code==="KeyT"){this.cycleTime();return}if(e.code==="KeyG"&&this.state==="playing"){this.cycleLocation();return}if(e.code==="KeyB"){this.cycleBike();return}if(e.code==="KeyF"&&this.state==="playing"&&this.handleInteract(),e.code==="KeyK"&&this.state==="playing"&&this.toggleIgnition(),e.code==="KeyC"&&this.state==="playing"&&this.toggleCamera(),e.code==="KeyH"&&this.state==="playing"&&this.triggerHorn(),e.code==="KeyL"&&this.state==="playing"&&this.toggleHeadlight(),e.code==="KeyE"&&this.state==="playing"&&(this.physics.shiftGear(1),this.hud.showToast(`Gear ${this.physics.gear}`)),e.code==="KeyQ"&&this.state==="playing"&&(this.physics.shiftGear(-1),this.hud.showToast(`Gear ${this.physics.gear}`)),e.code==="KeyN"&&this.state==="playing"&&this.nextMusicTrack(),e.code==="KeyM"&&this.toggleMute(),e.code==="Escape"||e.code==="KeyP"){if(this.hud.els.settings&&!this.hud.els.settings.classList.contains("hidden")){this.hud.showSettings(!1),this.state==="paused"&&this.hud.showPause(!0);return}(this.state==="playing"||this.state==="paused")&&this.togglePause()}}}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1})}_clearScene(){for(;this.scene.children.length>0;)this.scene.remove(this.scene.children[0])}_buildWorld(t,e,n,i=112){this._clearScene(),this.activeLocation=t,this.activeTime=e,this.activeBikeType=n;const r=this._locationConfig(t),a=Lc(t,e);this.mood=a,this.renderer.toneMappingExposure=a.exposure,this.scene.environmentIntensity=a.envIntensity??.78,this.audio.setMood(a),this.road=new B0({...Pc,locationId:r.id,altMin:r.altMin,altMax:r.altMax,seed:r.seed,surface:"asphalt",slopeDir:1},this.textures),this.scene.add(this.road.group),this.world=new z0(this.scene,this.road,a,this.textures,r),this.landmarks=new W0(this.scene,this.road,{...Pc,seed:r.seed},this.textures),this.towns=r.hasTowns?new K0(this.scene,this.road,this.textures):null,this.obstacles=new ig(this.scene,this.road,r.seed+91),this.traffic=new ug(this.scene,this.road,r.id==="ladakh"?5:10),this.vfx=new dg(this.scene,this.textures,a),this.mount=new O0(this.scene),this.physics=new lg(n),this.physics.reset(i,.45),this._spawnBikeMesh(n),this.bike.setHeadlight?.(!!a.headlightOn),this.lastPhysState=this.physics.update(.016,{forward:!1,brake:!1,left:!1,right:!1,boost:!1},this.road,0),this._syncBikeTransform(this.lastPhysState),this.cameraRig.mode="chase",this.cameraRig.initialized=!1}_spawnBikeMesh(t){this.bike&&this.bike.root&&this.scene.remove(this.bike.root),t==="himalayan"?this.bike=ag(this.textures,this.selectedLivery):t==="interceptor"?this.bike=og(this.textures,this.selectedLivery):t==="mtb"?this.bike=cg(this.textures):this.bike=co(this.textures,this.selectedLivery),this.scene.add(this.bike.root)}pickLocation(t){if(this.activeLocation===t)return;const e=this.state==="playing"?Math.max(112,this.physics.s):112,n=this.state==="playing",i=()=>{this._buildWorld(t,this.activeTime,this.activeBikeType,e);const r=this._locationConfig(t);this.hud.updateSelection({locationId:this.activeLocation,timeId:this.activeTime,bikeType:this.activeBikeType,liveryId:this.selectedLivery.id}),n&&this.hud.showToast(`${r.name} · ${r.subtitle}`)};n&&this.totalDistanceM>200&&this.cg.isAvailable()&&this.cg.requestMidgameAd({onPause:()=>this._pauseForAd(),onResume:()=>{this._resumeAfterAd(!0),i()}})||i()}pickTime(t){this.activeTime=t;const e=Lc(this.activeLocation,t);this.mood=e,this.world.applyMood(e),this.vfx.updateMood(e),this.renderer.toneMappingExposure=e.exposure,this.scene.environmentIntensity=e.envIntensity??.78,this.bike?.setHeadlight&&this.bike.setHeadlight(!!e.headlightOn),this.hud.updateSelection({locationId:this.activeLocation,timeId:this.activeTime,bikeType:this.activeBikeType,liveryId:this.selectedLivery.id}),this.state==="playing"&&this.hud.showToast(`Time: ${e.label}`)}cycleLocation(){const t=(Ei.findIndex(e=>e.id===this.activeLocation)+1)%Ei.length;this.pickLocation(Ei[t].id)}cycleTime(){const t=(tr.findIndex(e=>e.id===this.activeTime)+1)%tr.length;this.pickTime(tr[t].id)}cycleBike(){const t=(je.findIndex(e=>e.id===this.activeBikeType)+1)%je.length;this.pickBike(je[t].id)}pickBike(t){this.activeBikeType=t,this.physics.setBikeType(t),this._spawnBikeMesh(t),this.bike.setHeadlight?.(!!this.mood.headlightOn),this._syncBikeTransform(this.lastPhysState);const e=je.find(n=>n.id===t);this.hud.updateSelection({locationId:this.activeLocation,timeId:this.activeTime,bikeType:this.activeBikeType,liveryId:this.selectedLivery.id}),this.state==="playing"&&e&&this.hud.showToast(`Switched to ${e.name}`)}pickLivery(t){const e=Un.find(n=>n.id===t)||Un[0];this.selectedLivery=e,this.bike?.setLivery&&this.bike.type!=="mtb"&&this.bike.setLivery(e),this.hud.updateSelection({locationId:this.activeLocation,timeId:this.activeTime,bikeType:this.activeBikeType,liveryId:e.id})}startRide(){this._ensureAudioAttached(),this.music.stopCustomSong(),this.totalDistanceM=0,this._buildWorld(this.activeLocation,this.activeTime,this.activeBikeType,112),this.setState("playing");const t=this._locationConfig();this.hud.startRideHUD(t,this.activeBikeType),this.music.setMode(this.mood.musicMode||"dawn"),this.hud.setNowPlaying(this.music.currentTrack()),this._applyEffectiveMute(),this.activeBikeType!=="mtb"&&this.audio.playIgnition(),this.hud.showToast(`Riding ${t.name} · Press T for Day/Night · G for Locations`)}returnToTitle(){const t=this.totalDistanceM>300,e=()=>{this.audio.setEngineOn(!1),this.hud.showSettings(!1),this._buildWorld(this.activeLocation,this.activeTime,this.activeBikeType,112),this.setState("title"),!this.platformMuted&&!this.adMuted&&!this.userMuted&&this.music.resumeCustomIfPaused(!0),this.hud.showTitle({locationId:this.activeLocation,timeId:this.activeTime,bikeType:this.activeBikeType,liveryId:this.selectedLivery.id})};this.cg.gameplayStop(),!(t&&this.cg.isAvailable()&&this.cg.requestMidgameAd({onPause:()=>this._pauseForAd(),onResume:()=>{this._resumeAfterAd(!1),e()}}))&&e()}_pauseForAd(){this.adPaused=!0,this.adMuted=!0,this.keys={},this.touchInput={forward:!1,brake:!1,left:!1,right:!1,boost:!1},this._applyEffectiveMute()}_resumeAfterAd(t=!1){this.adPaused=!1,this.adMuted=!1,this._applyEffectiveMute(),t&&this.state==="playing"&&this.cg.gameplayStart()}requestRewardedBoost(){const t=this.state==="paused";this.cg.requestRewardedAd({onPause:()=>this._pauseForAd(),onReward:()=>{this.physics&&(this.physics.stamina=1),this.hud.showToast("Reward granted: Full Boost Refilled!")},onUnavailable:e=>{this.hud.showToast(e||"No ad available right now — keep riding!")},onResume:()=>{this._resumeAfterAd(!t)}})}setState(t){this.state=t,this.hud.showPause(t==="paused"),t==="playing"&&!this.adPaused&&!this.cg.adInProgress?this.cg.gameplayStart():this.cg.gameplayStop()}togglePause(){this.setState(this.state==="paused"?"playing":"paused")}toggleIgnition(){this._ensureAudioAttached(),this.activeBikeType!=="mtb"&&(this.audio.engineOn?(this.audio.setEngineOn(!1),this.hud.showToast("Engine OFF (Press K to start)")):(this.audio.playIgnition(),this.hud.showToast("Engine ON")))}toggleCamera(){this.cameraRig.toggleMode(),this.hud.showToast(this.cameraRig.getModeLabel())}toggleHeadlight(){if(!this.bike.setHeadlight)return;const t=!this.bike.isHeadlightOn();this.bike.setHeadlight(t),this.hud.showToast(t?"Headlight ON":"Headlight OFF")}toggleMute(){if(this._ensureAudioAttached(),this.platformMuted){this.hud.showToast("Audio muted by CrazyGames");return}this.userMuted=!this.userMuted,this._applyEffectiveMute()}nextMusicTrack(){this._ensureAudioAttached(),this.music.customActive&&this.music.stopCustomSong();const t=this.music.nextTrack();this.hud.setNowPlaying(t),this.hud.showToast(`♫ ${t.lang} · ${t.title}`)}loadCustomHomeSong(t){this._ensureAudioAttached();const e=URL.createObjectURL(t),n=t.name.replace(/\.[^.]+$/,"");this.music.setCustomHomeSong(e,n),this.hud.showToast(`♪ Playing Home Song: ${n}`)}_loadSettings(){try{const t=localStorage.getItem(kc);if(t)return JSON.parse(t)}catch{}return{master:.88,music:.65,engine:1,env:0,dialogue:0,gfx:"high",shadow:"high",camSens:1}}_saveSettings(){try{localStorage.setItem(kc,JSON.stringify(this.settings))}catch{}}toggleFullscreen(){try{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}catch{}}setMixerChannel(t,e){this._ensureAudioAttached(),this.settings[t]=e,this._saveSettings(),t==="master"&&this.audio.setBusVolume("master",e),t==="music"&&this.music.setVolume(e),t==="engine"&&this.audio.setBusVolume("engine",e),t==="env"&&this.audio.setBusVolume("env",e),t==="sfx"&&(this.audio.setBusVolume("sfx",e),this.foley.setVolume(e))}setGraphicsQuality(t){this.settings.gfx=t,this._saveSettings(),t==="low"?(this.renderer.setPixelRatio(1),this.bloomPass.enabled=!1,this.setShadowQuality("off")):t==="medium"?(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35)),this.bloomPass.enabled=!0,this.setShadowQuality("medium")):(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.bloomPass.enabled=!0,this.setShadowQuality("high"))}setShadowQuality(t){if(this.settings.shadow=t,this._saveSettings(),t==="off")this.renderer.shadowMap.enabled=!1;else{this.renderer.shadowMap.enabled=!0;const e=t==="medium"?1024:2048;this.world?.sun?.shadow&&(this.world.sun.shadow.mapSize.set(e,e),this.world.sun.shadow.map?.dispose(),this.world.sun.shadow.map=null)}}handleInteract(){if(this._ensureAudioAttached(),!!this.mount)if(this.mount.isRiding()){if(this.physics.speedKmh>10){this.hud.showToast("Slow down to get off (S / Space)");return}this.physics.speed=0,this.audio.setEngineOn(!1),this.mount.beginDismount(this.bike,this.foley,()=>{this.hud.showToast("Walk around · Press F near bike to ride")})}else this.mount.isWalking()&&this.mount.canMount(this.bike.root.position)&&this.mount.beginMount(this.bike,this.foley,this.audio,()=>{this.hud.showToast("Engine ON — Ride!")})}triggerHorn(){this.audio.unlock(),this.audio.playHorn(this.activeBikeType==="mtb"?"mtb":"jawa"),this.obstacles?.shooGoatsNear(this.physics.s)&&this.hud.showToast("Mountain goats moved aside!")}_readInput(){return{forward:this.keys.KeyW||this.keys.ArrowUp||this.touchInput.forward,brake:this.keys.KeyS||this.keys.ArrowDown||this.keys.Space||this.touchInput.brake,left:this.keys.KeyA||this.keys.ArrowLeft||this.touchInput.left,right:this.keys.KeyD||this.keys.ArrowRight||this.touchInput.right,boost:this.keys.ShiftLeft||this.keys.ShiftRight||this.touchInput.boost}}_syncBikeTransform(t){const e=t.sample,n=e.pos.clone().addScaledVector(e.right,t.lat);n.y+=Math.sin(e.bank)*t.lat,this.bike.root.position.copy(n);const i=Math.atan2(-e.tangent.x,-e.tangent.z),r=Math.asin(Lt.clamp(e.slope,-.45,.45));this.bike.root.rotation.order="YXZ",this.bike.root.rotation.set(r,i,e.bank)}_loop(t){requestAnimationFrame(this._loop);const e=Math.min(.05,(t-this.lastFrame)/1e3);if(this.lastFrame=t,this.elapsedTime+=e,this.state==="paused"||this.adPaused){this.audio.update(this.activeBikeType,this.lastPhysState,!1),this.composer.render();return}let n=this.lastPhysState;if(this.state==="playing"){const r=this._readInput();let a=null;if(this.mount&&!this.mount.isRiding()){const h=this.mount.update(e,this.elapsedTime,r,this.bike,this.lastPhysState.sample);if(a=h.prompt,this.mount.isWalking()&&h.walkerPos){const d=h.walkerPos.clone().addScaledVector(this.lastPhysState.sample.tangent,-4.5).add(new L(0,2.3,0));this.camera.position.lerp(d,Math.min(1,e*6)),this.camera.lookAt(h.walkerPos.x,h.walkerPos.y+1.2,h.walkerPos.z)}}else{const d=this.activeBikeType!=="mtb"&&!this.audio.engineOn?{...r,forward:!1,boost:!1}:r,f=this.physics.s;n=this.physics.update(e,d,this.road,this.mood.rain||0),this.totalDistanceM+=Math.max(0,n.s-f),this.physics.s>=this.road.arcLength-260&&(this.physics.s=120,n=this.physics.update(.001,d,this.road,this.mood.rain||0),this.cameraRig.initialized=!1,this.hud.showToast("Looping ridge pass…")),this.lastPhysState=n,this._syncBikeTransform(n),this.physics.speed<.8&&(a="[F] Get Off Bike")}this.hud.setPrompt(a);const o=this.obstacles.update(e,this.elapsedTime,this.physics,new Set);o.hitObstacle&&(this.audio.playImpact(),this.hud.flashImpact(),this.hud.showToast(o.hitObstacle==="goat"?"Honk (H) for mountain goats!":`Hit: ${o.hitObstacle}`)),o.jump&&this.hud.showToast("Jump!"),this.traffic?.update(e,this.physics)&&(this.audio.playImpact(),this.hud.flashImpact(),this.hud.showToast("Clipped traffic — watch the lane!"));const c=this._locationConfig(),l=je.find(h=>h.id===this.activeBikeType)||je[0];this.hud.updateTelemetry({locationName:c.name,roadLabel:c.roadLabel,speedKmh:n.speedKmh,rpm:n.rpm,gear:n.gear,stamina:n.stamina,bikeName:l.name.toUpperCase(),bikeType:this.activeBikeType,boosting:n.boosting,engineOn:this.activeBikeType==="mtb"||this.audio.engineOn,weather:this.mood.label,timeId:this.activeTime,altitudeM:this.road.getAltitudeMeters(n.s),slope:n.sample.slope,roadCondition:this.road.getRoadCondition(n.s),distanceKm:this.totalDistanceM/1e3})}else this.traffic&&this.traffic.update(e*.45,{s:-999,lat:999,hitCooldown:1});this.bike.updateVisuals({...n,cameraMode:this.state==="playing"?this.cameraRig.mode:"chase",hideRider:!!(this.mount&&!this.mount.isRiding())},e,this.elapsedTime),this.mount&&this.mount.isWalking()||this.cameraRig.update(e,this.elapsedTime,this.bike,n,this.state),this.world.updateSunFollow(this.bike.root.position),this.world.update(e,this.elapsedTime),this.landmarks.update(e,this.elapsedTime),this.towns&&this.towns.update(this.elapsedTime),this.vfx.update(e,this.elapsedTime,this.bike,n,this.landmarks,this.camera.position);const i=this.cameraRig.getDistanceTo(this.bike.root.position);this.audio.update(this.activeBikeType,n,this.state==="playing",i),this.composer.render()}}const xg=document.getElementById("game-canvas"),Mg=document.getElementById("hud-root");new vg(xg,Mg);
