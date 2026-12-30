(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ga="174",Nl=0,_o=1,Fl=2,Oc=1,Bc=2,xn=3,Fn=0,Le=1,Pe=2,yn=0,Ei=1,ls=2,vo=3,xo=4,Ol=5,jn=100,Bl=101,kl=102,zl=103,Vl=104,Gl=200,Hl=201,Wl=202,Xl=203,Jr=204,Qr=205,ql=206,Yl=207,$l=208,Kl=209,jl=210,Zl=211,Jl=212,Ql=213,th=214,ta=0,ea=1,na=2,Pi=3,ia=4,sa=5,ra=6,aa=7,kc=0,eh=1,nh=2,Nn=0,ih=1,sh=2,rh=3,zc=4,ah=5,oh=6,ch=7,Vc=300,Li=301,Ii=302,oa=303,ca=304,hr=306,Di=1e3,Un=1001,la=1002,Xe=1003,lh=1004,gs=1005,cn=1006,mr=1007,Jn=1008,Tn=1009,Gc=1010,Hc=1011,hs=1012,Ha=1013,Qn=1014,ln=1015,Sn=1016,Wa=1017,Xa=1018,Ui=1020,Wc=35902,Xc=1021,qc=1022,rn=1023,Yc=1024,$c=1025,Ai=1026,Ni=1027,qa=1028,Ya=1029,Kc=1030,$a=1031,Ka=1033,$s=33776,Ks=33777,js=33778,Zs=33779,ha=35840,ua=35841,da=35842,fa=35843,pa=36196,ma=37492,ga=37496,_a=37808,va=37809,xa=37810,Ma=37811,ya=37812,Sa=37813,wa=37814,ba=37815,Ta=37816,Ea=37817,Aa=37818,Ca=37819,Ra=37820,Pa=37821,Js=36492,La=36494,Ia=36495,jc=36283,Da=36284,Ua=36285,Na=36286,hh=3200,uh=3201,Zc=0,dh=1,In="",be="srgb",Fi="srgb-linear",er="linear",le="srgb",ii=7680,Mo=519,fh=512,ph=513,mh=514,Jc=515,gh=516,_h=517,vh=518,xh=519,Fa=35044,yo="300 es",Mn=2e3,nr=2001;class Vi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let So=1234567;const is=Math.PI/180,Oi=180/Math.PI;function wn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[s&255]+Ae[s>>8&255]+Ae[s>>16&255]+Ae[s>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Xt(s,t,e){return Math.max(t,Math.min(e,s))}function ja(s,t){return(s%t+t)%t}function Mh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function yh(s,t,e){return s!==t?(e-s)/(t-s):0}function ss(s,t,e){return(1-e)*s+e*t}function Sh(s,t,e,n){return ss(s,t,1-Math.exp(-e*n))}function wh(s,t=1){return t-Math.abs(ja(s,t*2)-t)}function bh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Th(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Eh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Ah(s,t){return s+Math.random()*(t-s)}function Ch(s){return s*(.5-Math.random())}function Rh(s){s!==void 0&&(So=s);let t=So+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ph(s){return s*is}function Lh(s){return s*Oi}function Ih(s){return(s&s-1)===0&&s!==0}function Dh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Uh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Nh(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),p=a((t-n)/2),m=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*u,c*d,c*p,o*l);break;case"YZY":s.set(c*p,o*u,c*d,o*l);break;case"ZXZ":s.set(c*d,c*p,o*u,o*l);break;case"XZX":s.set(o*u,c*g,c*m,o*l);break;case"YXY":s.set(c*m,o*u,c*g,o*l);break;case"ZYZ":s.set(c*g,c*m,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Gt={DEG2RAD:is,RAD2DEG:Oi,generateUUID:wn,clamp:Xt,euclideanModulo:ja,mapLinear:Mh,inverseLerp:yh,lerp:ss,damp:Sh,pingpong:wh,smoothstep:bh,smootherstep:Th,randInt:Eh,randFloat:Ah,randFloatSpread:Ch,seededRandom:Rh,degToRad:Ph,radToDeg:Lh,isPowerOfTwo:Ih,ceilPowerOfTwo:Dh,floorPowerOfTwo:Uh,setQuaternionFromProperEuler:Nh,normalize:ce,denormalize:sn};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,i,r,a,o,c,l){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],p=n[2],m=n[5],g=n[8],_=i[0],h=i[3],f=i[6],v=i[1],S=i[4],x=i[7],b=i[2],E=i[5],C=i[8];return r[0]=a*_+o*v+c*b,r[3]=a*h+o*S+c*E,r[6]=a*f+o*x+c*C,r[1]=l*_+u*v+d*b,r[4]=l*h+u*S+d*E,r[7]=l*f+u*x+d*C,r[2]=p*_+m*v+g*b,r[5]=p*h+m*S+g*E,r[8]=p*f+m*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,p=o*c-u*r,m=l*r-a*c,g=e*d+n*p+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*l-u*n)*_,t[2]=(o*n-i*a)*_,t[3]=p*_,t[4]=(u*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(gr.makeScale(t,e)),this}rotate(t){return this.premultiply(gr.makeRotation(-t)),this}translate(t,e){return this.premultiply(gr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const gr=new Vt;function Qc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fh(){const s=ir("canvas");return s.style.display="block",s}const wo={};function Yn(s){s in wo||(wo[s]=!0,console.warn(s))}function Oh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Bh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function kh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const bo=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),To=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zh(){const s={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(i.r=bn(i.r),i.g=bn(i.g),i.b=bn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===In?er:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fi]:{primaries:t,whitePoint:n,transfer:er,toXYZ:bo,fromXYZ:To,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:n,transfer:le,toXYZ:bo,fromXYZ:To,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),s}const ee=zh();function bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ci(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let si;class Vh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{si===void 0&&(si=ir("canvas")),si.width=t.width,si.height=t.height;const n=si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=si}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bn(e[n]/255)*255):e[n]=bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gh=0;class Za{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(_r(i[a].image)):r.push(_r(i[a]))}else r=_r(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function _r(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hh=0;class Ie extends Vi{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=Un,i=Un,r=cn,a=Jn,o=rn,c=Tn,l=Ie.DEFAULT_ANISOTROPY,u=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=wn(),this.name="",this.source=new Za(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Di:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Di:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Vc;Ie.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,i=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],u=c[4],d=c[8],p=c[1],m=c[5],g=c[9],_=c[2],h=c[6],f=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-h)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+h)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,x=(m+1)/2,b=(f+1)/2,E=(u+p)/4,C=(d+_)/4,A=(g+h)/4;return S>x&&S>b?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=E/n,r=C/n):x>b?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=A/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=C/r,i=A/r),this.set(n,i,r,e),this}let v=Math.sqrt((h-g)*(h-g)+(d-_)*(d-_)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(h-g)/v,this.y=(d-_)/v,this.z=(p-u)/v,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wh extends Vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ie(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Za(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends Wh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class tl extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xh extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class us{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3];const p=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==p||l!==m||u!==g){let h=1-o;const f=c*p+l*m+u*g+d*_,v=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const b=Math.sqrt(S),E=Math.atan2(b,f*v);h=Math.sin(h*E)/b,o=Math.sin(o*E)/b}const x=o*v;if(c=c*h+p*x,l=l*h+m*x,u=u*h+g*x,d=d*h+_*x,h===1-o){const b=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=b,l*=b,u*=b,d*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+u*d+c*m-l*p,t[e+1]=c*g+u*p+l*d-o*m,t[e+2]=l*g+u*m+o*p-c*d,t[e+3]=u*g-o*d-c*p-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),d=o(r/2),p=c(n/2),m=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=p*u*d+l*m*g,this._y=l*m*d-p*u*g,this._z=l*u*g+p*m*d,this._w=l*u*d-p*m*g;break;case"YXZ":this._x=p*u*d+l*m*g,this._y=l*m*d-p*u*g,this._z=l*u*g-p*m*d,this._w=l*u*d+p*m*g;break;case"ZXY":this._x=p*u*d-l*m*g,this._y=l*m*d+p*u*g,this._z=l*u*g+p*m*d,this._w=l*u*d-p*m*g;break;case"ZYX":this._x=p*u*d-l*m*g,this._y=l*m*d+p*u*g,this._z=l*u*g-p*m*d,this._w=l*u*d+p*m*g;break;case"YZX":this._x=p*u*d+l*m*g,this._y=l*m*d+p*u*g,this._z=l*u*g-p*m*d,this._w=l*u*d-p*m*g;break;case"XZY":this._x=p*u*d-l*m*g,this._y=l*m*d-p*u*g,this._z=l*u*g+p*m*d,this._w=l*u*d+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],p=n+o+d;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-i)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(u-c)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(r+l)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-i)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),u=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=i+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vr.copy(this).projectOnVector(t),this.sub(vr)}reflect(t){return this.sub(vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vr=new L,Eo=new us;class ti{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qe):Qe.fromBufferAttribute(r,a),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)),_s.applyMatrix4(t.matrixWorld),this.union(_s)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),vs.subVectors(this.max,Wi),ri.subVectors(t.a,Wi),ai.subVectors(t.b,Wi),oi.subVectors(t.c,Wi),En.subVectors(ai,ri),An.subVectors(oi,ai),Vn.subVectors(ri,oi);let e=[0,-En.z,En.y,0,-An.z,An.y,0,-Vn.z,Vn.y,En.z,0,-En.x,An.z,0,-An.x,Vn.z,0,-Vn.x,-En.y,En.x,0,-An.y,An.x,0,-Vn.y,Vn.x,0];return!xr(e,ri,ai,oi,vs)||(e=[1,0,0,0,1,0,0,0,1],!xr(e,ri,ai,oi,vs))?!1:(xs.crossVectors(En,An),e=[xs.x,xs.y,xs.z],xr(e,ri,ai,oi,vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const pn=[new L,new L,new L,new L,new L,new L,new L,new L],Qe=new L,_s=new ti,ri=new L,ai=new L,oi=new L,En=new L,An=new L,Vn=new L,Wi=new L,vs=new L,xs=new L,Gn=new L;function xr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Gn.fromArray(s,r);const o=i.x*Math.abs(Gn.x)+i.y*Math.abs(Gn.y)+i.z*Math.abs(Gn.z),c=t.dot(Gn),l=e.dot(Gn),u=n.dot(Gn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const qh=new ti,Xi=new L,Mr=new L;class ei{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):qh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);const e=Xi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(Mr)),this.expandByPoint(Xi.copy(t.center).sub(Mr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mn=new L,yr=new L,Ms=new L,Cn=new L,Sr=new L,ys=new L,wr=new L;class Ja{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){yr.copy(t).add(e).multiplyScalar(.5),Ms.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(yr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ms),o=Cn.dot(this.direction),c=-Cn.dot(Ms),l=Cn.lengthSq(),u=Math.abs(1-a*a);let d,p,m,g;if(u>0)if(d=a*c-o,p=a*o-c,g=r*u,d>=0)if(p>=-g)if(p<=g){const _=1/u;d*=_,p*=_,m=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+p*(p+2*c)+l);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(yr).addScaledVector(Ms,p),m}intersectSphere(t,e){mn.subVectors(t.center,this.origin);const n=mn.dot(this.direction),i=mn.dot(mn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,i=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,i=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,n,i,r){Sr.subVectors(e,t),ys.subVectors(n,t),wr.crossVectors(Sr,ys);let a=this.direction.dot(wr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Cn.subVectors(this.origin,t);const c=o*this.direction.dot(ys.crossVectors(Cn,ys));if(c<0)return null;const l=o*this.direction.dot(Sr.cross(Cn));if(l<0||c+l>a)return null;const u=-o*Cn.dot(wr);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,i,r,a,o,c,l,u,d,p,m,g,_,h){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,u,d,p,m,g,_,h)}set(t,e,n,i,r,a,o,c,l,u,d,p,m,g,_,h){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=p,f[3]=m,f[7]=g,f[11]=_,f[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ci.setFromMatrixColumn(t,0).length(),r=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const p=a*u,m=a*d,g=o*u,_=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=m+g*l,e[5]=p-_*l,e[9]=-o*c,e[2]=_-p*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){const p=c*u,m=c*d,g=l*u,_=l*d;e[0]=p+_*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-g,e[6]=_+p*o,e[10]=a*c}else if(t.order==="ZXY"){const p=c*u,m=c*d,g=l*u,_=l*d;e[0]=p-_*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*u,e[9]=_-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const p=a*u,m=a*d,g=o*u,_=o*d;e[0]=c*u,e[4]=g*l-m,e[8]=p*l+_,e[1]=c*d,e[5]=_*l+p,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const p=a*c,m=a*l,g=o*c,_=o*l;e[0]=c*u,e[4]=_-p*d,e[8]=g*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*d+g,e[10]=p-_*d}else if(t.order==="XZY"){const p=a*c,m=a*l,g=o*c,_=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=p*d+_,e[5]=a*u,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*u,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yh,t,$h)}lookAt(t,e,n){const i=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Rn.crossVectors(n,Ge),Rn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Rn.crossVectors(n,Ge)),Rn.normalize(),Ss.crossVectors(Ge,Rn),i[0]=Rn.x,i[4]=Ss.x,i[8]=Ge.x,i[1]=Rn.y,i[5]=Ss.y,i[9]=Ge.y,i[2]=Rn.z,i[6]=Ss.z,i[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],p=n[9],m=n[13],g=n[2],_=n[6],h=n[10],f=n[14],v=n[3],S=n[7],x=n[11],b=n[15],E=i[0],C=i[4],A=i[8],M=i[12],y=i[1],R=i[5],U=i[9],B=i[13],k=i[2],G=i[6],q=i[10],j=i[14],W=i[3],et=i[7],nt=i[11],ct=i[15];return r[0]=a*E+o*y+c*k+l*W,r[4]=a*C+o*R+c*G+l*et,r[8]=a*A+o*U+c*q+l*nt,r[12]=a*M+o*B+c*j+l*ct,r[1]=u*E+d*y+p*k+m*W,r[5]=u*C+d*R+p*G+m*et,r[9]=u*A+d*U+p*q+m*nt,r[13]=u*M+d*B+p*j+m*ct,r[2]=g*E+_*y+h*k+f*W,r[6]=g*C+_*R+h*G+f*et,r[10]=g*A+_*U+h*q+f*nt,r[14]=g*M+_*B+h*j+f*ct,r[3]=v*E+S*y+x*k+b*W,r[7]=v*C+S*R+x*G+b*et,r[11]=v*A+S*U+x*q+b*nt,r[15]=v*M+S*B+x*j+b*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],p=t[10],m=t[14],g=t[3],_=t[7],h=t[11],f=t[15];return g*(+r*c*d-i*l*d-r*o*p+n*l*p+i*o*m-n*c*m)+_*(+e*c*m-e*l*p+r*a*p-i*a*m+i*l*u-r*c*u)+h*(+e*l*d-e*o*m-r*a*d+n*a*m+r*o*u-n*l*u)+f*(-i*o*u-e*c*d+e*o*p+i*a*d-n*a*p+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],p=t[10],m=t[11],g=t[12],_=t[13],h=t[14],f=t[15],v=d*h*l-_*p*l+_*c*m-o*h*m-d*c*f+o*p*f,S=g*p*l-u*h*l-g*c*m+a*h*m+u*c*f-a*p*f,x=u*_*l-g*d*l+g*o*m-a*_*m-u*o*f+a*d*f,b=g*d*c-u*_*c-g*o*p+a*_*p+u*o*h-a*d*h,E=e*v+n*S+i*x+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=v*C,t[1]=(_*p*r-d*h*r-_*i*m+n*h*m+d*i*f-n*p*f)*C,t[2]=(o*h*r-_*c*r+_*i*l-n*h*l-o*i*f+n*c*f)*C,t[3]=(d*c*r-o*p*r-d*i*l+n*p*l+o*i*m-n*c*m)*C,t[4]=S*C,t[5]=(u*h*r-g*p*r+g*i*m-e*h*m-u*i*f+e*p*f)*C,t[6]=(g*c*r-a*h*r-g*i*l+e*h*l+a*i*f-e*c*f)*C,t[7]=(a*p*r-u*c*r+u*i*l-e*p*l-a*i*m+e*c*m)*C,t[8]=x*C,t[9]=(g*d*r-u*_*r-g*n*m+e*_*m+u*n*f-e*d*f)*C,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*f+e*o*f)*C,t[11]=(u*o*r-a*d*r-u*n*l+e*d*l+a*n*m-e*o*m)*C,t[12]=b*C,t[13]=(u*_*i-g*d*i+g*n*p-e*_*p-u*n*h+e*d*h)*C,t[14]=(g*o*i-a*_*i-g*n*c+e*_*c+a*n*h-e*o*h)*C,t[15]=(a*d*i-u*o*i+u*n*c-e*d*c-a*n*p+e*o*p)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,p=r*l,m=r*u,g=r*d,_=a*u,h=a*d,f=o*d,v=c*l,S=c*u,x=c*d,b=n.x,E=n.y,C=n.z;return i[0]=(1-(_+f))*b,i[1]=(m+x)*b,i[2]=(g-S)*b,i[3]=0,i[4]=(m-x)*E,i[5]=(1-(p+f))*E,i[6]=(h+v)*E,i[7]=0,i[8]=(g+S)*C,i[9]=(h-v)*C,i[10]=(1-(p+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ci.set(i[0],i[1],i[2]).length();const a=ci.set(i[4],i[5],i[6]).length(),o=ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],tn.copy(this);const l=1/r,u=1/a,d=1/o;return tn.elements[0]*=l,tn.elements[1]*=l,tn.elements[2]*=l,tn.elements[4]*=u,tn.elements[5]*=u,tn.elements[6]*=u,tn.elements[8]*=d,tn.elements[9]*=d,tn.elements[10]*=d,e.setFromRotationMatrix(tn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Mn){const c=this.elements,l=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i);let m,g;if(o===Mn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===nr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Mn){const c=this.elements,l=1/(e-t),u=1/(n-i),d=1/(a-r),p=(e+t)*l,m=(n+i)*u;let g,_;if(o===Mn)g=(a+r)*d,_=-2*d;else if(o===nr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ci=new L,tn=new se,Yh=new L(0,0,0),$h=new L(1,1,1),Rn=new L,Ss=new L,Ge=new L,Ao=new se,Co=new us;class un{constructor(t=0,e=0,n=0,i=un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],d=i[2],p=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ao.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ao,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Co.setFromEuler(this),this.setFromQuaternion(Co,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class el{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kh=0;const Ro=new L,li=new us,gn=new se,ws=new L,qi=new L,jh=new L,Zh=new us,Po=new L(1,0,0),Lo=new L(0,1,0),Io=new L(0,0,1),Do={type:"added"},Jh={type:"removed"},hi={type:"childadded",child:null},br={type:"childremoved",child:null};class Qt extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const t=new L,e=new un,n=new us,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new Vt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.multiply(li),this}rotateOnWorldAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.premultiply(li),this}rotateX(t){return this.rotateOnAxis(Po,t)}rotateY(t){return this.rotateOnAxis(Lo,t)}rotateZ(t){return this.rotateOnAxis(Io,t)}translateOnAxis(t,e){return Ro.copy(t).applyQuaternion(this.quaternion),this.position.add(Ro.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Po,t)}translateY(t){return this.translateOnAxis(Lo,t)}translateZ(t){return this.translateOnAxis(Io,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ws.copy(t):ws.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(qi,ws,this.up):gn.lookAt(ws,qi,this.up),this.quaternion.setFromRotationMatrix(gn),i&&(gn.extractRotation(i.matrixWorld),li.setFromRotationMatrix(gn),this.quaternion.premultiply(li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Do),hi.child=t,this.dispatchEvent(hi),hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jh),br.child=t,this.dispatchEvent(br),br.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Do),hi.child=t,this.dispatchEvent(hi),hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,t,jh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,Zh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),p=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Qt.DEFAULT_UP=new L(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const en=new L,_n=new L,Tr=new L,vn=new L,ui=new L,di=new L,Uo=new L,Er=new L,Ar=new L,Cr=new L,Rr=new he,Pr=new he,Lr=new he;class je{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),en.subVectors(t,e),i.cross(en);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){en.subVectors(i,e),_n.subVectors(n,e),Tr.subVectors(t,e);const a=en.dot(en),o=en.dot(_n),c=en.dot(Tr),l=_n.dot(_n),u=_n.dot(Tr),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const p=1/d,m=(l*c-o*u)*p,g=(a*u-o*c)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vn.x),c.addScaledVector(a,vn.y),c.addScaledVector(o,vn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Rr.setScalar(0),Pr.setScalar(0),Lr.setScalar(0),Rr.fromBufferAttribute(t,e),Pr.fromBufferAttribute(t,n),Lr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Rr,r.x),a.addScaledVector(Pr,r.y),a.addScaledVector(Lr,r.z),a}static isFrontFacing(t,e,n,i){return en.subVectors(n,e),_n.subVectors(t,e),en.cross(_n).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),en.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return je.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ui.subVectors(i,n),di.subVectors(r,n),Er.subVectors(t,n);const c=ui.dot(Er),l=di.dot(Er);if(c<=0&&l<=0)return e.copy(n);Ar.subVectors(t,i);const u=ui.dot(Ar),d=di.dot(Ar);if(u>=0&&d<=u)return e.copy(i);const p=c*d-u*l;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(ui,a);Cr.subVectors(t,r);const m=ui.dot(Cr),g=di.dot(Cr);if(g>=0&&m<=g)return e.copy(r);const _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(di,o);const h=u*g-m*d;if(h<=0&&d-u>=0&&m-g>=0)return Uo.subVectors(r,i),o=(d-u)/(d-u+(m-g)),e.copy(i).addScaledVector(Uo,o);const f=1/(h+_+p);return a=_*f,o=p*f,e.copy(n).addScaledVector(ui,a).addScaledVector(di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const nl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Ir(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class At{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=ja(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ir(a,r,t+1/3),this.g=Ir(a,r,t),this.b=Ir(a,r,t-1/3)}return ee.toWorkingColorSpace(this,i),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=nl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}copyLinearToSRGB(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return ee.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Xt(Ce.r*255,0,255))*65536+Math.round(Xt(Ce.g*255,0,255))*256+Math.round(Xt(Ce.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ce.copy(this),e);const n=Ce.r,i=Ce.g,r=Ce.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=be){ee.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,i=Ce.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(bs);const n=ss(Pn.h,bs.h,e),i=ss(Pn.s,bs.s,e),r=ss(Pn.l,bs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new At;At.NAMES=nl;let Qh=0;class On extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=Ei,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jr,this.blendDst=Qr,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ii,this.stencilZFail=ii,this.stencilZPass=ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jr&&(n.blendSrc=this.blendSrc),this.blendDst!==Qr&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Te extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new L,Ts=new st;let tu=0;class Oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fa,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ts.fromBufferAttribute(this,e),Ts.applyMatrix3(t),this.setXY(e,Ts.x,Ts.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fa&&(t.usage=this.usage),t}}class il extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class sl extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let eu=0;const Ke=new se,Dr=new Qt,fi=new L,He=new ti,Yi=new ti,Se=new L;class fe extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qc(t)?sl:il)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return Dr.lookAt(t),Dr.updateMatrix(),this.applyMatrix4(Dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(Se.addVectors(He.min,Yi.min),He.expandByPoint(Se),Se.addVectors(He.max,Yi.max),He.expandByPoint(Se)):(He.expandByPoint(Yi.min),He.expandByPoint(Yi.max))}He.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Se.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Se));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Se.fromBufferAttribute(o,l),c&&(fi.fromBufferAttribute(t,l),Se.add(fi)),i=Math.max(i,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new L,c[A]=new L;const l=new L,u=new L,d=new L,p=new st,m=new st,g=new st,_=new L,h=new L;function f(A,M,y){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,y),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),u.sub(l),d.sub(l),m.sub(p),g.sub(p);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(R),h.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(R),o[A].add(_),o[M].add(_),o[y].add(_),c[A].add(h),c[M].add(h),c[y].add(h))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,M=v.length;A<M;++A){const y=v[A],R=y.start,U=y.count;for(let B=R,k=R+U;B<k;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const S=new L,x=new L,b=new L,E=new L;function C(A){b.fromBufferAttribute(i,A),E.copy(b);const M=o[A];S.copy(M),S.sub(b.multiplyScalar(b.dot(M))).normalize(),x.crossVectors(E,M);const R=x.dot(c[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,R)}for(let A=0,M=v.length;A<M;++A){const y=v[A],R=y.start,U=y.count;for(let B=R,k=R+U;B<k;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const i=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,d=new L;if(t)for(let p=0,m=t.count;p<m;p+=3){const g=t.getX(p+0),_=t.getX(p+1),h=t.getX(p+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,h),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,h),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let p=0,m=e.count;p<m;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,d=o.normalized,p=new l.constructor(c.length*u);let m=0,g=0;for(let _=0,h=c.length;_<h;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*u;for(let f=0;f<u;f++)p[g++]=l[m++]}return new Oe(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fe,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){const p=l[u],m=t(p,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,p=l.length;d<p;d++){const m=l[d];u.push(m.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],d=r[l];for(let p=0,m=d.length;p<m;p++)u.push(d[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const No=new se,Hn=new Ja,Es=new ei,Fo=new L,As=new L,Cs=new L,Rs=new L,Ur=new L,Ps=new L,Oo=new L,Ls=new L;class I extends Qt{constructor(t=new fe,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Ps.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],d=r[c];u!==0&&(Ur.fromBufferAttribute(d,t),a?Ps.addScaledVector(Ur,u):Ps.addScaledVector(Ur.sub(e),u))}e.add(Ps)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(r),Hn.copy(t.ray).recast(t.near),!(Es.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(Es,Fo)===null||Hn.origin.distanceToSquared(Fo)>(t.far-t.near)**2))&&(No.copy(r).invert(),Hn.copy(t.ray).applyMatrix4(No),!(n.boundingBox!==null&&Hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const h=p[g],f=a[h.materialIndex],v=Math.max(h.start,m.start),S=Math.min(o.count,Math.min(h.start+h.count,m.start+m.count));for(let x=v,b=S;x<b;x+=3){const E=o.getX(x),C=o.getX(x+1),A=o.getX(x+2);i=Is(this,f,t,n,l,u,d,E,C,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=h.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let h=g,f=_;h<f;h+=3){const v=o.getX(h),S=o.getX(h+1),x=o.getX(h+2);i=Is(this,a,t,n,l,u,d,v,S,x),i&&(i.faceIndex=Math.floor(h/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const h=p[g],f=a[h.materialIndex],v=Math.max(h.start,m.start),S=Math.min(c.count,Math.min(h.start+h.count,m.start+m.count));for(let x=v,b=S;x<b;x+=3){const E=x,C=x+1,A=x+2;i=Is(this,f,t,n,l,u,d,E,C,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=h.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let h=g,f=_;h<f;h+=3){const v=h,S=h+1,x=h+2;i=Is(this,a,t,n,l,u,d,v,S,x),i&&(i.faceIndex=Math.floor(h/3),e.push(i))}}}}function nu(s,t,e,n,i,r,a,o){let c;if(t.side===Le?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===Fn,o),c===null)return null;Ls.copy(o),Ls.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ls);return l<e.near||l>e.far?null:{distance:l,point:Ls.clone(),object:s}}function Is(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,As),s.getVertexPosition(c,Cs),s.getVertexPosition(l,Rs);const u=nu(s,t,e,n,As,Cs,Rs,Oo);if(u){const d=new L;je.getBarycoord(Oo,As,Cs,Rs,d),i&&(u.uv=je.getInterpolatedAttribute(i,o,c,l,d,new st)),r&&(u.uv1=je.getInterpolatedAttribute(r,o,c,l,d,new st)),a&&(u.normal=je.getInterpolatedAttribute(a,o,c,l,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new L,materialIndex:0};je.getNormal(As,Cs,Rs,p.normal),u.face=p,u.barycoord=d}return u}class ht extends fe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],d=[];let p=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(d,2));function g(_,h,f,v,S,x,b,E,C,A,M){const y=x/C,R=b/A,U=x/2,B=b/2,k=E/2,G=C+1,q=A+1;let j=0,W=0;const et=new L;for(let nt=0;nt<q;nt++){const ct=nt*R-B;for(let Ut=0;Ut<G;Ut++){const Yt=Ut*y-U;et[_]=Yt*v,et[h]=ct*S,et[f]=k,l.push(et.x,et.y,et.z),et[_]=0,et[h]=0,et[f]=E>0?1:-1,u.push(et.x,et.y,et.z),d.push(Ut/C),d.push(1-nt/A),j+=1}}for(let nt=0;nt<A;nt++)for(let ct=0;ct<C;ct++){const Ut=p+ct+G*nt,Yt=p+ct+G*(nt+1),K=p+(ct+1)+G*(nt+1),Y=p+(ct+1)+G*nt;c.push(Ut,Yt,Y),c.push(Yt,K,Y),W+=6}o.addGroup(m,W,M),m+=W,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ht(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Bi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ne(s){const t={};for(let e=0;e<s.length;e++){const n=Bi(s[e]);for(const i in n)t[i]=n[i]}return t}function iu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const sr={clone:Bi,merge:Ne};var su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bi(t.uniforms),this.uniformsGroups=iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class al extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ln=new L,Bo=new st,ko=new st;class ke extends al{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Oi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oi*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,Bo,ko),e.subVectors(ko,Bo)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(is*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pi=-90,mi=1;class au extends Qt{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ke(pi,mi,t,e);i.layers=this.layers,this.add(i);const r=new ke(pi,mi,t,e);r.layers=this.layers,this.add(r);const a=new ke(pi,mi,t,e);a.layers=this.layers,this.add(a);const o=new ke(pi,mi,t,e);o.layers=this.layers,this.add(o);const c=new ke(pi,mi,t,e);c.layers=this.layers,this.add(c);const l=new ke(pi,mi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(d,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ol extends Ie{constructor(t,e,n,i,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Li,super(t,e,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ou extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ol(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ht(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:yn});r.uniforms.tEquirect.value=e;const a=new I(i,r),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=cn),new au(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class Ct extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cu={type:"move"};class Nr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const h=e.getJointPose(_,n),f=this._getHandJoint(l,_);h!==null&&(f.matrix.fromArray(h.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=h.radius),f.visible=h!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=u.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&p>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cu)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Qa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new Qa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cl extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fa,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ue=new L;class rr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new rr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rs extends On{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let gi;const $i=new L,_i=new L,vi=new L,xi=new st,Ki=new st,ll=new se,Ds=new L,ji=new L,Us=new L,zo=new st,Fr=new st,Vo=new st;class hl extends Qt{constructor(t=new rs){if(super(),this.isSprite=!0,this.type="Sprite",gi===void 0){gi=new fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lu(e,5);gi.setIndex([0,1,2,0,2,3]),gi.setAttribute("position",new rr(n,3,0,!1)),gi.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=gi,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_i.setFromMatrixScale(this.matrixWorld),ll.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_i.multiplyScalar(-vi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Ns(Ds.set(-.5,-.5,0),vi,a,_i,i,r),Ns(ji.set(.5,-.5,0),vi,a,_i,i,r),Ns(Us.set(.5,.5,0),vi,a,_i,i,r),zo.set(0,0),Fr.set(1,0),Vo.set(1,1);let o=t.ray.intersectTriangle(Ds,ji,Us,!1,$i);if(o===null&&(Ns(ji.set(-.5,.5,0),vi,a,_i,i,r),Fr.set(0,1),o=t.ray.intersectTriangle(Ds,Us,ji,!1,$i),o===null))return;const c=t.ray.origin.distanceTo($i);c<t.near||c>t.far||e.push({distance:c,point:$i.clone(),uv:je.getInterpolation($i,Ds,ji,Us,zo,Fr,Vo,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ns(s,t,e,n,i,r){xi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ki.x=r*xi.x-i*xi.y,Ki.y=i*xi.x+r*xi.y):Ki.copy(xi),s.copy(t),s.x+=Ki.x,s.y+=Ki.y,s.applyMatrix4(ll)}class hu extends Ie{constructor(t=null,e=1,n=1,i,r,a,o,c,l=Xe,u=Xe,d,p){super(null,a,o,c,l,u,i,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Go extends Oe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Mi=new se,Ho=new se,Fs=[],Wo=new ti,uu=new se,Zi=new I,Ji=new ei;class Dn extends I{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Go(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,uu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mi),Wo.copy(t.boundingBox).applyMatrix4(Mi),this.boundingBox.union(Wo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mi),Ji.copy(t.boundingSphere).applyMatrix4(Mi),this.boundingSphere.union(Ji)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Zi.geometry=this.geometry,Zi.material=this.material,Zi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ji.copy(this.boundingSphere),Ji.applyMatrix4(n),t.ray.intersectsSphere(Ji)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Mi),Ho.multiplyMatrices(n,Mi),Zi.matrixWorld=Ho,Zi.raycast(t,Fs);for(let a=0,o=Fs.length;a<o;a++){const c=Fs[a];c.instanceId=r,c.object=this,e.push(c)}Fs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hu(new Float32Array(i*this.count),i,this.count,qa,ln));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Or=new L,du=new L,fu=new Vt;class $n{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Or.subVectors(n,e).cross(du.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Or),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||fu.getNormalMatrix(t),i=this.coplanarPoint(Or).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wn=new ei,Os=new L;class to{constructor(t=new $n,e=new $n,n=new $n,i=new $n,r=new $n,a=new $n){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],u=i[5],d=i[6],p=i[7],m=i[8],g=i[9],_=i[10],h=i[11],f=i[12],v=i[13],S=i[14],x=i[15];if(n[0].setComponents(c-r,p-l,h-m,x-f).normalize(),n[1].setComponents(c+r,p+l,h+m,x+f).normalize(),n[2].setComponents(c+a,p+u,h+g,x+v).normalize(),n[3].setComponents(c-a,p-u,h-g,x-v).normalize(),n[4].setComponents(c-o,p-d,h-_,x-S).normalize(),e===Mn)n[5].setComponents(c+o,p+d,h+_,x+S).normalize();else if(e===nr)n[5].setComponents(o,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(t){return Wn.center.set(0,0,0),Wn.radius=.7071067811865476,Wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Os.x=i.normal.x>0?t.max.x:t.min.x,Os.y=i.normal.y>0?t.max.y:t.min.y,Os.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Os)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ul extends On{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ar=new L,or=new L,Xo=new se,Qi=new Ja,Bs=new ei,Br=new L,qo=new L;class pu extends Qt{constructor(t=new fe,e=new ul){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ar.fromBufferAttribute(e,i-1),or.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ar.distanceTo(or);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(i),Bs.radius+=r,t.ray.intersectsSphere(Bs)===!1)return;Xo.copy(i).invert(),Qi.copy(t.ray).applyMatrix4(Xo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){const m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=m,h=g-1;_<h;_+=l){const f=u.getX(_),v=u.getX(_+1),S=ks(this,t,Qi,c,f,v,_);S&&e.push(S)}if(this.isLineLoop){const _=u.getX(g-1),h=u.getX(m),f=ks(this,t,Qi,c,_,h,g-1);f&&e.push(f)}}else{const m=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=m,h=g-1;_<h;_+=l){const f=ks(this,t,Qi,c,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){const _=ks(this,t,Qi,c,g-1,m,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ks(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(ar.fromBufferAttribute(o,i),or.fromBufferAttribute(o,r),e.distanceSqToSegment(ar,or,Br,qo)>n)return;Br.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Br);if(!(l<t.near||l>t.far))return{distance:l,point:qo.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Yo=new L,$o=new L;class mu extends pu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Yo.fromBufferAttribute(e,i),$o.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yo.distanceTo($o);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Oa extends On{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ko=new se,Ba=new Ja,zs=new ei,Vs=new L;class jo extends Qt{constructor(t=new fe,e=new Oa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(i),zs.radius+=r,t.ray.intersectsSphere(zs)===!1)return;Ko.copy(i).invert(),Ba.copy(t.ray).applyMatrix4(Ko);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const p=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=p,_=m;g<_;g++){const h=l.getX(g);Vs.fromBufferAttribute(d,h),Zo(Vs,h,c,i,t,e,this)}}else{const p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=p,_=m;g<_;g++)Vs.fromBufferAttribute(d,g),Zo(Vs,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Zo(s,t,e,n,i,r,a){const o=Ba.distanceSqToPoint(s);if(o<e){const c=new L;Ba.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ri extends Ie{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dl extends Ie{constructor(t,e,n,i,r,a,o,c,l,u=Ai){if(u!==Ai&&u!==Ni)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ai&&(n=Qn),n===void 0&&u===Ni&&(n=Ui),super(null,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Xe,this.minFilter=c!==void 0?c:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Za(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class dn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const u=n[i],p=n[i+1]-u,m=(a-u)/p;return(i+m)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new st:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,i=[],r=[],a=[],o=new L,c=new se;for(let m=0;m<=t;m++){const g=m/t;i[m]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Xt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,g))}a[m].crossVectors(i[m],r[m])}if(e===!0){let m=Math.acos(Xt(r[0].dot(r[t]),-1,1));m/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],m*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class eo extends dn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new st){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,m=l-this.aY;c=p*u-m*d+this.aX,l=p*d+m*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class gu extends eo{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function no(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let p=(a-r)/l-(o-r)/(l+u)+(o-a)/u,m=(o-a)/u-(c-a)/(u+d)+(c-o)/d;p*=u,m*=u,i(a,o,p,m)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Gs=new L,kr=new no,zr=new no,Vr=new no;class fl extends dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%r]:(Gs.subVectors(i[0],i[1]).add(i[0]),l=Gs);const d=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(Gs.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Gs),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(p),m),h=Math.pow(p.distanceToSquared(u),m);_<1e-4&&(_=1),g<1e-4&&(g=_),h<1e-4&&(h=_),kr.initNonuniformCatmullRom(l.x,d.x,p.x,u.x,g,_,h),zr.initNonuniformCatmullRom(l.y,d.y,p.y,u.y,g,_,h),Vr.initNonuniformCatmullRom(l.z,d.z,p.z,u.z,g,_,h)}else this.curveType==="catmullrom"&&(kr.initCatmullRom(l.x,d.x,p.x,u.x,this.tension),zr.initCatmullRom(l.y,d.y,p.y,u.y,this.tension),Vr.initCatmullRom(l.z,d.z,p.z,u.z,this.tension));return n.set(kr.calc(c),zr.calc(c),Vr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Jo(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function _u(s,t){const e=1-s;return e*e*t}function vu(s,t){return 2*(1-s)*s*t}function xu(s,t){return s*s*t}function as(s,t,e,n){return _u(s,t)+vu(s,e)+xu(s,n)}function Mu(s,t){const e=1-s;return e*e*e*t}function yu(s,t){const e=1-s;return 3*e*e*s*t}function Su(s,t){return 3*(1-s)*s*s*t}function wu(s,t){return s*s*s*t}function os(s,t,e,n,i){return Mu(s,t)+yu(s,e)+Su(s,n)+wu(s,i)}class pl extends dn{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(os(t,i.x,r.x,a.x,o.x),os(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bu extends dn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(os(t,i.x,r.x,a.x,o.x),os(t,i.y,r.y,a.y,o.y),os(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ml extends dn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tu extends dn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gl extends dn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(as(t,i.x,r.x,a.x),as(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eu extends dn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(as(t,i.x,r.x,a.x),as(t,i.y,r.y,a.y),as(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _l extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Jo(o,c.x,l.x,u.x,d.x),Jo(o,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new st().fromArray(i))}return this}}var Qo=Object.freeze({__proto__:null,ArcCurve:gu,CatmullRomCurve3:fl,CubicBezierCurve:pl,CubicBezierCurve3:bu,EllipseCurve:eo,LineCurve:ml,LineCurve3:Tu,QuadraticBezierCurve:gl,QuadraticBezierCurve3:Eu,SplineCurve:_l});class Au extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Qo[i.type]().fromJSON(i))}return this}}class Cu extends Au{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ml(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new gl(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new pl(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new _l(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const l=new eo(t,e,n,i,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ur extends fe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Xt(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/e,d=new L,p=new st,m=new L,g=new L,_=new L;let h=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:h=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,m.x=f*1,m.y=-h,m.z=f*0,_.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:h=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,m.x=f*1,m.y=-h,m.z=f*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),c.push(m.x,m.y,m.z),_.copy(g)}for(let v=0;v<=e;v++){const S=n+v*u*i,x=Math.sin(S),b=Math.cos(S);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*x,d.y=t[E].y,d.z=t[E].x*b,a.push(d.x,d.y,d.z),p.x=v/e,p.y=E/(t.length-1),o.push(p.x,p.y);const C=c[3*E+0]*x,A=c[3*E+1],M=c[3*E+0]*b;l.push(C,A,M)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){const x=S+v*t.length,b=x,E=x+t.length,C=x+t.length+1,A=x+1;r.push(b,E,A),r.push(C,A,E)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ur(t.points,t.segments,t.phiStart,t.phiLength)}}class We extends ur{constructor(t=1,e=1,n=4,i=8){const r=new Cu;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new We(t.radius,t.length,t.capSegments,t.radialSegments)}}class hn extends fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new L,u=new st;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const m=n+d/e*i;l.x=t*Math.cos(m),l.y=t*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[p]/t+1)/2,u.y=(a[p+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class yt extends fe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],d=[],p=[],m=[];let g=0;const _=[],h=n/2;let f=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(m,2));function v(){const x=new L,b=new L;let E=0;const C=(e-t)/n;for(let A=0;A<=r;A++){const M=[],y=A/r,R=y*(e-t)+t;for(let U=0;U<=i;U++){const B=U/i,k=B*c+o,G=Math.sin(k),q=Math.cos(k);b.x=R*G,b.y=-y*n+h,b.z=R*q,d.push(b.x,b.y,b.z),x.set(G,C,q).normalize(),p.push(x.x,x.y,x.z),m.push(B,1-y),M.push(g++)}_.push(M)}for(let A=0;A<i;A++)for(let M=0;M<r;M++){const y=_[M][A],R=_[M+1][A],U=_[M+1][A+1],B=_[M][A+1];(t>0||M!==0)&&(u.push(y,R,B),E+=3),(e>0||M!==r-1)&&(u.push(R,U,B),E+=3)}l.addGroup(f,E,0),f+=E}function S(x){const b=g,E=new st,C=new L;let A=0;const M=x===!0?t:e,y=x===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,h*y,0),p.push(0,y,0),m.push(.5,.5),g++;const R=g;for(let U=0;U<=i;U++){const k=U/i*c+o,G=Math.cos(k),q=Math.sin(k);C.x=M*q,C.y=h*y,C.z=M*G,d.push(C.x,C.y,C.z),p.push(0,y,0),E.x=G*.5+.5,E.y=q*.5*y+.5,m.push(E.x,E.y),g++}for(let U=0;U<i;U++){const B=b+U,k=R+U;x===!0?u.push(k,k+1,B):u.push(k+1,k,B),A+=3}l.addGroup(f,A,x===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ze extends yt{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ze(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class io extends fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),u(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new L,x=new L,b=new L;for(let E=0;E<e.length;E+=3)m(e[E+0],S),m(e[E+1],x),m(e[E+2],b),c(S,x,b,v)}function c(v,S,x,b){const E=b+1,C=[];for(let A=0;A<=E;A++){C[A]=[];const M=v.clone().lerp(x,A/E),y=S.clone().lerp(x,A/E),R=E-A;for(let U=0;U<=R;U++)U===0&&A===E?C[A][U]=M:C[A][U]=M.clone().lerp(y,U/R)}for(let A=0;A<E;A++)for(let M=0;M<2*(E-A)-1;M++){const y=Math.floor(M/2);M%2===0?(p(C[A][y+1]),p(C[A+1][y]),p(C[A][y])):(p(C[A][y+1]),p(C[A+1][y+1]),p(C[A+1][y]))}}function l(v){const S=new L;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(v),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function u(){const v=new L;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];const x=h(v)/2/Math.PI+.5,b=f(v)/Math.PI+.5;a.push(x,1-b)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){const S=a[v+0],x=a[v+2],b=a[v+4],E=Math.max(S,x,b),C=Math.min(S,x,b);E>.9&&C<.1&&(S<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function m(v,S){const x=v*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){const v=new L,S=new L,x=new L,b=new L,E=new st,C=new st,A=new st;for(let M=0,y=0;M<r.length;M+=9,y+=6){v.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),E.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),A.set(a[y+4],a[y+5]),b.copy(v).add(S).add(x).divideScalar(3);const R=h(b);_(E,y+0,v,R),_(C,y+2,S,R),_(A,y+4,x,R)}}function _(v,S,x,b){b<0&&v.x===1&&(a[S]=v.x-1),x.x===0&&x.z===0&&(a[S]=b/2/Math.PI+.5)}function h(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new io(t.vertices,t.indices,t.radius,t.details)}}class so extends io{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new so(t.radius,t.detail)}}class Bn extends fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,d=t/o,p=e/c,m=[],g=[],_=[],h=[];for(let f=0;f<u;f++){const v=f*p-a;for(let S=0;S<l;S++){const x=S*d-r;g.push(x,-v,0),_.push(0,0,1),h.push(S/o),h.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){const S=v+l*f,x=v+l*(f+1),b=v+1+l*(f+1),E=v+1+l*f;m.push(S,x,E),m.push(x,b,E)}this.setIndex(m),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.width,t.height,t.widthSegments,t.heightSegments)}}class pe extends fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],d=new L,p=new L,m=[],g=[],_=[],h=[];for(let f=0;f<=n;f++){const v=[],S=f/n;let x=0;f===0&&a===0?x=.5/e:f===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const E=b/e;d.x=-t*Math.cos(i+E*r)*Math.sin(a+S*o),d.y=t*Math.cos(a+S*o),d.z=t*Math.sin(i+E*r)*Math.sin(a+S*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),h.push(E+x,1-S),v.push(l++)}u.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){const S=u[f][v+1],x=u[f][v],b=u[f+1][v],E=u[f+1][v+1];(f!==0||a>0)&&m.push(S,x,E),(f!==n-1||c<Math.PI)&&m.push(x,b,E)}this.setIndex(m),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qe extends fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],u=new L,d=new L,p=new L;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){const _=g/i*r,h=m/n*Math.PI*2;d.x=(t+e*Math.cos(h))*Math.cos(_),d.y=(t+e*Math.cos(h))*Math.sin(_),d.z=e*Math.sin(h),o.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){const _=(i+1)*m+g-1,h=(i+1)*(m-1)+g-1,f=(i+1)*(m-1)+g,v=(i+1)*m+g;a.push(_,h,v),a.push(h,f,v)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class X extends On{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ki extends X{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ru extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pu extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ds extends Qt{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Lu extends ds{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Gr=new se,tc=new L,ec=new L;class ro{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(tc),ec.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ec),e.updateMatrixWorld(),Gr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Iu extends ro{constructor(){super(new ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Oi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class vl extends ds{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Iu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const nc=new se,ts=new L,Hr=new L;class Du extends ro{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ts.setFromMatrixPosition(t.matrixWorld),n.position.copy(ts),Hr.copy(n.position),Hr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Hr),n.updateMatrixWorld(),i.makeTranslation(-ts.x,-ts.y,-ts.z),nc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc)}}class cr extends ds{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Du}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ao extends al{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Uu extends ro{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ic extends ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Uu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Nu extends ds{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Fu extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Ou{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=sc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=sc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function sc(){return performance.now()}function rc(s,t,e,n){const i=Bu(n);switch(e){case Xc:return s*t;case Yc:return s*t;case $c:return s*t*2;case qa:return s*t/i.components*i.byteLength;case Ya:return s*t/i.components*i.byteLength;case Kc:return s*t*2/i.components*i.byteLength;case $a:return s*t*2/i.components*i.byteLength;case qc:return s*t*3/i.components*i.byteLength;case rn:return s*t*4/i.components*i.byteLength;case Ka:return s*t*4/i.components*i.byteLength;case $s:case Ks:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case js:case Zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ua:case fa:return Math.max(s,16)*Math.max(t,8)/4;case ha:case da:return Math.max(s,8)*Math.max(t,8)/2;case pa:case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Js:case La:case Ia:return Math.ceil(s/4)*Math.ceil(t/4)*16;case jc:case Da:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ua:case Na:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bu(s){switch(s){case Tn:case Gc:return{byteLength:1,components:1};case hs:case Hc:case Sn:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case Qn:case Ha:case ln:return{byteLength:4,components:1};case Wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xl(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ku(s){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,d=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const u=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,u);else{d.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<d.length;m++){const g=d[p],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let m=0,g=d.length;m<g;m++){const _=d[m];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vu=`#ifdef USE_ALPHAHASH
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
#endif`,Gu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qu=`#ifdef USE_AOMAP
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
#endif`,Yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$u=`#ifdef USE_BATCHING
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
#endif`,Ku=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ju=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ju=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qu=`#ifdef USE_IRIDESCENCE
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
#endif`,td=`#ifdef USE_BUMPMAP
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ld=`#define PI 3.141592653589793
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
} // validated`,hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ud=`vec3 transformedNormal = objectNormal;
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
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",_d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vd=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ad=`#ifdef USE_GRADIENTMAP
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
}`,Cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ld=`uniform bool receiveShadow;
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
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Od=`PhysicalMaterial material;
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
#endif`,Bd=`struct PhysicalMaterial {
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
}`,kd=`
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
#endif`,zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kd=`#if defined( USE_POINTS_UV )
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
#endif`,jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ef=`#ifdef USE_MORPHTARGETS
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
#endif`,nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,af=`#ifndef FLAT_SHADED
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
#endif`,cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lf=`#ifdef USE_NORMALMAP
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
#endif`,hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uf=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pf=`#ifdef OPAQUE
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tf=`float getShadowMask() {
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
}`,Ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Af=`#ifdef USE_SKINNING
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
#endif`,Cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rf=`#ifdef USE_SKINNING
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
#endif`,If=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Df=`#ifndef saturate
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Nf=`#ifdef USE_TRANSMISSION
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vf=`uniform sampler2D t2D;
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
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qf=`#include <common>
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
}`,Yf=`#if DEPTH_PACKING == 3200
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
}`,$f=`#define DISTANCE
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
}`,jf=`varying vec3 vWorldDirection;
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
}`,Jf=`uniform float scale;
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
}`,tp=`#include <common>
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
}`,ep=`uniform vec3 diffuse;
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
}`,np=`#define LAMBERT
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
}`,ip=`#define LAMBERT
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
}`,sp=`#define MATCAP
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
}`,rp=`#define MATCAP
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
}`,ap=`#define NORMAL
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
}`,op=`#define NORMAL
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
}`,cp=`#define PHONG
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
}`,lp=`#define PHONG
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
}`,hp=`#define STANDARD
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
}`,up=`#define STANDARD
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
}`,dp=`#define TOON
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
}`,fp=`#define TOON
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
}`,pp=`uniform float size;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,_p=`uniform vec3 color;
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
}`,vp=`uniform float rotation;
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
}`,xp=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:zu,alphahash_pars_fragment:Vu,alphamap_fragment:Gu,alphamap_pars_fragment:Hu,alphatest_fragment:Wu,alphatest_pars_fragment:Xu,aomap_fragment:qu,aomap_pars_fragment:Yu,batching_pars_vertex:$u,batching_vertex:Ku,begin_vertex:ju,beginnormal_vertex:Zu,bsdfs:Ju,iridescence_fragment:Qu,bumpmap_pars_fragment:td,clipping_planes_fragment:ed,clipping_planes_pars_fragment:nd,clipping_planes_pars_vertex:id,clipping_planes_vertex:sd,color_fragment:rd,color_pars_fragment:ad,color_pars_vertex:od,color_vertex:cd,common:ld,cube_uv_reflection_fragment:hd,defaultnormal_vertex:ud,displacementmap_pars_vertex:dd,displacementmap_vertex:fd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:_d,envmap_fragment:vd,envmap_common_pars_fragment:xd,envmap_pars_fragment:Md,envmap_pars_vertex:yd,envmap_physical_pars_fragment:Id,envmap_vertex:Sd,fog_vertex:wd,fog_pars_vertex:bd,fog_fragment:Td,fog_pars_fragment:Ed,gradientmap_pars_fragment:Ad,lightmap_pars_fragment:Cd,lights_lambert_fragment:Rd,lights_lambert_pars_fragment:Pd,lights_pars_begin:Ld,lights_toon_fragment:Dd,lights_toon_pars_fragment:Ud,lights_phong_fragment:Nd,lights_phong_pars_fragment:Fd,lights_physical_fragment:Od,lights_physical_pars_fragment:Bd,lights_fragment_begin:kd,lights_fragment_maps:zd,lights_fragment_end:Vd,logdepthbuf_fragment:Gd,logdepthbuf_pars_fragment:Hd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:Xd,map_fragment:qd,map_pars_fragment:Yd,map_particle_fragment:$d,map_particle_pars_fragment:Kd,metalnessmap_fragment:jd,metalnessmap_pars_fragment:Zd,morphinstance_vertex:Jd,morphcolor_vertex:Qd,morphnormal_vertex:tf,morphtarget_pars_vertex:ef,morphtarget_vertex:nf,normal_fragment_begin:sf,normal_fragment_maps:rf,normal_pars_fragment:af,normal_pars_vertex:of,normal_vertex:cf,normalmap_pars_fragment:lf,clearcoat_normal_fragment_begin:hf,clearcoat_normal_fragment_maps:uf,clearcoat_pars_fragment:df,iridescence_pars_fragment:ff,opaque_fragment:pf,packing:mf,premultiplied_alpha_fragment:gf,project_vertex:_f,dithering_fragment:vf,dithering_pars_fragment:xf,roughnessmap_fragment:Mf,roughnessmap_pars_fragment:yf,shadowmap_pars_fragment:Sf,shadowmap_pars_vertex:wf,shadowmap_vertex:bf,shadowmask_pars_fragment:Tf,skinbase_vertex:Ef,skinning_pars_vertex:Af,skinning_vertex:Cf,skinnormal_vertex:Rf,specularmap_fragment:Pf,specularmap_pars_fragment:Lf,tonemapping_fragment:If,tonemapping_pars_fragment:Df,transmission_fragment:Uf,transmission_pars_fragment:Nf,uv_pars_fragment:Ff,uv_pars_vertex:Of,uv_vertex:Bf,worldpos_vertex:kf,background_vert:zf,background_frag:Vf,backgroundCube_vert:Gf,backgroundCube_frag:Hf,cube_vert:Wf,cube_frag:Xf,depth_vert:qf,depth_frag:Yf,distanceRGBA_vert:$f,distanceRGBA_frag:Kf,equirect_vert:jf,equirect_frag:Zf,linedashed_vert:Jf,linedashed_frag:Qf,meshbasic_vert:tp,meshbasic_frag:ep,meshlambert_vert:np,meshlambert_frag:ip,meshmatcap_vert:sp,meshmatcap_frag:rp,meshnormal_vert:ap,meshnormal_frag:op,meshphong_vert:cp,meshphong_frag:lp,meshphysical_vert:hp,meshphysical_frag:up,meshtoon_vert:dp,meshtoon_frag:fp,points_vert:pp,points_frag:mp,shadow_vert:gp,shadow_frag:_p,sprite_vert:vp,sprite_frag:xp},ut={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},on={basic:{uniforms:Ne([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ne([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new At(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ne([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ne([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ne([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new At(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ne([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ne([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ne([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ne([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ne([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ne([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ne([ut.common,ut.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ne([ut.lights,ut.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};on.physical={uniforms:Ne([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Hs={r:0,b:0,g:0},Xn=new un,Mp=new se;function yp(s,t,e,n,i,r,a){const o=new At(0);let c=r===!0?0:1,l,u,d=null,p=0,m=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function _(S){let x=!1;const b=g(S);b===null?f(o,c):b&&b.isColor&&(f(b,1),x=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function h(S,x){const b=g(x);b&&(b.isCubeTexture||b.mapping===hr)?(u===void 0&&(u=new I(new ht(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Bi(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Xn.copy(x.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Mp.makeRotationFromEuler(Xn)),u.material.toneMapped=ee.getTransfer(b.colorSpace)!==le,(d!==b||p!==b.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,d=b,p=b.version,m=s.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new I(new Bn(2,2),new Fe({name:"BackgroundMaterial",uniforms:Bi(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ee.getTransfer(b.colorSpace)!==le,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||p!==b.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,d=b,p=b.version,m=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,x){S.getRGB(Hs,rl(s)),n.buffers.color.setClear(Hs.r,Hs.g,Hs.b,x,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),c=x,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,f(o,c)},render:_,addToRenderList:h,dispose:v}}function Sp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let r=i,a=!1;function o(y,R,U,B,k){let G=!1;const q=d(B,U,R);r!==q&&(r=q,l(r.object)),G=m(y,B,U,k),G&&g(y,B,U,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,x(y,R,U,B),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function d(y,R,U){const B=U.wireframe===!0;let k=n[y.id];k===void 0&&(k={},n[y.id]=k);let G=k[R.id];G===void 0&&(G={},k[R.id]=G);let q=G[B];return q===void 0&&(q=p(c()),G[B]=q),q}function p(y){const R=[],U=[],B=[];for(let k=0;k<e;k++)R[k]=0,U[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:B,object:y,attributes:{},index:null}}function m(y,R,U,B){const k=r.attributes,G=R.attributes;let q=0;const j=U.getAttributes();for(const W in j)if(j[W].location>=0){const nt=k[W];let ct=G[W];if(ct===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),nt===void 0||nt.attribute!==ct||ct&&nt.data!==ct.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function g(y,R,U,B){const k={},G=R.attributes;let q=0;const j=U.getAttributes();for(const W in j)if(j[W].location>=0){let nt=G[W];nt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const ct={};ct.attribute=nt,nt&&nt.data&&(ct.data=nt.data),k[W]=ct,q++}r.attributes=k,r.attributesNum=q,r.index=B}function _(){const y=r.newAttributes;for(let R=0,U=y.length;R<U;R++)y[R]=0}function h(y){f(y,0)}function f(y,R){const U=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;U[y]=1,B[y]===0&&(s.enableVertexAttribArray(y),B[y]=1),k[y]!==R&&(s.vertexAttribDivisor(y,R),k[y]=R)}function v(){const y=r.newAttributes,R=r.enabledAttributes;for(let U=0,B=R.length;U<B;U++)R[U]!==y[U]&&(s.disableVertexAttribArray(U),R[U]=0)}function S(y,R,U,B,k,G,q){q===!0?s.vertexAttribIPointer(y,R,U,k,G):s.vertexAttribPointer(y,R,U,B,k,G)}function x(y,R,U,B){_();const k=B.attributes,G=U.getAttributes(),q=R.defaultAttributeValues;for(const j in G){const W=G[j];if(W.location>=0){let et=k[j];if(et===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){const nt=et.normalized,ct=et.itemSize,Ut=t.get(et);if(Ut===void 0)continue;const Yt=Ut.buffer,K=Ut.type,Y=Ut.bytesPerElement,ot=K===s.INT||K===s.UNSIGNED_INT||et.gpuType===Ha;if(et.isInterleavedBufferAttribute){const rt=et.data,Tt=rt.stride,qt=et.offset;if(rt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<W.locationSize;Pt++)f(W.location+Pt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)h(W.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let Pt=0;Pt<W.locationSize;Pt++)S(W.location+Pt,ct/W.locationSize,K,nt,Tt*Y,(qt+ct/W.locationSize*Pt)*Y,ot)}else{if(et.isInstancedBufferAttribute){for(let rt=0;rt<W.locationSize;rt++)f(W.location+rt,et.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let rt=0;rt<W.locationSize;rt++)h(W.location+rt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let rt=0;rt<W.locationSize;rt++)S(W.location+rt,ct/W.locationSize,K,nt,ct*Y,ct/W.locationSize*rt*Y,ot)}}else if(q!==void 0){const nt=q[j];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(W.location,nt);break;case 3:s.vertexAttrib3fv(W.location,nt);break;case 4:s.vertexAttrib4fv(W.location,nt);break;default:s.vertexAttrib1fv(W.location,nt)}}}}v()}function b(){A();for(const y in n){const R=n[y];for(const U in R){const B=R[U];for(const k in B)u(B[k].object),delete B[k];delete R[U]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const U in R){const B=R[U];for(const k in B)u(B[k].object),delete B[k];delete R[U]}delete n[y.id]}function C(y){for(const R in n){const U=n[R];if(U[y.id]===void 0)continue;const B=U[y.id];for(const k in B)u(B[k].object),delete B[k];delete U[y.id]}}function A(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:h,disableUnusedAttributes:v}}function wp(s,t,e){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,d){d!==0&&(s.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];e.update(m,n,1)}function c(l,u,d,p){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],u[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*p[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function bp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==rn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const A=C===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Tn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ln&&!A)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),h=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:h,maxAttributes:f,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:b,maxSamples:E}}function Tp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new $n,o=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const m=d.length!==0||p||n!==0||i;return i=p,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,m){const g=d.clippingPlanes,_=d.clipIntersection,h=d.clipShadows,f=s.get(d);if(!i||g===null||g.length===0||r&&!h)r?u(null):l();else{const v=r?0:n,S=v*4;let x=f.clippingState||null;c.value=x,x=u(g,p,S,m);for(let b=0;b!==S;++b)x[b]=e[b];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,p,m,g){const _=d!==null?d.length:0;let h=null;if(_!==0){if(h=c.value,g!==!0||h===null){const f=m+_*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(h===null||h.length<f)&&(h=new Float32Array(f));for(let S=0,x=m;S!==_;++S,x+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(h,x),h[x+3]=a.constant}c.value=h,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,h}}function Ep(s){let t=new WeakMap;function e(a,o){return o===oa?a.mapping=Li:o===ca&&(a.mapping=Ii),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===oa||o===ca)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new ou(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ti=4,ac=[.125,.215,.35,.446,.526,.582],Zn=20,Wr=new ao,oc=new At;let Xr=null,qr=0,Yr=0,$r=!1;const Kn=(1+Math.sqrt(5))/2,yi=1/Kn,cc=[new L(-Kn,yi,0),new L(Kn,yi,0),new L(-yi,0,Kn),new L(yi,0,Kn),new L(0,Kn,-yi),new L(0,Kn,yi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Ap=new L;class ka{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=Ap}=r;Xr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),$r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xr,qr,Yr),this._renderer.xr.enabled=$r,t.scissorTest=!1,Ws(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Li||t.mapping===Ii?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),$r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Sn,format:rn,colorSpace:Fi,depthBuffer:!1},i=lc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cp(r)),this._blurMaterial=Rp(r,t,e)}return i}_compileMaterial(t){const e=new I(this._lodPlanes[0],t);this._renderer.compile(e,Wr)}_sceneToCubeUV(t,e,n,i,r){const c=new ke(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,m=d.toneMapping;d.getClearColor(oc),d.toneMapping=Nn,d.autoClear=!1;const g=new Te({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),_=new I(new ht,g);let h=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,h=!0):(g.color.copy(oc),h=!0);for(let v=0;v<6;v++){const S=v%3;S===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):S===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));const x=this._cubeSize;Ws(i,S*x,v>2?x:0,x,x),d.setRenderTarget(i),h&&d.render(_,c),d.render(t,c)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=m,d.autoClear=p,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Li||t.mapping===Ii;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new I(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Ws(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Wr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=cc[(i-r-1)%cc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new I(this._lodPlanes[i],l),p=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Zn-1),_=r/g,h=isFinite(r)?1+Math.floor(u*_):Zn;h>Zn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Zn}`);const f=[];let v=0;for(let C=0;C<Zn;++C){const A=C/_,M=Math.exp(-A*A/2);f.push(M),C===0?v+=M:C<h&&(v+=2*M)}for(let C=0;C<f.length;C++)f[C]=f[C]/v;p.envMap.value=t.texture,p.samples.value=h,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-n;const x=this._sizeLods[i],b=3*x*(i>S-Ti?i-S+Ti:0),E=4*(this._cubeSize-x);Ws(e,b,E,3*x,2*x),c.setRenderTarget(e),c.render(d,Wr)}}function Cp(s){const t=[],e=[],n=[];let i=s;const r=s-Ti+1+ac.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Ti?c=ac[a-s+Ti-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,d=1+l,p=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,_=3,h=2,f=1,v=new Float32Array(_*g*m),S=new Float32Array(h*g*m),x=new Float32Array(f*g*m);for(let E=0;E<m;E++){const C=E%3*2/3-1,A=E>2?0:-1,M=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];v.set(M,_*g*E),S.set(p,h*g*E);const y=[E,E,E,E,E,E];x.set(y,f*g*E)}const b=new fe;b.setAttribute("position",new Oe(v,_)),b.setAttribute("uv",new Oe(S,h)),b.setAttribute("faceIndex",new Oe(x,f)),t.push(b),i>Ti&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lc(s,t,e){const n=new an(s,t,e);return n.texture.mapping=hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ws(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Rp(s,t,e){const n=new Float32Array(Zn),i=new L(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:Zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:oo(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function hc(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oo(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function uc(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oo(),fragmentShader:`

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
	`}function Pp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===oa||c===ca,u=c===Li||c===Ii;if(l||u){let d=t.get(o);const p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new ka(s)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return l&&m&&m.height>0||u&&m&&i(m)?(e===null&&(e=new ka(s)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Lp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Yn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ip(s,t,e,n){const i={},r=new WeakMap;function a(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id];const m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,e.memory.geometries++),p}function c(d){const p=d.attributes;for(const m in p)t.update(p[m],s.ARRAY_BUFFER)}function l(d){const p=[],m=d.index,g=d.attributes.position;let _=0;if(m!==null){const v=m.array;_=m.version;for(let S=0,x=v.length;S<x;S+=3){const b=v[S+0],E=v[S+1],C=v[S+2];p.push(b,E,E,C,C,b)}}else if(g!==void 0){const v=g.array;_=g.version;for(let S=0,x=v.length/3-1;S<x;S+=3){const b=S+0,E=S+1,C=S+2;p.push(b,E,E,C,C,b)}}else return;const h=new(Qc(p)?sl:il)(p,1);h.version=_;const f=r.get(d);f&&t.remove(f),r.set(d,h)}function u(d){const p=r.get(d);if(p){const m=d.index;m!==null&&p.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function Dp(s,t,e){let n;function i(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,m){s.drawElements(n,m,r,p*a),e.update(m,n,1)}function l(p,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,p*a,g),e.update(m,n,g))}function u(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,g);let h=0;for(let f=0;f<g;f++)h+=m[f];e.update(h,n,1)}function d(p,m,g,_){if(g===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let f=0;f<p.length;f++)l(p[f]/a,m[f],_[f]);else{h.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=m[v]*_[v];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Up(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Np(s,t,e){const n=new WeakMap,i=new he;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let p=n.get(o);if(p===void 0||p.count!==d){let y=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var m=y;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,h=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),h===!0&&(x=3);let b=o.attributes.position.count*x,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const C=new Float32Array(b*E*4*d),A=new tl(C,b,E,d);A.type=ln,A.needsUpdate=!0;const M=x*4;for(let R=0;R<d;R++){const U=f[R],B=v[R],k=S[R],G=b*E*4*R;for(let q=0;q<U.count;q++){const j=q*M;g===!0&&(i.fromBufferAttribute(U,q),C[G+j+0]=i.x,C[G+j+1]=i.y,C[G+j+2]=i.z,C[G+j+3]=0),_===!0&&(i.fromBufferAttribute(B,q),C[G+j+4]=i.x,C[G+j+5]=i.y,C[G+j+6]=i.z,C[G+j+7]=0),h===!0&&(i.fromBufferAttribute(k,q),C[G+j+8]=i.x,C[G+j+9]=i.y,C[G+j+10]=i.z,C[G+j+11]=k.itemSize===4?i.w:1)}}p={count:d,texture:A,size:new st(b,E)},n.set(o,p),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let h=0;h<l.length;h++)g+=l[h];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Fp(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,d=t.get(c,u);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return d}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Ml=new Ie,dc=new dl(1,1),yl=new tl,Sl=new Xh,wl=new ol,fc=[],pc=[],mc=new Float32Array(16),gc=new Float32Array(9),_c=new Float32Array(4);function Gi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=fc[i];if(r===void 0&&(r=new Float32Array(i),fc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Me(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function dr(s,t){let e=pc[t];e===void 0&&(e=new Int32Array(t),pc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Op(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2fv(this.addr,t),ye(e,t)}}function kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;s.uniform3fv(this.addr,t),ye(e,t)}}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4fv(this.addr,t),ye(e,t)}}function Vp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;_c.set(n),s.uniformMatrix2fv(this.addr,!1,_c),ye(e,n)}}function Gp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;gc.set(n),s.uniformMatrix3fv(this.addr,!1,gc),ye(e,n)}}function Hp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;mc.set(n),s.uniformMatrix4fv(this.addr,!1,mc),ye(e,n)}}function Wp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2iv(this.addr,t),ye(e,t)}}function qp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3iv(this.addr,t),ye(e,t)}}function Yp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4iv(this.addr,t),ye(e,t)}}function $p(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2uiv(this.addr,t),ye(e,t)}}function jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3uiv(this.addr,t),ye(e,t)}}function Zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4uiv(this.addr,t),ye(e,t)}}function Jp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(dc.compareFunction=Jc,r=dc):r=Ml,e.setTexture2D(t||r,i)}function Qp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Sl,i)}function tm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||wl,i)}function em(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yl,i)}function nm(s){switch(s){case 5126:return Op;case 35664:return Bp;case 35665:return kp;case 35666:return zp;case 35674:return Vp;case 35675:return Gp;case 35676:return Hp;case 5124:case 35670:return Wp;case 35667:case 35671:return Xp;case 35668:case 35672:return qp;case 35669:case 35673:return Yp;case 5125:return $p;case 36294:return Kp;case 36295:return jp;case 36296:return Zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Jp;case 35679:case 36299:case 36307:return Qp;case 35680:case 36300:case 36308:case 36293:return tm;case 36289:case 36303:case 36311:case 36292:return em}}function im(s,t){s.uniform1fv(this.addr,t)}function sm(s,t){const e=Gi(t,this.size,2);s.uniform2fv(this.addr,e)}function rm(s,t){const e=Gi(t,this.size,3);s.uniform3fv(this.addr,e)}function am(s,t){const e=Gi(t,this.size,4);s.uniform4fv(this.addr,e)}function om(s,t){const e=Gi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function cm(s,t){const e=Gi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function lm(s,t){const e=Gi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function hm(s,t){s.uniform1iv(this.addr,t)}function um(s,t){s.uniform2iv(this.addr,t)}function dm(s,t){s.uniform3iv(this.addr,t)}function fm(s,t){s.uniform4iv(this.addr,t)}function pm(s,t){s.uniform1uiv(this.addr,t)}function mm(s,t){s.uniform2uiv(this.addr,t)}function gm(s,t){s.uniform3uiv(this.addr,t)}function _m(s,t){s.uniform4uiv(this.addr,t)}function vm(s,t,e){const n=this.cache,i=t.length,r=dr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Ml,r[a])}function xm(s,t,e){const n=this.cache,i=t.length,r=dr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Sl,r[a])}function Mm(s,t,e){const n=this.cache,i=t.length,r=dr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||wl,r[a])}function ym(s,t,e){const n=this.cache,i=t.length,r=dr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||yl,r[a])}function Sm(s){switch(s){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return am;case 35674:return om;case 35675:return cm;case 35676:return lm;case 5124:case 35670:return hm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return fm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return ym}}class wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nm(e.type)}}class bm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sm(e.type)}}class Tm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Kr=/(\w+)(\])?(\[|\.)?/g;function vc(s,t){s.seq.push(t),s.map[t.id]=t}function Em(s,t,e){const n=s.name,i=n.length;for(Kr.lastIndex=0;;){const r=Kr.exec(n),a=Kr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){vc(e,l===void 0?new wm(o,s,t):new bm(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Tm(o),vc(e,d)),e=d}}}class Qs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Em(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function xc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Am=37297;let Cm=0;function Rm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Mc=new Vt;function Pm(s){ee._getMatrix(Mc,ee.workingColorSpace,s);const t=`mat3( ${Mc.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case er:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function yc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Rm(s.getShaderSource(t),a)}else return i}function Lm(s,t){const e=Pm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Im(s,t){let e;switch(t){case ih:e="Linear";break;case sh:e="Reinhard";break;case rh:e="Cineon";break;case zc:e="ACESFilmic";break;case oh:e="AgX";break;case ch:e="Neutral";break;case ah:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xs=new L;function Dm(){ee.getLuminanceCoefficients(Xs);const s=Xs.x.toFixed(4),t=Xs.y.toFixed(4),e=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Um(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function Nm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ns(s){return s!==""}function Sc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Om=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(s){return s.replace(Om,km)}const Bm=new Map;function km(s,t){let e=Wt[t];if(e===void 0){const n=Bm.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return za(e)}const zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(s){return s.replace(zm,Vm)}function Vm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Tc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Gm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Oc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Bc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Li:case Ii:t="ENVMAP_TYPE_CUBE";break;case hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ii:t="ENVMAP_MODE_REFRACTION";break}return t}function Xm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case kc:t="ENVMAP_BLENDING_MULTIPLY";break;case eh:t="ENVMAP_BLENDING_MIX";break;case nh:t="ENVMAP_BLENDING_ADD";break}return t}function qm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ym(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Gm(e),l=Hm(e),u=Wm(e),d=Xm(e),p=qm(e),m=Um(e),g=Nm(r),_=i.createProgram();let h,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ns).join(`
`),h.length>0&&(h+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ns).join(`
`),f.length>0&&(f+=`
`)):(h=[Tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),f=[Tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?Im("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Lm("linearToOutputTexel",e.outputColorSpace),Dm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ns).join(`
`)),a=za(a),a=Sc(a,e),a=wc(a,e),o=za(o),o=Sc(o,e),o=wc(o,e),a=bc(a),o=bc(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,f=["#define varying in",e.glslVersion===yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=v+h+a,x=v+f+o,b=xc(i,i.VERTEX_SHADER,S),E=xc(i,i.FRAGMENT_SHADER,x);i.attachShader(_,b),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(R){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(b).trim(),k=i.getShaderInfoLog(E).trim();let G=!0,q=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,b,E);else{const j=yc(i,b,"vertex"),W=yc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+j+`
`+W)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||k==="")&&(q=!1);q&&(R.diagnostics={runnable:G,programLog:U,vertexShader:{log:B,prefix:h},fragmentShader:{log:k,prefix:f}})}i.deleteShader(b),i.deleteShader(E),A=new Qs(i,_),M=Fm(i,_)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,Am)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=E,this}let $m=0;class Km{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jm(t),e.set(t,n)),n}}class jm{constructor(t){this.id=$m++,this.code=t,this.usedTimes=0}}function Zm(s,t,e,n,i,r,a){const o=new el,c=new Km,l=new Set,u=[],d=i.logarithmicDepthBuffer,p=i.vertexTextures;let m=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function h(M,y,R,U,B){const k=U.fog,G=B.geometry,q=M.isMeshStandardMaterial?U.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||q),W=j&&j.mapping===hr?j.image.height:null,et=g[M.type];M.precision!==null&&(m=i.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ct=nt!==void 0?nt.length:0;let Ut=0;G.morphAttributes.position!==void 0&&(Ut=1),G.morphAttributes.normal!==void 0&&(Ut=2),G.morphAttributes.color!==void 0&&(Ut=3);let Yt,K,Y,ot;if(et){const oe=on[et];Yt=oe.vertexShader,K=oe.fragmentShader}else Yt=M.vertexShader,K=M.fragmentShader,c.update(M),Y=c.getVertexShaderID(M),ot=c.getFragmentShaderID(M);const rt=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),qt=B.isInstancedMesh===!0,Pt=B.isBatchedMesh===!0,re=!!M.map,ae=!!M.matcap,kt=!!j,D=!!M.aoMap,lt=!!M.lightMap,Et=!!M.bumpMap,Dt=!!M.normalMap,gt=!!M.displacementMap,$t=!!M.emissiveMap,vt=!!M.metalnessMap,P=!!M.roughnessMap,w=M.anisotropy>0,z=M.clearcoat>0,J=M.dispersion>0,tt=M.iridescence>0,Z=M.sheen>0,Rt=M.transmission>0,pt=w&&!!M.anisotropyMap,Mt=z&&!!M.clearcoatMap,Zt=z&&!!M.clearcoatNormalMap,at=z&&!!M.clearcoatRoughnessMap,St=tt&&!!M.iridescenceMap,Nt=tt&&!!M.iridescenceThicknessMap,Ft=Z&&!!M.sheenColorMap,wt=Z&&!!M.sheenRoughnessMap,jt=!!M.specularMap,Ht=!!M.specularColorMap,ue=!!M.specularIntensityMap,N=Rt&&!!M.transmissionMap,dt=Rt&&!!M.thicknessMap,$=!!M.gradientMap,Q=!!M.alphaMap,_t=M.alphaTest>0,mt=!!M.alphaHash,zt=!!M.extensions;let me=Nn;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(me=s.toneMapping);const Ee={shaderID:et,shaderType:M.type,shaderName:M.name,vertexShader:Yt,fragmentShader:K,defines:M.defines,customVertexShaderID:Y,customFragmentShaderID:ot,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Pt,batchingColor:Pt&&B._colorsTexture!==null,instancing:qt,instancingColor:qt&&B.instanceColor!==null,instancingMorph:qt&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Fi,alphaToCoverage:!!M.alphaToCoverage,map:re,matcap:ae,envMap:kt,envMapMode:kt&&j.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:lt,bumpMap:Et,normalMap:Dt,displacementMap:p&&gt,emissiveMap:$t,normalMapObjectSpace:Dt&&M.normalMapType===dh,normalMapTangentSpace:Dt&&M.normalMapType===Zc,metalnessMap:vt,roughnessMap:P,anisotropy:w,anisotropyMap:pt,clearcoat:z,clearcoatMap:Mt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:at,dispersion:J,iridescence:tt,iridescenceMap:St,iridescenceThicknessMap:Nt,sheen:Z,sheenColorMap:Ft,sheenRoughnessMap:wt,specularMap:jt,specularColorMap:Ht,specularIntensityMap:ue,transmission:Rt,transmissionMap:N,thicknessMap:dt,gradientMap:$,opaque:M.transparent===!1&&M.blending===Ei&&M.alphaToCoverage===!1,alphaMap:Q,alphaTest:_t,alphaHash:mt,combine:M.combine,mapUv:re&&_(M.map.channel),aoMapUv:D&&_(M.aoMap.channel),lightMapUv:lt&&_(M.lightMap.channel),bumpMapUv:Et&&_(M.bumpMap.channel),normalMapUv:Dt&&_(M.normalMap.channel),displacementMapUv:gt&&_(M.displacementMap.channel),emissiveMapUv:$t&&_(M.emissiveMap.channel),metalnessMapUv:vt&&_(M.metalnessMap.channel),roughnessMapUv:P&&_(M.roughnessMap.channel),anisotropyMapUv:pt&&_(M.anisotropyMap.channel),clearcoatMapUv:Mt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:wt&&_(M.sheenRoughnessMap.channel),specularMapUv:jt&&_(M.specularMap.channel),specularColorMapUv:Ht&&_(M.specularColorMap.channel),specularIntensityMapUv:ue&&_(M.specularIntensityMap.channel),transmissionMapUv:N&&_(M.transmissionMap.channel),thicknessMapUv:dt&&_(M.thicknessMap.channel),alphaMapUv:Q&&_(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Dt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(re||Q),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Tt,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Ut,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:me,decodeVideoTexture:re&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:$t&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pe,flipSided:M.side===Le,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function f(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)y.push(R),y.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(v(y,M),S(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function v(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){const y=g[M.type];let R;if(y){const U=on[y];R=sr.clone(U.uniforms)}else R=M.uniforms;return R}function b(M,y){let R;for(let U=0,B=u.length;U<B;U++){const k=u[U];if(k.cacheKey===y){R=k,++R.usedTimes;break}}return R===void 0&&(R=new Ym(s,y,M,r),u.push(R)),R}function E(M){if(--M.usedTimes===0){const y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function C(M){c.remove(M)}function A(){c.dispose()}return{getParameters:h,getProgramCacheKey:f,getUniforms:x,acquireProgram:b,releaseProgram:E,releaseShaderCache:C,programs:u,dispose:A}}function Jm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Qm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ec(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ac(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,p,m,g,_,h){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:h},s[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=m,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=h),t++,f}function o(d,p,m,g,_,h){const f=a(d,p,m,g,_,h);m.transmission>0?n.push(f):m.transparent===!0?i.push(f):e.push(f)}function c(d,p,m,g,_,h){const f=a(d,p,m,g,_,h);m.transmission>0?n.unshift(f):m.transparent===!0?i.unshift(f):e.unshift(f)}function l(d,p){e.length>1&&e.sort(d||Qm),n.length>1&&n.sort(p||Ec),i.length>1&&i.sort(p||Ec)}function u(){for(let d=t,p=s.length;d<p;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:l}}function t0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Ac,s.set(n,[a])):i>=r.length?(a=new Ac,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function e0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new At};break;case"SpotLight":e={position:new L,direction:new L,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function n0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let i0=0;function s0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function r0(s){const t=new e0,e=n0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new se,a=new se;function o(l){let u=0,d=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,g=0,_=0,h=0,f=0,v=0,S=0,x=0,b=0,E=0,C=0;l.sort(s0);for(let M=0,y=l.length;M<y;M++){const R=l[M],U=R.color,B=R.intensity,k=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=U.r*B,d+=U.g*B,p+=U.b*B;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],B);C++}else if(R.isDirectionalLight){const q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const j=R.shadow,W=e.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=R.shadow.matrix,v++}n.directional[m]=q,m++}else if(R.isSpotLight){const q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(U).multiplyScalar(B),q.distance=k,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[_]=q;const j=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,j.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[_]=j.matrix,R.castShadow){const W=e.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=G,x++}_++}else if(R.isRectAreaLight){const q=t.get(R);q.color.copy(U).multiplyScalar(B),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[h]=q,h++}else if(R.isPointLight){const q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){const j=R.shadow,W=e.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=q,g++}else if(R.isHemisphereLight){const q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(B),q.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[f]=q,f++}}h>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;const A=n.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==h||A.hemiLength!==f||A.numDirectionalShadows!==v||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==b||A.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=h,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=h,A.hemiLength=f,A.numDirectionalShadows=v,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=b,A.numLightProbes=C,n.version=i0++)}function c(l,u){let d=0,p=0,m=0,g=0,_=0;const h=u.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){const S=l[f];if(S.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(h),d++}else if(S.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(h),x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(h),m++}else if(S.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(h),a.identity(),r.copy(S.matrixWorld),r.premultiply(h),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const x=n.point[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(h),_++}}}return{setup:o,setupView:c,state:n}}function Cc(s){const t=new r0(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function a0(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Cc(s),t.set(i,[o])):r>=a.length?(o=new Cc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const o0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c0=`uniform sampler2D shadow_pass;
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
}`;function l0(s,t,e){let n=new to;const i=new st,r=new st,a=new he,o=new Ru({depthPacking:uh}),c=new Pu,l={},u=e.maxTextureSize,d={[Fn]:Le,[Le]:Fn,[Pe]:Pe},p=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:o0,fragmentShader:c0}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new fe;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new I(g,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let f=this.type;this.render=function(E,C,A){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||E.length===0)return;const M=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),U=s.state;U.setBlending(yn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const B=f!==xn&&this.type===xn,k=f===xn&&this.type!==xn;for(let G=0,q=E.length;G<q;G++){const j=E[G],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const et=W.getFrameExtents();if(i.multiply(et),r.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/et.x),i.x=r.x*et.x,W.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/et.y),i.y=r.y*et.y,W.mapSize.y=r.y)),W.map===null||B===!0||k===!0){const ct=this.type!==xn?{minFilter:Xe,magFilter:Xe}:{};W.map!==null&&W.map.dispose(),W.map=new an(i.x,i.y,ct),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const nt=W.getViewportCount();for(let ct=0;ct<nt;ct++){const Ut=W.getViewport(ct);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),U.viewport(a),W.updateMatrices(j,ct),n=W.getFrustum(),x(C,A,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===xn&&v(W,A),W.needsUpdate=!1}f=this.type,h.needsUpdate=!1,s.setRenderTarget(M,y,R)};function v(E,C){const A=t.update(_);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new an(i.x,i.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(C,null,A,p,_,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(C,null,A,m,_,null)}function S(E,C,A,M){let y=null;const R=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)y=R;else if(y=A.isPointLight===!0?c:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const U=y.uuid,B=C.uuid;let k=l[U];k===void 0&&(k={},l[U]=k);let G=k[B];G===void 0&&(G=y.clone(),k[B]=G,C.addEventListener("dispose",b)),y=G}if(y.visible=C.visible,y.wireframe=C.wireframe,M===xn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=s.properties.get(y);U.light=A}return y}function x(E,C,A,M,y){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===xn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const B=t.update(E),k=E.material;if(Array.isArray(k)){const G=B.groups;for(let q=0,j=G.length;q<j;q++){const W=G[q],et=k[W.materialIndex];if(et&&et.visible){const nt=S(E,et,M,y);E.onBeforeShadow(s,E,C,A,B,nt,W),s.renderBufferDirect(A,null,B,nt,E,W),E.onAfterShadow(s,E,C,A,B,nt,W)}}}else if(k.visible){const G=S(E,k,M,y);E.onBeforeShadow(s,E,C,A,B,G,null),s.renderBufferDirect(A,null,B,G,E,null),E.onAfterShadow(s,E,C,A,B,G,null)}}const U=E.children;for(let B=0,k=U.length;B<k;B++)x(U[B],C,A,M,y)}function b(E){E.target.removeEventListener("dispose",b);for(const A in l){const M=l[A],y=E.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const h0={[ta]:ea,[na]:ra,[ia]:aa,[Pi]:sa,[ea]:ta,[ra]:na,[aa]:ia,[sa]:Pi};function u0(s,t){function e(){let N=!1;const dt=new he;let $=null;const Q=new he(0,0,0,0);return{setMask:function(_t){$!==_t&&!N&&(s.colorMask(_t,_t,_t,_t),$=_t)},setLocked:function(_t){N=_t},setClear:function(_t,mt,zt,me,Ee){Ee===!0&&(_t*=me,mt*=me,zt*=me),dt.set(_t,mt,zt,me),Q.equals(dt)===!1&&(s.clearColor(_t,mt,zt,me),Q.copy(dt))},reset:function(){N=!1,$=null,Q.set(-1,0,0,0)}}}function n(){let N=!1,dt=!1,$=null,Q=null,_t=null;return{setReversed:function(mt){if(dt!==mt){const zt=t.get("EXT_clip_control");dt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const me=_t;_t=null,this.setClear(me)}dt=mt},getReversed:function(){return dt},setTest:function(mt){mt?rt(s.DEPTH_TEST):Tt(s.DEPTH_TEST)},setMask:function(mt){$!==mt&&!N&&(s.depthMask(mt),$=mt)},setFunc:function(mt){if(dt&&(mt=h0[mt]),Q!==mt){switch(mt){case ta:s.depthFunc(s.NEVER);break;case ea:s.depthFunc(s.ALWAYS);break;case na:s.depthFunc(s.LESS);break;case Pi:s.depthFunc(s.LEQUAL);break;case ia:s.depthFunc(s.EQUAL);break;case sa:s.depthFunc(s.GEQUAL);break;case ra:s.depthFunc(s.GREATER);break;case aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=mt}},setLocked:function(mt){N=mt},setClear:function(mt){_t!==mt&&(dt&&(mt=1-mt),s.clearDepth(mt),_t=mt)},reset:function(){N=!1,$=null,Q=null,_t=null,dt=!1}}}function i(){let N=!1,dt=null,$=null,Q=null,_t=null,mt=null,zt=null,me=null,Ee=null;return{setTest:function(oe){N||(oe?rt(s.STENCIL_TEST):Tt(s.STENCIL_TEST))},setMask:function(oe){dt!==oe&&!N&&(s.stencilMask(oe),dt=oe)},setFunc:function(oe,Ze,fn){($!==oe||Q!==Ze||_t!==fn)&&(s.stencilFunc(oe,Ze,fn),$=oe,Q=Ze,_t=fn)},setOp:function(oe,Ze,fn){(mt!==oe||zt!==Ze||me!==fn)&&(s.stencilOp(oe,Ze,fn),mt=oe,zt=Ze,me=fn)},setLocked:function(oe){N=oe},setClear:function(oe){Ee!==oe&&(s.clearStencil(oe),Ee=oe)},reset:function(){N=!1,dt=null,$=null,Q=null,_t=null,mt=null,zt=null,me=null,Ee=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let u={},d={},p=new WeakMap,m=[],g=null,_=!1,h=null,f=null,v=null,S=null,x=null,b=null,E=null,C=new At(0,0,0),A=0,M=!1,y=null,R=null,U=null,B=null,k=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,j=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=j>=2);let et=null,nt={};const ct=s.getParameter(s.SCISSOR_BOX),Ut=s.getParameter(s.VIEWPORT),Yt=new he().fromArray(ct),K=new he().fromArray(Ut);function Y(N,dt,$,Q){const _t=new Uint8Array(4),mt=s.createTexture();s.bindTexture(N,mt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<$;zt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(dt+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return mt}const ot={};ot[s.TEXTURE_2D]=Y(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=Y(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[s.TEXTURE_2D_ARRAY]=Y(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=Y(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(Pi),Et(!1),Dt(_o),rt(s.CULL_FACE),D(yn);function rt(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function Tt(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function qt(N,dt){return d[N]!==dt?(s.bindFramebuffer(N,dt),d[N]=dt,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=dt),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Pt(N,dt){let $=m,Q=!1;if(N){$=p.get(dt),$===void 0&&($=[],p.set(dt,$));const _t=N.textures;if($.length!==_t.length||$[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,zt=_t.length;mt<zt;mt++)$[mt]=s.COLOR_ATTACHMENT0+mt;$.length=_t.length,Q=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,Q=!0);Q&&s.drawBuffers($)}function re(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const ae={[jn]:s.FUNC_ADD,[Bl]:s.FUNC_SUBTRACT,[kl]:s.FUNC_REVERSE_SUBTRACT};ae[zl]=s.MIN,ae[Vl]=s.MAX;const kt={[Gl]:s.ZERO,[Hl]:s.ONE,[Wl]:s.SRC_COLOR,[Jr]:s.SRC_ALPHA,[jl]:s.SRC_ALPHA_SATURATE,[$l]:s.DST_COLOR,[ql]:s.DST_ALPHA,[Xl]:s.ONE_MINUS_SRC_COLOR,[Qr]:s.ONE_MINUS_SRC_ALPHA,[Kl]:s.ONE_MINUS_DST_COLOR,[Yl]:s.ONE_MINUS_DST_ALPHA,[Zl]:s.CONSTANT_COLOR,[Jl]:s.ONE_MINUS_CONSTANT_COLOR,[Ql]:s.CONSTANT_ALPHA,[th]:s.ONE_MINUS_CONSTANT_ALPHA};function D(N,dt,$,Q,_t,mt,zt,me,Ee,oe){if(N===yn){_===!0&&(Tt(s.BLEND),_=!1);return}if(_===!1&&(rt(s.BLEND),_=!0),N!==Ol){if(N!==h||oe!==M){if((f!==jn||x!==jn)&&(s.blendEquation(s.FUNC_ADD),f=jn,x=jn),oe)switch(N){case Ei:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ls:s.blendFunc(s.ONE,s.ONE);break;case vo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ei:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ls:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case vo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,S=null,b=null,E=null,C.set(0,0,0),A=0,h=N,M=oe}return}_t=_t||dt,mt=mt||$,zt=zt||Q,(dt!==f||_t!==x)&&(s.blendEquationSeparate(ae[dt],ae[_t]),f=dt,x=_t),($!==v||Q!==S||mt!==b||zt!==E)&&(s.blendFuncSeparate(kt[$],kt[Q],kt[mt],kt[zt]),v=$,S=Q,b=mt,E=zt),(me.equals(C)===!1||Ee!==A)&&(s.blendColor(me.r,me.g,me.b,Ee),C.copy(me),A=Ee),h=N,M=!1}function lt(N,dt){N.side===Pe?Tt(s.CULL_FACE):rt(s.CULL_FACE);let $=N.side===Le;dt&&($=!$),Et($),N.blending===Ei&&N.transparent===!1?D(yn):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const Q=N.stencilWrite;o.setTest(Q),Q&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),$t(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):Tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Et(N){y!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),y=N)}function Dt(N){N!==Nl?(rt(s.CULL_FACE),N!==R&&(N===_o?s.cullFace(s.BACK):N===Fl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Tt(s.CULL_FACE),R=N}function gt(N){N!==U&&(q&&s.lineWidth(N),U=N)}function $t(N,dt,$){N?(rt(s.POLYGON_OFFSET_FILL),(B!==dt||k!==$)&&(s.polygonOffset(dt,$),B=dt,k=$)):Tt(s.POLYGON_OFFSET_FILL)}function vt(N){N?rt(s.SCISSOR_TEST):Tt(s.SCISSOR_TEST)}function P(N){N===void 0&&(N=s.TEXTURE0+G-1),et!==N&&(s.activeTexture(N),et=N)}function w(N,dt,$){$===void 0&&(et===null?$=s.TEXTURE0+G-1:$=et);let Q=nt[$];Q===void 0&&(Q={type:void 0,texture:void 0},nt[$]=Q),(Q.type!==N||Q.texture!==dt)&&(et!==$&&(s.activeTexture($),et=$),s.bindTexture(N,dt||ot[N]),Q.type=N,Q.texture=dt)}function z(){const N=nt[et];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{s.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{s.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{s.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{s.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Zt(){try{s.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{s.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{s.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{s.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(N){Yt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Yt.copy(N))}function wt(N){K.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function jt(N,dt){let $=l.get(dt);$===void 0&&($=new WeakMap,l.set(dt,$));let Q=$.get(N);Q===void 0&&(Q=s.getUniformBlockIndex(dt,N.name),$.set(N,Q))}function Ht(N,dt){const Q=l.get(dt).get(N);c.get(dt)!==Q&&(s.uniformBlockBinding(dt,Q,N.__bindingPointIndex),c.set(dt,Q))}function ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},et=null,nt={},d={},p=new WeakMap,m=[],g=null,_=!1,h=null,f=null,v=null,S=null,x=null,b=null,E=null,C=new At(0,0,0),A=0,M=!1,y=null,R=null,U=null,B=null,k=null,Yt.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Tt,bindFramebuffer:qt,drawBuffers:Pt,useProgram:re,setBlending:D,setMaterial:lt,setFlipSided:Et,setCullFace:Dt,setLineWidth:gt,setPolygonOffset:$t,setScissorTest:vt,activeTexture:P,bindTexture:w,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:St,texImage3D:Nt,updateUBOMapping:jt,uniformBlockBinding:Ht,texStorage2D:Zt,texStorage3D:at,texSubImage2D:Z,texSubImage3D:Rt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Mt,scissor:Ft,viewport:wt,reset:ue}}function d0(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,u=new WeakMap;let d;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return m?new OffscreenCanvas(P,w):ir("canvas")}function _(P,w,z){let J=1;const tt=vt(P);if((tt.width>z||tt.height>z)&&(J=z/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Z=Math.floor(J*tt.width),Rt=Math.floor(J*tt.height);d===void 0&&(d=g(Z,Rt));const pt=w?g(Z,Rt):d;return pt.width=Z,pt.height=Rt,pt.getContext("2d").drawImage(P,0,0,Z,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+Rt+")."),pt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function h(P){return P.generateMipmaps}function f(P){s.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,w,z,J,tt=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=w;if(w===s.RED&&(z===s.FLOAT&&(Z=s.R32F),z===s.HALF_FLOAT&&(Z=s.R16F),z===s.UNSIGNED_BYTE&&(Z=s.R8)),w===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.R8UI),z===s.UNSIGNED_SHORT&&(Z=s.R16UI),z===s.UNSIGNED_INT&&(Z=s.R32UI),z===s.BYTE&&(Z=s.R8I),z===s.SHORT&&(Z=s.R16I),z===s.INT&&(Z=s.R32I)),w===s.RG&&(z===s.FLOAT&&(Z=s.RG32F),z===s.HALF_FLOAT&&(Z=s.RG16F),z===s.UNSIGNED_BYTE&&(Z=s.RG8)),w===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RG8UI),z===s.UNSIGNED_SHORT&&(Z=s.RG16UI),z===s.UNSIGNED_INT&&(Z=s.RG32UI),z===s.BYTE&&(Z=s.RG8I),z===s.SHORT&&(Z=s.RG16I),z===s.INT&&(Z=s.RG32I)),w===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),z===s.UNSIGNED_INT&&(Z=s.RGB32UI),z===s.BYTE&&(Z=s.RGB8I),z===s.SHORT&&(Z=s.RGB16I),z===s.INT&&(Z=s.RGB32I)),w===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),z===s.UNSIGNED_INT&&(Z=s.RGBA32UI),z===s.BYTE&&(Z=s.RGBA8I),z===s.SHORT&&(Z=s.RGBA16I),z===s.INT&&(Z=s.RGBA32I)),w===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),w===s.RGBA){const Rt=tt?er:ee.getTransfer(J);z===s.FLOAT&&(Z=s.RGBA32F),z===s.HALF_FLOAT&&(Z=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Z=Rt===le?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(P,w){let z;return P?w===null||w===Qn||w===Ui?z=s.DEPTH24_STENCIL8:w===ln?z=s.DEPTH32F_STENCIL8:w===hs&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qn||w===Ui?z=s.DEPTH_COMPONENT24:w===ln?z=s.DEPTH_COMPONENT32F:w===hs&&(z=s.DEPTH_COMPONENT16),z}function b(P,w){return h(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xe&&P.minFilter!==cn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){const w=P.target;w.removeEventListener("dispose",E),A(w),w.isVideoTexture&&u.delete(w)}function C(P){const w=P.target;w.removeEventListener("dispose",C),y(w)}function A(P){const w=n.get(P);if(w.__webglInit===void 0)return;const z=P.source,J=p.get(z);if(J){const tt=J[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(P),Object.keys(J).length===0&&p.delete(z)}n.remove(P)}function M(P){const w=n.get(P);s.deleteTexture(w.__webglTexture);const z=P.source,J=p.get(z);delete J[w.__cacheKey],a.memory.textures--}function y(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let tt=0;tt<w.__webglFramebuffer[J].length;tt++)s.deleteFramebuffer(w.__webglFramebuffer[J][tt]);else s.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)s.deleteFramebuffer(w.__webglFramebuffer[J]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const z=P.textures;for(let J=0,tt=z.length;J<tt;J++){const Z=n.get(z[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(z[J])}n.remove(P)}let R=0;function U(){R=0}function B(){const P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function k(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function G(P,w){const z=n.get(P);if(P.isVideoTexture&&gt(P),P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,P,w);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+w)}function q(P,w){const z=n.get(P);if(P.version>0&&z.__version!==P.version){K(z,P,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+w)}function j(P,w){const z=n.get(P);if(P.version>0&&z.__version!==P.version){K(z,P,w);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+w)}function W(P,w){const z=n.get(P);if(P.version>0&&z.__version!==P.version){Y(z,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+w)}const et={[Di]:s.REPEAT,[Un]:s.CLAMP_TO_EDGE,[la]:s.MIRRORED_REPEAT},nt={[Xe]:s.NEAREST,[lh]:s.NEAREST_MIPMAP_NEAREST,[gs]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[mr]:s.LINEAR_MIPMAP_NEAREST,[Jn]:s.LINEAR_MIPMAP_LINEAR},ct={[fh]:s.NEVER,[xh]:s.ALWAYS,[ph]:s.LESS,[Jc]:s.LEQUAL,[mh]:s.EQUAL,[vh]:s.GEQUAL,[gh]:s.GREATER,[_h]:s.NOTEQUAL};function Ut(P,w){if(w.type===ln&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===cn||w.magFilter===mr||w.magFilter===gs||w.magFilter===Jn||w.minFilter===cn||w.minFilter===mr||w.minFilter===gs||w.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,et[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,et[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,et[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,nt[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ct[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Xe||w.minFilter!==gs&&w.minFilter!==Jn||w.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Yt(P,w){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));const J=w.source;let tt=p.get(J);tt===void 0&&(tt={},p.set(J,tt));const Z=k(w);if(Z!==P.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),tt[Z].usedTimes++;const Rt=tt[P.__cacheKey];Rt!==void 0&&(tt[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&M(w)),P.__cacheKey=Z,P.__webglTexture=tt[Z].texture}return z}function K(P,w,z){let J=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=s.TEXTURE_3D);const tt=Yt(P,w),Z=w.source;e.bindTexture(J,P.__webglTexture,s.TEXTURE0+z);const Rt=n.get(Z);if(Z.version!==Rt.__version||tt===!0){e.activeTexture(s.TEXTURE0+z);const pt=ee.getPrimaries(ee.workingColorSpace),Mt=w.colorSpace===In?null:ee.getPrimaries(w.colorSpace),Zt=w.colorSpace===In||pt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let at=_(w.image,!1,i.maxTextureSize);at=$t(w,at);const St=r.convert(w.format,w.colorSpace),Nt=r.convert(w.type);let Ft=S(w.internalFormat,St,Nt,w.colorSpace,w.isVideoTexture);Ut(J,w);let wt;const jt=w.mipmaps,Ht=w.isVideoTexture!==!0,ue=Rt.__version===void 0||tt===!0,N=Z.dataReady,dt=b(w,at);if(w.isDepthTexture)Ft=x(w.format===Ni,w.type),ue&&(Ht?e.texStorage2D(s.TEXTURE_2D,1,Ft,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,Ft,at.width,at.height,0,St,Nt,null));else if(w.isDataTexture)if(jt.length>0){Ht&&ue&&e.texStorage2D(s.TEXTURE_2D,dt,Ft,jt[0].width,jt[0].height);for(let $=0,Q=jt.length;$<Q;$++)wt=jt[$],Ht?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,wt.width,wt.height,St,Nt,wt.data):e.texImage2D(s.TEXTURE_2D,$,Ft,wt.width,wt.height,0,St,Nt,wt.data);w.generateMipmaps=!1}else Ht?(ue&&e.texStorage2D(s.TEXTURE_2D,dt,Ft,at.width,at.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at.width,at.height,St,Nt,at.data)):e.texImage2D(s.TEXTURE_2D,0,Ft,at.width,at.height,0,St,Nt,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ht&&ue&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Ft,jt[0].width,jt[0].height,at.depth);for(let $=0,Q=jt.length;$<Q;$++)if(wt=jt[$],w.format!==rn)if(St!==null)if(Ht){if(N)if(w.layerUpdates.size>0){const _t=rc(wt.width,wt.height,w.format,w.type);for(const mt of w.layerUpdates){const zt=wt.data.subarray(mt*_t/wt.data.BYTES_PER_ELEMENT,(mt+1)*_t/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,mt,wt.width,wt.height,1,St,zt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,wt.width,wt.height,at.depth,St,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Ft,wt.width,wt.height,at.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,wt.width,wt.height,at.depth,St,Nt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Ft,wt.width,wt.height,at.depth,0,St,Nt,wt.data)}else{Ht&&ue&&e.texStorage2D(s.TEXTURE_2D,dt,Ft,jt[0].width,jt[0].height);for(let $=0,Q=jt.length;$<Q;$++)wt=jt[$],w.format!==rn?St!==null?Ht?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,wt.width,wt.height,St,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Ft,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,wt.width,wt.height,St,Nt,wt.data):e.texImage2D(s.TEXTURE_2D,$,Ft,wt.width,wt.height,0,St,Nt,wt.data)}else if(w.isDataArrayTexture)if(Ht){if(ue&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Ft,at.width,at.height,at.depth),N)if(w.layerUpdates.size>0){const $=rc(at.width,at.height,w.format,w.type);for(const Q of w.layerUpdates){const _t=at.data.subarray(Q*$/at.data.BYTES_PER_ELEMENT,(Q+1)*$/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,St,Nt,_t)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,Nt,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ft,at.width,at.height,at.depth,0,St,Nt,at.data);else if(w.isData3DTexture)Ht?(ue&&e.texStorage3D(s.TEXTURE_3D,dt,Ft,at.width,at.height,at.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,Nt,at.data)):e.texImage3D(s.TEXTURE_3D,0,Ft,at.width,at.height,at.depth,0,St,Nt,at.data);else if(w.isFramebufferTexture){if(ue)if(Ht)e.texStorage2D(s.TEXTURE_2D,dt,Ft,at.width,at.height);else{let $=at.width,Q=at.height;for(let _t=0;_t<dt;_t++)e.texImage2D(s.TEXTURE_2D,_t,Ft,$,Q,0,St,Nt,null),$>>=1,Q>>=1}}else if(jt.length>0){if(Ht&&ue){const $=vt(jt[0]);e.texStorage2D(s.TEXTURE_2D,dt,Ft,$.width,$.height)}for(let $=0,Q=jt.length;$<Q;$++)wt=jt[$],Ht?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,St,Nt,wt):e.texImage2D(s.TEXTURE_2D,$,Ft,St,Nt,wt);w.generateMipmaps=!1}else if(Ht){if(ue){const $=vt(at);e.texStorage2D(s.TEXTURE_2D,dt,Ft,$.width,$.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,Nt,at)}else e.texImage2D(s.TEXTURE_2D,0,Ft,St,Nt,at);h(w)&&f(J),Rt.__version=Z.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Y(P,w,z){if(w.image.length!==6)return;const J=Yt(P,w),tt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+z);const Z=n.get(tt);if(tt.version!==Z.__version||J===!0){e.activeTexture(s.TEXTURE0+z);const Rt=ee.getPrimaries(ee.workingColorSpace),pt=w.colorSpace===In?null:ee.getPrimaries(w.colorSpace),Mt=w.colorSpace===In||Rt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Zt=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,St=[];for(let Q=0;Q<6;Q++)!Zt&&!at?St[Q]=_(w.image[Q],!0,i.maxCubemapSize):St[Q]=at?w.image[Q].image:w.image[Q],St[Q]=$t(w,St[Q]);const Nt=St[0],Ft=r.convert(w.format,w.colorSpace),wt=r.convert(w.type),jt=S(w.internalFormat,Ft,wt,w.colorSpace),Ht=w.isVideoTexture!==!0,ue=Z.__version===void 0||J===!0,N=tt.dataReady;let dt=b(w,Nt);Ut(s.TEXTURE_CUBE_MAP,w);let $;if(Zt){Ht&&ue&&e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,jt,Nt.width,Nt.height);for(let Q=0;Q<6;Q++){$=St[Q].mipmaps;for(let _t=0;_t<$.length;_t++){const mt=$[_t];w.format!==rn?Ft!==null?Ht?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,mt.width,mt.height,Ft,mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,jt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,mt.width,mt.height,Ft,wt,mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,jt,mt.width,mt.height,0,Ft,wt,mt.data)}}}else{if($=w.mipmaps,Ht&&ue){$.length>0&&dt++;const Q=vt(St[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){Ht?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,St[Q].width,St[Q].height,Ft,wt,St[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,St[Q].width,St[Q].height,0,Ft,wt,St[Q].data);for(let _t=0;_t<$.length;_t++){const zt=$[_t].image[Q].image;Ht?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,zt.width,zt.height,Ft,wt,zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,jt,zt.width,zt.height,0,Ft,wt,zt.data)}}else{Ht?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ft,wt,St[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,Ft,wt,St[Q]);for(let _t=0;_t<$.length;_t++){const mt=$[_t];Ht?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Ft,wt,mt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,jt,Ft,wt,mt.image[Q])}}}h(w)&&f(s.TEXTURE_CUBE_MAP),Z.__version=tt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ot(P,w,z,J,tt,Z){const Rt=r.convert(z.format,z.colorSpace),pt=r.convert(z.type),Mt=S(z.internalFormat,Rt,pt,z.colorSpace),Zt=n.get(w),at=n.get(z);if(at.__renderTarget=w,!Zt.__hasExternalTextures){const St=Math.max(1,w.width>>Z),Nt=Math.max(1,w.height>>Z);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,Mt,St,Nt,w.depth,0,Rt,pt,null):e.texImage2D(tt,Z,Mt,St,Nt,0,Rt,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Dt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,tt,at.__webglTexture,0,Et(w)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,tt,at.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(P,w,z){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){const J=w.depthTexture,tt=J&&J.isDepthTexture?J.type:null,Z=x(w.stencilBuffer,tt),Rt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=Et(w);Dt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,Z,w.width,w.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,Z,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Z,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,P)}else{const J=w.textures;for(let tt=0;tt<J.length;tt++){const Z=J[tt],Rt=r.convert(Z.format,Z.colorSpace),pt=r.convert(Z.type),Mt=S(Z.internalFormat,Rt,pt,Z.colorSpace),Zt=Et(w);z&&Dt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,Mt,w.width,w.height):Dt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,Mt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Tt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);const tt=J.__webglTexture,Z=Et(w);if(w.depthTexture.format===Ai)Dt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(w.depthTexture.format===Ni)Dt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function qt(P){const w=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=J}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Tt(w.__webglFramebuffer,P)}else if(z){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=s.createRenderbuffer(),rt(w.__webglDepthbuffer[J],P,!1);else{const tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),rt(w.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(P,w,z){const J=n.get(P);w!==void 0&&ot(J.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&qt(P)}function re(P){const w=P.texture,z=n.get(P),J=n.get(w);P.addEventListener("dispose",C);const tt=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Rt=tt.length>1;if(Rt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=w.version,a.memory.textures++),Z){z.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[pt]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)z.__webglFramebuffer[pt][Mt]=s.createFramebuffer()}else z.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)z.__webglFramebuffer[pt]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let pt=0,Mt=tt.length;pt<Mt;pt++){const Zt=n.get(tt[pt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Dt(P)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let pt=0;pt<tt.length;pt++){const Mt=tt[pt];z.__webglColorRenderbuffer[pt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[pt]);const Zt=r.convert(Mt.format,Mt.colorSpace),at=r.convert(Mt.type),St=S(Mt.internalFormat,Zt,at,Mt.colorSpace,P.isXRRenderTarget===!0),Nt=Et(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,St,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,z.__webglColorRenderbuffer[pt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Ut(s.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)ot(z.__webglFramebuffer[pt][Mt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Mt);else ot(z.__webglFramebuffer[pt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);h(w)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let pt=0,Mt=tt.length;pt<Mt;pt++){const Zt=tt[pt],at=n.get(Zt);e.bindTexture(s.TEXTURE_2D,at.__webglTexture),Ut(s.TEXTURE_2D,Zt),ot(z.__webglFramebuffer,P,Zt,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,0),h(Zt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(pt,J.__webglTexture),Ut(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)ot(z.__webglFramebuffer[Mt],P,w,s.COLOR_ATTACHMENT0,pt,Mt);else ot(z.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,pt,0);h(w)&&f(pt),e.unbindTexture()}P.depthBuffer&&qt(P)}function ae(P){const w=P.textures;for(let z=0,J=w.length;z<J;z++){const tt=w[z];if(h(tt)){const Z=v(P),Rt=n.get(tt).__webglTexture;e.bindTexture(Z,Rt),f(Z),e.unbindTexture()}}}const kt=[],D=[];function lt(P){if(P.samples>0){if(Dt(P)===!1){const w=P.textures,z=P.width,J=P.height;let tt=s.COLOR_BUFFER_BIT;const Z=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(P),pt=w.length>1;if(pt)for(let Mt=0;Mt<w.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Mt=0;Mt<w.length;Mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),pt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Mt]);const Zt=n.get(w[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,z,J,0,0,z,J,tt,s.NEAREST),c===!0&&(kt.length=0,D.length=0,kt.push(s.COLOR_ATTACHMENT0+Mt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(kt.push(Z),D.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pt)for(let Mt=0;Mt<w.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Mt]);const Zt=n.get(w[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Et(P){return Math.min(i.maxSamples,P.samples)}function Dt(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function gt(P){const w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function $t(P,w){const z=P.colorSpace,J=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Fi&&z!==In&&(ee.getTransfer(z)===le?(J!==rn||tt!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Pt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Dt}function f0(s,t){function e(n,i=In){let r;const a=ee.getTransfer(i);if(n===Tn)return s.UNSIGNED_BYTE;if(n===Wa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return s.BYTE;if(n===Hc)return s.SHORT;if(n===hs)return s.UNSIGNED_SHORT;if(n===Ha)return s.INT;if(n===Qn)return s.UNSIGNED_INT;if(n===ln)return s.FLOAT;if(n===Sn)return s.HALF_FLOAT;if(n===Xc)return s.ALPHA;if(n===qc)return s.RGB;if(n===rn)return s.RGBA;if(n===Yc)return s.LUMINANCE;if(n===$c)return s.LUMINANCE_ALPHA;if(n===Ai)return s.DEPTH_COMPONENT;if(n===Ni)return s.DEPTH_STENCIL;if(n===qa)return s.RED;if(n===Ya)return s.RED_INTEGER;if(n===Kc)return s.RG;if(n===$a)return s.RG_INTEGER;if(n===Ka)return s.RGBA_INTEGER;if(n===$s||n===Ks||n===js||n===Zs)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ha||n===ua||n===da||n===fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pa||n===ma)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ga)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_a||n===va||n===xa||n===Ma||n===ya||n===Sa||n===wa||n===ba||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Pa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_a)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===va)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ta)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ca)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ra)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Js||n===La||n===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Js)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Da||n===Ua||n===Na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Js)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ui?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const p0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m0=`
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

}`;class g0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ie,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:p0,fragmentShader:m0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new I(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _0 extends Vi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,p=null,m=null,g=null;const _=new g0,h=e.getContextAttributes();let f=null,v=null;const S=[],x=[],b=new st;let E=null;const C=new ke;C.viewport=new he;const A=new ke;A.viewport=new he;const M=[C,A],y=new Fu;let R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Y=S[K];return Y===void 0&&(Y=new Nr,S[K]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(K){let Y=S[K];return Y===void 0&&(Y=new Nr,S[K]=Y),Y.getGripSpace()},this.getHand=function(K){let Y=S[K];return Y===void 0&&(Y=new Nr,S[K]=Y),Y.getHandSpace()};function B(K){const Y=x.indexOf(K.inputSource);if(Y===-1)return;const ot=S[Y];ot!==void 0&&(ot.update(K.inputSource,K.frame,l||a),ot.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",G);for(let K=0;K<S.length;K++){const Y=x[K];Y!==null&&(x[K]=null,S[K].disconnect(Y))}R=null,U=null,_.reset(),t.setRenderTarget(f),m=null,p=null,d=null,i=null,v=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",k),i.addEventListener("inputsourceschange",G),h.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(b),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,rt=null,Tt=null;h.depth&&(Tt=h.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=h.stencil?Ni:Ai,rt=h.stencil?Ui:Qn);const qt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};d=new XRWebGLBinding(i,e),p=d.createProjectionLayer(qt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new an(p.textureWidth,p.textureHeight,{format:rn,type:Tn,depthTexture:new dl(p.textureWidth,p.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:h.stencil,colorSpace:t.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ot={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new an(m.framebufferWidth,m.framebufferHeight,{format:rn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(K){for(let Y=0;Y<K.removed.length;Y++){const ot=K.removed[Y],rt=x.indexOf(ot);rt>=0&&(x[rt]=null,S[rt].disconnect(ot))}for(let Y=0;Y<K.added.length;Y++){const ot=K.added[Y];let rt=x.indexOf(ot);if(rt===-1){for(let qt=0;qt<S.length;qt++)if(qt>=x.length){x.push(ot),rt=qt;break}else if(x[qt]===null){x[qt]=ot,rt=qt;break}if(rt===-1)break}const Tt=S[rt];Tt&&Tt.connect(ot)}}const q=new L,j=new L;function W(K,Y,ot){q.setFromMatrixPosition(Y.matrixWorld),j.setFromMatrixPosition(ot.matrixWorld);const rt=q.distanceTo(j),Tt=Y.projectionMatrix.elements,qt=ot.projectionMatrix.elements,Pt=Tt[14]/(Tt[10]-1),re=Tt[14]/(Tt[10]+1),ae=(Tt[9]+1)/Tt[5],kt=(Tt[9]-1)/Tt[5],D=(Tt[8]-1)/Tt[0],lt=(qt[8]+1)/qt[0],Et=Pt*D,Dt=Pt*lt,gt=rt/(-D+lt),$t=gt*-D;if(Y.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX($t),K.translateZ(gt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Tt[10]===-1)K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const vt=Pt+gt,P=re+gt,w=Et-$t,z=Dt+(rt-$t),J=ae*re/P*vt,tt=kt*re/P*vt;K.projectionMatrix.makePerspective(w,z,J,tt,vt,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function et(K,Y){Y===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Y.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let Y=K.near,ot=K.far;_.texture!==null&&(_.depthNear>0&&(Y=_.depthNear),_.depthFar>0&&(ot=_.depthFar)),y.near=A.near=C.near=Y,y.far=A.far=C.far=ot,(R!==y.near||U!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,U=y.far),C.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,y.layers.mask=C.layers.mask|A.layers.mask;const rt=K.parent,Tt=y.cameras;et(y,rt);for(let qt=0;qt<Tt.length;qt++)et(Tt[qt],rt);Tt.length===2?W(y,C,A):y.projectionMatrix.copy(C.projectionMatrix),nt(K,y,rt)};function nt(K,Y,ot){ot===null?K.matrix.copy(Y.matrixWorld):(K.matrix.copy(ot.matrixWorld),K.matrix.invert(),K.matrix.multiply(Y.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Oi*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ct=null;function Ut(K,Y){if(u=Y.getViewerPose(l||a),g=Y,u!==null){const ot=u.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let rt=!1;ot.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let Pt=0;Pt<ot.length;Pt++){const re=ot[Pt];let ae=null;if(m!==null)ae=m.getViewport(re);else{const D=d.getViewSubImage(p,re);ae=D.viewport,Pt===0&&(t.setRenderTargetTextures(v,D.colorTexture,p.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(v))}let kt=M[Pt];kt===void 0&&(kt=new ke,kt.layers.enable(Pt),kt.viewport=new he,M[Pt]=kt),kt.matrix.fromArray(re.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(re.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(ae.x,ae.y,ae.width,ae.height),Pt===0&&(y.matrix.copy(kt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(kt)}const Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const Pt=d.getDepthInformation(ot[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,i.renderState)}}for(let ot=0;ot<S.length;ot++){const rt=x[ot],Tt=S[ot];rt!==null&&Tt!==void 0&&Tt.update(rt,Y,l||a)}ct&&ct(K,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const Yt=new xl;Yt.setAnimationLoop(Ut),this.setAnimationLoop=function(K){ct=K},this.dispose=function(){}}}const qn=new un,v0=new se;function x0(s,t){function e(h,f){h.matrixAutoUpdate===!0&&h.updateMatrix(),f.value.copy(h.matrix)}function n(h,f){f.color.getRGB(h.fogColor.value,rl(s)),f.isFog?(h.fogNear.value=f.near,h.fogFar.value=f.far):f.isFogExp2&&(h.fogDensity.value=f.density)}function i(h,f,v,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(h,f):f.isMeshToonMaterial?(r(h,f),d(h,f)):f.isMeshPhongMaterial?(r(h,f),u(h,f)):f.isMeshStandardMaterial?(r(h,f),p(h,f),f.isMeshPhysicalMaterial&&m(h,f,x)):f.isMeshMatcapMaterial?(r(h,f),g(h,f)):f.isMeshDepthMaterial?r(h,f):f.isMeshDistanceMaterial?(r(h,f),_(h,f)):f.isMeshNormalMaterial?r(h,f):f.isLineBasicMaterial?(a(h,f),f.isLineDashedMaterial&&o(h,f)):f.isPointsMaterial?c(h,f,v,S):f.isSpriteMaterial?l(h,f):f.isShadowMaterial?(h.color.value.copy(f.color),h.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(h,f){h.opacity.value=f.opacity,f.color&&h.diffuse.value.copy(f.color),f.emissive&&h.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(h.map.value=f.map,e(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,e(f.alphaMap,h.alphaMapTransform)),f.bumpMap&&(h.bumpMap.value=f.bumpMap,e(f.bumpMap,h.bumpMapTransform),h.bumpScale.value=f.bumpScale,f.side===Le&&(h.bumpScale.value*=-1)),f.normalMap&&(h.normalMap.value=f.normalMap,e(f.normalMap,h.normalMapTransform),h.normalScale.value.copy(f.normalScale),f.side===Le&&h.normalScale.value.negate()),f.displacementMap&&(h.displacementMap.value=f.displacementMap,e(f.displacementMap,h.displacementMapTransform),h.displacementScale.value=f.displacementScale,h.displacementBias.value=f.displacementBias),f.emissiveMap&&(h.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,h.emissiveMapTransform)),f.specularMap&&(h.specularMap.value=f.specularMap,e(f.specularMap,h.specularMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest);const v=t.get(f),S=v.envMap,x=v.envMapRotation;S&&(h.envMap.value=S,qn.copy(x),qn.x*=-1,qn.y*=-1,qn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),h.envMapRotation.value.setFromMatrix4(v0.makeRotationFromEuler(qn)),h.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=f.reflectivity,h.ior.value=f.ior,h.refractionRatio.value=f.refractionRatio),f.lightMap&&(h.lightMap.value=f.lightMap,h.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,h.lightMapTransform)),f.aoMap&&(h.aoMap.value=f.aoMap,h.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,h.aoMapTransform))}function a(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,f.map&&(h.map.value=f.map,e(f.map,h.mapTransform))}function o(h,f){h.dashSize.value=f.dashSize,h.totalSize.value=f.dashSize+f.gapSize,h.scale.value=f.scale}function c(h,f,v,S){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.size.value=f.size*v,h.scale.value=S*.5,f.map&&(h.map.value=f.map,e(f.map,h.uvTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,e(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function l(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.rotation.value=f.rotation,f.map&&(h.map.value=f.map,e(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,e(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function u(h,f){h.specular.value.copy(f.specular),h.shininess.value=Math.max(f.shininess,1e-4)}function d(h,f){f.gradientMap&&(h.gradientMap.value=f.gradientMap)}function p(h,f){h.metalness.value=f.metalness,f.metalnessMap&&(h.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,h.metalnessMapTransform)),h.roughness.value=f.roughness,f.roughnessMap&&(h.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,h.roughnessMapTransform)),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)}function m(h,f,v){h.ior.value=f.ior,f.sheen>0&&(h.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),h.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(h.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,h.sheenColorMapTransform)),f.sheenRoughnessMap&&(h.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,h.sheenRoughnessMapTransform))),f.clearcoat>0&&(h.clearcoat.value=f.clearcoat,h.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(h.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,h.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(h.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Le&&h.clearcoatNormalScale.value.negate())),f.dispersion>0&&(h.dispersion.value=f.dispersion),f.iridescence>0&&(h.iridescence.value=f.iridescence,h.iridescenceIOR.value=f.iridescenceIOR,h.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(h.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,h.iridescenceMapTransform)),f.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),f.transmission>0&&(h.transmission.value=f.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(h.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,h.transmissionMapTransform)),h.thickness.value=f.thickness,f.thicknessMap&&(h.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=f.attenuationDistance,h.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(h.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(h.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=f.specularIntensity,h.specularColor.value.copy(f.specularColor),f.specularColorMap&&(h.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,h.specularColorMapTransform)),f.specularIntensityMap&&(h.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,f){f.matcap&&(h.matcap.value=f.matcap)}function _(h,f){const v=t.get(f).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function M0(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){const x=S.program;n.uniformBlockBinding(v,x)}function l(v,S){let x=i[v.id];x===void 0&&(g(v),x=u(v),i[v.id]=x,v.addEventListener("dispose",h));const b=S.program;n.updateUBOMapping(v,b);const E=t.render.frame;r[v.id]!==E&&(p(v),r[v.id]=E)}function u(v){const S=d();v.__bindingPointIndex=S;const x=s.createBuffer(),b=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,b,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,x),x}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const S=i[v.id],x=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,C=x.length;E<C;E++){const A=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,y=A.length;M<y;M++){const R=A[M];if(m(R,E,M,b)===!0){const U=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let k=0;for(let G=0;G<B.length;G++){const q=B[G],j=_(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,U+k,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(v,S,x,b){const E=v.value,C=S+"_"+x;if(b[C]===void 0)return typeof E=="number"||typeof E=="boolean"?b[C]=E:b[C]=E.clone(),!0;{const A=b[C];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return b[C]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(v){const S=v.uniforms;let x=0;const b=16;for(let C=0,A=S.length;C<A;C++){const M=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,R=M.length;y<R;y++){const U=M[y],B=Array.isArray(U.value)?U.value:[U.value];for(let k=0,G=B.length;k<G;k++){const q=B[k],j=_(q),W=x%b,et=W%j.boundary,nt=W+et;x+=et,nt!==0&&b-nt<j.storage&&(x+=b-nt),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=j.storage}}}const E=x%b;return E>0&&(x+=b-E),v.__size=x,v.__cache={},this}function _(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function h(v){const S=v.target;S.removeEventListener("dispose",h);const x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function f(){for(const v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:c,update:l,dispose:f}}class y0{constructor(t={}){const{canvas:e=Fh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let h=null,f=null;const v=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=Nn,this.toneMappingExposure=1;const x=this;let b=!1,E=0,C=0,A=null,M=-1,y=null;const R=new he,U=new he;let B=null;const k=new At(0);let G=0,q=e.width,j=e.height,W=1,et=null,nt=null;const ct=new he(0,0,q,j),Ut=new he(0,0,q,j);let Yt=!1;const K=new to;let Y=!1,ot=!1;this.transmissionResolutionScale=1;const rt=new se,Tt=new se,qt=new L,Pt=new he,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function kt(){return A===null?W:1}let D=n;function lt(T,F){return e.getContext(T,F)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ga}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",mt,!1),D===null){const F="webgl2";if(D=lt(F,T),D===null)throw lt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Et,Dt,gt,$t,vt,P,w,z,J,tt,Z,Rt,pt,Mt,Zt,at,St,Nt,Ft,wt,jt,Ht,ue,N;function dt(){Et=new Lp(D),Et.init(),Ht=new f0(D,Et),Dt=new bp(D,Et,t,Ht),gt=new u0(D,Et),Dt.reverseDepthBuffer&&p&&gt.buffers.depth.setReversed(!0),$t=new Up(D),vt=new Jm,P=new d0(D,Et,gt,vt,Dt,Ht,$t),w=new Ep(x),z=new Pp(x),J=new ku(D),ue=new Sp(D,J),tt=new Ip(D,J,$t,ue),Z=new Fp(D,tt,J,$t),Ft=new Np(D,Dt,P),at=new Tp(vt),Rt=new Zm(x,w,z,Et,Dt,ue,at),pt=new x0(x,vt),Mt=new t0,Zt=new a0(Et),Nt=new yp(x,w,z,gt,Z,m,c),St=new l0(x,Z,Dt),N=new M0(D,$t,Dt,gt),wt=new wp(D,Et,$t),jt=new Dp(D,Et,$t),$t.programs=Rt.programs,x.capabilities=Dt,x.extensions=Et,x.properties=vt,x.renderLists=Mt,x.shadowMap=St,x.state=gt,x.info=$t}dt();const $=new _0(x,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(q,j,!1))},this.getSize=function(T){return T.set(q,j)},this.setSize=function(T,F,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,j=F,e.width=Math.floor(T*W),e.height=Math.floor(F*W),V===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(q*W,j*W).floor()},this.setDrawingBufferSize=function(T,F,V){q=T,j=F,W=V,e.width=Math.floor(T*V),e.height=Math.floor(F*V),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(ct)},this.setViewport=function(T,F,V,H){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,F,V,H),gt.viewport(R.copy(ct).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Ut)},this.setScissor=function(T,F,V,H){T.isVector4?Ut.set(T.x,T.y,T.z,T.w):Ut.set(T,F,V,H),gt.scissor(U.copy(Ut).multiplyScalar(W).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(T){gt.setScissorTest(Yt=T)},this.setOpaqueSort=function(T){et=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,V=!0){let H=0;if(T){let O=!1;if(A!==null){const it=A.texture.format;O=it===Ka||it===$a||it===Ya}if(O){const it=A.texture.type,ft=it===Tn||it===Qn||it===hs||it===Ui||it===Wa||it===Xa,xt=Nt.getClearColor(),bt=Nt.getClearAlpha(),Ot=xt.r,Bt=xt.g,Lt=xt.b;ft?(g[0]=Ot,g[1]=Bt,g[2]=Lt,g[3]=bt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ot,_[1]=Bt,_[2]=Lt,_[3]=bt,D.clearBufferiv(D.COLOR,0,_))}else H|=D.COLOR_BUFFER_BIT}F&&(H|=D.DEPTH_BUFFER_BIT),V&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Nt.dispose(),Mt.dispose(),Zt.dispose(),vt.dispose(),w.dispose(),z.dispose(),Z.dispose(),ue.dispose(),N.dispose(),Rt.dispose(),$.dispose(),$.removeEventListener("sessionstart",lo),$.removeEventListener("sessionend",ho),kn.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const T=$t.autoReset,F=St.enabled,V=St.autoUpdate,H=St.needsUpdate,O=St.type;dt(),$t.autoReset=T,St.enabled=F,St.autoUpdate=V,St.needsUpdate=H,St.type=O}function mt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function zt(T){const F=T.target;F.removeEventListener("dispose",zt),me(F)}function me(T){Ee(T),vt.remove(T)}function Ee(T){const F=vt.get(T).programs;F!==void 0&&(F.forEach(function(V){Rt.releaseProgram(V)}),T.isShaderMaterial&&Rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,V,H,O,it){F===null&&(F=re);const ft=O.isMesh&&O.matrixWorld.determinant()<0,xt=Rl(T,F,V,H,O);gt.setMaterial(H,ft);let bt=V.index,Ot=1;if(H.wireframe===!0){if(bt=tt.getWireframeAttribute(V),bt===void 0)return;Ot=2}const Bt=V.drawRange,Lt=V.attributes.position;let Jt=Bt.start*Ot,ne=(Bt.start+Bt.count)*Ot;it!==null&&(Jt=Math.max(Jt,it.start*Ot),ne=Math.min(ne,(it.start+it.count)*Ot)),bt!==null?(Jt=Math.max(Jt,0),ne=Math.min(ne,bt.count)):Lt!=null&&(Jt=Math.max(Jt,0),ne=Math.min(ne,Lt.count));const _e=ne-Jt;if(_e<0||_e===1/0)return;ue.setup(O,H,xt,V,bt);let ge,te=wt;if(bt!==null&&(ge=J.get(bt),te=jt,te.setIndex(ge)),O.isMesh)H.wireframe===!0?(gt.setLineWidth(H.wireframeLinewidth*kt()),te.setMode(D.LINES)):te.setMode(D.TRIANGLES);else if(O.isLine){let It=H.linewidth;It===void 0&&(It=1),gt.setLineWidth(It*kt()),O.isLineSegments?te.setMode(D.LINES):O.isLineLoop?te.setMode(D.LINE_LOOP):te.setMode(D.LINE_STRIP)}else O.isPoints?te.setMode(D.POINTS):O.isSprite&&te.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Yn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))te.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const It=O._multiDrawStarts,we=O._multiDrawCounts,ie=O._multiDrawCount,Je=bt?J.get(bt).bytesPerElement:1,ni=vt.get(H).currentProgram.getUniforms();for(let Ve=0;Ve<ie;Ve++)ni.setValue(D,"_gl_DrawID",Ve),te.render(It[Ve]/Je,we[Ve])}else if(O.isInstancedMesh)te.renderInstances(Jt,_e,O.count);else if(V.isInstancedBufferGeometry){const It=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,we=Math.min(V.instanceCount,It);te.renderInstances(Jt,_e,we)}else te.render(Jt,_e)};function oe(T,F,V){T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=Le,T.needsUpdate=!0,ms(T,F,V),T.side=Fn,T.needsUpdate=!0,ms(T,F,V),T.side=Pe):ms(T,F,V)}this.compile=function(T,F,V=null){V===null&&(V=T),f=Zt.get(V),f.init(F),S.push(f),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),T!==V&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const H=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const it=O.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){const xt=it[ft];oe(xt,V,O),H.add(xt)}else oe(it,V,O),H.add(it)}),f=S.pop(),H},this.compileAsync=function(T,F,V=null){const H=this.compile(T,F,V);return new Promise(O=>{function it(){if(H.forEach(function(ft){vt.get(ft).currentProgram.isReady()&&H.delete(ft)}),H.size===0){O(T);return}setTimeout(it,10)}Et.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Ze=null;function fn(T){Ze&&Ze(T)}function lo(){kn.stop()}function ho(){kn.start()}const kn=new xl;kn.setAnimationLoop(fn),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(T){Ze=T,$.setAnimationLoop(T),T===null?kn.stop():kn.start()},$.addEventListener("sessionstart",lo),$.addEventListener("sessionend",ho),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,F,A),f=Zt.get(T,S.length),f.init(F),S.push(f),Tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K.setFromProjectionMatrix(Tt),ot=this.localClippingEnabled,Y=at.init(this.clippingPlanes,ot),h=Mt.get(T,v.length),h.init(),v.push(h),$.enabled===!0&&$.isPresenting===!0){const it=x.xr.getDepthSensingMesh();it!==null&&fr(it,F,-1/0,x.sortObjects)}fr(T,F,0,x.sortObjects),h.finish(),x.sortObjects===!0&&h.sort(et,nt),ae=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ae&&Nt.addToRenderList(h,T),this.info.render.frame++,Y===!0&&at.beginShadows();const V=f.state.shadowsArray;St.render(V,T,F),Y===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=h.opaque,O=h.transmissive;if(f.setupLights(),F.isArrayCamera){const it=F.cameras;if(O.length>0)for(let ft=0,xt=it.length;ft<xt;ft++){const bt=it[ft];fo(H,O,T,bt)}ae&&Nt.render(T);for(let ft=0,xt=it.length;ft<xt;ft++){const bt=it[ft];uo(h,T,bt,bt.viewport)}}else O.length>0&&fo(H,O,T,F),ae&&Nt.render(T),uo(h,T,F);A!==null&&C===0&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(x,T,F),ue.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(f=S[S.length-1],Y===!0&&at.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?h=v[v.length-1]:h=null};function fr(T,F,V,H){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){H&&Pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Tt);const ft=Z.update(T),xt=T.material;xt.visible&&h.push(T,ft,xt,V,Pt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){const ft=Z.update(T),xt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pt.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Pt.copy(ft.boundingSphere.center)),Pt.applyMatrix4(T.matrixWorld).applyMatrix4(Tt)),Array.isArray(xt)){const bt=ft.groups;for(let Ot=0,Bt=bt.length;Ot<Bt;Ot++){const Lt=bt[Ot],Jt=xt[Lt.materialIndex];Jt&&Jt.visible&&h.push(T,ft,Jt,V,Pt.z,Lt)}}else xt.visible&&h.push(T,ft,xt,V,Pt.z,null)}}const it=T.children;for(let ft=0,xt=it.length;ft<xt;ft++)fr(it[ft],F,V,H)}function uo(T,F,V,H){const O=T.opaque,it=T.transmissive,ft=T.transparent;f.setupLightsView(V),Y===!0&&at.setGlobalState(x.clippingPlanes,V),H&&gt.viewport(R.copy(H)),O.length>0&&ps(O,F,V),it.length>0&&ps(it,F,V),ft.length>0&&ps(ft,F,V),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function fo(T,F,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new an(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?Sn:Tn,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const it=f.state.transmissionRenderTarget[H.id],ft=H.viewport||R;it.setSize(ft.z*x.transmissionResolutionScale,ft.w*x.transmissionResolutionScale);const xt=x.getRenderTarget();x.setRenderTarget(it),x.getClearColor(k),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),ae&&Nt.render(V);const bt=x.toneMapping;x.toneMapping=Nn;const Ot=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),Y===!0&&at.setGlobalState(x.clippingPlanes,H),ps(T,V,H),P.updateMultisampleRenderTarget(it),P.updateRenderTargetMipmap(it),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Lt=0,Jt=F.length;Lt<Jt;Lt++){const ne=F[Lt],_e=ne.object,ge=ne.geometry,te=ne.material,It=ne.group;if(te.side===Pe&&_e.layers.test(H.layers)){const we=te.side;te.side=Le,te.needsUpdate=!0,po(_e,V,H,ge,te,It),te.side=we,te.needsUpdate=!0,Bt=!0}}Bt===!0&&(P.updateMultisampleRenderTarget(it),P.updateRenderTargetMipmap(it))}x.setRenderTarget(xt),x.setClearColor(k,G),Ot!==void 0&&(H.viewport=Ot),x.toneMapping=bt}function ps(T,F,V){const H=F.isScene===!0?F.overrideMaterial:null;for(let O=0,it=T.length;O<it;O++){const ft=T[O],xt=ft.object,bt=ft.geometry,Ot=H===null?ft.material:H,Bt=ft.group;xt.layers.test(V.layers)&&po(xt,F,V,bt,Ot,Bt)}}function po(T,F,V,H,O,it){T.onBeforeRender(x,F,V,H,O,it),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(x,F,V,H,T,it),O.transparent===!0&&O.side===Pe&&O.forceSinglePass===!1?(O.side=Le,O.needsUpdate=!0,x.renderBufferDirect(V,F,H,O,T,it),O.side=Fn,O.needsUpdate=!0,x.renderBufferDirect(V,F,H,O,T,it),O.side=Pe):x.renderBufferDirect(V,F,H,O,T,it),T.onAfterRender(x,F,V,H,O,it)}function ms(T,F,V){F.isScene!==!0&&(F=re);const H=vt.get(T),O=f.state.lights,it=f.state.shadowsArray,ft=O.state.version,xt=Rt.getParameters(T,O.state,it,F,V),bt=Rt.getProgramCacheKey(xt);let Ot=H.programs;H.environment=T.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(T.isMeshStandardMaterial?z:w).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",zt),Ot=new Map,H.programs=Ot);let Bt=Ot.get(bt);if(Bt!==void 0){if(H.currentProgram===Bt&&H.lightsStateVersion===ft)return go(T,xt),Bt}else xt.uniforms=Rt.getUniforms(T),T.onBeforeCompile(xt,x),Bt=Rt.acquireProgram(xt,bt),Ot.set(bt,Bt),H.uniforms=xt.uniforms;const Lt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=at.uniform),go(T,xt),H.needsLights=Ll(T),H.lightsStateVersion=ft,H.needsLights&&(Lt.ambientLightColor.value=O.state.ambient,Lt.lightProbe.value=O.state.probe,Lt.directionalLights.value=O.state.directional,Lt.directionalLightShadows.value=O.state.directionalShadow,Lt.spotLights.value=O.state.spot,Lt.spotLightShadows.value=O.state.spotShadow,Lt.rectAreaLights.value=O.state.rectArea,Lt.ltc_1.value=O.state.rectAreaLTC1,Lt.ltc_2.value=O.state.rectAreaLTC2,Lt.pointLights.value=O.state.point,Lt.pointLightShadows.value=O.state.pointShadow,Lt.hemisphereLights.value=O.state.hemi,Lt.directionalShadowMap.value=O.state.directionalShadowMap,Lt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Lt.spotShadowMap.value=O.state.spotShadowMap,Lt.spotLightMatrix.value=O.state.spotLightMatrix,Lt.spotLightMap.value=O.state.spotLightMap,Lt.pointShadowMap.value=O.state.pointShadowMap,Lt.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Bt,H.uniformsList=null,Bt}function mo(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Qs.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function go(T,F){const V=vt.get(T);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Rl(T,F,V,H,O){F.isScene!==!0&&(F=re),P.resetTextureUnits();const it=F.fog,ft=H.isMeshStandardMaterial?F.environment:null,xt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Fi,bt=(H.isMeshStandardMaterial?z:w).get(H.envMap||ft),Ot=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Bt=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!V.morphAttributes.position,Jt=!!V.morphAttributes.normal,ne=!!V.morphAttributes.color;let _e=Nn;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(_e=x.toneMapping);const ge=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,te=ge!==void 0?ge.length:0,It=vt.get(H),we=f.state.lights;if(Y===!0&&(ot===!0||T!==y)){const De=T===y&&H.id===M;at.setState(H,T,De)}let ie=!1;H.version===It.__version?(It.needsLights&&It.lightsStateVersion!==we.state.version||It.outputColorSpace!==xt||O.isBatchedMesh&&It.batching===!1||!O.isBatchedMesh&&It.batching===!0||O.isBatchedMesh&&It.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&It.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&It.instancing===!1||!O.isInstancedMesh&&It.instancing===!0||O.isSkinnedMesh&&It.skinning===!1||!O.isSkinnedMesh&&It.skinning===!0||O.isInstancedMesh&&It.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&It.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&It.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&It.instancingMorph===!1&&O.morphTexture!==null||It.envMap!==bt||H.fog===!0&&It.fog!==it||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==at.numPlanes||It.numIntersection!==at.numIntersection)||It.vertexAlphas!==Ot||It.vertexTangents!==Bt||It.morphTargets!==Lt||It.morphNormals!==Jt||It.morphColors!==ne||It.toneMapping!==_e||It.morphTargetsCount!==te)&&(ie=!0):(ie=!0,It.__version=H.version);let Je=It.currentProgram;ie===!0&&(Je=ms(H,F,O));let ni=!1,Ve=!1,Hi=!1;const de=Je.getUniforms(),Ye=It.uniforms;if(gt.useProgram(Je.program)&&(ni=!0,Ve=!0,Hi=!0),H.id!==M&&(M=H.id,Ve=!0),ni||y!==T){gt.buffers.depth.getReversed()?(rt.copy(T.projectionMatrix),Bh(rt),kh(rt),de.setValue(D,"projectionMatrix",rt)):de.setValue(D,"projectionMatrix",T.projectionMatrix),de.setValue(D,"viewMatrix",T.matrixWorldInverse);const Be=de.map.cameraPosition;Be!==void 0&&Be.setValue(D,qt.setFromMatrixPosition(T.matrixWorld)),Dt.logarithmicDepthBuffer&&de.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&de.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Ve=!0,Hi=!0)}if(O.isSkinnedMesh){de.setOptional(D,O,"bindMatrix"),de.setOptional(D,O,"bindMatrixInverse");const De=O.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),de.setValue(D,"boneTexture",De.boneTexture,P))}O.isBatchedMesh&&(de.setOptional(D,O,"batchingTexture"),de.setValue(D,"batchingTexture",O._matricesTexture,P),de.setOptional(D,O,"batchingIdTexture"),de.setValue(D,"batchingIdTexture",O._indirectTexture,P),de.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&de.setValue(D,"batchingColorTexture",O._colorsTexture,P));const $e=V.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&Ft.update(O,V,Je),(Ve||It.receiveShadow!==O.receiveShadow)&&(It.receiveShadow=O.receiveShadow,de.setValue(D,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ye.envMap.value=bt,Ye.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(Ye.envMapIntensity.value=F.environmentIntensity),Ve&&(de.setValue(D,"toneMappingExposure",x.toneMappingExposure),It.needsLights&&Pl(Ye,Hi),it&&H.fog===!0&&pt.refreshFogUniforms(Ye,it),pt.refreshMaterialUniforms(Ye,H,W,j,f.state.transmissionRenderTarget[T.id]),Qs.upload(D,mo(It),Ye,P)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Qs.upload(D,mo(It),Ye,P),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&de.setValue(D,"center",O.center),de.setValue(D,"modelViewMatrix",O.modelViewMatrix),de.setValue(D,"normalMatrix",O.normalMatrix),de.setValue(D,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const De=H.uniformsGroups;for(let Be=0,pr=De.length;Be<pr;Be++){const zn=De[Be];N.update(zn,Je),N.bind(zn,Je)}}return Je}function Pl(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Ll(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,F,V){vt.get(T.texture).__webglTexture=F,vt.get(T.depthTexture).__webglTexture=V;const H=vt.get(T);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const V=vt.get(T);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const Il=D.createFramebuffer();this.setRenderTarget=function(T,F=0,V=0){A=T,E=F,C=V;let H=!0,O=null,it=!1,ft=!1;if(T){const bt=vt.get(T);if(bt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(bt.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(bt.__hasExternalTextures)P.rebindTextures(T,vt.get(T.texture).__webglTexture,vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Lt=T.depthTexture;if(bt.__boundDepthTexture!==Lt){if(Lt!==null&&vt.has(Lt)&&(T.width!==Lt.image.width||T.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Ot=T.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(ft=!0);const Bt=vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[F])?O=Bt[F][V]:O=Bt[F],it=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?O=vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?O=Bt[V]:O=Bt,R.copy(T.viewport),U.copy(T.scissor),B=T.scissorTest}else R.copy(ct).multiplyScalar(W).floor(),U.copy(Ut).multiplyScalar(W).floor(),B=Yt;if(V!==0&&(O=Il),gt.bindFramebuffer(D.FRAMEBUFFER,O)&&H&&gt.drawBuffers(T,O),gt.viewport(R),gt.scissor(U),gt.setScissorTest(B),it){const bt=vt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,bt.__webglTexture,V)}else if(ft){const bt=vt.get(T.texture),Ot=F;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.__webglTexture,V,Ot)}else if(T!==null&&V!==0){const bt=vt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bt.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(T,F,V,H,O,it,ft){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(xt=xt[ft]),xt){gt.bindFramebuffer(D.FRAMEBUFFER,xt);try{const bt=T.texture,Ot=bt.format,Bt=bt.type;if(!Dt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-H&&V>=0&&V<=T.height-O&&D.readPixels(F,V,H,O,Ht.convert(Ot),Ht.convert(Bt),it)}finally{const bt=A!==null?vt.get(A).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(T,F,V,H,O,it,ft){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(xt=xt[ft]),xt){const bt=T.texture,Ot=bt.format,Bt=bt.type;if(!Dt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-H&&V>=0&&V<=T.height-O){gt.bindFramebuffer(D.FRAMEBUFFER,xt);const Lt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Lt),D.bufferData(D.PIXEL_PACK_BUFFER,it.byteLength,D.STREAM_READ),D.readPixels(F,V,H,O,Ht.convert(Ot),Ht.convert(Bt),0);const Jt=A!==null?vt.get(A).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,Jt);const ne=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Oh(D,ne,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Lt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,it),D.deleteBuffer(Lt),D.deleteSync(ne),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,V=0){T.isTexture!==!0&&(Yn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const H=Math.pow(2,-V),O=Math.floor(T.image.width*H),it=Math.floor(T.image.height*H),ft=F!==null?F.x:0,xt=F!==null?F.y:0;P.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,ft,xt,O,it),gt.unbindTexture()};const Dl=D.createFramebuffer(),Ul=D.createFramebuffer();this.copyTextureToTexture=function(T,F,V=null,H=null,O=0,it=null){T.isTexture!==!0&&(Yn("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1],F=arguments[2],it=arguments[3]||0,V=null),it===null&&(O!==0?(Yn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=O,O=0):it=0);let ft,xt,bt,Ot,Bt,Lt,Jt,ne,_e;const ge=T.isCompressedTexture?T.mipmaps[it]:T.image;if(V!==null)ft=V.max.x-V.min.x,xt=V.max.y-V.min.y,bt=V.isBox3?V.max.z-V.min.z:1,Ot=V.min.x,Bt=V.min.y,Lt=V.isBox3?V.min.z:0;else{const $e=Math.pow(2,-O);ft=Math.floor(ge.width*$e),xt=Math.floor(ge.height*$e),T.isDataArrayTexture?bt=ge.depth:T.isData3DTexture?bt=Math.floor(ge.depth*$e):bt=1,Ot=0,Bt=0,Lt=0}H!==null?(Jt=H.x,ne=H.y,_e=H.z):(Jt=0,ne=0,_e=0);const te=Ht.convert(F.format),It=Ht.convert(F.type);let we;F.isData3DTexture?(P.setTexture3D(F,0),we=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),we=D.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),we=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const ie=D.getParameter(D.UNPACK_ROW_LENGTH),Je=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ni=D.getParameter(D.UNPACK_SKIP_PIXELS),Ve=D.getParameter(D.UNPACK_SKIP_ROWS),Hi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ge.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,Bt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Lt);const de=T.isDataArrayTexture||T.isData3DTexture,Ye=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const $e=vt.get(T),De=vt.get(F),Be=vt.get($e.__renderTarget),pr=vt.get(De.__renderTarget);gt.bindFramebuffer(D.READ_FRAMEBUFFER,Be.__webglFramebuffer),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,pr.__webglFramebuffer);for(let zn=0;zn<bt;zn++)de&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(T).__webglTexture,O,Lt+zn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(F).__webglTexture,it,_e+zn)),D.blitFramebuffer(Ot,Bt,ft,xt,Jt,ne,ft,xt,D.DEPTH_BUFFER_BIT,D.NEAREST);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||vt.has(T)){const $e=vt.get(T),De=vt.get(F);gt.bindFramebuffer(D.READ_FRAMEBUFFER,Dl),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ul);for(let Be=0;Be<bt;Be++)de?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$e.__webglTexture,O,Lt+Be):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$e.__webglTexture,O),Ye?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.__webglTexture,it,_e+Be):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,it),O!==0?D.blitFramebuffer(Ot,Bt,ft,xt,Jt,ne,ft,xt,D.COLOR_BUFFER_BIT,D.NEAREST):Ye?D.copyTexSubImage3D(we,it,Jt,ne,_e+Be,Ot,Bt,ft,xt):D.copyTexSubImage2D(we,it,Jt,ne,Ot,Bt,ft,xt);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ye?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(we,it,Jt,ne,_e,ft,xt,bt,te,It,ge.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(we,it,Jt,ne,_e,ft,xt,bt,te,ge.data):D.texSubImage3D(we,it,Jt,ne,_e,ft,xt,bt,te,It,ge):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,it,Jt,ne,ft,xt,te,It,ge.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,it,Jt,ne,ge.width,ge.height,te,ge.data):D.texSubImage2D(D.TEXTURE_2D,it,Jt,ne,ft,xt,te,It,ge);D.pixelStorei(D.UNPACK_ROW_LENGTH,ie),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Je),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ni),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Hi),it===0&&F.generateMipmaps&&D.generateMipmap(we),gt.unbindTexture()},this.copyTextureToTexture3D=function(T,F,V=null,H=null,O=0){return T.isTexture!==!0&&(Yn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,H=arguments[1]||null,T=arguments[2],F=arguments[3],O=arguments[4]||0),Yn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,V,H,O)},this.initRenderTarget=function(T){vt.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){E=0,C=0,A=null,gt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const bl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class fs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const S0=new ao(-1,1,1,-1,0,1);class w0 extends fe{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}}const b0=new w0;class Tl{constructor(t){this._mesh=new I(b0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,S0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class T0 extends fs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=sr.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Tl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Rc extends fs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class E0 extends fs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class A0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new T0(bl),this.copyPass.material.blending=yn,this.clock=new Ou}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Rc!==void 0&&(a instanceof Rc?n=!0:a instanceof E0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class C0 extends fs{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new At}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const R0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class zi extends fs{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new At(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,a,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const p=new an(r,a,{type:Sn});p.texture.name="UnrealBloomPass.h"+d,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const m=new an(r,a,{type:Sn});m.texture.name="UnrealBloomPass.v"+d,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}const o=R0;this.highPassUniforms=sr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new st(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=bl;this.copyUniforms=sr.clone(u.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:ls,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new At,this.oldClearAlpha=1,this.basic=new Te,this.fsQuad=new Tl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=zi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=zi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Fe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}zi.BlurDirectionX=new st(1,0);zi.BlurDirectionY=new st(0,1);class P0 extends cl{constructor(){super();const t=new ht;t.deleteAttribute("uv");const e=new X({side:Le}),n=new X,i=new cr(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new I(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new I(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new I(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new I(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new I(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const u=new I(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const d=new I(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const p=new I(t,Si(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);const m=new I(t,Si(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);const g=new I(t,Si(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new I(t,Si(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const h=new I(t,Si(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const f=new I(t,Si(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Si(s){const t=new Te;return t.color.setScalar(s),t}const cs=[{id:"copper",name:"Mystic Copper",hex:"#b0512a",accent:"#ecc596",seat:"#5f351d",rim:"#1f2328"},{id:"white",name:"Moonstone White",hex:"#dfdace",accent:"#8a6240",seat:"#472a19",rim:"#232629"},{id:"red",name:"Jasper Red",hex:"#921f25",accent:"#dab684",seat:"#3e2518",rim:"#1e2124"}],Pc={id:"full-story",code:"FULL STORY MODE",title:"The Last Letter to Kanchenjunga",durationLabel:"~3 HR FULL JOURNEY",location:"Batasia Loop → Ghoom → Happy Valley → Chowrasta → Hill Cart Rd → Tiger Hill",elevation:"2,120 m → 2,590 m",length:8400,roadWidth:8.8,trafficCount:16,seed:2026,totalPostcards:12,zones:[{at:0,name:"Batasia Loop",elev:"2,120 m",mood:"dawn",bikeHint:"jawa",note:"Dawn Whistle of the Toy Train"},{at:.17,name:"Ghoom Monastery",elev:"2,258 m",mood:"mist",bikeHint:"jawa",note:"Butter Lamps & Prayer Wheels"},{at:.34,name:"Happy Valley Tea Estate",elev:"2,040 m",mood:"mist",bikeHint:"mtb",note:"Rain Over Emerald Terraces"},{at:.54,name:"Chowrasta Mall Road",elev:"2,140 m",mood:"midday",bikeHint:"jawa",note:"Echoes of the Old Bazaar"},{at:.72,name:"Hill Cart Switchbacks",elev:"2,360 m",mood:"golden",bikeHint:"jawa",note:"Copper Light on Kanchenjunga"},{at:.87,name:"Tiger Hill Ridge",elev:"2,590 m",mood:"dusk",bikeHint:"jawa",note:"The Last Letter at Sunset"}],openingLine:{speaker:"aarav",text:"Five years away, and Darjeeling still smells of pine smoke and wet slate. Dada's wax-sealed letter has to reach Tiger Hill before the last light leaves Kanchenjunga."},beats:[{at:.015,speaker:"pema",duration:7,text:"Aarav? Tenzing Dada's boy! Take hot masala chai before you climb—listen to that toy train whistle echoing across Batasia Loop."},{at:.06,speaker:"aarav",duration:6.4,text:"The Jawa 42 Bobber settles right into the hairpins. Look at those Lung Ta prayer flags whipping hard against the dawn."},{at:.11,speaker:"pema",duration:6,text:"Watch the outer bend—last night's drizzle loosened a few slate boulders! Honk your horn if mountain goats wander onto the edge."},{at:.17,speaker:"lama",duration:6.8,text:"Welcome to Ghoom, young traveler. The morning butter lamps are warm. Let me read the first line stamped beneath Tenzing's wax seal…"},{at:.22,speaker:"lama",duration:7.2,text:"'When the bell tolls through the fog, follow the green terraces where my brother first planted tea.' Monsoon mist is thickening ahead—ride with calm hands."},{at:.28,speaker:"aarav",duration:6.4,text:"Raindrops streaking off the visor. You can press B anytime if you want to take the narrow tea-garden stretches on the Trail MTB."},{at:.34,speaker:"maya",duration:7,text:"Aarav! Happy Valley got soaked overnight. Watch for slick mud puddles, fallen pine logs, and wet slate rocks across the tea terraces."},{at:.4,speaker:"aarav",duration:6.2,text:"Smells like crushed tea leaves and wet cedar. Every ridge holds another piece of Dada's story."},{at:.46,speaker:"maya",duration:7.2,text:"In '68, the hillside gave way below Observatory Hill. Tenzing didn't just drive the DHR locomotive—he carried lantern warnings straight through the storm."},{at:.52,speaker:"maya",duration:6.4,text:"The rain's breaking above Chowrasta! Look up—there's blue sky opening behind the ridge."},{at:.57,speaker:"bikram",duration:6.8,text:"Ey, Aarav! Pull smooth past Mall Road—road crews left striped barricades and fresh speed breakers near the old clock tower bend."},{at:.63,speaker:"aarav",duration:6,text:"The bike feels alive on dry slate now. Every postcard I pick up has another handwriting note from Dada's railway logbook."},{at:.68,speaker:"bikram",duration:6.4,text:"You're hitting Hill Cart Road next. Steep climb, clean asphalt, and golden hour is rolling in early across the valley!"},{at:.74,speaker:"subba",duration:6.8,text:"Aarav—can you hear me over those twin exhausts? This is Mr. Subba up at Tiger Hill. Kanchenjunga just caught first copper light!"},{at:.79,speaker:"aarav",duration:6.2,text:"Never seen the mountains glow like that… rose gold over a sea of clouds. Twin pipes singing off the cliff wall."},{at:.85,speaker:"subba",duration:6.8,text:"Mind the evening Sumo taxis coming down fast with market crates! Watch the hairpin landslide markers above 2,400 metres."},{at:.9,speaker:"aarav",duration:6,text:"Alpenglow dusk settling across the Five Treasures. The observatory dome lanterns are glowing right up ahead."},{at:.95,speaker:"subba",duration:6.4,text:"Bring it home, Aarav. Your grandfather waited forty winters for this letter to reach the ridge."}],epilogue:{speaker:"subba",text:"Tenzing sealed this the morning the skies cleared after the great rains: 'Tell my grandson the mountains don't keep us small—they teach us how wide the world can be. Come back whenever the city makes you forget the sound of wind in the pines.' Look up, Aarav. Kanchenjunga is glowing for both of you."}},nn=[{id:"jawa",name:"Jawa 42 Bobber",short:"Jawa 42",spec:"334cc Cruiser · 165 km/h",maxSpeed:46,accel:16.8,boostAccel:24,snowGrip:.78,hasEngine:!0,pitchMul:1},{id:"himalayan",name:"Himalayan 450",short:"Himalayan 450",spec:"452cc Adventure · 178 km/h",maxSpeed:49.5,accel:18.2,boostAccel:26,snowGrip:.96,hasEngine:!0,pitchMul:.88},{id:"interceptor",name:"Interceptor 650",short:"Interceptor 650",spec:"648cc Twin · 205 km/h",maxSpeed:57,accel:21.5,boostAccel:30,snowGrip:.72,hasEngine:!0,pitchMul:1.24},{id:"mtb",name:"Trail MTB 29",short:"Trail MTB",spec:'29" Full-Susp · 100 km/h',maxSpeed:28,accel:9.8,boostAccel:14.5,snowGrip:.86,hasEngine:!1,pitchMul:1}],bi=[{id:"darjeeling",name:"Darjeeling",region:"West Bengal",subtitle:"Tea Gardens · Ghoom Bazaar · Kanchenjunga",altMin:1380,altMax:2590,roadLabel:"DARJEELING RIDGE",snow:0,seed:1881,hasTowns:!0,terrainPalette:{base:"#bfd0ac",edge:"#5f5440",mid:"#3f6934",high:"#223b26",far:"#34483f",treeColors:["#193722","#1f4328","#274f2d","#2c5832","#1c3c29"],bushColor:"#356129",peakRock:"#2d3a52",peakSnow:"#d4dde6",ridgeBot:"#213634",ridgeTop:"#3e5a49"}},{id:"manali",name:"Manali",region:"Himachal Pradesh",subtitle:"Solang Snow Highway · Deodar Pines · Rohtang Pass",altMin:2050,altMax:3978,roadLabel:"ROHTANG SNOW PASS",snow:1,seed:2050,hasTowns:!0,terrainPalette:{base:"#e4ecf2",edge:"#525b66",mid:"#cfdbe6",high:"#e7f0f8",far:"#9db1c4",treeColors:["#b9cad6","#cad9e4","#9fb3c2","#dce7ef","#8ea6b8"],bushColor:"#d9e5ee",peakRock:"#344358",peakSnow:"#eaf2f8",ridgeBot:"#46586e",ridgeTop:"#b7cad9"}},{id:"ladakh",name:"Ladakh",region:"Leh Highway",subtitle:"Khardung La 5,359 m · Ochre Canyons · Open Sky",altMin:3524,altMax:5359,roadLabel:"KHARDUNG LA PASS",snow:0,seed:5359,hasTowns:!1,terrainPalette:{base:"#d9bc94",edge:"#6b533b",mid:"#b58d60",high:"#8a684a",far:"#6b5d54",treeColors:["#6e6145","#5a523b","#7d6b4b","#524b38","#877250"],bushColor:"#7c6a4a",peakRock:"#634f44",peakSnow:"#e5ddd2",ridgeBot:"#4a3d34",ridgeTop:"#9c7d5e"}}],tr=[{id:"day",label:"DAY"},{id:"golden",label:"GOLDEN"},{id:"night",label:"NIGHT"}];function Lc(s="darjeeling",t="day"){const e=s==="manali",n=s==="ladakh";return t==="night"?{id:"night",label:e?"Snow Night · -4°C":n?"Starry Pass · -6°C":"Hill Night · 7°C",zenithColor:"#050b18",horizonColor:e?"#1a2d4a":"#142038",sunColor:"#a6c4f0",sunGlow:"#5278b0",sunDir:[-.45,.52,-.72],sunIntensity:e?.78:.56,ambientColor:e?"#2a3d5a":"#1c2a42",ambientIntensity:e?.62:.44,hemiSky:e?"#526f99":"#2f4569",hemiGround:e?"#2a3848":"#111820",hemiIntensity:e?.78:.48,fogColor:e?"#1b2b42":"#0f192b",fogDensity:e?.0046:.0038,cloudColor:"#364d70",rain:0,snow:e?1:0,night:1,exposure:e?1.12:1.02,snowTint:"#8da9cc",headlightOn:!0,envIntensity:e?.42:.28,musicMode:"night"}:t==="golden"?{id:"golden",label:e?"Snow Sunset · 1°C":n?"Sunset Pass · 6°C":"Golden Hour · 12°C",zenithColor:n?"#223b66":"#2b4466",horizonColor:e?"#f0a67c":"#f29e5e",sunColor:"#ffcb8a",sunGlow:"#ff8a48",sunDir:[.72,.16,-.68],sunIntensity:2.75,ambientColor:"#9c7864",ambientIntensity:.78,hemiSky:"#f2b88f",hemiGround:e?"#6e7f91":"#3d3326",hemiIntensity:.92,fogColor:e?"#d4a699":"#d69d78",fogDensity:.0034,cloudColor:"#f7c8a6",rain:0,snow:e?.6:0,night:0,exposure:1.08,snowTint:"#ffd8ba",headlightOn:!0,envIntensity:.88,musicMode:"golden"}:{id:"day",label:e?"Snow Day · -1°C":n?"Clear Sky · 11°C":"Morning · 14°C",zenithColor:e?"#2f6ea8":n?"#1c569e":"#2a6096",horizonColor:e?"#dceaf5":n?"#cfe0eb":"#d5e0e6",sunColor:"#fff5e2",sunGlow:"#ffd89e",sunDir:[.54,.62,-.58],sunIntensity:e?2.85:2.65,ambientColor:e?"#b3cce0":"#94b2cc",ambientIntensity:e?.94:.84,hemiSky:e?"#e0eef8":"#cfe0f0",hemiGround:e?"#9eb2c4":"#3b4e38",hemiIntensity:e?1.15:.98,fogColor:e?"#d5e4ef":n?"#c9d7e0":"#c6d4db",fogDensity:e?.0032:n?.0022:.0032,cloudColor:"#f2f7fb",rain:0,snow:e?.85:0,night:0,exposure:e?1.04:1.06,snowTint:"#eef5fa",headlightOn:e,envIntensity:e?.92:.78,musicMode:"dawn"}}const qs=[{id:"hindi_rain",title:"Yaadon Ki Baarish",lang:"HINDI",mood:"piano",subtitle:"Emotional Ballad · Kolkata Rain & Memories",bpm:74,scale:[220,246.94,261.63,293.66,329.63,392,440],chords:[[110,164.81,220],[87.31,130.81,174.61],[130.81,196,261.63],[98,146.83,196]],lead:[4,3,2,1,2,3,4,-1,5,4,2,1,0,-1,2,3],madal:!1,guitar:!0,strings:!0},{id:"nepali_dawn",title:"Darjeeling Ko Bihana",lang:"NEPALI",mood:"dawn",subtitle:"Himalayan Folk · Batasia Loop & Morning",bpm:96,scale:[293.66,329.63,392,440,493.88,587.33],chords:[[146.83,220,293.66],[123.47,185,246.94],[98,146.83,196],[110,164.81,220]],lead:[0,2,3,4,3,2,3,5,4,3,2,0,2,3,2,-1],madal:!0,guitar:!0,strings:!1},{id:"nepali_tea",title:"Chiya Bari Ko Haawa",lang:"NEPALI",mood:"exploration",subtitle:"Tea-Garden Flute · Happy Valley & Ghoom",bpm:88,scale:[261.63,293.66,329.63,392,440,523.25],chords:[[130.81,196,261.63],[110,164.81,220],[87.31,130.81,174.61],[98,146.83,196]],lead:[2,3,4,5,4,3,2,-1,3,2,1,0,1,2,3,-1],madal:!0,guitar:!0,strings:!0},{id:"hindi_mist",title:"Dhundh Ke Paar",lang:"HINDI",mood:"suspense",subtitle:"Mystery Score · Fog & Secret Clues",bpm:78,scale:[196,207.65,246.94,261.63,293.66,311.13,392],chords:[[98,146.83,196],[103.83,155.56,207.65],[87.31,130.81,174.61],[98,146.83,196]],lead:[0,1,0,-1,2,3,2,-1,4,3,1,0,-1,1,0,-1],madal:!1,guitar:!1,strings:!0},{id:"hindi_night",title:"Raat Ka Musafir",lang:"HINDI",mood:"intense",subtitle:"Night Ride Drive · Rain & Thunder",bpm:108,scale:[164.81,196,220,246.94,293.66,329.63],chords:[[82.41,123.47,164.81],[65.41,98,130.81],[73.42,110,146.83],[61.74,92.5,123.47]],lead:[0,2,3,4,5,4,3,2,0,-1,3,4,5,-1,4,2],madal:!0,guitar:!0,strings:!0},{id:"nepali_finale",title:"Kanchenjunga Sunrise",lang:"NEPALI · HINDI",mood:"ending",subtitle:"Orchestral Anthem · Tiger Hill Finale",bpm:84,scale:[329.63,369.99,392,440,493.88,587.33,659.25],chords:[[130.81,196,261.63],[98,146.83,196],[110,164.81,220],[146.83,220,293.66]],lead:[0,2,4,5,6,5,4,-1,3,4,5,4,2,3,4,-1],madal:!0,guitar:!0,strings:!0}],L0={piano:"hindi_rain",dawn:"nepali_dawn",morning:"nepali_dawn",daytime:"nepali_tea",exploration:"nepali_tea",mist:"hindi_mist",suspense:"hindi_mist",night:"hindi_night",intense:"hindi_night",golden:"nepali_finale",ending:"nepali_finale"};class I0{constructor(){this.ctx=null,this.out=null,this.padGain=null,this.padOscs=[],this.timer=null,this.mode="dawn",this.trackIndex=1,this.manualOverride=!1,this.volume=.68,this.duck=1,this.duckTarget=1,this.muted=!1,this.stepIdx=0,this.customAudioEl=null,this.customHomeUrl=null,this.customActive=!1,this.onTrackChange=null,this.noiseBuf=null}setCustomHomeSong(t,e="Custom Home Music"){if(!t)return;this.customAudioEl&&(this.customAudioEl.pause(),this.customAudioEl.src="");const n=new Audio(t);n.loop=!0,n.volume=this.muted?0:Math.min(1,this.volume*this.duck),this.customAudioEl=n,this.customHomeUrl=t,this.customHomeLabel=e,this.customActive=!0,n.play().catch(()=>{}),this.padGain&&this.ctx&&this.padGain.gain.setTargetAtTime(0,this.ctx.currentTime,.25),this.onTrackChange&&this.onTrackChange({id:"custom_home",lang:"CUSTOM",title:e})}resumeCustomIfPaused(t=!1){t&&this.customAudioEl&&this.customHomeUrl&&(this.customActive=!0,this.padGain&&this.ctx&&this.padGain.gain.setTargetAtTime(0,this.ctx.currentTime,.25)),this.customActive&&this.customAudioEl&&!this.muted&&this.customAudioEl.play().catch(()=>{})}stopCustomSong(){this.customActive=!1,this.customAudioEl&&(this.customAudioEl.pause(),this.customAudioEl.currentTime=0),this.padGain&&this.ctx&&this.padGain.gain.setTargetAtTime(.048,this.ctx.currentTime,.35)}async tryLoadPublicHomeSong(){return this.customHomeUrl?(this.resumeCustomIfPaused(),!0):!1}attach(t,e){if(this.ctx)return;this.ctx=t,this.out=t.createGain(),this.out.gain.value=this.muted?0:this.volume,this.out.connect(e);const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=540,this.padFilt=n,this.padGain=t.createGain(),this.padGain.gain.value=.048,n.connect(this.padGain),this.padGain.connect(this.out);for(let a=0;a<3;a++){const o=t.createOscillator();o.type=a===0?"sine":"triangle",o.frequency.value=146.83*(a===0?1:a===1?1.5:2),o.connect(n),o.start(),this.padOscs.push(o)}const i=t.sampleRate*.5;this.noiseBuf=t.createBuffer(1,i,t.sampleRate);const r=this.noiseBuf.getChannelData(0);for(let a=0;a<i;a++)r[a]=Math.random()*2-1;this._startSequencer()}currentTrack(){return qs[this.trackIndex]||qs[0]}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.out&&this.ctx&&this.out.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.08),this.customAudioEl&&(this.customAudioEl.volume=this.muted?0:this.volume*this.duck)}setMuted(t){this.muted=t,this.out&&this.ctx&&this.out.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.06),this.customAudioEl&&(this.customAudioEl.volume=t?0:this.volume*this.duck,t?this.customAudioEl.pause():this.customActive&&this.customAudioEl.play().catch(()=>{}))}setDialogueDuck(t){this.duckTarget=t?.25:1,this.padGain&&this.ctx&&!this.customActive&&this.padGain.gain.setTargetAtTime(t?.018:.048,this.ctx.currentTime,.35),this.customAudioEl&&(this.customAudioEl.volume=this.muted?0:this.volume*(t?.25:1))}nextTrack(){return this.manualOverride=!0,this.trackIndex=(this.trackIndex+1)%qs.length,this._applyTrack(),this.currentTrack()}setMode(t){if(this.mode===t&&!this.manualOverride||(this.mode=t,this.manualOverride))return;const e=L0[t]||"nepali_dawn",n=qs.findIndex(i=>i.id===e);n>=0&&n!==this.trackIndex&&(this.trackIndex=n,this._applyTrack())}_applyTrack(){const t=this.currentTrack();if(this.stepIdx=0,this.ctx&&this.padOscs.length===3){const e=t.chords[0],n=this.ctx.currentTime;for(let i=0;i<3;i++)this.padOscs[i].frequency.setTargetAtTime(e[i],n,.85);this.padFilt.frequency.setTargetAtTime(t.mood==="suspense"?320:t.mood==="ending"?880:560,n,.9)}this.timer&&(clearInterval(this.timer),this._startSequencer()),this.onTrackChange&&this.onTrackChange(t)}_playMadal(t,e,n){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",e?(i.frequency.setValueAtTime(118,t),i.frequency.exponentialRampToValueAtTime(64,t+.14),r.gain.setValueAtTime(n*1.15,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.22)):(i.frequency.setValueAtTime(340,t),i.frequency.exponentialRampToValueAtTime(190,t+.06),r.gain.setValueAtTime(n*.55,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.09)),i.connect(r),r.connect(this.out),i.start(t),i.stop(t+.24)}_playPluck(t,e,n,i=.72){const r=this.ctx.createOscillator(),a=this.ctx.createBiquadFilter(),o=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(e,t),a.type="lowpass",a.frequency.setValueAtTime(1900,t),a.frequency.exponentialRampToValueAtTime(480,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(n,t+.015),o.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(a),a.connect(o),o.connect(this.out),r.start(t),r.stop(t+i+.04)}_playFlute(t,e,n,i=.95){const r=this.ctx.createOscillator(),a=this.ctx.createOscillator(),o=this.ctx.createGain(),c=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(e,t),a.frequency.value=4.9,o.gain.value=3.2,a.connect(o),o.connect(r.frequency),c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(n,t+.14),c.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(c),c.connect(this.out),r.start(t),a.start(t),r.stop(t+i+.05),a.stop(t+i+.05)}_startSequencer(){this.timer&&clearInterval(this.timer);const t=this.currentTrack(),e=Math.round(60/t.bpm*500);this.timer=setInterval(()=>{if(!this.ctx||this.muted||this.ctx.state!=="running"||this.customActive)return;this.duck+=(this.duckTarget-this.duck)*.28;const n=this.currentTrack(),i=this.ctx.currentTime,r=this.stepIdx++,a=Math.floor(r/8)%n.chords.length,o=n.chords[a];if(r%8===0&&n.strings)for(let c=0;c<3;c++)this.padOscs[c].frequency.setTargetAtTime(o[c],i,.35);if(n.madal){const c=r%8;c===0||c===4||c===5?this._playMadal(i,!0,.065*this.duck):(c===2||c===7)&&this._playMadal(i,!1,.05*this.duck)}if(n.guitar&&r%2===0){const c=o[r/2%3]*(r%4===0?1:2);this._playPluck(i,c,.036*this.duck,.68)}if(r%2===0){const c=n.lead[r/2%n.lead.length];c>=0&&n.scale[c]&&this._playFlute(i,n.scale[c],(n.mood==="ending"?.062:.048)*this.duck,1.15)}},e)}}class D0{constructor(){this.ctx=null,this.out=null,this.noiseBuf=null,this.muted=!1,this.volume=.85}attach(t,e){this.ctx=t,this.out=t.createGain(),this.out.gain.value=this.muted?0:this.volume,this.out.connect(e);const n=t.sampleRate*1.5;this.noiseBuf=t.createBuffer(1,n,t.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let r=0;r<n;r++)i[r]=Math.random()*2-1}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.out&&this.ctx&&this.out.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.04)}setMuted(t){this.muted=t,this.out&&this.ctx&&this.out.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.04)}_noiseBurst(t,e,n,i,r="bandpass",a=0){if(!this.ctx||!this.out||this.muted)return;const o=this.ctx.currentTime+a,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type=r,l.frequency.value=t,l.Q.value=e;const u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(i,o+.015),u.gain.exponentialRampToValueAtTime(1e-4,o+n),c.connect(l),l.connect(u),u.connect(this.out),c.start(o),c.stop(o+n+.02)}playPaperRustle(){this._noiseBurst(2800,1.4,.22,.16,"bandpass",0),this._noiseBurst(4200,1.8,.18,.12,"bandpass",.14),this._noiseBurst(2200,1.2,.24,.1,"bandpass",.29)}playGarageShutter(){for(let t=0;t<6;t++)this._noiseBurst(480+t%2*180,2.2,.14,.15,"bandpass",t*.11);this._noiseBurst(160,.8,.28,.2,"lowpass",.68)}playHelmetPickup(){this._noiseBurst(380,1.2,.12,.14,"lowpass",0),this._noiseBurst(3200,4,.05,.18,"bandpass",.18)}playToolboxOpen(){this._noiseBurst(1850,3,.07,.2,"bandpass",0),this._noiseBurst(950,2,.24,.12,"bandpass",.12),this._noiseBurst(320,1.4,.16,.18,"lowpass",.36)}playCassetteClick(){this._noiseBurst(2600,3.8,.045,.22,"bandpass",0),this._noiseBurst(1400,2.8,.05,.16,"bandpass",.09),this._noiseBurst(620,1.1,.75,.045,"bandpass",.16)}playPhoneVibrate(){if(!(!this.ctx||!this.out||this.muted))for(const t of[0,.62]){const e=this.ctx.currentTime+t,n=this.ctx.createOscillator(),i=this.ctx.createOscillator(),r=this.ctx.createGain(),a=this.ctx.createGain();n.type="sawtooth",n.frequency.value=115,i.frequency.value=26,r.gain.value=.045,a.gain.setValueAtTime(.06,e),a.gain.setValueAtTime(1e-4,e+.42),i.connect(r),r.connect(a.gain),n.connect(a),a.connect(this.out),n.start(e),i.start(e),n.stop(e+.46),i.stop(e+.46)}}playFootstep(){this._noiseBurst(420+Math.random()*140,1.1,.085,.11,"bandpass",0)}playCupClink(){if(!this.ctx||!this.out||this.muted)return;const t=this.ctx.currentTime;for(const[e,n]of[[3120,0],[4280,.03]]){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.value=e,r.gain.setValueAtTime(.06,t+n),r.gain.exponentialRampToValueAtTime(1e-4,t+n+.24),i.connect(r),r.connect(this.out),i.start(t+n),i.stop(t+n+.26)}}playBonfireCrackle(){this._noiseBurst(3400,3,.035,.09,"bandpass",0),this._noiseBurst(1900,2.2,.05,.06,"bandpass",.12)}playAmbulanceSiren(){if(!this.ctx||!this.out||this.muted)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(640,t+e*.6),n.frequency.linearRampToValueAtTime(920,t+e*.6+.3),n.frequency.linearRampToValueAtTime(640,t+e*.6+.6),i.gain.setValueAtTime(.055,t+e*.6),i.gain.exponentialRampToValueAtTime(.001,t+e*.6+.58),n.connect(i),i.connect(this.out),n.start(t+e*.6),n.stop(t+e*.6+.6)}}playForOverlay(t){t==="phone"?this.playPhoneVibrate():t==="cassette"?this.playCassetteClick():t==="letter"?(this.playToolboxOpen(),setTimeout(()=>this.playPaperRustle(),320)):t==="photo"||t==="note"||t==="diary"?this.playPaperRustle():t==="garage"&&this.playGarageShutter()}}const Ic={arjun:{jacket:"#41392c",pants:"#222833",skin:"#ba845c",hair:"#1c1816",accent:"#c43e31"},samir:{jacket:"#395c3f",pants:"#242b33",skin:"#c48d66",hair:"#1e1916",accent:"#e0b052"},maya:{jacket:"#7d3b46",pants:"#242836",skin:"#c99774",hair:"#1b1614",accent:"#e8c49a"},rohan:{jacket:"#574231",pants:"#23272f",skin:"#b37d56",hair:"#595550",accent:"#e0b052"},inspector:{jacket:"#6e6042",pants:"#4d4430",skin:"#b07952",hair:"#2e2b29",accent:"#c9a438"},tenzing:{jacket:"#4a3d52",pants:"#27252b",skin:"#b88662",hair:"#c8c4be",accent:"#b83c32"},teaSeller:{jacket:"#8f4b2c",pants:"#2c2926",skin:"#ba845c",hair:"#3b3532",accent:"#e8c170"},shopkeeper:{jacket:"#4f5c45",pants:"#2e2d29",skin:"#b88560",hair:"#b8b2a8",accent:"#d9a441"},worker:{jacket:"#3b634a",pants:"#242c29",skin:"#b5805a",hair:"#2c2926",accent:"#d4b276"},mechanic:{jacket:"#45515e",pants:"#21262c",skin:"#b07d57",hair:"#8c8882",accent:"#c97a3a"}};function U0(s){const t=Ic[s]||Ic.arjun,e=new Ct,n=new X({color:t.jacket,roughness:.84}),i=new X({color:t.pants,roughness:.9}),r=new X({color:t.skin,roughness:.68}),a=new X({color:t.hair,roughness:.82}),o=new X({color:t.accent,roughness:.78}),c=new X({color:"#451d1b",roughness:.6}),l=new Te({color:"#141312"}),u=new X({color:"#f2e4c4",emissive:"#e0b052",emissiveIntensity:.15,roughness:.7}),d=new I(new ht(.32,.18,.22),i);d.position.set(0,.8,0),e.add(d);const p=new I(new We(.072,.66,6,10),i);p.position.set(-.105,.44,0),p.castShadow=!0;const m=p.clone();m.position.x=.105,e.add(p,m);const g=new Ct;g.position.set(0,.86,0),e.add(g);const _=new I(new We(.16,.34,8,14),n);_.scale.set(1.16,1,.74),_.position.y=.24,_.castShadow=!0,g.add(_);const h=new I(new qe(.1,.03,8,14),o);h.rotation.x=Math.PI*.5,h.position.set(0,.52,0),g.add(h);const f=new Ct;f.position.set(0,.66,0),g.add(f);const v=new I(new pe(.135,18,14),r);v.scale.set(.92,1.06,.96),v.castShadow=!0,f.add(v);const S=new I(new pe(.136,16,12,0,Math.PI*2,0,Math.PI*.43),a);S.position.set(0,.032,-.012),f.add(S);const x=[];for(const R of[-.046,.046]){const U=new I(new pe(.014,8,8),l);U.position.set(R,.018,.122),f.add(U),x.push(U)}const b=new I(new ht(.056,.014,.015),c);b.position.set(0,-.048,.124),f.add(b);const E=new Ct;E.position.set(-.18,.42,0);const C=new Ct;C.position.set(.18,.42,0);for(const[R,U]of[[E,-1],[C,1]]){const B=new I(new pe(.06,10,10),n);R.add(B);const k=new I(new We(.048,.42,6,8),n);k.position.y=-.22,k.castShadow=!0,R.add(k);const G=new I(new pe(.044,8,8),r);G.position.y=-.46,R.add(G),R.rotation.z=U*.1,g.add(R)}const A=new I(new ht(.18,.24,.012),u);A.position.set(0,-.46,.1),A.rotation.x=-.5,A.visible=!1,C.add(A);const M=new Qt;M.position.set(0,1.54,0),e.add(M);const y=Math.random()*4;return{key:s,root:e,body:g,headPivot:f,headTarget:M,mouth:b,eyes:x,leftArm:E,rightArm:C,docProp:A,update(R,U,B,k,G=!1,q=null){if(g.position.y=.86+Math.sin(U*1.9+y)*.012,g.rotation.z=Math.sin(U*.9+y)*.018,q){const nt=q.clone();e.worldToLocal(nt);const ct=Gt.clamp(Math.atan2(nt.x,nt.z),-.65,.65);f.rotation.y=Gt.lerp(f.rotation.y,ct,Math.min(1,R*6))}else f.rotation.y=Gt.lerp(f.rotation.y,Math.sin(U*.6+y)*.08,R*3);f.rotation.x=B?Math.sin(U*4.2)*.055-.04:Math.sin(U*1.3+y)*.02;const j=B?Math.max(.15,k):0;b.scale.y=1+j*2.6,b.scale.x=1+j*.22;const et=(U+y)%4.4>4.24?.14:1;for(const nt of x)nt.scale.y=et;A.visible=G,G?(C.rotation.x=Gt.lerp(C.rotation.x,-1.05,Math.min(1,R*6)),E.rotation.x=Gt.lerp(E.rotation.x,-.35,Math.min(1,R*5))):B?(C.rotation.x=Gt.lerp(C.rotation.x,-.65+Math.sin(U*3.8)*.24,Math.min(1,R*7)),E.rotation.x=Gt.lerp(E.rotation.x,-.42+Math.cos(U*3.2)*.18,Math.min(1,R*7))):(C.rotation.x=Gt.lerp(C.rotation.x,Math.sin(U*1.1)*.04,R*4),E.rotation.x=Gt.lerp(E.rotation.x,-Math.sin(U*1.1)*.04,R*4))}}}class N0{constructor(t){this.scene=t,this.mode="riding",this.timer=0,this.walkPhase=0,this.walker=U0("arjun"),this.walker.root.visible=!1,this.scene.add(this.walker.root),this.startPos=new L,this.targetPos=new L}isRiding(){return this.mode==="riding"}isWalking(){return this.mode==="walking"}isTransitioning(){return this.mode==="dismounting"||this.mode==="mounting"||this.mode==="starting"}canMount(t){return this.mode==="walking"&&this.walker.root.position.distanceTo(t)<4.4}beginDismount(t,e,n){if(this.mode!=="riding")return;this.mode="dismounting",this.timer=0;const i=new L(1,0,0).applyQuaternion(t.root.quaternion);this.targetPos.copy(t.root.position).addScaledVector(i,-1.05),this.walker.root.position.copy(t.root.position).addScaledVector(i,-.35),this.walker.root.rotation.copy(t.root.rotation),this.walker.root.visible=!0,e&&e.playHelmetPickup(),this._onDone=n}beginMount(t,e,n,i){if(this.mode!=="walking")return;this.mode="mounting",this.timer=0,this.startPos.copy(this.walker.root.position);const r=new L(1,0,0).applyQuaternion(t.root.quaternion);this.targetPos.copy(t.root.position).addScaledVector(r,-.95),this._foley=e,this._audio=n,this._onDone=i}update(t,e,n,i,r){if(this.mode==="riding")return this.walker.root.visible=!1,{prompt:null,walkerPos:null};if(this.mode==="dismounting"){this.timer+=t;const a=Math.min(1,this.timer/1);return this.walker.root.position.lerp(this.targetPos,Math.min(1,t*5.5)),this.walker.body.rotation.z=Math.sin(a*Math.PI)*.16,this.walker.update(t,e,!1,0,!1,null),a>=1&&(this.mode="walking",this.walker.body.rotation.z=0,this._onDone&&this._onDone("walking")),{prompt:"Getting off motorcycle…",walkerPos:this.walker.root.position}}if(this.mode==="walking"){const a=(n.right?1:0)-(n.left?1:0),o=(n.forward?1:0)-(n.brake?1:0);if(Math.abs(a)>0||Math.abs(o)>0){const u=new L().addScaledVector(r.tangent,o).addScaledVector(r.right,a).normalize(),d=n.boost?5.6:3.2;this.walker.root.position.addScaledVector(u,d*t);const p=this.walker.root.position.x-i.root.position.x,m=this.walker.root.position.z-i.root.position.z,g=(r.slope||0)*(-m*r.tangent.z-p*r.tangent.x);this.walker.root.position.y=i.root.position.y+g*.5;const _=Math.atan2(u.x,u.z);this.walker.root.rotation.y=_,this.walkPhase+=t*(n.boost?11.5:7.5),this.walker.leftArm.rotation.x=Math.sin(this.walkPhase)*.45,this.walker.rightArm.rotation.x=-Math.sin(this.walkPhase)*.45,this.walker.body.position.y=.86+Math.abs(Math.sin(this.walkPhase))*.032}else this.walker.update(t,e,!1,0,!1,null);return{prompt:this.canMount(i.root.position)?"[F] Mount Motorcycle & Start Engine":"Walk around · Return to bike & press F",walkerPos:this.walker.root.position}}if(this.mode==="mounting"){this.timer+=t;const a=Math.min(1,this.timer/1.15);return this.walker.root.position.lerpVectors(this.startPos,this.targetPos,a),this.walkPhase+=t*7,this.walker.leftArm.rotation.x=Math.sin(this.walkPhase)*.35,this.walker.rightArm.rotation.x=-Math.sin(this.walkPhase)*.35,a>=1&&(this.mode="starting",this.timer=0,this.walker.root.visible=!1,this._foley&&this._foley.playHelmetPickup(),this._audio&&this._audio.playIgnition()),{prompt:"Walking to motorcycle…",walkerPos:this.walker.root.position}}return this.mode==="starting"?(this.timer+=t,i.leanGroup.position.y=Math.sin(e*42)*.008*(1-Math.min(1,this.timer)),this.timer>=1.15&&(this.mode="riding",i.setHeadlight&&i.setHeadlight(!0),this._onDone&&this._onDone("riding")),{prompt:"Starting engine · Settling idle RPM…",walkerPos:null}):{prompt:null,walkerPos:null}}}function wi(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function xe(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Re(s,t=1,e=1,n=!0){const i=new Ri(s);return i.wrapS=Di,i.wrapT=Di,i.repeat.set(t,e),i.anisotropy=8,n&&(i.colorSpace=be),i.needsUpdate=!0,i}function F0(){const s={},t=(()=>{const _=xe(512,512),h=_.getContext("2d"),f=xe(512,512),v=f.getContext("2d"),S=xe(512,512),x=S.getContext("2d"),b=wi(42);h.fillStyle="#33363b",h.fillRect(0,0,512,512),v.fillStyle="#808080",v.fillRect(0,0,512,512),x.fillStyle="#c8c8c8",x.fillRect(0,0,512,512);for(let A=0;A<16e3;A++){const M=b()*512,y=b()*512,R=b()<.85?1:2,U=Math.floor(38+b()*34);h.fillStyle=`rgb(${U},${U+1},${U+4})`,h.fillRect(M,y,R,R);const B=Math.floor(90+b()*80);v.fillStyle=`rgb(${B},${B},${B})`,v.fillRect(M,y,R,R)}for(let A=0;A<24;A++){const M=b()*512,y=b()*512,R=28+b()*68,U=40+b()*90,B=h.createRadialGradient(M,y,4,M,y,Math.max(R,U));B.addColorStop(0,"rgba(20, 24, 30, 0.34)"),B.addColorStop(1,"rgba(20, 24, 30, 0)"),h.fillStyle=B,h.beginPath(),h.ellipse(M,y,R,U,0,0,Math.PI*2),h.fill();const k=x.createRadialGradient(M,y,4,M,y,Math.max(R,U));k.addColorStop(0,"rgba(52, 52, 52, 0.9)"),k.addColorStop(1,"rgba(180, 180, 180, 0)"),x.fillStyle=k,x.beginPath(),x.ellipse(M,y,R,U,0,0,Math.PI*2),x.fill()}const E=h.createLinearGradient(0,0,56,0);E.addColorStop(0,"rgba(64, 70, 48, 0.72)"),E.addColorStop(1,"rgba(64, 70, 48, 0)"),h.fillStyle=E,h.fillRect(0,0,56,512);const C=h.createLinearGradient(456,0,512,0);C.addColorStop(0,"rgba(64, 70, 48, 0)"),C.addColorStop(1,"rgba(64, 70, 48, 0.72)"),h.fillStyle=C,h.fillRect(456,0,56,512),h.fillStyle="rgba(226, 224, 214, 0.76)",h.fillRect(28,0,8,512),h.fillRect(476,0,8,512),h.fillStyle="rgba(232, 183, 66, 0.85)";for(let A=20;A<512;A+=128)h.fillRect(251,A,10,72);h.strokeStyle="rgba(18, 19, 22, 0.65)",h.lineWidth=1.5,v.strokeStyle="#303030",v.lineWidth=2;for(let A=0;A<6;A++){let M=60+b()*392,y=b()*512;h.beginPath(),v.beginPath(),h.moveTo(M,y),v.moveTo(M,y);for(let R=0;R<10;R++)M+=(b()-.5)*28,y+=b()*34,h.lineTo(M,y),v.lineTo(M,y);h.stroke(),v.stroke()}return{map:Re(_,1,1,!0),bumpMap:Re(f,1,1,!1),roughnessMap:Re(S,1,1,!1)}})(),e=(()=>{const _=xe(512,512),h=_.getContext("2d"),f=xe(512,512),v=f.getContext("2d"),S=xe(512,512),x=S.getContext("2d"),b=wi(137);h.fillStyle="#5c4632",h.fillRect(0,0,512,512),v.fillStyle="#808080",v.fillRect(0,0,512,512),x.fillStyle="#b4b4b4",x.fillRect(0,0,512,512);for(const[C,A]of[[0,108],[404,512]]){const M=h.createLinearGradient(C,0,A,0);C===0?(M.addColorStop(0,"rgba(42, 74, 34, 0.96)"),M.addColorStop(1,"rgba(42, 74, 34, 0)")):(M.addColorStop(0,"rgba(42, 74, 34, 0)"),M.addColorStop(1,"rgba(42, 74, 34, 0.96)")),h.fillStyle=M,h.fillRect(C,0,108,512)}const E=h.createLinearGradient(140,0,372,0);E.addColorStop(0,"rgba(48, 34, 22, 0)"),E.addColorStop(.5,"rgba(46, 33, 21, 0.55)"),E.addColorStop(1,"rgba(48, 34, 22, 0)"),h.fillStyle=E,h.fillRect(140,0,232,512);for(let C=0;C<1100;C++){const A=60+b()*392,M=b()*512,y=2+b()*8;if(b()<.35){const U=Math.floor(85+b()*50);h.fillStyle=`rgb(${U},${U+2},${U+4})`,v.fillStyle=`rgb(${180+Math.floor(b()*50)},${180+Math.floor(b()*50)},${180+Math.floor(b()*50)})`}else h.fillStyle=`rgb(${70+Math.floor(b()*48)},${50+Math.floor(b()*34)},${34+Math.floor(b()*24)})`,v.fillStyle=`rgb(${80+Math.floor(b()*80)},${80+Math.floor(b()*80)},${80+Math.floor(b()*80)})`;h.beginPath(),h.ellipse(A,M,y*1.15,y*.78,b()*Math.PI,0,Math.PI*2),h.fill(),v.beginPath(),v.ellipse(A,M,y*1.15,y*.78,b()*Math.PI,0,Math.PI*2),v.fill()}for(let C=0;C<10;C++){const A=150+b()*212,M=b()*512,y=22+b()*34,R=x.createRadialGradient(A,M,2,A,M,y);R.addColorStop(0,"rgba(32,32,32,0.92)"),R.addColorStop(1,"rgba(180,180,180,0)"),x.fillStyle=R,x.beginPath(),x.ellipse(A,M,y,y*1.5,0,0,Math.PI*2),x.fill(),h.fillStyle="rgba(28, 22, 16, 0.25)",h.beginPath(),h.ellipse(A,M,y*.85,y*1.25,0,0,Math.PI*2),h.fill()}return{map:Re(_,1,1,!0),bumpMap:Re(f,1,1,!1),roughnessMap:Re(S,1,1,!1)}})(),n=(()=>{const _=xe(512,512),h=_.getContext("2d"),f=xe(512,512),v=f.getContext("2d"),S=wi(88);h.fillStyle="#2d4f28",h.fillRect(0,0,512,512),v.fillStyle="#707070",v.fillRect(0,0,512,512);for(let x=0;x<140;x++){const b=S()*512,E=S()*512,C=28+S()*76,A=18+S()*44,M=h.createRadialGradient(b,E,4,b,E,C),y=S()>.42;M.addColorStop(0,y?"rgba(82, 134, 58, 0.34)":"rgba(26, 48, 26, 0.36)"),M.addColorStop(1,"rgba(45, 79, 40, 0)"),h.fillStyle=M,h.beginPath(),h.ellipse(b,E,C,A,S()*Math.PI,0,Math.PI*2),h.fill()}for(let x=0;x<6500;x++){const b=S()*512,E=S()*512,C=72+Math.floor(S()*88),A=30+Math.floor(S()*44),M=20+Math.floor(S()*28);h.fillStyle=`rgb(${A},${C},${M})`,h.fillRect(b,E,2+S()*3,2+S()*2);const y=90+Math.floor(S()*140);v.fillStyle=`rgb(${y},${y},${y})`,v.fillRect(b,E,2,2)}return{map:Re(_,16,16,!0),bumpMap:Re(f,16,16,!1)}})(),i=(()=>{const _=xe(512,256),h=_.getContext("2d"),f=xe(512,256),v=f.getContext("2d"),S=wi(515);h.fillStyle="#2d312e",h.fillRect(0,0,512,256),v.fillStyle="#202020",v.fillRect(0,0,512,256);const x=8,b=256/x;for(let E=0;E<x;E++){let C=E%2*-32;for(;C<512;){const A=42+S()*46,M=76+Math.floor(S()*52),y=Math.floor(S()*14);h.fillStyle=`rgb(${M-2},${M+y},${M-6})`,h.fillRect(C+2,E*b+2,A-4,b-4),S()<.45&&(h.fillStyle=`rgba(60, 88, 42, ${.25+S()*.4})`,h.fillRect(C+2,E*b+2,A-4,5+S()*8));const R=135+Math.floor(S()*85);v.fillStyle=`rgb(${R},${R},${R})`,v.fillRect(C+3,E*b+3,A-6,b-6),C+=A}}return{map:Re(_,4,1,!0),bumpMap:Re(f,4,1,!1)}})(),r=(()=>{const _=xe(512,128),h=_.getContext("2d"),f=["#2b61b8","#eceae1","#c73a32","#2f8249","#e6b733"],v=512/5;f.forEach((x,b)=>{const E=b*v;h.fillStyle=x,h.fillRect(E+3,4,v-6,118),h.strokeStyle="rgba(20,20,20,0.42)",h.lineWidth=2,h.strokeRect(E+11,12,v-22,102),h.fillStyle="rgba(20,20,20,0.34)";for(let C=26;C<100;C+=11)h.fillRect(E+18,C,v-36,3);h.beginPath(),h.arc(E+v*.5,128*.48,12,0,Math.PI*2),h.stroke()}),h.fillStyle="#5c4b36",h.fillRect(0,0,512,5);const S=Re(_,1,1,!0);return S.wrapS=Di,S.wrapT=Un,S})(),a=(()=>{const _=xe(256,256),h=_.getContext("2d"),f=xe(256,256),v=f.getContext("2d"),S=wi(99);for(let x=0;x<256;x+=8){const b=h.createLinearGradient(x,0,x+8,0);b.addColorStop(0,"#5a6368"),b.addColorStop(.5,"#9ea7ac"),b.addColorStop(1,"#4c5459"),h.fillStyle=b,h.fillRect(x,0,8,256);const E=v.createLinearGradient(x,0,x+8,0);E.addColorStop(0,"#404040"),E.addColorStop(.5,"#dedede"),E.addColorStop(1,"#404040"),v.fillStyle=E,v.fillRect(x,0,8,256)}for(let x=0;x<65;x++)h.fillStyle=`rgba(125, 64, 34, ${.12+S()*.2})`,h.fillRect(S()*256,S()*256,4+S()*14,18+S()*64);return{map:Re(_,2,2,!0),bumpMap:Re(f,2,2,!1)}})(),o=(()=>{const _=xe(256,256),h=_.getContext("2d");h.fillStyle="#8b2421",h.fillRect(0,0,256,256),h.fillStyle="#d9a441",h.fillRect(0,0,256,26),h.fillStyle="#202b38",h.fillRect(0,26,256,16),h.fillStyle="#f2e8cf",h.fillRect(0,42,256,8);for(let v=16;v<256;v+=32)h.fillStyle="#f2d06b",h.beginPath(),h.arc(v,13,6,0,Math.PI*2),h.fill();const f=wi(77);for(let v=0;v<1200;v++)h.fillStyle=`rgba(0,0,0,${f()*.08})`,h.fillRect(f()*256,50+f()*206,3,3);return Re(_,2,1,!0)})(),c=(()=>{const m=xe(128,128),g=m.getContext("2d"),_=g.createRadialGradient(64,64,2,64,64,62);_.addColorStop(0,"rgba(255,255,255,1)"),_.addColorStop(.28,"rgba(255,255,255,0.58)"),_.addColorStop(.65,"rgba(255,255,255,0.16)"),_.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=_,g.fillRect(0,0,128,128);const h=new Ri(m);return h.needsUpdate=!0,h})(),l=(()=>{const _=xe(128,256),h=_.getContext("2d");h.fillStyle="#252525",h.fillRect(0,0,128,256),h.strokeStyle="#d8d8d8",h.lineWidth=8;for(let f=0;f<256;f+=28)h.beginPath(),h.moveTo(128*.5,f),h.lineTo(12,f+16),h.moveTo(128*.5,f+10),h.lineTo(116,f+26),h.stroke();return Re(_,1,6,!1)})(),u=(()=>{const _=xe(512,160),h=_.getContext("2d");h.fillStyle="#24588a",h.fillRect(0,0,512,160),h.fillStyle="#efe4c8",h.fillRect(0,30,512,62),h.fillStyle="#c89b3c",h.fillRect(0,92,512,6),h.fillRect(0,26,512,4);for(let f=22;f<482;f+=68)h.fillStyle="#1b2c3b",h.fillRect(f,40,48,42),h.fillStyle="rgba(255, 220, 170, 0.35)",h.fillRect(f+4,44,16,34);return h.fillStyle="#f2d37c",h.font="bold 26px serif",h.textAlign="center",h.fillText("D. H. R.   DARJEELING",512*.5,134),Re(_,1,1,!0)})();function d(m,g="",_="#1e573b",h="#f7f3e4"){const f=xe(512,220),v=f.getContext("2d");v.fillStyle=_,v.fillRect(0,0,512,220),v.strokeStyle=h,v.lineWidth=10,v.strokeRect(14,14,484,192),v.fillStyle=h,v.font="bold 46px Inter, sans-serif",v.textAlign="center",v.textBaseline="middle",v.fillText(m,256,g?86:112),g&&(v.font="600 28px Inter, sans-serif",v.fillStyle="rgba(247,243,228,0.88)",v.fillText(g,256,146));const S=new Ri(f);return S.colorSpace=be,S.anisotropy=4,S}function p(m="#d8cbb4",g=3,_=2){const h=xe(256,256),f=h.getContext("2d");f.fillStyle=m,f.fillRect(0,0,256,256),f.fillStyle="#505250",f.fillRect(0,206,256,50),f.fillStyle="rgba(40,42,46,0.22)";for(let b=0;b<_;b++)f.fillRect(0,b*(206/_),256,6);const v=256/g,S=190/_;for(let b=0;b<_;b++)for(let E=0;E<g;E++){const C=E*v+v*.24,A=b*S+22,M=v*.52,y=S*.54;f.fillStyle="#2d3540",f.fillRect(C-4,A-4,M+8,y+8);const R=(b+E*3)%2===0;f.fillStyle=R?"#e8b976":"#3a4a5a",f.fillRect(C,A,M,y),f.strokeStyle="#252930",f.lineWidth=3,f.beginPath(),f.moveTo(C+M*.5,A),f.lineTo(C+M*.5,A+y),f.moveTo(C,A+y*.5),f.lineTo(C+M,A+y*.5),f.stroke()}const x=new Ri(h);return x.colorSpace=be,x}return Object.assign(s,{asphalt:t,trail:e,teaGarden:n,stoneWall:i,prayerFlag:r,tinRoof:a,monasteryWall:o,glowSprite:c,tireTread:l,dhrTrainSide:u,makeSignTexture:d,makeBuildingFacade:p}),s}function Dc(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}class O0{constructor(t,e){this.chapter=t,this.textures=e,this.length=t.length,this.halfWidth=t.roadWidth*.5,this.surface=t.surface,this.slopeDir=t.slopeDir||1,this.group=new Ct,this._buildSpline(t.seed),this._buildZonesAndConditions(),this._buildSamples(1200),this._buildMesh(),this._buildRoadConditionPatches(),this._buildParapetsAndWalls()}_buildZonesAndConditions(){const t=this.chapter.locationId||"darjeeling";if(t==="ladakh"){this.townZones=[],this.conditionZones=[{startS:0,endS:2600,cond:"good",label:"Leh Fast Highway"},{startS:2600,endS:3800,cond:"rough",label:"Gravel Pass Section"},{startS:3800,endS:6200,cond:"good",label:"High Altitude Tarmac"},{startS:6200,endS:7200,cond:"broken",label:"Khardung La Broken Ascent"},{startS:7200,endS:99999,cond:"good",label:"Summit Ridge"}];return}if(t==="manali"){this.townZones=[{id:"MANALI",name:"Old Manali",startS:380,endS:1280,chaiStopS:1310},{id:"SOLANG",name:"Solang Bazaar",startS:4100,endS:4950,chaiStopS:4980}],this.conditionZones=[{startS:0,endS:380,cond:"snow",label:"Snow Highway"},{startS:380,endS:1280,cond:"town",label:"Old Manali (Snow Town)"},{startS:1280,endS:2500,cond:"snow",label:"Fresh Snow Stretch"},{startS:2500,endS:3500,cond:"broken",label:"Icy Landslide Pass"},{startS:3500,endS:4100,cond:"snow",label:"Solang Valley Road"},{startS:4100,endS:4950,cond:"town",label:"Solang Bazaar"},{startS:4950,endS:6400,cond:"snow",label:"Rohtang Snow Climb"},{startS:6400,endS:7300,cond:"rough",label:"Slush & Gravel Bend"},{startS:7300,endS:99999,cond:"snow",label:"Rohtang Pass Top"}];return}this.townZones=[{id:"GHOOM",name:"Ghoom Bazaar",startS:340,endS:1380,chaiStopS:1410},{id:"DARJEELING",name:"Darjeeling Town",startS:4100,endS:5180,chaiStopS:5210}],this.conditionZones=[{startS:0,endS:340,cond:"good",label:"Smooth Highway"},{startS:340,endS:1380,cond:"town",label:"Ghoom Bazaar (Town)"},{startS:1380,endS:2050,cond:"good",label:"Smooth Highway"},{startS:2050,endS:2850,cond:"rough",label:"Rough Hill Road"},{startS:2850,endS:3500,cond:"broken",label:"Broken Landslide Road"},{startS:3500,endS:4100,cond:"good",label:"Repaired Tarmac"},{startS:4100,endS:5180,cond:"town",label:"Darjeeling Town"},{startS:5180,endS:5900,cond:"good",label:"Mall Approach"},{startS:5900,endS:6650,cond:"rough",label:"Patchy Ridge Road"},{startS:6650,endS:7400,cond:"broken",label:"Damaged Steep Climb"},{startS:7400,endS:99999,cond:"good",label:"Tiger Hill Road"}]}getTownZone(t){return this.townZones.find(e=>t>=e.startS&&t<=e.endS)||null}getRoadCondition(t){return this.conditionZones.find(n=>t>=n.startS&&t<=n.endS)||{cond:"good",label:"Smooth Highway"}}getAltitudeMeters(t){const e=this.sampleAtDistance(t),n=e.u,i=this._minY??-40,r=this._maxY??220,a=this.chapter.altMin??1380,o=this.chapter.altMax??2590,c=Gt.clamp((e.pos.y-i)/Math.max(1,r-i),0,1);return Math.round(a+c*(o-a)+n*18)}_buildSpline(t){const e=Dc(t),n=[],i=68,r=this.length/i;let a=0,o=0,c=60,l=0,u=0,d=0;for(let p=0;p<=i;p++){if(n.push(new L(a,o,c)),o<u&&(u=o),o>d&&(d=o),p<4||p>i-4)l*=.55;else{const _=p/i,h=Math.sin(p*.52+t*.09)*.24,f=(e()-.5)*.16,v=_>.7?.92:.72;l=Gt.clamp(l+h+f,-v,v)}a+=Math.sin(l)*r,c-=Math.cos(l)*r;const m=p/i;let g=2;m<.06?g=6.8:m<.17?g=1.2:m<.3?g=-7.2:m<.41?g=8.4:m<.49?g=-3.8:m<.62?g=1.1:m<.74?g=-6.5:g=9.4,o+=g+Math.sin(m*Math.PI*12)*1.4}this._minY=u,this._maxY=d,this.curve=new fl(n,!1,"catmullrom",.5),this.arcLength=this.curve.getLength()}_buildRoadConditionPatches(){const t=Dc(this.chapter.seed+551),e=new X({color:"#4d473d",roughness:.98}),n=new X({color:"#3b2e21",roughness:.68}),i=new X({color:"#e6eff6",roughness:.52,metalness:.06}),r=new hn(1,9);for(const a of this.conditionZones){if(a.cond!=="rough"&&a.cond!=="broken"&&a.cond!=="snow")continue;const o=a.cond==="broken"?14:a.cond==="snow"?16:26,c=Math.min(this.arcLength-20,a.endS);for(let l=a.startS;l<c;l+=o+t()*8){const u=this.sampleAtDistance(l),d=a.cond==="snow"?(t()<.5?-1:1)*(this.halfWidth*(.45+t()*.42)):(t()-.5)*(this.halfWidth*1.45),p=u.pos.clone().addScaledVector(u.right,d),m=a.cond==="snow"?i:a.cond==="broken"&&t()<.65?n:e,g=new I(r,m);g.position.set(p.x,p.y+.045,p.z),g.rotation.x=-Math.PI*.5,g.rotation.z=t()*Math.PI*2;const _=a.cond==="broken"?.9+t()*1.4:a.cond==="snow"?1.1+t()*1.8:.6+t()*.9;g.scale.set(_*1.3,_*.85,1),this.group.add(g)}}}_buildSamples(t){this.sampleCount=t,this.samples=[];const e=new L(0,1,0);for(let n=0;n<=t;n++){const i=n/t,r=this.curve.getPointAt(i),a=this.curve.getTangentAt(i).normalize(),o=new L().crossVectors(a,e).normalize(),c=new L().crossVectors(o,a).normalize(),l=i*this.arcLength;this.samples.push({u:i,s:l,pos:r,tangent:a,right:o,up:c,curvature:0,bank:0})}for(let n=2;n<t-2;n++){const i=this.samples[n-2].tangent,r=this.samples[n+2].tangent,a=i.x*r.z-i.z*r.x,o=Gt.clamp(a*14,-1,1);this.samples[n].curvature=o,this.samples[n].bank=this.surface==="trail"?o*.11:o*.032}for(let n=0;n<3;n++)for(let i=1;i<t;i++)this.samples[i].bank=(this.samples[i-1].bank+this.samples[i].bank*2+this.samples[i+1].bank)*.25}sampleAtDistance(t){const e=Gt.clamp(t,0,this.arcLength-.01),n=e/this.arcLength*this.sampleCount,i=Math.floor(n),r=Math.min(this.sampleCount,i+1),a=n-i,o=this.samples[i],c=this.samples[r],l=o.pos.clone().lerp(c.pos,a),u=o.tangent.clone().lerp(c.tangent,a).normalize(),d=o.right.clone().lerp(c.right,a).normalize(),p=o.up.clone().lerp(c.up,a).normalize(),m=Gt.lerp(o.bank,c.bank,a),g=Gt.lerp(o.curvature,c.curvature,a),_=u.y,h=Math.atan2(-u.x,-u.z);return{pos:l,tangent:u,right:d,up:p,bank:m,curvature:g,slope:_,heading:h,s:e,u:e/this.arcLength}}terrainOffsetY(t,e){const n=this.halfWidth,i=this.surface==="trail",r=(a,o,c)=>{const l=Gt.clamp((c-a)/(o-a),0,1);return l*l*(3-2*l)};if(e<-n){const a=Math.abs(e+n),o=r(0,16,a),c=Math.sin(t*.022+a*.05)*3.8*o,l=i?Math.sin(a*.52)*.55*o:0;return-(a*(i?.34:.44)+Math.pow(a*.052,1.3)*1.9)+c-l-.14}if(e>n){const a=e-n,o=r(0,16,a),c=Math.sin(a*.58)*.62*o,l=Math.cos(t*.028+a*.04)*3.2*o;return a*(i?.28:.42)+c+l-.14}return-.25}worldTerrainPoint(t,e){const n=this.sampleAtDistance(t),i=n.pos.clone().addScaledVector(n.right,e);return i.y+=Math.sin(n.bank)*e+this.terrainOffsetY(t,e),i}_buildMesh(){const e=this.halfWidth,n=1.45,i=[],r=[],a=[],o=this.surface==="trail"?this.textures.trail:this.textures.asphalt,c=this.surface==="trail"?.14:.1;for(let p=0;p<=820;p++){const m=p/820*this.arcLength,g=this.sampleAtDistance(m),_=m*c,h=-(e+n*.5),f=e+n*.5,v=Math.sin(g.bank)*h,S=Math.sin(g.bank)*f,x=g.pos.clone().addScaledVector(g.right,h);x.y+=v-.08;const b=g.pos.clone().addScaledVector(g.right,-e*.18);b.y+=.03;const E=g.pos.clone().addScaledVector(g.right,e*.18);E.y+=.03;const C=g.pos.clone().addScaledVector(g.right,f);C.y+=S-.08;for(const[A,M]of[[x,0],[b,.44],[E,.56],[C,1]])i.push(A.x,A.y,A.z),r.push(M,_);if(p<820){const A=p*4;for(let M=0;M<3;M++)a.push(A+M,A+M+1,A+M+4),a.push(A+M+1,A+M+5,A+M+4)}}const l=new fe;l.setAttribute("position",new Kt(i,3)),l.setAttribute("uv",new Kt(r,2)),l.setIndex(a),l.computeVertexNormals();const u=new X({map:o.map,bumpMap:o.bumpMap,bumpScale:this.surface==="trail"?.12:.045,roughnessMap:o.roughnessMap,roughness:this.surface==="trail"?.88:.56,metalness:this.surface==="trail"?.02:.08,envMapIntensity:.9});this.roadMat=u;const d=new I(l,u);d.receiveShadow=!0,this.group.add(d)}setWetness(t=0){if(!this.roadMat||this.surface==="trail")return;const e=Gt.clamp(t,0,1);this.roadMat.roughness=.64-e*.36,this.roadMat.metalness=.06+e*.16,this.roadMat.envMapIntensity=.72+e*.78}_buildParapetsAndWalls(){const t=this.halfWidth,e=this.surface==="trail";if(!e){const p=[],m=[],g=[];for(let v=0;v<=360;v++){const S=v/360*this.arcLength,x=this.sampleAtDistance(S),b=x.pos.clone().addScaledVector(x.right,t+.72);b.y+=Math.sin(x.bank)*(t+.72)-.55;const E=b.clone().addScaledVector(x.right,.7);E.y+=2.35,p.push(b.x,b.y,b.z,E.x,E.y,E.z);const C=S*.14;if(m.push(C,0,C,1),v<360){const A=v*2;g.push(A,A+2,A+1,A+1,A+2,A+3)}}const _=new fe;_.setAttribute("position",new Kt(p,3)),_.setAttribute("uv",new Kt(m,2)),_.setIndex(g),_.computeVertexNormals();const h=new X({map:this.textures.stoneWall.map,bumpMap:this.textures.stoneWall.bumpMap,bumpScale:.15,roughness:.92}),f=new I(_,h);f.receiveShadow=!0,this.group.add(f)}const n=e?180:340,i=e?new yt(.08,.1,1.15,6):new ht(.68,.86,.84),r=e?new X({color:"#5c4028",roughness:.92}):new X({color:"#e2dfd6",roughness:.82}),a=e?null:new ht(.72,.16,.88),o=e?null:new X({color:"#a82c26",roughness:.72}),c=new Dn(i,r,n);c.castShadow=!0,c.receiveShadow=!0;const l=a?new Dn(a,o,n):null,u=new Qt;for(let d=0;d<n;d++){const p=(d+.5)/n*this.arcLength,m=this.sampleAtDistance(p),g=-(t+(e?.55:.68)),_=m.pos.clone().addScaledVector(m.right,g);_.y+=Math.sin(m.bank)*g+(e?.42:.28),u.position.copy(_),u.rotation.set(0,Math.atan2(-m.tangent.x,-m.tangent.z),0),u.updateMatrix(),c.setMatrixAt(d,u.matrix),l&&(u.position.y+=.48,u.updateMatrix(),l.setMatrixAt(d,u.matrix))}if(this.group.add(c),l&&this.group.add(l),!e){const p=new ht(.12,.88,.06),m=new X({color:"#f2b705",emissive:"#a16a00",emissiveIntensity:.42,roughness:.3}),g=new Dn(p,m,140);for(let _=0;_<140;_++){const h=(_+.3)/140*this.arcLength,f=this.sampleAtDistance(h),S=(f.curvature>0?-1:1)*(t+.58),x=f.pos.clone().addScaledVector(f.right,S);x.y+=Math.sin(f.bank)*S+.44,u.position.copy(x),u.rotation.set(0,Math.atan2(-f.tangent.x,-f.tangent.z),0),u.updateMatrix(),g.setMatrixAt(_,u.matrix)}this.group.add(g)}}}function jr(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}class B0{constructor(t,e,n,i,r=null){this.scene=t,this.road=e,this.mood=n,this.textures=i,this.loc=r,this.pal=r?.terrainPalette||null,this.group=new Ct,this.cloudSprites=[],this._buildSky(n),this._buildLights(n),this._buildTerrain(e),this._buildKanchenjunga(e,n),this._buildVegetation(e),this._buildCloudSea(e,n),this.scene.add(this.group),this.scene.fog=new Qa(new At(n.fogColor),n.fogDensity)}_buildSky(t){const e=new pe(2400,64,48);this.skyUniforms={uZenith:{value:new At(t.zenithColor)},uHorizon:{value:new At(t.horizonColor)},uSunColor:{value:new At(t.sunGlow)},uSunDir:{value:new L(...t.sunDir).normalize()},uTime:{value:0},uNight:{value:t.night||0}};const n=new Fe({side:Le,depthWrite:!1,fog:!1,uniforms:this.skyUniforms,vertexShader:`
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
      `});this.skyMesh=new I(e,n),this.group.add(this.skyMesh)}_buildLights(t){this.hemi=new Lu(t.hemiSky,t.hemiGround,t.hemiIntensity*1.18),this.group.add(this.hemi),this.ambient=new Nu(t.ambientColor,t.ambientIntensity*1.15),this.group.add(this.ambient),this.sun=new ic(t.sunColor,t.sunIntensity),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=10,this.sun.shadow.camera.far=260;const e=80;this.sun.shadow.camera.left=-e,this.sun.shadow.camera.right=e,this.sun.shadow.camera.top=e,this.sun.shadow.camera.bottom=-e,this.sun.shadow.bias=-.0042,this.sun.shadow.normalBias=.32,this.sun.shadow.radius=2.5,this.sunDirVec=new L(...t.sunDir).normalize(),this.sun.position.copy(this.sunDirVec).multiplyScalar(120),this.group.add(this.sun),this.group.add(this.sun.target),this.rim=new ic("#b7d0f2",.85),this.rim.position.set(-this.sunDirVec.x*80,45,-this.sunDirVec.z*80),this.group.add(this.rim)}updateSunFollow(t){this.skyMesh.position.copy(t),this.sun.position.copy(t).addScaledVector(this.sunDirVec,110),this.sun.target.position.copy(t),this.kanchenjungaGroup&&this.kanchenjungaGroup.position.set(t.x-140,t.y-32,t.z-940)}_buildTerrain(t){const n=t.halfWidth,i=t.surface==="trail",r=this.loc?.id==="manali",a=this.loc?.id==="ladakh",o=new X({map:r||a?null:this.textures.teaGarden.map,bumpMap:r||a?null:this.textures.teaGarden.bumpMap,bumpScale:r||a?.04:.09,roughness:r?.82:.92,metalness:r?.04:0,vertexColors:!0,color:this.pal?this.pal.base:i?"#c6d6b0":"#bfd0ac",side:Pe}),c=x=>{const b=x.length,E=[],C=[],A=[],M=[],y=new At(this.pal?.edge||"#5f5440"),R=new At(this.pal?.mid||(i?"#4f7a38":"#3f6934")),U=new At(this.pal?.high||"#223b26"),B=new At(this.pal?.far||"#34483f"),k=new At;for(let j=0;j<=460;j++){const W=j/460*t.arcLength;for(let et=0;et<b;et++){const nt=x[et],ct=Math.abs(nt),Ut=t.worldTerrainPoint(W,nt);E.push(Ut.x,Ut.y,Ut.z),C.push(ct*.06,W*.028);const Yt=.88+.24*Math.sin(W*.045+ct*.09);ct<n+2.5?k.copy(y).lerp(R,.35):ct<34?k.copy(R).lerp(U,Math.min(1,(ct-8)/28)):k.copy(U).lerp(B,Math.min(1,(ct-34)/140)),k.multiplyScalar(Yt),A.push(k.r,k.g,k.b)}if(j<460){const et=j*b;for(let nt=0;nt<b-1;nt++)M.push(et+nt,et+nt+1,et+nt+b),M.push(et+nt+1,et+nt+b+1,et+nt+b)}}const G=new fe;G.setAttribute("position",new Kt(E,3)),G.setAttribute("uv",new Kt(C,2)),G.setAttribute("color",new Kt(A,3)),G.setIndex(M),G.computeVertexNormals();const q=new I(G,o);return q.receiveShadow=!0,q},l=[-190,-120,-68,-36,-18,-9,-(n+.45)],u=[n+.45,9,18,36,68,120,190];this.group.add(c(l)),this.group.add(c(u));const d=new fe,p=[],m=[],g=[],_=jr(t.chapter.seed+77),h=2,f=72,v=t.sampleAtDistance(t.arcLength*.5).pos;for(let x=0;x<h;x++){const b=560+x*360,E=x===0?-55:-30,C=x===0?145:230;for(let A=0;A<=f;A++){const M=A/f*Math.PI*2,y=v.x+Math.sin(M)*b,R=v.z+Math.cos(M)*b,U=E+(Math.sin(M*5+x)*.5+.5)*C+(Math.cos(M*13+x*2)*.3+.3)*C*.42+_()*20;p.push(y,E-180,R,y,U,R);const B=x===0?new At(this.pal?.ridgeBot||"#213634"):new At("#2e3e52"),k=x===0?new At(this.pal?.ridgeTop||"#3e5a49"):new At("#5a6d82");if(g.push(B.r,B.g,B.b,k.r,k.g,k.b),A<f){const G=(x*(f+1)+A)*2;m.push(G,G+1,G+2,G+1,G+3,G+2)}}}d.setAttribute("position",new Kt(p,3)),d.setAttribute("color",new Kt(g,3)),d.setIndex(m),d.computeVertexNormals();const S=new X({vertexColors:!0,roughness:1,side:Pe});this.group.add(new I(d,S))}_buildKanchenjunga(t,e){const n=new Ct,i=t.sampleAtDistance(t.arcLength*.85).pos;n.position.set(i.x-160,i.y-38,i.z-960);const r=[{x:-560,h:320,r:300},{x:-275,h:435,r:325},{x:0,h:540,r:380},{x:270,h:415,r:305},{x:540,h:305,r:285}],a=new X({color:this.pal?.peakRock||"#2d3a52",roughness:.94,flatShading:!0,fog:!0}),o=new X({color:this.pal?.peakSnow||"#d4dde6",emissive:e.sunGlow,emissiveIntensity:.03,roughness:.72,flatShading:!0,fog:!0});r.forEach((c,l)=>{const u=new ze(c.r,c.h,14),d=new I(u,a);d.position.set(c.x,c.h*.42,l%2*-65),d.rotation.y=l*.7,d.scale.set(1.25,1,.82),n.add(d);const p=new ze(c.r*.62,c.h*.57,14),m=new I(p,o);m.position.set(c.x,c.h*.71,l%2*-65),m.rotation.y=l*.7,m.scale.set(1.26,1,.84),n.add(m)}),this.kanchenjungaGroup=n,this.snowMat=o,this.group.add(n)}applyMood(t){this.mood=t,this.skyUniforms.uZenith.value.set(t.zenithColor),this.skyUniforms.uHorizon.value.set(t.horizonColor),this.skyUniforms.uSunColor.value.set(t.sunGlow),this.skyUniforms.uNight&&(this.skyUniforms.uNight.value=t.night||0),this.sunDirVec.set(...t.sunDir).normalize(),this.skyUniforms.uSunDir.value.copy(this.sunDirVec),this.sun.color.set(t.sunColor),this.sun.intensity=t.sunIntensity,this.ambient.color.set(t.ambientColor),this.ambient.intensity=t.ambientIntensity*1.12,this.hemi.color.set(t.hemiSky),this.hemi.groundColor.set(t.hemiGround),this.hemi.intensity=t.hemiIntensity*1.15,this.scene.fog&&(this.scene.fog.color.set(t.fogColor),this.scene.fog.density=t.fogDensity),this.snowMat&&(this.snowMat.color.set("#d4dde6").lerp(new At(t.snowTint),.35),this.snowMat.emissive.set(t.sunGlow),this.snowMat.emissiveIntensity=t.id==="golden"?.08:t.id==="dusk"?.09:t.id==="dawn"?.04:.015),this.cloudMat&&(this.cloudMat.color.set(t.cloudColor),this.cloudMat.opacity=t.rain>.3?.44:.28)}_buildVegetation(t){const e=jr(t.chapter.seed+303),n=t.surface==="trail",i=n?680:620,r=new yt(.16,.34,8.2,8),a=new X({color:"#3e2c1d",roughness:.96}),o=new ze(2.85,5.4,9),c=new ze(2.2,4.9,9),l=new ze(1.45,4.2,9),u=new X({color:"#ffffff",roughness:.84,flatShading:!0}),d=new Dn(r,a,i),p=new Dn(o,u,i),m=new Dn(c,u,i),g=new Dn(l,u,i);p.castShadow=!0,m.castShadow=!0,g.castShadow=!0;const _=(this.pal?.treeColors||["#193722","#1f4328","#274f2d","#2c5832","#1c3c29"]).map(b=>new At(b)),h=new Qt;for(let b=0;b<i;b++){const E=15+e()*(t.arcLength-35),A=(e()<.38?-1:1)<0?-(t.halfWidth+8.5+e()*52):t.halfWidth+(n?5.2:8.5)+e()*48,M=t.worldTerrainPoint(E,A),y=.72+e()*1.02,R=e()*Math.PI*2;h.position.set(M.x,M.y+2.4*y-.8,M.z),h.rotation.set(0,R,0),h.scale.set(y,y,y),h.updateMatrix(),d.setMatrixAt(b,h.matrix),h.position.set(M.x,M.y+5.7*y,M.z),h.updateMatrix(),p.setMatrixAt(b,h.matrix),h.position.set(M.x,M.y+8.3*y,M.z),h.rotation.set(0,R+.55,0),h.updateMatrix(),m.setMatrixAt(b,h.matrix),h.position.set(M.x,M.y+10.6*y,M.z),h.rotation.set(0,R+1.1,0),h.updateMatrix(),g.setMatrixAt(b,h.matrix);const U=_[Math.floor(e()*_.length)];p.setColorAt(b,U),m.setColorAt(b,U.clone().multiplyScalar(1.12)),g.setColorAt(b,U.clone().multiplyScalar(1.22))}this.group.add(d,p,m,g);const f=n?680:420,v=new ht(2.6,1.35,1.25),S=new X({color:this.pal?.bushColor||(n?"#3d7029":"#356129"),roughness:.92,flatShading:!0}),x=new Dn(v,S,f);x.receiveShadow=!0;for(let b=0;b<f;b++){const E=12+e()*(t.arcLength-28),A=(e()<.5?-1:1)<0?-(t.halfWidth+2.8+e()*26):t.halfWidth+(n?2.1:5.4)+e()*22,M=t.worldTerrainPoint(E,A),y=t.sampleAtDistance(E),R=.72+e()*.65;h.position.set(M.x,M.y+.15,M.z),h.rotation.set(0,Math.atan2(-y.tangent.x,-y.tangent.z),0),h.scale.set(R,.8+e()*.35,R*1.1),h.updateMatrix(),x.setMatrixAt(b,h.matrix)}this.group.add(x)}_buildCloudSea(t,e){const n=jr(901),i=new rs({map:this.textures.glowSprite,color:e.cloudColor,transparent:!0,opacity:e.id==="mist"?.42:.28,depthWrite:!1});this.cloudMat=i;for(let r=0;r<60;r++){const a=n()*t.arcLength,o=t.sampleAtDistance(a),c=-(32+n()*190),l=new hl(i),u=o.pos.clone().addScaledVector(o.right,c);u.y-=18+n()*34,l.position.copy(u);const d=65+n()*115;l.scale.set(d*1.8,d*.72,1),l.userData={baseX:u.x,speed:1.5+n()*2.5,phase:n()*Math.PI*2},this.group.add(l),this.cloudSprites.push(l)}}update(t,e){this.skyUniforms?.uTime&&(this.skyUniforms.uTime.value=e);for(const n of this.cloudSprites)n.position.x=n.userData.baseX+Math.sin(e*.08+n.userData.phase)*14}}function k0(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Ys(s,t,e,n,i,r="#5e6d73"){const a=new Ct,o=new I(new ht(t,e,n),new X({map:s.makeBuildingFacade(i,Math.max(2,Math.round(t/2.2)),Math.max(1,Math.round(e/2.8))),roughness:.85}));o.position.y=e*.5,o.castShadow=!0,o.receiveShadow=!0,a.add(o);const c=new I(new ht(t*1.02,8.5,n*1.02),new X({map:s.stoneWall.map,bumpMap:s.stoneWall.bumpMap,bumpScale:.14,roughness:.94}));c.position.y=-4.2,c.receiveShadow=!0,a.add(c);const l=new I(new ze(Math.hypot(t,n)*.58,2.1,4),new X({map:s.tinRoof.map,bumpMap:s.tinRoof.bumpMap,bumpScale:.1,color:r,roughness:.58,metalness:.35}));return l.rotation.y=Math.PI*.25,l.position.y=e+1.02,l.scale.set(1.06,1,n/t),l.castShadow=!0,a.add(l),a}function z0(s,t,e,n="#1b5139"){const i=new Ct,r=new X({color:"#2b2d30",metalness:.5,roughness:.5});for(const o of[-1.25,1.25]){const c=new I(new yt(.06,.06,7.6,6),r);c.position.set(o,-.6,0),i.add(c)}const a=new I(new ht(3.2,1.38,.1),new X({map:s.makeSignTexture(t,e,n),roughness:.45}));return a.position.y=2.7,a.castShadow=!0,i.add(a),i}function V0(s,t,e,n){const i=t.sampleAtDistance(e),r=new Ct,a=new X({color:"#4d3a27",roughness:.92}),o=6.2;for(const m of[-1,1]){const g=i.pos.clone().addScaledVector(i.right,m*(n+1.1)),_=new I(new yt(.07,.1,o,6),a);_.position.set(g.x,g.y+o*.5-.2,g.z),_.castShadow=!0,r.add(_)}const c=(n+1.1)*2,l=new Bn(c,.65,14,2),u=l.attributes.position;for(let m=0;m<u.count;m++){const _=u.getX(m)/(c*.5);u.setY(m,u.getY(m)-(1-_*_)*.68)}l.computeVertexNormals();const d=new X({map:s.prayerFlag,side:Pe,roughness:.85}),p=new I(l,d);return p.position.copy(i.pos),p.position.y+=o-.72,p.rotation.y=Math.atan2(-i.tangent.x,-i.tangent.z),r.add(p),{group:r,mesh:p,phase:e*.17}}function es(s,t="#2a221c"){const e=new Ct,n=new I(new yt(.24,.3,1.12,8),new X({color:s,roughness:.88}));n.position.y=.72,n.castShadow=!0,e.add(n);const i=new I(new pe(.18,10,10),new X({color:"#c48d68",roughness:.75}));i.position.y=1.48,e.add(i);const r=new I(new yt(.2,.23,.14,10),new X({color:t,roughness:.85}));return r.position.y=1.62,e.add(r),e}class G0{constructor(t,e,n,i){this.scene=t,this.road=e,this.chapter=n,this.textures=i,this.group=new Ct,this.prayerFlags=[],this.trainState=null,this._buildPrayerFlags(),this._buildRoadsideSettlements(),this._buildSignposts(),this._buildBatasiaLoop(),this._buildGhoomMonastery(),this._buildHappyValleyEstate(),this._buildChowrastaMall(),this._buildTigerHillObservatory(),this.scene.add(this.group)}_buildPrayerFlags(){for(let e=0;e<28;e++){const n=90+(e+.3)/28*(this.road.arcLength-140),i=V0(this.textures,this.road,n,this.road.halfWidth);this.group.add(i.group),this.prayerFlags.push(i)}}_buildRoadsideSettlements(){const t=k0(this.chapter.seed+505),e=["#d6c7ac","#b6cbd6","#dfc3a8","#c6d1b6","#e0d6c2"],n=["#3d5c66","#7d3a2d","#495259","#2f5e4d"],i=34;for(let r=0;r<i;r++){const a=90+r/i*(this.road.arcLength-190)+(t()-.5)*32,o=this.road.sampleAtDistance(a),l=(t()<.25?-1:1)*(this.road.halfWidth+9.2+t()*4.5),u=this.road.worldTerrainPoint(a,l),d=Ys(this.textures,5+t()*4.5,4.6+t()*3.8,4.6+t()*3.2,e[Math.floor(t()*e.length)],n[Math.floor(t()*n.length)]);d.position.copy(u),d.position.y-=.4,d.rotation.y=Math.atan2(-o.tangent.x,-o.tangent.z),this.group.add(d)}{const a=this.road.sampleAtDistance(128),o=this.road.worldTerrainPoint(128,this.road.halfWidth+5.2),c=Ys(this.textures,4.6,3.2,3.4,"#e0c79c","#8f3224");c.position.copy(o),c.position.y-=.1,c.rotation.y=Math.atan2(-a.tangent.x,-a.tangent.z)-.35,this.group.add(c);const l=this.road.worldTerrainPoint(124,this.road.halfWidth+2.2),u=es("#b54242","#e0a938");u.position.copy(l),u.position.y+=.05,this.group.add(u)}}_buildSignposts(){const t=(e,n,i,r,a)=>{const o=e*this.road.arcLength,c=this.road.sampleAtDistance(o),l=z0(this.textures,i,r,a),u=n*(this.road.halfWidth+1.5),d=this.road.worldTerrainPoint(o,u);l.position.set(d.x,Math.max(d.y,c.pos.y-.1),d.z),l.rotation.y=Math.atan2(c.tangent.x,c.tangent.z),this.group.add(l)};t(.015,-1,"BATASIA LOOP","ELEV. 2,120 M","#1b5139"),t(.16,-1,"GHOOM MONASTERY","ELEV. 2,258 M","#702b24"),t(.32,1,"HAPPY VALLEY","TEA ESTATE · RAIN","#235933"),t(.52,-1,"CHOWRASTA","MALL ROAD · 2,140 M","#1b5139"),t(.7,1,"HILL CART RD","HAIRPIN CLIMB","#b87a14"),t(.86,-1,"TIGER HILL","OBSERVATORY 2,590 M","#702b24")}_buildBatasiaLoop(){const e=this.road.worldTerrainPoint(148,-26);e.y+=1.2;const n=new Ct;n.position.copy(e);const i=new I(new yt(20,25,18,36),new X({map:this.textures.stoneWall.map,bumpMap:this.textures.stoneWall.bumpMap,bumpScale:.18,roughness:.92}));i.position.y=-6.75,i.receiveShadow=!0,n.add(i);const r=new I(new yt(19.6,19.6,.35,36),new X({color:"#3b6633",roughness:.92}));r.position.y=2.2,r.receiveShadow=!0,n.add(r);const a=new I(new ht(5.5,2.2,5.5),new X({color:"#c8c4b8",roughness:.85}));a.position.y=3.2,n.add(a);const o=new I(new yt(.65,1.35,9.5,4),new X({color:"#d8d4c8",roughness:.8}));o.position.y=8.8,o.rotation.y=Math.PI*.25,o.castShadow=!0,n.add(o);const c=17.5,l=new I(new qe(c,.55,6,48),new X({color:"#45484c",roughness:.9}));l.rotation.x=Math.PI*.5,l.position.y=2.45,n.add(l);const u=new Ct;u.position.y=2.65,n.add(u);const d=[],p=new X({map:this.textures.dhrTrainSide,roughness:.45}),m=new X({color:"#dfe3e6",roughness:.5}),g=new Ct,_=new I(new yt(.75,.78,3.2,14),new X({color:"#215486",metalness:.55,roughness:.35}));_.rotation.x=Math.PI*.5,_.position.set(0,1.15,.5),g.add(_);const h=new I(new ht(1.75,2.2,1.85),new X({color:"#215486",roughness:.45}));h.position.set(0,1.3,-1.5),g.add(h);const f=new I(new yt(.24,.32,1.15,10),new X({color:"#1b1d20",metalness:.7,roughness:.35}));f.position.set(0,2.05,1.35),g.add(f),d.push(g),u.add(g);for(let v=0;v<2;v++){const S=new Ct,x=new I(new ht(1.85,2,4.6),p);x.position.y=1.25,S.add(x);const b=new I(new ht(2,.28,4.85),m);b.position.y=2.38,S.add(b),d.push(S),u.add(S)}this.group.add(n),this.trainState={center:e,trackRadius:c,cars:d,angle:.4,steamPoint:new Qt},f.add(this.trainState.steamPoint),this.trainState.steamPoint.position.y=.65}_buildGhoomMonastery(){const t=this.road.arcLength*.175,e=this.road.sampleAtDistance(t),n=this.road.worldTerrainPoint(t,13.5);n.y+=.2;const i=new Ct;i.position.copy(n),i.rotation.y=Math.atan2(-e.tangent.x,-e.tangent.z);const r=new X({map:this.textures.monasteryWall,roughness:.78}),a=new X({color:"#e6b742",emissive:"#784e00",emissiveIntensity:.35,metalness:.85,roughness:.22}),o=new I(new ht(15,7.5,11),r);o.position.y=3.75,o.castShadow=!0,o.receiveShadow=!0,i.add(o);const c=new I(new ze(11.5,3.2,4),a);c.position.y=9,c.rotation.y=Math.PI*.25,i.add(c);const l=new I(new ht(7.2,2.8,5.4),r);l.position.y=10.2,i.add(l);const u=new I(new ze(6.2,2.6,4),a);u.position.y=12.6,u.rotation.y=Math.PI*.25,i.add(u);const d=new I(new yt(.1,.55,2.6,10),a);d.position.y=14.8,i.add(d);const p=new cr("#ffbb66",14,24);p.position.set(-4,3,6.2),i.add(p);for(let g=0;g<5;g++){const _=new I(new yt(.28,.28,.65,10),a);_.position.set(-5+g*1.1,1.35,5.9),i.add(_)}const m=es("#9e1f1f","#e0a938");m.position.set(-7.2,0,6.6),i.add(m),this.group.add(i)}_buildHappyValleyEstate(){const t=this.road.arcLength*.35,e=this.road.sampleAtDistance(t),n=this.road.worldTerrainPoint(t,14.5),i=new Ct;i.position.copy(n),i.rotation.y=Math.atan2(-e.tangent.x,-e.tangent.z);const r=Ys(this.textures,16,7.2,9.5,"#e8e2d2","#2b6147");i.add(r);const a=new I(new yt(.45,.72,11,10),new X({color:"#6b4739",roughness:.9}));a.position.set(6.2,5.5,-2.5),i.add(a);const o=es("#3a7352","#4a372a");o.position.set(-5.8,0,5.5),i.add(o),this.group.add(i)}_buildChowrastaMall(){const t=this.road.arcLength*.545,e=this.road.sampleAtDistance(t),n=this.road.worldTerrainPoint(t,12.5),i=new Ct;i.position.copy(n),i.rotation.y=Math.atan2(-e.tangent.x,-e.tangent.z);const r=Ys(this.textures,6.5,11.5,6.5,"#dfd4bf","#702b24");i.add(r);const a=new I(new hn(1.15,20),new X({color:"#f7efd8",emissive:"#ffcf88",emissiveIntensity:.55}));a.position.set(0,9.2,3.32),i.add(a);const o=es("#9c6334","#262b30");o.position.set(-6.2,0,2.5),i.add(o),this.group.add(i)}_buildTigerHillObservatory(){const t=this.road.arcLength-22,e=this.road.sampleAtDistance(t),n=e.pos.clone().addScaledVector(e.right,-1.5),i=new Ct;i.position.copy(n),i.rotation.y=Math.atan2(-e.tangent.x,-e.tangent.z);const r=new I(new yt(14,16,1.2,24),new X({map:this.textures.stoneWall.map,roughness:.85}));r.position.set(0,-.4,-14),r.receiveShadow=!0,i.add(r);const a=new I(new yt(4.2,4.9,8.2,16),new X({color:"#dfd6c5",roughness:.75}));a.position.set(6.5,4.1,-12),a.castShadow=!0,i.add(a);const o=new I(new pe(4.5,18,12,0,Math.PI*2,0,Math.PI*.5),new X({color:"#39556e",metalness:.6,roughness:.3}));o.position.set(6.5,8.1,-12),i.add(o);const c=new cr("#ffaa55",22,42);c.position.set(0,6.2,-10),i.add(c);const l=es("#465a73","#2e2924");l.position.set(-2.5,.2,-6.5),i.add(l),this._buildArrivalBeacon(e,"#ff9f5a"),this.group.add(i)}_buildArrivalBeacon(t,e){const n=new Ct,i=new Te({color:e,transparent:!0,opacity:.22,depthWrite:!1,blending:ls,side:Pe}),r=new I(new yt(2.6,3.8,34,18,1,!0),i);r.position.copy(t.pos),r.position.y+=17,n.add(r);const a=new I(new qe(this.road.halfWidth*.92,.14,10,32),new Te({color:e}));a.rotation.x=Math.PI*.5,a.position.copy(t.pos),a.position.y+=.2,n.add(a),this.group.add(n)}update(t,e){for(const n of this.prayerFlags)n.mesh.rotation.x=Math.sin(e*2.6+n.phase)*.18;this.trainState&&(this.trainState.angle+=t*.18,this.trainState.cars.forEach((n,i)=>{const r=this.trainState.angle-i*.34;n.position.set(Math.cos(r)*this.trainState.trackRadius,0,Math.sin(r)*this.trainState.trackRadius),n.rotation.y=-r}))}}function H0(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}const Uc=[{t:"DARJEELING CHAI",s:"Fresh First Flush",bg:"#7a3322"},{t:"HOT MOMOS",s:"Steamed & Fried",bg:"#91421e"},{t:"GHOOM BAZAAR",s:"Local Market",bg:"#1b5139"},{t:"HILL BAKERY",s:"Warm Buns & Tea",bg:"#5a3a22"},{t:"TEA HOUSE",s:"Since 1954",bg:"#264f44"},{t:"PHARMACY",s:"Hill Medical Store",bg:"#204a6c"},{t:"WOOLEN SHOP",s:"Shawls & Caps",bg:"#6b3248"},{t:"MOTO GARAGE",s:"Tyres & Repairs",bg:"#3a424c"}],Nc=["#d9ccb8","#c7b8a3","#b8c4bc","#d4b898","#c4a892","#b9c2cc","#c9b498"],Fc=["#4f6166","#6e4738","#48594f","#57616d","#73543d"];function W0(s,t,e,n,i,r,a){const o=new Ct,c=new I(new ht(t,e,n),new X({map:s.makeBuildingFacade(i,Math.max(2,Math.round(t/2.2)),Math.max(1,Math.round(e/2.6))),roughness:.85}));c.position.y=e*.5,c.castShadow=!0,c.receiveShadow=!0,o.add(c);const l=new I(new ht(t*1.03,12,n*1.03),new X({map:s.stoneWall.map,bumpMap:s.stoneWall.bumpMap,bumpScale:.14,roughness:.94}));l.position.y=-5.9,o.add(l);const u=new I(new ht(t*.96,.14,1.5),new X({color:a.bg,roughness:.72}));u.position.set(0,2.75,n*.5+.65),u.rotation.x=.24,o.add(u);const d=new I(new ht(Math.min(t*.88,3.6),.96,.12),new X({map:s.makeSignTexture(a.t,a.s,a.bg),roughness:.48}));d.position.set(0,3.4,n*.5+.12),o.add(d);const p=new I(new ze(Math.hypot(t,n)*.59,2,4),new X({map:s.tinRoof.map,color:r,roughness:.55,metalness:.35}));p.rotation.y=Math.PI*.25,p.position.y=e+.96,p.scale.set(1.06,1,n/t),p.castShadow=!0,o.add(p);const m=new I(new pe(.11,8,8),new Te({color:"#ffd994"}));return m.position.set(0,2.48,n*.5+1.05),o.add(m),o}function Va(s,t){const e=new Ct,n=new I(new yt(.1,.11,.82,8),new X({color:"#242933",roughness:.9}));n.position.y=.41,e.add(n);const i=new I(new We(.15,.34,6,10),new X({color:s,roughness:.86}));i.position.y=1.05,e.add(i);const r=new I(new qe(.1,.03,6,10),new X({color:t,roughness:.88}));r.rotation.x=Math.PI*.5,r.position.y=1.32,e.add(r);const a=new I(new pe(.125,10,10),new X({color:"#b8825a",roughness:.7}));return a.position.y=1.48,e.add(a),e}function X0(s,t,e,n){const i=t.sampleAtDistance(e),r=t.worldTerrainPoint(e,t.halfWidth+4.2),a=new Ct;a.position.copy(r),a.rotation.y=Math.atan2(-i.tangent.x,-i.tangent.z);const o=new X({color:"#614026",roughness:.88}),c=new X({map:s.tinRoof.map,color:"#6e4e38",roughness:.58,metalness:.32});for(const[S,x]of[[-1.9,-1],[1.9,-1],[-1.9,1],[1.9,1]]){const b=new I(new yt(.065,.075,2.75,6),o);b.position.set(S,1.37,x),a.add(b)}const l=new I(new ht(4.4,.14,2.8),c);l.position.set(0,2.82,0),l.rotation.x=-.14,l.castShadow=!0,a.add(l);const u=new I(new ht(3.6,.92,.9),o);u.position.set(0,.46,-.35),u.castShadow=!0,a.add(u);const d=new I(new ht(3.4,.9,.1),new X({map:s.makeSignTexture(`${n.split(" ")[0].toUpperCase()} CHAI`,"Hot Darjeeling Tea · Rest Stop","#7a3322"),roughness:.46}));d.position.set(0,3.25,.95),a.add(d);const p=new I(new pe(.14,10,10),new Te({color:"#ffcf7a"}));p.position.set(0,2.48,.35),a.add(p);const m=new cr("#ffb963",4.5,16,1.6);m.position.set(0,2.4,.5),a.add(m);const g=new I(new yt(.14,.18,.24,10),new X({color:"#b8bec4",metalness:.9,roughness:.25}));g.position.set(-.7,1.04,-.35),a.add(g);const _=new X({color:"#f2ece1",roughness:.3});for(const S of[-.1,.35,.78]){const x=new I(new yt(.048,.036,.095,10),_);x.position.set(S,.97,-.2),a.add(x)}const h=Va("#8f4b2c","#e8c170");h.position.set(-.85,0,-1.2),a.add(h);const f=Va("#425948","#c44536");f.position.set(1.05,0,.75),f.rotation.y=-1.2,a.add(f);const v=new I(new ht(4.6,6,3.4),new X({map:s.stoneWall.map,roughness:.95}));return v.position.y=-3,a.add(v),a}class q0{constructor(t,e,n){this.group=new Ct,this.bulbs=[],this.locals=[],this.flags=[];const i=H0(2027),r=new X({color:"#24292f",metalness:.65,roughness:.42}),a=new Te({color:"#ffcf80"}),o=new X({color:"#787b7d",roughness:.9});for(const c of e.townZones||[]){const l=c.startS,u=c.endS;for(let d=l;d<u;d+=16+i()*8){const p=e.sampleAtDistance(d),m=Math.atan2(-p.tangent.x,-p.tangent.z);for(const g of[-1,1]){if(g===-1&&i()<.34)continue;const _=5.4+i()*3.8,h=4.6+i()*4.4,f=4.4+i()*2.2,v=g*(e.halfWidth+4+f*.45),S=e.worldTerrainPoint(d,v),x=Uc[Math.floor(i()*Uc.length)],b=Nc[Math.floor(i()*Nc.length)],E=Fc[Math.floor(i()*Fc.length)],C=W0(n,_,h,f,b,E,x);if(C.position.copy(S),C.rotation.y=m+(g===1?-Math.PI*.5:Math.PI*.5),this.group.add(C),i()<.55){const A=e.worldTerrainPoint(d+(i()-.5)*4,g*(e.halfWidth+1.45)),M=Va(["#7d3b46","#3b5c49","#5e4b3a","#44586e","#8c5233"][Math.floor(i()*5)],["#e8b366","#c44536","#e6dfd3","#6da384"][Math.floor(i()*4)]);M.position.copy(A),M.rotation.y=m+(g===1?-Math.PI*.5:Math.PI*.5)+(i()-.5)*.6,M.userData={baseY:A.y,phase:i()*Math.PI*2},this.group.add(M),this.locals.push(M)}}if(Math.floor(d)%32<20)for(const g of[-1,1]){const _=p.pos.clone().addScaledVector(p.right,g*(e.halfWidth+.55)),h=new I(new ht(.95,.24,14),o);h.position.set(_.x,_.y+.08,_.z),h.rotation.y=m,this.group.add(h)}if(Math.floor(d-l)%42<18){for(const v of[-1,1]){const S=p.pos.clone().addScaledVector(p.right,v*(e.halfWidth+1)),x=new I(new yt(.06,.09,5.4,6),r);x.position.set(S.x,S.y+2.5,S.z),this.group.add(x);const b=new I(new pe(.16,8,8),a);b.position.set(S.x,S.y+5.2,S.z),this.group.add(b)}const g=(e.halfWidth+1.1)*2,_=new Bn(g,.45,10,1),h=_.attributes.position;for(let v=0;v<h.count;v++){const S=h.getX(v)/(g*.5);h.setY(v,h.getY(v)-(1-S*S)*.55)}_.computeVertexNormals();const f=new I(_,new X({map:n.prayerFlag,side:Pe,roughness:.85}));f.position.copy(p.pos),f.position.y+=5.1,f.rotation.y=m,this.group.add(f),this.flags.push({mesh:f,phase:d*.13})}}this.group.add(X0(n,e,c.chaiStopS,c.name))}t.add(this.group)}update(t){for(const e of this.flags)e.mesh.rotation.x=Math.sin(t*2.1+e.phase)*.06;for(const e of this.locals)e.position.y=e.userData.baseY+Math.abs(Math.sin(t*1.4+e.userData.phase))*.025}}function Y0(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function $0(){const s=new Ct,t=new X({color:"#5a5f5d",roughness:.94,flatShading:!0}),e=new X({color:"#3f5a38",roughness:.95,flatShading:!0});for(let n=0;n<3;n++){const i=n===0?.68:.42+Math.random()*.16,r=new I(new so(i,0),n===2?e:t);r.position.set((n-1)*.56,i*.52,n%2*.25),r.scale.set(1.2,.78,1),r.rotation.set(n*.5,n*1.1,0),r.castShadow=!0,r.receiveShadow=!0,s.add(r)}return s}function K0(){const s=new Ct,t=new X({color:"#e6631e",roughness:.55}),e=new X({color:"#f2eee4",roughness:.6}),n=new X({color:"#26292e",metalness:.5,roughness:.5});for(const r of[-1,1]){const a=new I(new yt(.05,.06,1.15,6),n);a.position.set(r,.57,0),a.castShadow=!0,s.add(a)}for(let r=0;r<5;r++){const a=new I(new ht(.46,.26,.09),r%2===0?t:e);a.position.set(-.92+r*.46,.86,0),a.castShadow=!0,s.add(a)}const i=new I(new pe(.09,10,8),new X({color:"#ffb324",emissive:"#ff9000",emissiveIntensity:2.2}));i.position.set(0,1.12,0),s.add(i);for(const r of[-1.45,1.45]){const a=new I(new ze(.18,.48,8),t);a.position.set(r,.24,.35),a.castShadow=!0,s.add(a)}return{group:s,beacon:i}}function j0(){const s=new Ct,t=new X({color:"#4c3522",roughness:.96}),e=new I(new yt(.24,.29,3.1,8),t);return e.rotation.z=Math.PI*.5,e.position.y=.22,e.castShadow=!0,s.add(e),s}function Z0(){const s=new I(new hn(1.75,18),new X({color:"#2e4147",metalness:.78,roughness:.08,transparent:!0,opacity:.72}));return s.rotation.x=-Math.PI*.5,s.scale.set(1.25,.9,1),s.position.y=.05,s}function J0(s){const t=new Ct,e=new X({color:"#e8b31e",roughness:.65}),n=new X({color:"#222428",roughness:.75}),i=6,r=s*1.85/i;for(let a=0;a<i;a++){const o=new I(new yt(.24,.24,r,10,1,!1,0,Math.PI),a%2===0?e:n);o.rotation.z=Math.PI*.5,o.rotation.x=-Math.PI*.5,o.position.set(-s*.92+(a+.5)*r,.01,0),o.scale.set(.65,1,1.8),t.add(o)}return t}function Q0(s="#d9d3c7"){const t=new Ct,e=new X({color:s,roughness:.95}),n=new X({color:"#2e2721",roughness:.85}),i=new I(new ht(.46,.44,.92),e);i.position.y=.56,i.castShadow=!0,t.add(i);const r=new I(new ht(.26,.28,.34),e);r.position.set(0,.78,-.52),t.add(r);for(const a of[-.09,.09]){const o=new I(new ze(.032,.2,6),n);o.position.set(a,.97,-.44),o.rotation.x=-.5,t.add(o)}for(const[a,o]of[[-.14,-.32],[.14,-.32],[-.14,.32],[.14,.32]]){const c=new I(new yt(.045,.038,.42,6),n);c.position.set(a,.21,o),t.add(c)}return t}function tg(){const s=new Ct,t=new I(new ht(.75,.52,.06),new X({color:"#f7ebd0",emissive:"#f2b857",emissiveIntensity:.55,roughness:.4}));t.position.y=1.15,s.add(t);const e=new I(new yt(.11,.11,.08,12),new X({color:"#c22929",emissive:"#941818",emissiveIntensity:.65}));e.rotation.x=Math.PI*.5,e.position.set(0,1.15,.04),s.add(e);const n=new I(new qe(.65,.035,8,22),new Te({color:"#ffd37a",transparent:!0,opacity:.72}));return n.rotation.x=Math.PI*.5,n.position.y=.18,s.add(n),{group:s,card:t,seal:e}}class eg{constructor(t,e,n=404){this.scene=t,this.road=e,this.group=new Ct,this.items=[],this.postcards=[],this.goats=[],this.beacons=[];const i=Y0(n),r=185,o=e.arcLength-180-r,c=56;for(let u=0;u<c;u++){const d=(u+.35+i()*.4)/c,p=r+d*o,m=e.sampleAtDistance(p),_=(i()<.5?-1:1)*(1.55+i()*1.45),h=i();let f="boulder",v,S=1.1;if(d>.25&&d<.55&&h<.35)f="puddle",v=Z0(),S=1.65;else if(d>.28&&d<.58&&h<.58)f="log",v=j0(),S=1.35;else if(h<.72)f="boulder",v=$0(),S=1.1;else if(h<.88){f="barricade";const b=K0();v=b.group,this.beacons.push(b.beacon),S=1.2}else{f="breaker",v=J0(e.halfWidth),v.position.copy(m.pos),v.rotation.y=Math.atan2(-m.tangent.x,-m.tangent.z),this.group.add(v),this.items.push({type:f,mesh:v,s:p,lat:0,radius:e.halfWidth,hitCd:0});continue}const x=m.pos.clone().addScaledVector(m.right,_);x.y+=Math.sin(m.bank)*_,v.position.copy(x),v.rotation.y=Math.atan2(-m.tangent.x,-m.tangent.z),this.group.add(v),this.items.push({type:f,mesh:v,s:p,lat:_,radius:S,hitCd:0})}const l=12;for(let u=0;u<l;u++){const d=r+(u+.5)/l*o,p=e.sampleAtDistance(d),m=(u%2===0?-1:1)*(e.halfWidth*.42),g=Q0(u%3===0?"#3c352f":"#e0d9cb"),_=p.pos.clone().addScaledVector(p.right,m);_.y+=Math.sin(p.bank)*m,g.position.copy(_),g.rotation.y=Math.atan2(-p.tangent.x,-p.tangent.z)+Math.PI*.5*(m>0?1:-1),this.group.add(g),this.goats.push({mesh:g,s:d,lat:m,targetLat:m,scooted:!1,hitCd:0,smp:p})}for(let u=0;u<12;u++){const d=210+u/11.4*(e.arcLength-360),p=e.sampleAtDistance(d),m=Math.sin(u*1.9)*(e.halfWidth*.46),g=tg(),_=p.pos.clone().addScaledVector(p.right,m);_.y+=Math.sin(p.bank)*m,g.group.position.copy(_),this.group.add(g.group),this.postcards.push({...g,s:d,lat:m,collected:!1,phase:u*.8})}this.scene.add(this.group)}shooGoatsNear(t){let e=!1;for(const n of this.goats)Math.abs(n.s-t)<42&&!n.scooted&&(n.scooted=!0,n.targetLat=Math.sign(n.lat||1)*(this.road.halfWidth+1.8),e=!0);return e}update(t,e,n,i){const r={hitObstacle:null,splash:!1,jump:!1,postcardIndex:-1},a=1.2+Math.sin(e*7)*1.2;for(const o of this.beacons)o.material.emissiveIntensity=a;for(let o=0;o<this.postcards.length;o++){const c=this.postcards[o];i&&i.has(o)&&(c.collected=!0),c.group.visible=!c.collected,!c.collected&&(c.card.rotation.y=e*1.8+c.phase,c.card.position.y=1.15+Math.sin(e*3+c.phase)*.14,c.seal.rotation.z=e*1.8+c.phase,c.seal.position.y=c.card.position.y,Math.abs(c.s-n.s)<2.2&&Math.abs(c.lat-n.lat)<1.85&&(c.collected=!0,c.group.visible=!1,r.postcardIndex=o))}for(const o of this.goats){if(Math.abs(o.lat-o.targetLat)>.08){o.lat+=Math.sign(o.targetLat-o.lat)*t*4.5;const c=o.smp.pos.clone().addScaledVector(o.smp.right,o.lat);c.y+=Math.sin(o.smp.bank)*o.lat+Math.abs(Math.sin(e*12))*.12,o.mesh.position.copy(c)}o.hitCd=Math.max(0,o.hitCd-t),!o.scooted&&o.hitCd<=0&&Math.abs(o.s-n.s)<1.8&&Math.abs(o.lat-n.lat)<1.15&&(o.hitCd=1.5,o.scooted=!0,o.targetLat=Math.sign(o.lat||1)*(this.road.halfWidth+1.8),n.speed*=.62,n.bumpShake=.8,r.hitObstacle="goat")}for(const o of this.items){o.hitCd>0&&(o.hitCd-=t);const c=Math.abs(o.s-n.s);if(c>2.8)continue;if(o.type==="breaker"){o.hitCd<=0&&c<1.1&&n.speed>7&&(o.hitCd=1.2,n.triggerJump(Math.min(5.2,n.speed*.22)),r.jump=!0);continue}Math.abs(o.lat-n.lat)<o.radius&&o.hitCd<=0&&(o.hitCd=1,o.type==="puddle"?(n.speed*=.9,n.slipTimer=.9,n.bumpShake=Math.max(n.bumpShake,.35),r.splash=!0):n.jumpHeight<.45&&(n.speed*=.52,n.latVel=Math.sign(n.lat-o.lat||1)*5.6,n.bumpShake=1,n.suspVel-=4.2,r.hitObstacle=o.type))}return r}}function lr(s,t,e,n,i=.16,r=18){const a=new Ct,o=new qe(s-t*.84,t,18,40),c=new I(o,n);c.rotation.y=Math.PI*.5,c.castShadow=!0,a.add(c);const l=new X({color:e,metalness:.86,roughness:.22}),u=new qe(s-t*1.54,t*.34,12,34),d=new I(u,l);d.rotation.y=Math.PI*.5,a.add(d);const p=new X({color:"#22262c",metalness:.82,roughness:.3}),m=new I(new yt(.058,.058,.135,16),p);m.rotation.z=Math.PI*.5,a.add(m);const g=new X({color:"#b4bcc4",metalness:.92,roughness:.2}),_=(s-t*1.58)*2,h=new yt(.005,.005,_,5);for(let S=0;S<r/2;S++){const x=new I(h,g);x.rotation.x=S/(r/2)*Math.PI,x.position.x=S%2===0?.019:-.019,a.add(x)}const f=new X({color:"#c4cbd2",metalness:.96,roughness:.24}),v=new I(new yt(i,i,.012,26),f);return v.rotation.z=Math.PI*.5,v.position.x=-.072,a.add(v),a}function ng(s,t){const e=[new st(.001,-.34),new st(.11,-.29),new st(.18,-.18),new st(.215,-.03),new st(.195,.12),new st(.13,.25),new st(.065,.33),new st(.001,.35)],n=new ur(e,28);n.rotateX(Math.PI*.5),n.scale(1.04,.72,1);const i=new I(n,s);i.castShadow=!0,i.receiveShadow=!0;const r=new Ct;r.add(i);const a=new I(new ht(.032,.016,.56),t);a.position.set(0,.155,-.02),r.add(a);const o=new X({color:"#1b1d20",roughness:.92});for(const c of[-1,1]){const l=new I(new ht(.02,.085,.21),o);l.position.set(c*.195,-.01,.09),l.rotation.y=c*-.14,r.add(l);const u=new I(new yt(.038,.038,.012,16),t);u.rotation.z=Math.PI*.5,u.position.set(c*.21,.02,-.09),r.add(u)}return r}function ig(s=`WB 74
J 4208`){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d");e.fillStyle="#f2f0e6",e.fillRect(0,0,256,128),e.strokeStyle="#1b1d20",e.lineWidth=8,e.strokeRect(6,6,244,116),e.fillStyle="#1b1d20",e.font="bold 42px monospace",e.textAlign="center",e.textBaseline="middle";const n=s.split(`
`);e.fillText(n[0],128,42),e.fillText(n[1]||"",128,88);const i=new Ri(t);return i.colorSpace=be,i}function El(s=!1){const t=new Ct,e=new X({color:s?"#2f5e5b":"#41392c",roughness:.86}),n=new X({color:s?"#1c2426":"#2a2219",roughness:.78}),i=new X({color:s?"#222529":"#3d2415",roughness:.68}),r=new X({color:s?"#d95b26":"#21150e",roughness:.55}),a=new X({color:"#d4a656",metalness:.88,roughness:.25}),o=[];for(const c of[-1,1]){const l=s?new L(c*.32,.11,-.07):new L(c*.33,.14,.02),u=s?new L(c*.44,-.08,.34):new L(c*.45,-.09,.38),d=l.clone().add(new L(c*.015,-.01,.075)),p=d.clone().sub(u),m=p.length(),g=new I(new yt(.039,.052,m,12),e);g.position.copy(u).addScaledVector(p,.5),g.quaternion.setFromUnitVectors(new L(0,1,0),p.clone().normalize()),t.add(g);const _=new I(new yt(.043,.043,.045,12),n);if(_.position.copy(d).addScaledVector(p.clone().normalize(),-.03),_.quaternion.copy(g.quaternion),t.add(_),c===-1){const b=new I(new yt(.022,.022,.014,14),a);b.position.copy(d).add(new L(-.01,.032,.025)),b.rotation.z=.25,t.add(b);const E=new I(new hn(.017,14),new Te({color:"#1b2024"}));E.position.copy(b.position).add(new L(0,.008,0)),E.rotation.x=-Math.PI*.5,t.add(E)}const h=new Ct;h.position.copy(l);const f=new I(new ht(.095,.044,.088),i);f.position.set(0,.022,.026),h.add(f);const v=new I(new ht(.092,.02,.028),r);v.position.set(0,.042,.002),h.add(v);const S=new I(new We(.012,.038,4,6),i);S.position.set(-c*.052,.012,.008),S.rotation.z=c*.85,h.add(S);const x=new Ct;x.position.set(0,.022,-.012);for(let b=0;b<4;b++){const E=-.034+b*.023,C=new I(new We(.0105,.048,4,6),i);C.position.set(E,-.012,-.02),C.rotation.x=.88,x.add(C)}h.add(x),o.push(x),t.add(h)}return t.visible=!1,{group:t,fingerGroups:o}}function Al(s=!1){const t=new Ct,e=new X({color:s?"#2f5e5b":"#41392c",roughness:.82}),n=new X({color:"#241e18",roughness:.78}),i=new X({color:"#222833",roughness:.9}),r=new X({color:"#b57f58",roughness:.68}),a=new X({color:"#2b1c13",roughness:.65}),o=new X({color:"#6b4c30",roughness:.86}),c=new X({color:"#3b291a",roughness:.88}),l=new X({color:s?"#222529":"#3d2415",roughness:.65}),u=new Ct;u.position.set(0,s?.99:.77,s?.16:.22),u.rotation.x=s?-.52:-.22;const d=new I(new We(.16,.3,8,14),e);d.scale.set(1.18,1,.72),d.position.y=.26,d.castShadow=!0,u.add(d);const p=new I(new qe(.085,.024,8,16),n);p.rotation.x=Math.PI*.5,p.position.set(0,.49,-.01),u.add(p);const m=new I(new ht(.28,.34,.14),o);m.position.set(0,.29,.16),m.castShadow=!0,u.add(m);for(const A of[-1,1]){const M=new I(new ht(.04,.36,.24),c);M.position.set(A*.11,.31,.04),u.add(M)}const g=new I(new ht(.125,.085,.022),new X({color:"#eeddb8",roughness:.72}));g.position.set(.05,.42,.24),g.rotation.z=-.18,u.add(g);const _=new I(new yt(.019,.019,.01,12),new X({color:"#bf2222",emissive:"#6e0e0e",emissiveIntensity:.6}));_.rotation.x=Math.PI*.5,_.position.set(.05,.42,.254),u.add(_);const h=new I(new yt(.054,.06,.08,12),r);h.position.set(0,.52,-.02),u.add(h);const f=new ki({color:s?"#d95b26":"#232830",metalness:s?.25:.45,roughness:s?.3:.24,clearcoat:.78,clearcoatRoughness:.14}),v=new I(new pe(.146,22,18),f);v.position.set(0,.65,-.03),v.scale.set(.95,1.03,1.12),v.castShadow=!0,u.add(v);const S=new I(new ht(.035,.02,.26),new X({color:"#e8b366",roughness:.3}));if(S.position.set(0,.79,-.03),u.add(S),s){const A=new I(new ht(.22,.024,.15),f);A.position.set(0,.69,-.18),A.rotation.x=.24,u.add(A)}else{const A=new ki({color:"#d89d4a",metalness:.9,roughness:.08,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.92}),M=new I(new pe(.14,16,12,-Math.PI*.34,Math.PI*.68,Math.PI*.32,Math.PI*.36),A);M.position.set(0,.65,-.048),M.rotation.y=Math.PI,u.add(M)}const x=new X({color:"#c43e31",roughness:.92,side:Pe}),b=new I(new Bn(.12,.62,2,8),x);b.position.set(.06,.45,.25),b.rotation.x=Math.PI*.42,u.add(b);for(const A of[-1,1]){const M=new I(new pe(.068,10,10),e);M.position.set(A*.19,.42,-.01),u.add(M);const y=new I(new We(.044,.22,6,8),e);y.position.set(A*.24,.36,-.11),y.rotation.set(1.05,0,A*-.22),u.add(y);const R=new I(new We(.038,.22,6,8),e);R.position.set(A*.29,.32,-.29),R.rotation.set(1.38,0,A*-.08),u.add(R);const U=new I(new pe(.046,10,10),l);U.position.set(A*(s?.31:.33),.32,s?-.45:-.42),u.add(U)}t.add(u);const E=new Ct,C=new Ct;for(const[A,M]of[[-1,E],[1,C]]){M.position.set(A*.145,s?.88:.72,s?.12:.18);const y=new I(new We(.062,.28,6,10),i);y.position.set(A*.045,-.12,-.14),y.rotation.x=.86,M.add(y);const R=new I(new pe(.06,8,8),n);R.position.set(A*.058,-.22,-.27),M.add(R);const U=new I(new We(.05,.28,6,10),i);U.position.set(A*.06,-.36,-.24),U.rotation.x=-.3,M.add(U);const B=new I(new ht(.1,.085,.22),a);B.position.set(A*.06,-.51,-.22),M.add(B),t.add(M)}return{rider:t,torsoPivot:u,scarf:b,leftLeg:E,rightLeg:C}}function Cl(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d"),e=new Ri(s);return e.colorSpace=be,{canvas:s,ctx:t,tex:e,draw(n,i,r,a="KM/H"){t.fillStyle="#0d1318",t.fillRect(0,0,256,256),t.strokeStyle="#2d3a46",t.lineWidth=14,t.beginPath(),t.arc(128,128,102,Math.PI*.78,Math.PI*2.22),t.stroke(),t.strokeStyle=r>.82?"#ff5138":"#e8b664",t.lineWidth=14,t.beginPath(),t.arc(128,128,102,Math.PI*.78,Math.PI*(.78+r*1.44)),t.stroke(),t.fillStyle="#f2f5f8",t.font="bold 74px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText(String(Math.round(n)),128,126),t.fillStyle="#9aa8b8",t.font="bold 20px sans-serif",t.fillText(a,128,174),t.fillStyle="#f0a653",t.font="bold 26px monospace",t.fillText(i===0?"N":`G${i}`,128,214),e.needsUpdate=!0}}}function co(s,t){const e=new Ct,n=new Ct;e.add(n);const i=new ki({color:t.hex,metalness:.7,roughness:.15,clearcoat:1,clearcoatRoughness:.05}),r=new X({color:t.accent,metalness:.78,roughness:.22}),a=new X({color:"#1b1e23",metalness:.56,roughness:.42}),o=new X({color:"#dce2e8",metalness:.98,roughness:.12}),c=new X({color:"#2b2f35",metalness:.82,roughness:.32}),l=new X({color:t.seat,roughness:.72,metalness:.06}),u=new X({color:"#ffaa22",emissive:"#e07a00",emissiveIntensity:.7}),d=new X({color:"#191b1f",bumpMap:s.tireTread,bumpScale:.03,roughness:.92}),p=.34,m=.35,g=lr(p,.095,t.rim,d,.155,18);g.position.set(0,p,.74),n.add(g);const _=(lt,Et,Dt=.026,gt=a,$t=n)=>{const vt=new L(...lt),P=new L(...Et),w=vt.distanceTo(P),z=new I(new yt(Dt,Dt,w,10),gt);z.position.copy(vt).addScaledVector(P.clone().sub(vt),.5),z.quaternion.setFromUnitVectors(new L(0,1,0),P.clone().sub(vt).normalize()),z.castShadow=!0,$t.add(z)};_([0,.78,-.45],[0,.64,.2],.032),_([0,.78,-.45],[0,.28,-.26],.028),_([0,.28,-.26],[0,.26,.24],.028);for(const lt of[-1,1])_([lt*.12,.34,.24],[lt*.145,p,.74],.023),_([lt*.1,.58,.26],[lt*.145,p+.02,.74],.02);const h=ng(i,r);h.position.set(0,.81,-.09),h.rotation.x=.16,n.add(h);const f=new I(new yt(.042,.042,.026,16),o);f.position.set(0,.965,-.14),n.add(f);const v=new I(new ht(.32,.034,.38),a);v.position.set(0,.67,.3),v.rotation.x=-.12,n.add(v);const S=new I(new ht(.3,.056,.35),l);S.position.set(0,.708,.3),S.rotation.x=-.12,S.castShadow=!0,n.add(S);for(const lt of[-1,1]){const Et=new I(new yt(.024,.024,.09,10),o);Et.position.set(lt*.1,.62,.38),n.add(Et)}const x=new I(new qe(p+.035,.08,10,26,Math.PI*.68),i);x.rotation.set(0,Math.PI*.5,.58),x.position.set(0,p,.74),x.scale.set(1,1,1.38),x.castShadow=!0,n.add(x);const b=new X({color:"#ff2b2b",emissive:"#ff1f1f",emissiveIntensity:1.4,roughness:.2}),E=new I(new ht(.18,.028,.032),b);E.position.set(0,.61,1.01),E.rotation.x=-.45,n.add(E);const C=new I(new ht(.16,.09,.015),new Te({map:ig(`WB 74
J 4208`)}));C.position.set(0,.5,1.05),C.rotation.x=-.3,n.add(C);for(const lt of[-1,1]){const Et=new I(new pe(.024,8,8),u);Et.position.set(lt*.14,.58,.99),n.add(Et)}const A=new I(new ht(.28,.28,.36),a);A.position.set(0,.44,-.02),A.castShadow=!0,n.add(A);const M=new I(new yt(.118,.122,.24,12),c);M.position.set(0,.58,-.08),M.rotation.x=-.18,n.add(M);for(let lt=0;lt<6;lt++){const Et=new I(new ht(.27,.011,.2),o);Et.position.set(0,.5+lt*.03,-.08),n.add(Et)}const y=new I(new ht(.26,.24,.045),c);y.position.set(0,.48,-.34),y.rotation.x=-.25,n.add(y);const R=[];for(const lt of[-1,1]){_([lt*.09,.56,-.16],[lt*.17,.32,-.22],.026,o),_([lt*.17,.32,-.22],[lt*.21,.25,.28],.029,o);const Et=new I(new yt(.045,.035,.64,14),c);Et.rotation.x=Math.PI*.47,Et.position.set(lt*.22,.28,.57),Et.castShadow=!0,n.add(Et);const Dt=new I(new hn(.034,12),new Te({color:"#0b0c0d"}));Dt.position.set(lt*.22,.31,.892),n.add(Dt);const gt=new Qt;gt.position.set(lt*.22,.31,.9),n.add(gt),R.push(gt)}const U=new Ct;U.position.set(0,.79,-.45),n.add(U);const B=-.46,k=new Ct;k.rotation.x=B,U.add(k);for(const lt of[-1,1]){const Et=new I(new yt(.029,.029,.46,12),a);Et.position.set(lt*.125,-.18,0),k.add(Et);const Dt=new I(new yt(.022,.022,.38,12),o);Dt.position.set(lt*.125,-.42,0),k.add(Dt);for(let gt=0;gt<4;gt++){const $t=new I(new qe(.031,.008,6,12),a);$t.rotation.x=Math.PI*.5,$t.position.set(lt*.125,-.26-gt*.028,0),k.add($t)}}const G=new I(new ht(.32,.042,.115),a);G.position.set(0,.04,0),k.add(G);const q=lr(m,.08,t.rim,d,.17,18);q.position.set(0,-.62,.02),k.add(q);const j=new I(new ht(.055,.09,.065),new X({color:"#c94c24",metalness:.72,roughness:.28}));j.position.set(-.09,-.58,-.11),k.add(j);const W=new I(new qe(m+.032,.07,8,22,Math.PI*.44),i);W.rotation.set(0,Math.PI*.5,1),W.position.set(0,-.62,.02),k.add(W);const et=new I(new yt(.112,.092,.125,22),a);et.rotation.x=Math.PI*.5,et.position.set(0,.06,-.18),k.add(et);const nt=new I(new hn(.098,22),new X({color:"#fff6e0",emissive:"#ffe7b3",emissiveIntensity:2.3,roughness:.12}));nt.position.set(0,.06,-.246),nt.rotation.y=Math.PI,k.add(nt);const ct=new vl("#ffefd1",15,62,Math.PI*.23,.55,1.25);ct.position.set(0,.06,-.25);const Ut=new Qt;Ut.position.set(0,-2.5,-24),k.add(Ut),ct.target=Ut,k.add(ct);const Yt=new I(new yt(.015,.015,.78,12),a);Yt.rotation.z=Math.PI*.5,Yt.position.set(0,.14,.02),U.add(Yt);const K=[];for(const lt of[-1,1]){const Et=new I(new yt(.022,.022,.14,10),l);Et.rotation.z=Math.PI*.5,Et.position.set(lt*.34,.14,.02),U.add(Et);const Dt=new I(new ht(.115,.013,.019),o);Dt.position.set(lt*.28,.136,-.045),U.add(Dt),K.push(Dt);const gt=new I(new yt(.008,.008,.1,6),a);gt.position.set(lt*.41,.09,.02),gt.rotation.z=lt*.42,U.add(gt);const $t=new I(new yt(.056,.056,.014,18),a);$t.rotation.x=Math.PI*.5,$t.position.set(lt*.43,.04,.03),U.add($t);const vt=new I(new hn(.049,18),new X({color:"#9ab4cc",metalness:1,roughness:.06}));vt.position.set(lt*.43,.04,.038),U.add(vt)}const Y=Cl();Y.draw(0,1,.12);const ot=new I(new yt(.068,.062,.042,22),a);ot.rotation.x=Math.PI*.32,ot.position.set(.08,.17,-.09),U.add(ot);const rt=new I(new hn(.058,22),new Te({map:Y.tex}));rt.rotation.x=-Math.PI*.18,rt.position.set(.08,.185,-.071),U.add(rt);const Tt=El(!1);U.add(Tt.group);const{rider:qt,torsoPivot:Pt,scarf:re}=Al(!1);n.add(qt);const ae=new Qt;ae.position.set(0,.08,1.05),n.add(ae);const kt=new Qt;kt.position.set(0,1.21,.25),n.add(kt);let D=!0;return{type:"jawa",root:e,leanGroup:n,steerGroup:U,frontWheel:q,rearWheel:g,rider:qt,torsoPivot:Pt,scarf:re,headlight:ct,tailLightMat:b,exhaustAnchors:R,rearTireAnchor:ae,fpvAnchor:kt,setHeadlight(lt){D=lt,ct.intensity=lt?15:0,nt.material.emissiveIntensity=lt?2.3:.2},isHeadlightOn(){return D},setLivery(lt){i.color.set(lt.hex),r.color.set(lt.accent),l.color.set(lt.seat)},updateVisuals(lt,Et,Dt){q.rotation.x-=lt.speed*Et/m,g.rotation.x-=lt.speed*Et/p,n.rotation.z=lt.lean,n.rotation.x=lt.pitch,U.rotation.y=lt.steer*.48;const gt=Math.sin(Dt*(18+lt.rpm*48))*(.002+lt.rpm*.0025);n.position.y=(lt.suspOffset||0)+(lt.jumpHeight||0)+gt,k.position.y=-(lt.suspOffset||0)*.45;for(let vt=0;vt<K.length;vt++)K[vt].position.z=lt.braking?-.025:-.045;for(const vt of Tt.fingerGroups)vt.rotation.x=lt.braking?.35:0;Pt.rotation.z=lt.lean*.32,re.rotation.z=Math.sin(Dt*(8+lt.speed*.45))*(.16+lt.speed*.008),re.rotation.x=Math.PI*.42-Math.min(.45,lt.speed*.015),b.emissiveIntensity=lt.braking?5.2:1.3,Math.random()<.4&&Y.draw(lt.speedKmh,lt.gear,lt.rpm,"KM/H");const $t=lt.cameraMode==="fpv";qt.visible=!$t&&!lt.hideRider,Tt.group.visible=$t}}}function sg(s,t){const e={...t,hex:t.id==="copper"?"#2c3d35":t.id==="white"?"#dcdbd2":"#8a3522",accent:"#e0b052",seat:"#2a241f"},n=co(s,e);n.type="himalayan",n.leanGroup.scale.set(1.06,1.09,1.05);const i=new X({color:"#b4bcc2",metalness:.88,roughness:.28}),r=new X({color:"#1d2126",roughness:.52,metalness:.45}),a=new ki({color:"#d8e8f2",transparent:!0,opacity:.42,roughness:.08,metalness:.1,clearcoat:1,side:Pe}),o=new I(new ht(.38,.42,.024),a);o.position.set(0,.32,-.18),o.rotation.x=-.34,n.steerGroup.add(o);for(const d of[-1,1]){const p=new I(new ht(.16,.085,.055),r);p.position.set(d*.34,.14,-.055),n.steerGroup.add(p)}const c=new I(new ze(.13,.42,4),r);c.rotation.x=-Math.PI*.46,c.scale.set(1.2,1,.45),c.position.set(0,-.06,-.34),n.steerGroup.add(c);for(const d of[-1,1]){const p=new I(new ht(.19,.34,.46),i);p.position.set(d*.28,.62,.72),p.castShadow=!0,n.leanGroup.add(p)}const l=new I(new ht(.34,.035,.32),r);l.position.set(0,.78,.94),n.leanGroup.add(l);const u=new I(new ht(.3,.05,.42),i);return u.position.set(0,.24,-.06),n.leanGroup.add(u),n}function rg(s,t){const e={...t,hex:t.id==="copper"?"#c95c24":t.id==="white"?"#e5e2d8":"#9c1c28",accent:"#dce2e8",seat:"#2e1d15"},n=co(s,e);n.type="interceptor",n.leanGroup.scale.set(1.04,1,1.08),n.torsoPivot.rotation.x=-.38;const i=new X({color:"#e6ecf2",metalness:.98,roughness:.09}),r=new ki({color:e.hex,metalness:.72,roughness:.14,clearcoat:1,clearcoatRoughness:.05});for(const c of[-1,1]){const l=new I(new yt(.052,.032,.78,16),i);l.rotation.x=Math.PI*.43,l.position.set(c*.22,.44,.62),l.castShadow=!0,n.leanGroup.add(l)}const a=new I(new pe(.16,16,12,0,Math.PI*2,0,Math.PI*.52),r);a.scale.set(1,.75,1.45),a.position.set(0,.72,.62),n.leanGroup.add(a);const o=new I(new yt(.058,.052,.04,18),i);return o.rotation.x=Math.PI*.32,o.position.set(-.08,.17,-.09),n.steerGroup.add(o),n}function ag(s){const t=new Ct,e=new Ct;t.add(e);const n=new ki({color:"#2e6f56",metalness:.48,roughness:.26,clearcoat:.78}),i=new X({color:"#1b1d20",metalness:.5,roughness:.44}),r=new X({color:"#d09b3b",metalness:.92,roughness:.16}),a=new X({color:"#d9482c",metalness:.8,roughness:.22}),o=new X({color:"#181a1c",bumpMap:s.tireTread,bumpScale:.045,roughness:.94}),c=(Y,ot,rt=.02,Tt=n,qt=e)=>{const Pt=new L(...Y),re=new L(...ot),ae=Pt.distanceTo(re),kt=new I(new yt(rt,rt,ae,10),Tt);kt.position.copy(Pt).addScaledVector(re.clone().sub(Pt),.5),kt.quaternion.setFromUnitVectors(new L(0,1,0),re.clone().sub(Pt).normalize()),kt.castShadow=!0,qt.add(kt)},l=.37,u=lr(l,.05,"#232629",o,.115,22);u.position.set(0,l,.62),e.add(u),c([0,.86,-.34],[0,.66,.16],.025),c([0,.76,-.36],[0,.38,.11],.03),c([0,.38,.11],[0,.84,.22],.021);for(const Y of[-1,1])c([Y*.045,.38,.12],[Y*.072,l,.62],.014),c([Y*.045,.62,.2],[Y*.072,l,.62],.012);c([.055,.44,.11],[.055,.42,.62],.005,i),c([.055,.32,.11],[.055,.31,.62],.005,i);const d=new I(new yt(.034,.034,.17,12),new X({color:"#d8e3e6",roughness:.4}));d.position.set(0,.56,-.09),d.rotation.x=.75,e.add(d);const p=new I(new yt(.027,.027,.22,12),a);p.position.set(0,.62,-.02),p.rotation.x=1.2,e.add(p),c([0,.82,.22],[0,.96,.26],.016,i);const m=new I(new ht(.13,.036,.27),i);m.position.set(0,.98,.25),e.add(m);const g=new Ct;g.position.set(0,.38,.11);const _=new I(new yt(.09,.09,.01,20),i);_.rotation.z=Math.PI*.5,_.position.x=.055,g.add(_);for(const Y of[-1,1]){const ot=new I(new ht(.016,.18,.028),i);ot.position.set(Y*.08,Y*.085,0),g.add(ot);const rt=new I(new ht(.092,.02,.092),a);rt.position.set(Y*.13,Y*.16,0),g.add(rt)}e.add(g);const h=new Ct;h.position.set(0,.86,-.35),e.add(h);const f=-.52,v=new Ct;v.rotation.x=f,h.add(v);for(const Y of[-1,1]){const ot=new I(new yt(.019,.019,.34,10),r);ot.position.set(Y*.072,-.15,0),v.add(ot);const rt=new I(new yt(.023,.023,.38,10),i);rt.position.set(Y*.072,-.41,0),v.add(rt);const Tt=new I(new yt(.018,.018,.016,10),a);Tt.position.set(Y*.072,.03,0),v.add(Tt)}const S=new I(new ht(.18,.034,.056),i);S.position.set(0,.02,0),v.add(S);const x=lr(l,.05,"#232629",o,.115,22);x.position.set(0,-.58,.02),v.add(x);const b=new I(new ht(.045,.04,.08),a);b.position.set(0,.08,-.04),h.add(b);const E=Cl();E.draw(0,1,.1,"MTB");const C=new I(new ht(.088,.022,.098),i);C.position.set(0,.155,-.09),C.rotation.x=.65,h.add(C);const A=new I(new Bn(.076,.084),new Te({map:E.tex}));A.position.set(0,.164,-.08),A.rotation.x=-Math.PI*.5+.65,h.add(A);const M=new I(new yt(.014,.014,.78,10),i);M.rotation.z=Math.PI*.5,M.position.set(0,.11,-.07),h.add(M);for(const Y of[-1,1]){const ot=new I(new yt(.02,.02,.135,10),a);ot.rotation.z=Math.PI*.5,ot.position.set(Y*.33,.11,-.07),h.add(ot)}const y=new I(new pe(.023,14,12),r);y.position.set(-.22,.136,-.07),h.add(y);const R=new vl("#e8f4ff",10,48,Math.PI*.24,.55,1.3);R.position.set(0,.13,-.12);const U=new Qt;U.position.set(0,-2.2,-22),h.add(U),R.target=U,h.add(R);const B=new X({color:"#ff2b2b",emissive:"#ff1f1f",emissiveIntensity:1}),k=new I(new ht(.05,.028,.02),B);k.position.set(0,.94,.3),e.add(k);const G=El(!0);h.add(G.group);const{rider:q,torsoPivot:j,scarf:W,leftLeg:et,rightLeg:nt}=Al(!0);e.add(q);const ct=new Qt;ct.position.set(0,.08,.92),e.add(ct);const Ut=new Qt;Ut.position.set(0,1.29,.23),e.add(Ut);let Yt=0,K=!0;return{type:"mtb",root:t,leanGroup:e,steerGroup:h,frontWheel:x,rearWheel:u,rider:q,torsoPivot:j,scarf:W,headlight:R,tailLightMat:B,exhaustAnchors:[],rearTireAnchor:ct,fpvAnchor:Ut,setHeadlight(Y){K=Y,R.intensity=Y?10:0},isHeadlightOn(){return K},setLivery(){},updateVisuals(Y,ot,rt){x.rotation.x-=Y.speed*ot/l,u.rotation.x-=Y.speed*ot/l,e.rotation.z=Y.lean*1.15,e.rotation.x=Y.pitch*1.15,e.position.y=(Y.suspOffset||0)+(Y.jumpHeight||0),v.position.y=-(Y.suspOffset||0)*.55,h.rotation.y=Y.steer*.52,Y.throttle>.1&&Y.speed>.6&&(Yt+=ot*(4.5+Y.speed*.42)),g.rotation.x=Yt,et.position.y=.88+Math.sin(Yt)*.06,nt.position.y=.88-Math.sin(Yt)*.06;for(const qt of G.fingerGroups)qt.rotation.x=Y.braking?.32:0;j.rotation.z=Y.lean*.45,j.rotation.x=-.52-Y.throttle*.12,W.rotation.z=Math.sin(rt*(7+Y.speed*.4))*(.14+Y.speed*.008),B.emissiveIntensity=Y.braking?3.8:.8,Math.random()<.35&&E.draw(Y.speedKmh,Y.gear,Y.rpm,"KM/H");const Tt=Y.cameraMode==="fpv";q.visible=!Tt&&!Y.hideRider,G.group.visible=Tt}}}class og{constructor(t="jawa"){this.bikeType=t,this.reset(0,0)}_spec(){return nn.find(t=>t.id===this.bikeType)||nn[0]}setBikeType(t){this.bikeType=t,this.speed>this.maxSpeed()&&(this.speed=this.maxSpeed())}maxSpeed(){return this._spec().maxSpeed}reset(t=4,e=0){this.s=t,this.lat=e,this.speed=0,this.latVel=0,this.lean=0,this.pitch=0,this.steer=0,this.rpm=.14,this.gear=1,this.manualGear=!1,this.throttle=0,this.braking=!1,this.boosting=!1,this.stamina=1,this.hitCooldown=0,this.bumpShake=0,this.offroad=!1,this.suspOffset=0,this.suspVel=0,this.jumpHeight=0,this.jumpVel=0,this.slipTimer=0}shiftGear(t){const e=this.bikeType==="jawa"?6:12;this.manualGear=!0,this.gear=Gt.clamp(this.gear+t,1,e)}triggerJump(t=4.2){this.jumpHeight<.08&&(this.jumpVel=t,this.suspVel+=2.2)}update(t,e,n,i=0){const r=this._spec(),a=r.hasEngine,o=n.sampleAtDistance(this.s),c=n.getRoadCondition?n.getRoadCondition(this.s).cond:"good";this.throttle=e.forward?1:0,this.braking=!!e.brake,this.boosting=!!e.boost&&this.throttle>0&&this.stamina>.04,this.boosting?this.stamina=Math.max(0,this.stamina-t*.22):this.stamina=Math.min(1,this.stamina+t*(a?.16:.24));const l=Math.min(1,22.22/Math.max(1,r.maxSpeed)),u=c==="town"?l:c==="broken"?.65:c==="rough"?.85:c==="snow"?.76+(r.snowGrip-.7)*.45:1,d=c==="broken"?.62:c==="rough"?.82:c==="snow"?r.snowGrip:c==="town"?.94:1,p=-o.slope*(a?11.5:17),m=this.maxSpeed()*u*(this.boosting&&c!=="town"?a?1.18:1.24:1),g=this.boosting&&c!=="town"?r.boostAccel:r.accel;let _=p;if(this.throttle>0){const G=Gt.clamp(this.speed/m,0,1);_+=g*(1-G*.62)}else _-=this.speed*(a?.32:.18)+(a?1.05:.42);const h=(i>.35||this.slipTimer>0?.72:1)*d;if(this.braking&&this.jumpHeight<.05&&(_-=(a?22:17)*h),this.speed>2&&this.jumpHeight<.05)if(c==="broken"){const G=Math.sin(this.s*1.9)*Math.cos(this.s*.73);this.bumpShake=Math.max(this.bumpShake,Math.min(.85,this.speed/20*Math.abs(G)*.95)),this.suspVel+=G*t*20}else if(c==="rough"){const G=Math.sin(this.s*2.6);this.bumpShake=Math.max(this.bumpShake,Math.min(.38,this.speed/26*Math.abs(G)*.45)),this.suspVel+=G*t*7}else c==="town"&&(this.bumpShake=Math.max(this.bumpShake,.04*(this.speed/12)));const f=n.halfWidth-.65;this.offroad=Math.abs(this.lat)>n.halfWidth-.3,this.offroad&&this.jumpHeight<.05&&(_-=this.speed*.65,this.bumpShake=Math.max(this.bumpShake,Math.min(1,this.speed*.04)),this.suspVel-=Math.sin(this.s*3.1)*t*12),this.speed=Gt.clamp(this.speed+_*t,0,m),e.brake&&this.speed<.2&&(this.speed=0);const v=(e.right?1:0)-(e.left?1:0);this.steer=Gt.lerp(this.steer,-v,Math.min(1,t*11));const S=Gt.clamp(this.speed/5.5,.28,1),x=(a?10.2:11.8)*S,b=v*x,E=o.curvature*this.speed*this.speed*(a?.0085:.011),C=(i>.35||this.slipTimer>0?4.4:8.2)*Math.max(.65,d);this.latVel=Gt.lerp(this.latVel,b-E,Math.min(1,t*C)),this.lat+=this.latVel*t,Math.abs(this.lat)>f&&(this.lat=Math.sign(this.lat)*f,this.latVel*=-.25,this.speed*=.9,this.bumpShake=.65,this.suspVel-=2.4),this.s=Math.min(n.arcLength-6,this.s+this.speed*t),(this.jumpHeight>0||this.jumpVel>0)&&(this.jumpVel-=18*t,this.jumpHeight+=this.jumpVel*t,this.jumpHeight<=0&&(this.jumpHeight=0,this.suspVel=Math.max(-5.5,this.jumpVel*.55),this.bumpShake=Math.max(this.bumpShake,.45),this.jumpVel=0));const M=(this.jumpHeight===0&&this.speed>2?Math.sin(this.s*.65)*.008+Math.cos(this.s*1.45)*.005:0)+(this.braking?-.025:this.throttle>0?.012:0),y=110,R=14;this.suspVel+=(y*(M-this.suspOffset)-R*this.suspVel)*t,this.suspOffset=Gt.clamp(this.suspOffset+this.suspVel*t,-.09,.08);const U=Gt.clamp(-v*(a?.44:.52)*Gt.clamp(this.speed/9,.15,1)-o.curvature*.12,-.58,.58);this.lean=Gt.lerp(this.lean,U,Math.min(1,t*8.5));const B=this.jumpHeight>.05?Math.min(.18,this.jumpVel*.03):this.braking?-.105:this.throttle>0?this.boosting?a?.115:.09:.045:0;this.pitch=Gt.lerp(this.pitch,B,Math.min(1,t*8.5)),this.bumpShake=Math.max(0,this.bumpShake-t*2.8),this.hitCooldown=Math.max(0,this.hitCooldown-t),this.slipTimer=Math.max(0,this.slipTimer-t);const k=this.speed*3.6;if(a){const G=[0,30,58,86,116,146,205];if(!this.manualGear){let nt=1;for(let ct=1;ct<=5;ct++)k>G[ct]&&(nt=ct+1);this.gear=nt}const q=G[this.gear-1]||0,j=G[this.gear]||205,W=.14+Gt.clamp((k-q)/Math.max(12,j-q),0,1)*.72,et=this.throttle>0?Math.min(1,W+.14):Math.max(.13,W-.12);this.rpm=Gt.lerp(this.rpm,et,Math.min(1,t*7))}else this.manualGear||(this.gear=Math.min(12,Math.max(1,Math.ceil(k/5.5)))),this.rpm=Gt.clamp(this.speed/this.maxSpeed(),0,1);return{s:this.s,lat:this.lat,speed:this.speed,speedKmh:k,lean:this.lean,pitch:this.pitch,steer:this.steer,gear:this.gear,rpm:this.rpm,throttle:this.throttle,braking:this.braking,boosting:this.boosting,stamina:this.stamina,bumpShake:this.bumpShake,suspOffset:this.suspOffset,jumpHeight:this.jumpHeight,slipping:this.slipTimer>0,sample:n.sampleAtDistance(this.s)}}}function cg(s="#f2f0e6",t="#1e4d7a"){const e=new Ct,n=new X({color:s,roughness:.35,metalness:.3}),i=new X({color:t,roughness:.4}),r=new X({color:"#1b2836",roughness:.15,metalness:.7}),a=new X({color:"#1b1d20",roughness:.85}),o=new I(new ht(1.95,.85,4.35),n);o.position.y=.78,o.castShadow=!0,o.receiveShadow=!0,e.add(o);const c=new I(new ht(1.98,.18,4.37),i);c.position.y=.85,e.add(c);const l=new I(new ht(1.86,.78,2.75),n);l.position.set(0,1.56,.25),l.castShadow=!0,e.add(l);const u=new I(new ht(1.9,.46,2.45),r);u.position.set(0,1.62,.25),e.add(u);const d=new I(new ht(1.62,.1,2.15),a);d.position.set(0,2.02,.35),e.add(d);const p=new I(new ht(1.22,.28,1.1),new X({color:"#2b5948",roughness:.9}));p.position.set(0,2.2,.45),e.add(p);const m=new yt(.38,.38,.26,14);m.rotateZ(Math.PI*.5);for(const[f,v]of[[-.96,-1.35],[.96,-1.35],[-.96,1.35],[.96,1.35]]){const S=new I(m,a);S.position.set(f,.38,v),e.add(S)}const g=new X({color:"#fff2cc",emissive:"#ffdf9e",emissiveIntensity:2.2}),_=new X({color:"#ff2b2b",emissive:"#ff1f1f",emissiveIntensity:1.8});for(const f of[-.68,.68]){const v=new I(new ht(.28,.16,.06),g);v.position.set(f,.85,-2.18),e.add(v);const S=new I(new ht(.22,.18,.06),_);S.position.set(f,.86,2.18),e.add(S)}const h=new I(new ht(.45,.14,.05),new Te({color:"#f2bd1d"}));return h.position.set(0,.56,2.19),e.add(h),e}class lg{constructor(t,e,n){this.scene=t,this.road=e,this.group=new Ct,this.vehicles=[];const i=[["#f2f0e6","#1e4d7a"],["#f5c536","#1c1d20"],["#d6d9dc","#8f2924"],["#d8d2c5","#2a5a42"]];for(let r=0;r<n;r++){const[a,o]=i[r%i.length],c=cg(a,o),l=r%2===0,u=140+r/Math.max(1,n)*(e.arcLength-220),d=l?-e.halfWidth*.48:e.halfWidth*.48,p=l?-(11.5+r%3*2.2):9.2+r%2*2.4;this.group.add(c),this.vehicles.push({mesh:c,s:u,lat:d,speed:p,oncoming:l})}this.scene.add(this.group)}update(t,e){let n=!1;for(const i of this.vehicles){i.s+=i.speed*t,i.s<40&&(i.s=this.road.arcLength-70),i.s>this.road.arcLength-65&&(i.s=50);const r=this.road.sampleAtDistance(i.s),a=r.pos.clone().addScaledVector(r.right,i.lat);a.y+=Math.sin(r.bank)*i.lat,i.mesh.position.copy(a);const o=Math.atan2(-r.tangent.x,-r.tangent.z)+(i.oncoming?Math.PI:0);if(i.mesh.rotation.set(0,o,0),e.hitCooldown<=0){const c=Math.abs(i.s-e.s),l=Math.abs(i.lat-e.lat);c<2.65&&l<1.38&&(n=!0,e.hitCooldown=1.05,e.speed*=.48,e.latVel=Math.sign(e.lat-i.lat||1)*5.2,e.bumpShake=1)}}return n}}class hg{constructor(t,e,n){this.scene=t,this.textures=e,this.mood=n,this.particles=[],this.pool=[],this.group=new Ct,this.scene.add(this.group),this.exhaustMat=new rs({map:e.glowSprite,color:"#dfe3e8",transparent:!0,opacity:.35,depthWrite:!1}),this.sprayMat=new rs({map:e.glowSprite,color:n.id==="mist"?"#c5d4d6":"#857a6c",transparent:!0,opacity:.4,depthWrite:!1}),this.steamMat=new rs({map:e.glowSprite,color:"#f5f2eb",transparent:!0,opacity:.52,depthWrite:!1}),this._buildRain(),this._buildSnow(),this._buildAmbientMotes(n)}updateMood(t){this.mood=t,this.rainLines&&(this.rainLines.visible=(t.rain||0)>.04,this.rainLines.material.opacity=(t.rain||0)*.38),this.snowPoints&&(this.snowPoints.visible=(t.snow||0)>.04,this.snowPoints.material.opacity=Math.min(.92,(t.snow||0)*.86)),this.motes&&(this.motes.visible=(t.snow||0)<.1,this.motes.material.color.set(t.id==="golden"||t.id==="dusk"?"#ffcf8f":t.id==="dawn"?"#ffd9b0":"#dce8e6"),this.motes.material.opacity=t.id==="golden"||t.id==="dusk"?.36:.14)}_buildSnow(){const e=new Float32Array(2700),n=new Float32Array(900);for(let a=0;a<900;a++)e[a*3]=(Math.random()-.5)*64,e[a*3+1]=Math.random()*28-2,e[a*3+2]=(Math.random()-.5)*64,n[a]=Math.random()*Math.PI*2;const i=new fe;i.setAttribute("position",new Oe(e,3));const r=new Oa({map:this.textures.glowSprite,color:"#f2f7fc",size:.34,transparent:!0,opacity:(this.mood.snow||0)*.86,depthWrite:!1});this.snowDrifts=n,this.snowPoints=new jo(i,r),this.snowPoints.visible=(this.mood.snow||0)>.04,this.group.add(this.snowPoints)}_buildRain(){const e=new Float32Array(2880);for(let r=0;r<480;r++){const a=(Math.random()-.5)*44,o=Math.random()*26,c=(Math.random()-.5)*44,l=r*6;e[l]=a,e[l+1]=o,e[l+2]=c,e[l+3]=a-.08,e[l+4]=o-1.15,e[l+5]=c}const n=new fe;n.setAttribute("position",new Oe(e,3));const i=new ul({color:"#dce9ed",transparent:!0,opacity:this.mood.rain*.38,depthWrite:!1});this.rainLines=new mu(n,i),this.rainLines.visible=this.mood.rain>.04,this.group.add(this.rainLines)}_buildAmbientMotes(t){const e=t.id==="golden"?140:70,n=new Float32Array(e*3);for(let a=0;a<e;a++)n[a*3]=(Math.random()-.5)*58,n[a*3+1]=Math.random()*14+.5,n[a*3+2]=(Math.random()-.5)*58;const i=new fe;i.setAttribute("position",new Oe(n,3));const r=new Oa({map:this.textures.glowSprite,color:t.id==="golden"?"#ffcf8f":t.id==="dawn"?"#ffd9b0":"#dce8e6",size:t.id==="golden"?.28:.16,transparent:!0,opacity:t.id==="golden"?.36:.14,depthWrite:!1,blending:ls});this.motes=new jo(i,r),this.group.add(this.motes)}_spawn(t,e,n,i,r){let a=this.pool.pop();a?(a.material.color.copy(r.color),a.material.opacity=r.opacity,a.visible=!0):(a=new hl(r.clone()),this.group.add(a)),a.position.copy(t),a.scale.setScalar(n),this.particles.push({sp:a,vel:e,age:0,life:i,startSize:n})}update(t,e,n,i,r,a){if(n.type!=="mtb"&&n.exhaustAnchors?.length&&Math.random()<.35+i.throttle*.45)for(const o of n.exhaustAnchors){const c=new L;o.getWorldPosition(c);const l=new L((Math.random()-.5)*.5,.35+Math.random()*.55,(Math.random()-.5)*.5);this._spawn(c,l,.2+i.rpm*.12,.48,this.exhaustMat)}if(i.speed>5&&(this.mood.rain>0||i.offroad||i.speed>14)&&Math.random()<(this.mood.rain>0?.72:.42)){const o=new L;n.rearTireAnchor.getWorldPosition(o);const c=new L((Math.random()-.5)*1.4,.8+Math.random()*1.1,(Math.random()-.5)*1.4);this._spawn(o,c,.26+i.speed*.012,.45,this.sprayMat)}if(r.trainState&&Math.random()<.45){const o=new L;r.trainState.steamPoint.getWorldPosition(o);const c=new L((Math.random()-.5)*1.4,3.6+Math.random()*1.8,(Math.random()-.5)*1.4);this._spawn(o,c,1.35,2.2,this.steamMat)}for(let o=this.particles.length-1;o>=0;o--){const c=this.particles[o];if(c.age+=t,c.age>=c.life){c.sp.visible=!1,this.pool.push(c.sp),this.particles.splice(o,1);continue}const l=c.age/c.life;c.sp.position.addScaledVector(c.vel,t),c.sp.scale.setScalar(c.startSize*(1+l*2.4)),c.sp.material.opacity=(1-l)*.36}if(this.rainLines&&this.rainLines.visible){this.rainLines.position.set(a.x,a.y-4,a.z);const o=this.rainLines.geometry.attributes.position.array;for(let c=0;c<o.length;c+=6)if(o[c+1]-=t*32,o[c+4]-=t*32,o[c+1]<-5){const l=(Math.random()-.5)*44,u=21+Math.random()*6,d=(Math.random()-.5)*44;o[c]=l,o[c+1]=u,o[c+2]=d,o[c+3]=l-.08,o[c+4]=u-1.15,o[c+5]=d}this.rainLines.geometry.attributes.position.needsUpdate=!0}if(this.snowPoints&&this.snowPoints.visible){this.snowPoints.position.set(a.x,a.y-4,a.z);const o=this.snowPoints.geometry.attributes.position.array,c=this.snowDrifts;for(let l=0;l<o.length;l+=3){const u=l/3;o[l]+=Math.sin(e*.9+c[u])*t*1.4,o[l+1]-=t*(3.2+u%5*.45),o[l+2]+=Math.cos(e*.7+c[u])*t*.9,o[l+1]<-6&&(o[l]=(Math.random()-.5)*64,o[l+1]=22+Math.random()*8,o[l+2]=(Math.random()-.5)*64)}this.snowPoints.geometry.attributes.position.needsUpdate=!0}this.motes&&this.motes.position.set(a.x,a.y-3+Math.sin(e*.4)*.3,a.z)}}class ug{constructor(){this.ctx=null,this.muted=!1,this.unlocked=!1,this.engineOn=!1,this.usingSamples=!1,this.volumes={master:.88,engine:1,env:.58,sfx:.88},this.lastHubTick=0,this.lastGear=1,this.lastThrottle=0,this.popCooldown=0,this.birdTimer=0,this.cricketTimer=0}unlock(){if(this.unlocked){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.limiter=this.ctx.createDynamicsCompressor(),this.limiter.threshold.value=-8,this.limiter.knee.value=16,this.limiter.ratio.value=6,this.limiter.attack.value=.006,this.limiter.release.value=.12,this.limiter.connect(this.ctx.destination),this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.volumes.master,this.master.connect(this.limiter),this.engineBus=this.ctx.createGain(),this.engineBus.gain.value=this.volumes.engine*2.15,this.engineBus.connect(this.master),this.envBus=this.ctx.createGain(),this.envBus.gain.value=this.volumes.env,this.envBus.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.volumes.sfx,this.sfxGain.connect(this.master),this.engDistGain=this.ctx.createGain(),this.engDistGain.gain.value=1,this.engEnvFilter=this.ctx.createBiquadFilter(),this.engEnvFilter.type="lowpass",this.engEnvFilter.frequency.value=2400,this.engEnvFilter.connect(this.engDistGain),this.engDistGain.connect(this.engineBus);const e=new Float32Array([0,1,.58,.28,.14,.07,.03]),n=new Float32Array(e.length),i=this.ctx.createPeriodicWave(e,n,{disableNormalization:!1});this.engOscSub=this.ctx.createOscillator(),this.engOsc1=this.ctx.createOscillator(),this.engOsc2=this.ctx.createOscillator(),this.engOscSub.type="sine",this.engOsc1.setPeriodicWave(i),this.engOsc2.setPeriodicWave(i),this.engSat=this.ctx.createWaveShaper();const r=new Float32Array(256);for(let p=0;p<256;p++){const m=p/127.5-1;r[p]=Math.tanh(m*1.45)}this.engSat.curve=r,this.engSat.oversample="2x",this.engBodyBoost=this.ctx.createBiquadFilter(),this.engBodyBoost.type="peaking",this.engBodyBoost.frequency.value=112,this.engBodyBoost.Q.value=1.35,this.engBodyBoost.gain.value=10.5,this.engShapeFilter=this.ctx.createBiquadFilter(),this.engShapeFilter.type="lowpass",this.engShapeFilter.frequency.value=260,this.engShapeFilter.Q.value=.85,this.engPulseLfo=this.ctx.createOscillator(),this.engPulseLfo.type="sine",this.engPulseGain=this.ctx.createGain(),this.engPulseGain.gain.value=0,this.engLevel=this.ctx.createGain(),this.engLevel.gain.value=0;const a=this.ctx.createGain();a.gain.value=.78;const o=this.ctx.createGain();o.gain.value=.52;const c=this.ctx.createGain();c.gain.value=.14,this.engOscSub.connect(a),a.connect(this.engBodyBoost),this.engOsc1.connect(o),o.connect(this.engBodyBoost),this.engOsc2.connect(c),c.connect(this.engBodyBoost),this.engBodyBoost.connect(this.engSat),this.engSat.connect(this.engShapeFilter),this.engShapeFilter.connect(this.engLevel),this.engPulseLfo.connect(this.engPulseGain),this.engPulseGain.connect(this.engLevel.gain),this.engLevel.connect(this.engEnvFilter),this.engOscSub.start(),this.engOsc1.start(),this.engOsc2.start(),this.engPulseLfo.start();const l=this.ctx.sampleRate*3;this.noiseBuf=this.ctx.createBuffer(1,l,this.ctx.sampleRate);const u=this.noiseBuf.getChannelData(0);let d=0;for(let p=0;p<l;p++){const m=Math.random()*2-1;d=(d+.045*m)/1.045,u[p]=d*3.1}this.tyreSrc=null,this.tyreGain={gain:{value:0,setTargetAtTime(){}}},this.windSrc=null,this.windGain={gain:{value:0,setTargetAtTime(){}}},this.windFilter={frequency:{value:260,setTargetAtTime(){}}},this.rainSrc=null,this.rainGain={gain:{value:0,setTargetAtTime(){}}},this.unlocked=!0}setBusVolume(t,e){const n=Math.max(0,Math.min(1,e));if(this.volumes[t]=n,!this.unlocked||!this.ctx)return;const i=this.ctx.currentTime;t==="master"&&this.master.gain.setTargetAtTime(this.muted?0:n,i,.04),t==="engine"&&this.engineBus.gain.setTargetAtTime(n*2.15,i,.04),t==="env"&&this.envBus.gain.setTargetAtTime(n,i,.04),t==="sfx"&&this.sfxGain.gain.setTargetAtTime(n,i,.04)}setSfxVolume(t){this.setBusVolume("sfx",t)}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:this.volumes.master,this.ctx.currentTime,.05)}setEngineOn(t){this.engineOn=!!t,!(!this.unlocked||!this.ctx)&&(this.engineOn||(this.engLevel.gain.setTargetAtTime(0,this.ctx.currentTime,.14),this.engPulseGain.gain.setTargetAtTime(0,this.ctx.currentTime,.1)))}setDialogueDuck(t){!this.unlocked||!this.ctx||this.engineBus.gain.setTargetAtTime(t?this.volumes.engine*.72:this.volumes.engine*2.15,this.ctx.currentTime,.22)}setMood(t){this.curMood=t}playIgnition(){if(this.engineOn=!0,!this.unlocked||this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(920,t),e.frequency.exponentialRampToValueAtTime(420,t+.028),n.gain.setValueAtTime(.065,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.032),e.connect(n),n.connect(this.sfxGain),e.start(t),e.stop(t+.036);const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(580,t+.07),i.frequency.exponentialRampToValueAtTime(860,t+.25),r.gain.setValueAtTime(.028,t+.07),r.gain.exponentialRampToValueAtTime(1e-4,t+.32),i.connect(r),r.connect(this.sfxGain),i.start(t+.07),i.stop(t+.34);for(let u=0;u<4;u++){const d=t+.26+u*.14,p=this.ctx.createOscillator(),m=this.ctx.createBiquadFilter(),g=this.ctx.createGain();p.type="triangle",p.frequency.setValueAtTime(88+u*6,d),p.frequency.exponentialRampToValueAtTime(48,d+.11),m.type="lowpass",m.frequency.value=260,g.gain.setValueAtTime(.28,d),g.gain.exponentialRampToValueAtTime(.001,d+.125),p.connect(m),m.connect(g),g.connect(this.engineBus),p.start(d),p.stop(d+.135)}const a=this.ctx.createOscillator(),o=this.ctx.createOscillator(),c=this.ctx.createBiquadFilter(),l=this.ctx.createGain();a.type="triangle",o.type="sine",a.frequency.setValueAtTime(52,t+.78),a.frequency.exponentialRampToValueAtTime(118,t+.96),a.frequency.exponentialRampToValueAtTime(52,t+1.42),o.frequency.setValueAtTime(34,t+.78),o.frequency.exponentialRampToValueAtTime(62,t+.96),o.frequency.exponentialRampToValueAtTime(34,t+1.42),c.type="lowpass",c.frequency.value=250,l.gain.setValueAtTime(.001,t+.78),l.gain.linearRampToValueAtTime(.46,t+.93),l.gain.exponentialRampToValueAtTime(.001,t+1.48),a.connect(c),o.connect(c),c.connect(l),l.connect(this.engineBus),a.start(t+.78),o.start(t+.78),a.stop(t+1.5),o.stop(t+1.5),this.engineOn=!0}_playGearClunk(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(185,t),e.frequency.exponentialRampToValueAtTime(58,t+.08),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(n),n.connect(this.engineBus),e.start(t),e.stop(t+.1)}_playExhaustPop(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),i=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(98+Math.random()*26,t),e.frequency.exponentialRampToValueAtTime(42,t+.085),n.type="lowpass",n.frequency.value=260,i.gain.setValueAtTime(.28,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.095),e.connect(n),n.connect(i),i.connect(this.engineBus),e.start(t),e.stop(t+.11)}_playBirdChirp(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain(),i=2400+Math.random()*1100;e.type="sine",e.frequency.setValueAtTime(i,t),e.frequency.exponentialRampToValueAtTime(i*1.32,t+.08),e.frequency.exponentialRampToValueAtTime(i*.9,t+.16),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.018,t+.03),n.gain.exponentialRampToValueAtTime(1e-4,t+.18),e.connect(n),n.connect(this.envBus),e.start(t),e.stop(t+.2)}_playNightCricket(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.value=4150+Math.random()*350,n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.012,t+.04),n.gain.exponentialRampToValueAtTime(1e-4,t+.12),e.connect(n),n.connect(this.envBus),e.start(t),e.stop(t+.14)}update(t,e,n,i=4.8){if(!this.unlocked||!this.ctx)return;const r=this.ctx.currentTime,a=1/(1+Math.max(0,i-2)*.08);if(this.engDistGain.gain.setTargetAtTime(a,r,.08),this.engEnvFilter.frequency.setTargetAtTime(1120+a*820,r,.1),!n||!this.engineOn){this.engLevel.gain.setTargetAtTime(0,r,.1),this.engPulseGain.gain.setTargetAtTime(0,r,.08);return}if(t!=="mtb"){e.gear!==this.lastGear&&e.speed>1.5&&(this.lastGear=e.gear,this._playGearClunk()),this.popCooldown=Math.max(0,this.popCooldown-.016),this.lastThrottle>.5&&e.throttle<.1&&e.speed>8&&this.popCooldown<=0&&(this._playExhaustPop(),this.popCooldown=.55),this.lastThrottle=e.throttle;const o=t==="interceptor"?1.26:t==="himalayan"?.86:1,c=(36+e.rpm*74+(e.boosting?14:0))*o;this.engOscSub.frequency.setTargetAtTime(c*.5,r,.045),this.engOsc1.frequency.setTargetAtTime(c,r,.045),this.engOsc2.frequency.setTargetAtTime(c*(t==="interceptor"?2:1.5),r,.045),this.engPulseLfo.frequency.setTargetAtTime((8.6+e.rpm*21.5)*(t==="interceptor"?1.45:1),r,.06);const l=e.throttle>0?.38+e.rpm*.24:.22+e.rpm*.06;this.engLevel.gain.setTargetAtTime(l,r,.055),this.engPulseGain.gain.setTargetAtTime(l*(.5-e.rpm*.14),r,.05),this.engShapeFilter.frequency.setTargetAtTime(195+e.rpm*520+e.throttle*180,r,.065)}else if(this.engLevel.gain.setTargetAtTime(0,r,.08),e.speed>2.2&&e.throttle<.1){const o=Math.max(.024,.095-e.speed*.0038);r-this.lastHubTick>o&&(this.lastHubTick=r,this._playFreehubClick())}}_playFreehubClick(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(2400+Math.random()*220,t),n.gain.setValueAtTime(.018,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.012),e.connect(n),n.connect(this.sfxGain),e.start(t),e.stop(t+.014)}playHorn(t="jawa"){if(!this.unlocked||this.muted)return;const e=this.ctx.currentTime;if(t==="mtb")for(const n of[0,.16]){const i=this.ctx.createOscillator(),r=this.ctx.createOscillator(),a=this.ctx.createGain();i.type="sine",r.type="sine",i.frequency.setValueAtTime(2350,e+n),r.frequency.setValueAtTime(4720,e+n),a.gain.setValueAtTime(.14,e+n),a.gain.exponentialRampToValueAtTime(1e-4,e+n+.72),i.connect(a),r.connect(a),a.connect(this.sfxGain),i.start(e+n),r.start(e+n),i.stop(e+n+.75),r.stop(e+n+.75)}else for(const n of[392,494]){const i=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),a=this.ctx.createGain();i.type="sawtooth",i.frequency.value=n,r.type="bandpass",r.frequency.value=820,a.gain.setValueAtTime(.09,e),a.gain.setValueAtTime(.09,e+.24),a.gain.exponentialRampToValueAtTime(1e-4,e+.34),i.connect(r),r.connect(a),a.connect(this.sfxGain),i.start(e),i.stop(e+.36)}}playTrainWhistle(){if(!this.unlocked||this.muted)return;const t=this.ctx.currentTime;for(const e of[520,654]){const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e,t),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.06,t+.14),i.gain.setValueAtTime(.055,t+.75),i.gain.exponentialRampToValueAtTime(1e-4,t+1.35),n.connect(i),i.connect(this.envBus),n.start(t),n.stop(t+1.4)}}playSingingBowl(){if(!this.unlocked||this.muted)return;const t=this.ctx.currentTime;for(const[e,n]of[[293.66,.11],[588.5,.04],[879,.02]]){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.value=e,r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(n,t+.06),r.gain.exponentialRampToValueAtTime(1e-4,t+3.2),i.connect(r),r.connect(this.envBus),i.start(t),i.stop(t+3.3)}}playImpact(){if(!this.unlocked||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(38,t+.2),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.25),e.connect(n),n.connect(this.sfxGain),e.start(t),e.stop(t+.26)}playPickupChime(){if(!this.unlocked||this.muted)return;const t=this.ctx.currentTime;for(const[e,n]of[587.33,880,1174.66].entries()){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.value=n,r.gain.setValueAtTime(1e-4,t+e*.08),r.gain.linearRampToValueAtTime(.08,t+e*.08+.02),r.gain.exponentialRampToValueAtTime(1e-4,t+e*.08+.65),i.connect(r),r.connect(this.sfxGain),i.start(t+e*.08),i.stop(t+e*.08+.7)}}playSplash(){}playThunder(){}}const Zr=["chase","fpv","side","closeup","front"],dg={chase:"3rd-Person Chase Cam",fpv:"1st-Person Cockpit (Hands on Bars)",side:"Side Tracking Cinema Cam",closeup:"Motorcycle Close-Up Cam",front:"Front-Facing Cinema Cam"};class fg{constructor(t){this.camera=t,this.mode="chase",this.sensitivity=1,this.smoothPos=new L,this.smoothLook=new L,this.orbitAngle=.65,this.initialized=!1,this.titleSnapped=!1,this._tmpVec=new L}setSensitivity(t){this.sensitivity=Gt.clamp(t,.4,2)}toggleMode(){const t=(Zr.indexOf(this.mode)+1)%Zr.length;return this.mode=Zr[t],this.mode}getModeLabel(){return dg[this.mode]||this.mode}getDistanceTo(t){return this.camera.position.distanceTo(t)}update(t,e,n,i,r,a=0){const o=Math.min(1,t*(5.5*this.sensitivity));if(r==="autoride"){const _=i.sample,h=n.root.position;let f,v,S=54;if(a<.25)f=h.clone().addScaledVector(_.tangent,3.3).addScaledVector(_.right,-2.1),f.y=h.y+1.15,v=h.clone().addScaledVector(_.tangent,.2),v.y=h.y+.92,S=48;else if(a<.65)f=h.clone().addScaledVector(_.right,-3.4).addScaledVector(_.tangent,-1.2),f.y=h.y+1.28,v=h.clone().addScaledVector(_.tangent,2.8),v.y=h.y+.96,S=54;else{const x=n.type==="jawa"?4.8+i.speed*.045:4.2+i.speed*.035;f=h.clone().addScaledVector(_.tangent,-x),f.y=Math.max(f.y+2.15,h.y+2.25),v=h.clone().addScaledVector(_.tangent,12.5),v.y=h.y+1.25,S=58+i.speed/32*15}if(!this.initialized)this.smoothPos.copy(f),this.smoothLook.copy(v),this.initialized=!0;else{const x=Math.min(1,t*(a<.25?4:3.2));this.smoothPos.lerp(f,x),this.smoothLook.lerp(v,Math.min(1,x*1.25))}this.camera.position.copy(this.smoothPos),this.camera.lookAt(this.smoothLook),this.camera.fov=Gt.lerp(this.camera.fov,S,Math.min(1,t*3.5)),this.camera.updateProjectionMatrix();return}if(r==="title"){const _=Math.sin(e*.2)*.35,h=i.sample,f=n.root.position,v=f.clone().addScaledVector(h.tangent,-5).addScaledVector(h.right,-1+_);v.y=f.y+2.1;const S=f.clone().addScaledVector(h.tangent,22).addScaledVector(h.right,-2.2);S.y=f.y+3,this.titleSnapped?this.camera.position.lerp(v,Math.min(1,t*3)):(this.camera.position.copy(v),this.titleSnapped=!0),this.camera.lookAt(S),this.camera.fov=Gt.lerp(this.camera.fov,54,Math.min(1,t*3)),this.camera.updateProjectionMatrix(),this.initialized=!1;return}if(this.titleSnapped=!1,r==="epilogue"){this.orbitAngle+=t*.16;const _=this._tmpVec.copy(n.root.position);_.y+=1.1;const h=new L(_.x+Math.sin(this.orbitAngle)*6.8,_.y+2.3,_.z+Math.cos(this.orbitAngle)*6.8);this.camera.position.lerp(h,Math.min(1,t*3)),this.camera.lookAt(_),this.camera.fov=Gt.lerp(this.camera.fov,50,Math.min(1,t*4)),this.camera.updateProjectionMatrix(),this.initialized=!1;return}const c=i.bumpShake*.11+(i.speed>20?.012:0),l=(Math.random()-.5)*c,u=(Math.random()-.5)*c,d=i.sample;if(this.mode==="fpv"){const _=new L;n.fpvAnchor.getWorldPosition(_),_.x+=l*.4,_.y+=u*.4;const h=_.clone().addScaledVector(d.tangent,15);h.y-=2.55,this.camera.position.copy(_),this.camera.lookAt(h);const f=78+i.speed/32*11+(i.boosting?5:0);this.camera.fov=Gt.lerp(this.camera.fov,f,Math.min(1,t*5)),this.camera.updateProjectionMatrix();return}let p,m,g=58;if(this.mode==="side")p=n.root.position.clone().addScaledVector(d.right,-3.9).addScaledVector(d.tangent,-.4),p.y=n.root.position.y+1.35+u,m=n.root.position.clone().addScaledVector(d.tangent,1.5),m.y+=.85,g=50;else if(this.mode==="closeup")p=n.root.position.clone().addScaledVector(d.right,-1.95).addScaledVector(d.tangent,-2.35),p.y=n.root.position.y+1.1+u,m=n.root.position.clone().addScaledVector(d.tangent,.8),m.y+=.72,g=46;else if(this.mode==="front")p=n.root.position.clone().addScaledVector(d.tangent,4.4).addScaledVector(d.right,-.85),p.y=n.root.position.y+1.45+u,m=n.root.position.clone(),m.y+=.92,g=52;else{const _=n.type==="jawa",h=Gt.clamp(i.speed/(_?46:28),0,1.15),f=_?3.85+h*1.55:3.45+h*1.15,v=_?1.72+h*.22:1.62+h*.18,S=14+h*10;p=n.root.position.clone().addScaledVector(d.tangent,-f).addScaledVector(d.right,-i.lean*1.12),p.y=Math.max(p.y+v+u,n.root.position.y+1.62),p.x+=l*.7,m=n.root.position.clone().addScaledVector(d.tangent,S).addScaledVector(d.right,-i.lean*.52),m.y+=1.38,g=56+h*17+(i.boosting?5.5:0)}if(this.initialized?(this.smoothPos.lerp(p,o),this.smoothLook.lerp(m,Math.min(1,o*1.3))):(this.smoothPos.copy(p),this.smoothLook.copy(m),this.initialized=!0),this.camera.position.copy(this.smoothPos),this.camera.lookAt(this.smoothLook),this.mode==="chase"){const _=Gt.clamp(-i.lean*.085,-.06,.06);this._curRoll=Gt.lerp(this._curRoll||0,_,Math.min(1,t*6.5)),this.camera.rotateZ(this._curRoll)}else this._curRoll=0;this.camera.fov=Gt.lerp(this.camera.fov,g,Math.min(1,t*4.5)),this.camera.updateProjectionMatrix()}}class pg{constructor(t,e){this.root=t,this.cb=e,this.toastTimer=null,this.muted=!1,this._buildMarkup(),this._bindUI()}_buildMarkup(){this.root.innerHTML=`
      <div class="impact-flash" id="impact-flash"></div>
      <div class="toast-msg" id="toast-msg"></div>

      <!-- OPEN-ROAD HIMALAYAN FREE-RIDE HOME SCREEN -->
      <section class="overlay title-screen" id="title-screen">
        <div class="lungta-ribbon" aria-hidden="true">
          <span class="lt-blue"></span><span class="lt-white"></span><span class="lt-red"></span><span class="lt-green"></span><span class="lt-yellow"></span>
          <span class="lt-blue"></span><span class="lt-white"></span><span class="lt-red"></span><span class="lt-green"></span><span class="lt-yellow"></span>
          <span class="lt-blue"></span><span class="lt-white"></span><span class="lt-red"></span><span class="lt-green"></span><span class="lt-yellow"></span>
          <span class="lt-blue"></span><span class="lt-white"></span><span class="lt-red"></span><span class="lt-green"></span><span class="lt-yellow"></span>
        </div>

        <div class="title-scrim"></div>
        <div class="mist-vignette"></div>

        <header class="dj-topbar">
          <div class="dj-coords">
            <span class="dj-dot"></span>
            <span id="home-region-label">DARJEELING · MANALI · LADAKH</span>
          </div>
          <div class="dj-status-group">
            <span class="dj-pill dj-pill-warm">FREE RIDE · 4 BIKES · DAY & NIGHT</span>
            <button class="dj-audio-btn" id="btn-title-mute" title="Toggle Audio (M)">♪ SOUND</button>
          </div>
        </header>

        <div class="home-stage">
          <div class="home-menu-col">
            <span class="dj-kicker">HIMALAYAN MOTORCYCLE FREE RIDE</span>
            <h1 class="game-title">HIMALAYAN RIDE</h1>
            <div class="game-subtitle">Darjeeling · Manali Snow · Leh–Ladakh</div>

            <!-- LOCATION PICKER -->
            <div class="home-picker-block">
              <div class="group-label">SELECT LOCATION</div>
              <div class="chip-row">
                ${bi.map((t,e)=>`<button class="chip ${e===0?"active":""}" data-loc="${t.id}">${t.name}</button>`).join("")}
              </div>
            </div>

            <!-- TIME OF DAY PICKER -->
            <div class="home-picker-block">
              <div class="group-label">TIME & WEATHER</div>
              <div class="chip-row">
                ${tr.map((t,e)=>`<button class="chip ${e===0?"active":""}" data-time="${t.id}">${t.label}</button>`).join("")}
              </div>
            </div>

            <nav class="game-menu" aria-label="Main Menu">
              <button class="menu-item menu-item-primary" id="btn-start">START RIDE</button>
              <button class="menu-item" id="btn-menu-settings">SETTINGS</button>
            </nav>
          </div>

          <aside class="dj-garage-card home-bike-mini">
            <div class="garage-header">
              <span class="group-label">BIKE GARAGE</span>
              <span class="garage-spec" id="garage-spec">334cc Cruiser · 165 km/h</span>
            </div>
            <div class="chip-row bike-grid">
              ${nn.map((t,e)=>`<button class="chip ${e===0?"active":""}" data-bike="${t.id}">${t.short}</button>`).join("")}
            </div>
            <div class="garage-paint" id="livery-group">
              <div class="paint-label-row">
                <span class="group-label">PAINT</span>
                <span class="paint-name" id="paint-name">Mystic Copper</span>
              </div>
              <div class="swatch-row">
                ${cs.map((t,e)=>`<button class="swatch ${e===0?"active":""}" data-livery="${t.id}" data-name="${t.name}" title="${t.name}" style="--sw:${t.hex}"></button>`).join("")}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <!-- CLEAN OPEN-ROAD GAMEPLAY HUD -->
      <section class="gameplay-hud hidden" id="gameplay-hud">
        <div class="hud-top">
          <div class="mission-pill">
            <div class="mp-chapter" id="hud-loc-tag">DARJEELING · FREE RIDE</div>
            <div class="mp-title" id="hud-road-title">DARJEELING RIDGE</div>
            <div class="mp-dist">
              <span id="hud-dist-km">0.00 km</span> ridden · <span id="hud-weather-inline">Morning</span>
            </div>
          </div>

          <div class="hud-top-actions">
            <span class="alt-badge" id="hud-alt" title="Live Altitude">1,640 m</span>
            <span class="cond-badge cond-good" id="hud-cond" title="Road Surface">SMOOTH</span>
            <button class="icon-btn" id="btn-time" title="Day / Golden / Night (T)">DAY</button>
            <button class="icon-btn" id="btn-loc" title="Switch Location (G)">MAP</button>
            <button class="icon-btn" id="btn-bike" title="Swap Bike (B)">BIKE</button>
            <button class="music-pill" id="btn-next-track" title="Switch Song (N)">♫ <span id="hud-track-name">Darjeeling Ko Bihana</span></button>
            <button class="icon-btn" id="btn-cam" title="Switch Camera (C)">CAM</button>
            <button class="icon-btn" id="btn-eng" title="Ignition On/Off (K)">ENG</button>
            <button class="icon-btn" id="btn-lamp" title="Headlight (L)">LAMP</button>
            <button class="icon-btn" id="btn-horn" title="Horn (H)">HORN</button>
            <button class="icon-btn" id="btn-mute" title="Mute (M)">SFX</button>
            <button class="icon-btn" id="btn-pause" title="Pause (Esc)">II</button>
          </div>
        </div>

        <button class="interact-prompt hidden" id="interact-prompt" type="button">[F] Get Off Bike</button>

        <div class="hud-bottom">
          <div class="cluster">
            <div class="cluster-top">
              <span class="gear-badge" id="hud-gear">G1</span>
              <span class="engine-state" id="hud-eng-state">ON</span>
              <span class="bike-tag" id="hud-bike-tag">JAWA 42 BOBBER</span>
            </div>
            <div class="speed-readout">
              <span class="speed-val" id="hud-speed">0</span>
              <span class="speed-unit">KM/H</span>
            </div>
            <div class="rpm-bar"><div class="rpm-fill" id="hud-rpm"></div></div>
            <div class="stamina-row">
              <span>BOOST</span>
              <div class="stamina-bar"><div class="stamina-fill" id="hud-stamina"></div></div>
            </div>
          </div>
        </div>

        <div class="touch-controls">
          <div class="touch-left">
            <button class="touch-btn" data-touch="left" type="button" aria-label="Steer Left">◀</button>
            <button class="touch-btn" data-touch="right" type="button" aria-label="Steer Right">▶</button>
          </div>
          <div class="touch-right">
            <button class="touch-btn touch-boost" data-touch="boost" type="button" aria-label="Boost">NOS</button>
            <button class="touch-btn touch-brake" data-touch="brake" type="button" aria-label="Brake">BRK</button>
            <button class="touch-btn touch-gas" data-touch="forward" type="button" aria-label="Accelerate">GAS</button>
          </div>
        </div>
      </section>

      <!-- SETTINGS MODAL -->
      <section class="overlay modal-overlay hidden" id="settings-screen">
        <div class="modal-card settings-card">
          <div class="journal-head">
            <div>
              <div class="eyebrow">CONFIGURATION</div>
              <h2 class="modal-title">Settings</h2>
            </div>
            <button class="icon-btn" id="btn-settings-close">✕</button>
          </div>
          <div class="settings-grid">
            <div class="mixer-box">
              <div class="group-label">AUDIO MIXER</div>
              <label class="mixer-row"><span>Master Volume</span><input type="range" id="set-master" min="0" max="100" value="88" /></label>
              <label class="mixer-row"><span>Music Volume</span><input type="range" id="set-music" min="0" max="100" value="65" /></label>
              <label class="mixer-row"><span>Engine Volume</span><input type="range" id="set-engine" min="0" max="100" value="100" /></label>
              <label class="mixer-row">
                <span>Custom Home Song</span>
                <input type="file" id="set-custom-music" accept="audio/*" style="max-width:168px;font-size:10px;color:#e8c49a" />
              </label>
            </div>
            <div class="mixer-box">
              <div class="group-label">GRAPHICS & CAMERA</div>
              <label class="mixer-row">
                <span>Graphics Quality</span>
                <select id="set-gfx" class="set-select">
                  <option value="high" selected>High (Bloom + IBL)</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low (Performance)</option>
                </select>
              </label>
              <label class="mixer-row">
                <span>Shadow Quality</span>
                <select id="set-shadow" class="set-select">
                  <option value="high" selected>High (Soft 2K)</option>
                  <option value="medium">Medium (1K)</option>
                  <option value="off">Off</option>
                </select>
              </label>
              <label class="mixer-row"><span>Camera Sensitivity</span><input type="range" id="set-cam-sens" min="40" max="200" value="100" /></label>
            </div>
          </div>
          <div class="controls-guide-box">
            <strong>Controls:</strong> <kbd>W/S/A/D</kbd> Ride · <kbd>Shift</kbd> Boost · <kbd>T</kbd> Day / Golden / Night · <kbd>G</kbd> Switch Location · <kbd>B</kbd> Switch Bike · <kbd>C</kbd> Camera · <kbd>K</kbd> Ignition · <kbd>L</kbd> Headlight · <kbd>F</kbd> Mount/Dismount · <kbd>E/Q</kbd> Gears · <kbd>H</kbd> Horn · <kbd>Esc</kbd> Pause
          </div>
        </div>
      </section>

      <!-- PAUSE MENU -->
      <section class="overlay modal-overlay hidden" id="pause-screen">
        <div class="modal-card">
          <div class="eyebrow">PAUSED</div>
          <h2 class="modal-title">Take a Breather</h2>
          <p class="modal-sub">Switch locations, bikes, or Day/Night anytime without losing flow.</p>
          <div class="modal-actions">
            <button class="btn-primary" id="btn-resume">Resume Ride</button>
            <button class="btn-ghost" id="btn-reward-boost">⚡ Full Boost (Ad)</button>
            <button class="btn-ghost" id="btn-pause-settings">Settings</button>
            <button class="btn-ghost" id="btn-title">Home Menu</button>
          </div>
        </div>
      </section>
    `,this.els={title:this.root.querySelector("#title-screen"),hud:this.root.querySelector("#gameplay-hud"),pause:this.root.querySelector("#pause-screen"),settings:this.root.querySelector("#settings-screen"),impact:this.root.querySelector("#impact-flash"),toast:this.root.querySelector("#toast-msg"),locTag:this.root.querySelector("#hud-loc-tag"),roadTitle:this.root.querySelector("#hud-road-title"),distKm:this.root.querySelector("#hud-dist-km"),weatherInline:this.root.querySelector("#hud-weather-inline"),alt:this.root.querySelector("#hud-alt"),cond:this.root.querySelector("#hud-cond"),btnTime:this.root.querySelector("#btn-time"),trackName:this.root.querySelector("#hud-track-name"),speed:this.root.querySelector("#hud-speed"),gear:this.root.querySelector("#hud-gear"),engState:this.root.querySelector("#hud-eng-state"),rpm:this.root.querySelector("#hud-rpm"),stamina:this.root.querySelector("#hud-stamina"),bikeTag:this.root.querySelector("#hud-bike-tag"),interactPrompt:this.root.querySelector("#interact-prompt"),btnMute:this.root.querySelector("#btn-mute"),btnTitleMute:this.root.querySelector("#btn-title-mute"),garageSpec:this.root.querySelector("#garage-spec"),paintName:this.root.querySelector("#paint-name"),liveryGroup:this.root.querySelector("#livery-group")}}_bindUI(){this.root.querySelector("#btn-start").addEventListener("click",()=>this.cb.onStartRide()),this.root.querySelector("#btn-menu-settings").addEventListener("click",()=>this.showSettings(!0)),this.root.querySelector("#btn-settings-close").addEventListener("click",()=>this.showSettings(!1)),this.root.querySelector("#btn-pause-settings").addEventListener("click",()=>{this.els.pause.classList.add("hidden"),this.showSettings(!0)}),this.root.querySelector("#btn-time").addEventListener("click",()=>this.cb.onCycleTime()),this.root.querySelector("#btn-loc").addEventListener("click",()=>this.cb.onCycleLocation()),this.root.querySelector("#btn-bike").addEventListener("click",()=>this.cb.onCycleBike()),this.root.querySelector("#btn-cam").addEventListener("click",()=>this.cb.onToggleCamera()),this.root.querySelector("#btn-eng").addEventListener("click",()=>this.cb.onToggleIgnition?.()),this.root.querySelector("#btn-next-track").addEventListener("click",()=>this.cb.onNextTrack()),this.root.querySelector("#btn-lamp").addEventListener("click",()=>this.cb.onToggleHeadlight()),this.root.querySelector("#interact-prompt").addEventListener("click",()=>this.cb.onInteract?.()),this.root.querySelector("#btn-horn").addEventListener("click",()=>this.cb.onHorn()),this.root.querySelector("#btn-mute").addEventListener("click",()=>this.cb.onToggleMute()),this.root.querySelector("#btn-title-mute").addEventListener("click",()=>this.cb.onToggleMute()),this.root.querySelector("#btn-pause").addEventListener("click",()=>this.cb.onTogglePause()),this.root.querySelector("#btn-resume").addEventListener("click",()=>this.cb.onResume()),this.root.querySelector("#btn-reward-boost").addEventListener("click",()=>this.cb.onRewardedBoost?.()),this.root.querySelector("#btn-title").addEventListener("click",()=>this.cb.onBackToTitle()),this.root.querySelector("#set-master").addEventListener("input",t=>this.cb.onMixerChange("master",Number(t.target.value)/100)),this.root.querySelector("#set-music").addEventListener("input",t=>this.cb.onMixerChange("music",Number(t.target.value)/100)),this.root.querySelector("#set-engine").addEventListener("input",t=>this.cb.onMixerChange("engine",Number(t.target.value)/100)),this.root.querySelector("#set-gfx").addEventListener("change",t=>this.cb.onGraphicsQuality(t.target.value)),this.root.querySelector("#set-shadow").addEventListener("change",t=>this.cb.onShadowQuality(t.target.value)),this.root.querySelector("#set-cam-sens").addEventListener("input",t=>this.cb.onCameraSens(Number(t.target.value)/100)),this.root.querySelector("#set-custom-music").addEventListener("change",t=>{const e=t.target.files?.[0];e&&this.cb.onPickCustomMusic&&this.cb.onPickCustomMusic(e)}),this.root.querySelectorAll("[data-loc]").forEach(t=>{t.addEventListener("click",()=>this.cb.onPickLocation(t.dataset.loc))}),this.root.querySelectorAll("[data-time]").forEach(t=>{t.addEventListener("click",()=>this.cb.onPickTime(t.dataset.time))}),this.root.querySelectorAll("[data-bike]").forEach(t=>{t.addEventListener("click",()=>this.cb.onPickBike(t.dataset.bike))}),this.root.querySelectorAll("[data-livery]").forEach(t=>{t.addEventListener("click",()=>this.cb.onPickLivery(t.dataset.livery))}),this.root.querySelectorAll("[data-touch]").forEach(t=>{const e=t.dataset.touch,n=r=>{r.preventDefault(),t.classList.add("pressed");try{t.setPointerCapture?.(r.pointerId)}catch{}this.cb.onTouchInput(e,!0)},i=r=>{r.preventDefault(),t.classList.remove("pressed"),this.cb.onTouchInput(e,!1)};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",i),t.addEventListener("contextmenu",r=>r.preventDefault())})}showSettings(t){this.els.settings.classList.toggle("hidden",!t)}updateSelection({locationId:t,timeId:e,bikeType:n,liveryId:i}){this.root.querySelectorAll("[data-loc]").forEach(o=>{o.classList.toggle("active",o.dataset.loc===t)}),this.root.querySelectorAll("[data-time]").forEach(o=>{o.classList.toggle("active",o.dataset.time===e)}),this.root.querySelectorAll("[data-bike]").forEach(o=>{o.classList.toggle("active",o.dataset.bike===n)}),this.root.querySelectorAll("[data-livery]").forEach(o=>{o.classList.toggle("active",o.dataset.livery===i)}),this.els.liveryGroup.style.opacity=n==="mtb"?"0.35":"1";const r=nn.find(o=>o.id===n);r&&(this.els.garageSpec.textContent=r.spec);const a=cs.find(o=>o.id===i);a&&(this.els.paintName.textContent=a.name),this.els.btnTime&&e&&(this.els.btnTime.textContent=e.toUpperCase())}showTitle(t){this.els.title.classList.remove("hidden"),this.els.hud.classList.add("hidden"),this.els.pause.classList.add("hidden"),this.els.settings.classList.add("hidden"),this.updateSelection(t)}startRideHUD(t,e){this.els.title.classList.add("hidden"),this.els.pause.classList.add("hidden"),this.els.settings.classList.add("hidden"),this.els.hud.classList.remove("hidden"),this.els.locTag.textContent=`${t.name.toUpperCase()} · FREE RIDE`,this.els.roadTitle.textContent=t.roadLabel;const n=nn.find(i=>i.id===e);this.els.bikeTag.textContent=(n?.name||e).toUpperCase()}updateTelemetry(t){if(this.els.locTag.textContent=`${t.locationName.toUpperCase()} · FREE RIDE`,this.els.roadTitle.textContent=t.roadLabel,this.els.distKm.textContent=`${t.distanceKm.toFixed(2)} km`,this.els.weatherInline.textContent=t.weather,this.els.speed.textContent=String(Math.round(t.speedKmh)),this.els.gear.textContent=t.bikeType==="mtb"?`${t.gear}T`:`G${t.gear}`,this.els.engState.textContent=t.engineOn?"ON":"OFF",this.els.engState.classList.toggle("on",!!t.engineOn),this.els.bikeTag.textContent=t.bikeName,this.els.rpm.style.width=`${Math.round(t.rpm*100)}%`,this.els.rpm.classList.toggle("hot",t.rpm>.84||t.boosting),this.els.stamina.style.width=`${Math.round(t.stamina*100)}%`,this.els.btnTime&&(this.els.btnTime.textContent=t.timeId.toUpperCase()),this.els.alt&&Number.isFinite(t.altitudeM)){const e=t.slope>.03?" ▲":t.slope<-.03?" ▼":"";this.els.alt.textContent=`${t.altitudeM.toLocaleString()} m${e}`}this.els.cond&&t.roadCondition&&(this.els.cond.textContent=t.roadCondition.label.toUpperCase(),this.els.cond.className=`cond-badge cond-${t.roadCondition.cond}`)}setPrompt(t){t?(this.els.interactPrompt.textContent=t,this.els.interactPrompt.classList.remove("hidden")):this.els.interactPrompt.classList.add("hidden")}setNowPlaying(t){this.els.trackName&&t&&(this.els.trackName.textContent=`${t.lang} · ${t.title}`)}showToast(t){this.els.toast.textContent=t,this.els.toast.classList.add("show"),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.els.toast.classList.remove("show"),2200)}flashImpact(){this.els.impact.classList.add("flash"),setTimeout(()=>this.els.impact.classList.remove("flash"),220)}setMutedUI(t){this.muted=t,this.els.btnMute.textContent=t?"OFF":"SFX",this.els.btnMute.classList.toggle("muted",t),this.els.btnTitleMute.textContent=t?"🔇 MUTED":"♪ SOUND",this.els.btnTitleMute.classList.toggle("muted",t)}showPause(t){this.els.pause.classList.toggle("hidden",!t)}}class mg{constructor(){this.sdk=null,this.initialized=!1,this.environment="unavailable",this.gameplayActive=!1,this.loadingActive=!1,this.adInProgress=!1,this.cinematicActive=!1,this.platformMuted=!1,this._settingsListener=null,this._onSettingsChange=null,this._lastMidgameAt=0,this.midgameCooldownMs=9e4}_getRawSDK(){return typeof window>"u"?null:window.CrazyGames&&window.CrazyGames.SDK?window.CrazyGames.SDK:null}_readLocalMuteParam(){try{const t=new URLSearchParams(window.location.search);if(t.get("muteAudio")==="true")return!0;if(t.get("muteAudio")==="false")return!1}catch{}return null}async init(t=null){this._onSettingsChange=t;const e=this._readLocalMuteParam();e===!0&&(this.platformMuted=!0,this._onSettingsChange&&this._onSettingsChange({muteAudio:!0}));const n=this._getRawSDK();if(!n||typeof n.init!="function")return this.environment="unavailable",{ok:!1,environment:this.environment};try{await n.init(),this.sdk=n,this.initialized=!0,this.environment=n.environment||"local";const i=n.game?.settings;return i&&typeof i.muteAudio=="boolean"&&(this.platformMuted=i.muteAudio||e===!0,this._onSettingsChange&&this._onSettingsChange({...i,muteAudio:this.platformMuted})),typeof n.game?.addSettingsChangeListener=="function"&&(this._settingsListener=r=>{r&&(typeof r.muteAudio=="boolean"&&(this.platformMuted=r.muteAudio),this._onSettingsChange&&this._onSettingsChange({...r,muteAudio:this.platformMuted}))},n.game.addSettingsChangeListener(this._settingsListener)),{ok:!0,environment:this.environment}}catch(i){return this.sdk=null,this.initialized=!1,this.environment="disabled",{ok:!1,environment:this.environment,error:i}}}isAvailable(){return this.initialized&&this.sdk!==null&&this.environment!=="disabled"}isAudioMutedByPlatform(){return this.platformMuted}setCinematicActive(t){this.cinematicActive=!!t}loadingStart(){if(!this.loadingActive){this.loadingActive=!0;try{this.isAvailable()&&typeof this.sdk.game?.loadingStart=="function"&&this.sdk.game.loadingStart()}catch{}}}loadingStop(){if(this.loadingActive){this.loadingActive=!1;try{this.isAvailable()&&typeof this.sdk.game?.loadingStop=="function"&&this.sdk.game.loadingStop()}catch{}}}gameplayStart(){if(!(this.gameplayActive||this.adInProgress)){this.gameplayActive=!0;try{this.isAvailable()&&typeof this.sdk.game?.gameplayStart=="function"&&this.sdk.game.gameplayStart()}catch{}}}gameplayStop(){if(this.gameplayActive){this.gameplayActive=!1;try{this.isAvailable()&&typeof this.sdk.game?.gameplayStop=="function"&&this.sdk.game.gameplayStop()}catch{}}}_canShowAd(){return!(this.cinematicActive||this.adInProgress||!this.isAvailable()||typeof this.sdk.ad?.requestAd!="function")}requestMidgameAd({onPause:t,onResume:e,ignoreCooldown:n=!1}={}){if(!this._canShowAd())return!1;const i=Date.now();if(!n&&i-this._lastMidgameAt<this.midgameCooldownMs)return!1;this._lastMidgameAt=i,this.adInProgress=!0;let r=!1;const a=()=>{r||(r=!0,this.adInProgress=!1,e&&e())};try{return this.sdk.ad.requestAd("midgame",{adStarted:()=>{this.gameplayStop(),t&&t()},adFinished:()=>{a()},adError:()=>{a()}}),!0}catch{return a(),!1}}requestRewardedAd({onPause:t,onResume:e,onReward:n,onUnavailable:i}={}){if(!this._canShowAd())return i&&i("Rewarded video unavailable right now."),!1;this.adInProgress=!0;let r=!1;const a=(o,c=null)=>{r||(r=!0,this.adInProgress=!1,o&&n&&n(),!o&&c&&i&&i(c),e&&e())};try{return this.sdk.ad.requestAd("rewarded",{adStarted:()=>{this.gameplayStop(),t&&t()},adFinished:()=>{a(!0)},adError:()=>{a(!1,"No ad available right now — try again shortly.")}}),!0}catch{return a(!1,"No ad available right now — keep riding!"),!1}}destroy(){try{this.sdk?.game&&this._settingsListener&&typeof this.sdk.game.removeSettingsChangeListener=="function"&&this.sdk.game.removeSettingsChangeListener(this._settingsListener)}catch{}this._settingsListener=null}}class gg{constructor(t,e){this.canvas=t,this.cg=new mg,this.userMuted=!1,this.platformMuted=!1,this.adMuted=!1,this.adPaused=!1,this.music=new I0,this.foley=new D0,this.music.onTrackChange=i=>{this.hud&&(this.hud.setNowPlaying(i),this.state==="playing"&&this.hud.showToast(`♫ ${i.lang} · ${i.title}`))},this.activeLocation="darjeeling",this.activeTime="day",this.activeBikeType="jawa",this.selectedLivery=cs[0],this.totalDistanceM=0,this.hud=new pg(e,{onStartRide:()=>this.startRide(),onPickLocation:i=>this.pickLocation(i),onPickTime:i=>this.pickTime(i),onPickBike:i=>this.pickBike(i),onPickLivery:i=>this.pickLivery(i),onCycleLocation:()=>this.cycleLocation(),onCycleTime:()=>this.cycleTime(),onCycleBike:()=>this.cycleBike(),onToggleCamera:()=>this.toggleCamera(),onToggleIgnition:()=>this.toggleIgnition(),onInteract:()=>this.handleInteract(),onToggleMute:()=>this.toggleMute(),onTogglePause:()=>this.togglePause(),onResume:()=>this.setState("playing"),onRewardedBoost:()=>this.requestRewardedBoost(),onBackToTitle:()=>this.returnToTitle(),onHorn:()=>this.triggerHorn(),onToggleHeadlight:()=>this.toggleHeadlight(),onNextTrack:()=>this.nextMusicTrack(),onMixerChange:(i,r)=>this.setMixerChannel(i,r),onGraphicsQuality:i=>this.setGraphicsQuality(i),onShadowQuality:i=>this.setShadowQuality(i),onCameraSens:i=>this.cameraRig.setSensitivity(i),onPickCustomMusic:i=>this.loadCustomHomeSong(i),onTouchInput:(i,r)=>{this.touchInput[i]=r}}),this.renderer=new y0({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Bc,this.renderer.toneMapping=zc,this.renderer.toneMappingExposure=1.06,this.scene=new cl;const n=new ka(this.renderer);this.envTex=n.fromScene(new P0,.04).texture,this.scene.environment=this.envTex,this.scene.environmentIntensity=.78,n.dispose(),this.camera=new ke(58,window.innerWidth/window.innerHeight,.15,3400),this.composer=new A0(this.renderer),this.composer.addPass(new C0(this.scene,this.camera)),this.bloomPass=new zi(new st(window.innerWidth,window.innerHeight),.2,.44,.9),this.composer.addPass(this.bloomPass),this.textures=F0(),this.audio=new ug,this.cameraRig=new fg(this.camera),this.audioSubsystemsAttached=!1,this.state="title",this.elapsedTime=0,this.lastFrame=performance.now(),this.keys={},this.touchInput={forward:!1,brake:!1,left:!1,right:!1,boost:!1},this._bindEvents(),this._buildWorld(this.activeLocation,this.activeTime,this.activeBikeType,112),this.hud.showTitle({locationId:this.activeLocation,timeId:this.activeTime,bikeType:this.activeBikeType,liveryId:this.selectedLivery.id}),this.music.setCustomHomeSong("/audio/songs/home.m4a","Dard-e-Dil (Home Theme)"),this._initCrazyGames(),this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}async _initCrazyGames(){const t=await this.cg.init(e=>{e&&typeof e.muteAudio=="boolean"&&(this.platformMuted=e.muteAudio,this._applyEffectiveMute())});this.cg.loadingStart(),requestAnimationFrame(()=>{this.cg.loadingStop()}),t?.ok&&this.cg.isAudioMutedByPlatform()&&(this.platformMuted=!0,this._applyEffectiveMute())}_applyEffectiveMute(){const t=this.platformMuted||this.adMuted||this.userMuted;this.audio.setMuted(t),this.foley.setMuted(t),this.music.setMuted(t),this.hud.setMutedUI(t)}_locationConfig(t=this.activeLocation){return bi.find(e=>e.id===t)||bi[0]}_ensureAudioAttached(){this.audio.unlock(),!this.audioSubsystemsAttached&&this.audio.ctx&&this.audio.master&&(this.foley.attach(this.audio.ctx,this.audio.master),this.music.attach(this.audio.ctx,this.audio.master),this.audioSubsystemsAttached=!0)}_bindEvents(){const t=()=>{this.state==="title"&&!this.platformMuted&&!this.adMuted&&!this.userMuted&&this.music.resumeCustomIfPaused()};window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t,{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?(this._wasPlayingBeforeHide=this.state==="playing",this._wasPlayingBeforeHide&&this.cg.gameplayStop(),this.adMuted=!0,this._applyEffectiveMute()):(this.cg.adInProgress||(this.adMuted=!1,this._applyEffectiveMute(),this._wasPlayingBeforeHide&&this.state==="playing"&&this.cg.gameplayStart()),this._wasPlayingBeforeHide=!1)}),window.addEventListener("resize",()=>{const e=window.innerWidth,n=window.innerHeight;this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n),this.composer.setSize(e,n),this.bloomPass.setSize(e,n)}),window.addEventListener("keydown",e=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault();const n=!this.keys[e.code];if(this.keys[e.code]=!0,n){if(e.code==="KeyT"){this.cycleTime();return}if(e.code==="KeyG"&&this.state==="playing"){this.cycleLocation();return}if(e.code==="KeyB"){this.cycleBike();return}if(e.code==="KeyF"&&this.state==="playing"&&this.handleInteract(),e.code==="KeyK"&&this.state==="playing"&&this.toggleIgnition(),e.code==="KeyC"&&this.state==="playing"&&this.toggleCamera(),e.code==="KeyH"&&this.state==="playing"&&this.triggerHorn(),e.code==="KeyL"&&this.state==="playing"&&this.toggleHeadlight(),e.code==="KeyE"&&this.state==="playing"&&(this.physics.shiftGear(1),this.hud.showToast(`Gear ${this.physics.gear}`)),e.code==="KeyQ"&&this.state==="playing"&&(this.physics.shiftGear(-1),this.hud.showToast(`Gear ${this.physics.gear}`)),e.code==="KeyN"&&this.state==="playing"&&this.nextMusicTrack(),e.code==="KeyM"&&this.toggleMute(),e.code==="Escape"||e.code==="KeyP"){if(this.hud.els.settings&&!this.hud.els.settings.classList.contains("hidden")){this.hud.showSettings(!1),this.state==="paused"&&this.hud.showPause(!0);return}(this.state==="playing"||this.state==="paused")&&this.togglePause()}}}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1})}_clearScene(){for(;this.scene.children.length>0;)this.scene.remove(this.scene.children[0])}_buildWorld(t,e,n,i=112){this._clearScene(),this.activeLocation=t,this.activeTime=e,this.activeBikeType=n;const r=this._locationConfig(t),a=Lc(t,e);this.mood=a,this.renderer.toneMappingExposure=a.exposure,this.scene.environmentIntensity=a.envIntensity??.78,this.audio.setMood(a),this.road=new O0({...Pc,locationId:r.id,altMin:r.altMin,altMax:r.altMax,seed:r.seed,surface:"asphalt",slopeDir:1},this.textures),this.scene.add(this.road.group),this.world=new B0(this.scene,this.road,a,this.textures,r),this.landmarks=new G0(this.scene,this.road,{...Pc,seed:r.seed},this.textures),this.towns=r.hasTowns?new q0(this.scene,this.road,this.textures):null,this.obstacles=new eg(this.scene,this.road,r.seed+91),this.traffic=new lg(this.scene,this.road,r.id==="ladakh"?5:10),this.vfx=new hg(this.scene,this.textures,a),this.mount=new N0(this.scene),this.physics=new og(n),this.physics.reset(i,.45),this._spawnBikeMesh(n),this.bike.setHeadlight?.(!!a.headlightOn),this.lastPhysState=this.physics.update(.016,{forward:!1,brake:!1,left:!1,right:!1,boost:!1},this.road,0),this._syncBikeTransform(this.lastPhysState),this.cameraRig.mode="chase",this.cameraRig.initialized=!1}_spawnBikeMesh(t){this.bike&&this.bike.root&&this.scene.remove(this.bike.root),t==="himalayan"?this.bike=sg(this.textures,this.selectedLivery):t==="interceptor"?this.bike=rg(this.textures,this.selectedLivery):t==="mtb"?this.bike=ag(this.textures):this.bike=co(this.textures,this.selectedLivery),this.scene.add(this.bike.root)}pickLocation(t){if(this.activeLocation===t)return;const e=this.state==="playing"?Math.max(112,this.physics.s):112,n=this.state==="playing",i=()=>{this._buildWorld(t,this.activeTime,this.activeBikeType,e);const r=this._locationConfig(t);this.hud.updateSelection({locationId:this.activeLocation,timeId:this.activeTime,bikeType:this.activeBikeType,liveryId:this.selectedLivery.id}),n&&this.hud.showToast(`${r.name} · ${r.subtitle}`)};n&&this.totalDistanceM>200&&this.cg.isAvailable()&&this.cg.requestMidgameAd({onPause:()=>this._pauseForAd(),onResume:()=>{this._resumeAfterAd(!0),i()}})||i()}pickTime(t){this.activeTime=t;const e=Lc(this.activeLocation,t);this.mood=e,this.world.applyMood(e),this.vfx.updateMood(e),this.renderer.toneMappingExposure=e.exposure,this.scene.environmentIntensity=e.envIntensity??.78,this.bike?.setHeadlight&&this.bike.setHeadlight(!!e.headlightOn),this.hud.updateSelection({locationId:this.activeLocation,timeId:this.activeTime,bikeType:this.activeBikeType,liveryId:this.selectedLivery.id}),this.state==="playing"&&this.hud.showToast(`Time: ${e.label}`)}cycleLocation(){const t=(bi.findIndex(e=>e.id===this.activeLocation)+1)%bi.length;this.pickLocation(bi[t].id)}cycleTime(){const t=(tr.findIndex(e=>e.id===this.activeTime)+1)%tr.length;this.pickTime(tr[t].id)}cycleBike(){const t=(nn.findIndex(e=>e.id===this.activeBikeType)+1)%nn.length;this.pickBike(nn[t].id)}pickBike(t){this.activeBikeType=t,this.physics.setBikeType(t),this._spawnBikeMesh(t),this.bike.setHeadlight?.(!!this.mood.headlightOn),this._syncBikeTransform(this.lastPhysState);const e=nn.find(n=>n.id===t);this.hud.updateSelection({locationId:this.activeLocation,timeId:this.activeTime,bikeType:this.activeBikeType,liveryId:this.selectedLivery.id}),this.state==="playing"&&e&&this.hud.showToast(`Switched to ${e.name}`)}pickLivery(t){const e=cs.find(n=>n.id===t)||cs[0];this.selectedLivery=e,this.bike?.setLivery&&this.bike.type!=="mtb"&&this.bike.setLivery(e),this.hud.updateSelection({locationId:this.activeLocation,timeId:this.activeTime,bikeType:this.activeBikeType,liveryId:e.id})}startRide(){this._ensureAudioAttached(),this.music.stopCustomSong(),this.totalDistanceM=0,this._buildWorld(this.activeLocation,this.activeTime,this.activeBikeType,112),this.setState("playing");const t=this._locationConfig();this.hud.startRideHUD(t,this.activeBikeType),this.music.setMode(this.mood.musicMode||"dawn"),this.hud.setNowPlaying(this.music.currentTrack()),this._applyEffectiveMute(),this.activeBikeType!=="mtb"&&this.audio.playIgnition(),this.hud.showToast(`Riding ${t.name} · Press T for Day/Night · G for Locations`)}returnToTitle(){const t=this.totalDistanceM>300,e=()=>{this.audio.setEngineOn(!1),this.hud.showSettings(!1),this._buildWorld(this.activeLocation,this.activeTime,this.activeBikeType,112),this.setState("title"),!this.platformMuted&&!this.adMuted&&!this.userMuted&&this.music.resumeCustomIfPaused(!0),this.hud.showTitle({locationId:this.activeLocation,timeId:this.activeTime,bikeType:this.activeBikeType,liveryId:this.selectedLivery.id})};this.cg.gameplayStop(),!(t&&this.cg.isAvailable()&&this.cg.requestMidgameAd({onPause:()=>this._pauseForAd(),onResume:()=>{this._resumeAfterAd(!1),e()}}))&&e()}_pauseForAd(){this.adPaused=!0,this.adMuted=!0,this.keys={},this.touchInput={forward:!1,brake:!1,left:!1,right:!1,boost:!1},this._applyEffectiveMute()}_resumeAfterAd(t=!1){this.adPaused=!1,this.adMuted=!1,this._applyEffectiveMute(),t&&this.state==="playing"&&this.cg.gameplayStart()}requestRewardedBoost(){const t=this.state==="paused";this.cg.requestRewardedAd({onPause:()=>this._pauseForAd(),onReward:()=>{this.physics&&(this.physics.stamina=1),this.hud.showToast("Reward granted: Full Boost Refilled!")},onUnavailable:e=>{this.hud.showToast(e||"No ad available right now — keep riding!")},onResume:()=>{this._resumeAfterAd(!t)}})}setState(t){this.state=t,this.hud.showPause(t==="paused"),t==="playing"&&!this.adPaused&&!this.cg.adInProgress?this.cg.gameplayStart():this.cg.gameplayStop()}togglePause(){this.setState(this.state==="paused"?"playing":"paused")}toggleIgnition(){this._ensureAudioAttached(),this.activeBikeType!=="mtb"&&(this.audio.engineOn?(this.audio.setEngineOn(!1),this.hud.showToast("Engine OFF (Press K to start)")):(this.audio.playIgnition(),this.hud.showToast("Engine ON")))}toggleCamera(){this.cameraRig.toggleMode(),this.hud.showToast(this.cameraRig.getModeLabel())}toggleHeadlight(){if(!this.bike.setHeadlight)return;const t=!this.bike.isHeadlightOn();this.bike.setHeadlight(t),this.hud.showToast(t?"Headlight ON":"Headlight OFF")}toggleMute(){if(this._ensureAudioAttached(),this.platformMuted){this.hud.showToast("Audio muted by CrazyGames");return}this.userMuted=!this.userMuted,this._applyEffectiveMute()}nextMusicTrack(){this._ensureAudioAttached(),this.music.customActive&&this.music.stopCustomSong();const t=this.music.nextTrack();this.hud.setNowPlaying(t),this.hud.showToast(`♫ ${t.lang} · ${t.title}`)}loadCustomHomeSong(t){this._ensureAudioAttached();const e=URL.createObjectURL(t),n=t.name.replace(/\.[^.]+$/,"");this.music.setCustomHomeSong(e,n),this.hud.showToast(`♪ Playing Home Song: ${n}`)}setMixerChannel(t,e){this._ensureAudioAttached(),t==="master"&&this.audio.setBusVolume("master",e),t==="music"&&this.music.setVolume(e),t==="engine"&&this.audio.setBusVolume("engine",e),t==="sfx"&&(this.audio.setBusVolume("sfx",e),this.foley.setVolume(e))}setGraphicsQuality(t){t==="low"?(this.renderer.setPixelRatio(1),this.bloomPass.enabled=!1,this.setShadowQuality("off")):t==="medium"?(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35)),this.bloomPass.enabled=!0,this.setShadowQuality("medium")):(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.bloomPass.enabled=!0,this.setShadowQuality("high"))}setShadowQuality(t){if(t==="off")this.renderer.shadowMap.enabled=!1;else{this.renderer.shadowMap.enabled=!0;const e=t==="medium"?1024:2048;this.world?.sun?.shadow&&(this.world.sun.shadow.mapSize.set(e,e),this.world.sun.shadow.map?.dispose(),this.world.sun.shadow.map=null)}}handleInteract(){if(this._ensureAudioAttached(),!!this.mount)if(this.mount.isRiding()){if(this.physics.speedKmh>10){this.hud.showToast("Slow down to get off (S / Space)");return}this.physics.speed=0,this.audio.setEngineOn(!1),this.mount.beginDismount(this.bike,this.foley,()=>{this.hud.showToast("Walk around · Press F near bike to ride")})}else this.mount.isWalking()&&this.mount.canMount(this.bike.root.position)&&this.mount.beginMount(this.bike,this.foley,this.audio,()=>{this.hud.showToast("Engine ON — Ride!")})}triggerHorn(){this.audio.unlock(),this.audio.playHorn(this.activeBikeType==="mtb"?"mtb":"jawa"),this.obstacles?.shooGoatsNear(this.physics.s)&&this.hud.showToast("Mountain goats moved aside!")}_readInput(){return{forward:this.keys.KeyW||this.keys.ArrowUp||this.touchInput.forward,brake:this.keys.KeyS||this.keys.ArrowDown||this.keys.Space||this.touchInput.brake,left:this.keys.KeyA||this.keys.ArrowLeft||this.touchInput.left,right:this.keys.KeyD||this.keys.ArrowRight||this.touchInput.right,boost:this.keys.ShiftLeft||this.keys.ShiftRight||this.touchInput.boost}}_syncBikeTransform(t){const e=t.sample,n=e.pos.clone().addScaledVector(e.right,t.lat);n.y+=Math.sin(e.bank)*t.lat,this.bike.root.position.copy(n);const i=Math.atan2(-e.tangent.x,-e.tangent.z),r=Math.asin(Gt.clamp(e.slope,-.45,.45));this.bike.root.rotation.order="YXZ",this.bike.root.rotation.set(r,i,e.bank)}_loop(t){requestAnimationFrame(this._loop);const e=Math.min(.05,(t-this.lastFrame)/1e3);if(this.lastFrame=t,this.elapsedTime+=e,this.state==="paused"||this.adPaused){this.audio.update(this.activeBikeType,this.lastPhysState,!1),this.composer.render();return}let n=this.lastPhysState;if(this.state==="playing"){const r=this._readInput();let a=null;if(this.mount&&!this.mount.isRiding()){const u=this.mount.update(e,this.elapsedTime,r,this.bike,this.lastPhysState.sample);if(a=u.prompt,this.mount.isWalking()&&u.walkerPos){const d=u.walkerPos.clone().addScaledVector(this.lastPhysState.sample.tangent,-4.5).add(new L(0,2.3,0));this.camera.position.lerp(d,Math.min(1,e*6)),this.camera.lookAt(u.walkerPos.x,u.walkerPos.y+1.2,u.walkerPos.z)}}else{const d=this.activeBikeType!=="mtb"&&!this.audio.engineOn?{...r,forward:!1,boost:!1}:r,p=this.physics.s;n=this.physics.update(e,d,this.road,this.mood.rain||0),this.totalDistanceM+=Math.max(0,n.s-p),this.physics.s>=this.road.arcLength-260&&(this.physics.s=120,n=this.physics.update(.001,d,this.road,this.mood.rain||0),this.cameraRig.initialized=!1,this.hud.showToast("Looping ridge pass…")),this.lastPhysState=n,this._syncBikeTransform(n),this.physics.speed<.8&&(a="[F] Get Off Bike")}this.hud.setPrompt(a);const o=this.obstacles.update(e,this.elapsedTime,this.physics,new Set);o.hitObstacle&&(this.audio.playImpact(),this.hud.flashImpact(),this.hud.showToast(o.hitObstacle==="goat"?"Honk (H) for mountain goats!":`Hit: ${o.hitObstacle}`)),o.jump&&this.hud.showToast("Jump!"),this.traffic?.update(e,this.physics)&&(this.audio.playImpact(),this.hud.flashImpact(),this.hud.showToast("Clipped traffic — watch the lane!"));const c=this._locationConfig(),l=nn.find(u=>u.id===this.activeBikeType)||nn[0];this.hud.updateTelemetry({locationName:c.name,roadLabel:c.roadLabel,speedKmh:n.speedKmh,rpm:n.rpm,gear:n.gear,stamina:n.stamina,bikeName:l.name.toUpperCase(),bikeType:this.activeBikeType,boosting:n.boosting,engineOn:this.activeBikeType==="mtb"||this.audio.engineOn,weather:this.mood.label,timeId:this.activeTime,altitudeM:this.road.getAltitudeMeters(n.s),slope:n.sample.slope,roadCondition:this.road.getRoadCondition(n.s),distanceKm:this.totalDistanceM/1e3})}else this.traffic&&this.traffic.update(e*.45,{s:-999,lat:999,hitCooldown:1});this.bike.updateVisuals({...n,cameraMode:this.state==="playing"?this.cameraRig.mode:"chase",hideRider:!!(this.mount&&!this.mount.isRiding())},e,this.elapsedTime),this.mount&&this.mount.isWalking()||this.cameraRig.update(e,this.elapsedTime,this.bike,n,this.state),this.world.updateSunFollow(this.bike.root.position),this.world.update(e,this.elapsedTime),this.landmarks.update(e,this.elapsedTime),this.towns&&this.towns.update(this.elapsedTime),this.vfx.update(e,this.elapsedTime,this.bike,n,this.landmarks,this.camera.position);const i=this.cameraRig.getDistanceTo(this.bike.root.position);this.audio.update(this.activeBikeType,n,this.state==="playing",i),this.composer.render()}}const _g=document.getElementById("game-canvas"),vg=document.getElementById("hud-root");new gg(_g,vg);
