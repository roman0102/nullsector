(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xo="174",Cu=0,wl=1,Pu=2,uh=1,dh=2,Cn=3,kn=0,Xt=1,_t=2,Ln=0,zi=1,Pt=2,El=3,Al=4,Iu=5,ui=100,Lu=101,Du=102,Nu=103,ku=104,Uu=200,Bu=201,Fu=202,Ou=203,Ka=204,qa=205,zu=206,Hu=207,Gu=208,Vu=209,Wu=210,Xu=211,Ku=212,qu=213,Yu=214,Ya=0,ja=1,$a=2,Wi=3,Za=4,Ja=5,Qa=6,eo=7,fh=0,ju=1,$u=2,Jn=0,ph=1,mh=2,gh=3,Ko=4,_h=5,xh=6,yh=7,Rl="attached",Zu="detached",vh=300,Xi=301,Ki=302,to=303,no=304,qr=306,tn=1e3,$n=1001,Or=1002,Ht=1003,Mh=1004,Ts=1005,Dt=1006,Lr=1007,nn=1008,Un=1009,Sh=1010,bh=1011,Ds=1012,qo=1013,fi=1014,un=1015,Dn=1016,Yo=1017,jo=1018,qi=1020,Th=35902,wh=1021,Eh=1022,sn=1023,Ah=1024,Rh=1025,Hi=1026,Yi=1027,$o=1028,Zo=1029,Ch=1030,Jo=1031,Qo=1033,Dr=33776,Nr=33777,kr=33778,Ur=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37808,uo=37809,fo=37810,po=37811,mo=37812,go=37813,_o=37814,xo=37815,yo=37816,vo=37817,Mo=37818,So=37819,bo=37820,To=37821,Br=36492,wo=36494,Eo=36495,Ph=36283,Ao=36284,Ro=36285,Co=36286,Ns=2300,ks=2301,Qr=2302,Cl=2400,Pl=2401,Il=2402,Ju=2500,Qu=0,Ih=1,Po=2,ed=3200,Lh=3201,Dh=0,td=1,jn="",dt="srgb",Gt="srgb-linear",zr="linear",ct="srgb",_i=7680,Ll=519,nd=512,id=513,sd=514,Nh=515,rd=516,ad=517,od=518,ld=519,Io=35044,Dl="300 es",In=2e3,Hr=2001;class ns{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nl=1234567;const Es=Math.PI/180,ji=180/Math.PI;function rn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[s&255]+It[s>>8&255]+It[s>>16&255]+It[s>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function qe(s,e,t){return Math.max(e,Math.min(t,s))}function el(s,e){return(s%e+e)%e}function cd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function hd(s,e,t){return s!==e?(t-s)/(e-s):0}function As(s,e,t){return(1-t)*s+t*e}function ud(s,e,t,n){return As(s,e,1-Math.exp(-t*n))}function dd(s,e=1){return e-Math.abs(el(s,e*2)-e)}function fd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function pd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function md(s,e){return s+Math.floor(Math.random()*(e-s+1))}function gd(s,e){return s+Math.random()*(e-s)}function _d(s){return s*(.5-Math.random())}function xd(s){s!==void 0&&(Nl=s);let e=Nl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yd(s){return s*Es}function vd(s){return s*ji}function Md(s){return(s&s-1)===0&&s!==0}function Sd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function bd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Td(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ht(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const kh={DEG2RAD:Es,RAD2DEG:ji,generateUUID:rn,clamp:qe,euclideanModulo:el,mapLinear:cd,inverseLerp:hd,lerp:As,damp:ud,pingpong:dd,smoothstep:fd,smootherstep:pd,randInt:md,randFloat:gd,randFloatSpread:_d,seededRandom:xd,degToRad:yd,radToDeg:vd,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:bd,setQuaternionFromProperEuler:Td,normalize:ht,denormalize:hn};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ve{constructor(e,t,n,i,r,a,o,l,c){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],v=i[4],_=i[7],b=i[2],E=i[5],A=i[8];return r[0]=a*x+o*y+l*b,r[3]=a*m+o*v+l*E,r[6]=a*p+o*_+l*A,r[1]=c*x+h*y+u*b,r[4]=c*m+h*v+u*E,r[7]=c*p+h*_+u*A,r[2]=d*x+f*y+g*b,r[5]=d*m+f*v+g*E,r[8]=d*p+f*_+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ea.makeScale(e,t)),this}rotate(e){return this.premultiply(ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ea=new Ve;function Uh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Us(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wd(){const s=Us("canvas");return s.style.display="block",s}const kl={};function ci(s){s in kl||(kl[s]=!0,console.warn(s))}function Ed(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ad(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Rd(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ul=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){const s={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?zr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Gt]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:Ul,fromXYZ:Bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Ul,fromXYZ:Bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),s}const Je=Cd();function Nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let xi;class Pd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xi===void 0&&(xi=Us("canvas")),xi.width=e.width,xi.height=e.height;const n=xi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=xi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Us("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Id=0;class tl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ta(i[a].image)):r.push(ta(i[a]))}else r=ta(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function ta(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ld=0;class Tt extends ns{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,n=$n,i=$n,r=Dt,a=nn,o=sn,l=Un,c=Tt.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=rn(),this.name="",this.source=new tl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tn:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tn:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=vh;Tt.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,n=0,i=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,_=(f+1)/2,b=(p+1)/2,E=(h+d)/4,A=(u+x)/4,I=(g+m)/4;return v>_&&v>b?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=A/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=E/i,r=I/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=A/r,i=I/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dd extends ns{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Tt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new tl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends Dd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bh extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nd extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const b=Math.sqrt(v),E=Math.atan2(b,p*y);m=Math.sin(m*E)/b,o=Math.sin(o*E)/b}const _=o*y;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-o){const b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return na.copy(this).projectOnVector(e),this.sub(na)}reflect(e){return this.sub(na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const na=new P,Fl=new Qn;class Bn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(e.matrixWorld),this.union(Ys)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cs),js.subVectors(this.max,cs),yi.subVectors(e.a,cs),vi.subVectors(e.b,cs),Mi.subVectors(e.c,cs),Fn.subVectors(vi,yi),On.subVectors(Mi,vi),ni.subVectors(yi,Mi);let t=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-ni.z,ni.y,Fn.z,0,-Fn.x,On.z,0,-On.x,ni.z,0,-ni.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-ni.y,ni.x,0];return!ia(t,yi,vi,Mi,js)||(t=[1,0,0,0,1,0,0,0,1],!ia(t,yi,vi,Mi,js))?!1:($s.crossVectors(Fn,On),t=[$s.x,$s.y,$s.z],ia(t,yi,vi,Mi,js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bn=[new P,new P,new P,new P,new P,new P,new P,new P],on=new P,Ys=new Bn,yi=new P,vi=new P,Mi=new P,Fn=new P,On=new P,ni=new P,cs=new P,js=new P,$s=new P,ii=new P;function ia(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ii.fromArray(s,r);const o=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),l=e.dot(ii),c=t.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const kd=new Bn,hs=new P,sa=new P;class xn{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):kd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);const t=hs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(hs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(sa)),this.expandByPoint(hs.copy(e.center).sub(sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new P,ra=new P,Zs=new P,zn=new P,aa=new P,Js=new P,oa=new P;class Vs{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ra.copy(e).add(t).multiplyScalar(.5),Zs.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(ra);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Zs),o=zn.dot(this.direction),l=-zn.dot(Zs),c=zn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ra).addScaledVector(Zs,d),f}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);const n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,i,r){aa.subVectors(t,e),Js.subVectors(n,e),oa.crossVectors(aa,Js);let a=this.direction.dot(oa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zn.subVectors(this.origin,e);const l=o*this.direction.dot(Js.crossVectors(zn,Js));if(l<0)return null;const c=o*this.direction.dot(aa.cross(zn));if(c<0||l+c>a)return null;const h=-o*zn.dot(oa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fe{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,g,x,m){Fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,x,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Si.setFromMatrixColumn(e,0).length(),r=1/Si.setFromMatrixColumn(e,1).length(),a=1/Si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ud,e,Bd)}lookAt(e,t,n){const i=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Hn.crossVectors(n,qt),Hn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Hn.crossVectors(n,qt)),Hn.normalize(),Qs.crossVectors(qt,Hn),i[0]=Hn.x,i[4]=Qs.x,i[8]=qt.x,i[1]=Hn.y,i[5]=Qs.y,i[9]=qt.y,i[2]=Hn.z,i[6]=Qs.z,i[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],b=n[15],E=i[0],A=i[4],I=i[8],w=i[12],S=i[1],N=i[5],H=i[9],z=i[13],V=i[2],$=i[6],j=i[10],Q=i[14],G=i[3],ce=i[7],me=i[11],Se=i[15];return r[0]=a*E+o*S+l*V+c*G,r[4]=a*A+o*N+l*$+c*ce,r[8]=a*I+o*H+l*j+c*me,r[12]=a*w+o*z+l*Q+c*Se,r[1]=h*E+u*S+d*V+f*G,r[5]=h*A+u*N+d*$+f*ce,r[9]=h*I+u*H+d*j+f*me,r[13]=h*w+u*z+d*Q+f*Se,r[2]=g*E+x*S+m*V+p*G,r[6]=g*A+x*N+m*$+p*ce,r[10]=g*I+x*H+m*j+p*me,r[14]=g*w+x*z+m*Q+p*Se,r[3]=y*E+v*S+_*V+b*G,r[7]=y*A+v*N+_*$+b*ce,r[11]=y*I+v*H+_*j+b*me,r[15]=y*w+v*z+_*Q+b*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+x*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,v=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,_=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,b=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,E=t*y+n*v+i*_+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=y*A,e[1]=(x*d*r-u*m*r-x*i*f+n*m*f+u*i*p-n*d*p)*A,e[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*p+n*l*p)*A,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*A,e[4]=v*A,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*A,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*p-t*l*p)*A,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*f+t*l*f)*A,e[8]=_*A,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*A,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*p+t*o*p)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*A,e[12]=b*A,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*A,e[14]=(g*o*i-a*x*i-g*n*l+t*x*l+a*n*m-t*o*m)*A,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,y=l*c,v=l*h,_=l*u,b=n.x,E=n.y,A=n.z;return i[0]=(1-(x+p))*b,i[1]=(f+_)*b,i[2]=(g-v)*b,i[3]=0,i[4]=(f-_)*E,i[5]=(1-(d+p))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(g+v)*A,i[9]=(m-y)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Si.set(i[0],i[1],i[2]).length();const a=Si.set(i[4],i[5],i[6]).length(),o=Si.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ln.copy(this);const c=1/r,h=1/a,u=1/o;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,t.setFromRotationMatrix(ln),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=In){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(o===In)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Hr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=In){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,f=(n+i)*h;let g,x;if(o===In)g=(a+r)*u,x=-2*u;else if(o===Hr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Si=new P,ln=new Fe,Ud=new P(0,0,0),Bd=new P(1,1,1),Hn=new P,Qs=new P,qt=new P,Ol=new Fe,zl=new Qn;class _n{constructor(e=0,t=0,n=0,i=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ol.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ol,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zl.setFromEuler(this),this.setFromQuaternion(zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class nl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fd=0;const Hl=new P,bi=new Qn,wn=new Fe,er=new P,us=new P,Od=new P,zd=new Qn,Gl=new P(1,0,0),Vl=new P(0,1,0),Wl=new P(0,0,1),Xl={type:"added"},Hd={type:"removed"},Ti={type:"childadded",child:null},la={type:"childremoved",child:null};class ft extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ft.DEFAULT_UP.clone();const e=new P,t=new _n,n=new Qn,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Ve}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(Gl,e)}rotateY(e){return this.rotateOnAxis(Vl,e)}rotateZ(e){return this.rotateOnAxis(Wl,e)}translateOnAxis(e,t){return Hl.copy(e).applyQuaternion(this.quaternion),this.position.add(Hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gl,e)}translateY(e){return this.translateOnAxis(Vl,e)}translateZ(e){return this.translateOnAxis(Wl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?er.copy(e):er.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(us,er,this.up):wn.lookAt(er,us,this.up),this.quaternion.setFromRotationMatrix(wn),i&&(wn.extractRotation(i.matrixWorld),bi.setFromRotationMatrix(wn),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xl),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hd),la.child=e,this.dispatchEvent(la),la.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xl),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,Od),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ft.DEFAULT_UP=new P(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new P,En=new P,ca=new P,An=new P,wi=new P,Ei=new P,Kl=new P,ha=new P,ua=new P,da=new P,fa=new st,pa=new st,ma=new st;class en{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),cn.subVectors(e,t),i.cross(cn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){cn.subVectors(i,t),En.subVectors(n,t),ca.subVectors(e,t);const a=cn.dot(cn),o=cn.dot(En),l=cn.dot(ca),c=En.dot(En),h=En.dot(ca),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),ma.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(fa,r.x),a.addScaledVector(pa,r.y),a.addScaledVector(ma,r.z),a}static isFrontFacing(e,t,n,i){return cn.subVectors(n,t),En.subVectors(e,t),cn.cross(En).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),cn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return en.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;wi.subVectors(i,n),Ei.subVectors(r,n),ha.subVectors(e,n);const l=wi.dot(ha),c=Ei.dot(ha);if(l<=0&&c<=0)return t.copy(n);ua.subVectors(e,i);const h=wi.dot(ua),u=Ei.dot(ua);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(wi,a);da.subVectors(e,r);const f=wi.dot(da),g=Ei.dot(da);if(g>=0&&f<=g)return t.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ei,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Kl.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Kl,o);const p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(wi,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function ga(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=el(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ga(a,r,e+1/3),this.g=ga(a,r,e),this.b=ga(a,r,e-1/3)}return Je.toWorkingColorSpace(this,i),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){const n=Fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return Je.fromWorkingColorSpace(Lt.copy(this),e),Math.round(qe(Lt.r*255,0,255))*65536+Math.round(qe(Lt.g*255,0,255))*256+Math.round(qe(Lt.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Lt.copy(this),t);const n=Lt.r,i=Lt.g,r=Lt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=dt){Je.fromWorkingColorSpace(Lt.copy(this),e);const t=Lt.r,n=Lt.g,i=Lt.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(tr);const n=As(Gn.h,tr.h,t),i=As(Gn.s,tr.s,t),r=As(Gn.l,tr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new ge;ge.NAMES=Fh;let Gd=0;class fn extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=rn(),this.name="",this.type="Material",this.blending=zi,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=qa,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ot extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new P,nr=new le;let Vd=0;class Nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Io,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXY(t,nr.x,nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Io&&(e.usage=this.usage),e}}class Oh extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class zh extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class nt extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Wd=0;const Jt=new Fe,_a=new ft,Ai=new P,Yt=new Bn,ds=new Bn,At=new P;class Mt extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uh(e)?zh:Oh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return _a.lookAt(e),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Yt.min,ds.min),Yt.expandByPoint(At),At.addVectors(Yt.max,ds.max),Yt.expandByPoint(At)):(Yt.expandByPoint(ds.min),Yt.expandByPoint(ds.max))}Yt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)At.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(At));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)At.fromBufferAttribute(o,c),l&&(Ai.fromBufferAttribute(e,c),At.add(Ai)),i=Math.max(i,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new P,l[I]=new P;const c=new P,h=new P,u=new P,d=new le,f=new le,g=new le,x=new P,m=new P;function p(I,w,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const N=1/(f.x*g.y-g.x*f.y);isFinite(N)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(N),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(N),o[I].add(x),o[w].add(x),o[S].add(x),l[I].add(m),l[w].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,w=y.length;I<w;++I){const S=y[I],N=S.start,H=S.count;for(let z=N,V=N+H;z<V;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const v=new P,_=new P,b=new P,E=new P;function A(I){b.fromBufferAttribute(i,I),E.copy(b);const w=o[I];v.copy(w),v.sub(b.multiplyScalar(b.dot(w))).normalize(),_.crossVectors(E,w);const N=_.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,N)}for(let I=0,w=y.length;I<w;++I){const S=y[I],N=S.start,H=S.count;for(let z=N,V=N+H;z<V;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Nt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ql=new Fe,si=new Vs,ir=new xn,Yl=new P,sr=new P,rr=new P,ar=new P,xa=new P,or=new P,jl=new P,lr=new P;class Xe extends ft{constructor(e=new Mt,t=new ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(xa.fromBufferAttribute(u,e),a?or.addScaledVector(xa,h):or.addScaledVector(xa.sub(t),h))}t.add(or)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),si.copy(e.ray).recast(e.near),!(ir.containsPoint(si.origin)===!1&&(si.intersectSphere(ir,Yl)===null||si.origin.distanceToSquared(Yl)>(e.far-e.near)**2))&&(ql.copy(r).invert(),si.copy(e.ray).applyMatrix4(ql),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,b=v;_<b;_+=3){const E=o.getX(_),A=o.getX(_+1),I=o.getX(_+2);i=cr(this,p,e,n,c,h,u,E,A,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);i=cr(this,a,e,n,c,h,u,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,b=v;_<b;_+=3){const E=_,A=_+1,I=_+2;i=cr(this,p,e,n,c,h,u,E,A,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=m,v=m+1,_=m+2;i=cr(this,a,e,n,c,h,u,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Xd(s,e,t,n,i,r,a,o){let l;if(e.side===Xt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===kn,o),l===null)return null;lr.copy(o),lr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(lr);return c<t.near||c>t.far?null:{distance:c,point:lr.clone(),object:s}}function cr(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,sr),s.getVertexPosition(l,rr),s.getVertexPosition(c,ar);const h=Xd(s,e,t,n,sr,rr,ar,jl);if(h){const u=new P;en.getBarycoord(jl,sr,rr,ar,u),i&&(h.uv=en.getInterpolatedAttribute(i,o,l,c,u,new le)),r&&(h.uv1=en.getInterpolatedAttribute(r,o,l,c,u,new le)),a&&(h.normal=en.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};en.getNormal(sr,rr,ar,d.normal),h.face=d,h.barycoord=u}return h}class jt extends Mt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function g(x,m,p,y,v,_,b,E,A,I,w){const S=_/A,N=b/I,H=_/2,z=b/2,V=E/2,$=A+1,j=I+1;let Q=0,G=0;const ce=new P;for(let me=0;me<j;me++){const Se=me*N-z;for(let Ne=0;Ne<$;Ne++){const ze=Ne*S-H;ce[x]=ze*y,ce[m]=Se*v,ce[p]=V,c.push(ce.x,ce.y,ce.z),ce[x]=0,ce[m]=0,ce[p]=E>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Ne/A),u.push(1-me/I),Q+=1}}for(let me=0;me<I;me++)for(let Se=0;Se<A;Se++){const Ne=d+Se+$*me,ze=d+Se+$*(me+1),Z=d+(Se+1)+$*(me+1),oe=d+(Se+1)+$*me;l.push(Ne,ze,oe),l.push(ze,Z,oe),G+=6}o.addGroup(f,G,w),f+=G,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function $i(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Bt(s){const e={};for(let t=0;t<s.length;t++){const n=$i(s[t]);for(const i in n)e[i]=n[i]}return e}function Kd(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Hh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const Bs={clone:$i,merge:Bt};var qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ot extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=Kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Gh extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=In}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new P,$l=new le,Zl=new le;class Ft extends Gh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,$l,Zl),t.subVectors(Zl,$l)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Es*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ri=-90,Ci=1;class jd extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ft(Ri,Ci,e,t);i.layers=this.layers,this.add(i);const r=new Ft(Ri,Ci,e,t);r.layers=this.layers,this.add(r);const a=new Ft(Ri,Ci,e,t);a.layers=this.layers,this.add(a);const o=new Ft(Ri,Ci,e,t);o.layers=this.layers,this.add(o);const l=new Ft(Ri,Ci,e,t);l.layers=this.layers,this.add(l);const c=new Ft(Ri,Ci,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Vh extends Tt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Xi,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $d extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Vh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jt(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Ln});r.uniforms.tEquirect.value=t;const a=new Xe(i,r),o=t.minFilter;return t.minFilter===nn&&(t.minFilter=Dt),new jd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class vt extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zd={type:"move"};class ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Gr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new Gr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jd extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Io,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ut=new P;class Fs{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class il extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Pi;const fs=new P,Ii=new P,Li=new P,Di=new le,ps=new le,Xh=new Fe,hr=new P,ms=new P,ur=new P,Jl=new le,va=new le,Ql=new le;class Kh extends ft{constructor(e=new il){if(super(),this.isSprite=!0,this.type="Sprite",Pi===void 0){Pi=new Mt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wh(t,5);Pi.setIndex([0,1,2,0,2,3]),Pi.setAttribute("position",new Fs(n,3,0,!1)),Pi.setAttribute("uv",new Fs(n,2,3,!1))}this.geometry=Pi,this.material=e,this.center=new le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ii.setFromMatrixScale(this.matrixWorld),Xh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Li.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ii.multiplyScalar(-Li.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;dr(hr.set(-.5,-.5,0),Li,a,Ii,i,r),dr(ms.set(.5,-.5,0),Li,a,Ii,i,r),dr(ur.set(.5,.5,0),Li,a,Ii,i,r),Jl.set(0,0),va.set(1,0),Ql.set(1,1);let o=e.ray.intersectTriangle(hr,ms,ur,!1,fs);if(o===null&&(dr(ms.set(-.5,.5,0),Li,a,Ii,i,r),va.set(0,1),o=e.ray.intersectTriangle(hr,ur,ms,!1,fs),o===null))return;const l=e.ray.origin.distanceTo(fs);l<e.near||l>e.far||t.push({distance:l,point:fs.clone(),uv:en.getInterpolation(fs,hr,ms,ur,Jl,va,Ql,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function dr(s,e,t,n,i,r){Di.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ps.x=r*Di.x-i*Di.y,ps.y=i*Di.x+r*Di.y):ps.copy(Di),s.copy(e),s.x+=ps.x,s.y+=ps.y,s.applyMatrix4(Xh)}const ec=new P,tc=new st,nc=new st,Qd=new P,ic=new Fe,fr=new P,Ma=new xn,sc=new Fe,Sa=new Vs;class ef extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rl,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fr),this.boundingBox.expandByPoint(fr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fr),this.boundingSphere.expandByPoint(fr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),e.ray.intersectsSphere(Ma)!==!1&&(sc.copy(i).invert(),Sa.copy(e.ray).applyMatrix4(sc),!(this.boundingBox!==null&&Sa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;tc.fromBufferAttribute(i.attributes.skinIndex,e),nc.fromBufferAttribute(i.attributes.skinWeight,e),ec.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=nc.getComponent(r);if(a!==0){const o=tc.getComponent(r);ic.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Qd.copy(ec).applyMatrix4(ic),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class qh extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Yh extends Tt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Ht,h=Ht,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rc=new Fe,tf=new Fe;class sl{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:tf;rc.multiplyMatrices(o,t[r]),rc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new sl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Yh(t,e,e,sn,un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new qh),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Lo extends Nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ni=new Fe,ac=new Fe,pr=[],oc=new Bn,nf=new Fe,gs=new Xe,_s=new xn;class Kn extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,nf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),oc.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(oc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),_s.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(_s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),e.ray.intersectsSphere(_s)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ni),ac.multiplyMatrices(n,Ni),gs.matrixWorld=ac,gs.raycast(e,pr);for(let a=0,o=pr.length;a<o;a++){const l=pr[a];l.instanceId=r,l.object=this,t.push(l)}pr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yh(new Float32Array(i*this.count),i,this.count,$o,un));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ba=new P,sf=new P,rf=new Ve;class qn{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ba.subVectors(n,t).cross(sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ba),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||rf.getNormalMatrix(e),i=this.coplanarPoint(ba).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new xn,mr=new P;class rl{constructor(e=new qn,t=new qn,n=new qn,i=new qn,r=new qn,a=new qn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],y=i[13],v=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+a,d+h,m+g,_+y).normalize(),n[3].setComponents(l-a,d-h,m-g,_-y).normalize(),n[4].setComponents(l-o,d-u,m-x,_-v).normalize(),t===In)n[5].setComponents(l+o,d+u,m+x,_+v).normalize();else if(t===Hr)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(mr.x=i.normal.x>0?e.max.x:e.min.x,mr.y=i.normal.y>0?e.max.y:e.min.y,mr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(mr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vr extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wr=new P,Xr=new P,lc=new Fe,xs=new Vs,gr=new xn,Ta=new P,cc=new P;class Os extends ft{constructor(e=new Mt,t=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Wr.fromBufferAttribute(t,i-1),Xr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Wr.distanceTo(Xr);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(i),gr.radius+=r,e.ray.intersectsSphere(gr)===!1)return;lc.copy(i).invert(),xs.copy(e.ray).applyMatrix4(lc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const p=h.getX(x),y=h.getX(x+1),v=_r(this,e,xs,l,p,y,x);v&&t.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(f),p=_r(this,e,xs,l,x,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const p=_r(this,e,xs,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=_r(this,e,xs,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function _r(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(Wr.fromBufferAttribute(o,i),Xr.fromBufferAttribute(o,r),t.distanceSqToSegment(Wr,Xr,Ta,cc)>n)return;Ta.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ta);if(!(c<e.near||c>e.far))return{distance:c,point:cc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const hc=new P,uc=new P;class af extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)hc.fromBufferAttribute(t,i),uc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hc.distanceTo(uc);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class of extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class al extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dc=new Fe,Do=new Vs,xr=new xn,yr=new P;class jh extends ft{constructor(e=new Mt,t=new al){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(i),xr.radius+=r,e.ray.intersectsSphere(xr)===!1)return;dc.copy(i).invert(),Do.copy(e.ray).applyMatrix4(dc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);yr.fromBufferAttribute(u,m),fc(yr,m,l,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)yr.fromBufferAttribute(u,g),fc(yr,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function fc(s,e,t,n,i,r,a){const o=Do.distanceSqToPoint(s);if(o<t){const l=new P;Do.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class mi extends Tt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $h extends Tt{constructor(e,t,n,i,r,a,o,l,c,h=Hi){if(h!==Hi&&h!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hi&&(n=fi),n===void 0&&h===Yi&&(n=qi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ht,this.minFilter=l!==void 0?l:Ht,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class yn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new le:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new P,i=[],r=[],a=[],o=new P,l=new Fe;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(qe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(qe(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ol extends yn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class lf extends ol{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ll(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const vr=new P,wa=new ll,Ea=new ll,Aa=new ll;class cf extends yn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(vr.subVectors(i[0],i[1]).add(i[0]),c=vr);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(vr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=vr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),wa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Ea.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Aa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(wa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ea.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Aa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(wa.calc(l),Ea.calc(l),Aa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function pc(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function hf(s,e){const t=1-s;return t*t*e}function uf(s,e){return 2*(1-s)*s*e}function df(s,e){return s*s*e}function Rs(s,e,t,n){return hf(s,e)+uf(s,t)+df(s,n)}function ff(s,e){const t=1-s;return t*t*t*e}function pf(s,e){const t=1-s;return 3*t*t*s*e}function mf(s,e){return 3*(1-s)*s*s*e}function gf(s,e){return s*s*s*e}function Cs(s,e,t,n,i){return ff(s,e)+pf(s,t)+mf(s,n)+gf(s,i)}class Zh extends yn{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cs(e,i.x,r.x,a.x,o.x),Cs(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _f extends yn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cs(e,i.x,r.x,a.x,o.x),Cs(e,i.y,r.y,a.y,o.y),Cs(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jh extends yn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xf extends yn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qh extends yn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Rs(e,i.x,r.x,a.x),Rs(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yf extends yn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Rs(e,i.x,r.x,a.x),Rs(e,i.y,r.y,a.y),Rs(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eu extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(pc(o,l.x,c.x,h.x,u.x),pc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new le().fromArray(i))}return this}}var mc=Object.freeze({__proto__:null,ArcCurve:lf,CatmullRomCurve3:cf,CubicBezierCurve:Zh,CubicBezierCurve3:_f,EllipseCurve:ol,LineCurve:Jh,LineCurve3:xf,QuadraticBezierCurve:Qh,QuadraticBezierCurve3:yf,SplineCurve:eu});class vf extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new mc[i.type]().fromJSON(i))}return this}}class No extends vf{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Jh(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Qh(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new Zh(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new eu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){const c=new ol(e,t,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class cl extends Mt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=qe(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,d=new le,f=new P,g=new P,x=new P;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=t;y++){const v=n+y*h*i,_=Math.sin(v),b=Math.cos(v);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*_,u.y=e[E].y,u.z=e[E].x*b,a.push(u.x,u.y,u.z),d.x=y/t,d.y=E/(e.length-1),o.push(d.x,d.y);const A=l[3*E+0]*_,I=l[3*E+1],w=l[3*E+0]*b;c.push(A,I,w)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){const _=v+y*e.length,b=_,E=_+e.length,A=_+e.length+1,I=_+1;r.push(b,E,I),r.push(A,I,E)}this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("uv",new nt(o,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cl(e.points,e.segments,e.phiStart,e.phiLength)}}class Kr extends cl{constructor(e=1,t=1,n=4,i=8){const r=new No;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Kr(e.radius,e.length,e.capSegments,e.radialSegments)}}class gn extends Mt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function y(){const _=new P,b=new P;let E=0;const A=(t-e)/n;for(let I=0;I<=r;I++){const w=[],S=I/r,N=S*(t-e)+e;for(let H=0;H<=i;H++){const z=H/i,V=z*l+o,$=Math.sin(V),j=Math.cos(V);b.x=N*$,b.y=-S*n+m,b.z=N*j,u.push(b.x,b.y,b.z),_.set($,A,j).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-S),w.push(g++)}x.push(w)}for(let I=0;I<i;I++)for(let w=0;w<r;w++){const S=x[w][I],N=x[w+1][I],H=x[w+1][I+1],z=x[w][I+1];(e>0||w!==0)&&(h.push(S,N,z),E+=3),(t>0||w!==r-1)&&(h.push(N,H,z),E+=3)}c.addGroup(p,E,0),p+=E}function v(_){const b=g,E=new le,A=new P;let I=0;const w=_===!0?e:t,S=_===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const N=g;for(let H=0;H<=i;H++){const V=H/i*l+o,$=Math.cos(V),j=Math.sin(V);A.x=w*j,A.y=m*S,A.z=w*$,u.push(A.x,A.y,A.z),d.push(0,S,0),E.x=$*.5+.5,E.y=j*.5*S+.5,f.push(E.x,E.y),g++}for(let H=0;H<i;H++){const z=b+H,V=N+H;_===!0?h.push(V,V+1,z):h.push(V+1,V,z),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hl extends Mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const v=new P,_=new P,b=new P;for(let E=0;E<t.length;E+=3)f(t[E+0],v),f(t[E+1],_),f(t[E+2],b),l(v,_,b,y)}function l(y,v,_,b){const E=b+1,A=[];for(let I=0;I<=E;I++){A[I]=[];const w=y.clone().lerp(_,I/E),S=v.clone().lerp(_,I/E),N=E-I;for(let H=0;H<=N;H++)H===0&&I===E?A[I][H]=w:A[I][H]=w.clone().lerp(S,H/N)}for(let I=0;I<E;I++)for(let w=0;w<2*(E-I)-1;w++){const S=Math.floor(w/2);w%2===0?(d(A[I][S+1]),d(A[I+1][S]),d(A[I][S])):(d(A[I][S+1]),d(A[I+1][S+1]),d(A[I+1][S]))}}function c(y){const v=new P;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const y=new P;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];const _=m(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;a.push(_,1-b)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const v=a[y+0],_=a[y+2],b=a[y+4],E=Math.max(v,_,b),A=Math.min(v,_,b);E>.9&&A<.1&&(v<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){const _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){const y=new P,v=new P,_=new P,b=new P,E=new le,A=new le,I=new le;for(let w=0,S=0;w<r.length;w+=9,S+=6){y.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),E.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),I.set(a[S+4],a[S+5]),b.copy(y).add(v).add(_).divideScalar(3);const N=m(b);x(E,S+0,y,N),x(A,S+2,v,N),x(I,S+4,_,N)}}function x(y,v,_,b){b<0&&y.x===1&&(a[v]=y.x-1),_.x===0&&_.z===0&&(a[v]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.vertices,e.indices,e.radius,e.details)}}class tu extends No{constructor(e){super(e),this.uuid=rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new No().fromJSON(i))}return this}}class Mf{static triangulate(e,t,n=2){const i=t&&t.length,r=i?t[0]*n:e.length;let a=nu(e,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,f,g;if(i&&(a=Ef(e,t,a,n)),e.length>80*n){l=h=e[0],c=u=e[1];for(let x=n;x<r;x+=n)d=e[x],f=e[x+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return zs(a,o,n,l,c,g,0),o}}function nu(s,e,t,n,i){let r,a;if(i===Bf(s,e,t,n)>0)for(r=e;r<t;r+=n)a=gc(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=gc(r,s[r],s[r+1],a);return a&&Yr(a,a.next)&&(Gs(a),a=a.next),a}function pi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Yr(t,t.next)||xt(t.prev,t,t.next)===0)){if(Gs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zs(s,e,t,n,i,r,a){if(!s)return;!a&&r&&If(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?bf(s,n,i,r):Sf(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Gs(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Tf(pi(s),e,t),zs(s,e,t,n,i,r,2)):a===2&&wf(s,e,t,n,i,r):zs(pi(s),e,t,n,i,r,1);break}}}function Sf(s){const e=s.prev,t=s,n=s.next;if(xt(e,t,n)>=0)return!1;const i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Fi(i,o,r,l,a,c,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bf(s,e,t,n){const i=s.prev,r=s,a=s.next;if(xt(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=ko(f,g,e,t,n),y=ko(x,m,e,t,n);let v=s.prevZ,_=s.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Fi(o,h,l,u,c,d,v.x,v.y)&&xt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&Fi(o,h,l,u,c,d,_.x,_.y)&&xt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Fi(o,h,l,u,c,d,v.x,v.y)&&xt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&Fi(o,h,l,u,c,d,_.x,_.y)&&xt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Tf(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Yr(i,r)&&iu(i,n,n.next,r)&&Hs(i,r)&&Hs(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Gs(n),Gs(n.next),n=s=r),n=n.next}while(n!==s);return pi(n)}function wf(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nf(a,o)){let l=su(a,o);a=pi(a,a.next),l=pi(l,l.next),zs(a,e,t,n,i,r,0),zs(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Ef(s,e,t,n){const i=[];let r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=nu(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Df(c));for(i.sort(Af),r=0;r<i.length;r++)t=Rf(i[r],t);return t}function Af(s,e){return s.x-e.x}function Rf(s,e){const t=Cf(s,e);if(!t)return e;const n=su(t,s);return pi(n,n.next),pi(t,t.next)}function Cf(s,e){let t=e,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Fi(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Hs(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Pf(i,t)))&&(i=t,h=u)),t=t.next;while(t!==o);return i}function Pf(s,e){return xt(s.prev,s,e.prev)<0&&xt(e.next,s,s.next)<0}function If(s,e,t,n){let i=s;do i.z===0&&(i.z=ko(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Lf(i)}function Lf(s){let e,t,n,i,r,a,o,l,c=1;do{for(t=s,s=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(a>1);return s}function ko(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Df(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Fi(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Nf(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!kf(s,e)&&(Hs(s,e)&&Hs(e,s)&&Uf(s,e)&&(xt(s.prev,s,e.prev)||xt(s,e.prev,e))||Yr(s,e)&&xt(s.prev,s,s.next)>0&&xt(e.prev,e,e.next)>0)}function xt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Yr(s,e){return s.x===e.x&&s.y===e.y}function iu(s,e,t,n){const i=Sr(xt(s,e,t)),r=Sr(xt(s,e,n)),a=Sr(xt(t,n,s)),o=Sr(xt(t,n,e));return!!(i!==r&&a!==o||i===0&&Mr(s,t,e)||r===0&&Mr(s,n,e)||a===0&&Mr(t,s,n)||o===0&&Mr(t,e,n))}function Mr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Sr(s){return s>0?1:s<0?-1:0}function kf(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&iu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Hs(s,e){return xt(s.prev,s,s.next)<0?xt(s,e,s.next)>=0&&xt(s,s.prev,e)>=0:xt(s,e,s.prev)<0||xt(s,s.next,e)<0}function Uf(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function su(s,e){const t=new Uo(s.i,s.x,s.y),n=new Uo(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gc(s,e,t,n){const i=new Uo(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Gs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Uo(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Bf(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Ps{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Ps.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];_c(e),xc(n,e);let a=e.length;t.forEach(_c);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,xc(n,t[l]);const o=Mf.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function _c(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function xc(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class ul extends hl{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ul(e.radius,e.detail)}}class pn extends Mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*d-a;for(let v=0;v<c;v++){const _=v*u-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const v=y+c*p,_=y+c*(p+1),b=y+1+c*(p+1),E=y+1+c*p;f.push(v,_,E),f.push(_,b,E)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zi extends Mt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new P,g=new le;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){const m=x*(n+1);for(let p=0;p<n;p++){const y=p+m,v=y,_=y+n+1,b=y+n+2,E=y+1;o.push(v,_,E),o.push(_,b,E)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class dl extends Mt{constructor(e=new tu([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new nt(i,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(a,2));function c(h){const u=i.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;Ps.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Ps.isClockWise(y)===!0&&(g[m]=y.reverse())}const x=Ps.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){const y=x[m],v=y[0]+u,_=y[1]+u,b=y[2]+u;n.push(v,_,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Ff(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const a=t[e.shapes[i]];n.push(a)}return new dl(n,e.curveSegments)}}function Ff(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Is extends Mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],v=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const E=b/t;u.x=-e*Math.cos(i+E*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+E*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+_,1-v),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const v=h[p][y+1],_=h[p][y],b=h[p+1][y],E=h[p+1][y+1];(p!==0||a>0)&&f.push(v,_,E),(p!==n-1||l<Math.PI)&&f.push(_,b,E)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Of extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zt extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vn extends zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bo extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zf extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function br(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Hf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gf(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function yc(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function ru(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class Ws{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Vf extends Ws{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:r=e,o=2*t-n;break;case Il:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pl:a=e,l=2*n-t;break;case Il:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+y*a[c+b]+v*a[l+b]+_*a[u+b];return r}}class Wf extends Ws{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}}class Xf extends Ws{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Mn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case ks:t=this.InterpolantFactoryMethodLinear;break;case Qr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return ks;case this.InterpolantFactoryMethodSmooth:return Qr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Hf(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qr,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=ks;class is extends Mn{constructor(e,t,n){super(e,t,n)}}is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ns;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;class au extends Mn{}au.prototype.ValueTypeName="color";class Ji extends Mn{}Ji.prototype.ValueTypeName="number";class Kf extends Ws{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Qi extends Mn{InterpolantFactoryMethodLinear(e){return new Kf(this.times,this.values,this.getValueSize(),e)}}Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;class ss extends Mn{constructor(e,t,n){super(e,t,n)}}ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ns;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;class es extends Mn{}es.prototype.ValueTypeName="vector";class qf{constructor(e="",t=-1,n=[],i=Ju){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=rn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(jf(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Mn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Gf(l);l=yc(l,1,h),c=yc(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ji(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,x){if(f.length!==0){const m=[],p=[];ru(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(const x in f){const m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){const v=d[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new Ji(".morphTargetInfluence["+x+"]",m,p))}l=f.length*a}else{const f=".bones["+t[u].name+"]";n(es,f+".position",d,"pos",i),n(Qi,f+".quaternion",d,"rot",i),n(es,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Yf(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ji;case"vector":case"vector2":case"vector3":case"vector4":return es;case"color":return au;case"quaternion":return Qi;case"bool":case"boolean":return is;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function jf(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Yf(s.type);if(s.times===void 0){const t=[],n=[];ru(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Zn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class $f{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Zf=new $f;class rs{constructor(e){this.manager=e!==void 0?e:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}rs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Rn={};class Jf extends Error{constructor(e,t){super(e),this.response=t}}class ou extends rs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Zn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Rn[e]!==void 0){Rn[e].push({onLoad:t,onProgress:n,onError:i});return}Rn[e]=[],Rn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Rn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let x=0;const m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;const b=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,A=h.length;E<A;E++){const I=h[E];I.onProgress&&I.onProgress(b)}p.enqueue(_),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Jf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Zn.add(e,c);const h=Rn[e];delete Rn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Rn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Rn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Qf extends rs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Zn.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=Us("img");function l(){h(),Zn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class lu extends rs{constructor(e){super(e)}load(e,t,n,i){const r=new Tt,a=new Qf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Xs extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ep extends Xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ra=new Fe,vc=new P,Mc=new P;class fl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(vc),Mc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mc),t.updateMatrixWorld(),Ra.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ra),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class tp extends fl{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ji*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class np extends Xs{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new tp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Sc=new Fe,ys=new P,Ca=new P;class ip extends fl{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ys.setFromMatrixPosition(e.matrixWorld),n.position.copy(ys),Ca.copy(n.position),Ca.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ca),n.updateMatrixWorld(),i.makeTranslation(-ys.x,-ys.y,-ys.z),Sc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc)}}class Fo extends Xs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ip}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class jr extends Gh{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class sp extends fl{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cu extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new sp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rp extends Xs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ls{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class ap extends rs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Zn.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zn.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Zn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Zn.add(e,l),r.manager.itemStart(e)}}class op extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class lp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=bc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=bc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function bc(){return performance.now()}const pl="\\[\\]\\.:\\/",cp=new RegExp("["+pl+"]","g"),ml="[^"+pl+"]",hp="[^"+pl.replace("\\.","")+"]",up=/((?:WC+[\/:])*)/.source.replace("WC",ml),dp=/(WCOD+)?/.source.replace("WCOD",hp),fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ml),pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ml),mp=new RegExp("^"+up+dp+fp+pp+"$"),gp=["material","materials","bones","map"];class _p{constructor(e,t,n){const i=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ut{constructor(e,t,n){this.path=t,this.parsedPath=n||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ut.Composite(e,t,n):new ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cp,"")}static parseTrackName(e){const t=mp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);gp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=_p;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Tc=new Fe;class xp{constructor(e,t,n=0,i=1/0){this.ray=new Vs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tc),this}intersectObject(e,t=!0,n=[]){return Oo(e,this,n,t),n.sort(wc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Oo(e[i],this,n,t);return n.sort(wc),n}}function wc(s,e){return s.distance-e.distance}function Oo(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Oo(r[a],e,t,!0)}}function Ec(s,e,t,n){const i=yp(n);switch(t){case wh:return s*e;case Ah:return s*e;case Rh:return s*e*2;case $o:return s*e/i.components*i.byteLength;case Zo:return s*e/i.components*i.byteLength;case Ch:return s*e*2/i.components*i.byteLength;case Jo:return s*e*2/i.components*i.byteLength;case Eh:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case Qo:return s*e*4/i.components*i.byteLength;case Dr:case Nr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case kr:case Ur:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case so:case ao:return Math.max(s,16)*Math.max(e,8)/4;case io:case ro:return Math.max(s,8)*Math.max(e,8)/2;case oo:case lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case po:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case mo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case go:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case _o:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case yo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case vo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case So:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case bo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case To:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Br:case wo:case Eo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ph:case Ao:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ro:case Co:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yp(s){switch(s){case Un:case Sh:return{byteLength:1,components:1};case Ds:case bh:case Dn:return{byteLength:2,components:1};case Yo:case jo:return{byteLength:2,components:4};case fi:case qo:case un:return{byteLength:4,components:1};case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hu(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function vp(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
#endif`,Pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Np=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wp=`#define PI 3.141592653589793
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
} // validated`,Xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,ym=`struct PhysicalMaterial {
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
}`,vm=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rg=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Ag=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Cg=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`uniform float scale;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Gg=`#define PHONG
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
}`,Vg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,qg=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Zg=`uniform vec3 color;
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
}`,Jg=`uniform float rotation;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Mp,alphahash_pars_fragment:Sp,alphamap_fragment:bp,alphamap_pars_fragment:Tp,alphatest_fragment:wp,alphatest_pars_fragment:Ep,aomap_fragment:Ap,aomap_pars_fragment:Rp,batching_pars_vertex:Cp,batching_vertex:Pp,begin_vertex:Ip,beginnormal_vertex:Lp,bsdfs:Dp,iridescence_fragment:Np,bumpmap_pars_fragment:kp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:zp,color_pars_fragment:Hp,color_pars_vertex:Gp,color_vertex:Vp,common:Wp,cube_uv_reflection_fragment:Xp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:qp,displacementmap_vertex:Yp,emissivemap_fragment:jp,emissivemap_pars_fragment:$p,colorspace_fragment:Zp,colorspace_pars_fragment:Jp,envmap_fragment:Qp,envmap_common_pars_fragment:em,envmap_pars_fragment:tm,envmap_pars_vertex:nm,envmap_physical_pars_fragment:fm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:am,fog_pars_fragment:om,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:_m,lights_physical_fragment:xm,lights_physical_pars_fragment:ym,lights_fragment_begin:vm,lights_fragment_maps:Mm,lights_fragment_end:Sm,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Em,map_fragment:Am,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Pm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Dm,morphcolor_vertex:Nm,morphnormal_vertex:km,morphtarget_pars_vertex:Um,morphtarget_vertex:Bm,normal_fragment_begin:Fm,normal_fragment_maps:Om,normal_pars_fragment:zm,normal_pars_vertex:Hm,normal_vertex:Gm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:qm,opaque_fragment:Ym,packing:jm,premultiplied_alpha_fragment:$m,project_vertex:Zm,dithering_fragment:Jm,dithering_pars_fragment:Qm,roughnessmap_fragment:eg,roughnessmap_pars_fragment:tg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:sg,shadowmask_pars_fragment:rg,skinbase_vertex:ag,skinning_pars_vertex:og,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:dg,tonemapping_pars_fragment:fg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:_g,uv_vertex:xg,worldpos_vertex:yg,background_vert:vg,background_frag:Mg,backgroundCube_vert:Sg,backgroundCube_frag:bg,cube_vert:Tg,cube_frag:wg,depth_vert:Eg,depth_frag:Ag,distanceRGBA_vert:Rg,distanceRGBA_frag:Cg,equirect_vert:Pg,equirect_frag:Ig,linedashed_vert:Lg,linedashed_frag:Dg,meshbasic_vert:Ng,meshbasic_frag:kg,meshlambert_vert:Ug,meshlambert_frag:Bg,meshmatcap_vert:Fg,meshmatcap_frag:Og,meshnormal_vert:zg,meshnormal_frag:Hg,meshphong_vert:Gg,meshphong_frag:Vg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:Kg,meshtoon_frag:qg,points_vert:Yg,points_frag:jg,shadow_vert:$g,shadow_frag:Zg,sprite_vert:Jg,sprite_frag:Qg},xe={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},mn={basic:{uniforms:Bt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Bt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Bt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Bt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Bt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Bt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Bt([xe.points,xe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Bt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Bt([xe.common,xe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Bt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Bt([xe.sprite,xe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Bt([xe.common,xe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Bt([xe.lights,xe.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};mn.physical={uniforms:Bt([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Tr={r:0,b:0,g:0},ai=new _n,e0=new Fe;function t0(s,e,t,n,i,r,a){const o=new ge(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1;const b=g(v);b===null?p(o,l):b&&b.isColor&&(p(b,1),_=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,_){const b=g(_);b&&(b.isCubeTexture||b.mapping===qr)?(h===void 0&&(h=new Xe(new jt(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:$i(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ai.copy(_.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(e0.makeRotationFromEuler(ai)),h.material.toneMapped=Je.getTransfer(b.colorSpace)!==ct,(u!==b||d!==b.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Xe(new pn(2,2),new Ot({name:"BackgroundMaterial",uniforms:$i(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Je.getTransfer(b.colorSpace)!==ct,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Tr,Hh(s)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,_,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m,dispose:y}}function n0(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(S,N,H,z,V){let $=!1;const j=u(z,H,N);r!==j&&(r=j,c(r.object)),$=f(S,z,H,V),$&&g(S,z,H,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,_(S,N,H,z),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,N,H){const z=H.wireframe===!0;let V=n[S.id];V===void 0&&(V={},n[S.id]=V);let $=V[N.id];$===void 0&&($={},V[N.id]=$);let j=$[z];return j===void 0&&(j=d(l()),$[z]=j),j}function d(S){const N=[],H=[],z=[];for(let V=0;V<t;V++)N[V]=0,H[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,N,H,z){const V=r.attributes,$=N.attributes;let j=0;const Q=H.getAttributes();for(const G in Q)if(Q[G].location>=0){const me=V[G];let Se=$[G];if(Se===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor)),me===void 0||me.attribute!==Se||Se&&me.data!==Se.data)return!0;j++}return r.attributesNum!==j||r.index!==z}function g(S,N,H,z){const V={},$=N.attributes;let j=0;const Q=H.getAttributes();for(const G in Q)if(Q[G].location>=0){let me=$[G];me===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(me=S.instanceColor));const Se={};Se.attribute=me,me&&me.data&&(Se.data=me.data),V[G]=Se,j++}r.attributes=V,r.attributesNum=j,r.index=z}function x(){const S=r.newAttributes;for(let N=0,H=S.length;N<H;N++)S[N]=0}function m(S){p(S,0)}function p(S,N){const H=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;H[S]=1,z[S]===0&&(s.enableVertexAttribArray(S),z[S]=1),V[S]!==N&&(s.vertexAttribDivisor(S,N),V[S]=N)}function y(){const S=r.newAttributes,N=r.enabledAttributes;for(let H=0,z=N.length;H<z;H++)N[H]!==S[H]&&(s.disableVertexAttribArray(H),N[H]=0)}function v(S,N,H,z,V,$,j){j===!0?s.vertexAttribIPointer(S,N,H,V,$):s.vertexAttribPointer(S,N,H,z,V,$)}function _(S,N,H,z){x();const V=z.attributes,$=H.getAttributes(),j=N.defaultAttributeValues;for(const Q in $){const G=$[Q];if(G.location>=0){let ce=V[Q];if(ce===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),ce!==void 0){const me=ce.normalized,Se=ce.itemSize,Ne=e.get(ce);if(Ne===void 0)continue;const ze=Ne.buffer,Z=Ne.type,oe=Ne.bytesPerElement,ve=Z===s.INT||Z===s.UNSIGNED_INT||ce.gpuType===qo;if(ce.isInterleavedBufferAttribute){const he=ce.data,be=he.stride,De=ce.offset;if(he.isInstancedInterleavedBuffer){for(let _e=0;_e<G.locationSize;_e++)p(G.location+_e,he.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let _e=0;_e<G.locationSize;_e++)m(G.location+_e);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let _e=0;_e<G.locationSize;_e++)v(G.location+_e,Se/G.locationSize,Z,me,be*oe,(De+Se/G.locationSize*_e)*oe,ve)}else{if(ce.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)p(G.location+he,ce.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let he=0;he<G.locationSize;he++)m(G.location+he);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let he=0;he<G.locationSize;he++)v(G.location+he,Se/G.locationSize,Z,me,Se*oe,Se/G.locationSize*he*oe,ve)}}else if(j!==void 0){const me=j[Q];if(me!==void 0)switch(me.length){case 2:s.vertexAttrib2fv(G.location,me);break;case 3:s.vertexAttrib3fv(G.location,me);break;case 4:s.vertexAttrib4fv(G.location,me);break;default:s.vertexAttrib1fv(G.location,me)}}}}y()}function b(){I();for(const S in n){const N=n[S];for(const H in N){const z=N[H];for(const V in z)h(z[V].object),delete z[V];delete N[H]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const N=n[S.id];for(const H in N){const z=N[H];for(const V in z)h(z[V].object),delete z[V];delete N[H]}delete n[S.id]}function A(S){for(const N in n){const H=n[N];if(H[S.id]===void 0)continue;const z=H[S.id];for(const V in z)h(z[V].object),delete z[V];delete H[S.id]}}function I(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function i0(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function s0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==sn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const I=A===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Un&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==un&&!I)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:b,maxSamples:E}}function r0(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new qn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,v=y*4;let _=p.clippingState||null;l.value=_,_=h(g,d,v,f);for(let b=0;b!==v;++b)_[b]=t[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function a0(s){let e=new WeakMap;function t(a,o){return o===to?a.mapping=Xi:o===no&&(a.mapping=Ki),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===to||o===no)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new $d(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Oi=4,Ac=[.125,.215,.35,.446,.526,.582],di=20,Pa=new jr,Rc=new ge;let Ia=null,La=0,Da=0,Na=!1;const hi=(1+Math.sqrt(5))/2,ki=1/hi,Cc=[new P(-hi,ki,0),new P(hi,ki,0),new P(-ki,0,hi),new P(ki,0,hi),new P(0,hi,-ki),new P(0,hi,ki),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],o0=new P;class Pc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=o0}=r;Ia=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ia,La,Da),this._renderer.xr.enabled=Na,e.scissorTest=!1,wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ia=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:Dn,format:sn,colorSpace:Gt,depthBuffer:!1},i=Ic(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ic(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l0(r)),this._blurMaterial=c0(r,e,t)}return i}_compileMaterial(e){const t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,Pa)}_sceneToCubeUV(e,t,n,i,r){const l=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Rc),u.toneMapping=Jn,u.autoClear=!1;const g=new ot({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),x=new Xe(new jt,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Rc),m=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const _=this._cubeSize;wr(i,v*_,y>2?_:0,_,_),u.setRenderTarget(i),m&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Xi||e.mapping===Ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;wr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Pa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cc[(i-r-1)%Cc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Xe(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*di-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):di;m>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);const p=[];let y=0;for(let A=0;A<di;++A){const I=A/x,w=Math.exp(-I*I/2);p.push(w),A===0?y+=w:A<m&&(y+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const _=this._sizeLods[i],b=3*_*(i>v-Oi?i-v+Oi:0),E=4*(this._cubeSize-_);wr(t,b,E,3*_,2*_),l.setRenderTarget(t),l.render(u,Pa)}}function l0(s){const e=[],t=[],n=[];let i=s;const r=s-Oi+1+Ac.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Oi?l=Ac[a-s+Oi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,I=E>2?0:-1,w=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];y.set(w,x*g*E),v.set(d,m*g*E);const S=[E,E,E,E,E,E];_.set(S,p*g*E)}const b=new Mt;b.setAttribute("position",new Nt(y,x)),b.setAttribute("uv",new Nt(v,m)),b.setAttribute("faceIndex",new Nt(_,p)),e.push(b),i>Oi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ic(s,e,t){const n=new dn(s,e,t);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function c0(s,e,t){const n=new Float32Array(di),i=new P(0,1,0);return new Ot({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Lc(){return new Ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Dc(){return new Ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function h0(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===to||l===no,h=l===Xi||l===Ki;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Pc(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Pc(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function u0(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ci("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function d0(s,e,t,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let v=0,_=y.length;v<_;v+=3){const b=y[v+0],E=y[v+1],A=y[v+2];d.push(b,E,E,A,A,b)}}else if(g!==void 0){const y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){const b=v+0,E=v+1,A=v+2;d.push(b,E,E,A,A,b)}}else return;const m=new(Uh(d)?zh:Oh)(d,1);m.version=x;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function f0(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function p0(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function m0(s,e,t){const n=new WeakMap,i=new st;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let b=o.attributes.position.count*_,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const A=new Float32Array(b*E*4*u),I=new Bh(A,b,E,u);I.type=un,I.needsUpdate=!0;const w=_*4;for(let N=0;N<u;N++){const H=p[N],z=y[N],V=v[N],$=b*E*4*N;for(let j=0;j<H.count;j++){const Q=j*w;g===!0&&(i.fromBufferAttribute(H,j),A[$+Q+0]=i.x,A[$+Q+1]=i.y,A[$+Q+2]=i.z,A[$+Q+3]=0),x===!0&&(i.fromBufferAttribute(z,j),A[$+Q+4]=i.x,A[$+Q+5]=i.y,A[$+Q+6]=i.z,A[$+Q+7]=0),m===!0&&(i.fromBufferAttribute(V,j),A[$+Q+8]=i.x,A[$+Q+9]=i.y,A[$+Q+10]=i.z,A[$+Q+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new le(b,E)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function g0(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const uu=new Tt,Nc=new $h(1,1),du=new Bh,fu=new Nd,pu=new Vh,kc=[],Uc=[],Bc=new Float32Array(16),Fc=new Float32Array(9),Oc=new Float32Array(4);function as(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=kc[i];if(r===void 0&&(r=new Float32Array(i),kc[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Et(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function $r(s,e){let t=Uc[e];t===void 0&&(t=new Int32Array(e),Uc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function _0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function x0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;s.uniform2fv(this.addr,e),Et(t,e)}}function y0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;s.uniform3fv(this.addr,e),Et(t,e)}}function v0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;s.uniform4fv(this.addr,e),Et(t,e)}}function M0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;Oc.set(n),s.uniformMatrix2fv(this.addr,!1,Oc),Et(t,n)}}function S0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;Fc.set(n),s.uniformMatrix3fv(this.addr,!1,Fc),Et(t,n)}}function b0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;Bc.set(n),s.uniformMatrix4fv(this.addr,!1,Bc),Et(t,n)}}function T0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function w0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;s.uniform2iv(this.addr,e),Et(t,e)}}function E0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;s.uniform3iv(this.addr,e),Et(t,e)}}function A0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;s.uniform4iv(this.addr,e),Et(t,e)}}function R0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function C0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;s.uniform2uiv(this.addr,e),Et(t,e)}}function P0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;s.uniform3uiv(this.addr,e),Et(t,e)}}function I0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;s.uniform4uiv(this.addr,e),Et(t,e)}}function L0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Nc.compareFunction=Nh,r=Nc):r=uu,t.setTexture2D(e||r,i)}function D0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||fu,i)}function N0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||pu,i)}function k0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||du,i)}function U0(s){switch(s){case 5126:return _0;case 35664:return x0;case 35665:return y0;case 35666:return v0;case 35674:return M0;case 35675:return S0;case 35676:return b0;case 5124:case 35670:return T0;case 35667:case 35671:return w0;case 35668:case 35672:return E0;case 35669:case 35673:return A0;case 5125:return R0;case 36294:return C0;case 36295:return P0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return k0}}function B0(s,e){s.uniform1fv(this.addr,e)}function F0(s,e){const t=as(e,this.size,2);s.uniform2fv(this.addr,t)}function O0(s,e){const t=as(e,this.size,3);s.uniform3fv(this.addr,t)}function z0(s,e){const t=as(e,this.size,4);s.uniform4fv(this.addr,t)}function H0(s,e){const t=as(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function G0(s,e){const t=as(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function V0(s,e){const t=as(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function W0(s,e){s.uniform1iv(this.addr,e)}function X0(s,e){s.uniform2iv(this.addr,e)}function K0(s,e){s.uniform3iv(this.addr,e)}function q0(s,e){s.uniform4iv(this.addr,e)}function Y0(s,e){s.uniform1uiv(this.addr,e)}function j0(s,e){s.uniform2uiv(this.addr,e)}function $0(s,e){s.uniform3uiv(this.addr,e)}function Z0(s,e){s.uniform4uiv(this.addr,e)}function J0(s,e,t){const n=this.cache,i=e.length,r=$r(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||uu,r[a])}function Q0(s,e,t){const n=this.cache,i=e.length,r=$r(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||fu,r[a])}function e_(s,e,t){const n=this.cache,i=e.length,r=$r(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||pu,r[a])}function t_(s,e,t){const n=this.cache,i=e.length,r=$r(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||du,r[a])}function n_(s){switch(s){case 5126:return B0;case 35664:return F0;case 35665:return O0;case 35666:return z0;case 35674:return H0;case 35675:return G0;case 35676:return V0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return K0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return j0;case 36295:return $0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}class i_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U0(t.type)}}class s_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n_(t.type)}}class r_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const ka=/(\w+)(\])?(\[|\.)?/g;function zc(s,e){s.seq.push(e),s.map[e.id]=e}function a_(s,e,t){const n=s.name,i=n.length;for(ka.lastIndex=0;;){const r=ka.exec(n),a=ka.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){zc(t,c===void 0?new i_(o,s,e):new s_(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new r_(o),zc(t,u)),t=u}}}class Fr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);a_(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Hc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const o_=37297;let l_=0;function c_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Gc=new Ve;function h_(s){Je._getMatrix(Gc,Je.workingColorSpace,s);const e=`mat3( ${Gc.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(s)){case zr:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Vc(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+c_(s.getShaderSource(e),a)}else return i}function u_(s,e){const t=h_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function d_(s,e){let t;switch(e){case ph:t="Linear";break;case mh:t="Reinhard";break;case gh:t="Cineon";break;case Ko:t="ACESFilmic";break;case xh:t="AgX";break;case yh:t="Neutral";break;case _h:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Er=new P;function f_(){Je.getLuminanceCoefficients(Er);const s=Er.x.toFixed(4),e=Er.y.toFixed(4),t=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function m_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function g_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ws(s){return s!==""}function Wc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const __=/^[ \t]*#include +<([\w\d./]+)>/gm;function zo(s){return s.replace(__,y_)}const x_=new Map;function y_(s,e){let t=Ke[e];if(t===void 0){const n=x_.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zo(t)}const v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(s){return s.replace(v_,M_)}function M_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function qc(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function S_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===dh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Cn&&(e="SHADOWMAP_TYPE_VSM"),e}function b_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xi:case Ki:e="ENVMAP_TYPE_CUBE";break;case qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ki:e="ENVMAP_MODE_REFRACTION";break}return e}function w_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fh:e="ENVMAP_BLENDING_MULTIPLY";break;case ju:e="ENVMAP_BLENDING_MIX";break;case $u:e="ENVMAP_BLENDING_ADD";break}return e}function E_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function A_(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=S_(t),c=b_(t),h=T_(t),u=w_(t),d=E_(t),f=p_(t),g=m_(r),x=i.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ws).join(`
`),p.length>0&&(p+=`
`)):(m=[qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),p=[qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Jn?d_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,u_("linearToOutputTexel",t.outputColorSpace),f_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),a=zo(a),a=Wc(a,t),a=Xc(a,t),o=zo(o),o=Wc(o,t),o=Xc(o,t),a=Kc(a),o=Kc(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=y+m+a,_=y+p+o,b=Hc(i,i.VERTEX_SHADER,v),E=Hc(i,i.FRAGMENT_SHADER,_);i.attachShader(x,b),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(N){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(b).trim(),V=i.getShaderInfoLog(E).trim();let $=!0,j=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,b,E);else{const Q=Vc(i,b,"vertex"),G=Vc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+H+`
`+Q+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||V==="")&&(j=!1);j&&(N.diagnostics={runnable:$,programLog:H,vertexShader:{log:z,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(b),i.deleteShader(E),I=new Fr(i,x),w=g_(i,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,o_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}let R_=0;class C_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new P_(e),t.set(e,n)),n}}class P_{constructor(e){this.id=R_++,this.code=e,this.usedTimes=0}}function I_(s,e,t,n,i,r,a){const o=new nl,l=new C_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,N,H,z){const V=H.fog,$=z.geometry,j=w.isMeshStandardMaterial?H.environment:null,Q=(w.isMeshStandardMaterial?t:e).get(w.envMap||j),G=Q&&Q.mapping===qr?Q.image.height:null,ce=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const me=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Se=me!==void 0?me.length:0;let Ne=0;$.morphAttributes.position!==void 0&&(Ne=1),$.morphAttributes.normal!==void 0&&(Ne=2),$.morphAttributes.color!==void 0&&(Ne=3);let ze,Z,oe,ve;if(ce){const Ge=mn[ce];ze=Ge.vertexShader,Z=Ge.fragmentShader}else ze=w.vertexShader,Z=w.fragmentShader,l.update(w),oe=l.getVertexShaderID(w),ve=l.getFragmentShaderID(w);const he=s.getRenderTarget(),be=s.state.buffers.depth.getReversed(),De=z.isInstancedMesh===!0,_e=z.isBatchedMesh===!0,lt=!!w.map,it=!!w.matcap,He=!!Q,D=!!w.aoMap,pt=!!w.lightMap,Oe=!!w.bumpMap,ke=!!w.normalMap,we=!!w.displacementMap,$e=!!w.emissiveMap,ue=!!w.metalnessMap,R=!!w.roughnessMap,M=w.anisotropy>0,W=w.clearcoat>0,ee=w.dispersion>0,X=w.iridescence>0,B=w.sheen>0,te=w.transmission>0,ne=M&&!!w.anisotropyMap,fe=W&&!!w.clearcoatMap,Pe=W&&!!w.clearcoatNormalMap,se=W&&!!w.clearcoatRoughnessMap,de=X&&!!w.iridescenceMap,Me=X&&!!w.iridescenceThicknessMap,Ae=B&&!!w.sheenColorMap,pe=B&&!!w.sheenRoughnessMap,Ye=!!w.specularMap,O=!!w.specularColorMap,ie=!!w.specularIntensityMap,C=te&&!!w.transmissionMap,q=te&&!!w.thicknessMap,L=!!w.gradientMap,k=!!w.alphaMap,J=w.alphaTest>0,re=!!w.alphaHash,Re=!!w.extensions;let Ze=Jn;w.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ze=s.toneMapping);const Qe={shaderID:ce,shaderType:w.type,shaderName:w.name,vertexShader:ze,fragmentShader:Z,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:ve,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:_e,batchingColor:_e&&z._colorsTexture!==null,instancing:De,instancingColor:De&&z.instanceColor!==null,instancingMorph:De&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Gt,alphaToCoverage:!!w.alphaToCoverage,map:lt,matcap:it,envMap:He,envMapMode:He&&Q.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:pt,bumpMap:Oe,normalMap:ke,displacementMap:d&&we,emissiveMap:$e,normalMapObjectSpace:ke&&w.normalMapType===td,normalMapTangentSpace:ke&&w.normalMapType===Dh,metalnessMap:ue,roughnessMap:R,anisotropy:M,anisotropyMap:ne,clearcoat:W,clearcoatMap:fe,clearcoatNormalMap:Pe,clearcoatRoughnessMap:se,dispersion:ee,iridescence:X,iridescenceMap:de,iridescenceThicknessMap:Me,sheen:B,sheenColorMap:Ae,sheenRoughnessMap:pe,specularMap:Ye,specularColorMap:O,specularIntensityMap:ie,transmission:te,transmissionMap:C,thicknessMap:q,gradientMap:L,opaque:w.transparent===!1&&w.blending===zi&&w.alphaToCoverage===!1,alphaMap:k,alphaTest:J,alphaHash:re,combine:w.combine,mapUv:lt&&x(w.map.channel),aoMapUv:D&&x(w.aoMap.channel),lightMapUv:pt&&x(w.lightMap.channel),bumpMapUv:Oe&&x(w.bumpMap.channel),normalMapUv:ke&&x(w.normalMap.channel),displacementMapUv:we&&x(w.displacementMap.channel),emissiveMapUv:$e&&x(w.emissiveMap.channel),metalnessMapUv:ue&&x(w.metalnessMap.channel),roughnessMapUv:R&&x(w.roughnessMap.channel),anisotropyMapUv:ne&&x(w.anisotropyMap.channel),clearcoatMapUv:fe&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:pe&&x(w.sheenRoughnessMap.channel),specularMapUv:Ye&&x(w.specularMap.channel),specularColorMapUv:O&&x(w.specularColorMap.channel),specularIntensityMapUv:ie&&x(w.specularIntensityMap.channel),transmissionMapUv:C&&x(w.transmissionMap.channel),thicknessMapUv:q&&x(w.thicknessMap.channel),alphaMapUv:k&&x(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ke||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(lt||k),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:be,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ne,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ze,decodeVideoTexture:lt&&w.map.isVideoTexture===!0&&Je.getTransfer(w.map.colorSpace)===ct,decodeVideoTextureEmissive:$e&&w.emissiveMap.isVideoTexture===!0&&Je.getTransfer(w.emissiveMap.colorSpace)===ct,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_t,flipSided:w.side===Xt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Re&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&w.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function p(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const N in w.defines)S.push(N),S.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(y(S,w),v(S,w),S.push(s.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function v(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const S=g[w.type];let N;if(S){const H=mn[S];N=Bs.clone(H.uniforms)}else N=w.uniforms;return N}function b(w,S){let N;for(let H=0,z=h.length;H<z;H++){const V=h[H];if(V.cacheKey===S){N=V,++N.usedTimes;break}}return N===void 0&&(N=new A_(s,S,w,r),h.push(N)),N}function E(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:I}}function L_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function D_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Yc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function jc(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,x,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,d,f,g,x,m){const p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,x,m){const p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||D_),n.length>1&&n.sort(d||Yc),i.length>1&&i.sort(d||Yc)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function N_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new jc,s.set(n,[a])):i>=r.length?(a=new jc,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function k_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ge};break;case"SpotLight":t={position:new P,direction:new P,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function U_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let B_=0;function F_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function O_(s){const e=new k_,t=U_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new Fe,a=new Fe;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,b=0,E=0,A=0;c.sort(F_);for(let w=0,S=c.length;w<S;w++){const N=c[w],H=N.color,z=N.intensity,V=N.distance,$=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=H.r*z,u+=H.g*z,d+=H.b*z;else if(N.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(N.sh.coefficients[j],z);A++}else if(N.isDirectionalLight){const j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Q=N.shadow,G=t.get(N);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=N.shadow.matrix,y++}n.directional[f]=j,f++}else if(N.isSpotLight){const j=e.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(H).multiplyScalar(z),j.distance=V,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,n.spot[x]=j;const Q=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,Q.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[x]=Q.matrix,N.castShadow){const G=t.get(N);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=$,_++}x++}else if(N.isRectAreaLight){const j=e.get(N);j.color.copy(H).multiplyScalar(z),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=j,m++}else if(N.isPointLight){const j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){const Q=N.shadow,G=t.get(N);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=N.shadow.matrix,v++}n.point[g]=j,g++}else if(N.isHemisphereLight){const j=e.get(N);j.skyColor.copy(N.color).multiplyScalar(z),j.groundColor.copy(N.groundColor).multiplyScalar(z),n.hemi[p]=j,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==b||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=b,I.numLightProbes=A,n.version=B_++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const v=c[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function $c(s){const e=new O_(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function z_(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new $c(s),e.set(i,[o])):r>=a.length?(o=new $c(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G_=`uniform sampler2D shadow_pass;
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
}`;function V_(s,e,t){let n=new rl;const i=new le,r=new le,a=new st,o=new Bo({depthPacking:Lh}),l=new zf,c={},h=t.maxTextureSize,u={[kn]:Xt,[Xt]:kn,[_t]:_t},d=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:H_,fragmentShader:G_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Mt;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Xe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let p=this.type;this.render=function(E,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const w=s.getRenderTarget(),S=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Ln),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=p!==Cn&&this.type===Cn,V=p===Cn&&this.type!==Cn;for(let $=0,j=E.length;$<j;$++){const Q=E[$],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ce=G.getFrameExtents();if(i.multiply(ce),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ce.x),i.x=r.x*ce.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ce.y),i.y=r.y*ce.y,G.mapSize.y=r.y)),G.map===null||z===!0||V===!0){const Se=this.type!==Cn?{minFilter:Ht,magFilter:Ht}:{};G.map!==null&&G.map.dispose(),G.map=new dn(i.x,i.y,Se),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const me=G.getViewportCount();for(let Se=0;Se<me;Se++){const Ne=G.getViewport(Se);a.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),H.viewport(a),G.updateMatrices(Q,Se),n=G.getFrustum(),_(A,I,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Cn&&y(G,I),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,S,N)};function y(E,A){const I=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new dn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,I,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,I,f,x,null)}function v(E,A,I,w){let S=null;const N=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)S=N;else if(S=I.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const H=S.uuid,z=A.uuid;let V=c[H];V===void 0&&(V={},c[H]=V);let $=V[z];$===void 0&&($=S.clone(),V[z]=$,A.addEventListener("dispose",b)),S=$}if(S.visible=A.visible,S.wireframe=A.wireframe,w===Cn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=s.properties.get(S);H.light=I}return S}function _(E,A,I,w,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Cn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);const z=e.update(E),V=E.material;if(Array.isArray(V)){const $=z.groups;for(let j=0,Q=$.length;j<Q;j++){const G=$[j],ce=V[G.materialIndex];if(ce&&ce.visible){const me=v(E,ce,w,S);E.onBeforeShadow(s,E,A,I,z,me,G),s.renderBufferDirect(I,null,z,me,E,G),E.onAfterShadow(s,E,A,I,z,me,G)}}}else if(V.visible){const $=v(E,V,w,S);E.onBeforeShadow(s,E,A,I,z,$,null),s.renderBufferDirect(I,null,z,$,E,null),E.onAfterShadow(s,E,A,I,z,$,null)}}const H=E.children;for(let z=0,V=H.length;z<V;z++)_(H[z],A,I,w,S)}function b(E){E.target.removeEventListener("dispose",b);for(const I in c){const w=c[I],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const W_={[Ya]:ja,[$a]:Qa,[Za]:eo,[Wi]:Ja,[ja]:Ya,[Qa]:$a,[eo]:Za,[Ja]:Wi};function X_(s,e){function t(){let C=!1;const q=new st;let L=null;const k=new st(0,0,0,0);return{setMask:function(J){L!==J&&!C&&(s.colorMask(J,J,J,J),L=J)},setLocked:function(J){C=J},setClear:function(J,re,Re,Ze,Qe){Qe===!0&&(J*=Ze,re*=Ze,Re*=Ze),q.set(J,re,Re,Ze),k.equals(q)===!1&&(s.clearColor(J,re,Re,Ze),k.copy(q))},reset:function(){C=!1,L=null,k.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,L=null,k=null,J=null;return{setReversed:function(re){if(q!==re){const Re=e.get("EXT_clip_control");q?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT);const Ze=J;J=null,this.setClear(Ze)}q=re},getReversed:function(){return q},setTest:function(re){re?he(s.DEPTH_TEST):be(s.DEPTH_TEST)},setMask:function(re){L!==re&&!C&&(s.depthMask(re),L=re)},setFunc:function(re){if(q&&(re=W_[re]),k!==re){switch(re){case Ya:s.depthFunc(s.NEVER);break;case ja:s.depthFunc(s.ALWAYS);break;case $a:s.depthFunc(s.LESS);break;case Wi:s.depthFunc(s.LEQUAL);break;case Za:s.depthFunc(s.EQUAL);break;case Ja:s.depthFunc(s.GEQUAL);break;case Qa:s.depthFunc(s.GREATER);break;case eo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}k=re}},setLocked:function(re){C=re},setClear:function(re){J!==re&&(q&&(re=1-re),s.clearDepth(re),J=re)},reset:function(){C=!1,L=null,k=null,J=null,q=!1}}}function i(){let C=!1,q=null,L=null,k=null,J=null,re=null,Re=null,Ze=null,Qe=null;return{setTest:function(Ge){C||(Ge?he(s.STENCIL_TEST):be(s.STENCIL_TEST))},setMask:function(Ge){q!==Ge&&!C&&(s.stencilMask(Ge),q=Ge)},setFunc:function(Ge,Vt,Sn){(L!==Ge||k!==Vt||J!==Sn)&&(s.stencilFunc(Ge,Vt,Sn),L=Ge,k=Vt,J=Sn)},setOp:function(Ge,Vt,Sn){(re!==Ge||Re!==Vt||Ze!==Sn)&&(s.stencilOp(Ge,Vt,Sn),re=Ge,Re=Vt,Ze=Sn)},setLocked:function(Ge){C=Ge},setClear:function(Ge){Qe!==Ge&&(s.clearStencil(Ge),Qe=Ge)},reset:function(){C=!1,q=null,L=null,k=null,J=null,re=null,Re=null,Ze=null,Qe=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,b=null,E=null,A=new ge(0,0,0),I=0,w=!1,S=null,N=null,H=null,z=null,V=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,Q=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),j=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),j=Q>=2);let ce=null,me={};const Se=s.getParameter(s.SCISSOR_BOX),Ne=s.getParameter(s.VIEWPORT),ze=new st().fromArray(Se),Z=new st().fromArray(Ne);function oe(C,q,L,k){const J=new Uint8Array(4),re=s.createTexture();s.bindTexture(C,re),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Re=0;Re<L;Re++)C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,k,0,s.RGBA,s.UNSIGNED_BYTE,J):s.texImage2D(q+Re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,J);return re}const ve={};ve[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(s.DEPTH_TEST),a.setFunc(Wi),Oe(!1),ke(wl),he(s.CULL_FACE),D(Ln);function he(C){h[C]!==!0&&(s.enable(C),h[C]=!0)}function be(C){h[C]!==!1&&(s.disable(C),h[C]=!1)}function De(C,q){return u[C]!==q?(s.bindFramebuffer(C,q),u[C]=q,C===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=q),C===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=q),!0):!1}function _e(C,q){let L=f,k=!1;if(C){L=d.get(q),L===void 0&&(L=[],d.set(q,L));const J=C.textures;if(L.length!==J.length||L[0]!==s.COLOR_ATTACHMENT0){for(let re=0,Re=J.length;re<Re;re++)L[re]=s.COLOR_ATTACHMENT0+re;L.length=J.length,k=!0}}else L[0]!==s.BACK&&(L[0]=s.BACK,k=!0);k&&s.drawBuffers(L)}function lt(C){return g!==C?(s.useProgram(C),g=C,!0):!1}const it={[ui]:s.FUNC_ADD,[Lu]:s.FUNC_SUBTRACT,[Du]:s.FUNC_REVERSE_SUBTRACT};it[Nu]=s.MIN,it[ku]=s.MAX;const He={[Uu]:s.ZERO,[Bu]:s.ONE,[Fu]:s.SRC_COLOR,[Ka]:s.SRC_ALPHA,[Wu]:s.SRC_ALPHA_SATURATE,[Gu]:s.DST_COLOR,[zu]:s.DST_ALPHA,[Ou]:s.ONE_MINUS_SRC_COLOR,[qa]:s.ONE_MINUS_SRC_ALPHA,[Vu]:s.ONE_MINUS_DST_COLOR,[Hu]:s.ONE_MINUS_DST_ALPHA,[Xu]:s.CONSTANT_COLOR,[Ku]:s.ONE_MINUS_CONSTANT_COLOR,[qu]:s.CONSTANT_ALPHA,[Yu]:s.ONE_MINUS_CONSTANT_ALPHA};function D(C,q,L,k,J,re,Re,Ze,Qe,Ge){if(C===Ln){x===!0&&(be(s.BLEND),x=!1);return}if(x===!1&&(he(s.BLEND),x=!0),C!==Iu){if(C!==m||Ge!==w){if((p!==ui||_!==ui)&&(s.blendEquation(s.FUNC_ADD),p=ui,_=ui),Ge)switch(C){case zi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pt:s.blendFunc(s.ONE,s.ONE);break;case El:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Al:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pt:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case El:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Al:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}y=null,v=null,b=null,E=null,A.set(0,0,0),I=0,m=C,w=Ge}return}J=J||q,re=re||L,Re=Re||k,(q!==p||J!==_)&&(s.blendEquationSeparate(it[q],it[J]),p=q,_=J),(L!==y||k!==v||re!==b||Re!==E)&&(s.blendFuncSeparate(He[L],He[k],He[re],He[Re]),y=L,v=k,b=re,E=Re),(Ze.equals(A)===!1||Qe!==I)&&(s.blendColor(Ze.r,Ze.g,Ze.b,Qe),A.copy(Ze),I=Qe),m=C,w=!1}function pt(C,q){C.side===_t?be(s.CULL_FACE):he(s.CULL_FACE);let L=C.side===Xt;q&&(L=!L),Oe(L),C.blending===zi&&C.transparent===!1?D(Ln):D(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const k=C.stencilWrite;o.setTest(k),k&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),$e(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):be(s.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(C){S!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),S=C)}function ke(C){C!==Cu?(he(s.CULL_FACE),C!==N&&(C===wl?s.cullFace(s.BACK):C===Pu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):be(s.CULL_FACE),N=C}function we(C){C!==H&&(j&&s.lineWidth(C),H=C)}function $e(C,q,L){C?(he(s.POLYGON_OFFSET_FILL),(z!==q||V!==L)&&(s.polygonOffset(q,L),z=q,V=L)):be(s.POLYGON_OFFSET_FILL)}function ue(C){C?he(s.SCISSOR_TEST):be(s.SCISSOR_TEST)}function R(C){C===void 0&&(C=s.TEXTURE0+$-1),ce!==C&&(s.activeTexture(C),ce=C)}function M(C,q,L){L===void 0&&(ce===null?L=s.TEXTURE0+$-1:L=ce);let k=me[L];k===void 0&&(k={type:void 0,texture:void 0},me[L]=k),(k.type!==C||k.texture!==q)&&(ce!==L&&(s.activeTexture(L),ce=L),s.bindTexture(C,q||ve[C]),k.type=C,k.texture=q)}function W(){const C=me[ce];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ee(){try{s.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function B(){try{s.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function te(){try{s.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ne(){try{s.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function fe(){try{s.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Pe(){try{s.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function se(){try{s.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function de(){try{s.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Me(){try{s.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ae(C){ze.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),ze.copy(C))}function pe(C){Z.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),Z.copy(C))}function Ye(C,q){let L=c.get(q);L===void 0&&(L=new WeakMap,c.set(q,L));let k=L.get(C);k===void 0&&(k=s.getUniformBlockIndex(q,C.name),L.set(C,k))}function O(C,q){const k=c.get(q).get(C);l.get(q)!==k&&(s.uniformBlockBinding(q,k,C.__bindingPointIndex),l.set(q,k))}function ie(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ce=null,me={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,b=null,E=null,A=new ge(0,0,0),I=0,w=!1,S=null,N=null,H=null,z=null,V=null,ze.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:be,bindFramebuffer:De,drawBuffers:_e,useProgram:lt,setBlending:D,setMaterial:pt,setFlipSided:Oe,setCullFace:ke,setLineWidth:we,setPolygonOffset:$e,setScissorTest:ue,activeTexture:R,bindTexture:M,unbindTexture:W,compressedTexImage2D:ee,compressedTexImage3D:X,texImage2D:de,texImage3D:Me,updateUBOMapping:Ye,uniformBlockBinding:O,texStorage2D:Pe,texStorage3D:se,texSubImage2D:B,texSubImage3D:te,compressedTexSubImage2D:ne,compressedTexSubImage3D:fe,scissor:Ae,viewport:pe,reset:ie}}function K_(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return f?new OffscreenCanvas(R,M):Us("canvas")}function x(R,M,W){let ee=1;const X=ue(R);if((X.width>W||X.height>W)&&(ee=W/Math.max(X.width,X.height)),ee<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const B=Math.floor(ee*X.width),te=Math.floor(ee*X.height);u===void 0&&(u=g(B,te));const ne=M?g(B,te):u;return ne.width=B,ne.height=te,ne.getContext("2d").drawImage(R,0,0,B,te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+B+"x"+te+")."),ne}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(R,M,W,ee,X=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let B=M;if(M===s.RED&&(W===s.FLOAT&&(B=s.R32F),W===s.HALF_FLOAT&&(B=s.R16F),W===s.UNSIGNED_BYTE&&(B=s.R8)),M===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(B=s.R8UI),W===s.UNSIGNED_SHORT&&(B=s.R16UI),W===s.UNSIGNED_INT&&(B=s.R32UI),W===s.BYTE&&(B=s.R8I),W===s.SHORT&&(B=s.R16I),W===s.INT&&(B=s.R32I)),M===s.RG&&(W===s.FLOAT&&(B=s.RG32F),W===s.HALF_FLOAT&&(B=s.RG16F),W===s.UNSIGNED_BYTE&&(B=s.RG8)),M===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(B=s.RG8UI),W===s.UNSIGNED_SHORT&&(B=s.RG16UI),W===s.UNSIGNED_INT&&(B=s.RG32UI),W===s.BYTE&&(B=s.RG8I),W===s.SHORT&&(B=s.RG16I),W===s.INT&&(B=s.RG32I)),M===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(B=s.RGB8UI),W===s.UNSIGNED_SHORT&&(B=s.RGB16UI),W===s.UNSIGNED_INT&&(B=s.RGB32UI),W===s.BYTE&&(B=s.RGB8I),W===s.SHORT&&(B=s.RGB16I),W===s.INT&&(B=s.RGB32I)),M===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(B=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(B=s.RGBA16UI),W===s.UNSIGNED_INT&&(B=s.RGBA32UI),W===s.BYTE&&(B=s.RGBA8I),W===s.SHORT&&(B=s.RGBA16I),W===s.INT&&(B=s.RGBA32I)),M===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(B=s.RGB9_E5),M===s.RGBA){const te=X?zr:Je.getTransfer(ee);W===s.FLOAT&&(B=s.RGBA32F),W===s.HALF_FLOAT&&(B=s.RGBA16F),W===s.UNSIGNED_BYTE&&(B=te===ct?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(B=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(B=s.RGB5_A1)}return(B===s.R16F||B===s.R32F||B===s.RG16F||B===s.RG32F||B===s.RGBA16F||B===s.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function _(R,M){let W;return R?M===null||M===fi||M===qi?W=s.DEPTH24_STENCIL8:M===un?W=s.DEPTH32F_STENCIL8:M===Ds&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===fi||M===qi?W=s.DEPTH_COMPONENT24:M===un?W=s.DEPTH_COMPONENT32F:M===Ds&&(W=s.DEPTH_COMPONENT16),W}function b(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ht&&R.minFilter!==Dt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function E(R){const M=R.target;M.removeEventListener("dispose",E),I(M),M.isVideoTexture&&h.delete(M)}function A(R){const M=R.target;M.removeEventListener("dispose",A),S(M)}function I(R){const M=n.get(R);if(M.__webglInit===void 0)return;const W=R.source,ee=d.get(W);if(ee){const X=ee[M.__cacheKey];X.usedTimes--,X.usedTimes===0&&w(R),Object.keys(ee).length===0&&d.delete(W)}n.remove(R)}function w(R){const M=n.get(R);s.deleteTexture(M.__webglTexture);const W=R.source,ee=d.get(W);delete ee[M.__cacheKey],a.memory.textures--}function S(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let X=0;X<M.__webglFramebuffer[ee].length;X++)s.deleteFramebuffer(M.__webglFramebuffer[ee][X]);else s.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)s.deleteFramebuffer(M.__webglFramebuffer[ee]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const W=R.textures;for(let ee=0,X=W.length;ee<X;ee++){const B=n.get(W[ee]);B.__webglTexture&&(s.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(W[ee])}n.remove(R)}let N=0;function H(){N=0}function z(){const R=N;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),N+=1,R}function V(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function $(R,M){const W=n.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){const ee=R.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,R,M);return}}t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+M)}function j(R,M){const W=n.get(R);if(R.version>0&&W.__version!==R.version){Z(W,R,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+M)}function Q(R,M){const W=n.get(R);if(R.version>0&&W.__version!==R.version){Z(W,R,M);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+M)}function G(R,M){const W=n.get(R);if(R.version>0&&W.__version!==R.version){oe(W,R,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+M)}const ce={[tn]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[Or]:s.MIRRORED_REPEAT},me={[Ht]:s.NEAREST,[Mh]:s.NEAREST_MIPMAP_NEAREST,[Ts]:s.NEAREST_MIPMAP_LINEAR,[Dt]:s.LINEAR,[Lr]:s.LINEAR_MIPMAP_NEAREST,[nn]:s.LINEAR_MIPMAP_LINEAR},Se={[nd]:s.NEVER,[ld]:s.ALWAYS,[id]:s.LESS,[Nh]:s.LEQUAL,[sd]:s.EQUAL,[od]:s.GEQUAL,[rd]:s.GREATER,[ad]:s.NOTEQUAL};function Ne(R,M){if(M.type===un&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Dt||M.magFilter===Lr||M.magFilter===Ts||M.magFilter===nn||M.minFilter===Dt||M.minFilter===Lr||M.minFilter===Ts||M.minFilter===nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ce[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ce[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ce[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,me[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,me[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ht||M.minFilter!==Ts&&M.minFilter!==nn||M.type===un&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ze(R,M){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",E));const ee=M.source;let X=d.get(ee);X===void 0&&(X={},d.set(ee,X));const B=V(M);if(B!==R.__cacheKey){X[B]===void 0&&(X[B]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),X[B].usedTimes++;const te=X[R.__cacheKey];te!==void 0&&(X[R.__cacheKey].usedTimes--,te.usedTimes===0&&w(M)),R.__cacheKey=B,R.__webglTexture=X[B].texture}return W}function Z(R,M,W){let ee=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=s.TEXTURE_3D);const X=ze(R,M),B=M.source;t.bindTexture(ee,R.__webglTexture,s.TEXTURE0+W);const te=n.get(B);if(B.version!==te.__version||X===!0){t.activeTexture(s.TEXTURE0+W);const ne=Je.getPrimaries(Je.workingColorSpace),fe=M.colorSpace===jn?null:Je.getPrimaries(M.colorSpace),Pe=M.colorSpace===jn||ne===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let se=x(M.image,!1,i.maxTextureSize);se=$e(M,se);const de=r.convert(M.format,M.colorSpace),Me=r.convert(M.type);let Ae=v(M.internalFormat,de,Me,M.colorSpace,M.isVideoTexture);Ne(ee,M);let pe;const Ye=M.mipmaps,O=M.isVideoTexture!==!0,ie=te.__version===void 0||X===!0,C=B.dataReady,q=b(M,se);if(M.isDepthTexture)Ae=_(M.format===Yi,M.type),ie&&(O?t.texStorage2D(s.TEXTURE_2D,1,Ae,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,Ae,se.width,se.height,0,de,Me,null));else if(M.isDataTexture)if(Ye.length>0){O&&ie&&t.texStorage2D(s.TEXTURE_2D,q,Ae,Ye[0].width,Ye[0].height);for(let L=0,k=Ye.length;L<k;L++)pe=Ye[L],O?C&&t.texSubImage2D(s.TEXTURE_2D,L,0,0,pe.width,pe.height,de,Me,pe.data):t.texImage2D(s.TEXTURE_2D,L,Ae,pe.width,pe.height,0,de,Me,pe.data);M.generateMipmaps=!1}else O?(ie&&t.texStorage2D(s.TEXTURE_2D,q,Ae,se.width,se.height),C&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se.width,se.height,de,Me,se.data)):t.texImage2D(s.TEXTURE_2D,0,Ae,se.width,se.height,0,de,Me,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,q,Ae,Ye[0].width,Ye[0].height,se.depth);for(let L=0,k=Ye.length;L<k;L++)if(pe=Ye[L],M.format!==sn)if(de!==null)if(O){if(C)if(M.layerUpdates.size>0){const J=Ec(pe.width,pe.height,M.format,M.type);for(const re of M.layerUpdates){const Re=pe.data.subarray(re*J/pe.data.BYTES_PER_ELEMENT,(re+1)*J/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,L,0,0,re,pe.width,pe.height,1,de,Re)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,L,0,0,0,pe.width,pe.height,se.depth,de,pe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,L,Ae,pe.width,pe.height,se.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?C&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,L,0,0,0,pe.width,pe.height,se.depth,de,Me,pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,L,Ae,pe.width,pe.height,se.depth,0,de,Me,pe.data)}else{O&&ie&&t.texStorage2D(s.TEXTURE_2D,q,Ae,Ye[0].width,Ye[0].height);for(let L=0,k=Ye.length;L<k;L++)pe=Ye[L],M.format!==sn?de!==null?O?C&&t.compressedTexSubImage2D(s.TEXTURE_2D,L,0,0,pe.width,pe.height,de,pe.data):t.compressedTexImage2D(s.TEXTURE_2D,L,Ae,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?C&&t.texSubImage2D(s.TEXTURE_2D,L,0,0,pe.width,pe.height,de,Me,pe.data):t.texImage2D(s.TEXTURE_2D,L,Ae,pe.width,pe.height,0,de,Me,pe.data)}else if(M.isDataArrayTexture)if(O){if(ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,q,Ae,se.width,se.height,se.depth),C)if(M.layerUpdates.size>0){const L=Ec(se.width,se.height,M.format,M.type);for(const k of M.layerUpdates){const J=se.data.subarray(k*L/se.data.BYTES_PER_ELEMENT,(k+1)*L/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,k,se.width,se.height,1,de,Me,J)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,de,Me,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ae,se.width,se.height,se.depth,0,de,Me,se.data);else if(M.isData3DTexture)O?(ie&&t.texStorage3D(s.TEXTURE_3D,q,Ae,se.width,se.height,se.depth),C&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,de,Me,se.data)):t.texImage3D(s.TEXTURE_3D,0,Ae,se.width,se.height,se.depth,0,de,Me,se.data);else if(M.isFramebufferTexture){if(ie)if(O)t.texStorage2D(s.TEXTURE_2D,q,Ae,se.width,se.height);else{let L=se.width,k=se.height;for(let J=0;J<q;J++)t.texImage2D(s.TEXTURE_2D,J,Ae,L,k,0,de,Me,null),L>>=1,k>>=1}}else if(Ye.length>0){if(O&&ie){const L=ue(Ye[0]);t.texStorage2D(s.TEXTURE_2D,q,Ae,L.width,L.height)}for(let L=0,k=Ye.length;L<k;L++)pe=Ye[L],O?C&&t.texSubImage2D(s.TEXTURE_2D,L,0,0,de,Me,pe):t.texImage2D(s.TEXTURE_2D,L,Ae,de,Me,pe);M.generateMipmaps=!1}else if(O){if(ie){const L=ue(se);t.texStorage2D(s.TEXTURE_2D,q,Ae,L.width,L.height)}C&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,de,Me,se)}else t.texImage2D(s.TEXTURE_2D,0,Ae,de,Me,se);m(M)&&p(ee),te.__version=B.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function oe(R,M,W){if(M.image.length!==6)return;const ee=ze(R,M),X=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);const B=n.get(X);if(X.version!==B.__version||ee===!0){t.activeTexture(s.TEXTURE0+W);const te=Je.getPrimaries(Je.workingColorSpace),ne=M.colorSpace===jn?null:Je.getPrimaries(M.colorSpace),fe=M.colorSpace===jn||te===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Pe=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,de=[];for(let k=0;k<6;k++)!Pe&&!se?de[k]=x(M.image[k],!0,i.maxCubemapSize):de[k]=se?M.image[k].image:M.image[k],de[k]=$e(M,de[k]);const Me=de[0],Ae=r.convert(M.format,M.colorSpace),pe=r.convert(M.type),Ye=v(M.internalFormat,Ae,pe,M.colorSpace),O=M.isVideoTexture!==!0,ie=B.__version===void 0||ee===!0,C=X.dataReady;let q=b(M,Me);Ne(s.TEXTURE_CUBE_MAP,M);let L;if(Pe){O&&ie&&t.texStorage2D(s.TEXTURE_CUBE_MAP,q,Ye,Me.width,Me.height);for(let k=0;k<6;k++){L=de[k].mipmaps;for(let J=0;J<L.length;J++){const re=L[J];M.format!==sn?Ae!==null?O?C&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,J,0,0,re.width,re.height,Ae,re.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,J,Ye,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?C&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,J,0,0,re.width,re.height,Ae,pe,re.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,J,Ye,re.width,re.height,0,Ae,pe,re.data)}}}else{if(L=M.mipmaps,O&&ie){L.length>0&&q++;const k=ue(de[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,q,Ye,k.width,k.height)}for(let k=0;k<6;k++)if(se){O?C&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,de[k].width,de[k].height,Ae,pe,de[k].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Ye,de[k].width,de[k].height,0,Ae,pe,de[k].data);for(let J=0;J<L.length;J++){const Re=L[J].image[k].image;O?C&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,J+1,0,0,Re.width,Re.height,Ae,pe,Re.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,J+1,Ye,Re.width,Re.height,0,Ae,pe,Re.data)}}else{O?C&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Ae,pe,de[k]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Ye,Ae,pe,de[k]);for(let J=0;J<L.length;J++){const re=L[J];O?C&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,J+1,0,0,Ae,pe,re.image[k]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,J+1,Ye,Ae,pe,re.image[k])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),B.__version=X.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ve(R,M,W,ee,X,B){const te=r.convert(W.format,W.colorSpace),ne=r.convert(W.type),fe=v(W.internalFormat,te,ne,W.colorSpace),Pe=n.get(M),se=n.get(W);if(se.__renderTarget=M,!Pe.__hasExternalTextures){const de=Math.max(1,M.width>>B),Me=Math.max(1,M.height>>B);X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?t.texImage3D(X,B,fe,de,Me,M.depth,0,te,ne,null):t.texImage2D(X,B,fe,de,Me,0,te,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ke(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,X,se.__webglTexture,0,Oe(M)):(X===s.TEXTURE_2D||X>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,X,se.__webglTexture,B),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(R,M,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){const ee=M.depthTexture,X=ee&&ee.isDepthTexture?ee.type:null,B=_(M.stencilBuffer,X),te=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=Oe(M);ke(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,B,M.width,M.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,B,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,B,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,R)}else{const ee=M.textures;for(let X=0;X<ee.length;X++){const B=ee[X],te=r.convert(B.format,B.colorSpace),ne=r.convert(B.type),fe=v(B.internalFormat,te,ne,B.colorSpace),Pe=Oe(M);W&&ke(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,fe,M.width,M.height):ke(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,fe,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,fe,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(M.depthTexture);ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);const X=ee.__webglTexture,B=Oe(M);if(M.depthTexture.format===Hi)ke(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,X,0,B):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,X,0);else if(M.depthTexture.format===Yi)ke(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,X,0,B):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function De(R){const M=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const ee=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){const X=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",X)};ee.addEventListener("dispose",X),M.__depthDisposeCallback=X}M.__boundDepthTexture=ee}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");be(M.__webglFramebuffer,R)}else if(W){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=s.createRenderbuffer(),he(M.__webglDepthbuffer[ee],R,!1);else{const X=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=M.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,B),s.framebufferRenderbuffer(s.FRAMEBUFFER,X,s.RENDERBUFFER,B)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),he(M.__webglDepthbuffer,R,!1);else{const ee=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,X)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(R,M,W){const ee=n.get(R);M!==void 0&&ve(ee.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&De(R)}function lt(R){const M=R.texture,W=n.get(R),ee=n.get(M);R.addEventListener("dispose",A);const X=R.textures,B=R.isWebGLCubeRenderTarget===!0,te=X.length>1;if(te||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=M.version,a.memory.textures++),B){W.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[ne]=[];for(let fe=0;fe<M.mipmaps.length;fe++)W.__webglFramebuffer[ne][fe]=s.createFramebuffer()}else W.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let ne=0;ne<M.mipmaps.length;ne++)W.__webglFramebuffer[ne]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(te)for(let ne=0,fe=X.length;ne<fe;ne++){const Pe=n.get(X[ne]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ke(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ne=0;ne<X.length;ne++){const fe=X[ne];W.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[ne]);const Pe=r.convert(fe.format,fe.colorSpace),se=r.convert(fe.type),de=v(fe.internalFormat,Pe,se,fe.colorSpace,R.isXRRenderTarget===!0),Me=Oe(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,de,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,W.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),he(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(B){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),Ne(s.TEXTURE_CUBE_MAP,M);for(let ne=0;ne<6;ne++)if(M.mipmaps&&M.mipmaps.length>0)for(let fe=0;fe<M.mipmaps.length;fe++)ve(W.__webglFramebuffer[ne][fe],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe);else ve(W.__webglFramebuffer[ne],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){for(let ne=0,fe=X.length;ne<fe;ne++){const Pe=X[ne],se=n.get(Pe);t.bindTexture(s.TEXTURE_2D,se.__webglTexture),Ne(s.TEXTURE_2D,Pe),ve(W.__webglFramebuffer,R,Pe,s.COLOR_ATTACHMENT0+ne,s.TEXTURE_2D,0),m(Pe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,ee.__webglTexture),Ne(ne,M),M.mipmaps&&M.mipmaps.length>0)for(let fe=0;fe<M.mipmaps.length;fe++)ve(W.__webglFramebuffer[fe],R,M,s.COLOR_ATTACHMENT0,ne,fe);else ve(W.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,ne,0);m(M)&&p(ne),t.unbindTexture()}R.depthBuffer&&De(R)}function it(R){const M=R.textures;for(let W=0,ee=M.length;W<ee;W++){const X=M[W];if(m(X)){const B=y(R),te=n.get(X).__webglTexture;t.bindTexture(B,te),p(B),t.unbindTexture()}}}const He=[],D=[];function pt(R){if(R.samples>0){if(ke(R)===!1){const M=R.textures,W=R.width,ee=R.height;let X=s.COLOR_BUFFER_BIT;const B=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=n.get(R),ne=M.length>1;if(ne)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(X|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(X|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,te.__webglColorRenderbuffer[fe]);const Pe=n.get(M[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pe,0)}s.blitFramebuffer(0,0,W,ee,0,0,W,ee,X,s.NEAREST),l===!0&&(He.length=0,D.length=0,He.push(s.COLOR_ATTACHMENT0+fe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(He.push(B),D.push(B),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,te.__webglColorRenderbuffer[fe]);const Pe=n.get(M[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,Pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Oe(R){return Math.min(i.maxSamples,R.samples)}function ke(R){const M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function we(R){const M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function $e(R,M){const W=R.colorSpace,ee=R.format,X=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Gt&&W!==jn&&(Je.getTransfer(W)===ct?(ee!==sn||X!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=$,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=_e,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ke}function q_(s,e){function t(n,i=jn){let r;const a=Je.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===Yo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Sh)return s.BYTE;if(n===bh)return s.SHORT;if(n===Ds)return s.UNSIGNED_SHORT;if(n===qo)return s.INT;if(n===fi)return s.UNSIGNED_INT;if(n===un)return s.FLOAT;if(n===Dn)return s.HALF_FLOAT;if(n===wh)return s.ALPHA;if(n===Eh)return s.RGB;if(n===sn)return s.RGBA;if(n===Ah)return s.LUMINANCE;if(n===Rh)return s.LUMINANCE_ALPHA;if(n===Hi)return s.DEPTH_COMPONENT;if(n===Yi)return s.DEPTH_STENCIL;if(n===$o)return s.RED;if(n===Zo)return s.RED_INTEGER;if(n===Ch)return s.RG;if(n===Jo)return s.RG_INTEGER;if(n===Qo)return s.RGBA_INTEGER;if(n===Dr||n===Nr||n===kr||n===Ur)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===lo||n===co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===lo)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===yo||n===vo||n===Mo||n===So||n===bo||n===To)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===po)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===go)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Br||n===wo||n===Eo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Br)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===Ao||n===Ro||n===Co)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`;class $_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Tt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ot({vertexShader:Y_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z_ extends ns{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new $_,m=t.getContextAttributes();let p=null,y=null;const v=[],_=[],b=new le;let E=null;const A=new Ft;A.viewport=new st;const I=new Ft;I.viewport=new st;const w=[A,I],S=new op;let N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=v[Z];return oe===void 0&&(oe=new ya,v[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=v[Z];return oe===void 0&&(oe=new ya,v[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=v[Z];return oe===void 0&&(oe=new ya,v[Z]=oe),oe.getHandSpace()};function z(Z){const oe=_.indexOf(Z.inputSource);if(oe===-1)return;const ve=v[oe];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,c||a),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",$);for(let Z=0;Z<v.length;Z++){const oe=_[Z];oe!==null&&(_[Z]=null,v[Z].disconnect(oe))}N=null,H=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,he=null,be=null;m.depth&&(be=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=m.stencil?Yi:Hi,he=m.stencil?qi:fi);const De={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(De),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new dn(d.textureWidth,d.textureHeight,{format:sn,type:Un,depthTexture:new $h(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new dn(f.framebufferWidth,f.framebufferHeight,{format:sn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ze.setContext(i),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(Z){for(let oe=0;oe<Z.removed.length;oe++){const ve=Z.removed[oe],he=_.indexOf(ve);he>=0&&(_[he]=null,v[he].disconnect(ve))}for(let oe=0;oe<Z.added.length;oe++){const ve=Z.added[oe];let he=_.indexOf(ve);if(he===-1){for(let De=0;De<v.length;De++)if(De>=_.length){_.push(ve),he=De;break}else if(_[De]===null){_[De]=ve,he=De;break}if(he===-1)break}const be=v[he];be&&be.connect(ve)}}const j=new P,Q=new P;function G(Z,oe,ve){j.setFromMatrixPosition(oe.matrixWorld),Q.setFromMatrixPosition(ve.matrixWorld);const he=j.distanceTo(Q),be=oe.projectionMatrix.elements,De=ve.projectionMatrix.elements,_e=be[14]/(be[10]-1),lt=be[14]/(be[10]+1),it=(be[9]+1)/be[5],He=(be[9]-1)/be[5],D=(be[8]-1)/be[0],pt=(De[8]+1)/De[0],Oe=_e*D,ke=_e*pt,we=he/(-D+pt),$e=we*-D;if(oe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX($e),Z.translateZ(we),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),be[10]===-1)Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const ue=_e+we,R=lt+we,M=Oe-$e,W=ke+(he-$e),ee=it*lt/R*ue,X=He*lt/R*ue;Z.projectionMatrix.makePerspective(M,W,ee,X,ue,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ce(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let oe=Z.near,ve=Z.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(ve=x.depthFar)),S.near=I.near=A.near=oe,S.far=I.far=A.far=ve,(N!==S.near||H!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),N=S.near,H=S.far),A.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,S.layers.mask=A.layers.mask|I.layers.mask;const he=Z.parent,be=S.cameras;ce(S,he);for(let De=0;De<be.length;De++)ce(be[De],he);be.length===2?G(S,A,I):S.projectionMatrix.copy(A.projectionMatrix),me(Z,S,he)};function me(Z,oe,ve){ve===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ji*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let Se=null;function Ne(Z,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let he=!1;ve.length!==S.cameras.length&&(S.cameras.length=0,he=!0);for(let _e=0;_e<ve.length;_e++){const lt=ve[_e];let it=null;if(f!==null)it=f.getViewport(lt);else{const D=u.getViewSubImage(d,lt);it=D.viewport,_e===0&&(e.setRenderTargetTextures(y,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(y))}let He=w[_e];He===void 0&&(He=new Ft,He.layers.enable(_e),He.viewport=new st,w[_e]=He),He.matrix.fromArray(lt.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(lt.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(it.x,it.y,it.width,it.height),_e===0&&(S.matrix.copy(He.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),he===!0&&S.cameras.push(He)}const be=i.enabledFeatures;if(be&&be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const _e=u.getDepthInformation(ve[0]);_e&&_e.isValid&&_e.texture&&x.init(e,_e,i.renderState)}}for(let ve=0;ve<v.length;ve++){const he=_[ve],be=v[ve];he!==null&&be!==void 0&&be.update(he,oe,c||a)}Se&&Se(Z,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}const ze=new hu;ze.setAnimationLoop(Ne),this.setAnimationLoop=function(Z){Se=Z},this.dispose=function(){}}}const oi=new _n,J_=new Fe;function Q_(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,oi.copy(_),oi.x*=-1,oi.y*=-1,oi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(oi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ex(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){const _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));const b=v.program;n.updateUBOMapping(y,b);const E=e.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){const v=u();y.__bindingPointIndex=v;const _=s.createBuffer(),b=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const v=i[y.id],_=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,A=_.length;E<A;E++){const I=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,S=I.length;w<S;w++){const N=I[w];if(f(N,E,w,b)===!0){const H=N.__offset,z=Array.isArray(N.value)?N.value:[N.value];let V=0;for(let $=0;$<z.length;$++){const j=z[$],Q=x(j);typeof j=="number"||typeof j=="boolean"?(N.__data[0]=j,s.bufferSubData(s.UNIFORM_BUFFER,H+V,N.__data)):j.isMatrix3?(N.__data[0]=j.elements[0],N.__data[1]=j.elements[1],N.__data[2]=j.elements[2],N.__data[3]=0,N.__data[4]=j.elements[3],N.__data[5]=j.elements[4],N.__data[6]=j.elements[5],N.__data[7]=0,N.__data[8]=j.elements[6],N.__data[9]=j.elements[7],N.__data[10]=j.elements[8],N.__data[11]=0):(j.toArray(N.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,_,b){const E=y.value,A=v+"_"+_;if(b[A]===void 0)return typeof E=="number"||typeof E=="boolean"?b[A]=E:b[A]=E.clone(),!0;{const I=b[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return b[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(y){const v=y.uniforms;let _=0;const b=16;for(let A=0,I=v.length;A<I;A++){const w=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,N=w.length;S<N;S++){const H=w[S],z=Array.isArray(H.value)?H.value:[H.value];for(let V=0,$=z.length;V<$;V++){const j=z[V],Q=x(j),G=_%b,ce=G%Q.boundary,me=G+ce;_+=ce,me!==0&&b-me<Q.storage&&(_+=b-me),H.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=Q.storage}}}const E=_%b;return E>0&&(_+=b-E),y.__size=_,y.__cache={},this}function x(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class tx{constructor(e={}){const{canvas:t=wd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this.toneMapping=Jn,this.toneMappingExposure=1;const _=this;let b=!1,E=0,A=0,I=null,w=-1,S=null;const N=new st,H=new st;let z=null;const V=new ge(0);let $=0,j=t.width,Q=t.height,G=1,ce=null,me=null;const Se=new st(0,0,j,Q),Ne=new st(0,0,j,Q);let ze=!1;const Z=new rl;let oe=!1,ve=!1;this.transmissionResolutionScale=1;const he=new Fe,be=new Fe,De=new P,_e=new st,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function He(){return I===null?G:1}let D=n;function pt(T,U){return t.getContext(T,U)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xo}`),t.addEventListener("webglcontextlost",k,!1),t.addEventListener("webglcontextrestored",J,!1),t.addEventListener("webglcontextcreationerror",re,!1),D===null){const U="webgl2";if(D=pt(U,T),D===null)throw pt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Oe,ke,we,$e,ue,R,M,W,ee,X,B,te,ne,fe,Pe,se,de,Me,Ae,pe,Ye,O,ie,C;function q(){Oe=new u0(D),Oe.init(),O=new q_(D,Oe),ke=new s0(D,Oe,e,O),we=new X_(D,Oe),ke.reverseDepthBuffer&&d&&we.buffers.depth.setReversed(!0),$e=new p0(D),ue=new L_,R=new K_(D,Oe,we,ue,ke,O,$e),M=new a0(_),W=new h0(_),ee=new vp(D),ie=new n0(D,ee),X=new d0(D,ee,$e,ie),B=new g0(D,X,ee,$e),Ae=new m0(D,ke,R),se=new r0(ue),te=new I_(_,M,W,Oe,ke,ie,se),ne=new Q_(_,ue),fe=new N_,Pe=new z_(Oe),Me=new t0(_,M,W,we,B,f,l),de=new V_(_,B,ke),C=new ex(D,$e,ke,we),pe=new i0(D,Oe,$e),Ye=new f0(D,Oe,$e),$e.programs=te.programs,_.capabilities=ke,_.extensions=Oe,_.properties=ue,_.renderLists=fe,_.shadowMap=de,_.state=we,_.info=$e}q();const L=new Z_(_,D);this.xr=L,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(j,Q,!1))},this.getSize=function(T){return T.set(j,Q)},this.setSize=function(T,U,K=!0){if(L.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=T,Q=U,t.width=Math.floor(T*G),t.height=Math.floor(U*G),K===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(j*G,Q*G).floor()},this.setDrawingBufferSize=function(T,U,K){j=T,Q=U,G=K,t.width=Math.floor(T*K),t.height=Math.floor(U*K),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(Se)},this.setViewport=function(T,U,K,Y){T.isVector4?Se.set(T.x,T.y,T.z,T.w):Se.set(T,U,K,Y),we.viewport(N.copy(Se).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Ne)},this.setScissor=function(T,U,K,Y){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,U,K,Y),we.scissor(H.copy(Ne).multiplyScalar(G).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(T){we.setScissorTest(ze=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){me=T},this.getClearColor=function(T){return T.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,K=!0){let Y=0;if(T){let F=!1;if(I!==null){const ae=I.texture.format;F=ae===Qo||ae===Jo||ae===Zo}if(F){const ae=I.texture.type,ye=ae===Un||ae===fi||ae===Ds||ae===qi||ae===Yo||ae===jo,Te=Me.getClearColor(),Ee=Me.getClearAlpha(),Ue=Te.r,Be=Te.g,Ie=Te.b;ye?(g[0]=Ue,g[1]=Be,g[2]=Ie,g[3]=Ee,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Ue,x[1]=Be,x[2]=Ie,x[3]=Ee,D.clearBufferiv(D.COLOR,0,x))}else Y|=D.COLOR_BUFFER_BIT}U&&(Y|=D.DEPTH_BUFFER_BIT),K&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",k,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Me.dispose(),fe.dispose(),Pe.dispose(),ue.dispose(),M.dispose(),W.dispose(),B.dispose(),ie.dispose(),C.dispose(),te.dispose(),L.dispose(),L.removeEventListener("sessionstart",xl),L.removeEventListener("sessionend",yl),ei.stop()};function k(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function J(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const T=$e.autoReset,U=de.enabled,K=de.autoUpdate,Y=de.needsUpdate,F=de.type;q(),$e.autoReset=T,de.enabled=U,de.autoUpdate=K,de.needsUpdate=Y,de.type=F}function re(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Re(T){const U=T.target;U.removeEventListener("dispose",Re),Ze(U)}function Ze(T){Qe(T),ue.remove(T)}function Qe(T){const U=ue.get(T).programs;U!==void 0&&(U.forEach(function(K){te.releaseProgram(K)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,K,Y,F,ae){U===null&&(U=lt);const ye=F.isMesh&&F.matrixWorld.determinant()<0,Te=bu(T,U,K,Y,F);we.setMaterial(Y,ye);let Ee=K.index,Ue=1;if(Y.wireframe===!0){if(Ee=X.getWireframeAttribute(K),Ee===void 0)return;Ue=2}const Be=K.drawRange,Ie=K.attributes.position;let et=Be.start*Ue,rt=(Be.start+Be.count)*Ue;ae!==null&&(et=Math.max(et,ae.start*Ue),rt=Math.min(rt,(ae.start+ae.count)*Ue)),Ee!==null?(et=Math.max(et,0),rt=Math.min(rt,Ee.count)):Ie!=null&&(et=Math.max(et,0),rt=Math.min(rt,Ie.count));const St=rt-et;if(St<0||St===1/0)return;ie.setup(F,Y,Te,K,Ee);let yt,tt=pe;if(Ee!==null&&(yt=ee.get(Ee),tt=Ye,tt.setIndex(yt)),F.isMesh)Y.wireframe===!0?(we.setLineWidth(Y.wireframeLinewidth*He()),tt.setMode(D.LINES)):tt.setMode(D.TRIANGLES);else if(F.isLine){let Le=Y.linewidth;Le===void 0&&(Le=1),we.setLineWidth(Le*He()),F.isLineSegments?tt.setMode(D.LINES):F.isLineLoop?tt.setMode(D.LINE_LOOP):tt.setMode(D.LINE_STRIP)}else F.isPoints?tt.setMode(D.POINTS):F.isSprite&&tt.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ci("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))tt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Le=F._multiDrawStarts,Ct=F._multiDrawCounts,at=F._multiDrawCount,an=Ee?ee.get(Ee).bytesPerElement:1,gi=ue.get(Y).currentProgram.getUniforms();for(let Kt=0;Kt<at;Kt++)gi.setValue(D,"_gl_DrawID",Kt),tt.render(Le[Kt]/an,Ct[Kt])}else if(F.isInstancedMesh)tt.renderInstances(et,St,F.count);else if(K.isInstancedBufferGeometry){const Le=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ct=Math.min(K.instanceCount,Le);tt.renderInstances(et,St,Ct)}else tt.render(et,St)};function Ge(T,U,K){T.transparent===!0&&T.side===_t&&T.forceSinglePass===!1?(T.side=Xt,T.needsUpdate=!0,qs(T,U,K),T.side=kn,T.needsUpdate=!0,qs(T,U,K),T.side=_t):qs(T,U,K)}this.compile=function(T,U,K=null){K===null&&(K=T),p=Pe.get(K),p.init(U),v.push(p),K.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),T!==K&&T.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const Y=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ae=F.material;if(ae)if(Array.isArray(ae))for(let ye=0;ye<ae.length;ye++){const Te=ae[ye];Ge(Te,K,F),Y.add(Te)}else Ge(ae,K,F),Y.add(ae)}),p=v.pop(),Y},this.compileAsync=function(T,U,K=null){const Y=this.compile(T,U,K);return new Promise(F=>{function ae(){if(Y.forEach(function(ye){ue.get(ye).currentProgram.isReady()&&Y.delete(ye)}),Y.size===0){F(T);return}setTimeout(ae,10)}Oe.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Vt=null;function Sn(T){Vt&&Vt(T)}function xl(){ei.stop()}function yl(){ei.start()}const ei=new hu;ei.setAnimationLoop(Sn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(T){Vt=T,L.setAnimationLoop(T),T===null?ei.stop():ei.start()},L.addEventListener("sessionstart",xl),L.addEventListener("sessionend",yl),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),L.enabled===!0&&L.isPresenting===!0&&(L.cameraAutoUpdate===!0&&L.updateCamera(U),U=L.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,U,I),p=Pe.get(T,v.length),p.init(U),v.push(p),be.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(be),ve=this.localClippingEnabled,oe=se.init(this.clippingPlanes,ve),m=fe.get(T,y.length),m.init(),y.push(m),L.enabled===!0&&L.isPresenting===!0){const ae=_.xr.getDepthSensingMesh();ae!==null&&Zr(ae,U,-1/0,_.sortObjects)}Zr(T,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ce,me),it=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1,it&&Me.addToRenderList(m,T),this.info.render.frame++,oe===!0&&se.beginShadows();const K=p.state.shadowsArray;de.render(K,T,U),oe===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,F=m.transmissive;if(p.setupLights(),U.isArrayCamera){const ae=U.cameras;if(F.length>0)for(let ye=0,Te=ae.length;ye<Te;ye++){const Ee=ae[ye];Ml(Y,F,T,Ee)}it&&Me.render(T);for(let ye=0,Te=ae.length;ye<Te;ye++){const Ee=ae[ye];vl(m,T,Ee,Ee.viewport)}}else F.length>0&&Ml(Y,F,T,U),it&&Me.render(T),vl(m,T,U);I!==null&&A===0&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(_,T,U),ie.resetDefaultState(),w=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],oe===!0&&se.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Zr(T,U,K,Y){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){Y&&_e.setFromMatrixPosition(T.matrixWorld).applyMatrix4(be);const ye=B.update(T),Te=T.material;Te.visible&&m.push(T,ye,Te,K,_e.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){const ye=B.update(T),Te=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_e.copy(T.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),_e.copy(ye.boundingSphere.center)),_e.applyMatrix4(T.matrixWorld).applyMatrix4(be)),Array.isArray(Te)){const Ee=ye.groups;for(let Ue=0,Be=Ee.length;Ue<Be;Ue++){const Ie=Ee[Ue],et=Te[Ie.materialIndex];et&&et.visible&&m.push(T,ye,et,K,_e.z,Ie)}}else Te.visible&&m.push(T,ye,Te,K,_e.z,null)}}const ae=T.children;for(let ye=0,Te=ae.length;ye<Te;ye++)Zr(ae[ye],U,K,Y)}function vl(T,U,K,Y){const F=T.opaque,ae=T.transmissive,ye=T.transparent;p.setupLightsView(K),oe===!0&&se.setGlobalState(_.clippingPlanes,K),Y&&we.viewport(N.copy(Y)),F.length>0&&Ks(F,U,K),ae.length>0&&Ks(ae,U,K),ye.length>0&&Ks(ye,U,K),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Ml(T,U,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new dn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Dn:Un,minFilter:nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const ae=p.state.transmissionRenderTarget[Y.id],ye=Y.viewport||N;ae.setSize(ye.z*_.transmissionResolutionScale,ye.w*_.transmissionResolutionScale);const Te=_.getRenderTarget();_.setRenderTarget(ae),_.getClearColor(V),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),it&&Me.render(K);const Ee=_.toneMapping;_.toneMapping=Jn;const Ue=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),oe===!0&&se.setGlobalState(_.clippingPlanes,Y),Ks(T,K,Y),R.updateMultisampleRenderTarget(ae),R.updateRenderTargetMipmap(ae),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Ie=0,et=U.length;Ie<et;Ie++){const rt=U[Ie],St=rt.object,yt=rt.geometry,tt=rt.material,Le=rt.group;if(tt.side===_t&&St.layers.test(Y.layers)){const Ct=tt.side;tt.side=Xt,tt.needsUpdate=!0,Sl(St,K,Y,yt,tt,Le),tt.side=Ct,tt.needsUpdate=!0,Be=!0}}Be===!0&&(R.updateMultisampleRenderTarget(ae),R.updateRenderTargetMipmap(ae))}_.setRenderTarget(Te),_.setClearColor(V,$),Ue!==void 0&&(Y.viewport=Ue),_.toneMapping=Ee}function Ks(T,U,K){const Y=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ae=T.length;F<ae;F++){const ye=T[F],Te=ye.object,Ee=ye.geometry,Ue=Y===null?ye.material:Y,Be=ye.group;Te.layers.test(K.layers)&&Sl(Te,U,K,Ee,Ue,Be)}}function Sl(T,U,K,Y,F,ae){T.onBeforeRender(_,U,K,Y,F,ae),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(_,U,K,Y,T,ae),F.transparent===!0&&F.side===_t&&F.forceSinglePass===!1?(F.side=Xt,F.needsUpdate=!0,_.renderBufferDirect(K,U,Y,F,T,ae),F.side=kn,F.needsUpdate=!0,_.renderBufferDirect(K,U,Y,F,T,ae),F.side=_t):_.renderBufferDirect(K,U,Y,F,T,ae),T.onAfterRender(_,U,K,Y,F,ae)}function qs(T,U,K){U.isScene!==!0&&(U=lt);const Y=ue.get(T),F=p.state.lights,ae=p.state.shadowsArray,ye=F.state.version,Te=te.getParameters(T,F.state,ae,U,K),Ee=te.getProgramCacheKey(Te);let Ue=Y.programs;Y.environment=T.isMeshStandardMaterial?U.environment:null,Y.fog=U.fog,Y.envMap=(T.isMeshStandardMaterial?W:M).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ue===void 0&&(T.addEventListener("dispose",Re),Ue=new Map,Y.programs=Ue);let Be=Ue.get(Ee);if(Be!==void 0){if(Y.currentProgram===Be&&Y.lightsStateVersion===ye)return Tl(T,Te),Be}else Te.uniforms=te.getUniforms(T),T.onBeforeCompile(Te,_),Be=te.acquireProgram(Te,Ee),Ue.set(Ee,Be),Y.uniforms=Te.uniforms;const Ie=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=se.uniform),Tl(T,Te),Y.needsLights=wu(T),Y.lightsStateVersion=ye,Y.needsLights&&(Ie.ambientLightColor.value=F.state.ambient,Ie.lightProbe.value=F.state.probe,Ie.directionalLights.value=F.state.directional,Ie.directionalLightShadows.value=F.state.directionalShadow,Ie.spotLights.value=F.state.spot,Ie.spotLightShadows.value=F.state.spotShadow,Ie.rectAreaLights.value=F.state.rectArea,Ie.ltc_1.value=F.state.rectAreaLTC1,Ie.ltc_2.value=F.state.rectAreaLTC2,Ie.pointLights.value=F.state.point,Ie.pointLightShadows.value=F.state.pointShadow,Ie.hemisphereLights.value=F.state.hemi,Ie.directionalShadowMap.value=F.state.directionalShadowMap,Ie.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ie.spotShadowMap.value=F.state.spotShadowMap,Ie.spotLightMatrix.value=F.state.spotLightMatrix,Ie.spotLightMap.value=F.state.spotLightMap,Ie.pointShadowMap.value=F.state.pointShadowMap,Ie.pointShadowMatrix.value=F.state.pointShadowMatrix),Y.currentProgram=Be,Y.uniformsList=null,Be}function bl(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=Fr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Tl(T,U){const K=ue.get(T);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function bu(T,U,K,Y,F){U.isScene!==!0&&(U=lt),R.resetTextureUnits();const ae=U.fog,ye=Y.isMeshStandardMaterial?U.environment:null,Te=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Gt,Ee=(Y.isMeshStandardMaterial?W:M).get(Y.envMap||ye),Ue=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Be=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ie=!!K.morphAttributes.position,et=!!K.morphAttributes.normal,rt=!!K.morphAttributes.color;let St=Jn;Y.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(St=_.toneMapping);const yt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,tt=yt!==void 0?yt.length:0,Le=ue.get(Y),Ct=p.state.lights;if(oe===!0&&(ve===!0||T!==S)){const kt=T===S&&Y.id===w;se.setState(Y,T,kt)}let at=!1;Y.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Ct.state.version||Le.outputColorSpace!==Te||F.isBatchedMesh&&Le.batching===!1||!F.isBatchedMesh&&Le.batching===!0||F.isBatchedMesh&&Le.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Le.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Le.instancing===!1||!F.isInstancedMesh&&Le.instancing===!0||F.isSkinnedMesh&&Le.skinning===!1||!F.isSkinnedMesh&&Le.skinning===!0||F.isInstancedMesh&&Le.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Le.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Le.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Le.instancingMorph===!1&&F.morphTexture!==null||Le.envMap!==Ee||Y.fog===!0&&Le.fog!==ae||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==se.numPlanes||Le.numIntersection!==se.numIntersection)||Le.vertexAlphas!==Ue||Le.vertexTangents!==Be||Le.morphTargets!==Ie||Le.morphNormals!==et||Le.morphColors!==rt||Le.toneMapping!==St||Le.morphTargetsCount!==tt)&&(at=!0):(at=!0,Le.__version=Y.version);let an=Le.currentProgram;at===!0&&(an=qs(Y,U,F));let gi=!1,Kt=!1,ls=!1;const mt=an.getUniforms(),$t=Le.uniforms;if(we.useProgram(an.program)&&(gi=!0,Kt=!0,ls=!0),Y.id!==w&&(w=Y.id,Kt=!0),gi||S!==T){we.buffers.depth.getReversed()?(he.copy(T.projectionMatrix),Ad(he),Rd(he),mt.setValue(D,"projectionMatrix",he)):mt.setValue(D,"projectionMatrix",T.projectionMatrix),mt.setValue(D,"viewMatrix",T.matrixWorldInverse);const Wt=mt.map.cameraPosition;Wt!==void 0&&Wt.setValue(D,De.setFromMatrixPosition(T.matrixWorld)),ke.logarithmicDepthBuffer&&mt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&mt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Kt=!0,ls=!0)}if(F.isSkinnedMesh){mt.setOptional(D,F,"bindMatrix"),mt.setOptional(D,F,"bindMatrixInverse");const kt=F.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),mt.setValue(D,"boneTexture",kt.boneTexture,R))}F.isBatchedMesh&&(mt.setOptional(D,F,"batchingTexture"),mt.setValue(D,"batchingTexture",F._matricesTexture,R),mt.setOptional(D,F,"batchingIdTexture"),mt.setValue(D,"batchingIdTexture",F._indirectTexture,R),mt.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&mt.setValue(D,"batchingColorTexture",F._colorsTexture,R));const Zt=K.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&Ae.update(F,K,an),(Kt||Le.receiveShadow!==F.receiveShadow)&&(Le.receiveShadow=F.receiveShadow,mt.setValue(D,"receiveShadow",F.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&($t.envMap.value=Ee,$t.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&U.environment!==null&&($t.envMapIntensity.value=U.environmentIntensity),Kt&&(mt.setValue(D,"toneMappingExposure",_.toneMappingExposure),Le.needsLights&&Tu($t,ls),ae&&Y.fog===!0&&ne.refreshFogUniforms($t,ae),ne.refreshMaterialUniforms($t,Y,G,Q,p.state.transmissionRenderTarget[T.id]),Fr.upload(D,bl(Le),$t,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Fr.upload(D,bl(Le),$t,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&mt.setValue(D,"center",F.center),mt.setValue(D,"modelViewMatrix",F.modelViewMatrix),mt.setValue(D,"normalMatrix",F.normalMatrix),mt.setValue(D,"modelMatrix",F.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const kt=Y.uniformsGroups;for(let Wt=0,Jr=kt.length;Wt<Jr;Wt++){const ti=kt[Wt];C.update(ti,an),C.bind(ti,an)}}return an}function Tu(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function wu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,U,K){ue.get(T.texture).__webglTexture=U,ue.get(T.depthTexture).__webglTexture=K;const Y=ue.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=K===void 0,Y.__autoAllocateDepthBuffer||Oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){const K=ue.get(T);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0};const Eu=D.createFramebuffer();this.setRenderTarget=function(T,U=0,K=0){I=T,E=U,A=K;let Y=!0,F=null,ae=!1,ye=!1;if(T){const Ee=ue.get(T);if(Ee.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Ee.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ee.__hasExternalTextures)R.rebindTextures(T,ue.get(T.texture).__webglTexture,ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ie=T.depthTexture;if(Ee.__boundDepthTexture!==Ie){if(Ie!==null&&ue.has(Ie)&&(T.width!==Ie.image.width||T.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Ue=T.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ye=!0);const Be=ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Be[U])?F=Be[U][K]:F=Be[U],ae=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?F=ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Be)?F=Be[K]:F=Be,N.copy(T.viewport),H.copy(T.scissor),z=T.scissorTest}else N.copy(Se).multiplyScalar(G).floor(),H.copy(Ne).multiplyScalar(G).floor(),z=ze;if(K!==0&&(F=Eu),we.bindFramebuffer(D.FRAMEBUFFER,F)&&Y&&we.drawBuffers(T,F),we.viewport(N),we.scissor(H),we.setScissorTest(z),ae){const Ee=ue.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,K)}else if(ye){const Ee=ue.get(T.texture),Ue=U;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.__webglTexture,K,Ue)}else if(T!==null&&K!==0){const Ee=ue.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ee.__webglTexture,K)}w=-1},this.readRenderTargetPixels=function(T,U,K,Y,F,ae,ye){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Te){we.bindFramebuffer(D.FRAMEBUFFER,Te);try{const Ee=T.texture,Ue=Ee.format,Be=Ee.type;if(!ke.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-Y&&K>=0&&K<=T.height-F&&D.readPixels(U,K,Y,F,O.convert(Ue),O.convert(Be),ae)}finally{const Ee=I!==null?ue.get(I).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(T,U,K,Y,F,ae,ye){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Te){const Ee=T.texture,Ue=Ee.format,Be=Ee.type;if(!ke.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-Y&&K>=0&&K<=T.height-F){we.bindFramebuffer(D.FRAMEBUFFER,Te);const Ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ie),D.bufferData(D.PIXEL_PACK_BUFFER,ae.byteLength,D.STREAM_READ),D.readPixels(U,K,Y,F,O.convert(Ue),O.convert(Be),0);const et=I!==null?ue.get(I).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,et);const rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ed(D,rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ae),D.deleteBuffer(Ie),D.deleteSync(rt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,K=0){T.isTexture!==!0&&(ci("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-K),F=Math.floor(T.image.width*Y),ae=Math.floor(T.image.height*Y),ye=U!==null?U.x:0,Te=U!==null?U.y:0;R.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,ye,Te,F,ae),we.unbindTexture()};const Au=D.createFramebuffer(),Ru=D.createFramebuffer();this.copyTextureToTexture=function(T,U,K=null,Y=null,F=0,ae=null){T.isTexture!==!0&&(ci("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],U=arguments[2],ae=arguments[3]||0,K=null),ae===null&&(F!==0?(ci("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=F,F=0):ae=0);let ye,Te,Ee,Ue,Be,Ie,et,rt,St;const yt=T.isCompressedTexture?T.mipmaps[ae]:T.image;if(K!==null)ye=K.max.x-K.min.x,Te=K.max.y-K.min.y,Ee=K.isBox3?K.max.z-K.min.z:1,Ue=K.min.x,Be=K.min.y,Ie=K.isBox3?K.min.z:0;else{const Zt=Math.pow(2,-F);ye=Math.floor(yt.width*Zt),Te=Math.floor(yt.height*Zt),T.isDataArrayTexture?Ee=yt.depth:T.isData3DTexture?Ee=Math.floor(yt.depth*Zt):Ee=1,Ue=0,Be=0,Ie=0}Y!==null?(et=Y.x,rt=Y.y,St=Y.z):(et=0,rt=0,St=0);const tt=O.convert(U.format),Le=O.convert(U.type);let Ct;U.isData3DTexture?(R.setTexture3D(U,0),Ct=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),Ct=D.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),Ct=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const at=D.getParameter(D.UNPACK_ROW_LENGTH),an=D.getParameter(D.UNPACK_IMAGE_HEIGHT),gi=D.getParameter(D.UNPACK_SKIP_PIXELS),Kt=D.getParameter(D.UNPACK_SKIP_ROWS),ls=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,yt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ue),D.pixelStorei(D.UNPACK_SKIP_ROWS,Be),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ie);const mt=T.isDataArrayTexture||T.isData3DTexture,$t=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const Zt=ue.get(T),kt=ue.get(U),Wt=ue.get(Zt.__renderTarget),Jr=ue.get(kt.__renderTarget);we.bindFramebuffer(D.READ_FRAMEBUFFER,Wt.__webglFramebuffer),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let ti=0;ti<Ee;ti++)mt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ue.get(T).__webglTexture,F,Ie+ti),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ue.get(U).__webglTexture,ae,St+ti)),D.blitFramebuffer(Ue,Be,ye,Te,et,rt,ye,Te,D.DEPTH_BUFFER_BIT,D.NEAREST);we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||T.isRenderTargetTexture||ue.has(T)){const Zt=ue.get(T),kt=ue.get(U);we.bindFramebuffer(D.READ_FRAMEBUFFER,Au),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ru);for(let Wt=0;Wt<Ee;Wt++)mt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Zt.__webglTexture,F,Ie+Wt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Zt.__webglTexture,F),$t?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,kt.__webglTexture,ae,St+Wt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kt.__webglTexture,ae),F!==0?D.blitFramebuffer(Ue,Be,ye,Te,et,rt,ye,Te,D.COLOR_BUFFER_BIT,D.NEAREST):$t?D.copyTexSubImage3D(Ct,ae,et,rt,St+Wt,Ue,Be,ye,Te):D.copyTexSubImage2D(Ct,ae,et,rt,Ue,Be,ye,Te);we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else $t?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ct,ae,et,rt,St,ye,Te,Ee,tt,Le,yt.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Ct,ae,et,rt,St,ye,Te,Ee,tt,yt.data):D.texSubImage3D(Ct,ae,et,rt,St,ye,Te,Ee,tt,Le,yt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ae,et,rt,ye,Te,tt,Le,yt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ae,et,rt,yt.width,yt.height,tt,yt.data):D.texSubImage2D(D.TEXTURE_2D,ae,et,rt,ye,Te,tt,Le,yt);D.pixelStorei(D.UNPACK_ROW_LENGTH,at),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,an),D.pixelStorei(D.UNPACK_SKIP_PIXELS,gi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ls),ae===0&&U.generateMipmaps&&D.generateMipmap(Ct),we.unbindTexture()},this.copyTextureToTexture3D=function(T,U,K=null,Y=null,F=0){return T.isTexture!==!0&&(ci("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],U=arguments[3],F=arguments[4]||0),ci('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,K,Y,F)},this.initRenderTarget=function(T){ue.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),we.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,we.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}function Zc(s,e){if(e===Qu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Po||e===Ih){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Po)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class nx extends rs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ox(t)}),this.register(function(t){return new lx(t)}),this.register(function(t){return new _x(t)}),this.register(function(t){return new xx(t)}),this.register(function(t){return new yx(t)}),this.register(function(t){return new hx(t)}),this.register(function(t){return new ux(t)}),this.register(function(t){return new dx(t)}),this.register(function(t){return new fx(t)}),this.register(function(t){return new ax(t)}),this.register(function(t){return new px(t)}),this.register(function(t){return new cx(t)}),this.register(function(t){return new gx(t)}),this.register(function(t){return new mx(t)}),this.register(function(t){return new sx(t)}),this.register(function(t){return new vx(t)}),this.register(function(t){return new Mx(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Ls.extractUrlBase(e);a=Ls.resolveURL(c,this.path)}else a=Ls.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ou(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===mu){try{a[je.KHR_BINARY_GLTF]=new Sx(e)}catch(u){i&&i(u);return}r=JSON.parse(a[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new kx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case je.KHR_MATERIALS_UNLIT:a[u]=new rx;break;case je.KHR_DRACO_MESH_COMPRESSION:a[u]=new bx(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:a[u]=new Tx;break;case je.KHR_MESH_QUANTIZATION:a[u]=new wx;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function ix(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class sx{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Gt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new cu(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fo(h),c.distance=u;break;case"spot":c=new np(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class rx{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return ot}extendParams(e,t,n){const i=[];e.color=new ge(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Gt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(i)}}class ax{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class ox{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(o,o)}return Promise.all(r)}}class lx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class cx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class hx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Gt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,dt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class ux{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class dx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(o[0],o[1],o[2],Gt),Promise.all(r)}}class fx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class px{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(o[0],o[1],o[2],Gt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,dt)),Promise.all(r)}}class mx{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class gx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class _x{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class xx{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class yx{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class vx{constructor(e){this.name=je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Mx{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Qt.TRIANGLES&&c.mode!==Qt.TRIANGLE_STRIP&&c.mode!==Qt.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const x=new Fe,m=new P,p=new Qn,y=new P(1,1,1),v=new Kn(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(m,p,y));for(const _ in l)if(_==="_COLOR_0"){const b=l[_];v.instanceColor=new Lo(b.array,b.itemSize,b.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);ft.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const mu="glTF",vs=12,Jc={JSON:1313821514,BIN:5130562};class Sx{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,vs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-vs,r=new DataView(e,vs);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Jc.JSON){const c=new Uint8Array(e,vs+a,o);this.content=n.decode(c)}else if(l===Jc.BIN){const c=vs+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class bx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Ho[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Ho[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Vi[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},o,c,Gt,d)})})}}class Tx{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class wx{constructor(){this.name=je.KHR_MESH_QUANTIZATION}}class gu extends Ws{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,y=1-m,v=p-d+u;for(let _=0;_!==o;_++){const b=a[x+_+o],E=a[x+_+l]*h,A=a[g+_+o],I=a[g+_]*h;r[_]=y*b+v*E+m*A+p*I}return r}}const Ex=new Qn;class Ax extends gu{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Ex.fromArray(r).normalize().toArray(r),r}}const Qt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Vi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qc={9728:Ht,9729:Dt,9984:Mh,9985:Lr,9986:Ts,9987:nn},eh={33071:$n,33648:Or,10497:tn},Ua={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ho={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rx={CUBICSPLINE:void 0,LINEAR:ks,STEP:Ns},Ba={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Cx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),s.DefaultMaterial}function li(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Px(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Ix(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Lx(s){let e;const t=s.extensions&&s.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fa(t.attributes):e=s.indices+":"+Fa(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Fa(s.targets[n]);return e}function Fa(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Go(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Dx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Nx=new Fe;class kx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ix,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new lu(this.options.manager):this.textureLoader=new ap(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ou(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return li(r,o,i),Pn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(Ls.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Ua[i.type],o=Vi[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Nt(c,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Ua[i.type],c=Vi[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,m;if(f&&f!==u){const p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=t.cache.get(y);v||(x=new c(o,p*f,i.count*f/h),v=new Wh(x,f/h),t.cache.add(y,v)),m=new Fs(v,l,d%f/h,g)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),m=new Nt(x,l,g);if(i.sparse!==void 0){const p=Ua.SCALAR,y=Vi[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,b=new y(a[1],v,i.sparse.count*p),E=new c(a[2],_,i.sparse.count*l);o!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,I=b.length;A<I;A++){const w=b[A];if(m.setX(w,E[A*l]),l>=2&&m.setY(w,E[A*l+1]),l>=3&&m.setZ(w,E[A*l+2]),l>=4&&m.setW(w,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Qc[d.magFilter]||Dt,h.minFilter=Qc[d.minFilter]||nn,h.wrapS=eh[d.wrapS]||tn,h.wrapT=eh[d.wrapT]||tn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==Dt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){const m=new Tt(x);m.needsUpdate=!0,d(m)}),t.load(Ls.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Pn(u,a),u.userData.mimeType=a.mimeType||Dx(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new al,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Vr,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return zt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){const u=i[je.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new ge(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Gt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,dt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=_t);const h=r.alphaMode||Ba.OPAQUE;if(h===Ba.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ba.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ot&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==ot&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ot){const u=r.emissiveFactor;o.emissive=new ge().setRGB(u[0],u[1],u[2],Gt)}return r.emissiveTexture!==void 0&&a!==ot&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,dt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Pn(u,r),t.associations.set(u,{materials:e}),r.extensions&&li(i,u,r),u})}createUniqueName(e){const t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return th(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Lx(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=th(new Mt,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?Cx(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const x=h[f],m=a[f];let p;const y=c[f];if(m.mode===Qt.TRIANGLES||m.mode===Qt.TRIANGLE_STRIP||m.mode===Qt.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ef(x,y):new Xe(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Qt.TRIANGLE_STRIP?p.geometry=Zc(p.geometry,Ih):m.mode===Qt.TRIANGLE_FAN&&(p.geometry=Zc(p.geometry,Po));else if(m.mode===Qt.LINES)p=new af(x,y);else if(m.mode===Qt.LINE_STRIP)p=new Os(x,y);else if(m.mode===Qt.LINE_LOOP)p=new of(x,y);else if(m.mode===Qt.POINTS)p=new jh(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ix(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Pn(p,r),m.extensions&&li(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&li(i,u[0],r),u[0];const d=new vt;r.extensions&&li(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(kh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new jr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new Fe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new sl(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,v=d.length;y<v;y++){const _=d[y],b=f[y],E=g[y],A=x[y],I=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const w=n._createAnimationTracks(_,b,E,A,I);if(w)for(let S=0;S<w.length;S++)p.push(w[S])}return new qf(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Nx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new qh:c.length>1?h=new vt:c.length===1?h=c[0]:h=new ft,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Pn(h,r),r.extensions&&li(n,h,r),r.matrix!==void 0){const u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new vt;n.name&&(r.name=i.createUniqueName(n.name)),Pn(r,n),n.extensions&&li(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof fn||d instanceof Tt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];Wn[r.path]===Wn.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Wn[r.path]){case Wn.weights:c=Ji;break;case Wn.rotation:c=Qi;break;case Wn.position:case Wn.scale:c=es;break;default:switch(n.itemSize){case 1:c=Ji;break;case 2:case 3:default:c=es;break}break}const h=i.interpolation!==void 0?Rx[i.interpolation]:ks,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+Wn[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Go(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Qi?Ax:gu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ux(s,e,t){const n=e.attributes,i=new Bn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){const h=Go(Vi[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new P,l=new P;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const x=Go(Vi[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new xn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function th(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=Ho[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Je.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),Pn(s,e),Ux(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Px(s,e.targets,t):s})}function Ar(s,e){const t=Math.sin(s*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function nh(s,e,t){const n=Math.floor(s),i=Math.floor(e),r=s-n,a=e-i,o=r*r*(3-2*r),l=a*a*(3-2*a),c=(n%t+t)%t,h=(i%t+t)%t,u=(c+1)%t,d=(h+1)%t,f=Ar(c,h),g=Ar(u,h),x=Ar(c,d),m=Ar(u,d);return(f*(1-o)+g*o)*(1-l)+(x*(1-o)+m*o)*l}function Bx(s,e,t){const r=document.createElement("canvas"),a=document.createElement("canvas");r.width=a.width=1024,r.height=a.height=1024;const o=r.getContext("2d"),l=a.getContext("2d"),c=s.image,h=e.image,u=(H,z,V)=>{if(z)for(let $=0;$<2;$++)for(let j=0;j<2;j++)H.drawImage(z,j*512,$*512,512,512);else H.fillStyle=V,H.fillRect(0,0,1024,1024)};u(o,c,"#364454"),u(l,h,"#2b3746");const d=o.getImageData(0,0,1024,1024).data,f=l.getImageData(0,0,1024,1024).data,g=document.createElement("canvas");g.width=1024,g.height=1024;const x=g.getContext("2d"),m=x.createImageData(1024,1024),p=m.data,y=document.createElement("canvas");y.width=1024,y.height=1024;const v=y.getContext("2d"),_=v.createImageData(1024,1024),b=_.data,E=document.createElement("canvas");E.width=1024,E.height=1024;const A=E.getContext("2d"),I=A.createImageData(1024,1024),w=I.data,S=2;for(let H=0;H<1024;H++){const z=H/1024*S;for(let V=0;V<1024;V++){const $=V/1024*S,j=nh($,z,S)*.72+nh($*2,z*2,S*2)*.28;let Q=Math.max(0,Math.min(1,(j-.44)/.24));Q=Q*Q*(3-2*Q);const G=(H*1024+V)*4,ce=Math.min(255,(d[G]*(1-Q)+f[G]*Q)*t+12),me=Math.min(255,(d[G+1]*(1-Q)+f[G+1]*Q)*t+14),Se=Math.min(255,(d[G+2]*(1-Q)+f[G+2]*Q)*t+18);p[G]=ce,p[G+1]=me,p[G+2]=Se,p[G+3]=255;const Ne=Math.min(255,Math.round(ce*.3+me*.59+Se*.11));b[G]=b[G+1]=b[G+2]=Ne,b[G+3]=255;const ze=Math.round((.84-Q*.22-Ne/255*.08)*255),Z=Math.max(115,Math.min(235,ze));w[G]=w[G+1]=w[G+2]=Z,w[G+3]=255}}x.putImageData(m,0,0),v.putImageData(_,0,0),A.putImageData(I,0,0);const N=(H,z)=>{const V=new mi(H);return z&&(V.colorSpace=dt),V.wrapS=tn,V.wrapT=tn,V.anisotropy=8,V.generateMipmaps=!0,V.minFilter=nn,V.magFilter=Dt,V};return{colorTex:N(g,!0),bumpTex:N(y,!1),roughTex:N(E,!1)}}function ih(s,e,t={}){const{colorTex:n,bumpTex:i,roughTex:r}=Bx(s,e,t.brightnessLift??1.22),a=t.repeatX??1,o=t.repeatY??1;return n.repeat.set(a,o),i.repeat.set(a,o),r.repeat.set(a,o),new zt({map:n,bumpMap:i,bumpScale:t.bumpScale??.022,roughnessMap:r,color:new ge(t.tintHex??"#e6eef8"),roughness:t.roughness??.88,metalness:t.metalness??.16})}let Oa=null;function Fx(){if(Oa)return Oa;const s=64,e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=t.createRadialGradient(s/2,s/2,1,s/2,s/2,s/2);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.35,"rgba(235, 225, 255, 0.65)"),n.addColorStop(.75,"rgba(196, 181, 253, 0.15)"),n.addColorStop(1,"rgba(196, 181, 253, 0.0)"),t.fillStyle=n,t.fillRect(0,0,s,s);const i=new mi(e);return i.colorSpace=dt,Oa=i,i}function Ox(s){s.traverse(e=>{const t=e;if(!t.isMesh)return;const n=i=>{const r=i,a=r.emissive?r.emissive.clone():new ge(0);if(a.r+a.g+a.b>.14)return new zt({name:i.name,color:a.clone(),emissive:a,emissiveIntensity:1.45,roughness:.28,metalness:.1});const l=r.color?r.color.clone():new ge("#94a3b8");return l.lerp(new ge("#eef4ff"),.12),new zt({name:i.name,color:l,map:r.map??null,roughness:.48,metalness:.3})};t.material=Array.isArray(t.material)?t.material.map(n):n(t.material),t.castShadow=!0,t.receiveShadow=!0})}const _u={uPlayerPos:{value:new P(0,0,0)}};function za(s){s.onBeforeCompile=e=>{e.uniforms.uPlayerPos=_u.uPlayerPos,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vCutawayWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 cwPos = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          cwPos = instanceMatrix * cwPos;
        #endif
        cwPos = modelMatrix * cwPos;
        vCutawayWorldPos = cwPos.xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uPlayerPos;
        varying vec3 vCutawayWorldPos;
        float bayer4x4(vec2 p) {
          vec2 c = floor(mod(p, 4.0));
          int x = int(c.x);
          int y = int(c.y);
          int idx = y * 4 + x;
          if (idx == 0) return 0.0 / 16.0;
          if (idx == 1) return 8.0 / 16.0;
          if (idx == 2) return 2.0 / 16.0;
          if (idx == 3) return 10.0 / 16.0;
          if (idx == 4) return 12.0 / 16.0;
          if (idx == 5) return 4.0 / 16.0;
          if (idx == 6) return 14.0 / 16.0;
          if (idx == 7) return 6.0 / 16.0;
          if (idx == 8) return 3.0 / 16.0;
          if (idx == 9) return 11.0 / 16.0;
          if (idx == 10) return 1.0 / 16.0;
          if (idx == 11) return 9.0 / 16.0;
          if (idx == 12) return 15.0 / 16.0;
          if (idx == 13) return 7.0 / 16.0;
          if (idx == 14) return 13.0 / 16.0;
          return 5.0 / 16.0;
        }`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
        float cwDz = vCutawayWorldPos.z - uPlayerPos.z;
        float cwDx = abs(vCutawayWorldPos.x - uPlayerPos.x);
        if (cwDz > -0.75 && vCutawayWorldPos.y > 0.34) {
          float ell = length(vec2(cwDx * 0.62, max(0.0, cwDz + 0.65) * 0.40));
          float zoneFade = smoothstep(3.15, 1.15, ell);
          float hFade = smoothstep(0.34, 0.85, vCutawayWorldPos.y);
          float cutAlpha = zoneFade * hFade * 0.78;
          if (cutAlpha > bayer4x4(gl_FragCoord.xy)) {
            discard;
          }
        }`)},s.customProgramCacheKey=()=>"nullsector_wall_cutaway_v1",s.needsUpdate=!0}let Ha=null;function zx(){if(Ha)return Ha;const s=128,e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=t.createRadialGradient(s/2,s/2,4,s/2,s/2,s/2);n.addColorStop(0,"rgba(4, 7, 14, 0.76)"),n.addColorStop(.5,"rgba(4, 7, 14, 0.44)"),n.addColorStop(.82,"rgba(4, 7, 14, 0.12)"),n.addColorStop(1,"rgba(4, 7, 14, 0.0)"),t.fillStyle=n,t.fillRect(0,0,s,s);const i=new mi(e);return i.colorSpace=dt,Ha=i,i}let Ga=null;function Hx(){if(Ga)return Ga;const s=256,e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=s/2;t.beginPath(),t.arc(n,n,94,0,Math.PI*2),t.strokeStyle="rgba(255,255,255,0.20)",t.lineWidth=4,t.stroke(),t.beginPath(),t.arc(n,n,94,Math.PI*.5-.5,Math.PI*.5+.5),t.strokeStyle="rgba(255,255,255,0.92)",t.lineWidth=8,t.lineCap="round",t.stroke(),t.beginPath(),t.moveTo(n,n+120),t.lineTo(n-14,n+96),t.lineTo(n+14,n+96),t.closePath(),t.fillStyle="rgba(255,255,255,0.96)",t.fill();const i=new mi(e);return i.colorSpace=dt,Ga=i,i}function Gx(){const s=new Map,e=new zt({color:"#2b3242",roughness:.36,metalness:.68}),t=new zt({color:"#64748b",roughness:.32,metalness:.55}),n=new zt({color:"#151922",roughness:.68,metalness:.18}),i=(l,c=1.45)=>new zt({color:l,emissive:new ge(l),emissiveIntensity:c,roughness:.22,metalness:.1}),r=(l,c,h,u,d,f,g,x,m=0)=>{const p=new Xe(new jt(c,h,u),x);return p.position.set(d,f,g),p.rotation.x=m,p.castShadow=!0,l.add(p),p},a=(l,c,h,u,d,f,g,x)=>{const m=new gn(c,h,u,10);m.rotateX(Math.PI/2);const p=new Xe(m,x);return p.position.set(d,f,g),p.castShadow=!0,l.add(p),p},o=(l,c,h,u=.025)=>{const d=new ft;d.position.set(0,u,h),c.add(d),c.visible=!1,s.set(l,{group:c,muzzle:d})};{const l=new vt,c=i("#fde047",1.35);r(l,.095,.12,.38,0,.02,.14,e),r(l,.104,.036,.26,0,.072,.16,c),r(l,.06,.12,.07,0,-.065,.02,n,.25),r(l,.052,.16,.06,0,-.085,.2,t,-.18),a(l,.026,.026,.18,0,.025,.39,t),r(l,.056,.045,.09,0,.11,.1,n),o("hornet_smg",l,.5,.025)}{const l=new vt,c=i("#38bdf8",1.55);r(l,.09,.115,.52,0,.02,.2,e),r(l,.104,.028,.42,0,.048,.26,c),r(l,.06,.09,.18,0,0,-.12,n),r(l,.056,.115,.065,0,-.065,.02,n,.22),a(l,.022,.022,.26,-.024,.03,.52,t),a(l,.022,.022,.26,.024,.03,.52,t),r(l,.062,.06,.15,0,.115,.14,t),r(l,.044,.034,.022,0,.115,.22,c),o("kestrel_rifle",l,.68,.03)}{const l=new vt,c=i("#fb923c",1.5);r(l,.13,.135,.46,0,.025,.18,e),r(l,.144,.054,.28,0,.058,.26,c),a(l,.082,.082,.09,0,-.072,.2,t),r(l,.06,.115,.07,0,-.065,.01,n,.25),a(l,.036,.036,.2,-.034,.036,.46,e),a(l,.036,.036,.2,.034,.036,.46,e),o("breaker_shotgun",l,.58,.036)}{const l=new vt,c=i("#a855f7",1.75);r(l,.105,.12,.4,0,.02,.12,e),r(l,.056,.115,.07,0,-.065,.01,n,.22),r(l,.036,.046,.58,-.046,.038,.5,t),r(l,.036,.046,.58,.046,.038,.5,t),a(l,.025,.025,.56,0,.038,.48,c),r(l,.07,.054,.15,0,.115,.14,e),o("lance_railgun",l,.8,.038)}{const l=new vt,c=i("#67e8f9",1.55);r(l,.105,.125,.4,0,.02,.16,t),a(l,.04,.04,.24,-.072,.02,.2,c),a(l,.04,.04,.24,.072,.02,.2,c),r(l,.056,.115,.065,0,-.065,.01,n,.22),a(l,.046,.032,.15,0,.025,.42,e),o("cryo_smg",l,.52,.025)}{const l=new vt,c=i("#f97316",1.65);a(l,.095,.088,.5,0,.04,.24,e),a(l,.074,.074,.09,0,.04,.51,c),a(l,.048,.048,.26,-.092,.01,.14,c),a(l,.048,.048,.26,.092,.01,.14,c),r(l,.062,.115,.072,0,-.06,.01,n,.22),o("nova_launcher",l,.58,.04)}return s}const sh=-.34,Rr=new ge("#dedfe8"),Vx=new ge("#9be7f8"),Wx=new ge("#fbc99d"),rh=5,Va=8;function Xx(s,e){const t=new vt,n=e.height,i=e.isHeroAtlas?n*1.08:n,r=s.clone();r.colorSpace=dt,r.minFilter=nn,r.magFilter=Dt,r.anisotropy=4,r.wrapS=tn,r.wrapT=tn,e.isHeroAtlas?(r.repeat.set(1/rh,1/Va),r.offset.set(0,1-1/Va)):(r.repeat.set(1,1),r.offset.set(0,0)),r.needsUpdate=!0;const a=new vt;t.add(a);const o=new pn(i,n);o.translate(0,n*.5,0);const l=new ot({map:r,color:Rr.clone(),transparent:!1,alphaTest:.36,side:_t}),c=new Xe(o,l);c.rotation.x=sh,c.castShadow=!0,c.receiveShadow=!1,c.customDepthMaterial=new Bo({depthPacking:Lh,map:r,alphaTest:.36}),a.add(c);const h=new pn(e.shadowRadius*2.35,e.shadowRadius*1.8);h.rotateX(-Math.PI/2);const u=new ot({map:zx(),transparent:!0,depthWrite:!1,opacity:.9}),d=new Xe(h,u);d.position.y=.024,t.add(d);let f=null,g=null;if(e.showFacingRing){const X=new pn(e.shadowRadius*2.85,e.shadowRadius*2.85);X.rotateX(-Math.PI/2),g=new ot({map:Hx(),color:new ge(e.accentHex??"#a855f7"),transparent:!0,opacity:.8,depthWrite:!1,blending:Pt}),f=new Xe(X,g),f.position.y=.038,t.add(f)}let x=null,m=null,p=null,y=null,v=null,_=e.initialWeaponId??"hornet_smg",b=new ge(e.accentHex??"#a855f7");if(e.enable3DWeaponOrbiter){x=new vt,x.position.set(0,n*.34,0),t.add(x),m=new vt,m.position.set(-.18,0,.62),x.add(m);const X=new Zi(.11,.16,20);X.rotateX(-Math.PI/2),y=new ot({color:b.clone(),transparent:!0,opacity:.55,side:_t,blending:Pt,depthWrite:!1}),p=new Xe(X,y),p.position.set(0,-.09,.12),m.add(p),v=Gx();for(const te of v.values())m.add(te.group);const B=v.get(_)??v.get("hornet_smg");B&&(B.group.visible=!0)}let E=0,A=Math.random()*6.28,I=0,w=-1,S=0,N=new P,H=!1,z=!1,V=!1,$=0,j=0,Q=0,G=0,ce=0,me=.38,Se=0,Ne=1,ze=0,Z=0,oe=0,ve=0,he=0,be=0,De=0,_e=0,lt=2.4+Math.random()*2.2,it=0,He=!1,D=0,pt=0,Oe=new ge("#ffffff"),ke=0,we=0,$e=!1,ue=r;const R=e.hoverHeight??0,M=(X,B,te)=>{if(ke=X,we=B,$e=te,e.isHeroAtlas){const ne=1/rh,fe=1/Va,Pe=1-(B+1)*fe;te?(ue.repeat.set(-ne,fe),ue.offset.set((X+1)*ne,Pe)):(ue.repeat.set(ne,fe),ue.offset.set(X*ne,Pe))}else te?(ue.repeat.set(-1,1),ue.offset.set(1,0)):(ue.repeat.set(1,1),ue.offset.set(0,0))},W=X=>{const B=Math.abs(X),te=.08,ne=X<-.05?!0:X>.05?!1:$e,fe=[Math.PI*.125,Math.PI*.375,Math.PI*.625,Math.PI*.875];let Pe=ke;return B<fe[0]-(ke===0?-te:te)?Pe=0:B<fe[1]-(ke===1?-te:te)?Pe=1:B<fe[2]-(ke===2?-te:te)?Pe=2:B<fe[3]-(ke===3?-te:te)?Pe=3:Pe=4,{col:Pe,flipX:Pe===0||Pe===4?!1:ne}},ee={root:t,isHeroAtlas:e.isHeroAtlas,height:n,facingAngle:E,updateMotion(X,B){const te=Math.min(.05,Math.max(.001,X));A+=te,E=B.facingAngle,ee.facingAngle=E;let ne=E;for(;ne>Math.PI;)ne-=Math.PI*2;for(;ne<-Math.PI;)ne+=Math.PI*2;f&&(f.rotation.y=E);let fe=0;H&&(fe=Math.hypot(t.position.x-N.x,t.position.z-N.z)),N.copy(t.position),H=!0,G>0&&(G=Math.max(0,G-te)),ce>0&&(ce=Math.max(0,ce-te)),Se>0&&(Se=Math.max(0,Se-te)),ze>0&&(ze=Math.max(0,ze-te)),Z>0&&(Z=Math.max(0,Z-te)),oe>0&&(oe=Math.max(0,oe-te)),he>0&&(he=Math.max(0,he-te)),be>0&&(be=Math.max(0,be-te)),De>0&&(De=Math.max(0,De-te));const Pe=!!B.dashing;if(e.isHeroAtlas&&(!V&&Pe?oe=0:V&&!Pe&&(he=.19,B.onDashLand?.()),!z&&B.moving&&!Pe?(Z=.13,oe=0,w=-1,B.onRunStart?.()):z&&!B.moving&&!V&&(oe=.16,ve=Math.abs($)>.1?Math.sign($):0,B.onRunStop?.()),B.moving&&($=B.moveX),z=B.moving,V=Pe),e.isHeroAtlas&&(it>0?(it-=te,it<=0&&He&&(He=!1,lt=.1)):(lt-=te,lt<=0&&(it=.13,!He&&Math.random()<.24?He=!0:lt=2.6+Math.random()*2.4))),e.isHeroAtlas){const{col:L,flipX:k}=W(ne);(L!==ke||k!==$e)&&(ze=.095);let J=0;if(Pe)J=6;else if(ce>0)J=7;else if(B.moving){const Re=B.moveX*Math.sin(E)+B.moveZ*Math.cos(E)<-.25?-1:1,Ze=Math.max(fe*1.56,te*8.6*Math.max(.75,B.speedRatio));I=(I+Ze*Re+40)%4;const Qe=Math.floor(I);J=2+Qe;const Ge=Qe<2?0:1;Ge!==w&&(Qe===0||Qe===2)&&(w=Ge,S++,be=.085,B.onFootstep?.(S))}else G>0?(I=0,J=7):(I=0,J=it>0?1:0);M(L,J,k)}else{const L=Math.sin(ne),k=L<-.12?!0:L>.12?!1:$e;k!==$e&&(ze=.09),M(0,0,k),B.moving&&(I+=te*(7.2+B.speedRatio*2.2))}let se=R,de=1,Me=1,Ae=0,pe=0;if(j>0){j=Math.max(0,j-te);const L=j/.12;pe=L*L*Q}if(R>.05)se=R+Math.sin(A*3.4)*.15,Ae=B.moving?-B.moveX*.11:Math.sin(A*2.1)*.03;else if(e.isHeroAtlas){if(Pe)se=.15,Ae=-B.moveX*.28,de=1.11,Me=.9;else if(ce>0){const L=1-ce/Math.max(.01,me),k=Math.sin(L*Math.PI);se=k*.24;const J=Math.sin(L*Math.PI*2)*.08;Me=1+J,de=1-J*.85,Ae=($e?1:-1)*k*.08}else if(B.moving){const L=I*Math.PI*.5,k=Math.abs(Math.sin(L));se=k*.075;const J=Math.sin(L)*.068,re=-B.moveX*.075;Ae=J+re,Me=1+k*.035,de=1-k*.025}else{const L=Math.sin(A*2.7);Me=1+L*.018,de=1-L*.012,Ae=Math.sin(A*1.65)*.022}if(be>0){const L=Math.sin(be/.085*Math.PI);de*=1+L*.055,Me*=1-L*.05}if(Z>0){const L=1-Z/.13,k=Math.sin(L*Math.PI);de*=1+k*.08,Me*=1-k*.06}if(oe>0){const L=1-oe/.16,k=Math.sin(L*Math.PI*1.5)*(1-L);de*=1+k*.09,Me*=1-k*.08,Ae+=-ve*k*.11}if(he>0){const L=1-he/.19,k=Math.sin(L*Math.PI*1.6)*(1-L);de*=1+k*.15,Me*=1-k*.14}if(ze>0){const L=1-ze/.095,k=Math.sin(L*Math.PI);de*=1-k*.14,Me*=1+k*.07}if(pe>.01&&(de*=1+pe*.048,Me*=1-pe*.044,Ae+=Math.sin(ne)*pe*.075),Se>0){const L=Se/.24,k=Math.sin(L*Math.PI);de*=1+k*.14,Me*=1-k*.13,Ae+=Ne*k*.28}}else if(B.moving){const L=Math.abs(Math.sin(I));if(se=L*.1,Me=.96+L*.06,de=1.04-L*.05,Ae=Math.sin(I)*.085-B.moveX*.06,ze>0){const k=Math.sin((1-ze/.09)*Math.PI);de*=1-k*.13,Me*=1+k*.06}}else{const L=Math.sin(A*2.5);Me=1+L*.02,de=1-L*.014,Ae=Math.sin(A*1.8)*.025}if(!e.isHeroAtlas&&Se>0){const L=Math.sin(Se/.22*Math.PI);de*=1+L*.14,Me*=1-L*.12,Ae+=Ne*L*.24}if(D+=(Ae-D)*Math.min(1,te*20),x&&m){x.rotation.y=E;const L=Math.sin(A*3.8)*.038+se*.55,k=Math.sin(ne)<-.15?1:-1;let J=-pe*.3,re=0,Re=D*.35,Ze=1,Qe=0;if(De>0){const Ge=1-De/.24,Vt=1-Math.pow(1-Ge,3);J+=(1-Vt)*Math.PI*2,Ze=.45+Vt*.55+Math.sin(Ge*Math.PI)*.18,Qe+=Math.sin(Ge*Math.PI)*.16}else B.reloading?(_e+=te*11.5,J+=.52+Math.sin(_e)*.22,Re+=Math.cos(_e)*.42,Qe+=.09+Math.sin(_e*2)*.03,y&&p&&(y.color.setHex(3718648),y.opacity=.55+Math.abs(Math.sin(_e))*.42,p.scale.setScalar(1.18+Math.sin(_e*2)*.15))):(_e=0,y&&p&&(y.color.copy(b),y.opacity=.52+pe*.35,p.scale.setScalar(1+pe*.22)));Pe&&(J+=.32,Qe+=.08),m.position.set(k*.18,L+Qe,.62-pe*.17),m.rotation.set(J,re,Re),m.scale.setScalar(Ze)}const Ye=e.isHeroAtlas&&pe>.01?-Math.sin(ne)*pe*.055:0,O=e.isHeroAtlas&&pe>.01?-Math.cos(ne)*pe*.055:0,ie=e.enable3DWeaponOrbiter?O:-pe*.11,C=pt>0?(Math.random()-.5)*.085:0;a.position.set(Ye+C,se,ie),a.scale.set(de,Me,1),a.rotation.z=D;const q=Math.max(.68,1-se*.45);d.scale.set(q,1,q),u.opacity=Math.max(.42,.9-se*.55),pt>0?(pt=Math.max(0,pt-te),pt>0?l.color.copy(Oe):l.color.copy(Rr)):B.chilled?l.color.copy(Vx):B.burning?l.color.copy(Wx):pe>.2?l.color.copy(Rr).lerp(new ge("#f5eedc"),pe*.32):l.color.copy(Rr)},triggerAttackKick(X=1){j=.12,Q=Math.min(1.5,Math.max(.55,X)),G=Math.max(G,.28)},triggerSkillCast(X=.38){me=Math.max(.24,X),ce=me,G=Math.max(G,me+.18)},triggerHurt(X=0,B=0){Se=e.isHeroAtlas?.24:.22,Ne=Math.abs(X)>.05?-Math.sign(X):Math.random()<.5?1:-1},flashHit(X=16777215){pt=.085,Oe.setHex(X)},setSpriteTexture(X,B){const te=X.clone();te.colorSpace=dt,te.minFilter=nn,te.magFilter=Dt,te.anisotropy=4,te.wrapS=tn,te.wrapT=tn,te.needsUpdate=!0,ue.dispose(),ue=te,l.map=ue,c.customDepthMaterial instanceof Bo&&(c.customDepthMaterial.map=ue,c.customDepthMaterial.needsUpdate=!0),l.needsUpdate=!0,M(ke,we,$e),B&&(b.set(B),g&&g.color.set(B),y&&y.color.set(B))},setWeapon(X){if(!v)return;const B=v.has(X)?X:"hornet_smg",te=B!==_;_=B;for(const[ne,fe]of v)fe.group.visible=ne===_;te&&(De=.24)},getMuzzleWorldPos(X){if(v){const ne=v.get(_);if(ne)return t.updateMatrixWorld(!0),ne.muzzle.getWorldPosition(X),X}const B=e.isHeroAtlas?.78:n*.36,te=e.isHeroAtlas?.84:R+n*.46;return X.set(t.position.x+Math.sin(E)*B,te,t.position.z+Math.cos(E)*B),X},getEjectWorldPos(X){return m?(t.updateMatrixWorld(!0),m.getWorldPosition(X),X.y+=.06,X):(X.set(t.position.x,R+n*.36,t.position.z),X)},getChestWorldPos(X){return X.set(t.position.x,R+n*.48,t.position.z),X},createAfterimage(X){const B=ue.clone();B.repeat.copy(ue.repeat),B.offset.copy(ue.offset),B.needsUpdate=!0;const te=new ot({map:B,color:new ge(X),transparent:!0,opacity:.58,alphaTest:.15,depthWrite:!1,blending:Pt,side:_t}),ne=new Xe(o,te);return ne.position.set(t.position.x+a.position.x,a.position.y,t.position.z+a.position.z),ne.rotation.set(sh,0,a.rotation.z),ne.scale.copy(a.scale),ne}};return ee}function xu(s){if(s&&typeof s=="object"&&!Object.isFrozen(s)){Object.freeze(s);for(const e of Object.values(s))xu(e)}return s}const gt=xu({project:"nullsector",schemaVersion:"0.1",elementTypes:["kinetic","arc","blaze","cryo"],entities:[{id:"operator",displayName:"Tactical Radio Operator",kind:"character",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{callsign:"OPERATOR",description:"Remote tactical handler guiding Seinorin (Unit-07) through sectors B1-B4.",faction:"NULLSECTOR Ops",id:"operator",name:"Tactical Radio Operator",portrait_asset_id:"portrait_operator",role:"handler"},computed:{}},{id:"mod_spread_rounds",displayName:"多重散射矩阵",kind:"implant",level:1,rarity:"common",element:"kinetic",basePower:0,computedPower:0,fields:{damage_mult:.88,element:"kinetic",extra_pellets:2,icon_asset_id:"icon_mod_spread",id:"mod_spread_rounds",name:"多重散射矩阵",scrap_cost:90,slot:"weapon_mod",spread_bonus_deg:6},computed:{}},{id:"mod_blaze_rounds",displayName:"炽炎燃烧弹头",kind:"implant",level:1,rarity:"common",element:"blaze",basePower:0,computedPower:0,fields:{burn_dps:24,burn_duration_sec:3,damage_mult:1.08,element:"blaze",icon_asset_id:"icon_mod_blaze",id:"mod_blaze_rounds",name:"炽炎燃烧弹头",scrap_cost:120,slot:"weapon_mod"},computed:{}},{id:"mod_salt_rounds",displayName:"穿甲贯穿核心",kind:"implant",level:1,rarity:"common",element:"arc",basePower:0,computedPower:0,fields:{armor_pen:.35,damage_mult:1.12,element:"arc",icon_asset_id:"icon_mod_salt",id:"mod_salt_rounds",name:"穿甲贯穿核心",pierce_count:1,scrap_cost:135,slot:"weapon_mod"},computed:{}},{id:"mod_capacitor_bank",displayName:"超导电容阵列",kind:"implant",level:1,rarity:"common",element:"arc",basePower:0,computedPower:0,fields:{cooldown_mult:.88,element:"arc",icon_asset_id:"icon_mod_capacitor",id:"mod_capacitor_bank",max_energy_bonus:35,name:"超导电容阵列",scrap_cost:140,slot:"cyber_implant"},computed:{}},{id:"mod_cryo_core",displayName:"极寒稳定芯片",kind:"implant",level:1,rarity:"common",element:"cryo",basePower:0,computedPower:0,fields:{damage_mult:1.06,element:"cryo",icon_asset_id:"icon_mod_cryo",id:"mod_cryo_core",name:"极寒稳定芯片",scrap_cost:115,slot:"weapon_mod",slow_duration_sec:2.6,slow_pct:.35},computed:{}},{id:"mod_vamp_siphon",displayName:"纳米汲取模块",kind:"implant",level:1,rarity:"common",element:"blaze",basePower:0,computedPower:0,fields:{element:"blaze",icon_asset_id:"icon_mod_vamp",id:"mod_vamp_siphon",kill_heal_hp:4,move_speed_mult:1.15,name:"纳米汲取模块",scrap_cost:150,slot:"cyber_implant"},computed:{}},{id:"meta_hull_plating",displayName:"神盾装甲镀层",kind:"meta_upgrade",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{accent_hex:"#34d399",base_core_cost:25,bonus_max_hp:20,category:"defense",cost_step:20,icon_asset_id:"icon_meta_hull",id:"meta_hull_plating",max_rank:5,name:"神盾装甲镀层"},computed:{}},{id:"meta_weapon_calib",displayName:"弹道超频校准",kind:"meta_upgrade",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{accent_hex:"#f59e0b",base_core_cost:30,bonus_damage_pct:.08,category:"offense",cost_step:25,icon_asset_id:"icon_meta_damage",id:"meta_weapon_calib",max_rank:5,name:"弹道超频校准"},computed:{}},{id:"meta_dash_thrusters",displayName:"相位推进引擎",kind:"meta_upgrade",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{accent_hex:"#38bdf8",base_core_cost:25,category:"mobility",cost_step:20,dash_cd_reduction_pct:.12,dash_iframes_bonus:.04,icon_asset_id:"icon_meta_dash",id:"meta_dash_thrusters",max_rank:4,name:"相位推进引擎"},computed:{}},{id:"meta_scrap_salvager",displayName:"磁力回收核心",kind:"meta_upgrade",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{accent_hex:"#facc15",base_core_cost:20,bonus_scrap_pct:.15,bonus_start_scrap:40,category:"economy",cost_step:18,icon_asset_id:"icon_meta_salvage",id:"meta_scrap_salvager",max_rank:4,name:"磁力回收核心"},computed:{}},{id:"skill_arc",displayName:"连锁电弧",kind:"skill",level:1,rarity:"common",element:"arc",basePower:0,computedPower:0,fields:{chain_targets:4,cooldown_sec:5.5,damage:72,element:"arc",energy_cost:25,hotkey:"Q",icon_asset_id:"icon_skill_arc",id:"skill_arc",name:"连锁电弧",radius_m:7.5},computed:{}},{id:"skill_flare",displayName:"爆燃冲击",kind:"skill",level:1,rarity:"common",element:"blaze",basePower:0,computedPower:0,fields:{cooldown_sec:7,damage:95,element:"blaze",energy_cost:30,hotkey:"E",icon_asset_id:"icon_skill_flare",id:"skill_flare",name:"爆燃冲击",radius_m:5.2,stun_sec:1.4},computed:{}},{id:"skill_overdrive",displayName:"超频时刻",kind:"skill",level:1,rarity:"common",element:"arc",basePower:0,computedPower:0,fields:{cooldown_sec:14,damage:220,duck_audio_sec:.45,element:"arc",energy_cost:60,hotkey:"SPACE",icon_asset_id:"icon_skill_overdrive",id:"skill_overdrive",name:"超频时刻",radius_m:9},computed:{}},{id:"skin_unit07_classic",displayName:"经典 · 紫罗兰黑裙",kind:"skin",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{accent_hex:"#7c3aed",aura_hex:"#a855f7",core_cost:0,gun_hex:"#39424f",hair_hex:"#efedf5",id:"skin_unit07_classic",name:"经典 · 紫罗兰黑裙",outfit_hex:"#201e29",portrait_asset_id:"portrait_hero_rin",sprite_asset_id:"sprite_hero_rin_classic",tagline:"原版丝绒暗黑连衣裙与银紫渐变短发",tip_hex:"#b688f8"},computed:{}},{id:"skin_cryo_valkyrie",displayName:"冰霜女武神",kind:"skin",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{accent_hex:"#06b6d4",aura_hex:"#38bdf8",core_cost:35,gun_hex:"#475569",hair_hex:"#f0f9ff",id:"skin_cryo_valkyrie",name:"冰霜女武神",outfit_hex:"#2b4d6e",portrait_asset_id:"portrait_hero_rin_valkyrie",sprite_asset_id:"sprite_hero_rin_valkyrie",tagline:"深海冰蓝礼服与冰晶青蓝渐变发梢",tip_hex:"#38bdf8"},computed:{}},{id:"skin_crimson_phantom",displayName:"幻影零号",kind:"skin",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{accent_hex:"#fb7185",aura_hex:"#f43f5e",core_cost:45,gun_hex:"#7f1d1d",hair_hex:"#f8fafc",id:"skin_crimson_phantom",name:"幻影零号",outfit_hex:"#140b12",portrait_asset_id:"portrait_hero_rin_phantom",sprite_asset_id:"sprite_hero_rin_phantom",tagline:"极夜潜行黑裙与绯红超频瞳光",tip_hex:"#f43f5e"},computed:{}},{id:"hero_rin",displayName:"清野凛 · 零七号",kind:"unit",level:1,rarity:"common",element:"kinetic",basePower:0,computedPower:0,fields:{asset_id:"mesh_hero_rin",base_energy:100,base_hp:150,collision_radius:.42,element:"kinetic",floor_tier:1,id:"hero_rin",is_boss:0,move_speed:7.4,name:"清野凛 · 零七号",portrait_asset_id:"portrait_hero_rin",portrait_hurt_asset_id:"portrait_hero_rin_hurt",portrait_overdrive_asset_id:"portrait_hero_rin_overdrive",role:"player",sprite_asset_id:"sprite_hero_rin_classic"},computed:{enemy_threat_budget:83,floor_hp_mult:1}},{id:"enemy_warden",displayName:"圣盾卫兵",kind:"unit",level:1,rarity:"common",element:"kinetic",basePower:0,computedPower:0,fields:{asset_id:"mesh_enemy_warden",base_hp:85,collision_radius:.45,element:"kinetic",fire_pattern:"fan_3_burst",floor_tier:1,id:"enemy_warden",is_boss:0,move_speed:3.4,name:"圣盾卫兵",projectile_color:"#fde047",role:"enemy",score_value:180,sprite_asset_id:"sprite_enemy_warden"},computed:{enemy_threat_budget:83,floor_hp_mult:1}},{id:"enemy_skitter",displayName:"脉冲蛛机",kind:"unit",level:1,rarity:"common",element:"arc",basePower:0,computedPower:0,fields:{asset_id:"mesh_enemy_skitter",base_hp:48,collision_radius:.4,element:"arc",fire_pattern:"rush_lunge",floor_tier:1,id:"enemy_skitter",is_boss:0,move_speed:5.4,name:"脉冲蛛机",projectile_color:"#34d399",role:"enemy",score_value:110,sprite_asset_id:"sprite_enemy_skitter"},computed:{enemy_threat_budget:83,floor_hp_mult:1}},{id:"enemy_kite",displayName:"鸢影浮游机",kind:"unit",level:1,rarity:"common",element:"arc",basePower:0,computedPower:0,fields:{asset_id:"mesh_enemy_kite",base_hp:70,collision_radius:.46,element:"arc",fire_pattern:"ring_12_orb",floor_tier:2,id:"enemy_kite",is_boss:0,move_speed:4.2,name:"鸢影浮游机",projectile_color:"#38bdf8",role:"enemy",score_value:210,sprite_asset_id:"sprite_enemy_kite"},computed:{enemy_threat_budget:121,floor_hp_mult:1.32}},{id:"enemy_ox_mech",displayName:"重装牛魔机甲",kind:"unit",level:1,rarity:"common",element:"blaze",basePower:0,computedPower:0,fields:{asset_id:"mesh_enemy_ox_mech",base_hp:260,collision_radius:.78,element:"blaze",fire_pattern:"heavy_arc_salvo",floor_tier:3,id:"enemy_ox_mech",is_boss:0,move_speed:2.1,name:"重装牛魔机甲",projectile_color:"#fb923c",role:"enemy",score_value:460,sprite_asset_id:"sprite_enemy_ox_mech"},computed:{enemy_threat_budget:159,floor_hp_mult:1.683929700371082}},{id:"enemy_ram",displayName:"破城重盾兵",kind:"unit",level:1,rarity:"common",element:"blaze",basePower:0,computedPower:0,fields:{asset_id:"mesh_enemy_ram",base_hp:310,charge_speed:13.5,collision_radius:.72,element:"blaze",fire_pattern:"wall_slam_radial",floor_tier:3,id:"enemy_ram",is_boss:0,move_speed:3,name:"破城重盾兵",projectile_color:"#facc15",role:"elite",score_value:620,sprite_asset_id:"sprite_enemy_ram"},computed:{enemy_threat_budget:159,floor_hp_mult:1.683929700371082}},{id:"enemy_hollow_blade",displayName:"赤刃影忍",kind:"unit",level:1,rarity:"common",element:"cryo",basePower:0,computedPower:0,fields:{asset_id:"mesh_enemy_hollow_blade",base_hp:115,collision_radius:.44,element:"cryo",fire_pattern:"dash_slash_crescent",floor_tier:2,id:"enemy_hollow_blade",is_boss:0,move_speed:5,name:"赤刃影忍",projectile_color:"#f43f5e",role:"enemy",score_value:290,sprite_asset_id:"sprite_enemy_hollow_blade"},computed:{enemy_threat_budget:121,floor_hp_mult:1.32}},{id:"boss_matriarch",displayName:"主脑 · 母体",kind:"unit",level:1,rarity:"common",element:"arc",basePower:0,computedPower:0,fields:{asset_id:"mesh_boss_matriarch",base_hp:1650,collision_radius:1.05,element:"arc",fire_pattern:"six_arm_spiral_curtain",floor_tier:4,id:"boss_matriarch",is_boss:1,move_speed:1.6,name:"主脑 · 母体",projectile_color:"#c084fc",role:"boss",score_value:3500,sprite_asset_id:"sprite_boss_matriarch"},computed:{enemy_threat_budget:457,floor_hp_mult:2.072536169104018}},{id:"enemy_sniper",displayName:"幽灵电磁狙击手",kind:"unit",level:1,rarity:"common",element:"arc",basePower:0,computedPower:0,fields:{asset_id:"mesh_enemy_sniper",base_hp:92,collision_radius:.44,element:"arc",fire_pattern:"laser_rail_snipe",floor_tier:2,id:"enemy_sniper",is_boss:0,move_speed:3.1,name:"幽灵电磁狙击手",projectile_color:"#38bdf8",role:"enemy",score_value:340,sprite_asset_id:"sprite_enemy_sniper"},computed:{enemy_threat_budget:121,floor_hp_mult:1.32}},{id:"enemy_pyro",displayName:"炽焰喷火兵",kind:"unit",level:1,rarity:"common",element:"blaze",basePower:0,computedPower:0,fields:{asset_id:"mesh_enemy_pyro",base_hp:215,collision_radius:.54,element:"blaze",fire_pattern:"flame_cone_sweep",floor_tier:2,id:"enemy_pyro",is_boss:0,move_speed:2.6,name:"炽焰喷火兵",projectile_color:"#fb923c",role:"enemy",score_value:390,sprite_asset_id:"sprite_enemy_pyro"},computed:{enemy_threat_budget:121,floor_hp_mult:1.32}},{id:"boss_kurogane",displayName:"黑钢 · 暗市将军",kind:"unit",level:1,rarity:"common",element:"cryo",basePower:0,computedPower:0,fields:{asset_id:"mesh_boss_kurogane",base_hp:920,charge_speed:15.5,collision_radius:.85,element:"cryo",fire_pattern:"shogun_iaido_barrage",floor_tier:2,id:"boss_kurogane",is_boss:1,move_speed:3.2,name:"黑钢 · 暗市将军",projectile_color:"#38bdf8",role:"midboss",score_value:1850,sprite_asset_id:"sprite_boss_kurogane"},computed:{enemy_threat_budget:381,floor_hp_mult:1.32}},{id:"boss_vermilion",displayName:"赤炼 · 生化九头蛇",kind:"unit",level:1,rarity:"common",element:"blaze",basePower:0,computedPower:0,fields:{asset_id:"mesh_boss_vermilion",base_hp:1280,collision_radius:1.15,element:"blaze",fire_pattern:"hydra_siege_barrage",floor_tier:3,id:"boss_vermilion",is_boss:1,move_speed:1.9,name:"赤炼 · 生化九头蛇",projectile_color:"#fb923c",role:"midboss",score_value:2400,sprite_asset_id:"sprite_boss_vermilion"},computed:{enemy_threat_budget:419,floor_hp_mult:1.683929700371082}},{id:"hornet_smg",displayName:"大黄蜂冲锋枪",kind:"weapon",level:1,rarity:"common",element:"kinetic",basePower:0,computedPower:0,fields:{damage:14,element:"kinetic",fire_mode:"高速连射",fire_rate:9.5,icon_asset_id:"icon_weapon_hornet",id:"hornet_smg",mag_size:36,name:"大黄蜂冲锋枪",pellets:1,projectile_color:"#fde047",projectile_speed:28,reload_sec:1.15,slot:1,spread_deg:4.5,tier:1},computed:{weapon_dps_budget:235}},{id:"kestrel_rifle",displayName:"隼式电弧步枪",kind:"weapon",level:1,rarity:"common",element:"arc",basePower:0,computedPower:0,fields:{damage:24,element:"arc",fire_mode:"双联脉冲",fire_rate:4.8,icon_asset_id:"icon_weapon_kestrel",id:"kestrel_rifle",mag_size:24,name:"隼式电弧步枪",pellets:2,projectile_color:"#38bdf8",projectile_speed:32,reload_sec:1.45,slot:2,spread_deg:8,tier:2},computed:{weapon_dps_budget:290}},{id:"breaker_shotgun",displayName:"破阵炙炎霰弹",kind:"weapon",level:1,rarity:"common",element:"blaze",basePower:0,computedPower:0,fields:{damage:18,element:"blaze",fire_mode:"扇面散射",fire_rate:1.7,icon_asset_id:"icon_weapon_breaker",id:"breaker_shotgun",mag_size:8,name:"破阵炙炎霰弹",pellets:7,projectile_color:"#fb923c",projectile_speed:24,reload_sec:1.75,slot:3,spread_deg:22,tier:2},computed:{weapon_dps_budget:290}},{id:"lance_railgun",displayName:"长枪电磁轨道炮",kind:"weapon",level:1,rarity:"common",element:"arc",basePower:0,computedPower:0,fields:{damage:155,element:"arc",fire_mode:"贯穿狙击",fire_rate:.85,icon_asset_id:"icon_weapon_lance",id:"lance_railgun",mag_size:4,name:"长枪电磁轨道炮",pellets:1,projectile_color:"#a855f7",projectile_speed:64,reload_sec:2.1,slot:4,spread_deg:.2,tier:3},computed:{weapon_dps_budget:345}},{id:"cryo_smg",displayName:"霜牙冰冻冲锋枪",kind:"weapon",level:1,rarity:"common",element:"cryo",basePower:0,computedPower:0,fields:{damage:17,element:"cryo",fire_mode:"速射缓速",fire_rate:8.2,icon_asset_id:"icon_weapon_frostbite",id:"cryo_smg",mag_size:32,name:"霜牙冰冻冲锋枪",pellets:1,projectile_color:"#67e8f9",projectile_speed:31,reload_sec:1.25,slot:5,slow_pct:.42,spread_deg:3.8,tier:2},computed:{weapon_dps_budget:290}},{id:"nova_launcher",displayName:"地狱火等离子炮",kind:"weapon",level:1,rarity:"common",element:"blaze",basePower:0,computedPower:0,fields:{damage:115,element:"blaze",fire_mode:"爆裂范围",fire_rate:1.25,icon_asset_id:"icon_weapon_hellion",id:"nova_launcher",mag_size:6,name:"地狱火等离子炮",pellets:1,projectile_color:"#f97316",projectile_speed:21,reload_sec:2,slot:6,splash_radius_m:3.4,spread_deg:1.5,tier:3},computed:{weapon_dps_budget:345}},{id:"prop_crate_military",displayName:"战术补给箱",kind:"prop",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{asset_id:"mesh_prop_crate",blocks_bullets:!0,collision_radius:.65,destructible:!1,id:"prop_crate_military",name:"战术补给箱"},computed:{}},{id:"prop_uplink_terminal",displayName:"信号中继终端",kind:"prop",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{asset_id:"mesh_prop_uplink",blocks_bullets:!0,collision_radius:.55,destructible:!1,id:"prop_uplink_terminal",name:"信号中继终端",uplink_radius_m:4.6},computed:{}},{id:"prop_hazard_barrel",displayName:"高压燃料桶",kind:"prop",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{asset_id:"mesh_prop_barrel",collision_radius:.36,destructible:!0,explosion_damage:140,explosion_radius_m:3.6,hp:35,id:"prop_hazard_barrel",name:"高压燃料桶"},computed:{}},{id:"prop_hydro_vat",displayName:"生态培养舱",kind:"prop",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{asset_id:"mesh_prop_hydro_vat",blocks_bullets:!0,collision_radius:.62,destructible:!1,id:"prop_hydro_vat",name:"生态培养舱"},computed:{}},{id:"zone_transit",displayName:"B1 · 河门地下换乘站",kind:"zone",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{accent_hex:"#7dd3fc",ambient_hex:"#2a3b48",bgm_bpm:112,concept_asset_id:"concept_zone_transit",floor_a_asset_id:"tex_transit_floor_a",floor_b_asset_id:"tex_transit_floor_b",floor_index:1,fog_hex:"#121a24",id:"zone_transit",name:"B1 · 河门地下换乘站",sign_asset_id:"decal_sign_transit",wall_a_asset_id:"tex_transit_wall_a",wall_b_asset_id:"tex_transit_wall_b"},computed:{}},{id:"zone_market",displayName:"B2 · 沉溺霓虹暗市",kind:"zone",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{accent_hex:"#fbbf24",ambient_hex:"#362b38",bgm_bpm:118,concept_asset_id:"concept_zone_market",floor_a_asset_id:"tex_market_floor_a",floor_b_asset_id:"tex_market_floor_b",floor_index:2,fog_hex:"#16111a",id:"zone_market",name:"B2 · 沉溺霓虹暗市",sign_asset_id:"decal_sign_market",wall_a_asset_id:"tex_market_wall_a",wall_b_asset_id:"tex_market_wall_b"},computed:{}},{id:"zone_hydroponics",displayName:"B3 · 生物水培穹顶",kind:"zone",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{accent_hex:"#e879f9",ambient_hex:"#213834",bgm_bpm:124,concept_asset_id:"concept_zone_hydroponics",floor_a_asset_id:"tex_hydro_floor_a",floor_b_asset_id:"tex_hydro_floor_b",floor_index:3,fog_hex:"#0f1c1b",id:"zone_hydroponics",name:"B3 · 生物水培穹顶",sign_asset_id:"decal_sign_hydro",wall_a_asset_id:"tex_hydro_wall_a",wall_b_asset_id:"tex_hydro_wall_b"},computed:{}},{id:"zone_core",displayName:"B4 · 零号主脑核心",kind:"zone",level:1,rarity:"common",element:"",basePower:0,computedPower:0,fields:{accent_hex:"#a855f7",ambient_hex:"#252c44",bgm_bpm:132,concept_asset_id:"concept_zone_core",floor_a_asset_id:"tex_core_floor_a",floor_b_asset_id:"tex_core_floor_b",floor_index:4,fog_hex:"#101424",id:"zone_core",name:"B4 · 零号主脑核心",sign_asset_id:"decal_sign_core",wall_a_asset_id:"tex_core_wall_a",wall_b_asset_id:"tex_core_wall_b"},computed:{}}],storyNodes:[{id:"b1_transit_entry",title:"B1 · 河门地下换乘站",choiceLabel:"",hidden:!1,repeatable:!1,requires:[],effects:["flags += 'entered_b1'"],dialogue:[{speaker:"operator",text:"通信已接入。占领中继终端即可解锁前往下一层的电梯。"}]},{id:"b1_uplink_cleared",title:"B1 · 终端同步完成",choiceLabel:"",hidden:!1,repeatable:!1,requires:["flags.contains('entered_b1')"],effects:["flags += 'b1_cleared'","items_owned += 'kestrel_rifle'"],dialogue:[{speaker:"operator",text:"中继同步完毕，电梯已开启，准备下降至沉溺暗市。"}]},{id:"b2_market_vault",title:"B2 · 沉溺霓虹暗市",choiceLabel:"",hidden:!1,repeatable:!1,requires:["flags.contains('b1_cleared')"],effects:["flags += 'b2_cleared'","items_owned += 'breaker_shotgun'"],dialogue:[{speaker:"operator",text:"前方暗市戒备森严，小心影忍的突袭与狙击锁定。"}]},{id:"b3_hydro_ram_warning",title:"B3 · 生物水培穹顶",choiceLabel:"",hidden:!1,repeatable:!1,requires:["flags.contains('b2_cleared')"],effects:["flags += 'b3_cleared'","items_owned += 'lance_railgun'"],dialogue:[{speaker:"operator",text:"注意重盾兵蓄力冲锋，利用 Shift 冲刺闪开路线。"}]},{id:"b2_boss_kurogane",title:"B2 · 黑钢将军现身",choiceLabel:"",hidden:!1,repeatable:!1,requires:["flags.contains('b1_cleared')"],effects:["flags += 'kurogane_defeated'"],dialogue:[{speaker:"operator",text:"高能寒冰反应！暗市将军「黑钢」已封锁出口，注意闪避居合斩。"}]},{id:"b3_boss_vermilion",title:"B3 · 赤炼九头蛇苏醒",choiceLabel:"",hidden:!1,repeatable:!1,requires:["flags.contains('b2_cleared')"],effects:["flags += 'vermilion_defeated'"],dialogue:[{speaker:"operator",text:"重型炮击机甲「赤炼」启动，小心双肩热能光束扫射！"}]},{id:"b4_core_matriarch",title:"B4 · 主脑母体",choiceLabel:"",hidden:!0,repeatable:!1,requires:["flags.contains('b3_cleared')","actors.matriarch == 'alive'"],effects:["actors.matriarch = 'dead'","flags += 'sector_cleared'"],dialogue:[{speaker:"operator",text:"已抵达零号核心，主脑「母体」已激活——留好超频应对二阶段！"}]}],elementRelations:[{attacker:"arc",defender:"cryo",multiplier:1.45,priority:1},{attacker:"blaze",defender:"cryo",multiplier:1.5,priority:2},{attacker:"cryo",defender:"blaze",multiplier:1.3,priority:3},{attacker:"arc",defender:"kinetic",multiplier:1.25,priority:4}],mechanics:[{id:"cast_arc_chain",whenEvents:[],producesEvents:["shock_target"],consumes:{energy:25},producesResources:{overdrive_charge:15}},{id:"cast_flare_burst",whenEvents:[],producesEvents:["burn_target"],consumes:{energy:30},producesResources:{overdrive_charge:18}},{id:"cast_overdrive",whenEvents:[],producesEvents:["overdrive_shockwave"],consumes:{energy:60,overdrive_charge:100},producesResources:{scrap:20}},{id:"implant_scrap_medkit",whenEvents:[],producesEvents:[],consumes:{scrap:80},producesResources:{hp:45}},{id:"implant_arc_siphon",whenEvents:["shock_target"],producesEvents:[],consumes:{overdrive_charge:20},producesResources:{energy:10}}],assets:[{id:"concept_zone_transit",displayName:"B1 Rivergate Transit Concept",assetKind:"2d",category:"background",path:"art/concepts/01_zone_transit.png",license:"CC0-1.0",tags:["concept","zone_transit","90s-ova","openai"],sockets:[]},{id:"concept_zone_market",displayName:"B2 Drowned Market Concept",assetKind:"2d",category:"background",path:"art/concepts/02_zone_market.png",license:"CC0-1.0",tags:["concept","zone_market","90s-ova","openai"],sockets:[]},{id:"concept_zone_hydroponics",displayName:"B3 Hydroponic Vault Concept",assetKind:"2d",category:"background",path:"art/concepts/03_zone_hydroponics.png",license:"CC0-1.0",tags:["concept","zone_hydroponics","90s-ova","openai"],sockets:[]},{id:"concept_zone_core",displayName:"B4 The Hollow Core Concept",assetKind:"2d",category:"background",path:"art/concepts/04_zone_core.png",license:"CC0-1.0",tags:["concept","zone_core","90s-ova","openai"],sockets:[]},{id:"tex_transit_floor_a",displayName:"Transit Floor Primary",assetKind:"2d",category:"texture",path:"art/tex/transit/floor_a.png",license:"CC0-1.0",tags:["texture","floor","zone_transit","seamless"],sockets:[]},{id:"tex_transit_floor_b",displayName:"Transit Floor Secondary (Grime/Puddle)",assetKind:"2d",category:"texture",path:"art/tex/transit/floor_b.png",license:"CC0-1.0",tags:["texture","floor","zone_transit","seamless"],sockets:[]},{id:"tex_transit_wall_a",displayName:"Transit Wall Primary",assetKind:"2d",category:"texture",path:"art/tex/transit/wall_a.png",license:"CC0-1.0",tags:["texture","wall","zone_transit","seamless"],sockets:[]},{id:"tex_transit_wall_b",displayName:"Transit Wall Secondary (Pipes/Rust)",assetKind:"2d",category:"texture",path:"art/tex/transit/wall_b.png",license:"CC0-1.0",tags:["texture","wall","zone_transit","seamless"],sockets:[]},{id:"tex_market_floor_a",displayName:"Market Floor Primary",assetKind:"2d",category:"texture",path:"art/tex/market/floor_a.png",license:"CC0-1.0",tags:["texture","floor","zone_market","seamless"],sockets:[]},{id:"tex_market_floor_b",displayName:"Market Floor Secondary (Moss/Flooded)",assetKind:"2d",category:"texture",path:"art/tex/market/floor_b.png",license:"CC0-1.0",tags:["texture","floor","zone_market","seamless"],sockets:[]},{id:"tex_market_wall_a",displayName:"Market Wall Primary",assetKind:"2d",category:"texture",path:"art/tex/market/wall_a.png",license:"CC0-1.0",tags:["texture","wall","zone_market","seamless"],sockets:[]},{id:"tex_market_wall_b",displayName:"Market Wall Secondary (Shutters/Brick)",assetKind:"2d",category:"texture",path:"art/tex/market/wall_b.png",license:"CC0-1.0",tags:["texture","wall","zone_market","seamless"],sockets:[]},{id:"tex_hydro_floor_a",displayName:"Hydroponics Floor Primary (Grate)",assetKind:"2d",category:"texture",path:"art/tex/hydro/floor_a.png",license:"CC0-1.0",tags:["texture","floor","zone_hydroponics","seamless"],sockets:[]},{id:"tex_hydro_floor_b",displayName:"Hydroponics Floor Secondary (Algae/Wet)",assetKind:"2d",category:"texture",path:"art/tex/hydro/floor_b.png",license:"CC0-1.0",tags:["texture","floor","zone_hydroponics","seamless"],sockets:[]},{id:"tex_hydro_wall_a",displayName:"Hydroponics Wall Primary",assetKind:"2d",category:"texture",path:"art/tex/hydro/wall_a.png",license:"CC0-1.0",tags:["texture","wall","zone_hydroponics","seamless"],sockets:[]},{id:"tex_hydro_wall_b",displayName:"Hydroponics Wall Secondary (Bio-Tubes)",assetKind:"2d",category:"texture",path:"art/tex/hydro/wall_b.png",license:"CC0-1.0",tags:["texture","wall","zone_hydroponics","seamless"],sockets:[]},{id:"tex_core_floor_a",displayName:"Core Floor Primary (Reactor Deck)",assetKind:"2d",category:"texture",path:"art/tex/core/floor_a.png",license:"CC0-1.0",tags:["texture","floor","zone_core","seamless"],sockets:[]},{id:"tex_core_floor_b",displayName:"Core Floor Secondary (Scorched Cables)",assetKind:"2d",category:"texture",path:"art/tex/core/floor_b.png",license:"CC0-1.0",tags:["texture","floor","zone_core","seamless"],sockets:[]},{id:"tex_core_wall_a",displayName:"Core Wall Primary (Server Bulkhead)",assetKind:"2d",category:"texture",path:"art/tex/core/wall_a.png",license:"CC0-1.0",tags:["texture","wall","zone_core","seamless"],sockets:[]},{id:"tex_core_wall_b",displayName:"Core Wall Secondary (Conduit Matrix)",assetKind:"2d",category:"texture",path:"art/tex/core/wall_b.png",license:"CC0-1.0",tags:["texture","wall","zone_core","seamless"],sockets:[]},{id:"decal_sign_transit",displayName:"Transit Warning Sign",assetKind:"2d",category:"ui",path:"art/signs/sign_transit.png",license:"CC0-1.0",tags:["sign","decal","zone_transit"],sockets:[]},{id:"decal_sign_market",displayName:"Market Neon Sign",assetKind:"2d",category:"ui",path:"art/signs/sign_market.png",license:"CC0-1.0",tags:["sign","decal","zone_market"],sockets:[]},{id:"decal_sign_hydro",displayName:"Hydroponics Nutrient Line Sign",assetKind:"2d",category:"ui",path:"art/signs/sign_hydro.png",license:"CC0-1.0",tags:["sign","decal","zone_hydroponics"],sockets:[]},{id:"decal_sign_core",displayName:"Reactor Core Radiation Sign",assetKind:"2d",category:"ui",path:"art/signs/sign_core.png",license:"CC0-1.0",tags:["sign","decal","zone_core"],sockets:[]},{id:"portrait_hero_rin",displayName:"Rin HUD Portrait",assetKind:"2d",category:"portrait",path:"art/ui/portrait_hero_rin.png",entityRef:"unit.hero_rin",license:"CC0-1.0",tags:["portrait","hud","90s-ova","rgba"],sockets:[]},{id:"icon_skill_arc",displayName:"ARC Chain Skill Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_skill_arc.png",entityRef:"skill.skill_arc",license:"CC0-1.0",tags:["icon","skill","arc","rgba"],sockets:[]},{id:"icon_skill_flare",displayName:"FLARE Burst Skill Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_skill_flare.png",entityRef:"skill.skill_flare",license:"CC0-1.0",tags:["icon","skill","blaze","rgba"],sockets:[]},{id:"icon_skill_overdrive",displayName:"OVERDRIVE Skill Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_skill_overdrive.png",entityRef:"skill.skill_overdrive",license:"CC0-1.0",tags:["icon","skill","overdrive","rgba"],sockets:[]},{id:"icon_weapon_hornet",displayName:"Hornet SMG Weapon Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_weapon_hornet.png",entityRef:"weapon.hornet_smg",license:"CC0-1.0",tags:["icon","weapon","rgba"],sockets:[]},{id:"icon_weapon_kestrel",displayName:"Kestrel Rifle Weapon Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_weapon_kestrel.png",entityRef:"weapon.kestrel_rifle",license:"CC0-1.0",tags:["icon","weapon","rgba"],sockets:[]},{id:"icon_weapon_breaker",displayName:"Breaker Shotgun Weapon Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_weapon_breaker.png",entityRef:"weapon.breaker_shotgun",license:"CC0-1.0",tags:["icon","weapon","rgba"],sockets:[]},{id:"icon_weapon_lance",displayName:"Lance Railgun Weapon Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_weapon_lance.png",entityRef:"weapon.lance_railgun",license:"CC0-1.0",tags:["icon","weapon","rgba"],sockets:[]},{id:"portrait_hero_rin_hurt",displayName:"Seinorin HUD Portrait (Low HP / Damaged)",assetKind:"2d",category:"portrait",path:"art/ui/portrait_hero_rin_hurt.png",entityRef:"unit.hero_rin",license:"CC0-1.0",tags:["portrait","hud","90s-ova","rgba","nano-banana-3"],sockets:[]},{id:"portrait_hero_rin_overdrive",displayName:"Seinorin HUD Portrait (Overdrive Surge)",assetKind:"2d",category:"portrait",path:"art/ui/portrait_hero_rin_overdrive.png",entityRef:"unit.hero_rin",license:"CC0-1.0",tags:["portrait","hud","90s-ova","rgba","nano-banana-3"],sockets:[]},{id:"portrait_operator",displayName:"Tactical Radio Operator HUD Portrait",assetKind:"2d",category:"portrait",path:"art/ui/portrait_operator.png",entityRef:"character.operator",license:"CC0-1.0",tags:["portrait","radio","90s-ova","rgba","nano-banana-3"],sockets:[]},{id:"icon_mod_spread",displayName:"Spread Matrix Implant Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_mod_spread.png",entityRef:"implant.mod_spread_rounds",license:"CC0-1.0",tags:["icon","implant","kinetic","rgba","nano-banana-3"],sockets:[]},{id:"icon_mod_blaze",displayName:"Blaze Rounds Implant Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_mod_blaze.png",entityRef:"implant.mod_blaze_rounds",license:"CC0-1.0",tags:["icon","implant","blaze","rgba","nano-banana-3"],sockets:[]},{id:"icon_mod_salt",displayName:"Salt Armor-Pierce Implant Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_mod_salt.png",entityRef:"implant.mod_salt_rounds",license:"CC0-1.0",tags:["icon","implant","arc","rgba","nano-banana-3"],sockets:[]},{id:"icon_mod_capacitor",displayName:"Capacitor Bank Implant Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_mod_capacitor.png",entityRef:"implant.mod_capacitor_bank",license:"CC0-1.0",tags:["icon","implant","arc","rgba","nano-banana-3"],sockets:[]},{id:"icon_weapon_frostbite",displayName:"VPR-7 Frostbite Cryo SMG Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_weapon_frostbite.png",entityRef:"weapon.cryo_smg",license:"CC0-1.0",tags:["icon","weapon","cryo","rgba","nano-banana-3"],sockets:[]},{id:"icon_weapon_hellion",displayName:"NVA-04 Hellion Plasma Mortar Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_weapon_hellion.png",entityRef:"weapon.nova_launcher",license:"CC0-1.0",tags:["icon","weapon","blaze","rgba","nano-banana-3"],sockets:[]},{id:"icon_mod_cryo",displayName:"Cryo Stabilizer Implant Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_mod_cryo.png",entityRef:"implant.mod_cryo_core",license:"CC0-1.0",tags:["icon","implant","cryo","rgba","nano-banana-3"],sockets:[]},{id:"icon_mod_vamp",displayName:"Nano-Leech Matrix Implant Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_mod_vamp.png",entityRef:"implant.mod_vamp_siphon",license:"CC0-1.0",tags:["icon","implant","blaze","rgba","nano-banana-3"],sockets:[]},{id:"portrait_hero_rin_valkyrie",displayName:"Seinorin HUD Portrait (Valkyrie Frost Skin)",assetKind:"2d",category:"portrait",path:"art/ui/portrait_hero_rin_valkyrie.png",entityRef:"skin.skin_cryo_valkyrie",license:"CC0-1.0",tags:["portrait","skin","cryo","90s-ova","rgba","nano-banana-3"],sockets:[]},{id:"portrait_hero_rin_phantom",displayName:"Seinorin HUD Portrait (Phantom Zero Skin)",assetKind:"2d",category:"portrait",path:"art/ui/portrait_hero_rin_phantom.png",entityRef:"skin.skin_crimson_phantom",license:"CC0-1.0",tags:["portrait","skin","blaze","90s-ova","rgba","nano-banana-3"],sockets:[]},{id:"icon_meta_hull",displayName:"Aegis Hull Plating Core Lab Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_meta_hull.png",entityRef:"meta_upgrade.meta_hull_plating",license:"CC0-1.0",tags:["icon","meta","defense","rgba","nano-banana-3"],sockets:[]},{id:"icon_meta_damage",displayName:"Ballistic Overclock Core Lab Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_meta_damage.png",entityRef:"meta_upgrade.meta_weapon_calib",license:"CC0-1.0",tags:["icon","meta","offense","rgba","nano-banana-3"],sockets:[]},{id:"icon_meta_dash",displayName:"Phase Thruster Array Core Lab Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_meta_dash.png",entityRef:"meta_upgrade.meta_dash_thrusters",license:"CC0-1.0",tags:["icon","meta","mobility","rgba","nano-banana-3"],sockets:[]},{id:"icon_meta_salvage",displayName:"Salvage Magnet Core Lab Icon",assetKind:"2d",category:"icon",path:"art/ui/icon_meta_salvage.png",entityRef:"meta_upgrade.meta_scrap_salvager",license:"CC0-1.0",tags:["icon","meta","economy","rgba","nano-banana-3"],sockets:[]},{id:"sprite_hero_rin_classic",displayName:"Seinorin 25-Frame HD-2D Sprite Sheet (Classic)",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_hero_rin_classic.png",entityRef:"skin.skin_unit07_classic",license:"CC0-1.0",tags:["sprite","hd2d","8dir","4frame-run","rgba","nano-banana-3"],sockets:[]},{id:"sprite_hero_rin_valkyrie",displayName:"Seinorin 25-Frame HD-2D Sprite Sheet (Valkyrie Frost)",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_hero_rin_valkyrie.png",entityRef:"skin.skin_cryo_valkyrie",license:"CC0-1.0",tags:["sprite","hd2d","8dir","4frame-run","rgba","nano-banana-3"],sockets:[]},{id:"sprite_hero_rin_phantom",displayName:"Seinorin 25-Frame HD-2D Sprite Sheet (Phantom Zero)",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_hero_rin_phantom.png",entityRef:"skin.skin_crimson_phantom",license:"CC0-1.0",tags:["sprite","hd2d","8dir","4frame-run","rgba","nano-banana-3"],sockets:[]},{id:"sprite_enemy_skitter",displayName:"Skitter Spider-Drone HD-2D Sprite",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_enemy_skitter.png",entityRef:"unit.enemy_skitter",license:"CC0-1.0",tags:["sprite","hd2d","enemy","rgba","nano-banana-3"],sockets:[]},{id:"sprite_enemy_kite",displayName:"Kite Interceptor Drone HD-2D Sprite",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_enemy_kite.png",entityRef:"unit.enemy_kite",license:"CC0-1.0",tags:["sprite","hd2d","enemy","rgba","nano-banana-3"],sockets:[]},{id:"sprite_enemy_ram",displayName:"Ram Riot-Charger HD-2D Sprite",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_enemy_ram.png",entityRef:"unit.enemy_ram",license:"CC0-1.0",tags:["sprite","hd2d","enemy","rgba","nano-banana-3"],sockets:[]},{id:"sprite_enemy_warden",displayName:"Warden Enforcer HD-2D Sprite",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_enemy_warden.png",entityRef:"unit.enemy_warden",license:"CC0-1.0",tags:["sprite","hd2d","enemy","rgba","nano-banana-3"],sockets:[]},{id:"sprite_enemy_hollow_blade",displayName:"Hollow Blade Assassin HD-2D Sprite",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_enemy_hollow_blade.png",entityRef:"unit.enemy_hollow_blade",license:"CC0-1.0",tags:["sprite","hd2d","enemy","rgba","nano-banana-3"],sockets:[]},{id:"sprite_enemy_ox_mech",displayName:"Ox Mech Heavy Gunner HD-2D Sprite",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_enemy_ox_mech.png",entityRef:"unit.enemy_ox_mech",license:"CC0-1.0",tags:["sprite","hd2d","enemy","rgba","nano-banana-3"],sockets:[]},{id:"sprite_enemy_sniper",displayName:"Specter Rail-Sniper HD-2D Sprite",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_enemy_sniper.png",entityRef:"unit.enemy_sniper",license:"CC0-1.0",tags:["sprite","hd2d","enemy","rgba","nano-banana-3"],sockets:[]},{id:"sprite_enemy_pyro",displayName:"Cinder Pyro Trooper HD-2D Sprite",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_enemy_pyro.png",entityRef:"unit.enemy_pyro",license:"CC0-1.0",tags:["sprite","hd2d","enemy","rgba","nano-banana-3"],sockets:[]},{id:"sprite_boss_kurogane",displayName:"Kurogane Shogun Boss HD-2D Sprite",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_boss_kurogane.png",entityRef:"unit.boss_kurogane",license:"CC0-1.0",tags:["sprite","hd2d","boss","rgba","nano-banana-3"],sockets:[]},{id:"sprite_boss_vermilion",displayName:"Vermilion Hydra Mech Boss HD-2D Sprite",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_boss_vermilion.png",entityRef:"unit.boss_vermilion",license:"CC0-1.0",tags:["sprite","hd2d","boss","rgba","nano-banana-3"],sockets:[]},{id:"sprite_boss_matriarch",displayName:"The Matriarch Final Boss HD-2D Sprite",assetKind:"2d",category:"sprite",path:"art/sprites/sprite_boss_matriarch.png",entityRef:"unit.boss_matriarch",license:"CC0-1.0",tags:["sprite","hd2d","boss","rgba","nano-banana-3"],sockets:[]},{id:"tex_hero_face_classic",displayName:"Seinorin 3D Face Albedo (Classic)",assetKind:"2d",category:"texture",path:"art/textures/hero/hero_rin_face_classic.png",entityRef:"skin.skin_unit07_classic",license:"CC0-1.0",tags:["texture","hero-3d","nendoroid","face"],sockets:[]},{id:"tex_hero_face_classic_blink",displayName:"Seinorin 3D Face Blink (Classic)",assetKind:"2d",category:"texture",path:"art/textures/hero/hero_rin_face_classic_blink.png",entityRef:"skin.skin_unit07_classic",license:"CC0-1.0",tags:["texture","hero-3d","nendoroid","blink"],sockets:[]},{id:"tex_hero_hair_classic",displayName:"Seinorin 3D Hair Ombre (Classic)",assetKind:"2d",category:"texture",path:"art/textures/hero/hero_rin_hair_classic.png",entityRef:"skin.skin_unit07_classic",license:"CC0-1.0",tags:["texture","hero-3d","nendoroid","hair"],sockets:[]},{id:"tex_hero_dress_classic",displayName:"Seinorin 3D Velvet Dress (Classic)",assetKind:"2d",category:"texture",path:"art/textures/hero/hero_rin_dress_classic.png",entityRef:"skin.skin_unit07_classic",license:"CC0-1.0",tags:["texture","hero-3d","nendoroid","dress"],sockets:[]},{id:"tex_hero_face_valkyrie",displayName:"Seinorin 3D Face Albedo (Valkyrie)",assetKind:"2d",category:"texture",path:"art/textures/hero/hero_rin_face_valkyrie.png",entityRef:"skin.skin_cryo_valkyrie",license:"CC0-1.0",tags:["texture","hero-3d","nendoroid","face"],sockets:[]},{id:"tex_hero_face_valkyrie_blink",displayName:"Seinorin 3D Face Blink (Valkyrie)",assetKind:"2d",category:"texture",path:"art/textures/hero/hero_rin_face_valkyrie_blink.png",entityRef:"skin.skin_cryo_valkyrie",license:"CC0-1.0",tags:["texture","hero-3d","nendoroid","blink"],sockets:[]},{id:"tex_hero_hair_valkyrie",displayName:"Seinorin 3D Hair Ombre (Valkyrie)",assetKind:"2d",category:"texture",path:"art/textures/hero/hero_rin_hair_valkyrie.png",entityRef:"skin.skin_cryo_valkyrie",license:"CC0-1.0",tags:["texture","hero-3d","nendoroid","hair"],sockets:[]},{id:"tex_hero_dress_valkyrie",displayName:"Seinorin 3D Velvet Dress (Valkyrie)",assetKind:"2d",category:"texture",path:"art/textures/hero/hero_rin_dress_valkyrie.png",entityRef:"skin.skin_cryo_valkyrie",license:"CC0-1.0",tags:["texture","hero-3d","nendoroid","dress"],sockets:[]},{id:"tex_hero_face_phantom",displayName:"Seinorin 3D Face Albedo (Phantom)",assetKind:"2d",category:"texture",path:"art/textures/hero/hero_rin_face_phantom.png",entityRef:"skin.skin_crimson_phantom",license:"CC0-1.0",tags:["texture","hero-3d","nendoroid","face"],sockets:[]},{id:"tex_hero_face_phantom_blink",displayName:"Seinorin 3D Face Blink (Phantom)",assetKind:"2d",category:"texture",path:"art/textures/hero/hero_rin_face_phantom_blink.png",entityRef:"skin.skin_crimson_phantom",license:"CC0-1.0",tags:["texture","hero-3d","nendoroid","blink"],sockets:[]},{id:"tex_hero_hair_phantom",displayName:"Seinorin 3D Hair Ombre (Phantom)",assetKind:"2d",category:"texture",path:"art/textures/hero/hero_rin_hair_phantom.png",entityRef:"skin.skin_crimson_phantom",license:"CC0-1.0",tags:["texture","hero-3d","nendoroid","hair"],sockets:[]},{id:"tex_hero_dress_phantom",displayName:"Seinorin 3D Velvet Dress (Phantom)",assetKind:"2d",category:"texture",path:"art/textures/hero/hero_rin_dress_phantom.png",entityRef:"skin.skin_crimson_phantom",license:"CC0-1.0",tags:["texture","hero-3d","nendoroid","dress"],sockets:[]},{id:"mesh_hero_rin",displayName:"Rin (Protagonist 3D Rig)",assetKind:"3d",category:"character",path:"models/mesh_hero_rin.glb",entityRef:"unit.hero_rin",license:"CC0-1.0",tags:["character","player","cel-anime","blender-rig"],sockets:["socket_muzzle","socket_chest","socket_vfx_feet"]},{id:"mesh_enemy_warden",displayName:"Warden Security Android 3D",assetKind:"3d",category:"character",path:"models/mesh_enemy_warden.glb",entityRef:"unit.enemy_warden",license:"CC0-1.0",tags:["enemy","humanoid","cel-anime","blender-rig"],sockets:["socket_muzzle","socket_chest","socket_vfx_feet"]},{id:"mesh_enemy_skitter",displayName:"Skitter 6-Legged Crawler 3D",assetKind:"3d",category:"character",path:"models/mesh_enemy_skitter.glb",entityRef:"unit.enemy_skitter",license:"CC0-1.0",tags:["enemy","spider","cel-anime","blender-rig"],sockets:["socket_muzzle","socket_vfx_feet"]},{id:"mesh_enemy_kite",displayName:"Kite Recon Drone 3D",assetKind:"3d",category:"character",path:"models/mesh_enemy_kite.glb",entityRef:"unit.enemy_kite",license:"CC0-1.0",tags:["enemy","drone","cel-anime","blender-rig"],sockets:["socket_muzzle","socket_vfx_feet"]},{id:"mesh_enemy_ox_mech",displayName:"OX-44 Industrial Loader Mech 3D",assetKind:"3d",category:"character",path:"models/mesh_enemy_ox_mech.glb",entityRef:"unit.enemy_ox_mech",license:"CC0-1.0",tags:["enemy","mech","heavy","cel-anime","blender-rig"],sockets:["socket_muzzle","socket_chest","socket_vfx_feet"]},{id:"mesh_enemy_ram",displayName:"Champion Ram Charger 3D",assetKind:"3d",category:"character",path:"models/mesh_enemy_ram.glb",entityRef:"unit.enemy_ram",license:"CC0-1.0",tags:["enemy","elite","vehicle","cel-anime","blender-rig"],sockets:["socket_muzzle","socket_vfx_feet"]},{id:"mesh_enemy_hollow_blade",displayName:"Hollow Doll Blade Android 3D",assetKind:"3d",category:"character",path:"models/mesh_enemy_hollow_blade.glb",entityRef:"unit.enemy_hollow_blade",license:"CC0-1.0",tags:["enemy","melee","cel-anime","blender-rig"],sockets:["socket_muzzle","socket_chest","socket_vfx_feet"]},{id:"mesh_boss_matriarch",displayName:"THE MATRIARCH Sector Boss 3D",assetKind:"3d",category:"character",path:"models/mesh_boss_matriarch.glb",entityRef:"unit.boss_matriarch",license:"CC0-1.0",tags:["boss","cel-anime","six-arms","blender-rig"],sockets:["socket_muzzle","socket_core","socket_vfx_feet"]},{id:"mesh_prop_crate",displayName:"Military Supply Crate 3D",assetKind:"3d",category:"prop",path:"models/mesh_prop_crate.glb",entityRef:"prop.prop_crate_military",license:"CC0-1.0",tags:["prop","cover","cel-anime"],sockets:["socket_root"]},{id:"mesh_prop_uplink",displayName:"Uplink Relay Terminal 3D",assetKind:"3d",category:"prop",path:"models/mesh_prop_uplink.glb",entityRef:"prop.prop_uplink_terminal",license:"CC0-1.0",tags:["prop","objective","cel-anime"],sockets:["socket_root","socket_beacon"]},{id:"mesh_prop_barrel",displayName:"Pressurized Fuel Barrel 3D",assetKind:"3d",category:"prop",path:"models/mesh_prop_barrel.glb",entityRef:"prop.prop_hazard_barrel",license:"CC0-1.0",tags:["prop","explosive","cel-anime"],sockets:["socket_root","socket_vfx_top"]},{id:"mesh_prop_hydro_vat",displayName:"Hydroponic Bio-Vat 3D",assetKind:"3d",category:"prop",path:"models/mesh_prop_hydro_vat.glb",entityRef:"prop.prop_hydro_vat",license:"CC0-1.0",tags:["prop","hydroponics","cover","cel-anime"],sockets:["socket_root"]},{id:"mesh_enemy_sniper",displayName:"Specter Rail-Sniper 3D",assetKind:"3d",category:"character",path:"models/mesh_enemy_sniper.glb",entityRef:"unit.enemy_sniper",license:"CC0-1.0",tags:["enemy","sniper","arc","cel-anime","blender-rig"],sockets:["socket_muzzle","socket_chest","socket_vfx_feet"]},{id:"mesh_enemy_pyro",displayName:"Cinder Flame-Trooper 3D",assetKind:"3d",category:"character",path:"models/mesh_enemy_pyro.glb",entityRef:"unit.enemy_pyro",license:"CC0-1.0",tags:["enemy","pyro","blaze","heavy","cel-anime","blender-rig"],sockets:["socket_muzzle","socket_chest","socket_vfx_feet"]},{id:"mesh_boss_kurogane",displayName:"KUROGANE Market Shogun Mid-Boss 3D",assetKind:"3d",category:"character",path:"models/mesh_boss_kurogane.glb",entityRef:"unit.boss_kurogane",license:"CC0-1.0",tags:["midboss","shogun","cryo","cel-anime","blender-rig"],sockets:["socket_muzzle","socket_core","socket_laser_L","socket_laser_R","socket_vfx_feet"]},{id:"mesh_boss_vermilion",displayName:"VERMILION Bio-Hydra Mech Mid-Boss 3D",assetKind:"3d",category:"character",path:"models/mesh_boss_vermilion.glb",entityRef:"unit.boss_vermilion",license:"CC0-1.0",tags:["midboss","mech","blaze","quadruped","cel-anime","blender-rig"],sockets:["socket_muzzle","socket_core","socket_laser_L","socket_laser_R","socket_vfx_feet"]}],worldInit:{actors:{matriarch:"alive",operator:"alive",rin:"alive"},stats:{},flags:[],itemsOwned:["hornet_smg"]}}),Kx=Object.freeze({OPERATOR:"operator",MOD_SPREAD_ROUNDS:"mod_spread_rounds",MOD_BLAZE_ROUNDS:"mod_blaze_rounds",MOD_SALT_ROUNDS:"mod_salt_rounds",MOD_CAPACITOR_BANK:"mod_capacitor_bank",MOD_CRYO_CORE:"mod_cryo_core",MOD_VAMP_SIPHON:"mod_vamp_siphon",META_HULL_PLATING:"meta_hull_plating",META_WEAPON_CALIB:"meta_weapon_calib",META_DASH_THRUSTERS:"meta_dash_thrusters",META_SCRAP_SALVAGER:"meta_scrap_salvager",SKILL_ARC:"skill_arc",SKILL_FLARE:"skill_flare",SKILL_OVERDRIVE:"skill_overdrive",SKIN_UNIT07_CLASSIC:"skin_unit07_classic",SKIN_CRYO_VALKYRIE:"skin_cryo_valkyrie",SKIN_CRIMSON_PHANTOM:"skin_crimson_phantom",HERO_RIN:"hero_rin",ENEMY_WARDEN:"enemy_warden",ENEMY_SKITTER:"enemy_skitter",ENEMY_KITE:"enemy_kite",ENEMY_OX_MECH:"enemy_ox_mech",ENEMY_RAM:"enemy_ram",ENEMY_HOLLOW_BLADE:"enemy_hollow_blade",BOSS_MATRIARCH:"boss_matriarch",ENEMY_SNIPER:"enemy_sniper",ENEMY_PYRO:"enemy_pyro",BOSS_KUROGANE:"boss_kurogane",BOSS_VERMILION:"boss_vermilion",HORNET_SMG:"hornet_smg",KESTREL_RIFLE:"kestrel_rifle",BREAKER_SHOTGUN:"breaker_shotgun",LANCE_RAILGUN:"lance_railgun",CRYO_SMG:"cryo_smg",NOVA_LAUNCHER:"nova_launcher",PROP_CRATE_MILITARY:"prop_crate_military",PROP_UPLINK_TERMINAL:"prop_uplink_terminal",PROP_HAZARD_BARREL:"prop_hazard_barrel",PROP_HYDRO_VAT:"prop_hydro_vat",ZONE_TRANSIT:"zone_transit",ZONE_MARKET:"zone_market",ZONE_HYDROPONICS:"zone_hydroponics",ZONE_CORE:"zone_core"}),qx=Object.freeze({B1_TRANSIT_ENTRY:"b1_transit_entry",B1_UPLINK_CLEARED:"b1_uplink_cleared",B2_MARKET_VAULT:"b2_market_vault",B3_HYDRO_RAM_WARNING:"b3_hydro_ram_warning",B2_BOSS_KUROGANE:"b2_boss_kurogane",B3_BOSS_VERMILION:"b3_boss_vermilion",B4_CORE_MATRIARCH:"b4_core_matriarch"}),yu=new Map(gt.entities.map(s=>[s.id,s])),Yx=new Map(gt.storyNodes.map(s=>[s.id,s])),Vo=new Map((gt.assets||[]).map(s=>[s.id,s]));function jx(s){const e=yu.get(s);if(!e)throw new Error(`[KirinoGo] Unknown entity id: ${s}`);return e}function $x(s){const e=String(s).toLowerCase();return gt.entities.filter(t=>t.kind.toLowerCase()===e)}function Zx(s){const e=Yx.get(s);if(!e)throw new Error(`[KirinoGo] Unknown story node id: ${s}`);return e}function vu(s,e){let t=1,n=Number.NEGATIVE_INFINITY,i=!1;const r=String(s).toLowerCase(),a=String(e).toLowerCase();for(const o of gt.elementRelations){const l=o.attacker.toLowerCase()===r,c=o.defender==="*"||o.defender.toLowerCase()===a;l&&c&&(!i||o.priority>=n)&&(t=o.multiplier,n=o.priority,i=!0)}return t}function Jx(){return gt.mechanics}function Qx(){return gt.assets||[]}function ey(s){return Vo.get(s)}function ty(s){const e=yu.get(s),t=e&&e.fields&&typeof e.fields.asset_id=="string"?e.fields.asset_id:void 0;return t&&Vo.has(t)?Vo.get(t):(gt.assets||[]).find(n=>n.entityRef===s||(e?n.entityRef===`${e.kind}.${e.id}`:!1))}const ny=Object.freeze({KIRINO_DB:gt,KIRINO_ENTITY_IDS:Kx,KIRINO_STORY_IDS:qx,getEntity:jx,getEntitiesByKind:$x,getStoryNode:Zx,getElementMultiplier:vu,listMechanics:Jx,listAssets:Qx,getAsset:ey,getAssetForEntity:ty});typeof globalThis<"u"&&(globalThis.KIRINO_DB=gt,globalThis.KirinoGo=ny);const Mu=new Map;for(const s of gt.assets)Mu.set(s.id,`./assets/${s.path}`);function Rt(s){return Mu.get(s)??""}function Ce(s,e,t=0){const n=s.fields[e];return typeof n=="number"?n:t}function We(s,e,t=""){const n=s.fields[e];return typeof n=="string"?n:t}function ah(s,e,t=!1){const n=s.fields[e];return typeof n=="boolean"?n:t}const iy={kinetic:"动能",arc:"电弧",blaze:"灼热",cryo:"极寒"},Ui=gt.entities.filter(s=>s.kind==="weapon").map(s=>({id:s.id,name:s.displayName,slot:Ce(s,"slot",1),element:We(s,"element","kinetic"),fireMode:We(s,"fire_mode","高速连射"),damage:Ce(s,"damage",15),fireRate:Ce(s,"fire_rate",4),pellets:Math.max(1,Math.round(Ce(s,"pellets",1))),spreadDeg:Ce(s,"spread_deg",4),magSize:Math.max(1,Math.round(Ce(s,"mag_size",20))),reloadSec:Ce(s,"reload_sec",1.4),projectileSpeed:Ce(s,"projectile_speed",28),projectileColor:We(s,"projectile_color","#fde047"),slowPct:Ce(s,"slow_pct",0),splashRadiusM:Ce(s,"splash_radius_m",0),iconPath:Rt(We(s,"icon_asset_id"))})).sort((s,e)=>s.slot-e.slot),Cr=gt.entities.filter(s=>s.kind==="skill").map(s=>({id:s.id,name:s.displayName,hotkey:We(s,"hotkey","Q"),element:We(s,"element","arc"),cooldownSec:Ce(s,"cooldown_sec",6),energyCost:Ce(s,"energy_cost",25),damage:Ce(s,"damage",80),radiusM:Ce(s,"radius_m",6),chainTargets:Math.round(Ce(s,"chain_targets",0)),stunSec:Ce(s,"stun_sec",0),duckAudioSec:Ce(s,"duck_audio_sec",.45),iconPath:Rt(We(s,"icon_asset_id"))})),Pr=gt.entities.filter(s=>s.kind==="implant").map(s=>({id:s.id,name:s.displayName,slot:We(s,"slot","weapon_mod"),element:We(s,"element","kinetic"),scrapCost:Math.round(Ce(s,"scrap_cost",100)),damageMult:Ce(s,"damage_mult",1),extraPellets:Math.round(Ce(s,"extra_pellets",0)),spreadBonusDeg:Ce(s,"spread_bonus_deg",0),burnDps:Ce(s,"burn_dps",0),burnDurationSec:Ce(s,"burn_duration_sec",0),armorPen:Ce(s,"armor_pen",0),pierceCount:Math.round(Ce(s,"pierce_count",0)),maxEnergyBonus:Math.round(Ce(s,"max_energy_bonus",0)),cooldownMult:Ce(s,"cooldown_mult",1),slowPct:Ce(s,"slow_pct",0),slowDurationSec:Ce(s,"slow_duration_sec",0),killHealHp:Math.round(Ce(s,"kill_heal_hp",0)),moveSpeedMult:Ce(s,"move_speed_mult",1),iconPath:Rt(We(s,"icon_asset_id"))})),Wo=gt.entities.filter(s=>s.kind==="meta_upgrade").map(s=>({id:s.id,name:s.displayName,category:We(s,"category","core"),accentHex:We(s,"accent_hex","#34d399"),maxRank:Math.max(1,Math.round(Ce(s,"max_rank",4))),baseCoreCost:Math.round(Ce(s,"base_core_cost",25)),costStep:Math.round(Ce(s,"cost_step",20)),bonusMaxHp:Math.round(Ce(s,"bonus_max_hp",0)),bonusDamagePct:Ce(s,"bonus_damage_pct",0),dashCdReductionPct:Ce(s,"dash_cd_reduction_pct",0),dashIframesBonus:Ce(s,"dash_iframes_bonus",0),bonusStartScrap:Math.round(Ce(s,"bonus_start_scrap",0)),bonusScrapPct:Ce(s,"bonus_scrap_pct",0),iconPath:Rt(We(s,"icon_asset_id"))})),Bi=gt.entities.filter(s=>s.kind==="skin").map(s=>{const e=We(s,"sprite_asset_id","sprite_hero_rin_classic");return{id:s.id,name:s.displayName,tagline:We(s,"tagline",""),coreCost:Math.round(Ce(s,"core_cost",0)),outfitHex:We(s,"outfit_hex","#201e29"),hairHex:We(s,"hair_hex","#efedf5"),tipHex:We(s,"tip_hex","#b688f8"),accentHex:We(s,"accent_hex","#7c3aed"),gunHex:We(s,"gun_hex","#39424f"),auraHex:We(s,"aura_hex","#a855f7"),portraitPath:Rt(We(s,"portrait_asset_id")),spriteAssetId:e,spritePath:Rt(e)}}),oh=gt.mechanics.find(s=>s.id==="implant_scrap_medkit"),sy=gt.mechanics.find(s=>s.id==="implant_arc_siphon"),Xn={medkitScrapCost:Math.round(oh?.consumes?.scrap??80),medkitHpHeal:Math.round(oh?.producesResources?.hp??45),arcSiphonEnergy:Math.round(sy?.producesResources?.energy??10)},lh=new Map(gt.entities.filter(s=>s.kind==="unit").map(s=>{const e=We(s,"sprite_asset_id");return[s.id,{id:s.id,name:s.displayName,role:We(s,"role","enemy"),floorTier:Ce(s,"floor_tier",1),isBoss:Ce(s,"is_boss",0)>0,element:We(s,"element","kinetic"),baseHp:Ce(s,"base_hp",80),baseEnergy:Ce(s,"base_energy",100),moveSpeed:Ce(s,"move_speed",3.5),chargeSpeed:Ce(s,"charge_speed",12),firePattern:We(s,"fire_pattern","fan_3_burst"),projectileColor:We(s,"projectile_color","#fde047"),scoreValue:Ce(s,"score_value",150),collisionRadius:Ce(s,"collision_radius",.45),assetId:We(s,"asset_id"),spriteAssetId:e,spritePath:Rt(e),portraitPath:Rt(We(s,"portrait_asset_id")),portraitHurtPath:Rt(We(s,"portrait_hurt_asset_id")),portraitOverdrivePath:Rt(We(s,"portrait_overdrive_asset_id"))}]})),Yn=gt.entities.filter(s=>s.kind==="zone").map(s=>({id:s.id,name:s.displayName,floorIndex:Ce(s,"floor_index",1),ambientHex:We(s,"ambient_hex","#2a3b48"),accentHex:We(s,"accent_hex","#7dd3fc"),fogHex:We(s,"fog_hex","#121a24"),bgmBpm:Ce(s,"bgm_bpm",112),conceptPath:Rt(We(s,"concept_asset_id")),floorAPath:Rt(We(s,"floor_a_asset_id")),floorBPath:Rt(We(s,"floor_b_asset_id")),wallAPath:Rt(We(s,"wall_a_asset_id")),wallBPath:Rt(We(s,"wall_b_asset_id")),signPath:Rt(We(s,"sign_asset_id"))})).sort((s,e)=>s.floorIndex-e.floorIndex),Ir=new Map(gt.entities.filter(s=>s.kind==="prop").map(s=>[s.id,{id:s.id,name:s.displayName,destructible:ah(s,"destructible",!1),blocksBullets:ah(s,"blocks_bullets",!0),hp:Ce(s,"hp",50),explosionDamage:Ce(s,"explosion_damage",140),explosionRadiusM:Ce(s,"explosion_radius_m",3.6),uplinkRadiusM:Ce(s,"uplink_radius_m",4.6),collisionRadius:Ce(s,"collision_radius",.55),assetId:We(s,"asset_id")}]));function Ms(s){return gt.storyNodes.find(t=>t.id===s)?.dialogue[0]?.text??""}function Ss(s,e,t){return Math.round(s*vu(e,t))}function ry(){return gt.assets.filter(s=>s.assetKind==="3d"&&s.category==="prop").map(s=>s.id)}function ay(){return gt.assets.filter(s=>s.assetKind==="2d"&&s.category==="sprite").map(s=>s.id)}const oy={hero_rin:{height:1.8,shadowRadius:.54},enemy_skitter:{height:1.55,shadowRadius:.52},enemy_kite:{height:1.75,shadowRadius:.5,hoverHeight:.55},enemy_ram:{height:2.35,shadowRadius:.72},enemy_warden:{height:2.15,shadowRadius:.56},enemy_hollow_blade:{height:2.1,shadowRadius:.54},enemy_ox_mech:{height:2.85,shadowRadius:.85},enemy_sniper:{height:2.25,shadowRadius:.54},enemy_pyro:{height:2.28,shadowRadius:.62},boss_kurogane:{height:3.35,shadowRadius:.98},boss_vermilion:{height:3.75,shadowRadius:1.15},boss_matriarch:{height:4.15,shadowRadius:1.05,hoverHeight:.45}};class ly{gltfLoader=new nx;texLoader=new lu;props=new Map;sprites=new Map;zoneTextures=new Map;async preloadAll(e){const t=ay(),n=ry(),i=t.length+n.length;let r=0;await Promise.all(t.map(async u=>{const d=Rt(u),f=await this.loadTextureSafe(d);f&&(f.colorSpace=dt,this.sprites.set(u,f)),r++,e?.(`正在加载角色美术资源 (${r}/${i})...`)})),await Promise.all(n.map(async u=>{const d=Rt(u),f=await this.loadGltf(d);this.props.set(u,{assetId:u,scene:f.scene}),r++,e?.(`正在加载场景构件 (${r}/${i})...`)}));const a=Yn[0],o=await this.loadTextureSafe(a.floorAPath),l=await this.loadTextureSafe(a.floorBPath),c=await this.loadTextureSafe(a.wallAPath),h=await this.loadTextureSafe(a.wallBPath);await Promise.all(Yn.map(async u=>{const[d,f,g,x,m]=await Promise.all([this.loadTextureSafe(u.floorAPath),this.loadTextureSafe(u.floorBPath),this.loadTextureSafe(u.wallAPath),this.loadTextureSafe(u.wallBPath),this.loadTextureSafe(u.signPath)]);this.zoneTextures.set(u.id,{floorA:d??o??this.makeFallbackTex("#384448"),floorB:f??l??this.makeFallbackTex("#263136"),wallA:g??c??this.makeFallbackTex("#4a5559"),wallB:x??h??this.makeFallbackTex("#3c464a"),sign:m??null})})),e?.("资源已就绪")}getZoneTextures(e){return this.zoneTextures.get(e)??this.zoneTextures.values().next().value}getSpriteTexture(e){return this.sprites.get(e)??this.makeFallbackTex("#a855f7")}spawnUnitSprite(e,t,n,i){const r=t??e.spriteAssetId,a=this.getSpriteTexture(r),o=e.id==="hero_rin",l=oy[e.id]??{height:e.isBoss?3.5:2.15,shadowRadius:e.collisionRadius*1.15};return Xx(a,{height:l.height,isHeroAtlas:o,shadowRadius:l.shadowRadius,hoverHeight:l.hoverHeight??0,showFacingRing:o,accentHex:n??"#a855f7",enable3DWeaponOrbiter:o,initialWeaponId:i??"hornet_smg"})}spawnPropModel(e,t=1){const n=this.props.get(e),i=new vt;if(!n){const a=new Xe(new jt(.9,1.1,.9),new zt({color:6583435,roughness:.5,metalness:.3}));return a.position.y=.55,a.castShadow=!0,a.receiveShadow=!0,i.add(a),i}const r=n.scene.clone(!0);return r.scale.setScalar(t),Ox(r),i.add(r),i}loadGltf(e){return new Promise((t,n)=>{this.gltfLoader.load(e,t,void 0,n)})}loadTextureSafe(e){return e?new Promise(t=>{this.texLoader.load(e,n=>t(n),void 0,()=>t(null))}):Promise.resolve(null)}makeFallbackTex(e){const t=document.createElement("canvas");t.width=64,t.height=64;const n=t.getContext("2d");n.fillStyle=e,n.fillRect(0,0,64,64);const i=new mi(t);return i.colorSpace=dt,i}}const Su={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class os{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const cy=new jr(-1,1,1,-1,0,1);class hy extends Mt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}}const uy=new hy;class _l{constructor(e){this._mesh=new Xe(uy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class dy extends os{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ot?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Bs.clone(e.uniforms),this.material=new Ot({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new _l(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ch extends os{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class fy extends os{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class py{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dy(Su),this.copyPass.material.blending=Ln,this.clock=new lp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ch!==void 0&&(a instanceof ch?n=!0:a instanceof fy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class my extends os{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ge}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const gy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ts extends os{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new ge(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new dn(r,a,{type:Dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new dn(r,a,{type:Dn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new dn(r,a,{type:Dn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=gy;this.highPassUniforms=Bs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ot({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Su;this.copyUniforms=Bs.clone(h.uniforms),this.blendMaterial=new Ot({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Pt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ge,this.oldClearAlpha=1,this.basic=new ot,this.fsQuad=new _l(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ts.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ts.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Ot({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Ot({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ts.BlurDirectionX=new le(1,0);ts.BlurDirectionY=new le(0,1);const _y={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class xy extends os{constructor(){super();const e=_y;this.uniforms=Bs.clone(e.uniforms),this.material=new Of({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new _l(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Je.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ph?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_h&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class yy{ctx=null;masterGain=null;duckBus=null;priorityBus=null;noiseBuf=null;bgmTimer=null;bgmStep=0;bgmBpm=112;bgmRootMidi=40;muted=!1;unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e;const t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=18,t.ratio.value=6,t.attack.value=.004,t.release.value=.14,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.72,this.duckBus=this.ctx.createGain(),this.duckBus.gain.value=1,this.priorityBus=this.ctx.createGain(),this.priorityBus.gain.value=1,this.duckBus.connect(t),this.priorityBus.connect(t),t.connect(this.masterGain),this.masterGain.connect(this.ctx.destination);const n=Math.floor(this.ctx.sampleRate*1.5);this.noiseBuf=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let r=0;r<n;r++)i[r]=Math.random()*2-1}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.72,this.ctx.currentTime,.02)}triggerDucking(e=.45,t=.22){if(!this.ctx||!this.duckBus)return;const n=this.ctx.currentTime,i=this.duckBus.gain;i.cancelScheduledValues(n),i.setValueAtTime(i.value,n),i.linearRampToValueAtTime(t,n+.025),i.setValueAtTime(t,n+Math.max(.05,e-.12)),i.exponentialRampToValueAtTime(1,n+e)}playWeapon(e){if(this.unlock(),!this.ctx||!this.duckBus||!this.noiseBuf)return;const t=this.ctx.currentTime;if(e==="hornet_smg")this._osc("sawtooth",340,95,t,.065,.16,this.duckBus),this._noise(t,.05,2200,"bandpass",.14,this.duckBus);else if(e==="kestrel_rifle")this._osc("square",520,120,t,.09,.18,this.duckBus),this._osc("triangle",1180,420,t,.06,.1,this.duckBus),this._noise(t,.07,1600,"highpass",.16,this.duckBus);else if(e==="breaker_shotgun")this._osc("triangle",190,38,t,.2,.34,this.duckBus),this._noise(t,.18,900,"lowpass",.3,this.duckBus),this._noise(t+.015,.12,2600,"bandpass",.14,this.duckBus);else if(e==="lance_railgun"){this._osc("sawtooth",360,1950,t,.085,.18,this.priorityBus??this.duckBus);const n=t+.075;this._osc("sawtooth",260,36,n,.34,.42,this.priorityBus??this.duckBus),this._noise(n,.26,1400,"bandpass",.38,this.priorityBus??this.duckBus),this._osc("sine",1480,1390,n+.02,.38,.1,this.priorityBus??this.duckBus),this._osc("sine",2210,2080,n+.02,.3,.07,this.priorityBus??this.duckBus)}else e==="cryo_smg"?(this._osc("triangle",1680,520,t,.07,.13,this.duckBus),this._osc("sine",2420,1440,t,.055,.08,this.duckBus),this._noise(t,.06,4600,"highpass",.14,this.duckBus)):e==="nova_launcher"&&(this._osc("triangle",175,42,t,.24,.36,this.duckBus),this._osc("sawtooth",310,920,t+.02,.15,.14,this.duckBus),this._noise(t,.22,1150,"bandpass",.28,this.duckBus))}playSkill(e,t=.45){if(this.unlock(),!this.ctx||!this.priorityBus||!this.duckBus)return;const n=this.ctx.currentTime;if(e==="skill_arc")for(let i=0;i<4;i++){const r=i*.045;this._osc("sawtooth",1400-i*180,320,n+r,.08,.15,this.priorityBus),this._noise(n+r,.06,4200,"highpass",.16,this.priorityBus)}else e==="skill_flare"?(this._osc("sine",420,62,n,.35,.32,this.priorityBus),this._noise(n,.32,1100,"lowpass",.32,this.priorityBus)):e==="skill_overdrive"&&(this.triggerDucking(t,.18),this._osc("sine",150,28,n,.55,.55,this.priorityBus),this._osc("sawtooth",640,88,n,.42,.28,this.priorityBus),this._noise(n,.45,750,"lowpass",.4,this.priorityBus),this._osc("triangle",880,1760,n+.04,.35,.16,this.priorityBus))}playHit(e=!1){if(this.unlock(),!this.ctx||!this.duckBus)return;const t=this.ctx.currentTime;this._osc("triangle",e?1240:780,e?620:280,t,.045,.11,this.duckBus)}playExplosion(e=!1){if(this.unlock(),!this.ctx||!this.duckBus)return;const t=this.ctx.currentTime,n=e?.48:.26;this._osc("triangle",e?130:170,26,t,n,e?.38:.24,this.duckBus),this._noise(t,n,e?650:950,"lowpass",e?.34:.22,this.duckBus)}playRadioBeep(){if(this.unlock(),!this.ctx||!this.priorityBus)return;const e=this.ctx.currentTime;this._noise(e,.05,2200,"bandpass",.08,this.priorityBus),this._osc("square",1120,1120,e+.03,.045,.07,this.priorityBus),this._osc("square",1480,1480,e+.09,.06,.07,this.priorityBus)}playDash(){if(this.unlock(),!this.ctx||!this.priorityBus)return;const e=this.ctx.currentTime;this._osc("sine",540,1520,e,.14,.16,this.priorityBus),this._osc("triangle",280,110,e+.03,.14,.12,this.priorityBus),this._noise(e,.15,2200,"highpass",.15,this.priorityBus)}playFootstep(e=0){if(this.muted||!this.ctx||!this.duckBus||!this.noiseBuf)return;const t=this.ctx.currentTime,n=e%2===0?195:225;this._osc("triangle",n,82,t,.032,.042,this.duckBus),this._noise(t,.024,1550+e%2*260,"bandpass",.032,this.duckBus)}playWeaponSwap(){if(this.unlock(),!this.ctx||!this.duckBus||!this.noiseBuf)return;const e=this.ctx.currentTime;this._osc("triangle",520,880,e,.045,.08,this.duckBus),this._osc("sine",1320,1760,e+.035,.055,.06,this.duckBus),this._noise(e,.035,3400,"highpass",.06,this.duckBus)}playReloadStart(){if(this.unlock(),!this.ctx||!this.duckBus||!this.noiseBuf)return;const e=this.ctx.currentTime;this._osc("triangle",640,290,e,.06,.09,this.duckBus),this._noise(e+.02,.05,2600,"bandpass",.08,this.duckBus)}playReloadComplete(){if(this.unlock(),!this.ctx||!this.duckBus)return;const e=this.ctx.currentTime;this._osc("triangle",620,1180,e,.065,.11,this.duckBus),this._osc("sine",1480,1860,e+.045,.08,.08,this.duckBus)}playSniperLock(){if(this.unlock(),!this.ctx||!this.priorityBus)return;const e=this.ctx.currentTime;this._osc("square",1680,1680,e,.045,.08,this.priorityBus),this._osc("sine",2520,2680,e+.08,.075,.09,this.priorityBus)}playImplantInstall(){if(this.unlock(),!this.ctx||!this.priorityBus)return;const e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,i)=>{this._osc("triangle",n,n*1.01,e+i*.055,.16,.14,this.priorityBus)}),this._noise(e,.08,3400,"highpass",.08,this.priorityBus)}playBossPhase2(){if(this.unlock(),!this.ctx||!this.priorityBus)return;this.triggerDucking(.55,.16);const e=this.ctx.currentTime;this._osc("sawtooth",140,32,e,.65,.48,this.priorityBus),this._osc("square",440,880,e+.05,.22,.16,this.priorityBus),this._osc("square",440,880,e+.3,.24,.16,this.priorityBus),this._noise(e,.55,900,"lowpass",.34,this.priorityBus)}playLaserCharge(){if(this.unlock(),!this.ctx||!this.priorityBus)return;const e=this.ctx.currentTime;this._osc("sawtooth",210,1480,e,.92,.18,this.priorityBus),this._osc("sine",420,2960,e,.92,.1,this.priorityBus)}playLaserSweep(){if(this.unlock(),!this.ctx||!this.priorityBus)return;this.triggerDucking(.65,.28);const e=this.ctx.currentTime;this._osc("sawtooth",180,115,e,1.35,.28,this.priorityBus),this._osc("square",720,520,e,1.35,.12,this.priorityBus),this._noise(e,1.35,1650,"bandpass",.24,this.priorityBus)}playKillSlowmo(e=!1){if(this.unlock(),!this.ctx||!this.priorityBus)return;this.triggerDucking(e?.75:.3,.18);const t=this.ctx.currentTime;this._osc("sine",e?120:160,22,t,e?.72:.32,e?.55:.38,this.priorityBus),this._noise(t,e?.6:.22,620,"lowpass",e?.42:.24,this.priorityBus)}startZoneBgm(e,t=112){this.unlock(),this.stopBgm(),this.bgmBpm=t;const n=[40,38,43,36];this.bgmRootMidi=n[(e-1)%n.length],this.bgmStep=0;const i=60/this.bgmBpm/4*1e3,r=[0,0,12,0,7,0,10,7,0,0,12,0,3,5,7,10];this.bgmTimer=window.setInterval(()=>{if(!this.ctx||!this.duckBus||this.muted)return;const a=this.ctx.currentTime,o=this.bgmStep%16,l=r[o],c=440*Math.pow(2,(this.bgmRootMidi+l-69)/12);this._bassNote(c,a,i/1e3*.82,o%4===0?.14:.09),(o%4===0||o===14)&&this._osc("sine",118,38,a,.11,.18,this.duckBus),(o===4||o===12)&&this._noise(a,.085,2100,"bandpass",.1,this.duckBus),o%2===1&&this._noise(a,.025,7200,"highpass",.04,this.duckBus),this.bgmStep++},i)}stopBgm(){this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}_bassNote(e,t,n,i){if(!this.ctx||!this.duckBus)return;const r=this.ctx.createOscillator(),a=this.ctx.createBiquadFilter(),o=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(e,t),a.type="lowpass",a.frequency.setValueAtTime(e*4.5,t),a.frequency.exponentialRampToValueAtTime(e*1.4,t+n),a.Q.value=3.2,o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(i,t+.008),o.gain.exponentialRampToValueAtTime(.001,t+n),r.connect(a),a.connect(o),o.connect(this.duckBus),r.start(t),r.stop(t+n+.02)}_osc(e,t,n,i,r,a,o){if(!this.ctx)return;const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=e,l.frequency.setValueAtTime(Math.max(20,t),i),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),i+r),c.gain.setValueAtTime(a,i),c.gain.exponentialRampToValueAtTime(.001,i+r),l.connect(c),c.connect(o),l.start(i),l.stop(i+r+.02)}_noise(e,t,n,i,r,a){if(!this.ctx||!this.noiseBuf)return;const o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type=i,l.frequency.setValueAtTime(n,e);const c=this.ctx.createGain();c.gain.setValueAtTime(r,e),c.gain.exponentialRampToValueAtTime(.001,e+t),o.connect(l),l.connect(c),c.connect(a),o.start(e),o.stop(e+t+.02)}}let Wa=null;function vy(){if(Wa)return Wa;const s=128,e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=s*.5,i=s*.5,r=t.createRadialGradient(n,i,4,n,i,s*.46);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,245,180,0.92)"),r.addColorStop(.75,"rgba(255,190,60,0.38)"),r.addColorStop(1,"rgba(255,140,0,0)"),t.fillStyle=r,t.fillRect(0,0,s,s);const a=8;t.beginPath();for(let l=0;l<a*2;l++){const c=l%2===0?l%4===0?s*.47:s*.35:s*.13,h=l/(a*2)*Math.PI*2,u=n+Math.cos(h)*c,d=i+Math.sin(h)*c;l===0?t.moveTo(u,d):t.lineTo(u,d)}t.closePath(),t.fillStyle="#ffffff",t.fill(),t.lineWidth=3.5,t.strokeStyle="#111318",t.stroke();const o=new mi(e);return o.colorSpace=dt,o.needsUpdate=!0,Wa=o,o}function bs(s=12616956,e=16007006){const t=new vt;t.visible=!1;const n=new gn(.11,.11,1,10,1,!0);n.rotateX(Math.PI/2),n.translate(0,0,.5);const i=new gn(.32,.32,1,12,1,!0);i.rotateX(Math.PI/2),i.translate(0,0,.5);const r=new ot({color:16777215,transparent:!0,opacity:.96,side:_t,depthWrite:!1}),a=new ot({color:s,transparent:!0,opacity:.55,blending:Pt,side:_t,depthWrite:!1}),o=new Xe(n,r),l=new Xe(i,a);return t.add(l,o),{group:t,coreMat:r,auraMat:a,setMode(c,h){if(c==="off"){t.visible=!1;return}if(t.visible=!0,c==="telegraph")o.scale.set(.24,.24,1),l.scale.set(.3,.3,1),r.color.setHex(e),r.opacity=.5+.45*Math.abs(Math.sin(h*18)),a.color.setHex(e),a.opacity=.22+.22*Math.abs(Math.sin(h*18));else{const u=1+Math.sin(h*34)*.18;o.scale.set(u,u,1),l.scale.set(u*1.18,u*1.18,1),r.color.setHex(16777215),r.opacity=.98,a.color.setHex(s),a.opacity=.65}},setPose(c,h,u){t.position.copy(c),t.rotation.set(0,h,0),t.scale.set(1,1,Math.max(.5,u))},dispose(){n.dispose(),i.dispose(),r.dispose(),a.dispose()}}}function My(){const s=new pn(1.45,11.5);s.rotateX(-Math.PI/2),s.translate(0,.08,5.75);const e=new ot({color:16436245,transparent:!0,opacity:.34,side:_t,depthWrite:!1}),t=new Xe(s,e);return t.visible=!1,t}function Sy(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function by(s,e,t){const n=Sy(e+s.floorIndex*7919),i=new vt,r=s.floorIndex===4,a=s.floorIndex===2||s.floorIndex===3,o=r?[{id:0,x:0,z:0,w:12,d:12,job:"start",discovered:!0,cleared:!0},{id:1,x:0,z:-18,w:16,d:16,job:"uplink",discovered:!1,cleared:!1},{id:2,x:0,z:-42,w:24,d:20,job:"boss",discovered:!1,cleared:!1},{id:3,x:0,z:-62,w:12,d:12,job:"lift",discovered:!1,cleared:!0}]:a?[{id:0,x:0,z:0,w:12,d:12,job:"start",discovered:!0,cleared:!0},{id:1,x:0,z:-18,w:16,d:16,job:"combat",discovered:!1,cleared:!1},{id:2,x:20,z:-18,w:16,d:16,job:"uplink",discovered:!1,cleared:!1},{id:3,x:-20,z:-18,w:16,d:12,job:"vault",discovered:!1,cleared:!1},{id:4,x:20,z:-40,w:20,d:20,job:"boss",discovered:!1,cleared:!1},{id:5,x:20,z:-60,w:12,d:12,job:"lift",discovered:!1,cleared:!0}]:[{id:0,x:0,z:0,w:12,d:12,job:"start",discovered:!0,cleared:!0},{id:1,x:0,z:-18,w:16,d:16,job:"combat",discovered:!1,cleared:!1},{id:2,x:20+(n()>.5?2:0),z:-18,w:16,d:16,job:"uplink",discovered:!1,cleared:!1},{id:3,x:-20,z:-18,w:16,d:12,job:"vault",discovered:!1,cleared:!1},{id:4,x:20,z:-38,w:16,d:16,job:"combat",discovered:!1,cleared:!1},{id:5,x:20,z:-56,w:12,d:12,job:"lift",discovered:!1,cleared:!0}],l=r?[[0,1],[1,2],[2,3]]:[[0,1],[1,2],[1,3],[2,4],[4,5]],c=[],h=4;for(const[O,ie]of l){const C=o[O],q=o[ie];if(Math.abs(C.x-q.x)<4){const L=Math.round((C.x+q.x)*.5/2)*2,k=Math.min(C.z,q.z),J=Math.max(C.z,q.z);c.push({x:L,z:(k+J)*.5,w:h,d:J-k})}else{const L=Math.min(C.x,q.x),k=Math.max(C.x,q.x);c.push({x:(L+k)*.5,z:C.z,w:k-L,d:h})}}const u=t.getZoneTextures(s.id),d=new ge(s.accentHex),f=ih(u.wallA,u.wallB,{repeatX:.5,repeatY:.55,roughness:.84,metalness:.22,brightnessLift:1.24,tintHex:"#dde8f5",bumpScale:.025});za(f);const g=new zt({color:new ge(s.fogHex).lerp(new ge("#1d2638"),.58),roughness:.42,metalness:.62});za(g);const x=new zt({color:new ge(s.ambientHex).lerp(d,.32),emissive:d,emissiveIntensity:.16,roughness:.18,metalness:.25,transparent:!0,opacity:.28,depthWrite:!1}),m=new zt({color:d,emissive:d,emissiveIntensity:1.55,roughness:.22,metalness:.1}),p=[...o,...c],y=ih(u.floorA,u.floorB,{repeatX:1,repeatY:1,roughness:.88,metalness:.16,brightnessLift:1.24,tintHex:"#e6eef8",bumpScale:.02}),v=2;let _=1/0,b=-1/0,E=1/0,A=-1/0;for(const O of p)_=Math.min(_,Math.floor((O.x-O.w*.5)/v)-1),b=Math.max(b,Math.ceil((O.x+O.w*.5)/v)+1),E=Math.min(E,Math.floor((O.z-O.d*.5)/v)-1),A=Math.max(A,Math.ceil((O.z+O.d*.5)/v)+1);const I=(O,ie)=>{const C=(O+.5)*v,q=(ie+.5)*v;for(const L of p)if(C>=L.x-L.w*.5&&C<=L.x+L.w*.5&&q>=L.z-L.d*.5&&q<=L.z+L.d*.5)return!0;return!1},w=[],S=[],N=[],H=[],z=8;let V=0;for(let O=E;O<=A;O++)for(let ie=_;ie<=b;ie++){if(!I(ie,O))continue;const C=ie*v,q=(ie+1)*v,L=O*v,k=(O+1)*v;w.push(C,0,L,C,0,k,q,0,k,q,0,L),S.push(0,1,0,0,1,0,0,1,0,0,1,0),N.push(C/z,-L/z,C/z,-k/z,q/z,-k/z,q/z,-L/z);const J=V*4;H.push(J,J+1,J+2,J,J+2,J+3),V++}const $=new Mt;$.setAttribute("position",new nt(w,3)),$.setAttribute("normal",new nt(S,3)),$.setAttribute("uv",new nt(N,2)),$.setIndex(H);const j=new Xe($,y);j.receiveShadow=!0,i.add(j);const Q=new ot({color:d,transparent:!0,opacity:.2,depthWrite:!1,blending:Pt});for(const O of o){const ie=O.w-2.4,C=O.d-2.4,q=.075,L=new Xe(new pn(ie,q),Q);L.rotation.x=-Math.PI/2,L.position.set(O.x,.014,O.z-C*.5),i.add(L);const k=L.clone();k.position.set(O.x,.014,O.z+C*.5),i.add(k);const J=new Xe(new pn(q,C),Q);J.rotation.x=-Math.PI/2,J.position.set(O.x-ie*.5,.014,O.z),i.add(J);const re=J.clone();re.position.set(O.x+ie*.5,.014,O.z),i.add(re)}const G=2.65,ce=.56,me=[],Se=new jt(v,G,v),Ne=new jt(v+.04,.14,v+.04),ze=new jt(v,ce,v*.38),Z=new jt(v,.075,.075),oe=new jt(.075,.075,v),ve=[],he=[],be=[],De=[];for(let O=E;O<=A;O++)for(let ie=_;ie<=b;ie++){if(I(ie,O))continue;let C=!1;for(let Qe=-1;Qe<=1&&!C;Qe++)for(let Ge=-1;Ge<=1&&!C;Ge++)Ge===0&&Qe===0||I(ie+Ge,O+Qe)&&(C=!0);if(!C)continue;const q=(ie+.5)*v,L=(O+.5)*v,k=I(ie,O-1),J=I(ie,O+1),re=I(ie+1,O),Re=I(ie-1,O);k&&!J&&!re&&!Re?(he.push([q,L-v*.31]),be.push([q,ce+.015,L-v*.5-.02])):(ve.push([q,L]),J&&be.push([q,G-.02,L+v*.5+.02]),k&&be.push([q,G-.02,L-v*.5-.02]),re&&De.push([q+v*.5+.02,G-.02,L]),Re&&De.push([q-v*.5-.02,G-.02,L])),me.push({minX:q-v*.5,maxX:q+v*.5,minZ:L-v*.5,maxZ:L+v*.5})}const _e=new ft;if(ve.length>0){const O=new Kn(Se,f,ve.length);O.receiveShadow=!0;const ie=new Kn(Ne,g,ve.length);for(let C=0;C<ve.length;C++){const[q,L]=ve[C];_e.position.set(q,G*.5,L),_e.updateMatrix(),O.setMatrixAt(C,_e.matrix),_e.position.set(q,G+.06,L),_e.updateMatrix(),ie.setMatrixAt(C,_e.matrix)}O.instanceMatrix.needsUpdate=!0,ie.instanceMatrix.needsUpdate=!0,i.add(O,ie)}if(he.length>0){const O=new Kn(ze,x,he.length);O.renderOrder=2;for(let ie=0;ie<he.length;ie++){const[C,q]=he[ie];_e.position.set(C,ce*.5,q),_e.updateMatrix(),O.setMatrixAt(ie,_e.matrix)}O.instanceMatrix.needsUpdate=!0,i.add(O)}if(be.length>0){const O=new Kn(Z,m,be.length);for(let ie=0;ie<be.length;ie++)_e.position.set(be[ie][0],be[ie][1],be[ie][2]),_e.updateMatrix(),O.setMatrixAt(ie,_e.matrix);O.instanceMatrix.needsUpdate=!0,i.add(O)}if(De.length>0){const O=new Kn(oe,m,De.length);for(let ie=0;ie<De.length;ie++)_e.position.set(De[ie][0],De[ie][1],De[ie][2]),_e.updateMatrix(),O.setMatrixAt(ie,_e.matrix);O.instanceMatrix.needsUpdate=!0,i.add(O)}const lt=new zt({color:"#1e293b",roughness:.35,metalness:.72});za(lt);const it=new gn(.18,.24,2.5,8),He=new gn(.2,.2,1.5,8),D=[];for(const O of o){const ie=O.w*.5-.65,C=O.d*.5-.65;for(const q of[-1,1])D.push([O.x+q*ie,O.z-C])}if(D.length>0){const O=new Kn(it,lt,D.length),ie=new Kn(He,m,D.length);for(let C=0;C<D.length;C++){const[q,L]=D[C];_e.position.set(q,1.25,L),_e.updateMatrix(),O.setMatrixAt(C,_e.matrix),_e.position.set(q,1.45,L),_e.updateMatrix(),ie.setMatrixAt(C,_e.matrix)}O.instanceMatrix.needsUpdate=!0,ie.instanceMatrix.needsUpdate=!0,i.add(O,ie)}if(u.sign){const O=new ot({map:u.sign,transparent:!0,alphaTest:.1,side:_t}),ie=new pn(2.5,1.25);for(const C of o)if(C.job==="start"||C.job==="uplink"||C.job==="boss"||C.job==="lift"){const q=new Xe(ie,O);q.position.set(C.x-C.w*.34,1.45,C.z-C.d*.5+.14),i.add(q)}}const pt=[],Oe=Ir.get("prop_crate_military"),ke=Ir.get("prop_uplink_terminal"),we=Ir.get("prop_hazard_barrel"),$e=Ir.get("prop_hydro_vat"),ue=(O,ie,C,q=0)=>{const L=t.spawnPropModel(O.assetId,1);L.position.set(ie,0,C),L.rotation.y=q,i.add(L),pt.push({id:`${O.id}_${pt.length}`,def:O,x:ie,z:C,hp:O.hp,alive:!0,mesh:L})};let R=new P(0,0,-18),M=new P(0,0,-55);for(const O of o)if(O.job==="uplink")R=new P(O.x,0,O.z),ue(ke,O.x,O.z,0),ue(Oe,O.x-4.2,O.z-3.2,.2),ue(Oe,O.x+4.2,O.z+3.2,-.15),ue(we,O.x-4.4,O.z+2.8),ue(we,O.x+4.4,O.z-2.8);else if(O.job==="combat"||O.job==="vault"){const ie=s.floorIndex===3?$e:Oe,C=O.w*.24,q=O.d*.22;ue(ie,O.x-C,O.z-q,.1),ue(ie,O.x+C,O.z+q,-.2),ue(Oe,O.x+C,O.z-q,.35),ue(we,O.x-C+1.5,O.z+q-.8),ue(we,O.x,O.z+.5)}else if(O.job==="boss"){const ie=s.floorIndex===3?$e:Oe;for(const C of[-6.5,6.5])for(const q of[-5.2,5.2])ue(ie,O.x+C,O.z+q);ue(we,O.x-4.5,O.z),ue(we,O.x+4.5,O.z)}else O.job==="lift"&&(M=new P(O.x,0,O.z));const W=ke.uplinkRadiusM,ee=new Zi(W-.16,W,56);ee.rotateX(-Math.PI/2);const X=new ot({color:3718648,transparent:!0,opacity:.85,side:_t,blending:Pt,depthWrite:!1}),B=new Xe(ee,X);B.position.set(R.x,.04,R.z),i.add(B);const te=new ot({color:3718648,transparent:!0,opacity:.14,side:_t,blending:Pt,depthWrite:!1}),ne=new Xe(new gn(W*.24,W*.42,4.4,24,1,!0),te);ne.position.set(R.x,2.2,R.z),i.add(ne);const fe=new Zi(1.72,2.08,40);fe.rotateX(-Math.PI/2);const Pe=new ot({color:16096779,transparent:!0,opacity:.82,side:_t,blending:Pt,depthWrite:!1}),se=new Xe(fe,Pe);se.position.set(M.x,.05,M.z),i.add(se);const de=new ot({color:16096779,transparent:!0,opacity:.16,side:_t,blending:Pt,depthWrite:!1}),Me=new Xe(new gn(1.65,1.95,4.6,28,1,!0),de);Me.position.set(M.x,2.3,M.z),i.add(Me);const Ae=(O,ie,C,q)=>{const L=document.createElement("canvas");L.width=384,L.height=112;const k=L.getContext("2d");k.fillStyle="rgba(10, 16, 28, 0.78)",k.strokeStyle=C,k.lineWidth=4,k.beginPath(),k.roundRect(8,8,368,96,18),k.fill(),k.stroke(),k.fillStyle="#f8fafc",k.font="bold 34px 'PingFang SC','Microsoft YaHei',sans-serif",k.textAlign="center",k.fillText(O,192,52),k.fillStyle=C,k.font="600 22px 'PingFang SC','Microsoft YaHei',sans-serif",k.fillText(ie,192,86);const J=new mi(L);J.colorSpace=dt;const re=new Kh(new il({map:J,transparent:!0,depthWrite:!1}));re.scale.set(2.9,.85,1),re.position.set(q.x,2.9,q.z),i.add(re)};return Ae("中继终端","站入蓝圈同步至 100%","#38bdf8",R),Ae(s.floorIndex<4?`前往 B${s.floorIndex+1} 层电梯`:"最终撤离电梯","同步完成后踏入绿圈","#34d399",M),{seed:e,zone:s,rooms:o,corridors:c,walls:me,props:pt,uplinkPos:R,uplinkRadius:W,liftPos:M,liftRing:se,liftBeam:Me,uplinkRing:B,uplinkBeam:ne,group:i,resolveCircle:(O,ie)=>{let C=!1;for(const q of me){const L=Math.max(q.minX,Math.min(O.x,q.maxX)),k=Math.max(q.minZ,Math.min(O.z,q.maxZ)),J=O.x-L,re=O.z-k,Re=J*J+re*re;if(Re<ie*ie){C=!0;const Ze=Math.sqrt(Re);if(Ze>1e-4){const Qe=ie-Ze;O.x+=J/Ze*Qe,O.z+=re/Ze*Qe}else O.z+=ie}}for(const q of pt){if(!q.alive)continue;const L=ie+q.def.collisionRadius,k=O.x-q.x,J=O.z-q.z,re=k*k+J*J;if(re<L*L){const Re=Math.sqrt(re)||.001,Ze=L-Re;O.x+=k/Re*Ze,O.z+=J/Re*Ze}}return C},pointHitsWall:(O,ie,C=.14)=>{for(const q of me){const L=Math.max(q.minX,Math.min(O,q.maxX)),k=Math.max(q.minZ,Math.min(ie,q.maxZ)),J=O-L,re=ie-k;if(J*J+re*re<C*C)return!0}return!1}}}const hh="nullsector_meta_v04";function Xa(){return{dataCores:60,ranks:{},unlockedSkins:["skin_unit07_classic"],equippedSkinId:"skin_unit07_classic"}}class Ty{state;constructor(){this.state=this.load()}load(){try{const e=window.localStorage.getItem(hh);if(!e)return Xa();const t=JSON.parse(e),n=Xa();return{dataCores:typeof t.dataCores=="number"&&Number.isFinite(t.dataCores)?Math.max(0,Math.round(t.dataCores)):n.dataCores,ranks:t.ranks&&typeof t.ranks=="object"?{...t.ranks}:{},unlockedSkins:Array.isArray(t.unlockedSkins)?Array.from(new Set(["skin_unit07_classic",...t.unlockedSkins])):n.unlockedSkins,equippedSkinId:typeof t.equippedSkinId=="string"&&Bi.some(i=>i.id===t.equippedSkinId)?t.equippedSkinId:n.equippedSkinId}}catch{return Xa()}}save(){try{window.localStorage.setItem(hh,JSON.stringify(this.state))}catch{}}getDataCores(){return this.state.dataCores}addDataCores(e){e<=0||(this.state.dataCores+=Math.round(e),this.save())}getRank(e){return this.state.ranks[e]??0}getUpgradeCost(e){const t=this.getRank(e.id);return e.baseCoreCost+t*e.costStep}buyUpgrade(e){const t=Wo.find(r=>r.id===e);if(!t)return!1;const n=this.getRank(t.id);if(n>=t.maxRank)return!1;const i=this.getUpgradeCost(t);return this.state.dataCores<i?!1:(this.state.dataCores-=i,this.state.ranks[t.id]=n+1,this.save(),!0)}isSkinUnlocked(e){const t=Bi.find(n=>n.id===e);return t?t.coreCost===0||this.state.unlockedSkins.includes(e):!1}getEquippedSkin(){return Bi.find(e=>e.id===this.state.equippedSkinId)??Bi[0]}unlockOrEquipSkin(e){const t=Bi.find(i=>i.id===e);if(!t)return{ok:!1,newlyUnlocked:!1};let n=!1;if(!this.isSkinUnlocked(e)){if(this.state.dataCores<t.coreCost)return{ok:!1,newlyUnlocked:!1};this.state.dataCores-=t.coreCost,this.state.unlockedSkins.push(e),n=!0}return this.state.equippedSkinId=e,this.save(),{ok:!0,newlyUnlocked:n}}getBonuses(){let e=0,t=0,n=0,i=0,r=0,a=0;for(const o of Wo){const l=this.getRank(o.id);l<=0||(e+=o.bonusMaxHp*l,t+=o.bonusDamagePct*l,n+=o.dashCdReductionPct*l,i+=o.dashIframesBonus*l,r+=o.bonusStartScrap*l,a+=o.bonusScrapPct*l)}return{bonusMaxHp:e,bonusDamageMult:1+t,dashCdMult:Math.max(.45,1-n),dashIframesBonus:i,bonusStartScrap:r,scrapGainMult:1+a}}snapshot(){return{dataCores:this.state.dataCores,ranks:{...this.state.ranks},unlockedSkins:[...this.state.unlockedSkins],equippedSkinId:this.state.equippedSkinId}}}function wy(s,e,t){let n=e-s;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return s+n*t}class Ey{canvas;minimapCanvas;minimapCtx;renderer;composer=null;bloomPass=null;scene;camera;assets;audio=new yy;cb;floor=null;floorIndex=1;runSeed=248;hemiLight;ambientLight;keyLight;playerLight;muzzleLight;muzzleFlashSprite;muzzleFlashTimer=0;aimGuideLine;aimGuideMat;objectiveArrow;objectiveArrowMat;ambientMotes;moteOffsets;playerDef;playerRig=null;playerPos=new P(0,0,0);playerAimAngle=0;playerHp=150;playerMaxHp=150;playerEnergy=100;playerMaxEnergy=100;invulnTimer=0;dashTimer=0;dashCooldown=0;dashDirX=0;dashDirZ=1;dashTrailAcc=0;lastMouseMoveMs=0;weaponIdx=0;ammo=[];fireCooldown=0;reloadTimer=0;skillCooldowns=[];installedImplants=new Map;draftChoices=[];draftIsFree=!1;pendingFloorAdvance=null;paused=!1;enemies=[];bullets=[];particles=[];beams=[];afterimages=[];pickups=[];fxGroup=new vt;nextEnemyId=1;uplinkProgress=0;uplinkDone=!1;uplinkSpawnTimer=0;bossAlive=!1;bossDefeated=!1;liftUnlocked=!1;lockedLiftToastCd=0;ramWarningShown=!1;score=0;scrap=0;kills=0;combo=0;comboTimer=0;shake=0;hitstop=0;slowmoTimer=0;slowmoScale=1;keys=new Set;mouseNdc=new le(0,-.15);mouseDown=!1;raycaster=new xp;groundPlane=new qn(new P(0,1,0),0);aimWorld=new P(0,0,3);muted=!1;bulletCorePlayerGeo=new Kr(.075,.34,4,8);bulletHaloPlayerGeo=new Kr(.145,.42,4,8);bulletCoreEnemyGeo=new Is(.125,10,8);bulletHaloEnemyGeo=new Is(.24,12,8);bulletCoreWhiteMat=new ot({color:16777215});particleGeo=new jt(.14,.14,.14);puffGeo=new Is(.17,8,6);casingGeo=new gn(.022,.022,.095,6);pickupGeo=new ul(.24,0);running=!1;ended=!1;lastTime=0;rafId=0;portraitHurtTimer=0;portraitOverdriveTimer=0;meta=new Ty;metaLabOpen=!1;elCrosshair=document.getElementById("custom-crosshair");elTitleHeroImg=document.querySelector(".title-hero-img");elPortraitFrame=document.getElementById("portrait-frame");elPortraitBase=document.getElementById("hud-portrait-base");elPortraitValkyrie=document.getElementById("hud-portrait-valkyrie");elPortraitPhantom=document.getElementById("hud-portrait-phantom");elPortraitHurt=document.getElementById("hud-portrait-hurt");elPortraitOverdrive=document.getElementById("hud-portrait-overdrive");elPortraitTag=document.getElementById("hud-portrait-tag");elDashPill=document.getElementById("hud-dash");elDashStatus=document.getElementById("hud-dash-status");elDamageLayer=document.getElementById("damage-layer");elImplantsHud=document.getElementById("hud-implants");elImplantOverlay=document.getElementById("implant-overlay");elImplantEyebrow=document.getElementById("implant-eyebrow");elImplantTitle=document.getElementById("implant-title");elImplantSubtitle=document.getElementById("implant-subtitle");elImplantScrap=document.getElementById("implant-scrap-val");elImplantCards=document.getElementById("implant-cards");elBtnMedkit=document.getElementById("btn-medkit");elBtnReroll=document.getElementById("btn-reroll");elBtnImplantClose=document.getElementById("btn-implant-close");elMetaOverlay=document.getElementById("meta-overlay");elMetaCoresVal=document.getElementById("meta-cores-val");elMetaUpgradeCards=document.getElementById("meta-upgrade-cards");elMetaSkinCards=document.getElementById("meta-skin-cards");elBtnMetaClose=document.getElementById("btn-meta-close");elScore=document.getElementById("hud-score");elScrap=document.getElementById("hud-scrap");elCores=document.getElementById("hud-cores");elCombo=document.getElementById("hud-combo");elComboMult=document.getElementById("hud-combo-mult");elHpFill=document.getElementById("hud-hp-fill");elHpVal=document.getElementById("hud-hp-val");elEnFill=document.getElementById("hud-en-fill");elEnVal=document.getElementById("hud-en-val");elWeaponIcons=[];elWeaponMode=document.getElementById("hud-weapon-mode");elWeaponName=document.getElementById("hud-weapon-name");elAmmo=document.getElementById("hud-ammo");elAmmoMax=document.getElementById("hud-ammo-max");elReloading=document.getElementById("hud-reloading");elBoss=document.getElementById("hud-boss");elBossName=document.getElementById("hud-boss-name");elBossPct=document.getElementById("hud-boss-pct");elBossFill=document.getElementById("hud-boss-fill");elSkillSlots=[];elWeaponSlots=[];constructor(e,t,n,i){this.canvas=e,this.minimapCanvas=t,this.minimapCtx=t.getContext("2d"),this.assets=n,this.cb=i,this.playerDef=lh.get("hero_rin"),this.bulletCorePlayerGeo.rotateX(Math.PI/2),this.bulletHaloPlayerGeo.rotateX(Math.PI/2),this.renderer=new tx({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=dt,this.renderer.toneMapping=Ko,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=dh,this.scene=new Jd,this.scene.background=new ge("#121a24"),this.scene.fog=new Gr("#121a24",.017),this.scene.add(this.fxGroup),this.camera=new Ft(34,window.innerWidth/window.innerHeight,.5,140),this.camera.position.set(0,9.2,11.4),this.camera.lookAt(0,.82,0),this.hemiLight=new ep(14478591,1909816,.96),this.scene.add(this.hemiLight),this.ambientLight=new rp(10205396,.44),this.scene.add(this.ambientLight),this.keyLight=new cu(16774892,1.42),this.keyLight.position.set(10,21,11),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.keyLight.shadow.bias=-5e-4;const r=this.keyLight.shadow.camera;r.left=-15,r.right=15,r.top=15,r.bottom=-15,this.scene.add(this.keyLight),this.playerLight=new Fo(11032055,7.2,13,1.5),this.scene.add(this.playerLight),this.muzzleLight=new Fo(16638023,0,10,1.7),this.scene.add(this.muzzleLight);const a=new il({map:vy(),color:16777215,transparent:!0,opacity:.96,depthWrite:!1,blending:Pt});this.muzzleFlashSprite=new Kh(a),this.muzzleFlashSprite.visible=!1,this.scene.add(this.muzzleFlashSprite);const o=new Mt().setFromPoints([new P(0,.08,0),new P(0,.08,3.5)]);this.aimGuideMat=new Vr({color:11032055,transparent:!0,opacity:.45,blending:Pt,depthWrite:!1}),this.aimGuideLine=new Os(o,this.aimGuideMat),this.scene.add(this.aimGuideLine);const l=new tu;l.moveTo(0,.42),l.lineTo(-.26,-.18),l.lineTo(0,-.02),l.lineTo(.26,-.18),l.closePath();const c=new dl(l);c.rotateX(Math.PI/2),this.objectiveArrowMat=new ot({color:3718648,transparent:!0,opacity:.9,side:_t,blending:Pt,depthWrite:!1}),this.objectiveArrow=new Xe(c,this.objectiveArrowMat),this.objectiveArrow.position.set(0,.12,1.5),this.scene.add(this.objectiveArrow);const h=36;this.moteOffsets=new Float32Array(h*3);const u=new Float32Array(h*3);for(let g=0;g<h;g++)this.moteOffsets[g*3]=(Math.random()-.5)*24,this.moteOffsets[g*3+1]=.6+Math.random()*4,this.moteOffsets[g*3+2]=(Math.random()-.5)*20,u[g*3]=this.moteOffsets[g*3],u[g*3+1]=this.moteOffsets[g*3+1],u[g*3+2]=this.moteOffsets[g*3+2];const d=new Mt;d.setAttribute("position",new Nt(u,3));const f=new al({color:12891645,map:Fx(),size:.24,transparent:!0,opacity:.42,alphaTest:.02,blending:Pt,depthWrite:!1});this.ambientMotes=new jh(d,f),this.scene.add(this.ambientMotes);try{const g=this.renderer.getContext(),x=g.getExtension("WEBGL_debug_renderer_info"),m=x?String(g.getParameter(x.UNMASKED_RENDERER_WEBGL)??""):"";if(!/swiftshader|llvmpipe|software/i.test(m)){const y=new py(this.renderer);y.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),y.addPass(new my(this.scene,this.camera));const v=new ts(new le(Math.floor(window.innerWidth*.5),Math.floor(window.innerHeight*.5)),.36,.52,.85);y.addPass(v),y.addPass(new xy),this.composer=y,this.bloomPass=v}}catch{this.composer=null,this.bloomPass=null}this.buildStaticHudSlots(),this.bindImplantTerminal(),this.bindMetaLab(),this.bindInput(),this.applyActiveSkin()}renderScene(){this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}startRun(e=1,t=Math.floor(Math.random()*9e3)+100){const n=this.meta.getBonuses();this.runSeed=t,this.score=0,this.scrap=(e>=4?160:60)+n.bonusStartScrap,this.kills=0,this.combo=0,this.comboTimer=0,this.ended=!1,this.paused=!1,this.metaLabOpen=!1,this.pendingFloorAdvance=null,this.hitstop=0,this.slowmoTimer=0,this.slowmoScale=1,this.portraitHurtTimer=0,this.portraitOverdriveTimer=0,this.dashTimer=0,this.dashCooldown=0,this.dashTrailAcc=0,this.playerAimAngle=0,this.installedImplants.clear(),this.elImplantOverlay.classList.add("hidden"),this.elMetaOverlay.classList.add("hidden"),this.elDamageLayer.innerHTML="",this.elCrosshair.classList.remove("hidden"),this.syncImplantHud(),this.playerMaxHp=this.playerDef.baseHp+n.bonusMaxHp,this.playerHp=this.playerMaxHp,this.playerMaxEnergy=this.playerDef.baseEnergy,this.playerEnergy=this.playerMaxEnergy,this.ammo=Ui.map(r=>r.magSize),this.skillCooldowns=Cr.map(()=>0),this.weaponIdx=0,this.reloadTimer=0,this.fireCooldown=0;const i=this.meta.getEquippedSkin();this.playerRig||(this.playerRig=this.assets.spawnUnitSprite(this.playerDef,i.spriteAssetId,i.auraHex,this.currentWeapon().id),this.scene.add(this.playerRig.root)),this.playerRig.setWeapon?.(this.currentWeapon().id),this.applyActiveSkin(),this.audio.unlock(),this.loadFloor(e),this.running||(this.running=!0,this.lastTime=performance.now(),this.rafId=requestAnimationFrame(r=>this.loop(r)))}jumpToFloor(e){!this.running||this.ended||(this.closeImplantShop(!1),this.closeMetaLab(),this.loadFloor(Math.max(1,Math.min(Yn.length,e))))}toggleMute(){return this.muted=!this.muted,this.audio.setMuted(this.muted),this.muted}getDataCores(){return this.meta.getDataCores()}applyActiveSkin(){const e=this.meta.getEquippedSkin();this.playerLight.color.set(e.auraHex),this.aimGuideMat.color.set(e.auraHex),this.elTitleHeroImg&&e.portraitPath&&(this.elTitleHeroImg.src=e.portraitPath),this.playerRig&&this.playerRig.setSpriteTexture(this.assets.getSpriteTexture(e.spriteAssetId),e.auraHex),this.running&&this.syncHud()}openMetaLab(){this.metaLabOpen||(this.running&&!this.ended&&(this.closeImplantShop(!1),this.paused=!0,this.mouseDown=!1,this.keys.clear()),this.metaLabOpen=!0,this.elCrosshair.classList.add("hidden"),this.renderMetaLab(),this.elMetaOverlay.classList.remove("hidden"),this.audio.playRadioBeep())}closeMetaLab(){!this.metaLabOpen&&this.elMetaOverlay.classList.contains("hidden")||(this.metaLabOpen=!1,this.elMetaOverlay.classList.add("hidden"),this.running&&!this.ended&&this.elImplantOverlay.classList.contains("hidden")&&(this.paused=!1,this.elCrosshair.classList.remove("hidden")))}toggleMetaLab(){this.metaLabOpen?this.closeMetaLab():this.openMetaLab()}triggerDash(){if(!this.running||this.ended||this.paused||this.dashCooldown>0||this.dashTimer>0)return!1;let e=0,t=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1);const n=Math.hypot(e,t);n>.01?(this.dashDirX=e/n,this.dashDirZ=t/n,this.playerAimAngle=Math.atan2(this.dashDirX,this.dashDirZ)):(this.dashDirX=Math.sin(this.playerAimAngle),this.dashDirZ=Math.cos(this.playerAimAngle));const i=this.meta.getBonuses(),r=this.meta.getEquippedSkin();return this.dashTimer=.21,this.dashCooldown=1.35*i.dashCdMult,this.dashTrailAcc=0,this.invulnTimer=Math.max(this.invulnTimer,.28+i.dashIframesBonus),this.audio.playDash(),this.playerRig?.flashHit(new ge(r.auraHex).getHex()),this.spawnAfterimage(r.auraHex),this.spawnSparks(this.playerPos.x,.7,this.playerPos.z,r.auraHex,10),this.spawnShockRing(this.playerPos.x,this.playerPos.z,1.65,new ge(r.auraHex).getHex(),.22),this.spawnDamagePop(this.playerPos.x,2,this.playerPos.z,"相位冲刺","chill"),!0}spawnAfterimage(e){if(!this.playerRig)return;const t=this.playerRig.createAfterimage(e);this.fxGroup.add(t),this.afterimages.push({mesh:t,life:.24,maxLife:.24})}getBuildModifiers(){let e=0,t=0,n=1,i=0,r=0,a=0,o=0,l=0,c=1,h=0,u=0,d=0,f=1;for(const g of Pr){const x=this.installedImplants.get(g.id)??0;x<=0||(e+=g.extraPellets*x,t+=g.spreadBonusDeg*x,n*=Math.pow(g.damageMult,x),i+=g.burnDps*x,g.burnDurationSec>r&&(r=g.burnDurationSec),a+=g.armorPen*x,o+=g.pierceCount*x,l+=g.maxEnergyBonus*x,c*=Math.pow(g.cooldownMult,x),h+=g.slowPct*x,g.slowDurationSec>u&&(u=g.slowDurationSec),d+=g.killHealHp*x,f*=Math.pow(g.moveSpeedMult,x))}return{extraPellets:e,spreadBonusDeg:t,damageMult:n,burnDps:i,burnDurationSec:r,armorPen:Math.min(.85,a),extraPierce:o,maxEnergyBonus:l,cooldownMult:Math.max(.45,c),slowPct:Math.min(.65,h),slowDurationSec:u,killHealHp:d,moveSpeedMult:Math.min(1.75,f),hasArcSiphon:(this.installedImplants.get("mod_capacitor_bank")??0)>0}}getInstalledImplants(){return Object.fromEntries(this.installedImplants.entries())}openImplantShop(e=!1,t=null){!this.running||this.ended||(this.closeMetaLab(),this.paused=!0,this.mouseDown=!1,this.keys.clear(),this.draftIsFree=e,this.pendingFloorAdvance=t,this.elCrosshair.classList.add("hidden"),this.rollDraftChoices(),this.renderImplantTerminal(),this.elImplantOverlay.classList.remove("hidden"),this.audio.playRadioBeep())}closeImplantShop(e=!0){if(!this.paused&&this.elImplantOverlay.classList.contains("hidden"))return;this.paused=!1,this.elImplantOverlay.classList.add("hidden"),this.running&&!this.ended&&!this.metaLabOpen&&this.elCrosshair.classList.remove("hidden");const t=this.pendingFloorAdvance;this.pendingFloorAdvance=null,e&&t!==null&&t<=Yn.length&&(this.playerHp=Math.min(this.playerMaxHp,this.playerHp+40),this.loadFloor(t))}toggleImplantShop(){!this.running||this.ended||(this.elImplantOverlay.classList.contains("hidden")?this.openImplantShop(!1,null):this.closeImplantShop(!1))}installImplant(e,t=!1){const n=Pr.find(l=>l.id===e);if(!n||!t&&this.scrap<n.scrapCost)return!1;t||(this.scrap-=n.scrapCost);const i=this.installedImplants.get(n.id)??0;this.installedImplants.set(n.id,i+1);const r=this.getBuildModifiers(),a=this.playerDef.baseEnergy+r.maxEnergyBonus,o=Math.max(0,a-this.playerMaxEnergy);return this.playerMaxEnergy=a,this.playerEnergy=Math.min(this.playerMaxEnergy,this.playerEnergy+o+20),this.audio.playImplantInstall(),this.syncImplantHud(),this.syncHud(),this.cb.onAlert(`已装载「${n.name}」`,`当前叠加 ×${i+1}`,2),!0}getStateSnapshot(){const e=this.enemies.find(t=>t.def.isBoss);return{floorIndex:this.floorIndex,zoneName:this.floor?.zone.name??"",hp:Math.round(this.playerHp),maxHp:Math.round(this.playerMaxHp),energy:Math.round(this.playerEnergy),maxEnergy:Math.round(this.playerMaxEnergy),score:this.score,scrap:this.scrap,dataCores:this.meta.getDataCores(),skinId:this.meta.getEquippedSkin().id,kills:this.kills,enemiesAlive:this.enemies.length,uplinkProgress:Math.round(this.uplinkProgress),liftUnlocked:this.liftUnlocked,weapon:this.currentWeapon().name,weaponSlot:this.weaponIdx+1,dashReady:this.dashCooldown<=0,dashCooldown:Number(this.dashCooldown.toFixed(2)),paused:this.paused,metaLabOpen:this.metaLabOpen,implants:this.getInstalledImplants(),bossName:e?.def.name??"",bossHp:e?Math.round(e.hp):0,bossPhase2:e?.bossPhase2??!1,bossLaserState:e?.laserState??"none"}}currentWeapon(){return Ui[this.weaponIdx]??Ui[0]}loadFloor(e){this.clearDynamicEntities(),this.floor&&this.scene.remove(this.floor.group),this.floorIndex=e;const t=Yn[Math.min(Yn.length-1,Math.max(0,e-1))];this.floor=by(t,this.runSeed,this.assets),this.scene.add(this.floor.group),this.scene.background=new ge(t.fogHex),this.scene.fog=new Gr(t.fogHex,.016),this.hemiLight.color.set(t.accentHex).lerp(new ge("#e8f3ff"),.72),this.hemiLight.groundColor.set(t.fogHex),this.ambientLight.color.set(t.ambientHex).lerp(new ge("#ffffff"),.55),this.ambientMotes.material.color.set(t.accentHex).lerp(new ge("#ffffff"),.45),this.audio.startZoneBgm(t.floorIndex,t.bgmBpm);const n=this.floor.rooms[0];this.playerPos.set(n.x,0,n.z),this.playerRig&&(this.playerRig.root.position.copy(this.playerPos),this.playerRig.updateMotion(.016,{facingAngle:this.playerAimAngle,moving:!1,speedRatio:0,moveX:0,moveZ:0})),this.camera.position.set(n.x,9.2,n.z+11.4),this.camera.lookAt(n.x,.82,n.z-.15),this.uplinkProgress=0,this.uplinkDone=!1,this.uplinkSpawnTimer=0,this.bossAlive=!1,this.bossDefeated=!1,this.liftUnlocked=!1,this.ramWarningShown=!1,this.elBoss.classList.add("hidden"),this.cb.onUplinkProgress(0,!1);for(const a of this.floor.rooms)a.job==="combat"||a.job==="vault"?this.populateCombatRoom(a,t.floorIndex):a.job==="uplink"?(this.spawnEnemy("enemy_warden",a.id,a.x-3.5,a.z-2.5),this.spawnEnemy("enemy_skitter",a.id,a.x+3.5,a.z-2.5),this.spawnEnemy(t.floorIndex>=2?"enemy_sniper":"enemy_pyro",a.id,a.x,a.z-4)):a.job==="boss"&&(t.floorIndex===2?(this.spawnEnemy("boss_kurogane",a.id,a.x,a.z-2.5),this.spawnEnemy("enemy_hollow_blade",a.id,a.x-5.2,a.z-1.5),this.spawnEnemy("enemy_hollow_blade",a.id,a.x+5.2,a.z-1.5)):t.floorIndex===3?(this.spawnEnemy("boss_vermilion",a.id,a.x,a.z-2.5),this.spawnEnemy("enemy_pyro",a.id,a.x-5.4,a.z-1.5),this.spawnEnemy("enemy_pyro",a.id,a.x+5.4,a.z-1.5)):(this.spawnEnemy("boss_matriarch",a.id,a.x,a.z-3.5),this.spawnEnemy("enemy_kite",a.id,a.x-5.5,a.z-2),this.spawnEnemy("enemy_kite",a.id,a.x+5.5,a.z-2)),this.bossAlive=!0);this.cb.onFloorChanged(t),this.cb.onAlert(t.name,t.floorIndex===4?"击破最终首领「母体」":t.floorIndex===3?"占领中继 · 击败「赤炼」":t.floorIndex===2?"占领中继 · 击败「黑钢」":"占领中继终端以开启电梯",2.6);const r=Ms({1:"b1_transit_entry",2:"b2_market_vault",3:"b3_hydro_ram_warning",4:"b4_core_matriarch"}[t.floorIndex]??"b1_transit_entry");r&&(this.audio.playRadioBeep(),this.cb.onRadio(r)),this.syncWeaponHud(),this.syncImplantHud()}populateCombatRoom(e,t){const n={1:["enemy_warden","enemy_skitter","enemy_sniper","enemy_pyro","enemy_kite"],2:["enemy_sniper","enemy_pyro","enemy_hollow_blade","enemy_kite","enemy_warden"],3:["enemy_ram","enemy_ox_mech","enemy_pyro","enemy_sniper","enemy_hollow_blade"],4:["enemy_ox_mech","enemy_pyro","enemy_sniper","enemy_ram","enemy_hollow_blade"]},i=n[t]??n[1],r=e.job==="vault"?4:5;for(let a=0;a<r;a++){const o=a/r*Math.PI*2+.4,l=3.2+a%2*1.6,c=e.x+Math.cos(o)*l,h=e.z+Math.sin(o)*l;this.spawnEnemy(i[a%i.length],e.id,c,h)}}spawnEnemy(e,t,n,i){const r=lh.get(e);if(!r)return null;const a=r.isBoss?1:1+(this.floorIndex-1)*.22,o=Math.round(r.baseHp*a),l=this.assets.spawnUnitSprite(r);l.root.position.set(n,0,i),this.scene.add(l.root);let c;(r.firePattern==="wall_slam_radial"||r.firePattern==="shogun_iaido_barrage")&&(c=My(),this.fxGroup.add(c));let h;r.firePattern==="laser_rail_snipe"&&(h=bs(3718648,3718648),this.fxGroup.add(h.group));let u;if(r.firePattern==="six_arm_spiral_curtain"){const f=bs(12616956,16007006),g=bs(3718648,16007006);this.fxGroup.add(f.group,g.group),u=[f,g]}else if(r.firePattern==="hydra_siege_barrage"){const f=bs(16347926,16436245),g=bs(16007006,16436245);this.fxGroup.add(f.group,g.group),u=[f,g]}const d={id:this.nextEnemyId++,def:r,roomId:t,x:n,z:i,vx:0,vz:0,hp:o,maxHp:o,fireCd:.7+Math.random()*1.1,stunTimer:0,phaseTimer:0,chargeState:"idle",chargeDirX:0,chargeDirZ:1,spiralAngle:0,burnTimer:0,burnDps:0,burnTickAcc:0,slowTimer:0,slowFactor:1,sniperState:"reposition",sniperTimer:.9+Math.random()*.6,sniperAngle:0,sniperBeam:h,flameBurstLeft:0,bossPhase2:!1,laserState:"cooldown",laserTimer:2.2,laserBaseAngle:0,laserSweepDir:1,laserDamageCd:0,laserBeams:u,telegraphLine:c,rig:l};return this.enemies.push(d),d}clearDynamicEntities(){for(const e of this.enemies)this.scene.remove(e.rig.root),e.telegraphLine&&this.fxGroup.remove(e.telegraphLine),e.sniperBeam&&(this.fxGroup.remove(e.sniperBeam.group),e.sniperBeam.dispose()),e.laserBeams&&(this.fxGroup.remove(e.laserBeams[0].group,e.laserBeams[1].group),e.laserBeams[0].dispose(),e.laserBeams[1].dispose());this.enemies=[];for(const e of this.bullets)this.fxGroup.remove(e.mesh);this.bullets=[];for(const e of this.particles)this.fxGroup.remove(e.mesh);this.particles=[];for(const e of this.beams)this.fxGroup.remove(e.mesh);this.beams=[];for(const e of this.afterimages)this.fxGroup.remove(e.mesh),e.mesh.traverse(t=>{const n=t.material;n&&!Array.isArray(n)&&n.dispose()});this.afterimages=[];for(const e of this.pickups)this.fxGroup.remove(e.mesh);this.pickups=[],this.muzzleFlashSprite.visible=!1,this.muzzleLight.intensity=0}loop(e){if(!this.running)return;this.rafId=requestAnimationFrame(i=>this.loop(i));const t=Math.min(.05,(e-this.lastTime)/1e3);if(this.lastTime=e,this.ended||this.paused){this.renderScene();return}if(this.hitstop>0){this.hitstop-=t,this.renderScene();return}let n=t;this.slowmoTimer>0&&(this.slowmoTimer=Math.max(0,this.slowmoTimer-t),n=t*this.slowmoScale,this.slowmoTimer<=0&&(this.slowmoScale=1)),this.update(n),this.renderScene(),this.drawMinimap()}update(e){if(!this.floor||!this.playerRig)return;if(this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-e)),this.dashCooldown>0&&(this.dashCooldown=Math.max(0,this.dashCooldown-e)),this.fireCooldown>0&&(this.fireCooldown-=e),this.portraitHurtTimer>0&&(this.portraitHurtTimer=Math.max(0,this.portraitHurtTimer-e)),this.portraitOverdriveTimer>0&&(this.portraitOverdriveTimer=Math.max(0,this.portraitOverdriveTimer-e)),this.muzzleFlashTimer>0)if(this.muzzleFlashTimer-=e,this.muzzleFlashTimer<=0)this.muzzleFlashSprite.visible=!1,this.muzzleLight.intensity=0,this.elCrosshair.classList.remove("firing");else{const _=this.muzzleFlashTimer/.065;this.muzzleLight.intensity=16*_,this.muzzleFlashSprite.material.opacity=_}this.comboTimer>0&&(this.comboTimer-=e,this.comboTimer<=0&&(this.combo=0));for(let _=0;_<this.skillCooldowns.length;_++)this.skillCooldowns[_]>0&&(this.skillCooldowns[_]=Math.max(0,this.skillCooldowns[_]-e));const t=this.getBuildModifiers();this.playerEnergy=Math.min(this.playerMaxEnergy,this.playerEnergy+e*(7.5+(t.hasArcSiphon?2.5:0))),this.reloadTimer>0&&(this.reloadTimer-=e,this.reloadTimer<=0&&(this.ammo[this.weaponIdx]=this.currentWeapon().magSize,this.audio.playReloadComplete(),this.syncWeaponHud()));let n=!1,i=0,r=0,a=0;if(this.dashTimer>0){this.dashTimer=Math.max(0,this.dashTimer-e);const _=19*Math.min(1.25,t.moveSpeedMult);if(this.playerPos.x+=this.dashDirX*_*e,this.playerPos.z+=this.dashDirZ*_*e,this.floor.resolveCircle(this.playerPos,this.playerDef.collisionRadius),n=!0,i=this.dashDirX,r=this.dashDirZ,a=2,this.dashTrailAcc+=e,this.dashTrailAcc>=.042){this.dashTrailAcc=0;const b=this.meta.getEquippedSkin();this.spawnAfterimage(b.auraHex),this.spawnDustPuff(this.playerPos.x,.25,this.playerPos.z,b.auraHex,2,.72)}}else{let _=0,b=0;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(b-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(b+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(_-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(_+=1),n=_!==0||b!==0,n){const E=Math.hypot(_,b);_/=E,b/=E,i=_,r=b;const A=this.playerDef.moveSpeed*t.moveSpeedMult;a=t.moveSpeedMult,this.playerPos.x+=_*A*e,this.playerPos.z+=b*A*e,this.floor.resolveCircle(this.playerPos,this.playerDef.collisionRadius)}}this.raycaster.setFromCamera(this.mouseNdc,this.camera),this.raycaster.ray.intersectPlane(this.groundPlane,this.aimWorld);const o=this.aimWorld.x-this.playerPos.x,l=this.aimWorld.z-this.playerPos.z,c=this.mouseDown||performance.now()-this.lastMouseMoveMs<420;if(this.dashTimer>0)this.playerAimAngle=Math.atan2(this.dashDirX,this.dashDirZ);else if(c&&o*o+l*l>.04)this.playerAimAngle=Math.atan2(o,l);else if(n){const _=Math.atan2(i,r);this.playerAimAngle=wy(this.playerAimAngle,_,Math.min(1,e*18))}this.playerRig.root.position.copy(this.playerPos),_u.uPlayerPos.value.copy(this.playerPos),this.playerRig.updateMotion(e,{facingAngle:this.playerAimAngle,moving:n,speedRatio:a,moveX:i,moveZ:r,dashing:this.dashTimer>0,reloading:this.reloadTimer>0,onFootstep:_=>{const b=(_%2===0?1:-1)*.16,E=-r*b,A=i*b;this.spawnDustPuff(this.playerPos.x-i*.24+E,.11,this.playerPos.z-r*.24+A,"#e2e8f0",2,.62),this.audio.playFootstep(_)},onRunStart:()=>{this.spawnDustPuff(this.playerPos.x-i*.26,.14,this.playerPos.z-r*.26,"#f1f5f9",3,.78)},onRunStop:()=>{this.spawnDustPuff(this.playerPos.x,.11,this.playerPos.z,"#cbd5e1",3,.68)},onDashLand:()=>{const _=this.meta.getEquippedSkin();this.spawnDustPuff(this.playerPos.x,.14,this.playerPos.z,_.auraHex,5,.92),this.spawnShockRing(this.playerPos.x,this.playerPos.z,1.15,new ge(_.auraHex).getHex(),.2),this.audio.playFootstep(0)}}),this.playerLight.position.set(this.playerPos.x,2.15,this.playerPos.z+1.05);const h=Math.min(5.2,Math.hypot(o,l)),u=c?Math.max(1.8,h):2.2,d=this.aimGuideLine.geometry.attributes.position;d.setXYZ(0,this.playerPos.x+Math.sin(this.playerAimAngle)*.82,.08,this.playerPos.z+Math.cos(this.playerAimAngle)*.82),d.setXYZ(1,this.playerPos.x+Math.sin(this.playerAimAngle)*u,.08,this.playerPos.z+Math.cos(this.playerAimAngle)*u),d.needsUpdate=!0,this.mouseDown&&this.fireCooldown<=0&&this.reloadTimer<=0&&this.firePlayerWeapon();const f=c?Math.max(-.95,Math.min(.95,o*.1)):0,g=c?Math.max(-.85,Math.min(.85,l*.09)):0,x=this.playerPos.x+f,m=this.playerPos.z+11.4+g,p=Math.min(1,e*18);this.camera.position.x+=(x-this.camera.position.x)*p,this.camera.position.z+=(m-this.camera.position.z)*p,this.camera.position.y=9.2,this.shake>0&&(this.shake=Math.max(0,this.shake-e*3.2),this.camera.position.x+=(Math.random()-.5)*this.shake*.72,this.camera.position.z+=(Math.random()-.5)*this.shake*.72),this.camera.lookAt(this.playerPos.x+f*.45,.82,this.playerPos.z-.15+g*.45),this.keyLight.position.set(this.playerPos.x+11,22,this.playerPos.z+10),this.keyLight.target.position.copy(this.playerPos),this.keyLight.target.updateMatrixWorld();const y=this.ambientMotes.geometry.attributes.position,v=performance.now()*.001;for(let _=0;_<y.count;_++){const b=this.moteOffsets[_*3],E=this.moteOffsets[_*3+1],A=this.moteOffsets[_*3+2];y.setXYZ(_,this.playerPos.x+b+Math.sin(v*.6+_)*.55,E+Math.cos(v*.8+_*1.3)*.35,this.playerPos.z+A+Math.cos(v*.5+_*.7)*.55)}y.needsUpdate=!0,this.updateObjectives(e),this.updateEnemies(e),this.updateBullets(e),this.updatePickups(e),this.updateFx(e),this.syncHud()}updateObjectives(e){if(!this.floor)return;const t=this.enemies.find(g=>g.def.isBoss),n=t?.def.name??"扇区首领";for(const g of this.floor.rooms)!g.discovered&&Math.abs(this.playerPos.x-g.x)<g.w*.58&&Math.abs(this.playerPos.z-g.z)<g.d*.58&&(g.discovered=!0,g.job==="uplink"&&!this.uplinkDone?this.cb.onAlert("守卫中继终端","停留在光环内完成同步",2.4):g.job==="boss"&&this.bossAlive?this.floorIndex===2?(this.cb.onAlert("黑钢 · 暗市将军","注意闪避居合突刺路线",2.8),this.audio.playRadioBeep(),this.cb.onRadio(Ms("b2_boss_kurogane"))):this.floorIndex===3?(this.cb.onAlert("赤炼 · 生化九头蛇","小心双肩热能光束扫射",2.8),this.audio.playRadioBeep(),this.cb.onRadio(Ms("b3_boss_vermilion"))):this.cb.onAlert("主脑 · 母体","零号核心封锁已启动",2.8):g.job==="vault"&&this.cb.onAlert("资源金库","肃清守卫获取大量废料",2));if(this.uplinkDone)this.bossAlive?(this.cb.onUplinkProgress(100,!1),this.cb.onObjective(`击败首领「${n}」`)):(this.liftUnlocked=!0,this.cb.onUplinkProgress(100,!1),this.cb.onObjective(this.floorIndex<4?`电梯已开启，前往 B${this.floorIndex+1} 层`:"核心已净化，前往撤离电梯"));else{const x=Math.hypot(this.playerPos.x-this.floor.uplinkPos.x,this.playerPos.z-this.floor.uplinkPos.z)<=this.floor.uplinkRadius,m=this.floor.uplinkRing.material;if(x){this.uplinkProgress=Math.min(100,this.uplinkProgress+e*15.5),m.color.setHex(3462041),m.opacity=.85+Math.sin(performance.now()*.012)*.15;const p=Math.round(this.uplinkProgress);if(this.cb.onUplinkProgress(p,!0),this.cb.onObjective(`中继终端同步中 ${p}%`),this.uplinkSpawnTimer+=e,this.uplinkSpawnTimer>3.6&&this.enemies.length<7){this.uplinkSpawnTimer=0;const y=Math.random()*Math.PI*2,v=this.floor.uplinkPos.x+Math.cos(y)*5.8,_=this.floor.uplinkPos.z+Math.sin(y)*5.2;this.floor.pointHitsWall(v,_,.7)||this.spawnEnemy(this.floorIndex>=2?"enemy_hollow_blade":"enemy_skitter",1,v,_)}this.uplinkProgress>=100&&(this.uplinkDone=!0,m.color.setHex(1096065),m.opacity=.35,this.score+=500,this.scrap+=Math.round(60*this.meta.getBonuses().scrapGainMult),this.meta.addDataCores(15),this.audio.playRadioBeep(),this.cb.onUplinkProgress(100,!1),this.floorIndex===1&&this.cb.onRadio(Ms("b1_uplink_cleared")),this.bossAlive?this.cb.onAlert("中继同步完成 · +15 核心",`击败「${n}」开启电梯`,2.6):(this.liftUnlocked=!0,this.cb.onAlert("中继同步完成 · +15 核心","前往绿色电梯领取免费芯片",2.6)))}else m.color.setHex(3718648),this.cb.onUplinkProgress(Math.round(this.uplinkProgress),this.uplinkProgress>0),this.cb.onObjective(this.bossAlive?`占领中继（${Math.round(this.uplinkProgress)}%）并击败「${n}」`:`前往并占领蓝色中继终端（${Math.round(this.uplinkProgress)}%）`)}const i=this.floor.uplinkBeam.material;i.color.setHex(this.uplinkDone?1096065:3718648),i.opacity=this.uplinkDone?.05:.14+Math.sin(performance.now()*.005)*.04,this.floor.liftRing.material.color.setHex(this.liftUnlocked?3462041:16096779),this.floor.liftRing.rotation.z+=e*(this.liftUnlocked?1.8:.4);const a=this.floor.liftBeam.material;a.color.setHex(this.liftUnlocked?3462041:16096779),a.opacity=this.liftUnlocked?.24+Math.sin(performance.now()*.007)*.08:.09;let o=this.floor.uplinkPos.x,l=this.floor.uplinkPos.z,c=3718648;this.uplinkDone?this.bossAlive&&t?(o=t.x,l=t.z,c=12616956):(o=this.floor.liftPos.x,l=this.floor.liftPos.z,c=3462041):(o=this.floor.uplinkPos.x,l=this.floor.uplinkPos.z,c=3718648);const h=o-this.playerPos.x,u=l-this.playerPos.z;if(Math.hypot(h,u)>3.2){const g=Math.atan2(h,u),x=1.48+Math.sin(performance.now()*.008)*.14;this.objectiveArrow.visible=!0,this.objectiveArrow.position.set(this.playerPos.x+Math.sin(g)*x,.12,this.playerPos.z+Math.cos(g)*x),this.objectiveArrow.rotation.y=g,this.objectiveArrowMat.color.setHex(c)}else this.objectiveArrow.visible=!1;this.lockedLiftToastCd>0&&(this.lockedLiftToastCd-=e);const f=Math.hypot(this.playerPos.x-this.floor.liftPos.x,this.playerPos.z-this.floor.liftPos.z);if(this.liftUnlocked)f<2.05&&(this.floorIndex<Yn.length?this.openImplantShop(!0,this.floorIndex+1):this.finishRun(!0));else if(f<2.2&&this.lockedLiftToastCd<=0){this.lockedLiftToastCd=3.6;const g=this.uplinkDone?`请先击败「${n}」解锁电梯`:`请先沿蓝色箭头占领中继终端（当前 ${Math.round(this.uplinkProgress)}%）`;this.cb.onAlert("电梯尚未解锁",g,2.8)}}firePlayerWeapon(){const e=this.currentWeapon();if(this.ammo[this.weaponIdx]<=0){this.startReload();return}const t=this.getBuildModifiers(),n=this.meta.getBonuses();this.ammo[this.weaponIdx]--,this.fireCooldown=1/e.fireRate,this.audio.playWeapon(e.id),this.playerRig?.triggerAttackKick(e.id==="lance_railgun"||e.id==="nova_launcher"?1.35:.8),this.elCrosshair.classList.add("firing");const i=new P;this.playerRig?this.playerRig.getMuzzleWorldPos(i):i.set(this.playerPos.x+Math.sin(this.playerAimAngle)*.72,.85,this.playerPos.z+Math.cos(this.playerAimAngle)*.72);const r=e.pellets+t.extraPellets,a=e.spreadDeg+t.spreadBonusDeg,o=kh.degToRad(a),l=Math.max(1,Math.round(e.damage*t.damageMult*n.bonusDamageMult)),c=e.id==="lance_railgun",h=e.id==="nova_launcher",u=Math.min(.75,Math.max(e.slowPct,t.slowPct)),d=e.slowPct>0?Math.max(2.4,t.slowDurationSec):t.slowDurationSec,f=e.splashRadiusM,g=t.burnDps>0&&e.element==="kinetic"?"#fb923c":t.slowPct>0&&e.element==="kinetic"?"#67e8f9":t.armorPen>0&&e.element==="kinetic"?"#38bdf8":e.projectileColor,x=c||h?1.45:e.id==="breaker_shotgun"?1.18:.78;this.muzzleFlashSprite.position.set(i.x,Math.max(.75,i.y),i.z),this.muzzleFlashSprite.scale.set(x,x,1);const m=this.muzzleFlashSprite.material;m.color.set(g),m.rotation=Math.random()*Math.PI*2,m.opacity=.96,this.muzzleFlashSprite.visible=!0,this.muzzleLight.color.set(g),this.muzzleLight.position.set(i.x,Math.max(.9,i.y),i.z),this.muzzleLight.intensity=c||h?20:14,this.muzzleFlashTimer=.065,c?(this.shake=Math.max(this.shake,.52),this.hitstop=Math.max(this.hitstop,.025)):h?(this.shake=Math.max(this.shake,.44),this.hitstop=Math.max(this.hitstop,.018)):e.id==="breaker_shotgun"&&(this.shake=Math.max(this.shake,.32));for(let v=0;v<r;v++){const _=r===1?(Math.random()-.5)*o:(v/(r-1)-.5)*o+(Math.random()-.5)*.035,b=this.playerAimAngle+_,E=e.element==="kinetic"&&t.burnDps>0?"blaze":e.element==="kinetic"&&t.slowPct>0?"cryo":e.element;this.spawnBullet({fromPlayer:!0,x:i.x,y:Math.max(.78,i.y),z:i.z,vx:Math.sin(b)*e.projectileSpeed,vz:Math.cos(b)*e.projectileSpeed,damage:l,element:E,color:g,radius:h?.28:c?.24:.15,pierce:h?0:(c?5:0)+t.extraPierce,armorPen:t.armorPen,burnDps:h?Math.max(18,t.burnDps):t.burnDps,burnDuration:h?Math.max(2.8,t.burnDurationSec):t.burnDurationSec,slowPct:u,slowDuration:d,splashRadius:f,life:c?1.1:h?1.05:1.5}),c&&this.spawnBeam(new P(i.x,.9,i.z),new P(i.x+Math.sin(b)*26,.9,i.z+Math.cos(b)*26),12616956,.2)}this.spawnSparks(i.x,i.y,i.z,g,c||h?10:4);const p=new P;this.playerRig?.getEjectWorldPos?this.playerRig.getEjectWorldPos(p):p.copy(i);const y=e.id==="cryo_smg"?"#67e8f9":e.id==="lance_railgun"?"#c084fc":e.id==="nova_launcher"?"#fb923c":"#fbbf24";this.spawnShellCasing(p.x,p.y,p.z,this.playerAimAngle,y),this.ammo[this.weaponIdx]<=0&&this.startReload(),this.syncWeaponHud()}startReload(){this.reloadTimer>0||this.ammo[this.weaponIdx]>=this.currentWeapon().magSize||(this.reloadTimer=this.currentWeapon().reloadSec,this.audio.playReloadStart(),this.syncWeaponHud())}castSkill(e){const t=Cr[e];if(!t||!this.running||this.ended||this.paused||this.skillCooldowns[e]>0||this.playerEnergy<t.energyCost)return;const n=this.getBuildModifiers();this.playerEnergy-=t.energyCost,this.skillCooldowns[e]=t.cooldownSec*n.cooldownMult,this.audio.playSkill(t.id,t.duckAudioSec||.45),this.playerRig?.triggerSkillCast?.(t.id==="skill_overdrive"?.48:.36);const i=t.id==="skill_arc"?3718648:t.id==="skill_flare"?16486972:3462041;if(this.spawnShockRing(this.playerPos.x,this.playerPos.z,2.2,i,.28),this.spawnDustPuff(this.playerPos.x,.16,this.playerPos.z,t.id==="skill_arc"?"#38bdf8":t.id==="skill_flare"?"#fb923c":"#34d399",6,.95),t.id==="skill_arc"){const r=[...this.enemies].filter(o=>Math.hypot(o.x-this.playerPos.x,o.z-this.playerPos.z)<=t.radiusM+4).sort((o,l)=>Math.hypot(o.x-this.playerPos.x,o.z-this.playerPos.z)-Math.hypot(l.x-this.playerPos.x,l.z-this.playerPos.z)).slice(0,Math.max(1,t.chainTargets));let a=new P(this.playerPos.x,1.15,this.playerPos.z);for(const o of r){const l=new P(o.x,1.15,o.z);this.spawnBeam(a,l,3718648,.34),this.damageEnemy(o,Ss(t.damage,t.element,o.def.element),!0,"pierce"),o.stunTimer=Math.max(o.stunTimer,.45),a=l}r.length>0&&n.hasArcSiphon&&(this.playerEnergy=Math.min(this.playerMaxEnergy,this.playerEnergy+Xn.arcSiphonEnergy),this.spawnDamagePop(this.playerPos.x,2,this.playerPos.z,`+${Xn.arcSiphonEnergy} 能量`,"pierce")),this.shake=Math.max(this.shake,.3)}else if(t.id==="skill_flare"){const r=this.playerPos.x+Math.sin(this.playerAimAngle)*Math.min(5.5,Math.hypot(this.aimWorld.x-this.playerPos.x,this.aimWorld.z-this.playerPos.z)),a=this.playerPos.z+Math.cos(this.playerAimAngle)*Math.min(5.5,Math.hypot(this.aimWorld.x-this.playerPos.x,this.aimWorld.z-this.playerPos.z));this.spawnShockRing(r,a,t.radiusM,16486972,.42),this.spawnSparks(r,.8,a,"#fb923c",24);for(const o of[...this.enemies])Math.hypot(o.x-r,o.z-a)<=t.radiusM&&(this.damageEnemy(o,Ss(t.damage,t.element,o.def.element),!0,"burn"),o.stunTimer=Math.max(o.stunTimer,t.stunSec||1.4),o.burnDps=Math.max(o.burnDps,20+n.burnDps),o.burnTimer=Math.max(o.burnTimer,3));this.shake=Math.max(this.shake,.65)}else if(t.id==="skill_overdrive"){this.portraitOverdriveTimer=3.2,this.spawnShockRing(this.playerPos.x,this.playerPos.z,t.radiusM,3462041,.55),this.spawnSparks(this.playerPos.x,1,this.playerPos.z,"#34d399",38);for(let r=this.bullets.length-1;r>=0;r--){const a=this.bullets[r];!a.fromPlayer&&Math.hypot(a.x-this.playerPos.x,a.z-this.playerPos.z)<=t.radiusM+3&&(this.fxGroup.remove(a.mesh),this.bullets.splice(r,1))}for(const r of[...this.enemies])Math.hypot(r.x-this.playerPos.x,r.z-this.playerPos.z)<=t.radiusM&&(this.damageEnemy(r,Ss(t.damage,t.element,r.def.element),!0,"crit"),r.stunTimer=Math.max(r.stunTimer,.9));this.shake=Math.max(this.shake,1),this.hitstop=.05}}updateEnemies(e){if(!this.floor)return;let t=null;for(const n of[...this.enemies]){if(n.def.isBoss&&(t=n),n.burnTimer>0&&(n.burnTimer-=e,n.burnTickAcc+=e,n.burnTickAcc>=.38)){n.burnTickAcc-=.38;const y=Math.max(2,Math.round(n.burnDps*.38));if(this.spawnSparks(n.x,1.1,n.z,"#fb923c",3),n.rig.flashHit(16486972),this.damageEnemy(n,y,!1,"burn"),n.hp<=0)continue}let i=1;n.slowTimer>0&&(n.slowTimer=Math.max(0,n.slowTimer-e),i=n.slowFactor,Math.random()<e*4.5&&this.spawnSparks(n.x,1,n.z,"#67e8f9",1),n.slowTimer<=0&&(n.slowFactor=1));const r=e*(n.slowTimer>0?.72:1),a=this.playerPos.x-n.x,o=this.playerPos.z-n.z,l=Math.hypot(a,o)||.001,c=n.def.isBoss?24:n.def.firePattern==="laser_rail_snipe"?19.5:16.5,h=Math.atan2(a,o);if(l>c){n.rig.updateMotion(e,{facingAngle:h,moving:!1,speedRatio:0,moveX:0,moveZ:0,chilled:n.slowTimer>0,burning:n.burnTimer>0}),n.telegraphLine&&(n.telegraphLine.visible=!1),n.sniperBeam&&n.sniperBeam.setMode("off",0),n.laserBeams&&(n.laserBeams[0].setMode("off",0),n.laserBeams[1].setMode("off",0));continue}if(n.stunTimer>0){n.stunTimer-=e,n.rig.updateMotion(e,{facingAngle:h,moving:!1,speedRatio:0,moveX:0,moveZ:0,chilled:n.slowTimer>0,burning:n.burnTimer>0}),n.telegraphLine&&(n.telegraphLine.visible=!1),n.sniperBeam&&n.sniperBeam.setMode("off",0);continue}const u=n.x,d=n.z,f=new P(n.x,0,n.z);let g=h;if(n.def.firePattern==="wall_slam_radial")if(this.ramWarningShown||(this.ramWarningShown=!0,this.audio.playRadioBeep(),this.cb.onRadio(Ms("b3_hydro_ram_warning"))),n.phaseTimer+=r,n.chargeState==="idle")n.telegraphLine&&(n.telegraphLine.visible=!1),f.x+=a/l*n.def.moveSpeed*i*e,f.z+=o/l*n.def.moveSpeed*i*e,n.phaseTimer>1.7&&(n.chargeState="rev",n.phaseTimer=0,n.chargeDirX=a/l,n.chargeDirZ=o/l,n.rig.triggerAttackKick(1.2));else if(n.chargeState==="rev"){const y=Math.atan2(n.chargeDirX,n.chargeDirZ);if(g=y,n.telegraphLine){n.telegraphLine.visible=!0,n.telegraphLine.position.set(n.x,0,n.z),n.telegraphLine.rotation.y=y;const v=n.telegraphLine.material;v.opacity=.28+.36*Math.abs(Math.sin(n.phaseTimer*22)),v.color.setHex(n.phaseTimer>.45?16007006:16436245)}n.phaseTimer>.72&&(n.chargeState="dash",n.phaseTimer=0)}else n.chargeState==="dash"?(n.telegraphLine&&(n.telegraphLine.visible=!1),g=Math.atan2(n.chargeDirX,n.chargeDirZ),f.x+=n.chargeDirX*n.def.chargeSpeed*i*e,f.z+=n.chargeDirZ*n.def.chargeSpeed*i*e,(this.floor.resolveCircle(f,n.def.collisionRadius)||n.phaseTimer>1.35)&&(n.chargeState="stun",n.phaseTimer=0,n.stunTimer=1.2,this.shake=Math.max(this.shake,.52),this.audio.playExplosion(!1),this.fireRadialBullets(n,14,9.5,16))):(n.telegraphLine&&(n.telegraphLine.visible=!1),n.chargeState="idle",n.phaseTimer=0);else if(n.def.firePattern==="laser_rail_snipe")if(n.phaseTimer+=e,n.sniperTimer-=r,n.sniperState==="reposition"){if(n.sniperBeam?.setMode("off",0),l<6.5)f.x-=a/l*n.def.moveSpeed*i*e,f.z-=o/l*n.def.moveSpeed*i*e;else if(l>11.5)f.x+=a/l*n.def.moveSpeed*i*e,f.z+=o/l*n.def.moveSpeed*i*e;else{const y=n.id%2===0?1:-1;f.x+=-o/l*y*n.def.moveSpeed*.65*i*e,f.z+=a/l*y*n.def.moveSpeed*.65*i*e}n.sniperTimer<=0&&(n.sniperState="lock",n.sniperTimer=1.05,n.sniperAngle=h,n.rig.triggerAttackKick(.9),this.audio.playSniperLock(),this.spawnDamagePop(n.x,2,n.z,"瞄准锁定","pierce"))}else if(n.sniperState==="lock"){n.sniperTimer>.38&&(n.sniperAngle=h),g=n.sniperAngle;const y=n.rig.getMuzzleWorldPos(new P),v=Math.sin(n.sniperAngle),_=Math.cos(n.sniperAngle);let b=20;for(let E=.8;E<=20;E+=.45)if(this.floor.pointHitsWall(y.x+v*E,y.z+_*E,.2)){b=E;break}n.sniperBeam?.setMode("telegraph",n.phaseTimer*1.4),n.sniperBeam?.setPose(y,n.sniperAngle,b),n.sniperTimer<=0&&(n.sniperBeam?.setMode("off",0),n.rig.triggerAttackKick(1.3),this.spawnBullet({fromPlayer:!1,x:y.x,y:y.y,z:y.z,vx:v*36,vz:_*36,damage:22,element:n.def.element,color:"#38bdf8",radius:.19,pierce:0,life:1.2}),this.spawnBeam(y,new P(y.x+v*b,y.y,y.z+_*b),6809849,.24),this.spawnSparks(y.x,y.y,y.z,"#38bdf8",8),this.audio.playWeapon("kestrel_rifle"),n.sniperState="recover",n.sniperTimer=1.4)}else{n.sniperBeam?.setMode("off",0);const y=n.id%2===0?-1:1;f.x+=-o/l*y*n.def.moveSpeed*.55*i*e,f.z+=a/l*y*n.def.moveSpeed*.55*i*e,n.sniperTimer<=0&&(n.sniperState="reposition",n.sniperTimer=1.05)}else if(n.def.firePattern==="shogun_iaido_barrage"){n.phaseTimer+=r;const y=n.hp<n.maxHp*.55;if(y&&!n.bossPhase2&&(n.bossPhase2=!0,this.audio.playBossPhase2(),this.shake=Math.max(this.shake,.72),this.spawnShockRing(n.x,n.z,9.5,3718648,.52),this.spawnDamagePop(n.x,3,n.z,"二阶段 · 霜刃解放","chill"),this.cb.onAlert("黑钢 · 二阶段","极速居合斩与双倍寒冰弹幕",2.6)),n.chargeState==="idle"){n.telegraphLine&&(n.telegraphLine.visible=!1);const v=Math.sin(n.phaseTimer*1.4);if(f.x+=(-o/l*v*.8+a/l*(l>7?.8:-.2))*n.def.moveSpeed*i*e,f.z+=(a/l*v*.8+o/l*(l>7?.8:-.2))*n.def.moveSpeed*i*e,n.fireCd-=r,n.fireCd<=0){n.fireCd=y?.88:1.25,n.rig.triggerAttackKick(1.1);const _=y?9:7,b=y?1.15:.92;for(let E=0;E<_;E++){const A=E/(_-1)-.5,I=h+A*b;this.spawnBullet({fromPlayer:!1,x:n.x+Math.sin(I)*.9,y:1.2,z:n.z+Math.cos(I)*.9,vx:Math.sin(I)*(y?12.2:10.4),vz:Math.cos(I)*(y?12.2:10.4),damage:13,element:n.def.element,color:E%2===0?"#67e8f9":"#38bdf8",radius:.23,pierce:0,life:3})}}n.phaseTimer>(y?2.4:3.2)&&(n.chargeState="rev",n.phaseTimer=0,n.chargeDirX=a/l,n.chargeDirZ=o/l,n.rig.triggerAttackKick(1.25),this.audio.playSniperLock(),this.spawnDamagePop(n.x,2.8,n.z,"居合蓄力！","chill"))}else if(n.chargeState==="rev"){const v=Math.atan2(n.chargeDirX,n.chargeDirZ);if(g=v,n.telegraphLine){n.telegraphLine.visible=!0,n.telegraphLine.position.set(n.x,0,n.z),n.telegraphLine.rotation.y=v;const _=n.telegraphLine.material;_.opacity=.34+.38*Math.abs(Math.sin(n.phaseTimer*24)),_.color.setHex(n.phaseTimer>.42?16007006:3718648)}n.phaseTimer>(y?.55:.72)&&(n.chargeState="dash",n.phaseTimer=0,this.audio.playDash())}else if(n.chargeState==="dash"){n.telegraphLine&&(n.telegraphLine.visible=!1),g=Math.atan2(n.chargeDirX,n.chargeDirZ);const v=(n.def.chargeSpeed||15.5)*(y?1.15:1)*i;f.x+=n.chargeDirX*v*e,f.z+=n.chargeDirZ*v*e,Math.random()<.65&&this.spawnSparks(n.x,1.1,n.z,"#67e8f9",3),(this.floor.resolveCircle(f,n.def.collisionRadius)||n.phaseTimer>.68)&&(n.chargeState="idle",n.phaseTimer=0,this.shake=Math.max(this.shake,.48),this.spawnShockRing(f.x,f.z,4.2,3718648,.34),this.fireRadialBullets(n,y?14:10,y?10.8:9.2,14))}else n.telegraphLine&&(n.telegraphLine.visible=!1),n.chargeState="idle",n.phaseTimer=0}else if(n.def.firePattern==="hydra_siege_barrage"){n.phaseTimer+=e;const y=n.hp<n.maxHp*.55;y&&!n.bossPhase2&&(n.bossPhase2=!0,n.laserState="cooldown",n.laserTimer=.8,this.audio.playBossPhase2(),this.shake=Math.max(this.shake,.85),this.spawnShockRing(n.x,n.z,10.5,16347926,.55),this.spawnDamagePop(n.x,3.1,n.z,"二阶段 · 反应堆过载","burn"),this.cb.onAlert("赤炼 · 核心过载","双联热能光束与熔岩螺旋弹幕",2.8));const v=(n.laserState==="sweep"?.2:1)*i,_=Math.sin(n.phaseTimer*.75);if(f.x+=(-o/l*_+a/l*(l>7.5?.65:-.2))*n.def.moveSpeed*v*e,f.z+=(a/l*_+o/l*(l>7.5?.65:-.2))*n.def.moveSpeed*v*e,n.laserBeams){if(n.laserTimer-=r,n.laserDamageCd>0&&(n.laserDamageCd-=e),n.laserState==="cooldown")n.laserBeams[0].setMode("off",0),n.laserBeams[1].setMode("off",0),n.laserTimer<=0&&(n.laserState="telegraph",n.laserTimer=y?.85:1.05,n.laserBaseAngle=h,n.laserSweepDir=Math.random()<.5?1:-1,this.audio.playLaserCharge(),this.spawnDamagePop(n.x,3,n.z,"热能锁定","burn"));else if(n.laserState==="telegraph"){const b=n.laserBaseAngle-n.laserSweepDir*.78;g=b,this.positionBossLasers(n,b,"telegraph",n.phaseTimer,!1),n.laserTimer<=0&&(n.laserState="sweep",n.laserTimer=y?1.85:1.65,this.audio.playLaserSweep(),this.shake=Math.max(this.shake,.5))}else if(n.laserState==="sweep"){const b=y?1.85:1.65,E=1-Math.max(0,n.laserTimer)/b,A=n.laserBaseAngle+n.laserSweepDir*(-.78+E*1.56);g=A,this.positionBossLasers(n,A,"fire",n.phaseTimer,!0),n.laserTimer<=0&&(n.laserState="cooldown",n.laserTimer=y?2.6:3.8,n.laserBeams[0].setMode("off",0),n.laserBeams[1].setMode("off",0))}}if(n.fireCd-=r,n.fireCd<=0){n.fireCd=n.laserState==="sweep"?.95:y?.52:.78,n.rig.triggerAttackKick(.85),n.spiralAngle+=.42;const b=y?14:10;for(let E=0;E<b;E++){const A=n.spiralAngle+E/b*Math.PI*2;this.spawnBullet({fromPlayer:!1,x:n.x+Math.sin(A)*1.1,y:1.3,z:n.z+Math.cos(A)*1.1,vx:Math.sin(A)*(y?9.6:8.2),vz:Math.cos(A)*(y?9.6:8.2),damage:14,element:n.def.element,color:E%2===0?"#fb923c":"#facc15",radius:.25,pierce:0,life:3.3})}}}else if(n.def.firePattern==="six_arm_spiral_curtain"){n.phaseTimer+=e;const y=n.hp<n.maxHp*.55;y&&!n.bossPhase2&&(n.bossPhase2=!0,n.laserState="cooldown",n.laserTimer=.85,this.audio.playBossPhase2(),this.shake=Math.max(this.shake,.9),this.spawnShockRing(n.x,n.z,11.5,12616956,.55),this.spawnDamagePop(n.x,3.3,n.z,"二阶段 · 圣光超频","boss"),this.cb.onAlert("母体 · 二阶段超频","注意闪避双翼等离子激光扫射",3),this.cb.onRadio("核心护盾已破裂！注意躲避母体的双联扫射光束！"));const v=(n.laserState==="sweep"?.25:1)*i,_=Math.sin(n.phaseTimer*.9);if(f.x+=(-o/l*_+a/l*(l>8?.6:-.3))*n.def.moveSpeed*v*e,f.z+=(a/l*_+o/l*(l>8?.6:-.3))*n.def.moveSpeed*v*e,n.bossPhase2&&n.laserBeams){if(n.laserTimer-=e,n.laserDamageCd>0&&(n.laserDamageCd-=e),n.laserState==="cooldown")n.laserBeams[0].setMode("off",0),n.laserBeams[1].setMode("off",0),n.laserTimer<=0&&(n.laserState="telegraph",n.laserTimer=1.05,n.laserBaseAngle=h,n.laserSweepDir=Math.random()<.5?1:-1,this.audio.playLaserCharge(),this.spawnDamagePop(n.x,3.2,n.z,"激光锁定","boss"));else if(n.laserState==="telegraph"){const b=n.laserBaseAngle-n.laserSweepDir*.92;g=b,this.positionBossLasers(n,b,"telegraph",n.phaseTimer,!1),n.laserTimer<=0&&(n.laserState="sweep",n.laserTimer=2.15,this.audio.playLaserSweep(),this.shake=Math.max(this.shake,.55))}else if(n.laserState==="sweep"){const b=1-Math.max(0,n.laserTimer)/2.15,E=n.laserBaseAngle+n.laserSweepDir*(-.92+b*1.84);g=E,this.positionBossLasers(n,E,"fire",n.phaseTimer,!0),n.laserTimer<=0&&(n.laserState="cooldown",n.laserTimer=3.2,n.laserBeams[0].setMode("off",0),n.laserBeams[1].setMode("off",0))}}if(n.fireCd-=r,n.fireCd<=0){n.fireCd=n.laserState==="sweep"?.65:y?.25:.36,n.spiralAngle+=y?.34:.26;const b=6;for(let E=0;E<b;E++){const A=n.spiralAngle+E/b*Math.PI*2;this.spawnBullet({fromPlayer:!1,x:n.x+Math.sin(A)*1,y:1.45,z:n.z+Math.cos(A)*1,vx:Math.sin(A)*(y?10.5:8.5),vz:Math.cos(A)*(y?10.5:8.5),damage:14,element:n.def.element,color:E%2===0?"#c084fc":"#38bdf8",radius:.24,pierce:0,life:3.4})}}}else{const y=n.def.firePattern==="rush_lunge"||n.def.firePattern==="dash_slash_crescent"?1.6:n.def.firePattern==="flame_cone_sweep"?5:6.4;if(l>y)f.x+=a/l*n.def.moveSpeed*i*e,f.z+=o/l*n.def.moveSpeed*i*e;else{const v=n.id%2===0?1:-1;f.x+=-o/l*v*n.def.moveSpeed*.55*i*e,f.z+=a/l*v*n.def.moveSpeed*.55*i*e}if(n.fireCd-=r,n.fireCd<=0)if(n.rig.triggerAttackKick(1),n.def.firePattern==="flame_cone_sweep"){n.flameBurstLeft<=0&&(n.flameBurstLeft=5);const v=5-n.flameBurstLeft,_=-.38+v/4*.76+(Math.random()-.5)*.08,b=n.rig.getMuzzleWorldPos(new P);for(const E of[-.07,.07]){const A=h+_+E;this.spawnBullet({fromPlayer:!1,x:b.x,y:Math.max(.8,b.y),z:b.z,vx:Math.sin(A)*11.2,vz:Math.cos(A)*11.2,damage:10,element:n.def.element,color:v%2===0?"#fb923c":"#facc15",radius:.24,pierce:0,life:.92})}this.spawnSparks(b.x,b.y,b.z,"#fb923c",3),n.flameBurstLeft--,n.fireCd=n.flameBurstLeft>0?.11:1.55}else if(n.def.firePattern==="fan_3_burst"){n.fireCd=1.45;for(const v of[-.22,0,.22])this.spawnEnemyShot(n,h+v,10.5,11)}else if(n.def.firePattern==="ring_12_orb")n.fireCd=2.1,this.fireRadialBullets(n,12,8.2,12);else if(n.def.firePattern==="heavy_arc_salvo"){n.fireCd=1.8;for(const v of[-.36,-.18,0,.18,.36])this.spawnEnemyShot(n,h+v,9.5,15)}else if(n.def.firePattern==="dash_slash_crescent"){n.fireCd=1.25;for(const v of[-.16,0,.16])this.spawnEnemyShot(n,h+v,12,14)}else n.fireCd=1.3,this.spawnEnemyShot(n,h,9.5,9)}this.floor.resolveCircle(f,n.def.collisionRadius),n.x=f.x,n.z=f.z;const x=n.x-u,m=n.z-d,p=Math.hypot(x,m);n.rig.root.position.set(n.x,0,n.z),n.rig.updateMotion(e,{facingAngle:g,moving:p>.002,speedRatio:Math.min(2,p/Math.max(.001,e*4.5)),moveX:p>.002?x/p:0,moveZ:p>.002?m/p:0,chilled:n.slowTimer>0,burning:n.burnTimer>0}),Math.hypot(n.x-this.playerPos.x,n.z-this.playerPos.z)<n.def.collisionRadius+this.playerDef.collisionRadius&&this.damagePlayer(12)}if(t){this.elBoss.classList.remove("hidden");const n=Math.max(0,Math.round(t.hp/t.maxHp*100));this.elBossName.textContent=t.bossPhase2?`${t.def.name} · 二阶段`:t.def.name,this.elBossPct.textContent=`${n}%`,this.elBossFill.style.width=`${n}%`}else this.elBoss.classList.add("hidden")}positionBossLasers(e,t,n,i,r){if(!e.laserBeams)return;const a=17.5,o=[-.24,.24],l=Math.cos(t)*.72,c=-Math.sin(t)*.72,h=[new P(e.x-l,1.45,e.z-c),new P(e.x+l,1.45,e.z+c)];for(let u=0;u<2;u++){const d=t+o[u],f=e.laserBeams[u],g=Math.sin(d),x=Math.cos(d);let m=a;if(this.floor){for(let p=.8;p<=a;p+=.45)if(this.floor.pointHitsWall(h[u].x+g*p,h[u].z+x*p,.22)){m=p;break}}if(f.setMode(n,i),f.setPose(h[u],d,m),r){Math.random()<.72&&this.spawnSparks(h[u].x+g*m,1.1,h[u].z+x*m,u===0?"#c084fc":"#38bdf8",2);const p=this.playerPos.x-h[u].x,y=this.playerPos.z-h[u].z,v=Math.max(0,Math.min(m,p*g+y*x)),_=h[u].x+g*v,b=h[u].z+x*v;Math.hypot(this.playerPos.x-_,this.playerPos.z-b)<.62&&e.laserDamageCd<=0&&(e.laserDamageCd=.42,this.damagePlayer(16))}}}spawnEnemyShot(e,t,n,i){const r=e.rig.getMuzzleWorldPos(new P);this.spawnBullet({fromPlayer:!1,x:r.x,y:Math.max(.75,r.y),z:r.z,vx:Math.sin(t)*n,vz:Math.cos(t)*n,damage:i,element:e.def.element,color:e.def.projectileColor,radius:.22,pierce:0,life:3.2})}fireRadialBullets(e,t,n,i){for(let r=0;r<t;r++){const a=r/t*Math.PI*2;this.spawnBullet({fromPlayer:!1,x:e.x+Math.sin(a)*.65,y:1,z:e.z+Math.cos(a)*.65,vx:Math.sin(a)*n,vz:Math.cos(a)*n,damage:i,element:e.def.element,color:e.def.projectileColor,radius:.22,pierce:0,life:3.2})}}spawnBullet(e){const t=new vt,n=new Xe(e.fromPlayer?this.bulletCorePlayerGeo:this.bulletCoreEnemyGeo,this.bulletCoreWhiteMat),i=new Xe(e.fromPlayer?this.bulletHaloPlayerGeo:this.bulletHaloEnemyGeo,new ot({color:new ge(e.color),transparent:!0,opacity:e.fromPlayer?.82:.88,blending:Pt,depthWrite:!1}));t.add(n,i),e.fromPlayer&&(t.rotation.y=Math.atan2(e.vx,e.vz),e.radius>=.26&&t.scale.setScalar(1.65)),t.position.set(e.x,e.y,e.z),this.fxGroup.add(t),this.bullets.push({fromPlayer:e.fromPlayer,x:e.x,y:e.y,z:e.z,vx:e.vx,vz:e.vz,damage:e.damage,element:e.element,radius:e.radius,pierce:e.pierce,armorPen:e.armorPen??0,burnDps:e.burnDps??0,burnDuration:e.burnDuration??0,slowPct:e.slowPct??0,slowDuration:e.slowDuration??0,splashRadius:e.splashRadius??0,life:e.life,mesh:t})}updateBullets(e){if(this.floor)for(let t=this.bullets.length-1;t>=0;t--){const n=this.bullets[t];n.x+=n.vx*e,n.z+=n.vz*e,n.life-=e,n.mesh.position.set(n.x,n.y,n.z);let i=n.life<=0||this.floor.pointHitsWall(n.x,n.z,n.radius);if(!i){for(const r of this.floor.props)if(!(!r.alive||!r.def.blocksBullets)&&Math.hypot(n.x-r.x,n.z-r.z)<n.radius+r.def.collisionRadius){i=!0,r.def.destructible&&(r.hp-=n.damage,this.spawnSparks(n.x,n.y,n.z,"#facc15",5),r.hp<=0&&this.detonateBarrel(r));break}}if(!i&&n.fromPlayer){for(const r of[...this.enemies])if(Math.hypot(n.x-r.x,n.z-r.z)<n.radius+r.def.collisionRadius+.14){if(n.splashRadius>0){i=!0;break}let a=Ss(n.damage,n.element,r.def.element);const o=r.def.isBoss||r.def.baseHp>=200,l=n.armorPen>0&&o;l&&(a=Math.round(a*(1+n.armorPen)));const c=n.slowPct>0&&n.element==="cryo",h=l?"pierce":c?"chill":a>n.damage?"crit":"normal";if(this.damageEnemy(r,a,a>n.damage||l,h),n.burnDps>0&&n.burnDuration>0&&r.hp>0&&(r.burnDps=Math.max(r.burnDps,n.burnDps),r.burnTimer=Math.max(r.burnTimer,n.burnDuration)),n.slowPct>0&&n.slowDuration>0&&r.hp>0){const u=r.slowTimer<=0;r.slowTimer=Math.max(r.slowTimer,n.slowDuration),r.slowFactor=Math.min(r.slowFactor,Math.max(.28,1-n.slowPct)),r.rig.flashHit(6809849),u&&this.spawnDamagePop(r.x,1.95,r.z,"冰缓","chill")}if(this.spawnSparks(n.x,n.y,n.z,l?"#38bdf8":c?"#67e8f9":"#fde047",l?7:5),n.pierce>0)n.pierce--;else{i=!0;break}}}else!i&&!n.fromPlayer&&Math.hypot(n.x-this.playerPos.x,n.z-this.playerPos.z)<n.radius+this.playerDef.collisionRadius&&(this.damagePlayer(n.damage),i=!0);i&&(n.fromPlayer&&n.splashRadius>0&&this.detonatePlasmaMortar(n),this.fxGroup.remove(n.mesh),this.bullets.splice(t,1))}}detonatePlasmaMortar(e){this.audio.playExplosion(!0),this.shake=Math.max(this.shake,.52),this.spawnShockRing(e.x,e.z,e.splashRadius,16347926,.38),this.spawnSparks(e.x,.75,e.z,"#fb923c",22);for(const t of[...this.enemies])if(!(t.hp<=0)&&Math.hypot(t.x-e.x,t.z-e.z)<=e.splashRadius+t.def.collisionRadius){let n=Ss(e.damage,e.element,t.def.element);const i=t.def.isBoss||t.def.baseHp>=200;e.armorPen>0&&i&&(n=Math.round(n*(1+e.armorPen))),this.damageEnemy(t,n,!0,"burn"),t.hp>0&&(t.burnDps=Math.max(t.burnDps,e.burnDps||18),t.burnTimer=Math.max(t.burnTimer,e.burnDuration||2.8),e.slowPct>0&&e.slowDuration>0&&(t.slowTimer=Math.max(t.slowTimer,e.slowDuration),t.slowFactor=Math.min(t.slowFactor,Math.max(.28,1-e.slowPct))))}}detonateBarrel(e){e.alive=!1,e.mesh.visible=!1,this.audio.playExplosion(!0),this.shake=Math.max(this.shake,.78),this.hitstop=Math.max(this.hitstop,.035),this.spawnShockRing(e.x,e.z,e.def.explosionRadiusM,16486972,.42),this.spawnSparks(e.x,.8,e.z,"#f97316",26);for(const t of[...this.enemies])Math.hypot(t.x-e.x,t.z-e.z)<=e.def.explosionRadiusM&&this.damageEnemy(t,e.def.explosionDamage,!0,"burn")}damageEnemy(e,t,n,i=n?"crit":"normal"){if(e.hp<=0)return;e.hp-=t,i!=="burn"&&(e.rig.flashHit(i==="pierce"?3718648:i==="chill"?6809849:16777215),e.rig.triggerHurt?.(e.x-this.playerPos.x,e.z-this.playerPos.z)),this.audio.playHit(n);const r=i==="burn"?`灼烧 ${t}`:i==="chill"?`冰缓 ${t}`:i==="pierce"?`${t} 穿甲`:n?`${t}!`:`${t}`;if(this.spawnDamagePop(e.x,e.def.isBoss?2.8:1.7,e.z,r,i),e.hp>0)return;const a=this.enemies.indexOf(e);a!==-1&&this.enemies.splice(a,1),this.scene.remove(e.rig.root),e.telegraphLine&&this.fxGroup.remove(e.telegraphLine),e.sniperBeam&&(this.fxGroup.remove(e.sniperBeam.group),e.sniperBeam.dispose()),e.laserBeams&&(this.fxGroup.remove(e.laserBeams[0].group,e.laserBeams[1].group),e.laserBeams[0].dispose(),e.laserBeams[1].dispose()),this.kills++,this.combo++,this.comboTimer=4.5;const o=Math.min(15,Math.max(1,this.combo));this.score+=e.def.scoreValue*o,this.playerEnergy=Math.min(this.playerMaxEnergy,this.playerEnergy+12);const l=this.getBuildModifiers().killHealHp;l>0&&this.playerHp<this.playerMaxHp&&(this.playerHp=Math.min(this.playerMaxHp,this.playerHp+l),this.spawnSparks(this.playerPos.x,1.1,this.playerPos.z,"#34d399",6),this.spawnDamagePop(this.playerPos.x,2,this.playerPos.z,`+${l} 生命`,"heal"));const c=e.def.baseHp>=200;if(this.audio.playExplosion(e.def.isBoss||c),this.shake=Math.max(this.shake,e.def.isBoss?1.15:c?.55:.22),this.spawnSparks(e.x,.9,e.z,e.def.projectileColor,e.def.isBoss?52:c?24:12),e.def.firePattern==="flame_cone_sweep"){this.spawnShockRing(e.x,e.z,3.2,16347926,.4),this.spawnSparks(e.x,1,e.z,"#f97316",24),this.spawnDamagePop(e.x,2.1,e.z,"燃料罐引爆！","burn");for(const d of[...this.enemies])d.hp>0&&Math.hypot(d.x-e.x,d.z-e.z)<=3.2+d.def.collisionRadius&&(this.damageEnemy(d,65,!0,"burn"),d.hp>0&&(d.burnDps=Math.max(d.burnDps,18),d.burnTimer=Math.max(d.burnTimer,2.5)))}e.def.isBoss?(this.hitstop=.085,this.slowmoTimer=.62,this.slowmoScale=.14,this.audio.playKillSlowmo(!0),this.spawnShockRing(e.x,e.z,14,12616956,.72),this.spawnShockRing(e.x,e.z,9.5,3718648,.52)):c?(this.hitstop=.045,this.slowmoTimer=.24,this.slowmoScale=.22,this.audio.playKillSlowmo(!1),this.spawnShockRing(e.x,e.z,4.5,16436245,.36)):this.combo>=4&&this.combo%4===0&&(this.hitstop=Math.max(this.hitstop,.032));const h=e.def.isBoss?e.def.role==="midboss"?25:50:c?6:2;this.meta.addDataCores(h);const u=e.def.isBoss?160:c?65:28;this.spawnPickup(e.x,e.z,Math.random()<.22?"med":"scrap",u),e.def.isBoss&&(this.bossAlive=!1,this.bossDefeated=!0,this.liftUnlocked=!0,this.spawnDamagePop(e.x,3,e.z,`+${h} 数据核心`,"pierce"),this.cb.onAlert(`已击破「${e.def.name}」 · +${h} 核心`,this.floorIndex<Yn.length?`电梯已开启，前往 B${this.floorIndex+1} 层`:"步入撤离电梯即可完成本次行动",3.6))}spawnDamagePop(e,t,n,i,r){this.elDamageLayer.childElementCount>26&&this.elDamageLayer.firstElementChild?.remove();const a=new P(e,t,n).project(this.camera);if(a.z>1)return;const o=(a.x*.5+.5)*window.innerWidth+(Math.random()-.5)*24,l=(-a.y*.5+.5)*window.innerHeight+(Math.random()-.5)*14,c=document.createElement("div");c.className=r==="normal"?"dmg-pop":`dmg-pop ${r}`,c.textContent=i,c.style.left=`${o}px`,c.style.top=`${l}px`,this.elDamageLayer.appendChild(c),window.setTimeout(()=>c.remove(),680)}damagePlayer(e){this.invulnTimer>0||this.ended||(this.playerHp=Math.max(0,this.playerHp-e),this.invulnTimer=.55,this.portraitHurtTimer=.85,this.combo=0,this.shake=Math.max(this.shake,.5),this.playerRig?.flashHit(16007006),this.playerRig?.triggerHurt?.(Math.sin(this.playerAimAngle),Math.cos(this.playerAimAngle)),this.audio.playExplosion(!1),this.spawnSparks(this.playerPos.x,1,this.playerPos.z,"#f43f5e",10),this.playerHp<=0&&this.finishRun(!1))}spawnPickup(e,t,n,i){const r=new Xe(this.pickupGeo,new ot({color:n==="med"?3462041:16436245}));r.position.set(e,.45,t),this.fxGroup.add(r),this.pickups.push({x:e,z:t,kind:n,value:i,life:16,mesh:r})}updatePickups(e){const t=this.meta.getBonuses().scrapGainMult;for(let n=this.pickups.length-1;n>=0;n--){const i=this.pickups[n];i.life-=e,i.mesh.rotation.y+=e*3.5;const r=this.playerPos.x-i.x,a=this.playerPos.z-i.z,o=Math.hypot(r,a);if(o<4&&(i.x+=r/Math.max(.01,o)*10.5*e,i.z+=a/Math.max(.01,o)*10.5*e,i.mesh.position.set(i.x,.45,i.z)),o<.85){if(i.kind==="med")this.playerHp=Math.min(this.playerMaxHp,this.playerHp+28),this.spawnDamagePop(this.playerPos.x,1.8,this.playerPos.z,"+28 生命","heal");else{const l=Math.round(i.value*t);this.scrap+=l,this.score+=l*5,this.spawnDamagePop(this.playerPos.x,1.8,this.playerPos.z,`+${l} 废料`,"crit")}this.audio.playHit(!0),this.fxGroup.remove(i.mesh),this.pickups.splice(n,1)}else i.life<=0&&(this.fxGroup.remove(i.mesh),this.pickups.splice(n,1))}}spawnSparks(e,t,n,i,r){const a=new ot({color:new ge(i)});for(let o=0;o<r;o++){const l=new Xe(this.particleGeo,a);l.position.set(e,t,n),this.fxGroup.add(l);const c=Math.random()*Math.PI*2,h=2.5+Math.random()*6.5;this.particles.push({x:e,y:t,z:n,vx:Math.cos(c)*h,vy:2.5+Math.random()*4.5,vz:Math.sin(c)*h,life:.25+Math.random()*.3,maxLife:.55,mesh:l,kind:"spark"})}}spawnDustPuff(e,t,n,i,r,a=.72){for(let o=0;o<r;o++){const l=new ot({color:new ge(i),transparent:!0,opacity:.48,depthWrite:!1}),c=new Xe(this.puffGeo,l),h=(Math.random()-.5)*.26,u=(Math.random()-.5)*.26;c.position.set(e+h,t,n+u);const d=a*(.55+Math.random()*.45);c.scale.setScalar(d),this.fxGroup.add(c);const f=Math.random()*Math.PI*2,g=.5+Math.random()*1.1,x=.26+Math.random()*.16;this.particles.push({x:e+h,y:t,z:n+u,vx:Math.cos(f)*g,vy:.55+Math.random()*.65,vz:Math.sin(f)*g,life:x,maxLife:x,mesh:c,kind:"puff",gravity:-1.4,baseScale:d,growTo:d*2.15})}}spawnShellCasing(e,t,n,i,r){const a=new ot({color:new ge(r),transparent:!0,opacity:.95}),o=new Xe(this.casingGeo,a);o.position.set(e,t,n),o.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),this.fxGroup.add(o);const l=i-Math.PI*.58+(Math.random()-.5)*.35,c=2.4+Math.random()*1.6,h=.68+Math.random()*.22;this.particles.push({x:e,y:t,z:n,vx:Math.sin(l)*c,vy:2.3+Math.random()*1.3,vz:Math.cos(l)*c,life:h,maxLife:h,mesh:o,kind:"casing",gravity:17.5,bounce:.44,spinX:(Math.random()-.5)*24,spinZ:12+Math.random()*14})}spawnBeam(e,t,n,i=.25){const r=[];for(let h=0;h<=6;h++){const u=h/6,d=new P().lerpVectors(e,t,u);h>0&&h<6&&(d.x+=(Math.random()-.5)*.45,d.z+=(Math.random()-.5)*.45),r.push(d)}const o=new Mt().setFromPoints(r),l=new Vr({color:n,transparent:!0,opacity:1}),c=new Os(o,l);this.fxGroup.add(c),this.beams.push({mesh:c,life:i,maxLife:i})}spawnShockRing(e,t,n,i,r=.45){const a=new Zi(.65,1,40);a.rotateX(-Math.PI/2);const o=new ot({color:i,transparent:!0,opacity:.9,side:_t}),l=new Xe(a,o);l.position.set(e,.14,t),l.userData.maxR=n,this.fxGroup.add(l),this.beams.push({mesh:l,life:r,maxLife:r})}updateFx(e){for(let t=this.particles.length-1;t>=0;t--){const n=this.particles[t];n.life-=e;const i=Math.max(0,n.life/n.maxLife);if(n.kind==="puff"){n.vx*=Math.max(0,1-e*3.8),n.vz*=Math.max(0,1-e*3.8),n.vy+=.65*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.mesh.position.set(n.x,n.y,n.z);const r=n.baseScale??.6,a=n.growTo??1.4,o=r+(1-i)*(a-r);n.mesh.scale.set(o,o*.72,o);const l=n.mesh.material;l.opacity=i*i*.46}else if(n.kind==="casing"){n.vy-=(n.gravity??17.5)*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.y<=.045&&(n.y=.045,Math.abs(n.vy)>.6?(n.vy=-n.vy*(n.bounce??.44),n.vx*=.68,n.vz*=.68,n.spinX=(n.spinX??0)*.65,n.spinZ=(n.spinZ??0)*.65):(n.vy=0,n.vx*=.85,n.vz*=.85,n.spinX=0,n.spinZ=0)),n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.x+=(n.spinX??0)*e,n.mesh.rotation.z+=(n.spinZ??0)*e;const r=n.mesh.material;r.opacity=Math.min(.95,i*3.2)}else{n.vy-=16*e,n.x+=n.vx*e,n.y=Math.max(.08,n.y+n.vy*e),n.z+=n.vz*e,n.mesh.position.set(n.x,n.y,n.z);const r=Math.max(.05,i);n.mesh.scale.setScalar(r)}n.life<=0&&(this.fxGroup.remove(n.mesh),(n.kind==="puff"||n.kind==="casing")&&n.mesh.material.dispose(),this.particles.splice(t,1))}for(let t=this.beams.length-1;t>=0;t--){const n=this.beams[t];n.life-=e;const i=Math.max(0,n.life/n.maxLife),r=n.mesh.material;typeof r.opacity=="number"&&(r.opacity=i);const a=n.mesh.userData.maxR;a&&n.mesh.scale.setScalar(.3+(1-i)*a),n.life<=0&&(this.fxGroup.remove(n.mesh),this.beams.splice(t,1))}for(let t=this.afterimages.length-1;t>=0;t--){const n=this.afterimages[t];n.life-=e;const i=Math.max(0,n.life/n.maxLife);n.mesh.traverse(r=>{const a=r.material;a&&typeof a.opacity=="number"&&(a.opacity=i*.52)}),n.life<=0&&(this.fxGroup.remove(n.mesh),n.mesh.traverse(r=>{const a=r.material;a&&!Array.isArray(a)&&a.dispose()}),this.afterimages.splice(t,1))}}finishRun(e){this.ended=!0,this.paused=!1,this.elImplantOverlay.classList.add("hidden"),this.elCrosshair.classList.add("hidden"),this.audio.stopBgm(),this.cb.onGameEnd(e,this.score,this.kills,this.floorIndex)}drawMinimap(){if(!this.floor)return;const e=this.minimapCtx,t=this.minimapCanvas.width,n=this.minimapCanvas.height;e.clearRect(0,0,t,n),e.fillStyle="#0a101b",e.fillRect(0,0,t,n);let i=1/0,r=-1/0,a=1/0,o=-1/0;for(const b of this.floor.rooms)i=Math.min(i,b.x-b.w*.5),r=Math.max(r,b.x+b.w*.5),a=Math.min(a,b.z-b.d*.5),o=Math.max(o,b.z+b.d*.5);const l=12,c=Math.min((t-l*2)/Math.max(1,r-i),(n-l*2)/Math.max(1,o-a)),h=(t-(r-i)*c)*.5-i*c,u=(n-(o-a)*c)*.5-a*c,d=b=>h+b*c,f=b=>u+b*c;e.fillStyle="#192438";for(const b of this.floor.corridors)e.fillRect(d(b.x-b.w*.5),f(b.z-b.d*.5),b.w*c,b.d*c);for(const b of this.floor.rooms){e.fillStyle=b.job==="boss"?"#3b172c":b.job==="uplink"?"#143046":b.job==="lift"?"#15362c":"#1d293e",e.strokeStyle=b.discovered?"#38bdf8":"#2a3952",e.lineWidth=1;const E=d(b.x-b.w*.5),A=f(b.z-b.d*.5);e.fillRect(E,A,b.w*c,b.d*c),e.strokeRect(E,A,b.w*c,b.d*c)}const g=(Math.sin(performance.now()*.007)+1)*.5,x=d(this.floor.uplinkPos.x),m=f(this.floor.uplinkPos.z),p=d(this.floor.liftPos.x),y=f(this.floor.liftPos.z);this.uplinkDone?this.liftUnlocked&&(e.strokeStyle="rgba(52, 211, 153, 0.9)",e.lineWidth=1.8,e.beginPath(),e.arc(p,y,6+g*5,0,Math.PI*2),e.stroke()):(e.strokeStyle="rgba(56, 189, 248, 0.85)",e.lineWidth=1.5,e.beginPath(),e.arc(x,m,5.5+g*4.5,0,Math.PI*2),e.stroke()),e.fillStyle=this.uplinkDone?"#34d399":"#38bdf8",e.beginPath(),e.arc(x,m,3.6,0,Math.PI*2),e.fill(),e.fillStyle=this.liftUnlocked?"#34d399":"#fbbf24",e.fillRect(p-3.5,y-3.5,7,7),e.font="bold 9px 'PingFang SC','Microsoft YaHei',sans-serif",e.textAlign="center",e.fillStyle=this.uplinkDone?"#6ee7b7":"#7dd3fc",e.fillText("中继",x,m-6),e.fillStyle=this.liftUnlocked?"#6ee7b7":"#fde68a",e.fillText(this.floorIndex<4?`B${this.floorIndex+1}电梯`:"撤离",p,y-6);for(const b of this.enemies)e.fillStyle=b.def.isBoss?"#c084fc":"#f43f5e",e.beginPath(),e.arc(d(b.x),f(b.z),b.def.isBoss?4.4:2.1,0,Math.PI*2),e.fill(),b.def.isBoss&&(e.fillStyle="#e9d5ff",e.fillText("首领",d(b.x),f(b.z)-6));const v=d(this.playerPos.x),_=f(this.playerPos.z);e.strokeStyle="#a855f7",e.lineWidth=1.6,e.beginPath(),e.moveTo(v,_),e.lineTo(v+Math.sin(this.playerAimAngle)*7,_+Math.cos(this.playerAimAngle)*7),e.stroke(),e.fillStyle="#ffffff",e.beginPath(),e.arc(v,_,3,0,Math.PI*2),e.fill()}bindImplantTerminal(){this.elBtnMedkit.addEventListener("click",()=>{this.scrap<Xn.medkitScrapCost||this.playerHp>=this.playerMaxHp||(this.scrap-=Xn.medkitScrapCost,this.playerHp=Math.min(this.playerMaxHp,this.playerHp+Xn.medkitHpHeal),this.audio.playImplantInstall(),this.syncHud(),this.renderImplantTerminal())}),this.elBtnReroll.addEventListener("click",()=>{this.scrap<25||(this.scrap-=25,this.rollDraftChoices(),this.audio.playRadioBeep(),this.syncHud(),this.renderImplantTerminal())}),this.elBtnImplantClose.addEventListener("click",()=>{this.closeImplantShop(!0)})}rollDraftChoices(){const e=[...Pr];for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}this.draftChoices=e.slice(0,3)}formatImplantStats(e){const t=[];if(e.extraPellets>0&&t.push(`每次射击额外 +${e.extraPellets} 枚弹丸`),e.spreadBonusDeg>0&&t.push(`扇面扩散 +${e.spreadBonusDeg}°`),e.damageMult!==1){const n=Math.round((e.damageMult-1)*100);t.push(`武器伤害 ${n>=0?"+":""}${n}%`)}return e.burnDps>0&&t.push(`附加灼烧 ${e.burnDps}/秒（持续 ${e.burnDurationSec} 秒）`),e.armorPen>0&&t.push(`对精英与首领护甲穿透 +${Math.round(e.armorPen*100)}%`),e.pierceCount>0&&t.push(`弹道穿透目标 +${e.pierceCount}`),e.maxEnergyBonus>0&&t.push(`能量上限 +${e.maxEnergyBonus}，电弧命中回能`),e.cooldownMult<1&&t.push(`技能冷却缩减 -${Math.round((1-e.cooldownMult)*100)}%`),e.slowPct>0&&t.push(`冰缓减速 -${Math.round(e.slowPct*100)}%（持续 ${e.slowDurationSec} 秒）`),e.killHealHp>0&&t.push(`每次击破回复 +${e.killHealHp} 生命`),e.moveSpeedMult>1&&t.push(`移动与冲刺敏捷 +${Math.round((e.moveSpeedMult-1)*100)}%`),t}renderImplantTerminal(){this.elImplantScrap.textContent=String(this.scrap),this.draftIsFree&&this.pendingFloorAdvance!==null?(this.elImplantEyebrow.textContent=`B${this.floorIndex} 层通关奖励`,this.elImplantTitle.textContent=`免费任选 1 枚芯片前往 B${this.pendingFloorAdvance} 层`,this.elImplantSubtitle.textContent="选择后自动恢复 40 点生命并进入下一扇区",this.elBtnImplantClose.textContent=`跳过并前往 B${this.pendingFloorAdvance} 层`):(this.elImplantEyebrow.textContent="武装改装",this.elImplantTitle.textContent="战术芯片终端",this.elImplantSubtitle.textContent="消耗废料安装可叠加芯片，效果对全部 6 把武器生效",this.elBtnImplantClose.textContent="继续战斗"),this.elBtnMedkit.textContent=`医疗包 +${Xn.medkitHpHeal} 生命（${Xn.medkitScrapCost} 废料）`,this.elBtnMedkit.disabled=this.scrap<Xn.medkitScrapCost||this.playerHp>=this.playerMaxHp,this.elBtnReroll.disabled=this.scrap<25,this.elImplantCards.innerHTML="";for(const e of this.draftChoices){const t=this.installedImplants.get(e.id)??0,n=this.draftIsFree||this.scrap>=e.scrapCost,i=document.createElement("button");i.className=`implant-card el-${e.element}`,i.disabled=!n;const r=this.formatImplantStats(e).map(l=>`<li>${l}</li>`).join(""),a=e.slot==="weapon_mod"?"武器模组":"战术芯片",o=iy[e.element]??e.element;i.innerHTML=`
        <div>
          <div class="implant-card-top">
            <span class="implant-slot-tag">${a} · ${o}</span>
            <span class="implant-stack-tag">${t>0?`已装 ×${t}`:"未装备"}</span>
          </div>
          <div class="implant-card-hero">
            <img src="${e.iconPath}" alt="${e.name}" />
          </div>
          <div class="implant-name">${e.name}</div>
          <ul class="implant-stats">${r}</ul>
        </div>
        <div class="implant-cost ${this.draftIsFree?"free":"paid"}">
          <span>${this.draftIsFree?"免费领取":`${e.scrapCost} 废料`}</span>
          <span>${n?"安装 →":"废料不足"}</span>
        </div>
      `,i.addEventListener("click",()=>{this.installImplant(e.id,this.draftIsFree)&&(this.draftIsFree?this.closeImplantShop(!0):this.renderImplantTerminal())}),this.elImplantCards.appendChild(i)}}syncImplantHud(){this.elImplantsHud.innerHTML="";for(const e of Pr){const t=this.installedImplants.get(e.id)??0;if(t<=0)continue;const n=document.createElement("span");n.className=`implant-chip el-${e.element}`;const i=e.name.slice(0,4);n.innerHTML=`<img src="${e.iconPath}" alt="${i}" /><span>${i} ×${t}</span>`,this.elImplantsHud.appendChild(n)}}buildStaticHudSlots(){const e=document.getElementById("skills-row");e.innerHTML="",this.elSkillSlots=Cr.map((r,a)=>{const o=document.createElement("div");o.className="skill-slot ready";const l=r.hotkey==="SPACE"?"空格":r.hotkey;return o.innerHTML=`
        <img src="${r.iconPath}" alt="${r.name}" />
        <span class="skill-key">${l}</span>
        <span class="skill-label">${r.name}</span>
        <div class="skill-cd hidden"></div>
      `,o.addEventListener("click",()=>this.castSkill(a)),e.appendChild(o),o});const t=document.getElementById("hud-weapon-icons");t.innerHTML="",this.elWeaponIcons=Ui.map((r,a)=>{const o=document.createElement("img");return o.className=a===0?"weapon-icon":"weapon-icon hidden",o.src=r.iconPath,o.alt=r.name,t.appendChild(o),o});const n=document.getElementById("weapon-slots");n.innerHTML="";const i={hornet_smg:"大黄蜂",kestrel_rifle:"隼式",breaker_shotgun:"破阵",lance_railgun:"长枪",cryo_smg:"霜牙",nova_launcher:"地狱火"};this.elWeaponSlots=Ui.map((r,a)=>{const o=document.createElement("button");return o.className=a===0?"weapon-slot active":"weapon-slot",o.textContent=`${r.slot} ${i[r.id]??r.name.slice(0,3)}`,o.addEventListener("click",()=>this.selectWeapon(a)),n.appendChild(o),o})}selectWeapon(e){e<0||e>=Ui.length||e===this.weaponIdx||(this.weaponIdx=e,this.reloadTimer=0,this.playerRig?.setWeapon?.(this.currentWeapon().id),this.audio.playWeaponSwap(),this.syncWeaponHud())}syncWeaponHud(){const e=this.currentWeapon();this.elWeaponIcons.forEach((t,n)=>t.classList.toggle("hidden",n!==this.weaponIdx)),this.elWeaponMode.textContent=e.fireMode,this.elWeaponName.textContent=e.name,this.elAmmo.textContent=String(this.ammo[this.weaponIdx]??e.magSize),this.elAmmoMax.textContent=`/ ${e.magSize}`,this.elReloading.classList.toggle("hidden",this.reloadTimer<=0),this.elWeaponSlots.forEach((t,n)=>t.classList.toggle("active",n===this.weaponIdx))}bindMetaLab(){this.elBtnMetaClose.addEventListener("click",()=>{this.closeMetaLab()})}formatMetaUpgradeDesc(e,t){const n=[];return e.bonusMaxHp>0&&n.push(`每级生命上限 +${e.bonusMaxHp}（当前 +${e.bonusMaxHp*t}）`),e.bonusDamagePct>0&&n.push(`每级基础伤害 +${Math.round(e.bonusDamagePct*100)}%（当前 +${Math.round(e.bonusDamagePct*t*100)}%）`),e.dashCdReductionPct>0&&n.push(`冲刺冷却 -${Math.round(e.dashCdReductionPct*100)}%/级 · 无敌帧 +${Math.round(e.dashIframesBonus*1e3)}ms`),e.bonusStartScrap>0&&n.push(`初始废料 +${e.bonusStartScrap}/级 · 废料获取 +${Math.round(e.bonusScrapPct*100)}%/级`),n.join(" · ")}renderMetaLab(){const e=this.meta.getDataCores();this.elMetaCoresVal.textContent=String(e),this.elCores.textContent=String(e),this.elMetaUpgradeCards.innerHTML="";for(const n of Wo){const i=this.meta.getRank(n.id),r=i>=n.maxRank,a=this.meta.getUpgradeCost(n),o=!r&&e>=a,l=document.createElement("button");l.className="meta-card",l.style.borderTopColor=n.accentHex,l.disabled=r||!o;const c=Array.from({length:n.maxRank},(h,u)=>`<span class="meta-pip ${u<i?"filled":""}" ${u<i?`style="background:${n.accentHex}"`:""}></span>`).join("");l.innerHTML=`
        <div>
          <div class="meta-card-head">
            <img class="meta-card-icon" src="${n.iconPath}" alt="${n.name}" />
            <div>
              <div class="meta-card-name">${n.name}</div>
              <div class="meta-rank-pips">${c}</div>
            </div>
          </div>
          <div class="meta-card-desc">${this.formatMetaUpgradeDesc(n,i)}</div>
        </div>
        <div class="meta-card-cost ${r?"maxed":""}">
          <span>${r?"已满级":`${a} 核心`}</span>
          <span>${r?`Lv.${i}/${n.maxRank}`:o?"强化 →":"核心不足"}</span>
        </div>
      `,l.addEventListener("click",()=>{this.meta.buyUpgrade(n.id)&&(this.running&&!this.ended&&n.bonusMaxHp>0&&(this.playerMaxHp+=n.bonusMaxHp,this.playerHp=Math.min(this.playerMaxHp,this.playerHp+n.bonusMaxHp)),this.audio.playImplantInstall(),this.renderMetaLab(),this.running&&this.syncHud())}),this.elMetaUpgradeCards.appendChild(l)}const t=this.meta.getEquippedSkin();this.elMetaSkinCards.innerHTML="";for(const n of Bi){const i=this.meta.isSkinUnlocked(n.id),r=t.id===n.id,a=!i&&e>=n.coreCost,o=document.createElement("button");o.className=`skin-card ${r?"equipped":""}`,o.disabled=!i&&!a;const l=[n.outfitHex,n.hairHex,n.tipHex,n.accentHex].map(c=>`<span class="skin-swatch" style="background:${c}"></span>`).join("");o.innerHTML=`
        <img class="skin-portrait" src="${n.portraitPath}" alt="${n.name}" style="border-color:${n.auraHex}" />
        <div class="skin-body">
          <div class="skin-name">${n.name}</div>
          <div class="skin-swatches">${l}</div>
          <div class="skin-tagline">${n.tagline}</div>
          <div class="skin-status ${r?"equipped":""}">
            ${r?"● 已穿戴":i?"点击穿戴":`解锁 · ${n.coreCost} 核心`}
          </div>
        </div>
      `,o.addEventListener("click",()=>{this.meta.unlockOrEquipSkin(n.id).ok&&(this.audio.playImplantInstall(),this.applyActiveSkin(),this.renderMetaLab(),this.running&&!this.ended&&this.cb.onAlert(`已切换外观「${n.name}」`,"外观与头像已实时生效",2))}),this.elMetaSkinCards.appendChild(o)}}syncHud(){this.elScore.textContent=String(this.score).padStart(6,"0"),this.elScrap.textContent=String(this.scrap),this.elCores.textContent=String(this.meta.getDataCores()),this.combo>=2?(this.elCombo.classList.remove("hidden"),this.elComboMult.textContent=`×${Math.min(15,this.combo)}`):this.elCombo.classList.add("hidden"),this.elHpFill.style.width=`${Math.max(0,this.playerHp/this.playerMaxHp*100)}%`,this.elHpVal.textContent=String(Math.ceil(this.playerHp)),this.elEnFill.style.width=`${Math.max(0,this.playerEnergy/this.playerMaxEnergy*100)}%`,this.elEnVal.textContent=String(Math.floor(this.playerEnergy));const e=this.dashTimer>0,t=this.dashCooldown<=0;this.elDashPill.classList.toggle("dashing",e),this.elDashPill.classList.toggle("ready",!e&&t),this.elDashStatus.textContent=e?"相位闪避中":t?"冲刺就绪":`冷却 ${this.dashCooldown.toFixed(1)}s`;const n=this.portraitOverdriveTimer>0,i=this.playerHp/this.playerMaxHp<=.45,r=!n&&(this.portraitHurtTimer>0||i),a=this.meta.getEquippedSkin(),o=!n&&!r;this.elPortraitBase.classList.toggle("hidden",!o||a.id!=="skin_unit07_classic"),this.elPortraitValkyrie.classList.toggle("hidden",!o||a.id!=="skin_cryo_valkyrie"),this.elPortraitPhantom.classList.toggle("hidden",!o||a.id!=="skin_crimson_phantom"),this.elPortraitHurt.classList.toggle("hidden",!r),this.elPortraitOverdrive.classList.toggle("hidden",!n),this.elPortraitFrame.classList.toggle("state-overdrive",n),this.elPortraitFrame.classList.toggle("state-hurt",r),this.elPortraitFrame.style.borderColor=o?a.auraHex:"",this.elPortraitTag.textContent=n?"超频模式":r?i?"生命危机":"受击":a.id==="skin_cryo_valkyrie"?"冰霜女武神":a.id==="skin_crimson_phantom"?"幻影零号":"清野凛",this.elSkillSlots.forEach((l,c)=>{const h=this.skillCooldowns[c]??0,u=l.querySelector(".skill-cd"),d=h<=0&&this.playerEnergy>=(Cr[c]?.energyCost??0);l.classList.toggle("ready",d),h>0?(u.classList.remove("hidden"),u.textContent=h.toFixed(1)):u.classList.add("hidden")})}bindInput(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer&&this.composer.setSize(window.innerWidth,window.innerHeight),this.bloomPass&&this.bloomPass.setSize(window.innerWidth,window.innerHeight)}),window.addEventListener("keydown",e=>{if(e.code==="KeyL"){e.preventDefault(),this.toggleMetaLab();return}if(e.code==="Tab"&&this.running&&!this.ended){e.preventDefault(),this.toggleImplantShop();return}if(e.code==="Escape"){if(this.metaLabOpen){this.closeMetaLab();return}if(this.paused){this.closeImplantShop(!1);return}}this.paused||this.metaLabOpen||(this.keys.add(e.code),!(!this.running||this.ended)&&(e.code==="Digit1"&&this.selectWeapon(0),e.code==="Digit2"&&this.selectWeapon(1),e.code==="Digit3"&&this.selectWeapon(2),e.code==="Digit4"&&this.selectWeapon(3),e.code==="Digit5"&&this.selectWeapon(4),e.code==="Digit6"&&this.selectWeapon(5),(e.code==="ShiftLeft"||e.code==="ShiftRight")&&(e.preventDefault(),this.triggerDash()),e.code==="KeyR"&&this.startReload(),e.code==="KeyQ"&&this.castSkill(0),e.code==="KeyE"&&this.castSkill(1),e.code==="Space"&&(e.preventDefault(),this.castSkill(2))))}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("mousemove",e=>{const t=this.canvas.getBoundingClientRect();this.mouseNdc.x=(e.clientX-t.left)/Math.max(1,t.width)*2-1,this.mouseNdc.y=-((e.clientY-t.top)/Math.max(1,t.height))*2+1,this.lastMouseMoveMs=performance.now(),this.elCrosshair.style.transform=`translate3d(${e.clientX}px, ${e.clientY}px, 0)`}),this.canvas.addEventListener("mousedown",e=>{e.button===0&&!this.paused&&!this.metaLabOpen&&(this.mouseDown=!0,this.lastMouseMoveMs=performance.now())}),window.addEventListener("mouseup",e=>{e.button===0&&(this.mouseDown=!1)})}}async function Ay(){const s=document.getElementById("game-canvas"),e=document.getElementById("minimap-canvas"),t=document.getElementById("hud"),n=document.getElementById("title-overlay"),i=document.getElementById("end-overlay"),r=document.getElementById("loading-status"),a=document.getElementById("btn-start"),o=document.getElementById("btn-boss"),l=document.getElementById("btn-retry"),c=document.getElementById("btn-shop"),h=document.getElementById("btn-meta"),u=document.getElementById("btn-title-lab"),d=document.getElementById("btn-end-lab"),f=document.getElementById("btn-mute"),g=document.getElementById("hud-floor-code"),x=document.getElementById("hud-zone-name"),m=document.getElementById("hud-objective"),p=document.getElementById("hud-uplink-bar"),y=document.getElementById("hud-uplink-pct"),v=document.getElementById("hud-uplink-fill"),_=document.getElementById("hud-alert"),b=document.getElementById("hud-alert-title"),E=document.getElementById("hud-alert-sub"),A=document.getElementById("hud-radio"),I=document.getElementById("hud-radio-text");a.disabled=!0,o.disabled=!0;const w=new ly;await w.preloadAll(V=>{r.textContent=V}),a.disabled=!1,o.disabled=!1;let S=0,N=0;const H=new Ey(s,e,w,{onObjective(V){m.textContent=V},onUplinkProgress(V,$){p.classList.toggle("hidden",!$),$&&(y.textContent=`${V}%`,v.style.width=`${V}%`)},onAlert(V,$,j=2.4){b.textContent=V,E.textContent=$,_.classList.remove("hidden"),window.clearTimeout(S),S=window.setTimeout(()=>_.classList.add("hidden"),j*1e3)},onRadio(V){I.textContent=V,A.classList.remove("hidden"),window.clearTimeout(N),N=window.setTimeout(()=>A.classList.add("hidden"),5500)},onFloorChanged(V){g.textContent=`B${V.floorIndex}`,x.textContent=V.name.replace(/^B\d+\s*·\s*/i,""),m.textContent=V.floorIndex===4?"击败主脑「母体」并撤离":V.floorIndex===3?"占领中继并击败「赤炼」":V.floorIndex===2?"占领中继并击败「黑钢」":"占领中继终端以开启电梯"},onGameEnd(V,$,j,Q){const G=document.getElementById("end-eyebrow"),ce=document.getElementById("end-title"),me=document.getElementById("end-stats");G.textContent=V?"扇区净化完成":"机体失联",ce.textContent=V?"行动成功":"行动中止",me.textContent=`抵达 B${Q} 层 · 击破 ${j} 个目标 · 得分 ${$.toLocaleString()} · 当前数据核心 ${H.getDataCores()}`,i.classList.remove("hidden")}});window.__NULLSECTOR__=H;const z=V=>{H.closeMetaLab(),n.classList.add("hidden"),i.classList.add("hidden"),t.classList.remove("hidden"),H.startRun(V)};a.addEventListener("click",()=>z(1)),o.addEventListener("click",()=>z(4)),l.addEventListener("click",()=>z(1)),c.addEventListener("click",()=>H.toggleImplantShop()),h.addEventListener("click",()=>H.toggleMetaLab()),u.addEventListener("click",()=>H.openMetaLab()),d.addEventListener("click",()=>H.openMetaLab()),f.addEventListener("click",()=>{const V=H.toggleMute();f.textContent=V?"音效 关":"音效 开"})}Ay();
